package com.orbe.api.orders;

import com.orbe.api.catalogue.CatalogueService;
import com.orbe.api.catalogue.Product;
import com.orbe.api.catalogue.ProductRepository;
import com.orbe.api.orders.Orders.Checkout;
import com.orbe.api.orders.Orders.Dashboard;
import com.orbe.api.orders.Orders.LineInput;
import com.orbe.api.orders.Orders.LineView;
import com.orbe.api.orders.Orders.OrderView;
import com.orbe.api.orders.Orders.Track;
import com.orbe.api.orders.Orders.TrackView;
import com.orbe.api.settings.SettingsService;
import com.orbe.api.web.ApiException;
import com.orbe.api.web.PageResult;
import java.math.BigDecimal;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class OrderService {
    private static final int LOW_STOCK = 3;
    private static final String ALPHABET = "23456789ABCDEFGHJKMNPQRSTVWXYZ";

    private final OrderRepository orders;
    private final ProductRepository products;
    private final CatalogueService catalogue;
    private final SettingsService settings;
    private final SecureRandom random = new SecureRandom();

    public OrderService(OrderRepository orders, ProductRepository products, CatalogueService catalogue, SettingsService settings) {
        this.orders = orders;
        this.products = products;
        this.catalogue = catalogue;
        this.settings = settings;
    }

    public OrderView place(Checkout in) {
        Map<Long, Product> found = lock(in.lines().stream().map(LineInput::productId).toList());
        CustomerOrder order = new CustomerOrder();
        BigDecimal total = BigDecimal.ZERO;
        for (LineInput wanted : in.lines()) {
            Product product = found.get(wanted.productId());
            if (product == null || !product.isActive()) {
                throw ApiException.conflict("Something in your bag is no longer available. Remove it to continue.");
            }
            String size = wanted.size() == null || wanted.size().isBlank() ? null : wanted.size();
            if (!product.acceptsSize(size)) {
                throw ApiException.conflict("Choose an available size for " + product.getName() + ".");
            }
            if (!product.take(wanted.quantity())) {
                throw ApiException.conflict("There aren't enough of " + product.getName() + " in stock. Lower the quantity to continue.");
            }
            CustomerOrder.Line line = new CustomerOrder.Line();
            line.productId = product.getId();
            line.name = product.getName();
            line.image = product.firstImage();
            line.size = size;
            line.unitPrice = product.getPrice();
            line.quantity = wanted.quantity();
            order.lines.add(line);
            total = total.add(product.getPrice().multiply(BigDecimal.valueOf(wanted.quantity())));
        }
        order.number = newNumber();
        order.customerName = in.customerName().trim();
        order.email = text(in.email());
        order.phone = in.phone().trim();
        order.address = in.address().trim();
        order.city = in.city().trim();
        order.postalCode = text(in.postalCode());
        order.country = text(in.country()).isEmpty() ? "Tunisie" : text(in.country());
        order.note = text(in.note());
        order.gift = Boolean.TRUE.equals(in.gift());
        // Both or neither: a courier needs a name and a number to hand the parcel to someone else.
        String recipientName = text(in.recipientName()), recipientPhone = text(in.recipientPhone());
        if (recipientName.isEmpty() != recipientPhone.isEmpty()) {
            throw ApiException.badRequest("Give both the name and the phone number of the person receiving the parcel.");
        }
        order.recipientName = recipientName.isEmpty() ? null : recipientName;
        order.recipientPhone = recipientPhone.isEmpty() ? null : recipientPhone;
        order.delivery = settings.deliveryFor(total);
        order.total = total.add(order.delivery);
        return OrderView.of(orders.saveAndFlush(order));
    }

    /** A wrong number and a wrong phone get the same answer, so order numbers can't be probed. */
    @Transactional(readOnly = true)
    public TrackView track(Track in) {
        CustomerOrder o = orders.findByNumber(in.number().trim().toUpperCase(Locale.ROOT))
                .filter(found -> !lastDigits(in.phone()).isEmpty() && lastDigits(found.phone).equals(lastDigits(in.phone())))
                .orElseThrow(() -> ApiException.notFound("Order"));
        return new TrackView(o.number, o.status, o.total, o.createdAt, o.lines.stream().map(LineView::of).toList());
    }

    /** Tunisian numbers have 8 digits, so this ignores spaces and the +216 prefix. */
    private static String lastDigits(String phone) {
        String digits = phone.replaceAll("[^0-9]", "");
        return digits.substring(Math.max(0, digits.length() - 8));
    }

    private static String text(String value) {
        return value == null ? "" : value.trim();
    }

    public OrderView changeStatus(Long id, OrderStatus status) {
        CustomerOrder order = find(id);
        if (!order.status.next().contains(status)) {
            throw ApiException.conflict("This order can't move from " + label(order.status) + " to " + label(status) + ".");
        }
        if (status == OrderStatus.CANCELLED) {
            Map<Long, Product> found = lock(order.lines.stream().map(l -> l.productId).toList());
            order.lines.stream().filter(l -> found.containsKey(l.productId)).forEach(l -> found.get(l.productId).putBack(l.quantity));
        }
        order.status = status;
        return OrderView.of(orders.saveAndFlush(order));
    }

    @Transactional(readOnly = true)
    public OrderView byId(Long id) {
        return OrderView.of(find(id));
    }

    @Transactional(readOnly = true)
    public PageResult<OrderView> search(OrderStatus status, String q, int page, int size) {
        String text = q == null ? "" : q.trim().toLowerCase(Locale.ROOT).replace("!", "!!").replace("%", "!%").replace("_", "!_");
        return PageResult.of(orders.search(status, "%" + text + "%", PageRequest.of(Math.max(0, page), Math.clamp(size, 1, 100))), OrderView::of);
    }

    @Transactional(readOnly = true)
    public Dashboard dashboard(int requestedDays) {
        int days = Math.clamp(requestedDays, 1, 366);
        LocalDate today = LocalDate.now(SalesReport.TUNIS);
        Instant from = SalesReport.firstDay(today, days * 2).atStartOfDay(SalesReport.TUNIS).toInstant();
        return new Dashboard(orders.countByStatus(OrderStatus.NEW), orders.countByStatus(OrderStatus.CONFIRMED),
                products.countByActiveTrueAndStockLessThanEqual(LOW_STOCK),
                SalesReport.of(orders.findByCreatedAtGreaterThanEqualOrderByCreatedAt(from), today, days), search(null, "", 0, 6).items(), catalogue.lowStock(LOW_STOCK));
    }

    private Map<Long, Product> lock(List<Long> ids) {
        return products.lockAll(ids.stream().distinct().toList()).stream().collect(Collectors.toMap(Product::getId, Function.identity()));
    }

    private CustomerOrder find(Long id) {
        return orders.findById(id).orElseThrow(() -> ApiException.notFound("Order"));
    }

    private String newNumber() {
        return "ORB-" + random.ints(8, 0, ALPHABET.length()).mapToObj(i -> String.valueOf(ALPHABET.charAt(i))).collect(Collectors.joining());
    }

    private static String label(OrderStatus status) {
        return status.name().toLowerCase(Locale.ROOT);
    }
}

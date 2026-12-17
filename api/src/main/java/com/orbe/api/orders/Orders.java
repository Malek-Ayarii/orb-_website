package com.orbe.api.orders;

import com.orbe.api.catalogue.Catalogue.ProductView;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

/** The shapes ordering sends and receives. */
public final class Orders {
    private Orders() {
    }

    /** Deliberately has no price: totals always come from the catalogue. */
    public record LineInput(@NotNull Long productId, @Size(max = 20) String size, @Min(1) @Max(20) int quantity) {
    }

    public record Checkout(
            @NotBlank(message = "Enter your full name.") @Size(max = 120) String customerName,
            @Email(message = "Enter a valid email address.") @Size(max = 200) String email,
            @NotBlank(message = "Enter a phone number.") @Size(max = 40) String phone,
            @NotBlank(message = "Enter your address.") @Size(max = 200) String address,
            @NotBlank(message = "Enter your city.") @Size(max = 100) String city,
            @Size(max = 20) String postalCode,
            @Size(max = 80) String country,
            @Size(max = 1000, message = "Keep the note under 1000 characters.") String note,
            /** A gift: the packing slip carries no prices. */
            Boolean gift,
            /** Set when someone else receives the parcel; that person pays on delivery. */
            @Size(max = 120) String recipientName,
            @Size(max = 40) String recipientPhone,
            @NotEmpty(message = "Your bag is empty.") @Size(max = 50) List<@Valid @NotNull LineInput> lines) {
    }

    public record LineView(Long productId, String name, String image, String size, BigDecimal unitPrice, int quantity) {
        static LineView of(CustomerOrder.Line l) {
            return new LineView(l.productId, l.name, l.image, l.size, l.unitPrice, l.quantity);
        }
    }

    public record OrderView(Long id, String number, OrderStatus status, List<OrderStatus> nextStatuses, String customerName, String email,
                            String phone, String address, String city, String postalCode, String country, String note,
                            boolean gift, String recipientName, String recipientPhone, BigDecimal delivery, BigDecimal total, Instant createdAt, List<LineView> lines) {
        static OrderView of(CustomerOrder o) {
            return new OrderView(o.id, o.number, o.status, o.status.next().stream().sorted().toList(), o.customerName, o.email, o.phone,
                    o.address, o.city, o.postalCode, o.country, o.note, Boolean.TRUE.equals(o.gift), o.recipientName, o.recipientPhone, o.delivery, o.total, o.createdAt, o.lines.stream().map(LineView::of).toList());
        }
    }

    public record Track(@NotBlank @Size(max = 20) String number, @NotBlank @Size(max = 40) String phone) {
    }

    /** Only what a customer needs to follow an order: no name, address or email. */
    public record TrackView(String number, OrderStatus status, BigDecimal total, Instant createdAt, List<LineView> lines) {
    }

    public record StatusInput(@NotNull OrderStatus status) {
    }

    public record Dashboard(long newOrders, long toShip, long lowStockCount, SalesReport sales, List<OrderView> recentOrders, List<ProductView> lowStock) {
    }
}

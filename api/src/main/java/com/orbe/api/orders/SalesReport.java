package com.orbe.api.orders;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Comparator;
import java.util.EnumMap;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

/** Sales over the last days, up to and including today in Tunis. Cancelled orders only count in {@code statuses}. */
public record SalesReport(Totals current, Totals previous, List<Day> days, List<ProductSales> products, List<CitySales> cities,
                          Map<OrderStatus, Long> statuses) {
    static final ZoneId TUNIS = ZoneId.of("Africa/Tunis");
    private static final int TOP = 5;

    public record Totals(BigDecimal value, int orders, int pieces) {
        static final Totals NONE = new Totals(BigDecimal.ZERO, 0, 0);

        Totals plus(CustomerOrder o) {
            return new Totals(value.add(o.total), orders + 1, pieces + o.lines.stream().mapToInt(l -> l.quantity).sum());
        }
    }

    public record Day(LocalDate date, BigDecimal value, int orders) {
    }

    public record ProductSales(Long productId, String name, int pieces, BigDecimal value) {
    }

    public record CitySales(String city, int orders) {
    }

    static LocalDate firstDay(LocalDate today, int days) {
        return today.minusDays(days - 1L);
    }

    /** The orders must go back far enough to cover the period before this one, oldest first. */
    static SalesReport of(List<CustomerOrder> orders, LocalDate today, int days) {
        LocalDate first = firstDay(today, days);
        Instant start = first.atStartOfDay(TUNIS).toInstant();
        Totals current = Totals.NONE;
        Totals previous = Totals.NONE;
        Map<LocalDate, Totals> byDay = new TreeMap<>();
        for (LocalDate d = first; !d.isAfter(today); d = d.plusDays(1)) {
            byDay.put(d, Totals.NONE);
        }
        Map<Long, ProductSales> byProduct = new HashMap<>();
        Map<String, Integer> byCity = new HashMap<>();
        Map<OrderStatus, Long> statuses = new EnumMap<>(OrderStatus.class);
        for (OrderStatus s : OrderStatus.values()) {
            statuses.put(s, 0L);
        }

        for (CustomerOrder o : orders) {
            boolean sale = o.status != OrderStatus.CANCELLED;
            if (o.createdAt.isBefore(start)) {
                previous = sale ? previous.plus(o) : previous;
                continue;
            }
            statuses.merge(o.status, 1L, Long::sum);
            if (!sale) {
                continue;
            }
            current = current.plus(o);
            byDay.computeIfPresent(LocalDate.ofInstant(o.createdAt, TUNIS), (d, t) -> t.plus(o));
            byCity.merge(o.city, 1, Integer::sum);
            for (CustomerOrder.Line l : o.lines) {
                BigDecimal value = l.unitPrice.multiply(BigDecimal.valueOf(l.quantity));
                byProduct.merge(l.productId, new ProductSales(l.productId, l.name, l.quantity, value),
                        (a, b) -> new ProductSales(a.productId(), b.name(), a.pieces() + b.pieces(), a.value().add(b.value())));
            }
        }

        return new SalesReport(current, previous,
                byDay.entrySet().stream().map(e -> new Day(e.getKey(), e.getValue().value(), e.getValue().orders())).toList(),
                byProduct.values().stream()
                        .sorted(Comparator.comparingInt(ProductSales::pieces).thenComparing(ProductSales::value).reversed()).limit(TOP).toList(),
                byCity.entrySet().stream().map(e -> new CitySales(e.getKey(), e.getValue()))
                        .sorted(Comparator.comparingInt(CitySales::orders).reversed().thenComparing(CitySales::city)).limit(TOP).toList(),
                statuses);
    }
}

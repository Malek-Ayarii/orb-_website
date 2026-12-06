package com.orbe.api.orders;

import static org.assertj.core.api.Assertions.assertThat;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;

class SalesReportTest {
    private static CustomerOrder order(String at, OrderStatus status, String city, int quantity) {
        CustomerOrder o = new CustomerOrder();
        o.createdAt = Instant.parse(at);
        o.status = status;
        o.city = city;
        o.total = BigDecimal.valueOf(100L * quantity + 8);
        CustomerOrder.Line l = new CustomerOrder.Line();
        l.productId = 1L;
        l.name = "Bague";
        l.unitPrice = BigDecimal.valueOf(100);
        l.quantity = quantity;
        o.lines.add(l);
        return o;
    }

    @Test
    void splitsPeriodsInTunisTimeAndLeavesOutCancelledOrders() {
        SalesReport r = SalesReport.of(List.of(
                order("2026-12-01T22:59:59Z", OrderStatus.DELIVERED, "Sfax", 1), // 23:59 on 1 December in Tunis: the previous period
                order("2026-12-01T23:00:00Z", OrderStatus.NEW, "Tunis", 2), // midnight on 2 December in Tunis
                order("2026-12-03T10:00:00Z", OrderStatus.CANCELLED, "Tunis", 5),
                order("2026-12-03T11:00:00Z", OrderStatus.SHIPPED, "Tunis", 1)), LocalDate.parse("2026-12-03"), 2);

        assertThat(r.previous()).isEqualTo(new SalesReport.Totals(BigDecimal.valueOf(108), 1, 1));
        assertThat(r.current()).isEqualTo(new SalesReport.Totals(BigDecimal.valueOf(316), 2, 3));
        assertThat(r.days()).extracting(d -> d.date() + " " + d.orders()).containsExactly("2026-12-02 1", "2026-12-03 1");
        assertThat(r.products()).containsExactly(new SalesReport.ProductSales(1L, "Bague", 3, BigDecimal.valueOf(300)));
        assertThat(r.cities()).containsExactly(new SalesReport.CitySales("Tunis", 2));
        assertThat(r.statuses()).containsEntry(OrderStatus.CANCELLED, 1L).containsEntry(OrderStatus.DELIVERED, 0L);
    }
}

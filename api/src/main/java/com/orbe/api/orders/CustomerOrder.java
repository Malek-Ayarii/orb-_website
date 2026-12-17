package com.orbe.api.orders;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Embeddable;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;
import jakarta.persistence.Version;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.annotations.BatchSize;

@Entity
@Table(name = "customer_order")
public class CustomerOrder {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;
    @Version
    long version;
    @Column(nullable = false, unique = true)
    String number;
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    OrderStatus status = OrderStatus.NEW;
    @Column(nullable = false)
    String customerName;
    @Column(nullable = false)
    String email;
    @Column(nullable = false)
    String phone;
    @Column(nullable = false)
    String address;
    @Column(nullable = false)
    String city;
    @Column(nullable = false)
    String postalCode;
    @Column(nullable = false)
    String country;
    @Column(nullable = false, length = 1000)
    String note;
    /** Nullable so the column can be added to a database that already holds orders. */
    Boolean gift;
    @Column(length = 120)
    String recipientName;
    @Column(length = 40)
    String recipientPhone;
    @Column(nullable = false, precision = 12, scale = 2)
    BigDecimal delivery = BigDecimal.ZERO;
    /** Includes delivery. */
    @Column(nullable = false, precision = 14, scale = 2)
    BigDecimal total;
    @Column(nullable = false)
    Instant createdAt = Instant.now();

    @ElementCollection
    @CollectionTable(name = "order_line")
    @OrderColumn(name = "position")
    @BatchSize(size = 100)
    List<Line> lines = new ArrayList<>();

    /** Name, price and image are copied so past orders survive later catalogue edits. */
    @Embeddable
    public static class Line {
        Long productId;
        String name;
        String image;
        String size;
        @Column(precision = 12, scale = 2)
        BigDecimal unitPrice;
        int quantity;
    }
}

package com.orbe.api.settings;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import java.math.BigDecimal;
import java.time.LocalDate;

/** A single row: the offers, delivery terms and contact details shown across the store. */
@Entity
class StoreSettings {
    static final long ID = 1;

    @Id
    Long id = ID;
    @Column(nullable = false, precision = 12, scale = 2)
    BigDecimal deliveryFee = new BigDecimal("8");
    @Column(nullable = false, precision = 12, scale = 2)
    BigDecimal freeDeliveryFrom = new BigDecimal("150");
    @Column(nullable = false, precision = 12, scale = 2)
    BigDecimal giftLimit = new BigDecimal("200");
    int warrantyMonths = 6;
    /** Last day of the launch offer. Empty or past hides the announcement bar. */
    LocalDate offerEnds = LocalDate.of(2026, 12, 31);
    /** Last day to order for New Year. Empty or past hides the banner. */
    LocalDate orderBefore = LocalDate.of(2026, 12, 27);
    @Column(nullable = false)
    String whatsapp = "";
    @Column(nullable = false)
    String instagram = "";
    @Column(nullable = false)
    String tiktok = "";
    @Column(nullable = false)
    String facebook = "";
}

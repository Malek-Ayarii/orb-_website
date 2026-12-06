package com.orbe.api.settings;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class SettingsService {
    private static final String LINK = "^$|^https://[^ ]+$";
    private static final String LINK_MESSAGE = "Start the link with https://";

    public record Settings(
            @NotNull(message = "Enter an amount.") @DecimalMin("0") @Digits(integer = 10, fraction = 2) BigDecimal deliveryFee,
            @NotNull(message = "Enter an amount.") @DecimalMin("0") @Digits(integer = 10, fraction = 2) BigDecimal freeDeliveryFrom,
            @NotNull(message = "Enter an amount.") @DecimalMin("0") @Digits(integer = 10, fraction = 2) BigDecimal giftLimit,
            @Min(0) @Max(240) int warrantyMonths,
            LocalDate offerEnds,
            LocalDate orderBefore,
            @NotNull @Pattern(regexp = "^$|^[0-9]{8,15}$", message = "Digits only, with the country code, like 21612345678.") String whatsapp,
            @NotNull @Size(max = 250) @Pattern(regexp = LINK, message = LINK_MESSAGE) String instagram,
            @NotNull @Size(max = 250) @Pattern(regexp = LINK, message = LINK_MESSAGE) String tiktok,
            @NotNull @Size(max = 250) @Pattern(regexp = LINK, message = LINK_MESSAGE) String facebook) {
    }

    private final SettingsRepository repository;

    SettingsService(SettingsRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public Settings get() {
        return view(load());
    }

    public Settings save(Settings in) {
        StoreSettings s = load();
        s.deliveryFee = in.deliveryFee();
        s.freeDeliveryFrom = in.freeDeliveryFrom();
        s.giftLimit = in.giftLimit();
        s.warrantyMonths = in.warrantyMonths();
        s.offerEnds = in.offerEnds();
        s.orderBefore = in.orderBefore();
        s.whatsapp = in.whatsapp();
        s.instagram = in.instagram();
        s.tiktok = in.tiktok();
        s.facebook = in.facebook();
        return view(repository.save(s));
    }

    @Transactional(readOnly = true)
    public BigDecimal deliveryFor(BigDecimal goods) {
        StoreSettings s = load();
        return goods.compareTo(s.freeDeliveryFrom) >= 0 ? BigDecimal.ZERO : s.deliveryFee;
    }

    private StoreSettings load() {
        return repository.findById(StoreSettings.ID).orElseGet(StoreSettings::new);
    }

    private static Settings view(StoreSettings s) {
        return new Settings(s.deliveryFee, s.freeDeliveryFrom, s.giftLimit, s.warrantyMonths, s.offerEnds, s.orderBefore,
                s.whatsapp, s.instagram, s.tiktok, s.facebook);
    }
}

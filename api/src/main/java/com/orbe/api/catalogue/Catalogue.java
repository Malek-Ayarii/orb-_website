package com.orbe.api.catalogue;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.util.List;

/** The shapes the catalogue sends and receives. */
public final class Catalogue {
    private static final String SLUG = "^$|^[a-z0-9]+(-[a-z0-9]+)*$";
    private static final String SLUG_MESSAGE = "Use lowercase letters, numbers and hyphens.";

    private Catalogue() {
    }

    public record CategoryView(Long id, String slug, String name, String tagline, String nameTn, String nameEn,
                               String taglineTn, String taglineEn, int position) {
        static CategoryView of(Category c) {
            return new CategoryView(c.getId(), c.getSlug(), c.getName(), c.getTagline(), c.getNameTn(), c.getNameEn(),
                    c.getTaglineTn(), c.getTaglineEn(), c.getPosition());
        }
    }

    public record ProductView(Long id, long version, String slug, String name, String description, CategoryView category,
                              BigDecimal price, BigDecimal compareAtPrice, String metal, String gemstone, int stock,
                              boolean featured, boolean active, List<String> images, List<String> sizes,
                              List<String> tags, String nameTn, String nameEn, String descriptionTn, String descriptionEn) {
        static ProductView of(Product p) {
            return new ProductView(p.id, p.version, p.slug, p.name, p.description, CategoryView.of(p.category), p.price, p.compareAtPrice,
                    p.metal, p.gemstone, p.stock, p.featured, p.active, List.copyOf(p.images), List.copyOf(p.sizes),
                    List.copyOf(p.tags), p.nameTn, p.nameEn, p.descriptionTn, p.descriptionEn);
        }
    }

    public record Facets(List<String> metals, List<String> gemstones) {
    }

    public record CategoryInput(
            @NotBlank(message = "Enter a name.") @Size(max = 80) String name,
            @NotNull @Size(max = 80) @Pattern(regexp = SLUG, message = SLUG_MESSAGE) String slug,
            @NotNull @Size(max = 200) String tagline,
            @NotNull @Size(max = 80) String nameTn,
            @NotNull @Size(max = 80) String nameEn,
            @NotNull @Size(max = 200) String taglineTn,
            @NotNull @Size(max = 200) String taglineEn,
            int position) {
    }

    public record ProductInput(
            Long version,
            @NotBlank(message = "Enter a name.") @Size(max = 120) String name,
            @NotNull @Size(max = 120) @Pattern(regexp = SLUG, message = SLUG_MESSAGE) String slug,
            @NotBlank(message = "Enter a description.") @Size(max = 4000) String description,
            @NotNull(message = "Choose a category.") Long categoryId,
            @NotNull(message = "Enter a price.") @DecimalMin(value = "0.01", message = "Enter a price above zero.") @Digits(integer = 10, fraction = 2, message = "Use up to two decimals.") BigDecimal price,
            @Digits(integer = 10, fraction = 2, message = "Use up to two decimals.") BigDecimal compareAtPrice,
            @NotBlank(message = "Enter a metal.") @Size(max = 60) String metal,
            @NotBlank(message = "Enter a gemstone, or None.") @Size(max = 60) String gemstone,
            @Min(value = 0, message = "Stock can't be negative.") int stock,
            boolean featured,
            boolean active,
            @NotNull @Size(max = 10, message = "Use up to 10 images.") List<@NotBlank @Pattern(regexp = "^/(art|uploads)/[A-Za-z0-9-]+\\.(svg|jpg|png|webp)$") String> images,
            @NotNull @Size(max = 30) List<@NotBlank @Size(max = 20) String> sizes,
            @NotNull @Size(max = 10) List<@NotBlank @Pattern(regexp = "^(new|her|him|hearts|hoops|layering|initials|pair)$") String> tags,
            @NotNull @Size(max = 120) String nameTn,
            @NotNull @Size(max = 120) String nameEn,
            @NotNull @Size(max = 4000) String descriptionTn,
            @NotNull @Size(max = 4000) String descriptionEn) {
    }
}

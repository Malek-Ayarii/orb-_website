package com.orbe.api.catalogue;

import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Version;
import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.annotations.BatchSize;

@Entity
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;
    @Version
    long version;
    @Column(nullable = false, unique = true)
    String slug;
    @Column(nullable = false)
    String name;
    @Column(nullable = false, length = 4000)
    String description;
    // French is the main language; the store falls back to it when these are empty.
    @Column(nullable = false)
    String nameTn = "";
    @Column(nullable = false)
    String nameEn = "";
    @Column(nullable = false, length = 4000)
    String descriptionTn = "";
    @Column(nullable = false, length = 4000)
    String descriptionEn = "";
    @ManyToOne(optional = false, fetch = FetchType.LAZY)
    Category category;
    @Column(nullable = false, precision = 12, scale = 2)
    BigDecimal price;
    @Column(precision = 12, scale = 2)
    BigDecimal compareAtPrice;
    @Column(nullable = false)
    String metal;
    @Column(nullable = false)
    String gemstone;
    int stock;
    boolean featured;
    boolean active = true;
    @Column(nullable = false)
    Instant createdAt = Instant.now();

    @ElementCollection
    @OrderColumn(name = "position")
    @BatchSize(size = 100)
    List<String> images = new ArrayList<>();

    @ElementCollection
    @OrderColumn(name = "position")
    @BatchSize(size = 100)
    List<String> sizes = new ArrayList<>();

    /** Where the store shows it: new, her, him, hearts, hoops, layering, initials; pair takes one size per ring. */
    @ElementCollection
    @OrderColumn(name = "position")
    @BatchSize(size = 100)
    List<String> tags = new ArrayList<>();

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getSlug() {
        return slug;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public boolean isActive() {
        return active;
    }

    public List<String> getSizes() {
        return sizes;
    }

    /** A pair of rings, such as the couple pack, takes one size per ring: "slim + wide". */
    public boolean acceptsSize(String size) {
        if (sizes.isEmpty()) return size == null;
        if (size == null) return false;
        if (!tags.contains("pair")) return sizes.contains(size);
        String[] both = size.split(" \\+ ", -1);
        return both.length == 2 && sizes.contains(both[0]) && sizes.contains(both[1]);
    }

    public String firstImage() {
        return images.isEmpty() ? null : images.getFirst();
    }

    /** Returns false, leaving stock untouched, when there is not enough. */
    public boolean take(int quantity) {
        if (quantity > stock) {
            return false;
        }
        stock -= quantity;
        return true;
    }

    public void putBack(int quantity) {
        stock += quantity;
    }
}

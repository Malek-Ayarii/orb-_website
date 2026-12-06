package com.orbe.api.catalogue;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    Long id;
    @Column(nullable = false, unique = true)
    String slug;
    @Column(nullable = false)
    String name;
    @Column(nullable = false)
    String tagline = "";
    @Column(nullable = false)
    String nameTn = "";
    @Column(nullable = false)
    String nameEn = "";
    @Column(nullable = false)
    String taglineTn = "";
    @Column(nullable = false)
    String taglineEn = "";
    int position;

    // Read through these, not the fields: a lazily loaded category is a proxy whose own fields are empty.
    public Long getId() {
        return id;
    }

    public String getSlug() {
        return slug;
    }

    public String getName() {
        return name;
    }

    public String getTagline() {
        return tagline;
    }

    public String getNameTn() {
        return nameTn;
    }

    public String getNameEn() {
        return nameEn;
    }

    public String getTaglineTn() {
        return taglineTn;
    }

    public String getTaglineEn() {
        return taglineEn;
    }

    public int getPosition() {
        return position;
    }
}

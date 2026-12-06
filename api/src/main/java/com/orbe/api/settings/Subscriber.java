package com.orbe.api.settings;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import java.time.Instant;

@Entity
class Subscriber {
    @Id
    String email;
    @Column(nullable = false, length = 2)
    String language;
    @Column(nullable = false)
    Instant createdAt = Instant.now();
}

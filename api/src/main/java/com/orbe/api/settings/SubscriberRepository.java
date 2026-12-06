package com.orbe.api.settings;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

interface SubscriberRepository extends JpaRepository<Subscriber, String> {
    List<Subscriber> findAllByOrderByCreatedAtDesc();
}

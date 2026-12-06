package com.orbe.api.orders;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface OrderRepository extends JpaRepository<CustomerOrder, Long> {
    @Query("""
            select o from CustomerOrder o
            where (:status is null or o.status = :status)
              and (lower(o.number) like :q escape '!' or lower(o.customerName) like :q escape '!' or lower(o.email) like :q escape '!')
            order by o.createdAt desc, o.id desc""")
    Page<CustomerOrder> search(OrderStatus status, String q, Pageable pageable);

    Optional<CustomerOrder> findByNumber(String number);

    long countByStatus(OrderStatus status);

    List<CustomerOrder> findByCreatedAtGreaterThanEqualOrderByCreatedAt(Instant from);
}

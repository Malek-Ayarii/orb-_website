package com.orbe.api.catalogue;

import jakarta.persistence.LockModeType;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;

public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {
    @Override
    @EntityGraph(attributePaths = "category")
    Page<Product> findAll(Specification<Product> spec, Pageable pageable);

    Optional<Product> findBySlugAndActiveTrue(String slug);

    boolean existsBySlug(String slug);

    boolean existsByCategoryId(Long categoryId);


    @EntityGraph(attributePaths = "category")
    List<Product> findTop8ByActiveTrueAndStockLessThanEqualOrderByStockAscNameAsc(int stock);

    /** Ordered by id so that two orders for the same products cannot deadlock. */
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Product p where p.id in :ids order by p.id")
    List<Product> lockAll(Collection<Long> ids);

    @Query("select distinct p.metal from Product p where p.active = true and (:category is null or p.category.slug = :category) order by p.metal")
    List<String> metals(String category);

    @Query("select distinct p.gemstone from Product p where p.active = true and (:category is null or p.category.slug = :category) order by p.gemstone")
    List<String> gemstones(String category);

    long countByActiveTrueAndStockLessThanEqual(int stock);
}

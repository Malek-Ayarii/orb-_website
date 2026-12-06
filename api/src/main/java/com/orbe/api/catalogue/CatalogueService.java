package com.orbe.api.catalogue;

import com.orbe.api.catalogue.Catalogue.CategoryInput;
import com.orbe.api.catalogue.Catalogue.CategoryView;
import com.orbe.api.catalogue.Catalogue.Facets;
import com.orbe.api.catalogue.Catalogue.ProductInput;
import com.orbe.api.catalogue.Catalogue.ProductView;
import com.orbe.api.web.ApiException;
import com.orbe.api.web.PageResult;
import java.math.BigDecimal;
import java.text.Normalizer;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class CatalogueService {
    public record Filter(String q, String category, List<String> metal, List<String> gemstone,
                         BigDecimal minPrice, BigDecimal maxPrice, Boolean featured, Boolean sale, String tag) {
    }

    private final ProductRepository products;
    private final CategoryRepository categories;

    public CatalogueService(ProductRepository products, CategoryRepository categories) {
        this.products = products;
        this.categories = categories;
    }

    @Transactional(readOnly = true)
    public PageResult<ProductView> search(Filter filter, boolean includeHidden, String sort, int page, int size) {
        Sort order = switch (sort) {
            case "price-asc" -> Sort.by("price").ascending();
            case "price-desc" -> Sort.by("price").descending();
            case "newest" -> Sort.by("createdAt").descending();
            case "name" -> Sort.by("name").ascending();
            default -> Sort.by("featured").descending();
        };
        PageRequest request = PageRequest.of(Math.max(0, page), Math.clamp(size, 1, 100), order.and(Sort.by("id")));
        return PageResult.of(products.findAll(matching(filter, includeHidden), request), ProductView::of);
    }

    private static Specification<Product> matching(Filter f, boolean includeHidden) {
        return (root, query, cb) -> {
            var all = new ArrayList<jakarta.persistence.criteria.Predicate>();
            if (!includeHidden) {
                all.add(cb.isTrue(root.get("active")));
            }
            if (f.category() != null && !f.category().isBlank()) {
                all.add(cb.equal(root.get("category").get("slug"), f.category()));
            }
            if (f.metal() != null && !f.metal().isEmpty()) {
                all.add(root.get("metal").in(f.metal()));
            }
            if (f.gemstone() != null && !f.gemstone().isEmpty()) {
                all.add(root.get("gemstone").in(f.gemstone()));
            }
            if (f.minPrice() != null) {
                all.add(cb.greaterThanOrEqualTo(root.get("price"), f.minPrice()));
            }
            if (f.maxPrice() != null) {
                all.add(cb.lessThanOrEqualTo(root.get("price"), f.maxPrice()));
            }
            if (Boolean.TRUE.equals(f.featured())) {
                all.add(cb.isTrue(root.get("featured")));
            }
            if (Boolean.TRUE.equals(f.sale())) {
                all.add(cb.isNotNull(root.get("compareAtPrice")));
            }
            if (f.tag() != null && !f.tag().isBlank()) {
                all.add(cb.isMember(f.tag(), root.<List<String>>get("tags")));
            }
            if (f.q() != null && !f.q().isBlank()) {
                // Every word must appear somewhere, so "gold sapphire" finds a sapphire in gold.
                for (String word : f.q().trim().toLowerCase(Locale.ROOT).split("\\s+")) {
                    String like = "%" + word.replace("!", "!!").replace("%", "!%").replace("_", "!_") + "%";
                    all.add(cb.or(
                            cb.like(cb.lower(root.get("name")), like, '!'),
                            cb.like(root.get("nameTn"), like, '!'),
                            cb.like(cb.lower(root.get("nameEn")), like, '!'),
                            cb.like(cb.lower(root.get("metal")), like, '!'),
                            cb.like(cb.lower(root.get("gemstone")), like, '!'),
                            cb.like(cb.lower(root.get("category").get("name")), like, '!'),
                            cb.like(root.get("category").get("nameTn"), like, '!'),
                            cb.like(cb.lower(root.get("category").get("nameEn")), like, '!')));
                }
            }
            return cb.and(all.toArray(jakarta.persistence.criteria.Predicate[]::new));
        };
    }

    @Transactional(readOnly = true)
    public ProductView bySlug(String slug) {
        return products.findBySlugAndActiveTrue(slug).map(ProductView::of).orElseThrow(() -> ApiException.notFound("Product"));
    }

    @Transactional(readOnly = true)
    public ProductView byId(Long id) {
        return ProductView.of(product(id));
    }

    @Transactional(readOnly = true)
    public List<ProductView> lowStock(int atMost) {
        return products.findTop8ByActiveTrueAndStockLessThanEqualOrderByStockAscNameAsc(atMost).stream().map(ProductView::of).toList();
    }

    @Transactional(readOnly = true)
    public Facets facets(String category) {
        String slug = category == null || category.isBlank() ? null : category;
        return new Facets(products.metals(slug), products.gemstones(slug));
    }

    public ProductView create(ProductInput input) {
        return save(new Product(), input);
    }

    public ProductView update(Long id, ProductInput input) {
        Product product = product(id);
        // An order placed while the form was open changes stock; saving over it would lose that sale.
        if (input.version() == null || input.version() != product.version) {
            throw ApiException.conflict("This product changed since you opened it, possibly because of a new order. Reload to get the latest stock.");
        }
        return save(product, input);
    }

    private ProductView save(Product p, ProductInput in) {
        if (in.compareAtPrice() != null && in.compareAtPrice().compareTo(in.price()) <= 0) {
            throw ApiException.badRequest("The original price must be higher than the price.");
        }
        String slug = in.slug().isBlank() ? slugify(in.name()) : in.slug();
        if (!slug.equals(p.slug) && products.existsBySlug(slug)) {
            throw ApiException.conflict("Another product already uses the web address \"" + slug + "\".");
        }
        p.category = category(in.categoryId());
        p.slug = slug;
        p.name = in.name().trim();
        p.description = in.description().trim();
        p.price = in.price();
        p.compareAtPrice = in.compareAtPrice();
        p.metal = in.metal().trim();
        p.gemstone = in.gemstone().trim();
        p.stock = in.stock();
        p.featured = in.featured();
        p.active = in.active();
        replace(p.images, in.images());
        replace(p.sizes, in.sizes());
        replace(p.tags, in.tags());
        p.nameTn = in.nameTn().trim();
        p.nameEn = in.nameEn().trim();
        p.descriptionTn = in.descriptionTn().trim();
        p.descriptionEn = in.descriptionEn().trim();
        return ProductView.of(products.saveAndFlush(p));
    }

    private static void replace(List<String> target, List<String> source) {
        if (!target.equals(source)) {
            target.clear();
            target.addAll(source);
        }
    }

    public void deleteProduct(Long id) {
        products.delete(product(id));
    }

    @Transactional(readOnly = true)
    public List<CategoryView> categories() {
        return categories.findAllByOrderByPositionAscIdAsc().stream().map(CategoryView::of).toList();
    }

    public CategoryView createCategory(CategoryInput input) {
        return save(new Category(), input);
    }

    public CategoryView updateCategory(Long id, CategoryInput input) {
        return save(category(id), input);
    }

    private CategoryView save(Category c, CategoryInput in) {
        String slug = in.slug().isBlank() ? slugify(in.name()) : in.slug();
        if (!slug.equals(c.slug) && categories.findBySlug(slug).isPresent()) {
            throw ApiException.conflict("Another category already uses the web address \"" + slug + "\".");
        }
        c.slug = slug;
        c.name = in.name().trim();
        c.tagline = in.tagline().trim();
        c.nameTn = in.nameTn().trim();
        c.nameEn = in.nameEn().trim();
        c.taglineTn = in.taglineTn().trim();
        c.taglineEn = in.taglineEn().trim();
        c.position = in.position();
        return CategoryView.of(categories.saveAndFlush(c));
    }

    public void deleteCategory(Long id) {
        if (products.existsByCategoryId(id)) {
            throw ApiException.conflict("Move or delete the products in this category first.");
        }
        categories.delete(category(id));
    }

    private Product product(Long id) {
        return products.findById(id).orElseThrow(() -> ApiException.notFound("Product"));
    }

    private Category category(Long id) {
        return categories.findById(id).orElseThrow(() -> ApiException.notFound("Category"));
    }

    static String slugify(String name) {
        String slug = Normalizer.normalize(name, Normalizer.Form.NFD).replaceAll("\\p{M}", "")
                .toLowerCase(Locale.ROOT).replaceAll("[^a-z0-9]+", "-").replaceAll("^-|-$", "");
        if (slug.isEmpty()) {
            throw ApiException.badRequest("Enter a web address using lowercase letters and numbers.");
        }
        return slug;
    }
}

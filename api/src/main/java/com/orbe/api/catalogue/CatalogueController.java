package com.orbe.api.catalogue;

import com.orbe.api.catalogue.Catalogue.CategoryView;
import com.orbe.api.catalogue.Catalogue.Facets;
import com.orbe.api.catalogue.Catalogue.ProductView;
import com.orbe.api.web.PageResult;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class CatalogueController {
    private final CatalogueService catalogue;

    public CatalogueController(CatalogueService catalogue) {
        this.catalogue = catalogue;
    }

    @GetMapping("/categories")
    public List<CategoryView> categories() {
        return catalogue.categories();
    }

    @GetMapping("/products")
    public PageResult<ProductView> products(@ModelAttribute CatalogueService.Filter filter,
                                            @RequestParam(defaultValue = "featured") String sort,
                                            @RequestParam(defaultValue = "0") int page,
                                            @RequestParam(defaultValue = "12") int size) {
        return catalogue.search(filter, false, sort, page, size);
    }

    @GetMapping("/products/{slug}")
    public ProductView product(@PathVariable String slug) {
        return catalogue.bySlug(slug);
    }

    @GetMapping("/facets")
    public Facets facets(@RequestParam(required = false) String category) {
        return catalogue.facets(category);
    }
}

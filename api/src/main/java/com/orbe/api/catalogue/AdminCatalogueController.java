package com.orbe.api.catalogue;

import com.orbe.api.catalogue.Catalogue.CategoryInput;
import com.orbe.api.catalogue.Catalogue.CategoryView;
import com.orbe.api.catalogue.Catalogue.ProductInput;
import com.orbe.api.catalogue.Catalogue.ProductView;
import com.orbe.api.web.PageResult;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
public class AdminCatalogueController {
    private final CatalogueService catalogue;

    public AdminCatalogueController(CatalogueService catalogue) {
        this.catalogue = catalogue;
    }

    @GetMapping("/products")
    public PageResult<ProductView> products(@ModelAttribute CatalogueService.Filter filter,
                                            @RequestParam(defaultValue = "name") String sort,
                                            @RequestParam(defaultValue = "0") int page,
                                            @RequestParam(defaultValue = "20") int size) {
        return catalogue.search(filter, true, sort, page, size);
    }

    @GetMapping("/products/{id}")
    public ProductView product(@PathVariable Long id) {
        return catalogue.byId(id);
    }

    @PostMapping("/products")
    @ResponseStatus(HttpStatus.CREATED)
    public ProductView create(@Valid @RequestBody ProductInput input) {
        return catalogue.create(input);
    }

    @PutMapping("/products/{id}")
    public ProductView update(@PathVariable Long id, @Valid @RequestBody ProductInput input) {
        return catalogue.update(id, input);
    }

    @DeleteMapping("/products/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        catalogue.deleteProduct(id);
    }

    @PostMapping("/categories")
    @ResponseStatus(HttpStatus.CREATED)
    public CategoryView createCategory(@Valid @RequestBody CategoryInput input) {
        return catalogue.createCategory(input);
    }

    @PutMapping("/categories/{id}")
    public CategoryView updateCategory(@PathVariable Long id, @Valid @RequestBody CategoryInput input) {
        return catalogue.updateCategory(id, input);
    }

    @DeleteMapping("/categories/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCategory(@PathVariable Long id) {
        catalogue.deleteCategory(id);
    }
}

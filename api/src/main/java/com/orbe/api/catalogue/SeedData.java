package com.orbe.api.catalogue;

import com.orbe.api.catalogue.Catalogue.CategoryInput;
import com.orbe.api.catalogue.Catalogue.ProductInput;
import java.io.IOException;
import java.io.InputStream;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

/** Fills an empty database with the starter catalogue. Set orbe.seed=false to start blank. */
@Component
@ConditionalOnProperty("orbe.seed")
public class SeedData implements ApplicationRunner {
    private final CatalogueService catalogue;
    private final ObjectMapper json;

    public SeedData(CatalogueService catalogue, ObjectMapper json) {
        this.catalogue = catalogue;
        this.json = json;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) throws IOException {
        if (!catalogue.categories().isEmpty()) {
            return;
        }
        JsonNode seed;
        try (InputStream in = new ClassPathResource("seed/catalogue.json").getInputStream()) {
            seed = json.readTree(in);
        }
        Map<String, Long> ids = new HashMap<>();
        int position = 0;
        for (JsonNode c : seed.get("categories")) {
            var saved = catalogue.createCategory(new CategoryInput(text(c, "name"), text(c, "slug"), text(c, "tagline"),
                    text(c, "nameTn"), text(c, "nameEn"), text(c, "taglineTn"), text(c, "taglineEn"), position++));
            ids.put(saved.slug(), saved.id());
        }
        for (JsonNode p : seed.get("products")) {
            String art = "/art/" + text(p, "slug");
            List<String> sizes = strings(p, "sizes");
            BigDecimal was = p.get("compareAtPrice").isNull() ? null : p.get("compareAtPrice").decimalValue();
            catalogue.create(new ProductInput(null, text(p, "name"), text(p, "slug"), text(p, "description"), ids.get(text(p, "category")),
                    p.get("price").decimalValue(), was, text(p, "metal"), text(p, "gemstone"), p.get("stock").asInt(),
                    p.get("featured").asBoolean(), true, List.of(art + ".webp"), sizes,
                    strings(p, "tags"), text(p, "nameTn"), text(p, "nameEn"), text(p, "descriptionTn"), text(p, "descriptionEn")));
        }
    }

    private static List<String> strings(JsonNode node, String field) {
        return node.get(field).valueStream().map(JsonNode::asString).toList();
    }

    private static String text(JsonNode node, String field) {
        return node.get(field).asString();
    }
}

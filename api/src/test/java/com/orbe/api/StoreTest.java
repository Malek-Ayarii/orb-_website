package com.orbe.api;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.concurrent.Callable;
import java.util.concurrent.Executors;
import java.util.stream.IntStream;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;
import tools.jackson.databind.node.ObjectNode;

@SpringBootTest(properties = "spring.config.location=classpath:/application.properties")
@AutoConfigureMockMvc
class StoreTest {
    @Autowired
    MockMvc mvc;
    @Autowired
    ObjectMapper json;

    @Test
    void shopFiltersAndSearchesInEveryLanguage() throws Exception {
        mvc.perform(get("/api/products")).andExpect(status().isOk()).andExpect(jsonPath("$.total").value(11));
        mvc.perform(get("/api/products?category=bagues&gemstone=Zircon")).andExpect(jsonPath("$.total").value(1));
        mvc.perform(get("/api/products?tag=him")).andExpect(jsonPath("$.total").value(5));
        mvc.perform(get("/api/products?q=argent zircon")).andExpect(jsonPath("$.total").value(1));
        mvc.perform(get("/api/products?q=Heart")).andExpect(jsonPath("$.items[0].slug").value("collier-coeur"));
        mvc.perform(get("/api/products").param("q", "قلب")).andExpect(jsonPath("$.items[0].slug").value("collier-coeur"));
        mvc.perform(get("/api/products?maxPrice=100&sort=price-desc")).andExpect(jsonPath("$.items[0].price").value(95.0));
        mvc.perform(get("/api/products?q=%25")).andExpect(jsonPath("$.total").value(0));
        mvc.perform(get("/api/products/nope")).andExpect(status().isNotFound());
        mvc.perform(get("/api/facets?category=bagues")).andExpect(jsonPath("$.gemstones.length()").value(2));
        mvc.perform(get("/art/collier-coeur.webp")).andExpect(status().isOk());
    }

    @Test
    void deliveryIsFreeFromTheThreshold() throws Exception {
        JsonNode hoops = product("creoles-fines"); // 79 each, free delivery from 150
        mvc.perform(json(post("/api/orders"), checkout("{\"productId\":" + hoops.get("id") + ",\"quantity\":1}")))
                .andExpect(jsonPath("$.delivery").value(8)).andExpect(jsonPath("$.total").value(87.0));
        mvc.perform(json(post("/api/orders"), checkout("{\"productId\":" + hoops.get("id") + ",\"quantity\":2}")))
                .andExpect(jsonPath("$.delivery").value(0)).andExpect(jsonPath("$.total").value(158.0));
    }

    @Test
    void trackingNeedsTheRightPhone() throws Exception {
        String line = "{\"productId\":" + product("bague-jonc").get("id") + ",\"quantity\":1}";
        String number = read(mvc.perform(json(post("/api/orders"), checkout(line))).andReturn().getResponse().getContentAsString()).get("number").asString();
        mvc.perform(json(post("/api/orders/track"), "{\"number\":\"" + number + "\",\"phone\":\"+216 20 123 456\"}"))
                .andExpect(status().isOk()).andExpect(jsonPath("$.status").value("NEW")).andExpect(jsonPath("$.address").doesNotExist());
        mvc.perform(json(post("/api/orders/track"), "{\"number\":\"" + number + "\",\"phone\":\"20999999\"}")).andExpect(status().isNotFound());
        mvc.perform(json(post("/api/orders/track"), "{\"number\":\"" + number + "\",\"phone\":\"x\"}")).andExpect(status().isNotFound());
    }

    @Test
    void settingsAndNewsletter() throws Exception {
        String settings = mvc.perform(get("/api/settings")).andExpect(status().isOk()).andReturn().getResponse().getContentAsString();
        mvc.perform(json(put("/api/admin/settings"), settings)).andExpect(status().isUnauthorized());
        ObjectNode changed = (ObjectNode) read(settings);
        mvc.perform(json(put("/api/admin/settings"), changed.deepCopy().put("instagram", "javascript:alert(1)").toString()).header("Authorization", token())).andExpect(status().isBadRequest());
        mvc.perform(json(put("/api/admin/settings"), changed.put("whatsapp", "21620123456").toString()).header("Authorization", token())).andExpect(jsonPath("$.whatsapp").value("21620123456"));
        for (int i = 0; i < 2; i++) {
            mvc.perform(json(post("/api/newsletter"), "{\"email\":\"Amira@example.com\",\"language\":\"ar\"}")).andExpect(status().isNoContent());
        }
        mvc.perform(get("/api/admin/subscribers")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/admin/subscribers").header("Authorization", token())).andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    void adminNeedsAValidToken() throws Exception {
        mvc.perform(get("/api/admin/dashboard")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/admin/dashboard").header("Authorization", "Bearer nonsense")).andExpect(status().isUnauthorized());
        mvc.perform(json(post("/api/auth/login"), "{\"email\":\"admin@test.local\",\"password\":\"wrong\"}")).andExpect(status().isUnauthorized());
        mvc.perform(get("/api/admin/dashboard").header("Authorization", token())).andExpect(status().isOk());
    }

    @Test
    void orderUsesCataloguePriceAndCancellingRestoresStock() throws Exception {
        JsonNode pendant = product("collier-coeur");
        String line = "{\"productId\":" + pendant.get("id") + ",\"quantity\":2,\"unitPrice\":1}";
        JsonNode order = read(mvc.perform(json(post("/api/orders"), checkout(line))).andExpect(status().isCreated())
                .andExpect(jsonPath("$.total").value(238.0)).andReturn().getResponse().getContentAsString());
        assertThat(product("collier-coeur").get("stock").asInt()).isEqualTo(12);

        String url = "/api/admin/orders/" + order.get("id") + "/status";
        mvc.perform(json(put(url), "{\"status\":\"DELIVERED\"}").header("Authorization", token())).andExpect(status().isConflict());
        mvc.perform(json(put(url), "{\"status\":\"CANCELLED\"}").header("Authorization", token())).andExpect(status().isOk());
        mvc.perform(json(put(url), "{\"status\":\"CANCELLED\"}").header("Authorization", token())).andExpect(status().isConflict());
        assertThat(product("collier-coeur").get("stock").asInt()).isEqualTo(14);
    }

    @Test
    void ordersAreCheckedBeforeStockMoves() throws Exception {
        JsonNode ring = product("chevaliere");
        String missingSize = "{\"productId\":" + ring.get("id") + ",\"quantity\":1}";
        mvc.perform(json(post("/api/orders"), checkout(missingSize))).andExpect(status().isConflict());
        // Two lines for one product must not each pass the stock check on their own.
        String four = "{\"productId\":" + ring.get("id") + ",\"size\":\"60\",\"quantity\":4}";
        mvc.perform(json(post("/api/orders"), checkout(four + "," + four))).andExpect(status().isConflict());
        assertThat(product("chevaliere").get("stock").asInt()).isEqualTo(7);
        mvc.perform(json(post("/api/orders"), "{\"email\":\"x\",\"lines\":[]}")).andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.fields.email").exists()).andExpect(jsonPath("$.fields.lines").exists());
    }

    @Test
    void aPairTakesOneSizePerRingAndARecipientNeedsBothDetails() throws Exception {
        JsonNode pair = product("pack-duo-couple");
        String line = "{\"productId\":" + pair.get("id") + ",\"size\":\"%s\",\"quantity\":1}";
        mvc.perform(json(post("/api/orders"), checkout(line.formatted("52")))).andExpect(status().isConflict());
        mvc.perform(json(post("/api/orders"), checkout(line.formatted("52 + 99")))).andExpect(status().isConflict());
        String onlyName = checkout(line.formatted("52 + 60")).replaceFirst("\\{", "{\"recipientName\":\"Amira\",");
        mvc.perform(json(post("/api/orders"), onlyName)).andExpect(status().isBadRequest());
        int before = product("pack-duo-couple").get("stock").asInt();
        String gift = checkout(line.formatted("52 + 60")).replaceFirst("\\{", "{\"gift\":true,\"recipientName\":\"Amira\",\"recipientPhone\":\"20 123 456\",");
        mvc.perform(json(post("/api/orders"), gift)).andExpect(status().isCreated())
                .andExpect(jsonPath("$.gift").value(true)).andExpect(jsonPath("$.recipientName").value("Amira"))
                .andExpect(jsonPath("$.lines[0].size").value("52 + 60"));
        assertThat(product("pack-duo-couple").get("stock").asInt()).isEqualTo(before - 1);
    }

    @Test
    void simultaneousOrdersCannotOversell() throws Exception {
        JsonNode line = product("pack-duo-couple");
        int stock = line.get("stock").asInt(); // Another test may already have bought one.
        String body = checkout("{\"productId\":" + line.get("id") + ",\"size\":\"52 + 60\",\"quantity\":1}");
        Callable<Integer> buy = () -> mvc.perform(json(post("/api/orders"), body)).andReturn().getResponse().getStatus();
        try (var pool = Executors.newFixedThreadPool(8)) {
            var results = pool.invokeAll(IntStream.range(0, 12).mapToObj(i -> buy).toList());
            int created = 0;
            for (var result : results) {
                created += result.get() == 201 ? 1 : 0;
            }
            assertThat(created).isEqualTo(stock);
        }
        assertThat(product("pack-duo-couple").get("stock").asInt()).isZero();
    }

    @Test
    void savingAnOutdatedProductIsRefused() throws Exception {
        ObjectNode studs = (ObjectNode) product("puces-perle");
        ObjectNode input = studs.deepCopy();
        input.set("categoryId", studs.get("category").get("id"));
        input.remove(java.util.List.of("category", "id"));
        input.put("stock", 40);
        String url = "/api/admin/products/" + studs.get("id");
        mvc.perform(json(put(url), input.toString()).header("Authorization", token())).andExpect(status().isOk()).andExpect(jsonPath("$.stock").value(40));
        mvc.perform(json(put(url), input.toString()).header("Authorization", token())).andExpect(status().isConflict());
    }

    @Test
    void uploadsAcceptOnlyRealImages() throws Exception {
        byte[] png = {(byte) 0x89, 'P', 'N', 'G', 13, 10, 26, 10, 0, 0, 0, 0, 0, 0};
        String url = read(mvc.perform(multipart("/api/admin/uploads").file(new MockMultipartFile("file", "a.png", "image/png", png))
                .header("Authorization", token())).andExpect(status().isCreated()).andReturn().getResponse().getContentAsString()).get("url").asString();
        mvc.perform(get(url)).andExpect(status().isOk());
        mvc.perform(multipart("/api/admin/uploads").file(new MockMultipartFile("file", "a.png", "image/png", "<svg onload=alert(1)>".getBytes()))
                .header("Authorization", token())).andExpect(status().isBadRequest());
    }

    private static MockHttpServletRequestBuilder json(MockHttpServletRequestBuilder request, String body) {
        return request.contentType(MediaType.APPLICATION_JSON).content(body);
    }

    private static String checkout(String lines) {
        return "{\"customerName\":\"Test Person\",\"email\":\"t@example.com\",\"phone\":\"20 123 456\",\"address\":\"1 Road\",\"city\":\"Town\",\"postalCode\":\"1000\",\"country\":\"Land\",\"lines\":[" + lines + "]}";
    }

    private JsonNode product(String slug) throws Exception {
        return read(mvc.perform(get("/api/products/" + slug)).andReturn().getResponse().getContentAsString());
    }

    private JsonNode read(String body) {
        return json.readTree(body);
    }

    private String token() throws Exception {
        return "Bearer " + read(mvc.perform(json(post("/api/auth/login"), "{\"email\":\"admin@test.local\",\"password\":\"correct-horse-battery\"}"))
                .andReturn().getResponse().getContentAsString()).get("token").asString();
    }
}

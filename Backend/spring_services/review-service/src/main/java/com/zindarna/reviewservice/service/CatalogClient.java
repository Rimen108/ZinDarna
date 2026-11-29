package com.zindarna.reviewservice.service;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.client.circuitbreaker.CircuitBreakerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class CatalogClient {
    private final RestClient restClient;
    private final CircuitBreakerFactory circuitBreakerFactory;

    public CatalogClient(RestClient.Builder builder,
                         @Value("${services.catalog.base-url}") String catalogBaseUrl,
                         CircuitBreakerFactory circuitBreakerFactory) {
        this.restClient = builder.baseUrl(catalogBaseUrl).build();
        this.circuitBreakerFactory = circuitBreakerFactory;
    }

    /*
     * Optional synchronous inter-service example.
     * The endpoint assumes Catalog Service exposes GET /api/products/{id}.
     * The fallback is returned if Catalog Service is unavailable.
     */
    public JsonNode getProduct(String productId) {
        return (JsonNode) circuitBreakerFactory.create("catalogService").run(
                () -> restClient.get()
                        .uri("/api/products/{id}", productId)
                        .retrieve()
                        .body(JsonNode.class),
                error -> null
        );
    }
}

package com.zindarna.reviewservice.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.zindarna.reviewservice.service.CatalogClient;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/reviews/catalog")
public class CatalogProxyController {
    private final CatalogClient catalogClient;

    public CatalogProxyController(CatalogClient catalogClient) {
        this.catalogClient = catalogClient;
    }

    @GetMapping("/products/{productId}")
    public JsonNode getProductThroughCatalog(@PathVariable String productId) {
        JsonNode result = catalogClient.getProduct(productId);
        if (result == null) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Catalog Service indisponible ou produit introuvable");
        }
        return result;
    }
}

package com.zindarna.reviewservice.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ReviewRequest(
        @NotBlank(message = "productId est obligatoire")
        String productId,

        @Min(value = 1, message = "La note minimale est 1")
        @Max(value = 5, message = "La note maximale est 5")
        int rating,

        @NotBlank(message = "Le commentaire est obligatoire")
        @Size(max = 1000, message = "Le commentaire ne doit pas dépasser 1000 caractères")
        String comment
) {
}

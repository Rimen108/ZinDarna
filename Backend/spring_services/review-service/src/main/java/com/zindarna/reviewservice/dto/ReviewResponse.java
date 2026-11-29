package com.zindarna.reviewservice.dto;

import java.time.Instant;

public record ReviewResponse(
        String id,
        String productId,
        String customerId,
        int rating,
        String comment,
        Instant createdAt,
        Instant updatedAt
) {
}

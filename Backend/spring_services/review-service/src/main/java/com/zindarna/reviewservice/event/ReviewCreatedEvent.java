package com.zindarna.reviewservice.event;

import java.time.Instant;

public record ReviewCreatedEvent(
        String reviewId,
        String productId,
        String customerId,
        int rating,
        Instant createdAt
) {
}

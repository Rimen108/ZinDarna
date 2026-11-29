package com.zindarna.reviewservice.event;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

/*
 * Demonstration listener: this service can consume the event it publishes.
 * In a multi-service setup, Catalog/Notification services can consume the
 * review-created topic with their own consumer groups.
 */
@Component
public class ReviewEventConsumer {
    private static final Logger log = LoggerFactory.getLogger(ReviewEventConsumer.class);

    @KafkaListener(topics = "${app.kafka.topic.review-created}",
                   groupId = "${spring.kafka.consumer.group-id}")
    public void handleReviewCreated(ReviewCreatedEvent event) {
        log.info("Kafka event received: reviewId={}, productId={}, rating={}",
                event.reviewId(), event.productId(), event.rating());
    }
}

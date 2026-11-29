package com.zindarna.reviewservice.event;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;

@Component
public class ReviewEventProducer {
    private final KafkaTemplate<Object, Object> kafkaTemplate;
    private final String topic;

    public ReviewEventProducer(
            KafkaTemplate<Object, Object> kafkaTemplate,
            @Value("${app.kafka.topic.review-created}") String topic) {
        this.kafkaTemplate = kafkaTemplate;
        this.topic = topic;
    }

    public void publishReviewCreated(ReviewCreatedEvent event) {
        kafkaTemplate.send(topic, event.productId(), event);
    }
}

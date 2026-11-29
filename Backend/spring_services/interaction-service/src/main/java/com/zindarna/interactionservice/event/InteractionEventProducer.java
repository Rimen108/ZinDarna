package com.zindarna.interactionservice.event;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class InteractionEventProducer {

    private static final String TOPIC = "interaction-events";

    private final KafkaTemplate<String, InteractionEvent> kafkaTemplate;

    public InteractionEventProducer(
            KafkaTemplate<String, InteractionEvent> kafkaTemplate
    ) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void publishEvent(InteractionEvent event) {

        kafkaTemplate.send(TOPIC, event.getTargetId(), event);

    }
}
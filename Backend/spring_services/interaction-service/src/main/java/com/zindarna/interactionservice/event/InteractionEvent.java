package com.zindarna.interactionservice.event;

import java.time.LocalDateTime;

public class InteractionEvent {

    private String eventType;
    private String actorId;
    private String targetId;
    private String content;
    private LocalDateTime createdAt;

    public InteractionEvent() {
    }

    public InteractionEvent(
            String eventType,
            String actorId,
            String targetId,
            String content
    ) {
        this.eventType = eventType;
        this.actorId = actorId;
        this.targetId = targetId;
        this.content = content;
        this.createdAt = LocalDateTime.now();
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public String getActorId() {
        return actorId;
    }

    public void setActorId(String actorId) {
        this.actorId = actorId;
    }

    public String getTargetId() {
        return targetId;
    }

    public void setTargetId(String targetId) {
        this.targetId = targetId;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
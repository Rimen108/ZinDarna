package com.zindarna.interactionservice.repository;

import com.zindarna.interactionservice.model.Conversation;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ConversationRepository extends MongoRepository<Conversation, String> {

    List<Conversation> findByParticipantIdsContainingOrderByUpdatedAtDesc(
            String participantId
    );
}
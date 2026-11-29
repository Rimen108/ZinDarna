package com.zindarna.interactionservice.service;

import com.zindarna.interactionservice.model.Conversation;
import com.zindarna.interactionservice.repository.ConversationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ConversationService {

    private final ConversationRepository conversationRepository;

    public ConversationService(ConversationRepository conversationRepository) {
        this.conversationRepository = conversationRepository;
    }

    public Conversation createConversation(String firstUserId, String secondUserId) {

        if (firstUserId.equals(secondUserId)) {
            throw new IllegalArgumentException(
                    "A user cannot create a conversation with themselves."
            );
        }

        List<Conversation> conversations =
                conversationRepository.findByParticipantIdsContainingOrderByUpdatedAtDesc(firstUserId);

        for (Conversation conversation : conversations) {
            if (conversation.getParticipantIds().contains(secondUserId)) {
                return conversation;
            }
        }

        Conversation conversation = new Conversation();
        conversation.setParticipantIds(List.of(firstUserId, secondUserId));

        return conversationRepository.save(conversation);
    }

    public List<Conversation> getUserConversations(String userId) {
        return conversationRepository.findByParticipantIdsContainingOrderByUpdatedAtDesc(userId);
    }
}
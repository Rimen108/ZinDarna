
package com.zindarna.interactionservice.service;

import com.zindarna.interactionservice.model.Conversation;
import com.zindarna.interactionservice.model.Message;
import com.zindarna.interactionservice.repository.ConversationRepository;
import com.zindarna.interactionservice.repository.MessageRepository;
import com.zindarna.interactionservice.event.InteractionEvent;
import com.zindarna.interactionservice.event.InteractionEventProducer;

import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class MessageService {

    private final MessageRepository messageRepository;
    private final ConversationRepository conversationRepository;
    private final MongoTemplate mongoTemplate;
    private final InteractionEventProducer eventProducer;

    public MessageService(
            MessageRepository messageRepository,
            ConversationRepository conversationRepository,
            MongoTemplate mongoTemplate,
            InteractionEventProducer eventProducer
    ) {
        this.messageRepository = messageRepository;
        this.conversationRepository = conversationRepository;
        this.mongoTemplate = mongoTemplate;
        this.eventProducer = eventProducer;
    }

    // Verify that the user belongs to the conversation
    private Conversation verifyParticipant(
            String conversationId,
            String userId
    ) {
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Conversation not found.")
                );

        if (!conversation.getParticipantIds().contains(userId)) {
            throw new org.springframework.security.access.AccessDeniedException(
                    "You are not a participant in this conversation."
            );
        }

        return conversation;
    }

    // Send a message
    public Message sendMessage(
            String conversationId,
            String senderId,
            String content
    ) {
        if (content == null || content.isBlank()) {
            throw new IllegalArgumentException(
                    "Message content cannot be empty."
            );
        }

        Conversation conversation =
                verifyParticipant(conversationId, senderId);

        Message message = new Message(conversationId, senderId, content);

        Message savedMessage = messageRepository.save(message);

        conversation.setLastMessage(content);
        conversation.setUpdatedAt(LocalDateTime.now());

        conversationRepository.save(conversation);

        String receiverId = conversation.getParticipantIds()
                .stream()
                .filter(id -> !id.equals(senderId))
                .findFirst()
                .orElseThrow(() ->
                        new IllegalArgumentException("Recipient not found.")
                );

        InteractionEvent event = new InteractionEvent(
                "NEW_MESSAGE",
                senderId,
                receiverId,
                content
        );

        eventProducer.publishEvent(event);

        return savedMessage;
    }

    // Get conversation messages
    public List<Message> getConversationMessages(
            String conversationId,
            String userId
    ) {
        verifyParticipant(conversationId, userId);

        return messageRepository
                .findByConversationIdOrderBySentAtAsc(conversationId);
    }

    // Count unread messages
    public long countUnreadMessages(
            String conversationId,
            String userId
    ) {
        verifyParticipant(conversationId, userId);

        return messageRepository
                .countByConversationIdAndReadFalseAndSenderIdNot(
                        conversationId,
                        userId
                );
    }

    // Get unread messages
    public List<Message> getUnreadMessages(
            String conversationId,
            String userId
    ) {
        verifyParticipant(conversationId, userId);

        return messageRepository
                .findByConversationIdAndSenderIdNotAndReadFalse(
                        conversationId,
                        userId
                );
    }

    // Mark received messages as read
    public void markMessagesAsRead(
            String conversationId,
            String userId
    ) {
        verifyParticipant(conversationId, userId);

        Query query = new Query(
                Criteria.where("conversationId").is(conversationId)
                        .and("senderId").ne(userId)
                        .and("read").is(false)
        );

        Update update = new Update().set("read", true);

        mongoTemplate.updateMulti(query, update, Message.class);
    }
}

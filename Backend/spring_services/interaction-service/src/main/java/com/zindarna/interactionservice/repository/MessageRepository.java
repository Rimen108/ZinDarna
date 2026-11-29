package com.zindarna.interactionservice.repository;

import com.zindarna.interactionservice.model.Message;
import org.springframework.data.mongodb.repository.MongoRepository;




import java.util.List;

public interface MessageRepository extends MongoRepository<Message, String> {

    List<Message> findByConversationIdOrderBySentAtAsc(String conversationId);

    long countByConversationIdAndReadFalseAndSenderIdNot(
            String conversationId,
            String userId
    );

    List<Message> findByConversationIdAndSenderIdNotAndReadFalse(
            String conversationId,
            String userId
    );

}
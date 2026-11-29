
package com.zindarna.interactionservice.controller;

import com.zindarna.interactionservice.model.Message;
import com.zindarna.interactionservice.service.MessageService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interactions/messages")
public class MessageController {

    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    // Send a message
    @PostMapping
    public ResponseEntity<Message> sendMessage(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam String conversationId,
            @RequestParam String content
    ) {
        String senderId = jwt.getSubject();

        return ResponseEntity.ok(
                messageService.sendMessage(
                        conversationId,
                        senderId,
                        content
                )
        );
    }

    // Get conversation messages
    @GetMapping("/conversation/{conversationId}")
    public ResponseEntity<List<Message>> getConversationMessages(
            @PathVariable String conversationId,
            @AuthenticationPrincipal Jwt jwt
    ) {
        String userId = jwt.getSubject();

        return ResponseEntity.ok(
                messageService.getConversationMessages(
                        conversationId,
                        userId
                )
        );
    }

    // Count unread messages
    @GetMapping("/unread/{conversationId}/{userId}")
    public ResponseEntity<Long> countUnreadMessages(
            @PathVariable String conversationId,
            @PathVariable String userId,
            @AuthenticationPrincipal Jwt jwt
    ) {
        String authenticatedUserId = jwt.getSubject();

        if (!authenticatedUserId.equals(userId)) {
            return ResponseEntity.status(403).build();
        }

        return ResponseEntity.ok(
                messageService.countUnreadMessages(
                        conversationId,
                        authenticatedUserId
                )
        );
    }

    // Get unread messages
    @GetMapping("/unread/list/{conversationId}/{userId}")
    public ResponseEntity<List<Message>> getUnreadMessages(
            @PathVariable String conversationId,
            @PathVariable String userId,
            @AuthenticationPrincipal Jwt jwt
    ) {
        String authenticatedUserId = jwt.getSubject();

        if (!authenticatedUserId.equals(userId)) {
            return ResponseEntity.status(403).build();
        }

        return ResponseEntity.ok(
                messageService.getUnreadMessages(
                        conversationId,
                        authenticatedUserId
                )
        );
    }

    // Mark messages as read
    @PutMapping("/read/{conversationId}/{userId}")
    public ResponseEntity<String> markMessagesAsRead(
            @PathVariable String conversationId,
            @PathVariable String userId,
            @AuthenticationPrincipal Jwt jwt
    ) {
        String authenticatedUserId = jwt.getSubject();

        if (!authenticatedUserId.equals(userId)) {
            return ResponseEntity.status(403).build();
        }

        messageService.markMessagesAsRead(
                conversationId,
                authenticatedUserId
        );

        return ResponseEntity.ok(
                "Messages marked as read successfully."
        );
    }
}

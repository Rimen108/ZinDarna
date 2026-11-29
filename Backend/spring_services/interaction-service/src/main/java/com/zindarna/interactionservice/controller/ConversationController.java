
package com.zindarna.interactionservice.controller;

import com.zindarna.interactionservice.model.Conversation;
import com.zindarna.interactionservice.service.ConversationService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interactions/conversations")
public class ConversationController {

    private final ConversationService conversationService;

    public ConversationController(ConversationService conversationService) {
        this.conversationService = conversationService;
    }

    // Create a conversation
    @PostMapping
    public ResponseEntity<Conversation> createConversation(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam String secondUserId) {

        String firstUserId = jwt.getSubject();

        Conversation conversation =
                conversationService.createConversation(
                        firstUserId,
                        secondUserId
                );

        return ResponseEntity.ok(conversation);
    }

    // Get conversations of the authenticated user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Conversation>> getUserConversations(
            @PathVariable String userId,
            @AuthenticationPrincipal Jwt jwt) {

        String authenticatedUserId = jwt.getSubject();

        if (!authenticatedUserId.equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(
                conversationService.getUserConversations(
                        authenticatedUserId
                )
        );
    }
}


package com.zindarna.interactionservice.controller;

import com.zindarna.interactionservice.model.Like;
import com.zindarna.interactionservice.service.LikeService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interactions/likes")
public class LikeController {

    private final LikeService likeService;

    public LikeController(LikeService likeService) {
        this.likeService = likeService;
    }

    // Add a like
    @PostMapping
    public ResponseEntity<Like> addLike(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam String contentId) {

        String userId = jwt.getSubject();

        return ResponseEntity.ok(
                likeService.addLike(userId, contentId)
        );
    }

    // Remove a like
    @DeleteMapping
    public ResponseEntity<Void> removeLike(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam String contentId) {

        String userId = jwt.getSubject();

        likeService.removeLike(userId, contentId);

        return ResponseEntity.noContent().build();
    }

    // Get likes for content
    @GetMapping("/content/{contentId}")
    public ResponseEntity<List<Like>> getLikesByContent(
            @PathVariable String contentId) {

        return ResponseEntity.ok(
                likeService.getLikesByContent(contentId)
        );
    }

    // Get likes by user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Like>> getLikesByUser(
            @PathVariable String userId,
            @AuthenticationPrincipal Jwt jwt) {

        String authenticatedUserId = jwt.getSubject();

        if (!authenticatedUserId.equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(
                likeService.getLikesByUser(authenticatedUserId)
        );
    }

    // Count likes
    @GetMapping("/count/{contentId}")
    public ResponseEntity<Long> countLikes(
            @PathVariable String contentId) {

        return ResponseEntity.ok(
                likeService.countLikes(contentId)
        );
    }
}

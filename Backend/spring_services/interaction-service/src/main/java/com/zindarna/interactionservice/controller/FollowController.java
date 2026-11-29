
package com.zindarna.interactionservice.controller;

import com.zindarna.interactionservice.model.Follow;
import com.zindarna.interactionservice.service.FollowService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/interactions/follows")
public class FollowController {

    private final FollowService followService;

    public FollowController(FollowService followService) {
        this.followService = followService;
    }

    // Follow a user
    @PostMapping
    public ResponseEntity<Follow> followUser(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam String followingId) {

        String followerId = jwt.getSubject();

        return ResponseEntity.ok(
                followService.followUser(followerId, followingId)
        );
    }

    // Unfollow a user
    @DeleteMapping
    public ResponseEntity<Void> unfollowUser(
            @AuthenticationPrincipal Jwt jwt,
            @RequestParam String followingId) {

        String followerId = jwt.getSubject();

        followService.unfollowUser(followerId, followingId);

        return ResponseEntity.noContent().build();
    }

    // Get users followed by a user
    @GetMapping("/{userId}/following")
    public ResponseEntity<List<Follow>> getFollowing(
            @PathVariable String userId,
            @AuthenticationPrincipal Jwt jwt) {

        String authenticatedUserId = jwt.getSubject();

        if (!authenticatedUserId.equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(
                followService.getFollowing(authenticatedUserId)
        );
    }

    // Get followers of a user
    @GetMapping("/{userId}/followers")
    public ResponseEntity<List<Follow>> getFollowers(
            @PathVariable String userId) {

        return ResponseEntity.ok(
                followService.getFollowers(userId)
        );
    }

    // Count following
    @GetMapping("/{userId}/following/count")
    public ResponseEntity<Long> countFollowing(
            @PathVariable String userId,
            @AuthenticationPrincipal Jwt jwt) {

        String authenticatedUserId = jwt.getSubject();

        if (!authenticatedUserId.equals(userId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }

        return ResponseEntity.ok(
                followService.countFollowing(authenticatedUserId)
        );
    }

    // Count followers
    @GetMapping("/{userId}/followers/count")
    public ResponseEntity<Long> countFollowers(
            @PathVariable String userId) {

        return ResponseEntity.ok(
                followService.countFollowers(userId)
        );
    }
}


package com.zindarna.interactionservice.service;

import com.zindarna.interactionservice.event.InteractionEvent;
import com.zindarna.interactionservice.event.InteractionEventProducer;
import com.zindarna.interactionservice.exception.DuplicateFollowException;
import com.zindarna.interactionservice.model.Follow;
import com.zindarna.interactionservice.repository.FollowRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FollowService {

    private final FollowRepository followRepository;
    private final InteractionEventProducer eventProducer;

    public FollowService(
            FollowRepository followRepository,
            InteractionEventProducer eventProducer
    ) {
        this.followRepository = followRepository;
        this.eventProducer = eventProducer;
    }

    // Follow a user
    public Follow followUser(String followerId, String followingId) {

        if (followerId.equals(followingId)) {
            throw new IllegalArgumentException("You cannot follow yourself.");
        }

        if (followRepository.existsByFollowerIdAndFollowingId(
                followerId, followingId)) {
            throw new DuplicateFollowException("You already follow this user.");
        }

        Follow follow = new Follow(followerId, followingId);
        Follow savedFollow = followRepository.save(follow);

        // Publish a Kafka event
        InteractionEvent event = new InteractionEvent(
                "NEW_FOLLOW",
                followerId,
                followingId,
                "You have a new follower."
        );

        eventProducer.publishEvent(event);

        return savedFollow;
    }

    // Unfollow a user
    public void unfollowUser(String followerId, String followingId) {

        Follow follow = followRepository
                .findByFollowerIdAndFollowingId(followerId, followingId)
                .orElseThrow(() -> new IllegalArgumentException("Follow not found."));

        followRepository.delete(follow);
    }

    // Get users followed by a user
    public List<Follow> getFollowing(String userId) {
        return followRepository.findByFollowerId(userId);
    }

    // Get followers of a user
    public List<Follow> getFollowers(String userId) {
        return followRepository.findByFollowingId(userId);
    }

    // Count following
    public long countFollowing(String userId) {
        return followRepository.countByFollowerId(userId);
    }

    // Count followers
    public long countFollowers(String userId) {
        return followRepository.countByFollowingId(userId);
    }
}

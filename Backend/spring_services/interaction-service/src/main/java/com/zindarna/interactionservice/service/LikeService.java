
package com.zindarna.interactionservice.service;

import com.zindarna.interactionservice.event.InteractionEvent;
import com.zindarna.interactionservice.event.InteractionEventProducer;
import com.zindarna.interactionservice.exception.DuplicateLikeException;
import com.zindarna.interactionservice.model.Like;
import com.zindarna.interactionservice.repository.LikeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LikeService {

    private final LikeRepository likeRepository;
    private final InteractionEventProducer eventProducer;

    public LikeService(
            LikeRepository likeRepository,
            InteractionEventProducer eventProducer
    ) {
        this.likeRepository = likeRepository;
        this.eventProducer = eventProducer;
    }

    // Add a like
    public Like addLike(String userId, String contentId) {

        if (likeRepository.existsByUserIdAndContentId(userId, contentId)) {
            throw new DuplicateLikeException("You have already liked this content.");
        }

        Like like = new Like(userId, contentId);
        Like savedLike = likeRepository.save(like);

        // Publish a Kafka event
        InteractionEvent event = new InteractionEvent(
                "NEW_LIKE",
                userId,
                contentId,
                "Your content received a new like."
        );

        eventProducer.publishEvent(event);

        return savedLike;
    }

    // Remove a like
    public void removeLike(String userId, String contentId) {

        Like like = likeRepository
                .findByUserIdAndContentId(userId, contentId)
                .orElseThrow(() -> new IllegalArgumentException("Like not found."));

        likeRepository.delete(like);
    }

    // Get all likes for content
    public List<Like> getLikesByContent(String contentId) {
        return likeRepository.findByContentId(contentId);
    }

    // Get all likes by user
    public List<Like> getLikesByUser(String userId) {
        return likeRepository.findByUserId(userId);
    }

    // Count likes
    public long countLikes(String contentId) {
        return likeRepository.countByContentId(contentId);
    }
}

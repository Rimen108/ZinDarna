package com.zindarna.reviewservice.service;

import com.zindarna.reviewservice.dto.ReviewRequest;
import com.zindarna.reviewservice.dto.ReviewResponse;
import com.zindarna.reviewservice.event.ReviewCreatedEvent;
import com.zindarna.reviewservice.event.ReviewEventProducer;
import com.zindarna.reviewservice.model.Review;
import com.zindarna.reviewservice.repository.ReviewRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.List;

@Service
public class ReviewService {
    private final ReviewRepository repository;
    private final ReviewEventProducer eventProducer;

    public ReviewService(ReviewRepository repository, ReviewEventProducer eventProducer) {
        this.repository = repository;
        this.eventProducer = eventProducer;
    }

    public ReviewResponse create(ReviewRequest request, String customerId) {
        Review review = new Review(
                request.productId().trim(),
                customerId,
                request.rating(),
                request.comment().trim()
        );
        Review saved = repository.save(review);

        eventProducer.publishReviewCreated(new ReviewCreatedEvent(
                saved.getId(), saved.getProductId(), saved.getCustomerId(),
                saved.getRating(), saved.getCreatedAt()
        ));
        return toResponse(saved);
    }

    public List<ReviewResponse> findByProduct(String productId) {
        return repository.findByProductIdOrderByCreatedAtDesc(productId)
                .stream().map(this::toResponse).toList();
    }

    public List<ReviewResponse> findMine(String customerId) {
        return repository.findByCustomerIdOrderByCreatedAtDesc(customerId)
                .stream().map(this::toResponse).toList();
    }

    public ReviewResponse findById(String id) {
        return toResponse(getReview(id));
    }

    public ReviewResponse update(String id, ReviewRequest request, String customerId) {
        Review review = getReview(id);
        checkOwner(review, customerId);
        review.setProductId(request.productId().trim());
        review.setRating(request.rating());
        review.setComment(request.comment().trim());
        review.setUpdatedAt(Instant.now());
        return toResponse(repository.save(review));
    }

    public void delete(String id, String customerId) {
        Review review = getReview(id);
        checkOwner(review, customerId);
        repository.delete(review);
    }

    private Review getReview(String id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Avis introuvable"));
    }

    private void checkOwner(Review review, String customerId) {
        if (!review.getCustomerId().equals(customerId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Vous ne pouvez modifier que vos propres avis");
        }
    }

    private ReviewResponse toResponse(Review review) {
        return new ReviewResponse(review.getId(), review.getProductId(), review.getCustomerId(),
                review.getRating(), review.getComment(), review.getCreatedAt(), review.getUpdatedAt());
    }
}

package com.zindarna.reviewservice.controller;

import com.zindarna.reviewservice.dto.ReviewRequest;
import com.zindarna.reviewservice.dto.ReviewResponse;
import com.zindarna.reviewservice.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
public class ReviewController {
    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    // Public: display reviews for a product
    @GetMapping("/product/{productId}")
    public List<ReviewResponse> getByProduct(@PathVariable String productId) {
        return reviewService.findByProduct(productId);
    }

    // Public: display one review
    @GetMapping("/{id}")
    public ReviewResponse getById(@PathVariable String id) {
        return reviewService.findById(id);
    }

    // Authenticated: create a review
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ReviewResponse create(@Valid @RequestBody ReviewRequest request, Authentication authentication) {
        return reviewService.create(request, authentication.getName());
    }

    // Authenticated: current user's reviews
    @GetMapping("/my-reviews")
    public List<ReviewResponse> getMine(Authentication authentication) {
        return reviewService.findMine(authentication.getName());
    }

    @PutMapping("/{id}")
    public ReviewResponse update(@PathVariable String id,
                                 @Valid @RequestBody ReviewRequest request,
                                 Authentication authentication) {
        return reviewService.update(id, request, authentication.getName());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable String id, Authentication authentication) {
        reviewService.delete(id, authentication.getName());
    }
}

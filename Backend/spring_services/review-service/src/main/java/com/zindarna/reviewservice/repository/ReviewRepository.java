package com.zindarna.reviewservice.repository;

import com.zindarna.reviewservice.model.Review;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface ReviewRepository extends MongoRepository<Review, String> {
    List<Review> findByProductIdOrderByCreatedAtDesc(String productId);
    List<Review> findByCustomerIdOrderByCreatedAtDesc(String customerId);
}

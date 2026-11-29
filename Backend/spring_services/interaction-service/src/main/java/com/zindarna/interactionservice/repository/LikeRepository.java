
package com.zindarna.interactionservice.repository;

import com.zindarna.interactionservice.model.Like;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface LikeRepository extends MongoRepository<Like, String> {

    Optional<Like> findByUserIdAndContentId(String userId, String contentId);

    List<Like> findByContentId(String contentId);

    List<Like> findByUserId(String userId);

    long countByContentId(String contentId);

    boolean existsByUserIdAndContentId(String userId, String contentId);
}

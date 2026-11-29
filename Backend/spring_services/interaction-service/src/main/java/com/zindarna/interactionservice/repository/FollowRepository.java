
package com.zindarna.interactionservice.repository;

import com.zindarna.interactionservice.model.Follow;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;
import java.util.Optional;

public interface FollowRepository extends MongoRepository<Follow, String> {

    Optional<Follow> findByFollowerIdAndFollowingId(
            String followerId, String followingId);

    List<Follow> findByFollowerId(String followerId);

    List<Follow> findByFollowingId(String followingId);

    long countByFollowerId(String followerId);

    long countByFollowingId(String followingId);

    boolean existsByFollowerIdAndFollowingId(
            String followerId, String followingId);
}

package com.kys.novelia.repository;

import com.kys.novelia.entity.Author;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AuthorRepository extends JpaRepository<Author, Long> {
    boolean existsByUserId(Long userId);
    boolean existsByPenName(String penName);
    Optional<Author> findByUserId(Long userId);
}

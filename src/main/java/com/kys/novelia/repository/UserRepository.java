package com.kys.novelia.repository;

import com.kys.novelia.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    boolean existsByEmail(String email); //인터페이스 메서드 선언 시 public 생략이 관례
    Optional<User> findByEmail(String email);
}

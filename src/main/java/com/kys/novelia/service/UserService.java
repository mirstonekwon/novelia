package com.kys.novelia.service;

import com.kys.novelia.dto.SignUpReqDTO;
import com.kys.novelia.repository.UserRepository;
import com.kys.novelia.user.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    @Transactional
    public Long signUp(SignUpReqDTO request) {
        if(userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("이미 가입된 이메일입니다.");
        }

        User user = User.builder()
            .email(request.getEmail())
            .password(request.getPassword())
            .nickname(request.getNickname())
            .build();

        return userRepository.save(user).getId();
    }
}

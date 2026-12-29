package com.kys.novelia.service;

import ch.qos.logback.core.status.ErrorStatus;
import com.kys.novelia.dto.LoginReqDTO;
import com.kys.novelia.dto.TokenResDTO;
import com.kys.novelia.dto.SignUpReqDTO;
import com.kys.novelia.exception.BusinessException;
import com.kys.novelia.repository.UserRepository;
import com.kys.novelia.entity.User;
import com.kys.novelia.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Transactional
    public TokenResDTO signUp(SignUpReqDTO request) {
        if(userRepository.existsByEmail(request.getEmail())) {
            throw new BusinessException(HttpStatus.CONFLICT, "이미 가입된 이메일입니다.");
        }

        User user = User.builder()
            .email(request.getEmail())
            .password(passwordEncoder.encode(request.getPassword()))
            .nickname(request.getNickname())
            .build();

        Long userId = userRepository.save(user).getId();

        return new TokenResDTO(jwtUtil.createAccessToken(userId));
    }

    @Transactional
    public TokenResDTO login(LoginReqDTO request) {
        User user = userRepository.findByEmail(request.email())
            .orElseThrow(() -> new BusinessException(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다."));

        if(!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new BusinessException(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다.");
        }

        return new TokenResDTO(jwtUtil.createAccessToken(user.getId()));
    }
}

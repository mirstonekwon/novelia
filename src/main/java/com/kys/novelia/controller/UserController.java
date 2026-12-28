package com.kys.novelia.controller;

import com.kys.novelia.dto.LoginReqDTO;
import com.kys.novelia.dto.SignUpReqDTO;
import com.kys.novelia.dto.TokenResDTO;
import com.kys.novelia.service.UserService;
import jakarta.validation.Valid;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping("/signup")
    public HttpEntity<TokenResDTO> signUp(@Valid @RequestBody SignUpReqDTO request) {
        TokenResDTO token = userService.signUp(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(token); //201
    }

    @PostMapping("/login")
    public HttpEntity<TokenResDTO> login(@Valid @RequestBody LoginReqDTO request) {
        TokenResDTO token = userService.login(request);
        return ResponseEntity.ok(token);
    }

    @GetMapping("/test")
    public HttpEntity<Long> test(@AuthenticationPrincipal Long userId) {
        return ResponseEntity.ok(userId);
    }
}

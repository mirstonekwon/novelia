package com.kys.novelia.controller;

import com.kys.novelia.dto.SignUpReqDTO;
import com.kys.novelia.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping(name = "/signup")
    public HttpEntity<Long> signUp(@Valid @RequestBody SignUpReqDTO request) {
        Long userId = userService.signUp(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(userId);
    }
}

package com.kys.novelia.controller;

import com.kys.novelia.dto.AuthorRegisterReqDTO;
import com.kys.novelia.dto.AuthorResDTO;
import com.kys.novelia.service.AuthorService;
import jakarta.validation.Valid;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/authors")
@RequiredArgsConstructor
public class AuthorController {

    private final AuthorService authorService;

    @PostMapping
    public ResponseEntity<AuthorResDTO> register(
        @AuthenticationPrincipal Long userId,
        @Valid @RequestBody AuthorRegisterReqDTO request) {

        return ResponseEntity.status(HttpStatus.CREATED).body(authorService.register(userId, request));
    }
}

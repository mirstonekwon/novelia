package com.kys.novelia.service;

import com.kys.novelia.dto.AuthorRegisterReqDTO;
import com.kys.novelia.dto.AuthorResDTO;
import com.kys.novelia.entity.Author;
import com.kys.novelia.entity.User;
import com.kys.novelia.exception.BusinessException;
import com.kys.novelia.repository.AuthorRepository;
import com.kys.novelia.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthorService {

    private final UserRepository userRepository;
    private final AuthorRepository authorRepository;

    @Transactional
    public AuthorResDTO register(Long userId, AuthorRegisterReqDTO request) {

        if(authorRepository.existsByUserId(userId)) {
            throw new BusinessException(HttpStatus.CONFLICT, "이미 작가로 등록되어 있습니다.");
        }

        if(authorRepository.existsByPenName(request.penName())) {
            throw new BusinessException(HttpStatus.CONFLICT, "이미 누군가 사용중인 필명입니다.");
        }

        User user = userRepository.findById(userId)
            .orElseThrow(() -> new BusinessException(HttpStatus.NOT_FOUND, "존재하지 않는 회원입니다."));

        Author author = Author.builder()
            .user(user)
            .penName(request.penName())
            .build();

        return AuthorResDTO.from(authorRepository.save(author));
    }

    @Transactional
    public AuthorResDTO getMyAuthor(Long userId) {

        Author author = authorRepository.findByUserId(userId)
            .orElseThrow(() -> new BusinessException(HttpStatus.NOT_FOUND, "작가로 등록되어 있지 않습니다."));
        return AuthorResDTO.from(author);
    }
}

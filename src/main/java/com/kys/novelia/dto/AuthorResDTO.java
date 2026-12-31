package com.kys.novelia.dto;

import com.kys.novelia.entity.Author;

public record AuthorResDTO(Long id, String penName) {
    public static AuthorResDTO from(Author author) {
        return new AuthorResDTO(author.getId(), author.getPenName());
    }
}

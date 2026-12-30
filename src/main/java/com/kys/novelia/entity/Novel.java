package com.kys.novelia.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@Table(name = "novels")
@NoArgsConstructor
public class Novel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, length = 1000)
    private String description;

    @Enumerated(EnumType.STRING) // Enum 타입을 DB 저장할때 순서번호가 아닌 Enum상수명으로 저장되도록 설정
    @Column(nullable = false)
    private Genre genre;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NovelStatus status;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "author_id", nullable = false)
    private Author author;

    @Builder
    public Novel(String title, String description, Genre genre, NovelStatus status, Author author) {
        this.title = title;
        this.description = description;
        this.genre = genre;
        this.status = status;
        this.author = author;
    }
}

package com.kys.novelia.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@Table(name = "authors")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Author {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String penName;

    @OneToOne(fetch = FetchType.LAZY) // optional = false : 참조 대상(User)가 반드시 존재해야 한다(nullable = false 와 비슷한 효과이므로 생략)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Builder
    public Author(String penName, User user) {
        this.penName = penName;
        this.user = user;
    }
}

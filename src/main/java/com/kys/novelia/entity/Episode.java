package com.kys.novelia.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@Table(name = "episodes")
@NoArgsConstructor
public class Episode {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "episode_no", nullable = false)
    private int episodeNo;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, columnDefinition = "LONGTEXT") // DB 속성 생성될때 String의 매칭 타입인 VARCHAR(255)이 아닌 LONGTEXT으로 생성되도록 설정
    private String content;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "novel_id", nullable = false)
    private Novel novel;

    @Builder
    public Episode(int episodeNo, String title, String content, Novel novel) {
        this.episodeNo = episodeNo;
        this.title = title;
        this.content = content;
        this.novel = novel;
    }
}

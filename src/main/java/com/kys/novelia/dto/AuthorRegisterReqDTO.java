package com.kys.novelia.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AuthorRegisterReqDTO(
    @NotBlank(message = "필명을 입력해 주세요.")
    @Size(max = 12, message = "필명은 12자 이하이어야 합니다.")
    String penName
) {}

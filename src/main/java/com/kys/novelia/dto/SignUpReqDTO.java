package com.kys.novelia.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class SignUpReqDTO {

    @NotBlank @Email
    private String email;

    @NotBlank @Size(min = 8, max = 32, message = "비밀번호는 8자 이상, 32자 이하이어야 합니다.")
    private String password;

    @NotBlank
    private String nickname;
}

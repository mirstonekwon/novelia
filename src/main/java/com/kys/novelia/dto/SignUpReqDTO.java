package com.kys.novelia.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor //@Setter가 없어도 컨트롤러에서 DTO 생성할때 @Getter만으로도 필드 값을 set 해준다
public class SignUpReqDTO {

    @NotBlank @Email
    private String email;

    @NotBlank @Size(min = 8, max = 32, message = "비밀번호는 8자 이상, 32자 이하이어야 합니다.")
    private String password;

    @NotBlank
    private String nickname;
}

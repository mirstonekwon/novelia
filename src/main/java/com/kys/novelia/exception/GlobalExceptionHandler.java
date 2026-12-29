package com.kys.novelia.exception;

import com.kys.novelia.dto.ErrorResDTO;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ErrorResDTO> handleBusinessException(BusinessException e) { // 내가 직접 throw 하는 의도된 예외
        return ResponseEntity.status(e.getStatus())
            .body(new ErrorResDTO(e.getMessage()));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class) // RequestDTO의 @Valid 검증 실패
    public ResponseEntity<ErrorResDTO> handleValidException(MethodArgumentNotValidException e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
            .body(new ErrorResDTO(e.getBindingResult().getFieldErrors().getFirst().getDefaultMessage()));
    }

    @ExceptionHandler(DataIntegrityViolationException.class) // DB 제약 조건 위반(@Column(unique = true) 제약 등)
    public ResponseEntity<ErrorResDTO> handleDataIntegrityException(DataIntegrityViolationException e) {
        return ResponseEntity.status(HttpStatus.CONFLICT).body(new ErrorResDTO("이미 사용 중인 이메일 입니다."));
    }
}

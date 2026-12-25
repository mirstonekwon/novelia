package com.kys.novelia.dto;

import jakarta.validation.constraints.NotBlank;

public record LoginReqDTO(@NotBlank String email, @NotBlank String password) {}
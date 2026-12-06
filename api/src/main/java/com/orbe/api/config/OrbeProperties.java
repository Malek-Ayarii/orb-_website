package com.orbe.api.config;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.nio.file.Path;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.validation.annotation.Validated;

/** Startup fails if the admin credentials or signing secret are missing. */
@Validated
@ConfigurationProperties("orbe")
public record OrbeProperties(
        @NotBlank @Email String adminEmail,
        @NotNull @Size(min = 12) String adminPassword,
        @NotNull @Size(min = 32) String jwtSecret,
        @NotNull Path uploadDir,
        boolean seed) {
}

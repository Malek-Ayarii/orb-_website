package com.orbe.api.auth;

import com.orbe.api.config.OrbeProperties;
import com.orbe.api.web.ApiException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Duration;
import java.time.Instant;
import org.springframework.http.HttpStatus;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuthController {
    private static final Duration SESSION = Duration.ofHours(8);

    public record Login(@NotBlank String email, @NotBlank String password) {
    }

    public record Session(String token, String email, Instant expiresAt) {
    }

    private final OrbeProperties properties;
    private final JwtEncoder encoder;

    public AuthController(OrbeProperties properties, JwtEncoder encoder) {
        this.properties = properties;
        this.encoder = encoder;
    }

    @PostMapping("/api/auth/login")
    public Session login(@Valid @RequestBody Login login) {
        boolean email = properties.adminEmail().equalsIgnoreCase(login.email().trim());
        boolean password = MessageDigest.isEqual(bytes(properties.adminPassword()), bytes(login.password()));
        if (!(email & password)) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "That email and password don't match.");
        }
        Instant now = Instant.now();
        Instant expires = now.plus(SESSION);
        JwtClaimsSet claims = JwtClaimsSet.builder().subject(properties.adminEmail()).issuedAt(now).expiresAt(expires).build();
        String token = encoder.encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(), claims)).getTokenValue();
        return new Session(token, properties.adminEmail(), expires);
    }

    private static byte[] bytes(String value) {
        return value.getBytes(StandardCharsets.UTF_8);
    }
}

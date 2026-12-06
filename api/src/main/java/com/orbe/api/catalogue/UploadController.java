package com.orbe.api.catalogue;

import com.orbe.api.config.OrbeProperties;
import com.orbe.api.web.ApiException;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
public class UploadController {
    public record Uploaded(String url) {
    }

    private final Path directory;

    public UploadController(OrbeProperties properties) {
        this.directory = properties.uploadDir().toAbsolutePath().normalize();
    }

    @PostMapping("/api/admin/uploads")
    @ResponseStatus(HttpStatus.CREATED)
    public Uploaded upload(@RequestParam MultipartFile file) throws IOException {
        byte[] bytes = file.getBytes();
        String name = UUID.randomUUID() + "." + extension(bytes);
        Files.createDirectories(directory);
        Files.write(directory.resolve(name), bytes);
        return new Uploaded("/uploads/" + name);
    }

    /** Decided from the content, never from the client's file name. SVG is refused because it can carry scripts. */
    private static String extension(byte[] b) {
        if (b.length > 12) {
            if ((b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) {
                return "jpg";
            }
            if ((b[0] & 0xFF) == 0x89 && ascii(b, 1, 3).equals("PNG")) {
                return "png";
            }
            if (ascii(b, 0, 4).equals("RIFF") && ascii(b, 8, 4).equals("WEBP")) {
                return "webp";
            }
        }
        throw ApiException.badRequest("Choose a JPG, PNG or WebP image.");
    }

    private static String ascii(byte[] b, int offset, int length) {
        return new String(b, offset, length, StandardCharsets.US_ASCII);
    }
}

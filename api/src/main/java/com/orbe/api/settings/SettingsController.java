package com.orbe.api.settings;

import com.orbe.api.settings.SettingsService.Settings;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.util.List;
import java.util.Locale;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class SettingsController {
    public record Signup(@NotBlank @Email @Size(max = 200) String email, @NotNull @Pattern(regexp = "fr|ar|tn|en") String language) {
    }

    public record SubscriberView(String email, String language, Instant createdAt) {
    }

    private final SettingsService settings;
    private final SubscriberRepository subscribers;

    SettingsController(SettingsService settings, SubscriberRepository subscribers) {
        this.settings = settings;
        this.subscribers = subscribers;
    }

    @GetMapping("/settings")
    public Settings get() {
        return settings.get();
    }

    @PutMapping("/admin/settings")
    public Settings save(@Valid @RequestBody Settings input) {
        return settings.save(input);
    }

    /** Signing up twice is not an error, so the form never reveals who is already on the list. */
    @PostMapping("/newsletter")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void subscribe(@Valid @RequestBody Signup signup) {
        String email = signup.email().trim().toLowerCase(Locale.ROOT);
        if (!subscribers.existsById(email)) {
            Subscriber s = new Subscriber();
            s.email = email;
            s.language = signup.language();
            subscribers.save(s);
        }
    }

    @GetMapping("/admin/subscribers")
    public List<SubscriberView> subscribers() {
        return subscribers.findAllByOrderByCreatedAtDesc().stream().map(s -> new SubscriberView(s.email, s.language, s.createdAt)).toList();
    }
}

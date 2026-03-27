package com.volunteerhub.backend.controller;

import com.volunteerhub.backend.dto.FeedbackRequest;
import com.volunteerhub.backend.dto.FeedbackResponse;
import com.volunteerhub.backend.service.FeedbackService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/feedback")
@Tag(name = "Feedback", description = "Feedback management APIs")
@SecurityRequirement(name = "bearerAuth")
public class FeedbackController {

    @Autowired
    private FeedbackService feedbackService;

    @PostMapping("/submit")
    @PreAuthorize("hasRole('VOLUNTEER')")
    @Operation(summary = "Submit feedback for an event (Volunteers only)")
    public ResponseEntity<FeedbackResponse> submitFeedback(
            Authentication authentication,
            @Valid @RequestBody FeedbackRequest request) {
        FeedbackResponse response = feedbackService.submitFeedback(authentication.getName(), request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/event/{eventId}")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    @Operation(summary = "Get all feedback for an event (Organizers/Admins only)")
    public ResponseEntity<List<FeedbackResponse>> getFeedbackForEvent(@PathVariable Long eventId) {
        return ResponseEntity.ok(feedbackService.getFeedbackForEvent(eventId));
    }
}

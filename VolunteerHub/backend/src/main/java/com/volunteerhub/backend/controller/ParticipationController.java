package com.volunteerhub.backend.controller;

import com.volunteerhub.backend.dto.ParticipationResponse;
import com.volunteerhub.backend.entity.Participation;
import com.volunteerhub.backend.security.UserDetailsImpl;
import com.volunteerhub.backend.service.ParticipationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/participations")
public class ParticipationController {
    @Autowired
    private ParticipationService participationService;

    // POST /api/events/{id}/join
    @PostMapping("/events/{eventId}/join")
    @PreAuthorize("hasRole('VOLUNTEER')")
    public ResponseEntity<ParticipationResponse> joinEvent(@PathVariable Long eventId,
            @AuthenticationPrincipal UserDetailsImpl userDetails) {
        return ResponseEntity.ok(participationService.applyToEvent(eventId, userDetails.getId()));
    }

    // GET /api/organizer/requests
    @GetMapping("/organizer/requests")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<List<ParticipationResponse>> getOrganizerRequests(
            @AuthenticationPrincipal UserDetailsImpl userDetails) {
        // This is a bit tricky as ParticipationService works with eventId.
        // I'll add a method to ParticipationService for this.
        return ResponseEntity.ok(participationService.getRequestsForOrganizer(userDetails.getId()));
    }

    // PUT /api/participation/{id}/approve
    @PutMapping("/participation/{id}/approve")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ResponseEntity<ParticipationResponse> approveParticipation(@PathVariable Long id) {
        return ResponseEntity.ok(participationService.updateStatus(id, Participation.Status.APPROVED));
    }

    // PUT /api/participation/{id}/reject
    @PutMapping("/participation/{id}/reject")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ResponseEntity<ParticipationResponse> rejectParticipation(@PathVariable Long id) {
        return ResponseEntity.ok(participationService.updateStatus(id, Participation.Status.REJECTED));
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('VOLUNTEER')")
    public ResponseEntity<List<ParticipationResponse>> getMyParticipations(
            @AuthenticationPrincipal UserDetailsImpl userDetails) {
        return ResponseEntity.ok(participationService.getMyParticipations(userDetails.getId()));
    }

    @PatchMapping("/{id}/attendance")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ResponseEntity<ParticipationResponse> markAttendance(@PathVariable Long id,
            @RequestParam boolean attended,
            @RequestParam Integer hours) {
        return ResponseEntity.ok(participationService.markAttendance(id, attended, hours));
    }
}

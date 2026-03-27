package com.volunteerhub.backend.controller;

import com.volunteerhub.backend.dto.EventRequest;
import com.volunteerhub.backend.dto.EventResponse;
import com.volunteerhub.backend.security.UserDetailsImpl;
import com.volunteerhub.backend.service.EventService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
public class EventController {
    @Autowired
    private EventService eventService;

    @PostMapping
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ResponseEntity<EventResponse> createEvent(@Valid @RequestBody EventRequest request,
            @AuthenticationPrincipal UserDetailsImpl userDetails) {
        return ResponseEntity.ok(eventService.createEvent(request, userDetails.getId()));
    }

    @GetMapping
    public ResponseEntity<List<EventResponse>> getAllEvents() {
        return ResponseEntity.ok(eventService.getApprovedEvents());
    }

    @GetMapping("/organizer")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<List<EventResponse>> getMyEvents(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        return ResponseEntity.ok(eventService.getEventsByOrganizer(userDetails.getId()));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ResponseEntity<EventResponse> updateEvent(@PathVariable Long id, @Valid @RequestBody EventRequest request) {
        return ResponseEntity.ok(eventService.updateEvent(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ResponseEntity<Void> deleteEvent(@PathVariable Long id) {
        eventService.deleteEvent(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/close")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ResponseEntity<EventResponse> closeRegistration(@PathVariable Long id) {
        return ResponseEntity.ok(eventService.setEventStatus(id, com.volunteerhub.backend.entity.Event.Status.CLOSED));
    }

    @PutMapping("/{id}/complete")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ADMIN')")
    public ResponseEntity<EventResponse> markComplete(@PathVariable Long id) {
        // Using CLOSED as a proxy if COMPLETED isn't explicitly in the spec,
        // but I'll add COMPLETED to the enum in the next step to be safe.
        return ResponseEntity.ok(eventService.setEventStatus(id, com.volunteerhub.backend.entity.Event.Status.CLOSED));
    }
}

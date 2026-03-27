package com.volunteerhub.backend.controller;

import com.volunteerhub.backend.entity.Role;
import com.volunteerhub.backend.entity.User;
import com.volunteerhub.backend.entity.UserStatus;
import com.volunteerhub.backend.repository.UserRepository;
import com.volunteerhub.backend.dto.MessageResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private com.volunteerhub.backend.repository.EventRepository eventRepository;

    private Map<String, Object> toMap(User u) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", u.getId());
        m.put("name", u.getName());
        m.put("email", u.getEmail());
        m.put("role", u.getRole() != null ? u.getRole().name() : "");
        m.put("status", u.getStatus() != null ? u.getStatus().name() : "");
        m.put("createdAt", u.getCreatedAt() != null ? u.getCreatedAt().toString() : "");
        return m;
    }

    /** GET /api/admin/organizers/pending */
    @GetMapping("/organizers/pending")
    public ResponseEntity<List<Map<String, Object>>> getPendingOrganizers() {
        List<Map<String, Object>> result = new ArrayList<>();
        for (User u : userRepository.findByRoleAndStatus(Role.ORGANIZER, UserStatus.PENDING)) {
            result.add(toMap(u));
        }
        return ResponseEntity.ok(result);
    }

    /** GET /api/admin/users */
    @GetMapping("/users")
    public ResponseEntity<List<Map<String, Object>>> getAllUsers() {
        List<Map<String, Object>> result = new ArrayList<>();
        for (User u : userRepository.findAll()) {
            result.add(toMap(u));
        }
        return ResponseEntity.ok(result);
    }

    /** GET /api/admin/statistics */
    @GetMapping("/statistics")
    public ResponseEntity<Map<String, Object>> getStatistics() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", userRepository.count());
        stats.put("totalEvents", eventRepository.count());
        stats.put("activeOrganizers", userRepository.findByRoleAndStatus(Role.ORGANIZER, UserStatus.ACTIVE).size());
        stats.put("pendingOrganizers", userRepository.findByRoleAndStatus(Role.ORGANIZER, UserStatus.PENDING).size());
        return ResponseEntity.ok(stats);
    }

    /** PUT /api/admin/organizer/{id}/approve */
    @PutMapping("/organizer/{id}/approve")
    public ResponseEntity<?> approveOrganizer(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setStatus(UserStatus.ACTIVE);
        userRepository.save(user);
        return ResponseEntity.ok(new MessageResponse("Organizer approved successfully."));
    }

    @Autowired
    private com.volunteerhub.backend.service.EventService eventService;

    /** GET /api/admin/events/pending */
    @GetMapping("/events/pending")
    public ResponseEntity<List<com.volunteerhub.backend.dto.EventResponse>> getPendingEvents() {
        return ResponseEntity.ok(eventService.getAllEvents().stream()
                .filter(e -> e.getStatus() == com.volunteerhub.backend.entity.Event.Status.PENDING)
                .collect(java.util.stream.Collectors.toList()));
    }

    /** PUT /api/admin/events/{id}/approve */
    @PutMapping("/events/{id}/approve")
    public ResponseEntity<?> approveEvent(@PathVariable Long id) {
        eventService.setEventStatus(id, com.volunteerhub.backend.entity.Event.Status.APPROVED);
        return ResponseEntity.ok(new MessageResponse("Event approved successfully."));
    }

    /** PUT /api/admin/events/{id}/reject */
    @PutMapping("/events/{id}/reject")
    public ResponseEntity<?> rejectEvent(@PathVariable Long id) {
        eventService.setEventStatus(id, com.volunteerhub.backend.entity.Event.Status.REJECTED);
        return ResponseEntity.ok(new MessageResponse("Event rejected."));
    }

    /** PUT /api/admin/organizer/{id}/reject */
    @PutMapping("/organizer/{id}/reject")
    public ResponseEntity<?> rejectOrganizer(@PathVariable Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        user.setStatus(UserStatus.REJECTED);
        userRepository.save(user);
        return ResponseEntity.ok(new MessageResponse("Organizer rejected."));
    }
}

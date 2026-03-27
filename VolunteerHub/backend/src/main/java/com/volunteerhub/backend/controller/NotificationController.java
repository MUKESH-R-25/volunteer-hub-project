package com.volunteerhub.backend.controller;

import com.volunteerhub.backend.entity.Notification;
import com.volunteerhub.backend.entity.User;
import com.volunteerhub.backend.repository.UserRepository;
import com.volunteerhub.backend.security.UserDetailsImpl;
import com.volunteerhub.backend.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/notifications")
public class NotificationController {

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private UserRepository userRepository;

    private User getUser(UserDetailsImpl d) {
        return userRepository.findById(d.getId()).orElseThrow(() -> new RuntimeException("User not found"));
    }

    private Map<String, Object> toMap(Notification n) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", n.getId());
        m.put("message", n.getMessage());
        m.put("isRead", n.isRead());
        m.put("createdAt", n.getCreatedAt() != null ? n.getCreatedAt().toString() : "");
        return m;
    }

    /** GET /api/notifications — all notifications for current user */
    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getMyNotifications(
            @AuthenticationPrincipal UserDetailsImpl userDetails) {
        User user = getUser(userDetails);
        List<Map<String, Object>> result = notificationService.getNotificationsForUser(user)
                .stream().map(this::toMap).collect(Collectors.toList());
        return ResponseEntity.ok(result);
    }

    /** GET /api/notifications/unread-count */
    @GetMapping("/unread-count")
    public ResponseEntity<Map<String, Object>> getUnreadCount(
            @AuthenticationPrincipal UserDetailsImpl userDetails) {
        User user = getUser(userDetails);
        Map<String, Object> result = new HashMap<>();
        result.put("count", notificationService.countUnread(user));
        return ResponseEntity.ok(result);
    }

    /** PATCH /api/notifications/{id}/read — mark one as read */
    @PatchMapping("/{id}/read")
    public ResponseEntity<Void> markRead(@PathVariable Long id) {
        notificationService.markAsRead(id);
        return ResponseEntity.noContent().build();
    }

    /** PATCH /api/notifications/read-all — mark all as read */
    @PatchMapping("/read-all")
    public ResponseEntity<Void> markAllRead(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        notificationService.markAllRead(getUser(userDetails));
        return ResponseEntity.noContent().build();
    }
}

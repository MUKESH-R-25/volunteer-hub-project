package com.volunteerhub.backend.service;

import com.volunteerhub.backend.entity.Notification;
import com.volunteerhub.backend.entity.User;
import com.volunteerhub.backend.repository.NotificationRepository;
import com.volunteerhub.backend.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {
    private static final Logger logger = LoggerFactory.getLogger(NotificationService.class);

    @Autowired
    private NotificationRepository notificationRepository;

    @Autowired
    private UserRepository userRepository;

    /** Persist an in-app notification for the given user */
    public void createNotification(User recipient, String message) {
        Notification n = new Notification(recipient, message);
        notificationRepository.save(n);
        logger.info("[IN-APP NOTIFICATION] To {}: {}", recipient.getEmail(), message);
    }

    /** Called when a volunteer requests to join an event */
    public void notifyOrganizerOnJoinRequest(String organizerEmail, String volunteerName, String eventTitle) {
        userRepository.findByEmail(organizerEmail).ifPresent(organizer -> createNotification(organizer,
                "🔔 " + volunteerName + " has requested to join your event '" + eventTitle + "'."));
    }

    /** Called when an organizer approves or rejects a volunteer */
    public void notifyVolunteerOnStatusChange(String volunteerEmail, String eventTitle, String status) {
        userRepository.findByEmail(volunteerEmail).ifPresent(volunteer -> {
            String emoji = "APPROVED".equalsIgnoreCase(status) ? "✅" : "❌";
            createNotification(volunteer,
                    emoji + " Your participation request for '" + eventTitle + "' has been " + status.toLowerCase()
                            + ".");
        });
    }

    /** Get all notifications for a user */
    public List<Notification> getNotificationsForUser(User user) {
        return notificationRepository.findByRecipientOrderByCreatedAtDesc(user);
    }

    /** Count unread notifications */
    public long countUnread(User user) {
        return notificationRepository.countByRecipientAndIsReadFalse(user);
    }

    /** Mark a notification as read */
    public void markAsRead(Long notificationId) {
        notificationRepository.findById(notificationId).ifPresent(n -> {
            n.setRead(true);
            notificationRepository.save(n);
        });
    }

    /** Mark all of a user's notifications as read */
    public void markAllRead(User user) {
        List<Notification> all = notificationRepository.findByRecipientOrderByCreatedAtDesc(user);
        all.forEach(n -> n.setRead(true));
        notificationRepository.saveAll(all);
    }
}

package com.volunteerhub.backend.dto;

import com.volunteerhub.backend.entity.Participation;
import java.time.LocalDateTime;

public class ParticipationResponse {
    private Long id;
    private Long volunteerId;
    private String volunteerName;
    private Long eventId;
    private String eventTitle;
    private Participation.Status status;
    private LocalDateTime appliedAt;
    private boolean attended;
    private Integer hoursContributed;

    public ParticipationResponse(Long id, Long volunteerId, String volunteerName,
            Long eventId, String eventTitle, Participation.Status status,
            LocalDateTime appliedAt, boolean attended, Integer hoursContributed) {
        this.id = id;
        this.volunteerId = volunteerId;
        this.volunteerName = volunteerName;
        this.eventId = eventId;
        this.eventTitle = eventTitle;
        this.status = status;
        this.appliedAt = appliedAt;
        this.attended = attended;
        this.hoursContributed = hoursContributed;
    }

    // Getters
    public Long getId() {
        return id;
    }

    public Long getVolunteerId() {
        return volunteerId;
    }

    public String getVolunteerName() {
        return volunteerName;
    }

    public Long getEventId() {
        return eventId;
    }

    public String getEventTitle() {
        return eventTitle;
    }

    public Participation.Status getStatus() {
        return status;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }

    public boolean isAttended() {
        return attended;
    }

    public Integer getHoursContributed() {
        return hoursContributed;
    }
}

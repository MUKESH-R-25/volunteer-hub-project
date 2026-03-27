package com.volunteerhub.backend.dto;

import java.time.LocalDateTime;

public class FeedbackResponse {
    private Long id;
    private Long volunteerId;
    private String volunteerName;
    private Long eventId;
    private String eventTitle;
    private Integer rating;
    private String comments;
    private LocalDateTime submittedAt;

    public FeedbackResponse(Long id, Long volunteerId, String volunteerName, Long eventId, 
                            String eventTitle, Integer rating, String comments, LocalDateTime submittedAt) {
        this.id = id;
        this.volunteerId = volunteerId;
        this.volunteerName = volunteerName;
        this.eventId = eventId;
        this.eventTitle = eventTitle;
        this.rating = rating;
        this.comments = comments;
        this.submittedAt = submittedAt;
    }

    public Long getId() { return id; }
    public Long getVolunteerId() { return volunteerId; }
    public String getVolunteerName() { return volunteerName; }
    public Long getEventId() { return eventId; }
    public String getEventTitle() { return eventTitle; }
    public Integer getRating() { return rating; }
    public String getComments() { return comments; }
    public LocalDateTime getSubmittedAt() { return submittedAt; }
}

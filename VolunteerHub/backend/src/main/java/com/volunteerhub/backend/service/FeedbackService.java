package com.volunteerhub.backend.service;

import com.volunteerhub.backend.dto.FeedbackRequest;
import com.volunteerhub.backend.dto.FeedbackResponse;
import com.volunteerhub.backend.entity.Event;
import com.volunteerhub.backend.entity.Feedback;
import com.volunteerhub.backend.entity.User;
import com.volunteerhub.backend.repository.EventRepository;
import com.volunteerhub.backend.repository.FeedbackRepository;
import com.volunteerhub.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FeedbackService {

    @Autowired
    private FeedbackRepository feedbackRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EventRepository eventRepository;

    public FeedbackResponse submitFeedback(String userEmail, FeedbackRequest request) {
        User volunteer = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Event event = eventRepository.findById(request.getEventId())
                .orElseThrow(() -> new RuntimeException("Event not found"));

        Feedback feedback = new Feedback();
        feedback.setVolunteer(volunteer);
        feedback.setEvent(event);
        feedback.setRating(request.getRating());
        feedback.setComments(request.getComments());

        Feedback savedFeedback = feedbackRepository.save(feedback);

        return new FeedbackResponse(
                savedFeedback.getId(),
                volunteer.getId(),
                volunteer.getName(),
                event.getId(),
                event.getTitle(),
                savedFeedback.getRating(),
                savedFeedback.getComments(),
                savedFeedback.getSubmittedAt());
    }

    public List<FeedbackResponse> getFeedbackForEvent(Long eventId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        return feedbackRepository.findByEvent(event).stream()
                .map(f -> new FeedbackResponse(
                        f.getId(), f.getVolunteer().getId(), f.getVolunteer().getName(),
                        f.getEvent().getId(), f.getEvent().getTitle(),
                        f.getRating(), f.getComments(), f.getSubmittedAt()))
                .collect(Collectors.toList());
    }
}

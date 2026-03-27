package com.volunteerhub.backend.service;

import com.volunteerhub.backend.dto.EventRequest;
import com.volunteerhub.backend.dto.EventResponse;
import com.volunteerhub.backend.entity.Event;
import com.volunteerhub.backend.entity.User;
import com.volunteerhub.backend.repository.EventRepository;
import com.volunteerhub.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class EventService {
    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private UserRepository userRepository;

    public EventResponse createEvent(EventRequest request, Long organizerId) {
        User organizer = userRepository.findById(organizerId)
                .orElseThrow(() -> new RuntimeException("Organizer not found"));

        Event event = new Event();
        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setLocation(request.getLocation());
        event.setDateTime(request.getDateTime());
        event.setOrganizer(organizer);
        event.setMaxVolunteers(request.getMaxVolunteers());
        event.setCategory(request.getCategory());
        event.setStatus(Event.Status.PENDING);

        Event savedEvent = eventRepository.save(event);
        return mapToResponse(savedEvent);
    }

    public List<EventResponse> getApprovedEvents() {
        return eventRepository.findAll().stream()
                .filter(e -> e.getStatus() == Event.Status.APPROVED)
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<EventResponse> getAllEvents() {
        return eventRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<EventResponse> getEventsByOrganizer(Long organizerId) {
        User organizer = userRepository.findById(organizerId)
                .orElseThrow(() -> new RuntimeException("Organizer not found"));
        return eventRepository.findByOrganizer(organizer).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public EventResponse updateEvent(Long eventId, EventRequest request) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));

        event.setTitle(request.getTitle());
        event.setDescription(request.getDescription());
        event.setLocation(request.getLocation());
        event.setDateTime(request.getDateTime());
        event.setMaxVolunteers(request.getMaxVolunteers());
        event.setCategory(request.getCategory());

        Event updatedEvent = eventRepository.save(event);
        return mapToResponse(updatedEvent);
    }

    public void deleteEvent(Long eventId) {
        eventRepository.deleteById(eventId);
    }

    public EventResponse setEventStatus(Long eventId, Event.Status status) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));
        event.setStatus(status);
        return mapToResponse(eventRepository.save(event));
    }

    private EventResponse mapToResponse(Event event) {
        return new EventResponse(
                event.getId(),
                event.getTitle(),
                event.getDescription(),
                event.getLocation(),
                event.getDateTime(),
                event.getOrganizer().getId(),
                event.getOrganizer().getName(),
                event.getMaxVolunteers(),
                event.getCategory(),
                event.getStatus());
    }
}

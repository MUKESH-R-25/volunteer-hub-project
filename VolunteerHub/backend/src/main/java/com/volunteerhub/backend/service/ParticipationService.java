package com.volunteerhub.backend.service;

import com.volunteerhub.backend.dto.ParticipationResponse;
import com.volunteerhub.backend.entity.Event;
import com.volunteerhub.backend.entity.Participation;
import com.volunteerhub.backend.entity.User;
import com.volunteerhub.backend.repository.EventRepository;
import com.volunteerhub.backend.repository.ParticipationRepository;
import com.volunteerhub.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ParticipationService {
        @Autowired
        private ParticipationRepository participationRepository;

        @Autowired
        private EventRepository eventRepository;

        @Autowired
        private UserRepository userRepository;

        @Autowired
        private NotificationService notificationService;

        public ParticipationResponse applyToEvent(Long eventId, Long volunteerId) {
                User volunteer = userRepository.findById(volunteerId)
                                .orElseThrow(() -> new RuntimeException("Volunteer not found"));

                Event event = eventRepository.findById(eventId)
                                .orElseThrow(() -> new RuntimeException("Event not found"));

                if (participationRepository.findByVolunteerAndEvent(volunteer, event).isPresent()) {
                        throw new RuntimeException("Already applied to this event");
                }

                Participation participation = new Participation();
                participation.setVolunteer(volunteer);
                participation.setEvent(event);
                participation.setStatus(Participation.Status.PENDING);

                Participation saved = participationRepository.save(participation);

                // Notify Organizer
                notificationService.notifyOrganizerOnJoinRequest(
                                event.getOrganizer().getEmail(),
                                volunteer.getName(),
                                event.getTitle());

                return mapToResponse(saved);
        }

        public List<ParticipationResponse> getMyParticipations(Long volunteerId) {
                User volunteer = userRepository.findById(volunteerId)
                                .orElseThrow(() -> new RuntimeException("Volunteer not found"));
                return participationRepository.findByVolunteer(volunteer).stream()
                                .map(this::mapToResponse)
                                .collect(Collectors.toList());
        }

        public List<ParticipationResponse> getEventParticipations(Long eventId) {
                Event event = eventRepository.findById(eventId)
                                .orElseThrow(() -> new RuntimeException("Event not found"));
                return participationRepository.findByEvent(event).stream()
                                .map(this::mapToResponse)
                                .collect(Collectors.toList());
        }

        public ParticipationResponse updateStatus(Long participationId, Participation.Status status) {
                Participation participation = participationRepository.findById(participationId)
                                .orElseThrow(() -> new RuntimeException("Participation not found"));
                participation.setStatus(status);
                Participation updated = participationRepository.save(participation);

                // Notify Volunteer
                notificationService.notifyVolunteerOnStatusChange(
                                participation.getVolunteer().getEmail(),
                                participation.getEvent().getTitle(),
                                status.name());

                return mapToResponse(updated);
        }

        public ParticipationResponse markAttendance(Long participationId, boolean attended, Integer hours) {
                Participation participation = participationRepository.findById(participationId)
                                .orElseThrow(() -> new RuntimeException("Participation not found"));

                if (participation.getStatus() != Participation.Status.APPROVED) {
                        throw new RuntimeException("Can only mark attendance for approved participations");
                }

                participation.setAttended(attended);
                participation.setHoursContributed(hours);
                Participation updated = participationRepository.save(participation);

                return mapToResponse(updated);
        }

        public List<ParticipationResponse> getRequestsForOrganizer(Long organizerId) {
                User organizer = userRepository.findById(organizerId)
                                .orElseThrow(() -> new RuntimeException("Organizer not found"));
                List<Event> organizerEvents = eventRepository.findByOrganizer(organizer);
                return participationRepository.findAll().stream()
                                .filter(p -> organizerEvents.contains(p.getEvent()))
                                .filter(p -> p.getStatus() == Participation.Status.PENDING)
                                .map(this::mapToResponse)
                                .collect(Collectors.toList());
        }

        private ParticipationResponse mapToResponse(Participation p) {
                return new ParticipationResponse(
                                p.getId(),
                                p.getVolunteer().getId(),
                                p.getVolunteer().getName(),
                                p.getEvent().getId(),
                                p.getEvent().getTitle(),
                                p.getStatus(),
                                p.getAppliedAt(),
                                p.isAttended(),
                                p.getHoursContributed());
        }
}

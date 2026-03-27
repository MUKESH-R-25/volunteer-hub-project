package com.volunteerhub.backend.repository;

import com.volunteerhub.backend.entity.Event;
import com.volunteerhub.backend.entity.Participation;
import com.volunteerhub.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ParticipationRepository extends JpaRepository<Participation, Long> {
    List<Participation> findByVolunteer(User volunteer);
    List<Participation> findByEvent(Event event);
    Optional<Participation> findByVolunteerAndEvent(User volunteer, Event event);
}

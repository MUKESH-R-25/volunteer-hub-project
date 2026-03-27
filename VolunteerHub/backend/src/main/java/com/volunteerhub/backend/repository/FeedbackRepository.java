package com.volunteerhub.backend.repository;

import com.volunteerhub.backend.entity.Event;
import com.volunteerhub.backend.entity.Feedback;
import com.volunteerhub.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByEvent(Event event);
    List<Feedback> findByVolunteer(User volunteer);
}

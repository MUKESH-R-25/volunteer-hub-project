package com.volunteerhub.backend.repository;

import com.volunteerhub.backend.entity.Event;
import com.volunteerhub.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface EventRepository extends JpaRepository<Event, Long> {
    List<Event> findByOrganizer(User organizer);
    List<Event> findByCategory(String category);
}

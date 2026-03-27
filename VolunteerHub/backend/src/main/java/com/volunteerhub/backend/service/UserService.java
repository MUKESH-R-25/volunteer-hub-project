package com.volunteerhub.backend.service;

import com.volunteerhub.backend.dto.ProfileResponse;
import com.volunteerhub.backend.dto.ProfileUpdateRequest;
import com.volunteerhub.backend.entity.User;
import com.volunteerhub.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;

    public ProfileResponse getProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return mapToResponse(user);
    }

    public ProfileResponse updateProfile(Long userId, ProfileUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setName(request.getName());
        user.setBio(request.getBio());
        user.setProfilePicture(request.getProfilePicture());

        User updatedUser = userRepository.save(user);
        return mapToResponse(updatedUser);
    }

    private ProfileResponse mapToResponse(User user) {
        return new ProfileResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole(),
                user.getProfilePicture(),
                user.getBio());
    }
}

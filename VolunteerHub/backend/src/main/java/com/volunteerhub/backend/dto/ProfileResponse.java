package com.volunteerhub.backend.dto;

import com.volunteerhub.backend.entity.Role;

public class ProfileResponse {
    private Long id;
    private String name;
    private String email;
    private Role role;
    private String profilePicture;
    private String bio;

    public ProfileResponse(Long id, String name, String email, Role role, String profilePicture, String bio) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.role = role;
        this.profilePicture = profilePicture;
        this.bio = bio;
    }

    // Getters
    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public Role getRole() {
        return role;
    }

    public String getProfilePicture() {
        return profilePicture;
    }

    public String getBio() {
        return bio;
    }
}

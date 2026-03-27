package com.volunteerhub.backend.service;

import com.volunteerhub.backend.entity.Profile;
import com.volunteerhub.backend.entity.User;
import com.volunteerhub.backend.repository.ProfileRepository;
import com.volunteerhub.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ProfileService {
    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private UserRepository userRepository;

    public Profile getProfileByUserId(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return profileRepository.findByUser(user)
                .orElseGet(() -> {
                    Profile profile = new Profile();
                    profile.setUser(user);
                    return profileRepository.save(profile);
                });
    }

    public Profile updateProfile(Long userId, Profile profileDetails) {
        Profile profile = getProfileByUserId(userId);
        profile.setPhone(profileDetails.getPhone());
        profile.setAddress(profileDetails.getAddress());
        profile.setSkills(profileDetails.getSkills());
        profile.setOrganizationDetails(profileDetails.getOrganizationDetails());
        return profileRepository.save(profile);
    }
}

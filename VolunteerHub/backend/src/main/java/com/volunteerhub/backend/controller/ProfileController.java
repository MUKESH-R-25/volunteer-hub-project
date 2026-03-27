package com.volunteerhub.backend.controller;

import com.volunteerhub.backend.entity.Profile;
import com.volunteerhub.backend.security.UserDetailsImpl;
import com.volunteerhub.backend.service.ProfileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
public class ProfileController {
    @Autowired
    private ProfileService profileService;

    @GetMapping
    public ResponseEntity<Profile> getProfile(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        return ResponseEntity.ok(profileService.getProfileByUserId(userDetails.getId()));
    }

    @PutMapping
    public ResponseEntity<Profile> updateProfile(@AuthenticationPrincipal UserDetailsImpl userDetails,
            @RequestBody Profile profileDetails) {
        return ResponseEntity.ok(profileService.updateProfile(userDetails.getId(), profileDetails));
    }
}

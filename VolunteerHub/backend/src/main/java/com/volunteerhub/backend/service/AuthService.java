package com.volunteerhub.backend.service;

import com.volunteerhub.backend.dto.JwtResponse;
import com.volunteerhub.backend.dto.LoginRequest;
import com.volunteerhub.backend.dto.MessageResponse;
import com.volunteerhub.backend.entity.Role;
import com.volunteerhub.backend.entity.User;
import com.volunteerhub.backend.entity.UserStatus;
import com.volunteerhub.backend.repository.UserRepository;
import com.volunteerhub.backend.security.JwtUtils;
import com.volunteerhub.backend.security.UserDetailsImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AuthService {
        @Autowired
        AuthenticationManager authenticationManager;

        @Autowired
        UserRepository userRepository;

        @Autowired
        PasswordEncoder encoder;

        @Autowired
        JwtUtils jwtUtils;

        public ResponseEntity<?> authenticateUser(LoginRequest loginRequest) {
                User user = userRepository.findByEmail(loginRequest.getEmail())
                                .orElseThrow(() -> new RuntimeException("Error: User not found."));

                // 1. Check if selected role matches user role
                if (loginRequest.getRole() != null) {
                        String selectedRole = loginRequest.getRole().toUpperCase();
                        if (!user.getRole().name().equals(selectedRole)
                                        && !("ROLE_" + selectedRole).equals(user.getRole().name())) {
                                return ResponseEntity.badRequest().body(new MessageResponse("Incorrect role selected"));
                        }
                }

                // Logic changed: Everyone can login immediately.
                // Event approval is handled separately.

                // 3. (REMOVED) Check Identity Verification Status

                Authentication authentication = authenticationManager.authenticate(
                                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(),
                                                loginRequest.getPassword()));

                SecurityContextHolder.getContext().setAuthentication(authentication);
                String jwt = jwtUtils.generateJwtToken(authentication);

                UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
                List<String> roles = userDetails.getAuthorities().stream()
                                .map(item -> item.getAuthority())
                                .collect(Collectors.toList());

                // 4. Determine Redirect URL
                String roleName = roles.get(0).replace("ROLE_", "").toLowerCase();
                String redirectUrl = "/" + roleName + "/dashboard";

                return ResponseEntity.ok(new JwtResponse(jwt,
                                userDetails.getId(),
                                userDetails.getName(),
                                userDetails.getEmail(),
                                roles,
                                redirectUrl));
        }

        public ResponseEntity<?> registerUser(com.volunteerhub.backend.dto.SignupRequest signUpRequest) {
                try {
                        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
                                return ResponseEntity.badRequest().body(new MessageResponse("Email already exists"));
                        }

                        Role role = signUpRequest.getRole();
                        User user = new User(signUpRequest.getName(),
                                        signUpRequest.getEmail(),
                                        encoder.encode(signUpRequest.getPassword()),
                                        role);

                        // All users are ACTIVE by default in the new specification
                        user.setStatus(UserStatus.ACTIVE);

                        userRepository.save(user);

                        return ResponseEntity.ok(new MessageResponse("User registered successfully!"));

                } catch (Exception e) {
                        return ResponseEntity.status(500)
                                        .body(new MessageResponse("Registration failed: " + e.getMessage()));
                }
        }
}

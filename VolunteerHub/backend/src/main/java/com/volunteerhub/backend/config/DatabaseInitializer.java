package com.volunteerhub.backend.config;

import com.volunteerhub.backend.entity.Role;
import com.volunteerhub.backend.entity.User;
import com.volunteerhub.backend.entity.UserStatus;
import com.volunteerhub.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DatabaseInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        String adminEmail = "230303.cd@rmkec.ac.in";
        if (!userRepository.existsByEmail(adminEmail)) {
            User admin = new User(
                    "System Admin",
                    adminEmail,
                    passwordEncoder.encode("123456"),
                    Role.ADMIN);
            admin.setStatus(UserStatus.ACTIVE);
            userRepository.save(admin);
            System.out.println("Default Admin user created: " + adminEmail);
        }
    }
}

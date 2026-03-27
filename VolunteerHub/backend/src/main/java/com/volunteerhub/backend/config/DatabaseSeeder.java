package com.volunteerhub.backend.config;

import com.volunteerhub.backend.entity.Role;
import com.volunteerhub.backend.entity.User;
import com.volunteerhub.backend.entity.UserStatus;
import com.volunteerhub.backend.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DatabaseSeeder.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        String adminEmail = "230303.cd@rmkec.ac.in";
        if (!userRepository.existsByEmail(adminEmail)) {
            User admin = new User(
                    "Admin",
                    adminEmail,
                    passwordEncoder.encode("123456"),
                    Role.ADMIN);
            admin.setStatus(UserStatus.ACTIVE);
            userRepository.save(admin);
            log.info("✅ Default ADMIN user seeded: {}", adminEmail);
        } else {
            log.info("ℹ️  Default ADMIN already exists, skipping seed.");
        }
    }
}

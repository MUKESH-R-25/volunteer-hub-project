package com.volunteerhub.backend;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class VolunteerHubApplication {

	public static void main(String[] args) {
		// Pre-startup database fix to resolve schema incompatibilities
		try {
			String url = "jdbc:mysql://localhost:3306/volunteerhub?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true";
			try (Connection conn = DriverManager.getConnection(url, "root", "mukesh@27");
					Statement stmt = conn.createStatement()) {

				System.out.println(">>> Executing surgical schema reset for clean migration...");

				// 1. Disable Foreign Key Checks
				stmt.execute("SET FOREIGN_KEY_CHECKS = 0");

				// 2. Drop problematic/legacy tables to let Hibernate recreate them correctly
				String[] tablesToDrop = {
						"event_feedback",
						"event_join_requests",
						"event_participants",
						"participations",
						"notifications",
						"feedbacks",
						"events",
						"users"
				};
				for (String table : tablesToDrop) {
					try {
						stmt.execute("DROP TABLE IF EXISTS " + table);
					} catch (Exception ignored) {
					}
				}

				// 3. Re-enable Foreign Key Checks
				stmt.execute("SET FOREIGN_KEY_CHECKS = 1");

				System.out.println(">>> Surgical schema reset completed successfully.");
			}
		} catch (Exception e) {
			System.err.println(">>> PRE-STARTUP WARNING: " + e.getMessage());
		}

		SpringApplication.run(VolunteerHubApplication.class, args);
	}

}

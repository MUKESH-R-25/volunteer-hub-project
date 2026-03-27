---
description: How to run the VolunteerHub project
---

Follow these steps to run both the backend and frontend of the VolunteerHub project.

### 1. Run the Backend (Spring Boot)
Open a terminal in the project root directory and run:

// turbo
```powershell
.\apache-maven-3.9.9\bin\mvn.cmd spring-boot:run
```

### 2. Run the Frontend (React)
Open a **separate** terminal, navigate to the frontend directory, and start the development server:

// turbo
```powershell
cd volunteerhub-frontend
npm install  # Only if you haven't run it before
npm run dev
```

### Troubleshooting
- **Port Conflict:** If the backend fails to start, ensure port `8080` is free.
- **Maven Errors:** Always use the full path to `mvn.cmd` as shown above if it's not in your system PATH.
- **Frontend Errors:** Ensure you are inside the `volunteerhub-frontend` directory before running `npm` commands.

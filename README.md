# Advanced LMS (Docker Compose ready)

This repository contains a complete MERN (MongoDB, Express, React, Node) Learning Management System scaffold
with Tailwind CSS and Material-UI. It is pre-configured to run with Docker Compose.

## Quick start (one command)
1. Unzip the project.
2. In the project root run:
   docker-compose up --build

This will:
- Start MongoDB on port 27017
- Build & start the backend API on port 5000
- Build & serve the frontend (nginx) on port 3000

Seeded demo accounts (seeded automatically by the backend service on first run):
- Admin: admin@example.com / admin123
- Teacher: teacher@example.com / teacher123
- Student: student1@example.com / student123

## Notes
- Backend uploads are stored in `backend/uploads` which is mounted into the container.
- If you prefer to run services individually, follow the README in each folder.

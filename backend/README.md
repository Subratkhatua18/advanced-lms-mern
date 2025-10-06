# LMS Backend (Docker-ready)

## Environment
Create a .env file (copy from .env.example) or rely on docker-compose to set MONGO connection.

Example `.env`:
MONGO_URI=mongodb://mongo:27017/lms_db
JWT_SECRET=your_jwt_secret_here
PORT=5000

## Local (non-docker) run
cd backend
npm install
npm run seed
npm run dev

## Docker
During docker-compose build the backend will install dependencies.
To seed when using Docker Compose:
1. Start services: docker-compose up --build -d
2. Exec into container: docker-compose exec backend sh
3. Inside container: node seed/seed.js

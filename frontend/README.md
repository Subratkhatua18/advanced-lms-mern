# LMS Frontend (Docker-ready)

## Build with Docker Compose
docker-compose will build the frontend and serve it with nginx on port 3000.

If you want to run frontend locally without Docker:
1. cd frontend
2. npm install
3. npm start

Environment:
Create `.env` with:
REACT_APP_API_URL=http://localhost:5000/api

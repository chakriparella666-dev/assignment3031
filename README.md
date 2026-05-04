# Assignment 30 - React MongoDB CRUD

This project demonstrates a basic React app with MongoDB CRUD and a one-to-many relationship. One course can have many students.

## Project Structure

- `frontend/` - Vite React UI
- `backend/` - Express, Mongoose, MongoDB REST API
- `docker-compose.yml` - multi-container frontend, backend, and MongoDB setup
- `Jenkinsfile` - CI pipeline for install, validation, build, and Docker build

## Run With Docker

```bash
docker compose up --build
```

Open:

- Frontend: `http://localhost:8080`
- Backend health: `http://localhost:5000/api/health`
- MongoDB Atlas is configured through `MONGO_URI` or Jenkins `MONGO_URL`.

## Run Locally

Add your MongoDB Atlas URL to `backend/.env`, then run the backend:

```bash
cd backend
npm install
npm run dev
```

Run the frontend in another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Environment Files

Backend:

```env
PORT=5000
MONGO_URI=mongodb+srv://sivachakriparella23_db_user:YOUR_DB_PASSWORD@cluster0.beiwnjp.mongodb.net/assignment30?retryWrites=true&w=majority&appName=Cluster0
CLIENT_ORIGIN=http://localhost:5173
```

For Jenkins/Docker, save the same Atlas URL as a Jenkins secret named `MONGO_URL`.

Frontend:

```env
VITE_API_URL=http://localhost:5000/api
```

## CRUD Endpoints

- `GET /api/students`
- `POST /api/students`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`
- `GET /api/courses`
- `POST /api/courses`
- `PUT /api/courses/:id`
- `DELETE /api/courses/:id`

## Relationship

- One-to-many: one course can have many students.

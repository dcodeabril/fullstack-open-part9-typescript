# Patientor backend

Backend for Full Stack Open TypeScript, Chapter 4.

Install dependencies with `npm install`. Run the type checker with `npm run tsc`, run ESLint with `npm run lint`, start development mode with `npm run dev`, or start the server with `npm start`.

The API listens on port 3001 by default. Set `PORT` if another port is required. CORS is enabled for the Vite frontend.

## Endpoints

- `GET /api/ping` returns `pong`.
- `GET /api/diagnoses` returns the sample diagnoses.
- `GET /api/patients` returns patients without their SSN.
- `GET /api/patients/:id` returns the matching patient, including their SSN and entries. It returns HTTP 404 when the patient does not exist.
- `POST /api/patients` validates the request with Zod, creates a patient with a UUID and an empty entries array, and returns the new record. Invalid requests receive HTTP 400.

The sample data is held in memory and resets when the server restarts.

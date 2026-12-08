# Flight diaries backend

Backend for Full Stack Open TypeScript, Chapter 4. Install with `npm install`, run `npm run dev` during development, and use `npm start` to start the server. The API listens on port 3000.

- `GET /ping` returns `pong`.
- `GET /api/diaries` returns diary entries without comments.
- `GET /api/diaries/:id` returns one full diary entry.
- `POST /api/diaries` validates and stores a diary entry in memory.

The sample data resets when the backend restarts.

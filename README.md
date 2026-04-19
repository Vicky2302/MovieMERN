# MovieMERN Starter Scaffold

Production-oriented MERN starter for a movie recommendation app.

## Tech stack

- Frontend: React + Vite + React Router + Axios
- Backend: Node.js + Express + MongoDB (Mongoose) + JWT auth

## Project structure

- `client/` React app (auth flow, movies page, recommendations page)
- `server/` Express API with MVC folders (`models`, `controllers`, `routes`, `middleware`)

## Quick start

### 1) Backend

1. Copy `server/.env.example` to `server/.env`
2. Set `MONGO_URI` and `JWT_SECRET`
3. Start API:

```bash
cd server
npm install
npm run dev
```

4. (Optional) Seed a sample movie catalog (2000-2026) with posters:

```bash
cd server
npm run seed:movies -- --count 200 --startYear 2000 --endYear 2026 --clear
```

### 2) Frontend

1. Copy `client/.env.example` to `client/.env` (optional if using defaults)
2. Start client:

```bash
cd client
npm install
npm run dev
```

## API base routes

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET /api/v1/movies`
- `GET /api/v1/movies/:id`
- `GET /api/v1/movies/:id/reviews`
- `POST /api/v1/movies/:id/reviews`
- `GET /api/v1/recommendations/me`
- `POST /api/v1/recommendations/interactions`

## Next implementation steps

- Add admin movie CRUD routes
- Add seed script for movies data
- Improve recommendation ranking (hybrid scoring)
- Add tests (Jest/Supertest + React Testing Library)
- Add refresh token flow and role-based access control

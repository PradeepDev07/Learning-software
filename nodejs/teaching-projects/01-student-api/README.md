# Teaching Project 01 — Student Management API

This is the complete working teaching example for **Milestone 1: Project Foundation**.

It demonstrates Node.js + CommonJS + Express, environment configuration, middleware order, routes, controllers, services, HTTP status codes, and centralized errors.

## Requirements

- Node.js 20 or newer
- npm
- Postman or another HTTP client

## Setup

```bash
cd nodejs/teaching-projects/01-student-api
npm install
cp .env.example .env
npm run dev
```

Server: http://localhost:3000

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/health | Health check |
| GET | /api/students | List students |
| GET | /api/students/:id | Get a student |
| POST | /api/students | Create a student |

### Create student

Send JSON to `POST /api/students`:

```json
{
  "name": "Karthik",
  "email": "karthik@example.com",
  "course": "Computer Science"
}
```

Expected status: `201 Created`.

## Expected behavior

- Missing required fields: `400`
- Invalid student ID: `400`
- Student not found: `404`
- Duplicate email: `409`
- Unknown route: `404`

## Important limitation

Student records are stored in an in-memory array. New records disappear when the server restarts. This is intentional: SQLite persistence is introduced in Milestone 2.

## Suggested Postman test sequence

1. `GET /api/health`
2. `GET /api/students`
3. `GET /api/students/1`
4. Create a student with `POST /api/students`
5. Create the same email again; expect `409`
6. Create a student with an empty name; expect `400`
7. Request `GET /api/students/999`; expect `404`
8. Request `GET /api/unknown`; expect `404`

## Learning checkpoint

Before moving to Milestone 2, explain:

- Why is `app.js` separate from `server.js`?
- Why must `express.json()` run before the routes?
- Why does the service throw errors instead of sending HTTP responses?
- Why is a newly created resource returned with status `201`?

Then apply the same foundation independently to `../mvp-project`. Do not copy this example wholesale into the MVP.

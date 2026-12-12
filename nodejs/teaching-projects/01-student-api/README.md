# 01 — Student Management API
## Milestone 1: Node.js and Express foundation

This is the first complete teaching project. Read this file alongside the source. The goal is not just to make endpoints work: it is to understand why a backend is divided into modules and how one HTTP request moves through those modules.

## 1. What problem are we solving?

A college wants a small API to list students, retrieve one student, and register a new student.

| Method | URL | Purpose | Success status |
|---|---|---|---|
| GET | /api/health | Check that the service is running | 200 |
| GET | /api/students | List students | 200 |
| GET | /api/students/:id | Retrieve one student | 200 |
| POST | /api/students | Register a student | 201 |

For now, records live in a JavaScript array. This is deliberately temporary: persistence and SQLite are the next milestone.

## 2. The architecture and why it exists

```text
Postman / browser
      |
      v
Node HTTP server (server.js)
      |
      v
Express app (app.js)
      |
      +--> middleware (Helmet, CORS, JSON parser, logger)
      |
      +--> route (student.routes.js)
                |
                v
          controller (student.controller.js)
                |
                v
          service (student.service.js)
                |
                v
          in-memory student array
```

- **server.js** starts listening on a TCP port. Keeping startup separate means tests can import the Express app without opening a real network port.
- **app.js** assembles middleware and routes. It is the composition root: the place where application pieces are connected.
- **routes/** maps HTTP method + URL to a handler. It should not contain business rules.
- **controllers/** translates HTTP input into a service call and translates the result into an HTTP response.
- **services/** contains business rules, such as required fields and unique email. It should not know about Express response objects.
- **middleware/** contains reusable request-processing behavior such as not-found and error handling.
- **config/** reads environment configuration in one place.

This separation makes change safer. If the storage changes from an array to SQLite, the HTTP route can stay the same while the service/repository implementation changes.

## 3. Request lifecycle

For `POST /api/students`:

1. Node accepts the incoming HTTP request.
2. Express runs registered middleware in order.
3. `express.json()` parses the JSON body and sets `req.body`.
4. Express matches `/api/students` and the POST method.
5. The route calls the controller.
6. The controller passes `req.body` to the service.
7. The service validates, normalizes the email, checks duplicates, and creates the record.
8. The controller returns JSON with status 201.
9. If a service throws an error, Express skips normal handlers and reaches the error middleware.

Middleware order is important: the JSON parser must run before a route that reads `req.body`. The not-found handler comes after application routes. The error handler is last.

## 4. Important concepts in the code

### Node.js and Express
Node.js is the JavaScript runtime. Express is a web framework that runs on Node and provides routing, middleware, and response helpers. Express does not replace Node; it uses Node's HTTP capabilities.

### CommonJS
`require("./module")` imports another module. `module.exports = {...}` exposes values from the current file. Each file has its own module scope, which helps avoid accidental global variables.

### Route parameters
In `GET /api/students/2`, Express provides `req.params.id` as the string `"2"`. Convert and validate it before using it as a numeric identifier.

### HTTP status codes
- 200: request succeeded.
- 201: a resource was created.
- 400: client sent invalid input.
- 404: requested resource or route does not exist.
- 409: request conflicts with existing state, such as a duplicate email.
- 500: unexpected server failure.

### Service errors versus HTTP errors
The service throws an error carrying a status and code. The centralized error handler turns it into an HTTP response. This avoids repeating response formatting in every service.

## 5. Folder guide

```text
src/
  app.js                         # assemble Express
  server.js                      # start/stop HTTP listener
  config/env.js                  # load environment values
  routes/student.routes.js       # URL-to-controller mapping
  controllers/student.controller.js
  services/student.service.js   # business rules + temporary data
  middleware/not-found.js        # unknown URLs
  middleware/error-handler.js   # consistent error JSON
```

## 6. Run it

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Server: http://localhost:3000

### Postman checks

1. GET `/api/health` → 200.
2. GET `/api/students` → 200 and two starter records.
3. GET `/api/students/1` → 200.
4. POST `/api/students` with `{"name":"Karthik","email":"karthik@example.com","course":"Computer Science"}` → 201.
5. Repeat the same email → 409.
6. Send an empty name → 400.
7. GET `/api/students/999` → 404.
8. GET `/api/not-a-route` → 404 with ROUTE_NOT_FOUND.

For POST requests, choose Body → raw → JSON in Postman.

## 7. Why data disappears after restart

The array exists only in process memory. Restarting Node creates a fresh process and a fresh array. This is expected. A real product needs durable storage; Milestone 2 introduces SQLite.

## 8. Common mistakes

- Putting `express.json()` after the routes: `req.body` is not parsed in time.
- Forgetting `Number(req.params.id)`: route parameters arrive as strings.
- Sending HTTP responses from a service: this couples business logic to Express.
- Registering the error handler before routes: later errors may bypass it.
- Committing `.env`: secrets and machine-specific settings should not be in Git.

## 9. Production thinking

This is a learning foundation, not a production service. Production would also need persistent storage, schema validation, rate limiting where appropriate, structured logging, request IDs, automated tests, deployment configuration, and operational monitoring. CORS is not authentication; it is a browser cross-origin policy.

## 10. Your independent MVP task

Open `nodejs/mvp-project`. Inspect its existing files before editing. Apply the architecture ideas to the MVP without copying this student example. For this checkpoint, focus only on startup, environment configuration, middleware order, health check, not-found behavior, and centralized errors. Do not implement products, orders, or authentication yet.

## 11. Check your understanding

You should be able to explain, without looking:
1. Why are app.js and server.js separate?
2. What does middleware do, and why does its order matter?
3. What belongs in a controller versus a service?
4. Why does POST return 201?
5. Why is the in-memory array unsuitable for real users?

**Completion rule:** run all eight Postman checks, explain the five questions, and implement the foundation in the MVP before moving to Project 02.

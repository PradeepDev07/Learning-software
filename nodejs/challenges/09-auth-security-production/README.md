# Challenge 09: Authentication, security and production readiness

## Scenario
Understand password hashing, authentication middleware, authorization, environment config, CORS, rate limiting and safe logging.

## Tasks
Add register/login and protected routes; store secrets in environment variables; harden error handling.

## Requirements
- JavaScript with CommonJS (`require` / `module.exports`).
- Use the provided starter files; add modules when the design needs them.
- Test using Postman or curl. Do not rely only on console output.
- Keep business logic out of route handlers once the project grows.

## Acceptance criteria
- Passwords are hashed; protected routes reject missing/invalid tokens; secrets never appear in source or logs.
- The application starts with the documented npm command.
- Handle expected failures without crashing the server.

## Suggested workflow
1. Read the requirements and identify inputs, outputs, and failure cases.
2. Sketch the route/module/database responsibilities.
3. Implement the smallest working path.
4. Test happy paths, invalid input, missing records, and boundary cases.
5. Explain your design choices before moving on.

## Deliverables
- Working code in this folder.
- `manual-test.md` updated with actual results.
- A short note explaining one bug you found and fixed.

# 03 — Blog Authentication
## Milestone 3: Password hashing, login, and JWT

## 1. Problem

A blog needs accounts. A user registers with an email and password, logs in, and then accesses a protected profile endpoint.

Endpoints:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/me (Bearer token required)

## 2. Authentication versus authorization

Authentication answers **who are you?** Authorization answers **what are you allowed to do?** This project focuses on authentication. Role and ownership permissions are covered in Project 04.

## 3. Password storage: hash, don't encrypt

A password should never be stored in plaintext. Password hashing is intentionally one-way: the server stores a derived hash and later verifies a submitted password against it.

bcrypt:
- Generates a salt as part of the hash operation.
- Makes password guessing deliberately computationally expensive.
- Uses `bcrypt.hash(password, cost)` to create a hash.
- Uses `bcrypt.compare(plainPassword, storedHash)` to verify a login.

Encryption is reversible with a key; password hashing is designed for verification without recovering the original password. Never log passwords or return password hashes in API responses.

## 4. JWT flow

```text
Register -> validate -> bcrypt hash -> store user
Login -> find user -> bcrypt compare -> sign JWT
Client stores token
Protected request -> Authorization: Bearer <token>
Server verifies signature + expiry -> req.user -> route
```

A JWT is signed, not encrypted by default. Do not put passwords, secrets, or sensitive personal data in its payload. The server verifies its signature using `JWT_SECRET` and checks expiry. The `sub` claim identifies the subject (user).

## 5. Why middleware?

The authentication middleware is reusable. Rather than rechecking the token in every controller, protected routes share one verification step. It attaches verified identity to `req.user`; downstream handlers must trust only this verified identity, not a user ID supplied in the request body.

## 6. Project structure and data flow

This is a deliberately small single-file demonstration:
- Express handles HTTP.
- bcryptjs hashes and verifies passwords.
- jsonwebtoken signs and verifies tokens.
- The in-memory users array is temporary storage.

A real implementation should split routes, controllers, services, repositories, and middleware, and store users in a database with a UNIQUE email constraint. The in-memory version is only for understanding the authentication flow.

## 7. Setup and test

```bash
npm install
cp .env.example .env
```

Set a long, random `JWT_SECRET` in `.env`, then:

```bash
npm run dev
```

1. POST `/api/auth/register` with `{"email":"reader@example.com","password":"ExamplePass123"}`.
2. POST `/api/auth/login` with the same values.
3. Copy the returned token.
4. GET `/api/me` with header `Authorization: Bearer YOUR_TOKEN`.
5. Try no token, a modified token, and an expired token; each should be rejected.

## 8. Important security limitations

This is a teaching demo, not production authentication:
- Users are held in memory and disappear on restart.
- Use a persistent database and unique email constraint in a real system.
- Add rate limiting, robust validation, password reset, email verification, revocation/rotation strategy, and audit-safe logging as requirements demand.
- Keep JWT secrets out of source control.
- Use HTTPS in production.
- Consider whether a session/cookie design is more appropriate than browser local storage for a particular application.

## 9. Exercises

1. Move users into SQLite.
2. Add a database UNIQUE constraint for normalized email.
3. Return a generic invalid-credentials response for both unknown email and incorrect password.
4. Add a password policy and explain its trade-offs.
5. Add tests for registration, login, and protected access.

## 10. Check your understanding

Explain why bcrypt is not encryption, what a JWT signature proves, why token payloads should not contain secrets, what the Bearer header means, and why the user identity must come from a verified token.

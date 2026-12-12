# 03 — Blog Authentication

## Goal
Implement registration, password hashing with bcrypt, login, JWT issuance, and protected routes.

## Setup
```bash
npm install
cp .env.example .env
# Set a long random JWT_SECRET in .env
npm run dev
```

## Endpoints
- POST /api/auth/register — { "email": "...", "password": "..." }
- POST /api/auth/login — same body; returns a token
- GET /api/me — requires Authorization: Bearer <token>

## Exercises
1. Add password length and email validation.
2. Return generic login errors for unknown email and wrong password.
3. Add token expiry and explain its purpose.
4. Never store plaintext passwords or return password hashes.

## Concepts
Hashing vs encryption, salt, password verification, JWT claims, stateless authentication, secret management.

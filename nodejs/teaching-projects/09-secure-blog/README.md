# 09 — Secure Blog API

## Goal
Combine authentication, authorization, validation, secure headers, rate limiting, safe SQL, and production configuration.

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```

## Endpoints
- POST /api/register
- POST /api/login
- POST /api/posts (authenticated)
- GET /api/posts (public)

## Exercises
1. Add role and post-ownership checks.
2. Add Zod validation and request-size limits.
3. Add rate limiting to authentication endpoints.
4. Add Helmet, restrictive CORS, and structured error handling.
5. Audit logs to ensure passwords and tokens are never logged.

## Concepts
Defense in depth, least privilege, secure defaults, rate limiting, secret management, input validation, threat modeling.

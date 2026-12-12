# 06 — Student Registration & Validation

## Goal
Learn boundary validation, normalization, allowlists, and consistent validation errors. This project uses Zod schemas.

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```

## Endpoints
- POST /api/students
- GET /api/students

## Exercises
1. Add optional phone number validation.
2. Reject unknown fields using strict schemas.
3. Add a reusable validation middleware.
4. Explain why validation must happen on the server even when the frontend validates.

## Concepts
Trust boundaries, input normalization, schema validation, allowlisting, defensive programming.

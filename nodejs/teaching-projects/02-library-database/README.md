# 02 — Library Database (SQLite)

## Goal
Learn SQLite persistence, schema design, constraints, prepared statements, async/await, and the repository pattern.

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```
Uses sqlite3. The database file is created locally as `library.db`.

## Endpoints
- GET /api/books
- GET /api/books/:id
- POST /api/books with { "title": "...", "author": "...", "isbn": "..." }

## Exercises
1. Add PUT and DELETE endpoints.
2. Prevent duplicate ISBN values.
3. Add pagination using LIMIT and OFFSET.
4. Explain why SQL parameters use placeholders instead of string concatenation.
5. Restart the server and confirm records persist.

## Concepts
Primary keys, UNIQUE, NOT NULL, parameterized SQL, callbacks-to-Promises, connection lifecycle, repository separation.

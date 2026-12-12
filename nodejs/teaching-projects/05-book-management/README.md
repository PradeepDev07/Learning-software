# 05 — Book Management CRUD API

## Goal
Build complete REST CRUD operations with SQLite, parameterized queries, pagination, and correct status codes.

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```

## Endpoints
- GET /api/books?page=1&limit=10
- GET /api/books/:id
- POST /api/books { title, author, isbn }
- PUT /api/books/:id { title, author, isbn }
- DELETE /api/books/:id

## Exercises
1. Add soft deletion with an active flag.
2. Add search by title and author.
3. Validate page and limit bounds.
4. Add a UNIQUE ISBN constraint and map conflicts to 409.

## Concepts
REST semantics, CRUD, idempotency, parameterized SQL, pagination, database constraints.

# 04 — Blog Authorization (Roles)

## Goal
Distinguish authentication (who are you?) from authorization (what may you do?). Add admin and author roles and ownership checks.

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```
For this isolated exercise, users and posts are in memory. Seeded accounts are documented below.

## Seeded accounts
- admin@example.com / AdminPass123!
- author@example.com / AuthorPass123!

Register/login returns a JWT. Use Bearer token for protected endpoints.

## Endpoints
- POST /api/login
- POST /api/posts (author or admin)
- DELETE /api/posts/:id (admin or owning author)

## Exercises
1. Add a reader role.
2. Prevent authors editing other authors' posts.
3. Return 401 when unauthenticated and 403 when authenticated but forbidden.
4. Move roles into persistent storage in a later exercise.

## Concepts
RBAC, least privilege, ownership authorization, middleware composition, trust boundaries.

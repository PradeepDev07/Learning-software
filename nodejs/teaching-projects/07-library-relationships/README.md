# 07 — Library Relationships & Borrowing

## Goal
Model one-to-many relationships and implement borrowing with foreign keys and joins.

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```

## Endpoints
- POST /api/members
- POST /api/books
- POST /api/loans { memberId, bookId }
- GET /api/loans — joined member and book details

## Exercises
1. Add return date and POST /api/loans/:id/return.
2. Prevent a book from having two active loans.
3. Add ON DELETE behavior intentionally.
4. Draw an ER diagram and explain cardinality.

## Concepts
Primary/foreign keys, referential integrity, one-to-many, JOIN, transactions, relational modeling.

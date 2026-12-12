# 05 — Book Management CRUD API
## Milestone 5: RESTful CRUD and API semantics

## 1. Problem

Build an API to create, list, retrieve, update, and delete books stored in SQLite.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/books | List with pagination |
| GET | /api/books/:id | Retrieve one |
| POST | /api/books | Create |
| PUT | /api/books/:id | Replace/update supplied resource fields |
| DELETE | /api/books/:id | Delete |

## 2. What CRUD means

CRUD is Create, Read, Update, Delete. REST APIs commonly express these operations using HTTP methods. The URL identifies the resource; the method describes the requested operation.

- GET should read data and not cause business side effects.
- POST commonly creates a new resource.
- PUT generally replaces the resource representation at a known URL; this exercise updates the required book fields.
- DELETE removes a resource.
- Use PATCH when intentionally supporting partial updates.

## 3. Why status codes matter

- 200 OK: successful read or update.
- 201 Created: successful creation.
- 204 No Content: successful deletion with no response body.
- 400 Bad Request: invalid input.
- 404 Not Found: no matching book.
- 409 Conflict: a unique ISBN conflict.

Clients can make decisions reliably when the API uses consistent status codes and response shapes.

## 4. Database and query design

The SQLite table uses an integer primary key and a UNIQUE ISBN. Queries use placeholders:

```sql
SELECT * FROM books WHERE id = ?
```

The value is passed separately. Never interpolate raw request values into SQL. Pagination uses LIMIT and OFFSET; the code bounds the limit to avoid unbounded responses.

## 5. Architecture

This compact teaching app keeps routes and database calls together to make the CRUD lifecycle visible. In a larger codebase, split it into:
- route definitions,
- controllers (HTTP),
- services (business rules),
- repositories (SQL),
- database connection and migrations.

Do not let the controller become a large mixture of parsing, validation, business rules, and SQL.

## 6. Run and test

```bash
npm install
cp .env.example .env
npm run dev
```

Test in order:
1. POST a book with title, author, and ISBN.
2. GET the collection.
3. GET the returned ID.
4. PUT that ID with updated fields.
5. GET again and confirm changes.
6. DELETE the ID; expect 204.
7. GET the deleted ID; expect 404.
8. Create another book with an existing ISBN; expect conflict.

## 7. Common mistakes

- Using GET to change server state.
- Returning 200 for every outcome.
- Forgetting to check affected row count after UPDATE or DELETE.
- Allowing unlimited page size.
- Constructing SQL with string concatenation.
- Treating a missing row as a successful update.

## 8. Improvements

1. Add soft delete (for example, `is_active`) and decide whether list endpoints hide inactive books.
2. Add title/author search with parameterized LIKE patterns.
3. Add a total count for pagination.
4. Add PATCH with explicit partial-field validation.
5. Move SQL into a repository.
6. Add automated integration tests.

## 9. Transfer to the Stock & Order MVP

Map books to products, but do not copy the book schema blindly. Products need price representation, stock, active state, and business rules. Never trust a client-supplied price when creating an order; calculate the price on the server from the database.

## 10. Check your understanding

Explain CRUD, PUT versus PATCH, why DELETE can return 204, why affected row counts matter, and why pagination must be bounded.

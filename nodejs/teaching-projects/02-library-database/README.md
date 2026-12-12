# 02 — Library Database
## Milestone 2: SQLite, persistence, async code, and repositories

## 1. Problem

A library needs to store books so records survive server restarts. Each book has a title, author, and ISBN. ISBN must be unique.

Endpoints:
- GET /api/books — list books.
- GET /api/books/:id — retrieve one book.
- POST /api/books — create a book.

## 2. Architecture

```text
HTTP request
  -> Express middleware
  -> route/controller logic
  -> SQLite query
  -> JSON response
       |
       v
  library.db (persistent file)
```

The starter keeps the example compact and places database helpers near the app. In a larger application, move SQL into a repository module and keep controllers thin.

## 3. Why SQLite?

SQLite is a relational database stored in a local file. It supports SQL, constraints, indexes, transactions, and foreign keys without requiring a separate database server. It is excellent for learning SQL and for many embedded/small deployments. It is not automatically the best choice for every high-concurrency, multi-instance production system.

The file `library.db` is created in the working directory when the app initializes. Unlike the JavaScript array from Project 01, rows remain after the Node process restarts.

## 4. Schema design

```sql
CREATE TABLE books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  isbn TEXT NOT NULL UNIQUE,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

- `PRIMARY KEY`: identifies each row.
- `AUTOINCREMENT`: SQLite assigns increasing IDs.
- `NOT NULL`: required values cannot be omitted.
- `UNIQUE`: database enforces ISBN uniqueness even if two requests arrive close together.
- `DEFAULT CURRENT_TIMESTAMP`: database supplies creation time.

Business validation in JavaScript improves error messages; database constraints protect data integrity even if another code path writes to the database.

## 5. sqlite3 and asynchronous operations

The `sqlite3` package uses callbacks. The example wraps its methods in Promises:

```js
const run = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (error) {
      if (error) return reject(error);
      resolve({ id: this.lastID, changes: this.changes });
    });
  });
```

This lets callers use `await run(...)`. The callback uses `function`, not an arrow function, because sqlite3 exposes `lastID` and `changes` through the callback's `this`.

- `run`: INSERT, UPDATE, DELETE, or other statements where you need change metadata.
- `get`: fetch one row.
- `all`: fetch multiple rows.

Always pass values separately from SQL:

```js
db.get("SELECT * FROM books WHERE id = ?", [id], callback);
```

Do not concatenate user input into SQL. Parameterized queries prevent user input from being interpreted as SQL syntax (SQL injection).

## 6. Why async/await matters

Database operations take time. They should not block the JavaScript event loop while waiting for disk I/O. `await` pauses the current async function, not the entire Node process. Other requests can continue to be processed.

The `wrap` helper converts a rejected Promise into Express's `next(error)` path. This is important in Express 4, where rejected async route handlers are not automatically forwarded by the framework.

## 7. Run and test

```bash
npm install
cp .env.example .env
npm run dev
```

Test:
1. GET `/api/books`.
2. POST `/api/books` with `{"title":"Clean Code","author":"Robert C. Martin","isbn":"9780132350884"}`.
3. GET `/api/books/1`.
4. Stop and restart the server; GET the list again. The row should remain.
5. Try the same ISBN again. The database's UNIQUE constraint should reject it.

## 8. Common mistakes

- Forgetting placeholders and concatenating SQL.
- Assuming database calls are synchronous.
- Using an arrow callback when relying on sqlite3's callback `this`.
- Not handling Promise rejection.
- Assuming JavaScript validation alone guarantees uniqueness.
- Accidentally creating a database file in a different directory because the process was started from another working directory.

## 9. Improvements to implement

1. Extract database helpers into `src/db/database.js`.
2. Extract SQL functions into `src/repositories/book.repository.js`.
3. Add PUT and DELETE.
4. Add pagination with bounded `LIMIT` and `OFFSET`.
5. Add a migration or initialization strategy for schema changes.
6. Close the database connection gracefully during shutdown.
7. Map unique constraint errors to a stable 409 response.

## 10. Transfer to your MVP

Apply the same concepts to the MVP database: inspect its schema first, understand every primary key and foreign key, and use parameterized SQL for every user-supplied value. Keep money as integer paise in the order system; never use floating-point values for currency.

## 11. Check your understanding

Explain:
- Why is SQLite persistent while the previous array was not?
- What does a UNIQUE constraint protect?
- Why are SQL parameters separate from the SQL string?
- What is the difference between run, get, and all?
- What does await pause, and what does it not pause?

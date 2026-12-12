# 10 — Library API Testing
## Milestone 10: Automated tests with Jest and Supertest

## 1. Problem

Manual Postman testing is useful, but repeating every check after every code change is slow and easy to forget. Automated tests make expected behavior repeatable.

This project tests a small Express API:
- health check,
- list books,
- create a valid book,
- reject invalid input,
- return 404 for unknown routes.

## 2. Unit, integration, and end-to-end tests

- **Unit test:** tests one function or module in isolation, often with dependencies mocked.
- **Integration test:** tests multiple real modules working together, such as Express plus middleware plus a repository/database.
- **End-to-end test:** exercises a user-visible workflow through the system boundary, often including deployed services or a real browser.

Supertest sends HTTP requests directly to an Express app without requiring you to manually start a network server. That makes it convenient for API integration tests.

## 3. Arrange, Act, Assert

Each test follows a simple pattern:
1. Arrange: prepare the system or input.
2. Act: make the request or call the function.
3. Assert: check status code and response data.

Example:

```js
const response = await request(app)
  .post("/api/books")
  .send({ title: "Clean Code", author: "Robert C. Martin" });

expect(response.status).toBe(201);
expect(response.body.data.title).toBe("Clean Code");
```

A test should verify observable behavior, not merely that a function was called.

## 4. Why export the app?

The app module exports the Express instance. The server listens only when the file is run directly:

```js
if (require.main === module) {
  app.listen(PORT);
}
module.exports = app;
```

This allows Supertest to import the app without opening a separate listening port. It also keeps application configuration separate from process startup.

## 5. Setup and run

```bash
npm install
npm test
```

Jest discovers files matching its test naming conventions. The script runs in-band for a simple predictable learning setup.

## 6. Test isolation

The starter uses in-memory arrays. Tests in the same process can affect one another if they mutate shared state. As the project grows:
- reset state before each test,
- create a fresh app/service instance per test suite, or
- use a temporary test database and clean it between tests.

Never point destructive automated tests at production data.

## 7. What to test

Test happy paths and failure paths:
- valid input,
- missing fields,
- wrong data types,
- duplicate records,
- nonexistent IDs,
- unauthorized access,
- forbidden access,
- transaction rollback,
- malformed JSON,
- pagination boundaries.

Also test business invariants. For an order system, a failed order must not reduce stock; a customer must not see another customer's order.

## 8. Common mistakes

- Testing only success responses.
- Tests sharing mutable data and depending on execution order.
- Not awaiting asynchronous requests.
- Importing a file that starts a real server during tests.
- Asserting only status code while ignoring response body and state changes.
- Using production databases in tests.

## 9. Exercises

1. Add duplicate ISBN and not-found tests.
2. Add a temporary SQLite database for integration tests.
3. Test a failed transaction and confirm no partial writes remain.
4. Add authentication and authorization tests.
5. Add coverage for validation edge cases.
6. Run tests after intentionally breaking a rule to see whether the suite catches it.

## 10. Transfer to the MVP

Build tests around important business invariants, not only endpoint existence. Prioritize order creation, stock consistency, ownership checks, cancellation, role restrictions, and transaction rollback. Keep tests deterministic and isolated.

## 11. Check your understanding

Explain unit versus integration tests, why Supertest can use an app without listening on a port, what Arrange-Act-Assert means, why tests need isolation, and which business invariants matter most in an order system.

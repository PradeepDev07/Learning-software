# Architecture notes

Request flow:

`HTTP request → Express middleware → router → controller → service → database helper → SQLite`

- **Router:** URL and HTTP method mapping.
- **Controller:** HTTP input/output mapping; avoid business rules here.
- **Service:** business rules and transaction orchestration.
- **Database:** parameterized SQL and connection helpers.
- **Middleware:** authentication, role checks, validation, error handling.

Order transaction outline (implement in the service):
1. Begin transaction.
2. Load each requested product from the database.
3. Verify active status and available stock.
4. Calculate prices and total on the server.
5. Insert order and order items.
6. Decrement stock with a guarded update (stock must remain non-negative).
7. Commit. On any error, roll back.

Cancellation outline:
1. Begin transaction and load order scoped to owner (unless admin).
2. Ensure status is pending.
3. Change status to cancelled conditionally.
4. Restore each item's stock exactly once.
5. Commit or roll back.

Do not hold a transaction open while waiting for external network calls.

# Real MVP Challenge: Stock & Order Management API

Build a small production-minded backend for a shop that manages products, stock, customers, and orders. This is one connected product—not disconnected syntax exercises.

## Product outcome

A shop owner can register/login, manage products, view stock, and receive customer orders. Customers can browse active products and place orders. The API validates input, protects private routes, stores data in SQLite, and keeps stock correct when orders are placed or cancelled.

## Stack (required)

- Node.js LTS, JavaScript, **CommonJS**
- Express.js
- SQLite with `sqlite3`
- `bcrypt` for password hashing
- `jsonwebtoken` for access tokens
- `dotenv`, `helmet`, `cors`, `express-rate-limit`
- `zod` for request validation
- `morgan` for HTTP request logging
- `node:test` + `supertest` for automated API tests
- Postman for manual verification

## Roles and permissions

- `admin`: create/update/deactivate products, view all orders, update order status.
- `customer`: browse products, create orders, view only their own orders, cancel their own pending orders.
- Public: register, login, health check, browse active products.

Never trust a role, user ID, price, or stock value supplied by the client. Read identity from a verified JWT and read prices/stock from the database.

## Milestones

1. **Project foundation** — install dependencies, configure environment, create Express app, health route, not-found and error middleware.
2. **Database** — create SQLite connection, enable foreign keys, add schema and seed data. Use parameterized statements.
3. **Authentication** — register, login, bcrypt hash/compare, JWT issue/verify, auth middleware.
4. **Authorization** — role middleware; prove customers cannot access admin endpoints.
5. **Product catalogue** — list/search/paginate active products; admin product CRUD; validation.
6. **Order placement** — validate product IDs and quantities; calculate prices on server; create order/items and decrement stock in one transaction.
7. **Order lifecycle** — customer order history/detail; cancel pending order and restore stock exactly once; admin status updates.
8. **Production hardening** — Helmet, CORS allowlist, rate limiting, safe errors, request logging, environment validation, graceful shutdown.
9. **Testing** — unit/integration tests for auth, permissions, validation, stock conflicts, rollback, and ownership.
10. **Release rehearsal** — clean install, create database from scratch, run tests, import Postman collection, document setup and known limitations.

## Required API contract

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | Health check |
| POST | `/api/auth/register` | Public | Create customer account |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/products` | Public | Browse/search/paginate active products |
| GET | `/api/products/:id` | Public | Product detail |
| POST | `/api/products` | Admin | Create product |
| PATCH | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Soft-deactivate product |
| POST | `/api/orders` | Customer | Place order |
| GET | `/api/orders/my` | Customer | Current customer's orders |
| GET | `/api/orders/:id` | Owner or Admin | Order detail |
| PATCH | `/api/orders/:id/cancel` | Owner, pending only | Cancel and restore stock |
| GET | `/api/admin/orders` | Admin | List all orders |
| PATCH | `/api/admin/orders/:id/status` | Admin | Update order status |

Use JSON responses consistently. Suggested error shape:
```json
{ "error": { "code": "VALIDATION_ERROR", "message": "Request validation failed", "details": [] } }
```

## Database model

See `database/schema.sql`. Core tables:
- users: email unique, password_hash, role, timestamps
- products: name, description, price_minor, stock, is_active, timestamps
- orders: user_id, status, total_minor, timestamps
- order_items: order_id, product_id, quantity, unit_price_minor, line_total_minor

**Money rule:** store money as integer minor units (paise), not floating-point values. Convert/format only at the API boundary.

## Business rules

- Email is unique; normalise it (trim + lowercase).
- Password minimum 8 characters; never return password_hash.
- Passwords are hashed with bcrypt; never store plaintext.
- JWT secret comes from environment; never commit it.
- Only admins can mutate catalogue data.
- Only active products can be ordered.
- Quantity must be a positive integer.
- Server calculates line totals and order total from current DB prices.
- Stock cannot become negative.
- Placing an order is all-or-nothing: order, items, and stock updates commit together or all roll back.
- A customer can see/cancel only their own orders.
- Cancellation restores stock once only; only pending orders can be cancelled.
- Product deletion is soft deactivation so historical order items remain meaningful.

## Acceptance criteria

- A fresh clone can be configured from `.env.example`, install packages, initialise DB and start the API.
- All routes return documented status codes and JSON.
- Invalid payloads return 400; unauthenticated requests 401; forbidden roles 403; missing records 404; stock conflicts 409.
- SQL uses placeholders. No SQL injection through query parameters or route params.
- No client-provided price or role is trusted.
- Order placement and cancellation use transactions and pass rollback/idempotency tests.
- Automated tests run with `npm test`.
- README includes exact setup, environment variables, route list, test command, and limitations.

## Time-boxed assessment mode

After completing milestones 1–7, attempt the two-hour mock:
- Task A (60 min): authentication + protected product CRUD.
- Task B (60 min): place order with transaction, stock validation, and tests.

Do not copy a complete solution. Implement each TODO, run the tests, and explain your design.

## Folder guide

- `src/config`: environment and database configuration
- `src/database`: schema and database helpers
- `src/middleware`: auth, role checks, validation, error handling
- `src/modules`: routes/controllers/services for auth, products, orders
- `src/utils`: async/error helpers
- `test`: API and business-rule tests
- `postman`: collection placeholder

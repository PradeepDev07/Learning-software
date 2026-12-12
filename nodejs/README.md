# Node.js Backend Practice

Build practical backend skills using **Node.js + CommonJS + Express + sqlite3**. Every challenge is isolated in its own folder and includes a brief, starter project, and manual test checklist.

## Setup
1. Install Node.js LTS.
2. Open a challenge folder in your terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env` when present.
5. Run `npm run dev` or `npm start` as specified in that challenge.
6. Test with Postman or curl.

## Learning sequence
1. [Runtime and event loop](./challenges/01-runtime-event-loop/README.md)
2. [CommonJS and project architecture](./challenges/02-commonjs-architecture/README.md)
3. [SQLite3 integration](./challenges/03-sqlite3-integration/README.md)
4. [Express routes and middleware](./challenges/04-express-routing-middleware/README.md)
5. [CRUD REST API](./challenges/05-crud-rest-api/README.md)
6. [Validation and error handling](./challenges/06-validation-errors/README.md)
7. [Relational queries in APIs](./challenges/07-relational-queries/README.md)
8. [Transactions and inventory](./challenges/08-transactions-inventory/README.md)
9. [Authentication, security and production](./challenges/09-auth-security-production/README.md)
10. [Two-hour coding mock](./challenges/10-two-hour-mock/README.md)

## Conventions
- CommonJS only: `require()` and `module.exports`.
- Use parameterized SQL, never concatenate user input into SQL.
- Keep routes, controllers, services, and database access separate as the project grows.
- Return consistent JSON and appropriate HTTP status codes.
- Never commit secrets or real credentials.


## Integrated real-world MVP

After or alongside the ten focused challenges, build the [Stock & Order Management API MVP](./mvp-project/README.md). It combines Express, sqlite3, bcrypt, JWT, validation, authorization, transactions, testing, and production hardening into one coherent product.

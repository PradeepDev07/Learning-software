# 10 — Library API Testing

## Goal
Test API behavior automatically with Jest and Supertest, including success paths, validation, not-found responses, and isolation between tests.

## Setup
```bash
npm install
npm test
```

## Test scenarios
- Health endpoint returns 200.
- Listing books returns an array.
- Creating a book returns 201.
- Missing required fields return 400.
- Unknown routes return 404.

## Exercises
1. Add tests for duplicate ISBN and missing book.
2. Use a temporary SQLite database for integration tests.
3. Test rollback behavior for a failed transfer.
4. Explain unit, integration, and end-to-end tests.

## Concepts
Test isolation, arrange-act-assert, deterministic fixtures, HTTP integration tests, regression prevention.

# 08 — Bank Transfer Transactions

## Goal
Understand ACID transactions, atomicity, rollback, consistency, and concurrent money updates.

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```

## Endpoints
- POST /api/accounts { owner, openingBalancePaise }
- POST /api/transfers { fromAccountId, toAccountId, amountPaise }
- GET /api/accounts

All money is represented as integer paise, not floating-point rupees.

## Exercises
1. Reject zero, negative, fractional, and unsafe integer amounts.
2. Prevent transferring to the same account.
3. Add a transaction ledger table.
4. Demonstrate rollback when the destination account does not exist.

## Concepts
ACID, atomicity, isolation, integer money representation, race conditions, rollback.

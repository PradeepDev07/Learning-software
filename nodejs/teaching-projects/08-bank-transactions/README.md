# 08 — Bank Transfer Transactions
## Milestone 8: ACID, atomicity, and rollback

## 1. Problem

A transfer moves money from one account to another. The operation must never debit the source without crediting the destination, or credit money without a corresponding debit.

The example represents money as integer paise:
- ₹1 = 100 paise.
- ₹125.50 = 12,550 paise.

Do not use JavaScript floating-point numbers for financial arithmetic.

## 2. Why a transaction is required

A transfer consists of at least two writes:
1. Debit the source account.
2. Credit the destination account.

Without a transaction, the first write could succeed and the second fail. That would leave inconsistent balances.

A database transaction groups the operations into one unit: commit all changes or roll them all back.

## 3. ACID

- **Atomicity:** all steps succeed together or none do.
- **Consistency:** constraints and business invariants remain valid.
- **Isolation:** concurrent transactions should not observe or create invalid intermediate states.
- **Durability:** committed data survives failures according to the database's guarantees and configuration.

## 4. Transfer lifecycle

```text
BEGIN TRANSACTION
   |
   v
Debit source only if sufficient balance
   |
   v
Credit destination
   |
   +-- all successful --> COMMIT
   |
   +-- any failure ----> ROLLBACK
```

The source debit uses a conditional UPDATE:

```sql
UPDATE accounts
SET balance_paise = balance_paise - ?
WHERE id = ? AND balance_paise >= ?;
```

This checks sufficient funds as part of the write, not only in a separate earlier read. Then inspect the affected row count. Zero changes means the source did not qualify or does not exist.

## 5. Why integer paise?

Binary floating-point cannot represent every decimal fraction exactly. Repeated calculations can introduce rounding errors. Integer minor units avoid fractional currency arithmetic for currencies with a fixed minor unit. Validate that the amount is a positive safe integer.

## 6. Run and test

```bash
npm install
cp .env.example .env
npm run dev
```

1. Create source account with `{"owner":"Asha","openingBalancePaise":10000}`.
2. Create destination account with `{"owner":"Ravi","openingBalancePaise":2000}`.
3. Transfer `{"fromAccountId":1,"toAccountId":2,"amountPaise":2500}`.
4. GET accounts. Expected balances: 7,500 and 4,500 paise.
5. Attempt a transfer larger than the source balance.
6. Attempt a transfer to a nonexistent destination. Confirm the source balance is unchanged after rollback.

## 7. Important limitations and safety

This is an educational transaction demo, not a real banking system. Do not use it to hold or move real money. A production ledger needs immutable transaction records, idempotency keys, reconciliation, authorization, fraud controls, concurrency design, audit trails, and extensive testing. A balance update alone is not a sufficient accounting ledger.

The starter demonstrates the transaction concept but should be reviewed and tested carefully before extension. In particular, transaction connection/serialization behavior must be controlled so unrelated requests cannot accidentally interleave statements on the same connection. A robust implementation can use a dedicated connection per transaction or a carefully serialized transaction queue.

## 8. Exercises

1. Reject zero, negative, fractional, and unsafe integer amounts.
2. Reject transfers to the same account.
3. Add a transfer ledger table with debit and credit entries.
4. Add an idempotency key so retrying a request does not duplicate a transfer.
5. Test rollback when destination does not exist.
6. Test concurrent transfers from the same source account.

## 9. Transfer to the MVP

Order placement is also a multi-step business operation: validate products and stock, create the order, create order items, and decrement stock. All relevant database changes must be in one transaction. Cancellation may need a compensating stock restoration, guarded against double cancellation.

## 10. Check your understanding

Explain why two independent UPDATE statements are unsafe, what each ACID property means, why the debit includes a balance condition, why paise are integers, and what rollback guarantees.

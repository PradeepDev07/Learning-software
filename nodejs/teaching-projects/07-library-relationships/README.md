# 07 — Library Relationships
## Milestone 7: Relational modeling, foreign keys, and JOINs

## 1. Problem

A library has members, books, and loans. A member can borrow multiple books over time; each loan connects one member to one book.

Entities:
- members: people registered with the library.
- books: items available to borrow.
- loans: records connecting a member and a book, including borrow/return times.

## 2. Relationship model

```text
members (1) ----< loans >---- (1) books
              many-to-one     many-to-one
```

A member can have many loan records. A book can appear in many loan records over time. Each loan belongs to exactly one member and one book.

The `loans` table is the linking/transaction entity. It stores the foreign keys and facts about the borrowing event.

## 3. Primary keys and foreign keys

- A primary key uniquely identifies a row.
- A foreign key references a key in another table.
- `REFERENCES members(id)` ensures a loan cannot point to a nonexistent member when foreign-key enforcement is enabled.
- `PRAGMA foreign_keys = ON` enables enforcement for the SQLite connection.

Why this matters: without referential integrity, the database could contain a loan whose member or book does not exist (an orphan record).

## 4. Why JOIN?

A loan row stores IDs, not copies of member names or book titles. A JOIN combines related rows when reading:

```sql
SELECT
  l.id,
  m.name AS member,
  b.title AS book,
  l.borrowed_at,
  l.returned_at
FROM loans l
JOIN members m ON m.id = l.member_id
JOIN books b ON b.id = l.book_id;
```

Aliases (`l`, `m`, `b`) make multi-table SQL easier to read. The ON clauses express the relationship between the foreign key and primary key.

An INNER JOIN returns rows with matching records on both sides. A LEFT JOIN is useful when you want all rows from the left table even if no related row exists.

## 5. Why not store member name and book title in every loan?

Duplicating descriptive data creates update anomalies. If a member changes their name, old loan rows may retain a different spelling. Store the relationship using IDs and JOIN when you need the current descriptive data. Some systems intentionally snapshot values for historical/audit reasons, but that is a deliberate domain decision.

## 6. Run and test

```bash
npm install
cp .env.example .env
npm run dev
```

1. POST `/api/members` with `{"name":"Meena"}`.
2. POST `/api/books` with `{"title":"Database Systems"}`.
3. POST `/api/loans` with `{"memberId":1,"bookId":1}`.
4. GET `/api/loans` and inspect the joined member and book names.
5. Try a nonexistent member or book ID; foreign-key enforcement should reject it.

## 7. Common mistakes

- Forgetting `PRAGMA foreign_keys = ON` for SQLite.
- Confusing a foreign key with a primary key.
- Joining unrelated columns or using the wrong aliases.
- Storing duplicate descriptive fields without a reason.
- Not deciding what happens when a referenced member/book is deleted.

## 8. Improvements

1. Add a return endpoint that sets returned_at.
2. Prevent a book from having more than one active loan using a transaction and appropriate constraint/index design.
3. Add LEFT JOIN reports for members with no loans.
4. Add indexes to foreign-key columns when query patterns justify them.
5. Decide whether deletion should be restricted, cascaded, or soft-deleted.
6. Add tests for invalid foreign keys and active-loan rules.

## 9. Transfer to the MVP

Orders and order_items are relational. One order has many order items; each order item refers to a product. Learn to read the schema and trace each foreign key before writing queries. For order creation, the transaction must ensure all related changes succeed or none do.

## 10. Check your understanding

Explain one-to-many relationships, why loans is its own table, what a foreign key guarantees, when to use INNER versus LEFT JOIN, and why a JOIN uses an ON condition.

# SQL Practice (SQLite)

Work through 12 independent challenges. The assessment portal may accept one SQL statement at a time: run each CREATE/INSERT separately there. For local practice, use the setup scripts in `setup/`.

## Rules
- Prefer explicit column names over `SELECT *` unless exploring.
- Use SQLite syntax.
- For each challenge, write the query yourself before checking documentation.
- Explain the result shape and edge cases.
- Do not skip validating empty results, duplicates, and NULLs.

## Challenge order
1. [SELECT, filtering and sorting](./challenges/01-select-filter/README.md)
2. [Aggregate functions](./challenges/02-aggregates/README.md)
3. [GROUP BY and HAVING](./challenges/03-group-having/README.md)
4. [INNER and LEFT JOIN](./challenges/04-joins/README.md)
5. [Multi-table JOINs](./challenges/05-multi-table-joins/README.md)
6. [Subqueries](./challenges/06-subqueries/README.md)
7. [Correlated subqueries](./challenges/07-correlated-subqueries/README.md)
8. [CASE expressions](./challenges/08-case-expressions/README.md)
9. [NULL handling and conditional aggregation](./challenges/09-null-conditional-aggregation/README.md)
10. [Common table expressions](./challenges/10-ctes/README.md)
11. [Window functions](./challenges/11-window-functions/README.md)
12. [Mixed practical mock](./challenges/12-mixed-mock/README.md)

## Database
The schema models customers, employees, categories, products, orders, order_items, payments, and shipments. See `setup/schema.sql` and `setup/seed.sql`.

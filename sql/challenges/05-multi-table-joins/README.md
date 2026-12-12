# Challenge 05: Multi-table JOINs

## Scenario
You are querying a small e-commerce database. Join three or more tables through bridge tables and understand row multiplication.

## Tasks
1. Show customer, order, payment
2. show customer, order, product, quantity and line total through order_items.

## Requirements
- Database: SQLite.
- Submit one SQL statement per task.
- Return only the columns requested by the task.
- Add aliases for calculated columns.
- Do not modify the shared seed data unless a task explicitly asks you to add a test row.

## Acceptance criteria
- Follow the relationship path and avoid joining tables on unrelated columns.
- Query runs without syntax errors.
- Results match the requirement, including duplicates and missing values where applicable.

## Starter
Write your query in `starter.sql`. The starter file intentionally contains TODO comments, not the solution.

## Self-review
- Can you explain why you chose this SQL construct?
- What happens when no rows match?
- Could duplicates or NULL values change the result?

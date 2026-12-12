# Challenge 01: SELECT, filtering and sorting

## Scenario
You are querying a small e-commerce database. Retrieve customer and product data using SELECT, WHERE, DISTINCT, AND/OR, IN, BETWEEN, LIKE, ORDER BY and LIMIT.

## Tasks
1. Find active products under a chosen price
2. search names by prefix
3. list distinct customer cities
4. return the five most expensive active products.

## Requirements
- Database: SQLite.
- Submit one SQL statement per task.
- Return only the columns requested by the task.
- Add aliases for calculated columns.
- Do not modify the shared seed data unless a task explicitly asks you to add a test row.

## Acceptance criteria
- Use explicit columns, combine filters correctly, sort deterministically, and handle text matching.
- Query runs without syntax errors.
- Results match the requirement, including duplicates and missing values where applicable.

## Starter
Write your query in `starter.sql`. The starter file intentionally contains TODO comments, not the solution.

## Self-review
- Can you explain why you chose this SQL construct?
- What happens when no rows match?
- Could duplicates or NULL values change the result?

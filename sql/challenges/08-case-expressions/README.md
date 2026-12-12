# Challenge 08: CASE expressions

## Scenario
You are querying a small e-commerce database. Create conditional labels and derived values inside queries.

## Tasks
1. Label products low/medium/high price
2. classify orders by amount
3. calculate discounted price based on discount.

## Requirements
- Database: SQLite.
- Submit one SQL statement per task.
- Return only the columns requested by the task.
- Add aliases for calculated columns.
- Do not modify the shared seed data unless a task explicitly asks you to add a test row.

## Acceptance criteria
- Cover all relevant conditions and add ELSE for a predictable fallback.
- Query runs without syntax errors.
- Results match the requirement, including duplicates and missing values where applicable.

## Starter
Write your query in `starter.sql`. The starter file intentionally contains TODO comments, not the solution.

## Self-review
- Can you explain why you chose this SQL construct?
- What happens when no rows match?
- Could duplicates or NULL values change the result?

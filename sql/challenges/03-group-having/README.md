# Challenge 03: GROUP BY and HAVING

## Scenario
You are querying a small e-commerce database. Group rows and filter groups. Distinguish WHERE (rows) from HAVING (groups).

## Tasks
1. Count orders by status
2. find departments whose average salary exceeds a threshold
3. find customers with multiple orders.

## Requirements
- Database: SQLite.
- Submit one SQL statement per task.
- Return only the columns requested by the task.
- Add aliases for calculated columns.
- Do not modify the shared seed data unless a task explicitly asks you to add a test row.

## Acceptance criteria
- Every selected non-aggregate column belongs in GROUP BY; filter aggregate results with HAVING.
- Query runs without syntax errors.
- Results match the requirement, including duplicates and missing values where applicable.

## Starter
Write your query in `starter.sql`. The starter file intentionally contains TODO comments, not the solution.

## Self-review
- Can you explain why you chose this SQL construct?
- What happens when no rows match?
- Could duplicates or NULL values change the result?

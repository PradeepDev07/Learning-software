# Challenge 07: Correlated subqueries

## Scenario
You are querying a small e-commerce database. Use an inner query that references the current outer row.

## Tasks
1. Find employees above their department average
2. find products above their category average
3. find customers with no orders using NOT EXISTS.

## Requirements
- Database: SQLite.
- Submit one SQL statement per task.
- Return only the columns requested by the task.
- Add aliases for calculated columns.
- Do not modify the shared seed data unless a task explicitly asks you to add a test row.

## Acceptance criteria
- Identify the outer alias reference. Compare with JOIN/GROUP BY and window-function alternatives.
- Query runs without syntax errors.
- Results match the requirement, including duplicates and missing values where applicable.

## Starter
Write your query in `starter.sql`. The starter file intentionally contains TODO comments, not the solution.

## Self-review
- Can you explain why you chose this SQL construct?
- What happens when no rows match?
- Could duplicates or NULL values change the result?

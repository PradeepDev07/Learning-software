# Challenge 09: NULL handling and conditional aggregation

## Scenario
You are querying a small e-commerce database. Use IS NULL, IS NOT NULL, COALESCE and SUM/COUNT with CASE.

## Tasks
1. Count successful/failed payments in one row
2. replace missing delivery dates with a label
3. calculate conditional totals.

## Requirements
- Database: SQLite.
- Submit one SQL statement per task.
- Return only the columns requested by the task.
- Add aliases for calculated columns.
- Do not modify the shared seed data unless a task explicitly asks you to add a test row.

## Acceptance criteria
- Never compare NULL using = or <>; understand that aggregate functions often ignore NULL.
- Query runs without syntax errors.
- Results match the requirement, including duplicates and missing values where applicable.

## Starter
Write your query in `starter.sql`. The starter file intentionally contains TODO comments, not the solution.

## Self-review
- Can you explain why you chose this SQL construct?
- What happens when no rows match?
- Could duplicates or NULL values change the result?

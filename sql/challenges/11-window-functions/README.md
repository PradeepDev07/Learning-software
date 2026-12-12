# Challenge 11: Window functions

## Scenario
You are querying a small e-commerce database. Use OVER, PARTITION BY, ORDER BY, ROW_NUMBER, RANK, DENSE_RANK and running totals.

## Tasks
1. Rank employees by salary within department
2. find second-highest salary
3. calculate running order totals.

## Requirements
- Database: SQLite.
- Submit one SQL statement per task.
- Return only the columns requested by the task.
- Add aliases for calculated columns.
- Do not modify the shared seed data unless a task explicitly asks you to add a test row.

## Acceptance criteria
- Window functions preserve individual rows unlike GROUP BY; use deterministic tie-breaking.
- Query runs without syntax errors.
- Results match the requirement, including duplicates and missing values where applicable.

## Starter
Write your query in `starter.sql`. The starter file intentionally contains TODO comments, not the solution.

## Self-review
- Can you explain why you chose this SQL construct?
- What happens when no rows match?
- Could duplicates or NULL values change the result?

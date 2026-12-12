# Challenge 06: Subqueries

## Scenario
You are querying a small e-commerce database. Use scalar subqueries, IN and NOT IN to compare rows against another query's result.

## Tasks
1. Find products above average price
2. find customers with delivered orders
3. find categories containing expensive products.

## Requirements
- Database: SQLite.
- Submit one SQL statement per task.
- Return only the columns requested by the task.
- Add aliases for calculated columns.
- Do not modify the shared seed data unless a task explicitly asks you to add a test row.

## Acceptance criteria
- Know whether inner query returns one value or a list; be careful with NULL and NOT IN.
- Query runs without syntax errors.
- Results match the requirement, including duplicates and missing values where applicable.

## Starter
Write your query in `starter.sql`. The starter file intentionally contains TODO comments, not the solution.

## Self-review
- Can you explain why you chose this SQL construct?
- What happens when no rows match?
- Could duplicates or NULL values change the result?

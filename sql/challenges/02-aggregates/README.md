# Challenge 02: Aggregate functions

## Scenario
You are querying a small e-commerce database. Summarise rows with COUNT, SUM, AVG, MIN and MAX. Understand COUNT(*) versus COUNT(column).

## Tasks
1. Calculate active product count, total stock, average employee salary, maximum price, and delivered-order totals.

## Requirements
- Database: SQLite.
- Submit one SQL statement per task.
- Return only the columns requested by the task.
- Add aliases for calculated columns.
- Do not modify the shared seed data unless a task explicitly asks you to add a test row.

## Acceptance criteria
- Return one summary row where appropriate; understand NULL exclusion in aggregates.
- Query runs without syntax errors.
- Results match the requirement, including duplicates and missing values where applicable.

## Starter
Write your query in `starter.sql`. The starter file intentionally contains TODO comments, not the solution.

## Self-review
- Can you explain why you chose this SQL construct?
- What happens when no rows match?
- Could duplicates or NULL values change the result?

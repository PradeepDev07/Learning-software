# Challenge 10: Common table expressions

## Scenario
You are querying a small e-commerce database. Use WITH to name intermediate result sets and make complex SQL easier to read.

## Tasks
1. Build department salary averages then select above-average employees
2. summarise monthly sales before filtering.

## Requirements
- Database: SQLite.
- Submit one SQL statement per task.
- Return only the columns requested by the task.
- Add aliases for calculated columns.
- Do not modify the shared seed data unless a task explicitly asks you to add a test row.

## Acceptance criteria
- A CTE exists only for the statement that follows it; break a complex task into meaningful steps.
- Query runs without syntax errors.
- Results match the requirement, including duplicates and missing values where applicable.

## Starter
Write your query in `starter.sql`. The starter file intentionally contains TODO comments, not the solution.

## Self-review
- Can you explain why you chose this SQL construct?
- What happens when no rows match?
- Could duplicates or NULL values change the result?

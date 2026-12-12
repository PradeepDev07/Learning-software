# Challenge 04: INNER and LEFT JOIN

## Scenario
You are querying a small e-commerce database. Combine related rows using primary/foreign-key relationships.

## Tasks
1. Show orders with customer names
2. list every customer even if no order exists
3. find unmatched rows with IS NULL.

## Requirements
- Database: SQLite.
- Submit one SQL statement per task.
- Return only the columns requested by the task.
- Add aliases for calculated columns.
- Do not modify the shared seed data unless a task explicitly asks you to add a test row.

## Acceptance criteria
- Use qualified columns and correct ON conditions. Note: current seed has orders for all customers; add an un-ordered customer to test unmatched LEFT JOIN.
- Query runs without syntax errors.
- Results match the requirement, including duplicates and missing values where applicable.

## Starter
Write your query in `starter.sql`. The starter file intentionally contains TODO comments, not the solution.

## Self-review
- Can you explain why you chose this SQL construct?
- What happens when no rows match?
- Could duplicates or NULL values change the result?

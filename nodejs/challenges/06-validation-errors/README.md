# Challenge 06: Validation and error handling

## Scenario
Validate request bodies, reject malformed input, and provide consistent error responses.

## Tasks
Add required fields, length limits, numeric checks, duplicate handling and reusable validators.

## Requirements
- JavaScript with CommonJS (`require` / `module.exports`).
- Use the provided starter files; add modules when the design needs them.
- Test using Postman or curl. Do not rely only on console output.
- Keep business logic out of route handlers once the project grows.

## Acceptance criteria
- Invalid input returns 400; missing records return 404; unexpected errors return 500 without leaking internals.
- The application starts with the documented npm command.
- Handle expected failures without crashing the server.

## Suggested workflow
1. Read the requirements and identify inputs, outputs, and failure cases.
2. Sketch the route/module/database responsibilities.
3. Implement the smallest working path.
4. Test happy paths, invalid input, missing records, and boundary cases.
5. Explain your design choices before moving on.

## Deliverables
- Working code in this folder.
- `manual-test.md` updated with actual results.
- A short note explaining one bug you found and fixed.

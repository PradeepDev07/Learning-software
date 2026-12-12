# Challenge 01: Node.js runtime and event loop

## Scenario
Learn the runtime model, V8, libuv, call stack, event loop, timers, promises, microtasks, and non-blocking I/O.

## Tasks
Predict execution order; compare sync and async file access; build a small async task runner.

## Requirements
- JavaScript with CommonJS (`require` / `module.exports`).
- Use the provided starter files; add modules when the design needs them.
- Test using Postman or curl. Do not rely only on console output.
- Keep business logic out of route handlers once the project grows.

## Acceptance criteria
- Explain why promises run before timer callbacks in the sample and identify blocking operations.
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

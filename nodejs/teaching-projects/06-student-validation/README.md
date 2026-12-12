# 06 — Student Registration & Validation
## Milestone 6: Input validation and trust boundaries

## 1. Problem

A student registration endpoint accepts name, email, age, and course. The API must reject malformed, missing, unexpected, or out-of-range values before business logic runs.

## 2. Why validate on the server?

A browser or mobile client is outside your trust boundary. Users can bypass the UI and send requests directly with Postman, curl, or a modified application. Frontend validation improves user experience; server validation protects the API and its data.

Treat every incoming value as untrusted, including query parameters, route parameters, headers, and JSON bodies.

## 3. What Zod does

Zod describes the shape and rules of expected input:

```js
const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().transform(v => v.toLowerCase()),
  age: z.number().int().min(16).max(100),
  course: z.enum(["CS", "IT", "ECE"])
}).strict();
```

- `string()`: value must be a string.
- `trim()`: normalize surrounding whitespace.
- `min()/max()`: enforce length/range.
- `email()`: validate email format.
- `transform()`: normalize a valid value.
- `enum()`: allow only known values.
- `strict()`: reject unknown keys rather than silently accepting them.

Validation and normalization are related but different. Validation asks whether the value is acceptable; normalization converts acceptable values to a consistent representation.

## 4. Validation middleware

The middleware calls `safeParse`. If parsing fails, it returns a 400 response with field-level issues. If it succeeds, the normalized data is placed on `req.validatedBody`.

Controllers should use validated data, not the original raw body. This makes the trust boundary explicit.

## 5. Request flow

```text
Client JSON
 -> express.json()
 -> validation middleware
      | invalid -> 400 + field errors
      | valid
      v
 controller/business logic
 -> response
```

The validation middleware runs before the route handler's business logic. This prevents invalid values from spreading deeper into the application.

## 6. Setup and tests

```bash
npm install
cp .env.example .env
npm run dev
```

Valid example:

```json
{
  "name": "Meena",
  "email": "MEENA@example.com",
  "age": 21,
  "course": "CS"
}
```

The stored email should be normalized to lowercase. Test invalid email, age below 16, decimal age, unsupported course, missing name, extra unknown property, and duplicate email.

## 7. Common mistakes

- Validating only in the frontend.
- Coercing values without deciding whether coercion is acceptable (for example, accepting `"21"` as a number).
- Validating a value but continuing to use the unvalidated original body.
- Returning internal stack traces or huge raw validation objects to clients.
- Forgetting database constraints: validation alone cannot prevent race-condition duplicates.

## 8. Improvements

1. Extract the schema into `src/schemas/student.schema.js`.
2. Create a reusable validation middleware.
3. Validate route parameters and query strings too.
4. Add database uniqueness constraints.
5. Decide how to handle unknown keys consistently.
6. Test validation as independent unit tests and through HTTP integration tests.

## 9. Transfer to the MVP

Validate product prices, stock quantities, IDs, order item arrays, and user inputs. Do not trust client role, user ID, product price, calculated totals, or stock availability. Recompute important values on the server.

## 10. Check your understanding

Explain the trust boundary, validation versus normalization, why strict schemas can be useful, why validatedBody is safer than raw req.body, and why database constraints are still needed.

# 09 — Secure Blog API
## Milestone 9: Defense in depth and production security

## 1. Problem

Combine several security controls in a small blog API:
- password hashing,
- token-based authentication,
- request validation,
- security headers,
- restrictive CORS configuration,
- authentication rate limiting,
- request size limits,
- protected write operations.

No single control makes an API secure. Security comes from multiple layers that reduce different risks.

## 2. Defense in depth

| Control | What it helps with |
|---|---|
| bcrypt | Avoids storing plaintext passwords |
| JWT verification | Rejects missing/invalid/expired tokens |
| Validation | Rejects malformed and unexpected input |
| Helmet | Sets common HTTP security headers |
| CORS | Controls browser cross-origin access |
| Rate limiting | Limits repeated requests from a client/IP |
| JSON body limit | Reduces oversized request abuse |
| Parameterized SQL | Prevents input from changing SQL structure |

CORS is not authentication and does not stop non-browser clients such as curl or Postman. A valid CORS policy does not prove a user is authorized.

## 3. Secure request flow

```text
Incoming request
 -> security headers / CORS
 -> body-size-limited JSON parser
 -> rate limiter on sensitive endpoints
 -> authentication for protected endpoints
 -> validation
 -> business logic
 -> safe response
```

Apply controls as early as practical. Authentication should run before private resource access. Validation should run before business logic.

## 4. Secrets and configuration

The JWT secret belongs in `.env` or a deployment secret manager, never in source code. Use a long random value. Do not commit `.env`; commit only `.env.example` with placeholder values.

Production should use HTTPS, restrictive CORS origins, secure logging, safe error responses, dependency updates, backups, monitoring, and a threat model based on the actual product.

## 5. Run and test

```bash
npm install
cp .env.example .env
```

Set a strong JWT_SECRET and an explicit CORS_ORIGIN, then:

```bash
npm run dev
```

Test:
1. Register a user.
2. Login and obtain a token.
3. Create a post with the Bearer token.
4. Try the same request without a token.
5. Send malformed/oversized input.
6. Send repeated login attempts and observe rate limiting.
7. Inspect response security headers.

## 6. Important limitations

This is a security concepts demonstration, not a production-ready blog. It stores users/posts in memory, uses a compact implementation, and does not include full schema validation, role/ownership rules, CSRF strategy, refresh-token rotation, account recovery, audit events, or persistent storage. The default CORS origin must be configured for the real frontend. Do not deploy the example unchanged.

## 7. Threat-model exercise

For each endpoint, ask:
- Who can call it?
- What data can they supply?
- Which values must be derived from the authenticated identity?
- What can go wrong if the request is repeated?
- What information should never be returned or logged?
- What happens when a dependency or database fails?

## 8. Exercises

1. Add Zod schemas and strict unknown-key rejection.
2. Add role and resource-ownership checks.
3. Move users and posts into SQLite.
4. Add tests for authentication failures and rate limits.
5. Replace generic console output with structured logs that redact secrets.
6. Document the allowed CORS origins for each environment.

## 9. Transfer to the MVP

Apply security to the actual trust boundaries: customer identity must come from the verified token, not the request body; only admins can manage products; customers can access only their own orders; prices and stock are computed/checked on the server; secrets remain in environment configuration.

## 10. Check your understanding

Explain defense in depth, why CORS is not authentication, why request-size limits matter, what rate limiting protects, why secrets belong outside Git, and why security controls must be tested.

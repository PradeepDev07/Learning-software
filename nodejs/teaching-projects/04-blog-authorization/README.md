# 04 — Blog Authorization
## Milestone 4: Roles, permissions, and resource ownership

## 1. Problem

A blog has administrators and authors:
- Admins can create posts and delete any post.
- Authors can create posts and delete only their own posts.
- Unauthenticated users cannot use protected operations.

This is authorization: deciding what an authenticated identity may do.

## 2. Two checks, two different questions

1. **Authentication:** Is this request associated with a valid identity? If not, return 401.
2. **Authorization:** Does that identity have permission for this action/resource? If not, return 403.

A valid token does not mean unlimited access.

## 3. Role-based access control (RBAC)

The example JWT includes a role claim. Middleware checks allowed roles:

```js
const allowRoles = (...roles) => (req, res, next) =>
  roles.includes(req.user.role)
    ? next()
    : res.status(403).json({ error: "FORBIDDEN" });
```

This is useful for broad permissions such as admin-only operations. Keep roles small and meaningful; avoid creating a role for every individual user.

## 4. Ownership checks

A role alone is not enough. An author may be allowed to delete posts in general, but only posts they own. The example compares the post's `authorId` with the verified token subject.

Never accept `authorId`, `userId`, or role from the request body as proof of identity. A malicious client can change those values.

## 5. Request flow

```text
Request
 -> authenticate middleware (verify JWT)
 -> role middleware (check broad permission, when applicable)
 -> resource lookup
 -> ownership check
 -> perform action
 -> response
```

The order matters: you need a verified identity before making authorization decisions.

## 6. Seeded accounts

The example seeds:
- admin@example.com / AdminPass123!
- author@example.com / AuthorPass123!

These are local demonstration credentials only. Never reuse them outside this exercise. Login at POST `/api/login`, then send the token as `Authorization: Bearer <token>`.

## 7. Test scenarios

1. Login as author and create a post.
2. Login as admin and create another post.
3. Try deleting a post as its author.
4. Try deleting another author's post; expect 403.
5. Try deleting any post as admin; expect success.
6. Try creating a post without a token; expect 401.
7. Try an invalid token; expect 401.

## 8. Important limitations

Users and posts are in memory. The seed initialization is for demonstration, not a persistent user store. In a production system, roles should be loaded from trusted persistent data or handled with a carefully designed token/session strategy. Consider revocation and role changes: a long-lived JWT can retain an old role claim until it expires.

Also add validation, central error handling, database constraints, tests, and audit logging for sensitive administrative actions.

## 9. Exercises

- Add a reader role that can only view public posts.
- Add PUT /api/posts/:id with ownership rules.
- Implement a reusable `requireOwnerOrAdmin` middleware.
- Write a permission matrix before coding.
- Test 401 separately from 403.

## 10. Check your understanding

Explain the difference between 401 and 403, why the user ID must come from verified identity, why RBAC alone is insufficient for post ownership, and where the ownership check belongs.

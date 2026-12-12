# Node.js Teaching Projects

These ten folders contain the worked examples for the ten backend learning milestones. They are separate from the integrated Stock & Order Management MVP.

**Every project README is a self-study chapter.** It explains the problem being solved, the architecture and request/data flow, why the folders and libraries are used, important concepts, setup, Postman/test scenarios, common mistakes, limitations, production considerations, exercises, and a knowledge checkpoint. Read the README before opening the code, then trace each request through the files.

| Folder | Teaching project | Main learning |
|---|---|---|
| 01-student-api | Student Management API | Node, Express foundation and project structure |
| 02-library-database | Library Database | SQLite, persistence, async database access |
| 03-blog-authentication | Blog Authentication | Password hashing, bcrypt, JWT |
| 04-blog-authorization | Blog Authorization | Roles, permissions, ownership |
| 05-book-management | Book Management | REST CRUD and HTTP semantics |
| 06-student-validation | Student Validation | Zod, validation and trust boundaries |
| 07-library-relationships | Library Relationships | Foreign keys, relational modeling, JOINs |
| 08-bank-transactions | Bank Transactions | ACID, transactions and rollback |
| 09-secure-blog | Secure Blog | Defense in depth and security hardening |
| 10-library-testing | Library Testing | Jest, Supertest and test isolation |

## Recommended study method

1. Read the entire project's README first. It explains **what** the example does and **why** the architecture is arranged that way.
2. Draw the request flow from client to route, controller, service/repository, database, and response.
3. Run the example and reproduce the documented Postman requests.
4. Open each source file and connect it to the explanation in the README.
5. Change one thing deliberately (for example, break validation), observe the behavior, and fix it.
6. Complete the exercises and answer the checkpoint questions without looking.
7. Only then implement the equivalent milestone independently in `../mvp-project`.

The teaching examples are deliberately smaller than the integrated MVP so each milestone isolates a set of concepts. Some examples use in-memory data or simplified architecture; their README calls out those limitations. Treat them as learning references, not production-ready systems.

## Offline preparation

GitHub stores source files and documentation, but it does not store installed npm packages.

Before travelling, while internet is available:

```bash
git clone https://github.com/PradeepDev07/Learning-software.git
cd Learning-software

for dir in nodejs/teaching-projects/*/; do
  if [ -f "$dir/package.json" ]; then
    echo "Installing $dir"
    (cd "$dir" && npm install)
  fi
done
```

Create local environment files from examples:

```bash
for dir in nodejs/teaching-projects/*/; do
  if [ -f "$dir/.env.example" ] && [ ! -f "$dir/.env" ]; then
    cp "$dir/.env.example" "$dir/.env"
  fi
done
```

Set strong local JWT secrets in the authentication/security projects. Do not commit real secrets. Keep the generated `node_modules` folders and local SQLite database files on your laptop; they are intentionally excluded from Git.

## Offline reminder

After dependencies are installed, the source, explanations, and local examples can be read and worked on without GitHub access. You will not be able to install a package that was not downloaded beforehand, access remote APIs, or push commits until you are back online.

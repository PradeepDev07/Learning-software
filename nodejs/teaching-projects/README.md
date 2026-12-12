# Node.js Teaching Projects

These ten folders contain the worked examples that accompany the ten backend learning milestones. They are separate from the integrated Stock & Order Management MVP.

| Folder | Teaching project | Main learning |
|---|---|---|
| 01-student-api | Student Management API | Node, Express foundation |
| 02-library-database | Library Database | SQLite, async database access |
| 03-blog-authentication | Blog Authentication | bcrypt, JWT |
| 04-blog-authorization | Blog Authorization | Roles, permissions, ownership |
| 05-book-management | Book Management | REST CRUD |
| 06-student-validation | Student Validation | Zod and input validation |
| 07-library-relationships | Library Relationships | Foreign keys, joins |
| 08-bank-transactions | Bank Transactions | ACID and rollback |
| 09-secure-blog | Secure Blog | Security hardening |
| 10-library-testing | Library Testing | Jest and Supertest |

Each project has its own README, package.json, environment example, and source code. Work through them in order. The examples are intentionally smaller than the MVP so that each milestone isolates a set of concepts.

## Offline preparation

GitHub does not include installed npm packages. Before travelling, clone or pull this repository and run `npm install` in each project folder you plan to study. This downloads dependencies for offline use. Keep the generated `node_modules` folders on your laptop; do not commit them.

For the SQLite examples, the database files are created locally when the apps run.

// Challenge 09: Authentication, security and production readiness
// CommonJS starter. Implement the TODOs described in README.md.

const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// TODO: Add routes and middleware required by this challenge.

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// TODO: Add a not-found handler and central error handler where appropriate.

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

module.exports = app;

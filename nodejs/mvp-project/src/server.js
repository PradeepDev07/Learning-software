const app = require('./app');
const env = require('./config/env');
const { connect } = require('./database/connection');

connect();
const server = app.listen(env.port, () => {
  console.log(`API listening on port ${env.port}`);
});

// TODO: implement graceful shutdown for SIGINT/SIGTERM and close DB/server.
function shutdown() {
  server.close(() => process.exit(0));
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

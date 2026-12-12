const fs = require('node:fs');
const path = require('node:path');
const { connect } = require('./connection');

const schema = fs.readFileSync(path.join(__dirname, '../../database/schema.sql'), 'utf8');

// TODO: execute schema safely, report success/failure, and close DB connection.
const db = connect();
db.exec(schema, (error) => {
  if (error) {
    console.error('Database initialisation failed:', error.message);
    process.exitCode = 1;
  } else {
    console.log('Database schema initialised.');
  }
  db.close();
});

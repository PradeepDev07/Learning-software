const sqlite3 = require('sqlite3').verbose();
const env = require('../config/env');

let db;

// TODO: create/open the database, enable PRAGMA foreign_keys = ON,
// and export a shared connection plus Promise-based run/get/all helpers.
// Keep SQL values parameterized; do not interpolate user input.
function connect() {
  if (db) return db;
  db = new sqlite3.Database(env.dbFile);
  return db;
}

module.exports = { connect };

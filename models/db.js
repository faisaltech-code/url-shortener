const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./urls.db", (err) => {
  if (err) {
    console.log(err.message);
  } else {
    console.log("Connected to SQLite database");
  }
});

db.run(`
  CREATE TABLE IF NOT EXISTS urls (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    shortCode TEXT UNIQUE,
    longUrl TEXT
  )
`);

module.exports = db;
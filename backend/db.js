import sqlite3 from "sqlite3";

const db = new sqlite3.Database("./journal.db", (err) => {
  if (err) {
    console.error("Database connection error:", err.message);
  } else {
    console.log("Connected to SQLite database.");
  }
});

db.serialize(() => {
  db.run(
    `
    CREATE TABLE IF NOT EXISTS journal_entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId TEXT,
      ambience TEXT,
      text TEXT,
      emotion TEXT,
      keywords TEXT,
      summary TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `,
    (err) => {
      if (err) {
        console.error("Table creation error:", err.message);
      } else {
        console.log("Journal table ready.");
      }
    }
  );
});

export default db;
const Database = require('better-sqlite3');
const path = require('path');

// Crea (o abre) el archivo app.db en la raíz del proyecto
const db = new Database(path.join(__dirname, '..', 'app.db'));

// Activa foreign keys
db.pragma('foreign_keys = ON');

// Crea las tablas si no existen
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user'
  );

  CREATE TABLE IF NOT EXISTS notas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fecha TEXT NOT NULL,
    texto TEXT NOT NULL,
    user_id INTEGER NOT NULL,
    notificado INTEGER DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );
`);

module.exports = db;
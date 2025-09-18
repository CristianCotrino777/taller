import db from './db.js';
const rows = db.prepare(
    'SELECT id, name, email, message, createdAt FROM messages ORDER BY id DESC LIMIT 50'
).all();
console.table(rows);

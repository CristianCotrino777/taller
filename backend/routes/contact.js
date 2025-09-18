import express from 'express';
import db from '../db.js';

const router = express.Router();

router.post('/', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email y message son obligatorios' });
  }
  const stmt = db.prepare(`
    INSERT INTO messages (name, email, message, createdAt)
    VALUES (?, ?, ?, datetime('now'))
  `);
  const info = stmt.run(name, email, message);
  const saved = db.prepare('SELECT * FROM messages WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(saved);
});

export default router;
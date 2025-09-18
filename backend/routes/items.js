import express from 'express';
import db from '../db.js';
import { tfidfRecommend } from '../utils/text-similarity.js';

const router = express.Router();

router.get('/', (req, res) => {
  const q = (req.query.q || '').trim();
  let rows = db.prepare('SELECT * FROM items ORDER BY id DESC').all();
  if (q) {
    const ql = q.toLowerCase();
    rows = rows.filter(r =>
      `${r.title} ${r.author} ${r.description}`.toLowerCase().includes(ql)
    );
  }
  res.json(rows);
});

router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM items WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'No encontrado' });
  res.json(row);
});

router.post('/', (req, res) => {
  const { title, author, year, imageUrl, videoUrl, description } = req.body;
  if (!title) return res.status(400).json({ error: 'title es obligatorio' });
  const stmt = db.prepare(`
    INSERT INTO items (title, author, year, imageUrl, videoUrl, description)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(title, author, year, imageUrl, videoUrl, description);
  const created = db.prepare('SELECT * FROM items WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(created);
});

router.put('/:id', (req, res) => {
  const id = req.params.id;
  const existing = db.prepare('SELECT * FROM items WHERE id = ?').get(id);
  if (!existing) return res.status(404).json({ error: 'No encontrado' });

  const { title, author, year, imageUrl, videoUrl, description } = { ...existing, ...req.body };
  const stmt = db.prepare(`
    UPDATE items SET title=?, author=?, year=?, imageUrl=?, videoUrl=?, description=? WHERE id=?
  `);
  stmt.run(title, author, year, imageUrl, videoUrl, description, id);
  const updated = db.prepare('SELECT * FROM items WHERE id = ?').get(id);
  res.json(updated);
});

router.delete('/:id', (req, res) => {
  const info = db.prepare('DELETE FROM items WHERE id = ?').run(req.params.id);
  if (!info.changes) return res.status(404).json({ error: 'No encontrado' });
  res.status(204).send();
});

router.get('/ai/recommendations', (req, res) => {
  const q = (req.query.q || '').trim();
  if (!q) return res.status(400).json({ error: 'q es obligatorio' });
  const items = db.prepare('SELECT * FROM items').all();
  const top = tfidfRecommend(q, items, 3);
  res.json(top);
});

export default router;
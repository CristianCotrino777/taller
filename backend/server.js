import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import db from './db.js';
import itemsRouter from './routes/items.js';
import contactRouter from './routes/contact.js';

const app = express();
app.use(cors());
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.get('/api/profile', (req, res) => {
  const row = db.prepare('SELECT * FROM profile WHERE id = 1').get();
  res.json(row || {});
});

app.use('/api/items', itemsRouter);
app.use('/api/contact', contactRouter);

app.use('/', express.static(path.join(__dirname, '../frontend')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
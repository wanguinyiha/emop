const cors = require('cors');
const express = require('express');
require('dotenv').config();
const cors = require('cors');
const pool = require('./db');

const app = express();
const PORT = 3000;
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

<<<<<<< HEAD
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
=======
app.use(cors({ origin: clientOrigin }));
>>>>>>> 7c3f9f23cfeb309e22ba5180b2944157bbf8f5ff
app.use(express.json());

app.get('/', (req, res) => {
  res.send('EMOP server is running');
});

app.post('/reports', async (req, res) => {
  const { area, description } = req.body || {};

  if (typeof area !== 'string' || area.trim() === '') {
    return res.status(400).json({ error: 'area is required and cannot be empty' });
  }
  if (typeof description !== 'string' || description.trim() === '') {
    return res.status(400).json({ error: 'description is required and cannot be empty' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO reports (area, description) VALUES ($1, $2) RETURNING *',
      [area.trim(), description.trim()]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save report' });
  }
});

app.get('/reports', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM reports ORDER BY created_at DESC, id DESC'
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }
<<<<<<< HEAD
=======

>>>>>>> 7c3f9f23cfeb309e22ba5180b2944157bbf8f5ff
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

app.listen(PORT, () => {
  console.log(`EMOP server is running on port ${PORT}`);
});

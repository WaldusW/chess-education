import { randomUUID } from 'node:crypto';
import { pool } from '../../db/pool.js';

export const LessonModel = {
  async create({ title_uk, title_en, content_uk, content_en, fen, pgn, expected_move }) {
    const id = randomUUID();
    await pool.query(
      `INSERT INTO lessons (id, title_uk, title_en, content_uk, content_en, fen, pgn, expected_move)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [id, title_uk, title_en, content_uk, content_en, fen || null, pgn || null, expected_move || null]
    );
    return this.findById(id);
  },

  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM lessons WHERE id = ? LIMIT 1', [id]);
    return rows[0] || null;
  },

  async findAll() {
    const [rows] = await pool.query('SELECT * FROM lessons ORDER BY created_at DESC');
    return rows;
  },
};

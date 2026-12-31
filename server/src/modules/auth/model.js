import { randomUUID } from 'node:crypto';
import { pool } from '../../db/pool.js';

export const UserModel = {
  async findByEmail(email) {
    const [rows] = await pool.query(
      'SELECT * FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    return rows[0] || null;
  },

  async findById(id) {
    const [rows] = await pool.query(
      'SELECT * FROM users WHERE id = ? LIMIT 1',
      [id]
    );
    return rows[0] || null;
  },

  async create({ email, passwordHash, role = 'student', locale = 'en' }) {
    const id = randomUUID();
    await pool.query(
      'INSERT INTO users (id, email, password_hash, role, locale) VALUES (?, ?, ?, ?, ?)',
      [id, email, passwordHash, role, locale]
    );
    return this.findById(id);
  },

  async count() {
    const [rows] = await pool.query('SELECT COUNT(*) AS cnt FROM users');
    return rows[0].cnt;
  },
};

import { pool } from '../../db/pool.js';

export const UsersModel = {
  async listByRole(role) {
    const [rows] = await pool.query(
      'SELECT id, email, role, locale FROM users WHERE role = ? ORDER BY email',
      [role]
    );
    return rows;
  },
};

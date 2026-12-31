import { randomUUID } from 'node:crypto';
import { pool } from '../../db/pool.js';

export const AssignmentModel = {
  async create({ student_id, lesson_id }) {
    const id = randomUUID();
    await pool.query(
      'INSERT INTO assignments (id, student_id, lesson_id) VALUES (?, ?, ?)',
      [id, student_id, lesson_id]
    );
    return { id, student_id, lesson_id };
  },

  async findByStudent(student_id) {
    const [rows] = await pool.query(
      'SELECT * FROM assignments WHERE student_id = ? ORDER BY assigned_at DESC',
      [student_id]
    );
    return rows;
  },

  async findByLesson(lesson_id) {
    const [rows] = await pool.query(
      'SELECT * FROM assignments WHERE lesson_id = ?',
      [lesson_id]
    );
    return rows;
  },
};

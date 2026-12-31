import { randomUUID } from 'node:crypto';

const lessons = new Map(); // id -> lesson

export const LessonModel = {
  async create({ title_uk, title_en, content_uk, content_en, fen, pgn, expected_move }) {
    const id = randomUUID();
    const lesson = {
      id, title_uk, title_en, content_uk, content_en,
      fen: fen || null, pgn: pgn || null, expected_move: expected_move || null,
      createdAt: new Date().toISOString()
    };
    lessons.set(id, lesson);
    return lesson;
  },
  async findById(id) {
    return lessons.get(id) || null;
  },
  async findAll() {
    return [...lessons.values()];
  }
};

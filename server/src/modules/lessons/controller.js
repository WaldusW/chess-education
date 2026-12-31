import { z } from 'zod';
import { LessonService } from './service.js';

const createSchema = z.object({
  title_uk: z.string().min(1),
  title_en: z.string().min(1),
  content_uk: z.string(),
  content_en: z.string(),
  fen: z.string().optional().nullable(),
  pgn: z.string().optional().nullable(),
  expected_move: z.string().optional().nullable(),
});

export const LessonController = {
  async create(req, res, next) {
    try {
      const data = createSchema.parse(req.body);
      const lesson = await LessonService.create(data);
      res.status(201).json({ lesson });
    } catch (e) { next(e); }
  },
  async list(req, res, next) {
    try {
      const lessons = await LessonService.list();
      res.json({ lessons });
    } catch (e) { next(e); }
  },
  async getById(req, res, next) {
    try {
      const lesson = await LessonService.getById(req.params.id);
      res.json({ lesson });
    } catch (e) { next(e); }
  }
};

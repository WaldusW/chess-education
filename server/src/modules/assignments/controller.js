import { z } from 'zod';
import { AssignmentService } from './service.js';

const assignSchema = z.object({
  student_id: z.string().uuid(),
  lesson_id: z.string().uuid(),
});

export const AssignmentController = {
  async assign(req, res, next) {
    try {
      const data = assignSchema.parse(req.body);
      const assignment = await AssignmentService.assign(data);
      res.status(201).json({ assignment });
    } catch (e) { next(e); }
  },
  async myLessons(req, res, next) {
    try {
      // Student sees ONLY their own assigned lessons (req.user.id from JWT)
      const lessons = await AssignmentService.listForStudent(req.user.id);
      res.json({ lessons });
    } catch (e) { next(e); }
  }
};

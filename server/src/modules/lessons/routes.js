import { Router } from 'express';
import { LessonController } from './controller.js';
import { requireAuth, requireRole } from '../../middleware/auth.js';

const router = Router();

// Admin creates and lists all lessons; student cannot list all global lessons
router.post('/', requireAuth, requireRole('admin'), LessonController.create);
router.get('/', requireAuth, requireRole('admin'), LessonController.list);
router.get('/:id', requireAuth, LessonController.getById);

export default router;

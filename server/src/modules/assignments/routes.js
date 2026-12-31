import { Router } from 'express';
import { AssignmentController } from './controller.js';
import { requireAuth, requireRole } from '../../middleware/auth.js';

const router = Router();

router.post('/', requireAuth, requireRole('admin'), AssignmentController.assign);
router.get('/my-lessons', requireAuth, AssignmentController.myLessons);

export default router;

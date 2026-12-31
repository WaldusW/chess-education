import { Router } from 'express';
import { UsersController } from './controller.js';
import { requireAuth, requireRole } from '../../middleware/auth.js';

const router = Router();

router.get('/students', requireAuth, requireRole('admin'), UsersController.listStudents);

export default router;

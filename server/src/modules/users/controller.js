import { UsersService } from './service.js';

export const UsersController = {
  async listStudents(_req, res, next) {
    try {
      const users = await UsersService.listStudents();
      res.json({ users });
    } catch (e) { next(e); }
  },
};

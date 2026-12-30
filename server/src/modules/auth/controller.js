import { z } from 'zod';
import { AuthService } from './service.js';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(72),
  locale: z.enum(['uk', 'en']).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const AuthController = {
  async register(req, res, next) {
    try {
      const data = registerSchema.parse(req.body);
      const result = await AuthService.register(data);
      res.status(201).json(result);
    } catch (e) { next(e); }
  },
  async login(req, res, next) {
    try {
      const data = loginSchema.parse(req.body);
      const result = await AuthService.login(data);
      res.json(result);
    } catch (e) { next(e); }
  },
  async me(req, res, next) {
    try {
      const user = await AuthService.me(req.user.id);
      res.json({ user });
    } catch (e) { next(e); }
  },
};

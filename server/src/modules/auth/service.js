import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel } from './model.js';
import { env } from '../../config/env.js';

const BCRYPT_COST = 12;

function signToken(user) {
  return jwt.sign(
    { sub: user.id, role: user.role },
    env.JWT_SECRET,
    { expiresIn: env.JWT_EXPIRES_IN }
  );
}

function publicUser(u) {
  return {
    id: u.id, email: u.email, role: u.role, locale: u.locale,
    xp: u.xp, level: u.level, title: u.title,
  };
}

export const AuthService = {
  async register({ email, password, locale }) {
    const existing = await UserModel.findByEmail(email);
    if (existing) {
      const err = new Error('Email already registered');
      err.status = 409; err.expose = true; throw err;
    }
    const passwordHash = await bcrypt.hash(password, BCRYPT_COST);
    // first ever user becomes admin — handy for bootstrapping
    const role = UserModel._all().length === 0 ? 'admin' : 'student';
    const user = await UserModel.create({ email, passwordHash, role, locale });
    return { token: signToken(user), user: publicUser(user) };
  },

  async login({ email, password }) {
    const user = await UserModel.findByEmail(email);
    // Always run a hash comparison to avoid timing leaks
    const ok = user
      ? await bcrypt.compare(password, user.passwordHash)
      : await bcrypt.compare(password, '$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidin');
    if (!user || !ok) {
      const err = new Error('Invalid email or password');
      err.status = 401; err.expose = true; throw err;
    }
    return { token: signToken(user), user: publicUser(user) };
  },

  async me(userId) {
    const u = await UserModel.findById(userId);
    if (!u) {
      const err = new Error('User not found');
      err.status = 404; err.expose = true; throw err;
    }
    return publicUser(u);
  },
};


// In-memory store. Replace with Postgres queries later — same function signatures.
import { randomUUID } from 'node:crypto';

const users = new Map(); // id -> user

export const UserModel = {
  async findByEmail(email) {
    for (const u of users.values()) if (u.email === email) return u;
    return null;
  },
  async findById(id) {
    return users.get(id) || null;
  },
  async create({ email, passwordHash, role = 'student', locale = 'en' }) {
    const id = randomUUID();
    const user = {
      id, email, passwordHash, role, locale,
      xp: 0, level: 1, title: 'Little Pawn',
      createdAt: new Date().toISOString(),
    };
    users.set(id, user);
    return user;
  },
  // test helper — remove before prod
  _all: () => [...users.values()],
};

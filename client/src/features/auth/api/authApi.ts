import { api } from '../../../services/api';
import type { AuthResponse, User } from '../types/auth.types';

export const authApi = {
  register: (email: string, password: string, locale: 'uk' | 'en' = 'en') =>
    api<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, locale }),
    }),
  login: (email: string, password: string) =>
    api<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  me: () => api<{ user: User }>('/auth/me'),
};

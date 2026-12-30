export type Role = 'admin' | 'student';
export type Locale = 'uk' | 'en';

export interface User {
  id: string;
  email: string;
  role: Role;
  locale: Locale;
  xp: number;
  level: number;
  title: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

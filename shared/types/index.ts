export type Role = 'admin' | 'student';
export type Locale = 'uk' | 'en';
export type StepType = 'explain' | 'play' | 'check';
export type Theme = 'royal' | 'ember' | 'glacial';

export interface User {
  id: string;
  email: string;
  role: Role;
  locale: Locale;
  xp: number;
  level: number;
  title: string;
}

export interface Step {
  id: string;
  moduleId: string;
  orderIndex: number;
  type: StepType;
  content: { uk: string; en: string };
  fen?: string;
  pgn?: string;
  expectedMove?: string;
}

export interface Assignment {
  id: string;
  studentId: string;
  moduleId: string;
  assignedAt: string;
  assignedBy: string;
}

import { api } from '../../../services/api';

export interface Lesson {
  id: string;
  title_uk: string;
  title_en: string;
  content_uk: string;
  content_en: string;
  fen: string | null;
  pgn: string | null;
  expected_move: string | null;
  created_at?: string;
}

export interface StudentUser {
  id: string;
  email: string;
  role: string;
  locale: string;
}

export const adminApi = {
  listStudents: () => api<{ users: StudentUser[] }>('/users/students'),
  listLessons: () => api<{ lessons: Lesson[] }>('/lessons'),
  createLesson: (data: {
    title_uk: string; title_en: string;
    content_uk: string; content_en: string;
    fen?: string; pgn?: string; expected_move?: string;
  }) => api<{ lesson: Lesson }>('/lessons', { method: 'POST', body: JSON.stringify(data) }),
  assignLesson: (student_id: string, lesson_id: string) =>
    api<{ assignment: { id: string } }>('/assignments', {
      method: 'POST',
      body: JSON.stringify({ student_id, lesson_id }),
    }),
};

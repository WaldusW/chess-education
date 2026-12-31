import { api } from '../../../services/api';
import type { Lesson } from '../../admin/api/adminApi';

export const lessonsApi = {
  myLessons: () => api<{ lessons: Lesson[] }>('/assignments/my-lessons'),
};

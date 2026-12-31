import { randomUUID } from 'node:crypto';

const assignments = new Map(); // id -> { id, student_id, lesson_id, assigned_at }

export const AssignmentModel = {
  async create({ student_id, lesson_id }) {
    const id = randomUUID();
    const assignment = { id, student_id, lesson_id, assigned_at: new Date().toISOString() };
    assignments.set(id, assignment);
    return assignment;
  },
  async findByStudent(student_id) {
    return [...assignments.values()].filter(a => a.student_id === student_id);
  },
  async findByLesson(lesson_id) {
    return [...assignments.values()].filter(a => a.lesson_id === lesson_id);
  }
};

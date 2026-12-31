import { AssignmentModel } from './model.js';
import { LessonModel } from '../lessons/model.js';

export const AssignmentService = {
  async assign({ student_id, lesson_id }) {
    const lesson = await LessonModel.findById(lesson_id);
    if (!lesson) {
      const err = new Error('Lesson not found'); err.status = 404; err.expose = true; throw err;
    }
    return AssignmentModel.create({ student_id, lesson_id });
  },
  async listForStudent(student_id) {
    const assigns = await AssignmentModel.findByStudent(student_id);
    const lessons = await Promise.all(assigns.map(a => LessonModel.findById(a.lesson_id)));
    return lessons.filter(Boolean); // return lesson details
  }
};

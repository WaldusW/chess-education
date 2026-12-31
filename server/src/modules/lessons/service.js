import { LessonModel } from './model.js';

export const LessonService = {
  async create(data) {
    return LessonModel.create(data);
  },
  async list() {
    return LessonModel.findAll();
  },
  async getById(id) {
    const lesson = await LessonModel.findById(id);
    if (!lesson) {
      const err = new Error('Lesson not found'); err.status = 404; err.expose = true; throw err;
    }
    return lesson;
  }
};

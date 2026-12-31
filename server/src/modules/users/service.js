import { UsersModel } from './model.js';

export const UsersService = {
  async listStudents() {
    return UsersModel.listByRole('student');
  },
};

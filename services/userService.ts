import User from '../models/User.js';
import { UserAttributes } from '../types/index.js';

export const getUserById = async (id: number): Promise<(User & UserAttributes) | null> => {
  const user = await User.findByPk(id, {
    attributes: { exclude: ['password'] },
  });
  return user as (User & UserAttributes) | null;
};

export const getAllUsers = async (): Promise<(User & UserAttributes)[]> => {
  const users = await User.findAll({
    attributes: { exclude: ['password'] },
  });
  return users as (User & UserAttributes)[];
};
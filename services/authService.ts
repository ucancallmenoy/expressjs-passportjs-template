import User from '../models/User.js';
import { hashPassword } from '../utils/password.js';
import { RegisterData } from '../types/index.js';

export const createUser = async (userData: RegisterData): Promise<User> => {
  const existingUser = await User.findOne({
    where: { email: userData.email },
  });

  if (existingUser) {
    throw new Error('Email already registered');
  }

  const existingMobile = await User.findOne({
    where: { mobileNumber: userData.mobileNumber },
  });

  if (existingMobile) {
    throw new Error('Mobile number already registered');
  }

  const hashedPassword = await hashPassword(userData.password);

  const user = await User.create({
    firstName: userData.firstName,
    lastName: userData.lastName,
    mobileNumber: userData.mobileNumber,
    email: userData.email,
    password: hashedPassword,
  });

  return user;
};
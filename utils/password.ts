import bcrypt from 'bcrypt';
import { HashFunction, CompareFunction } from '../types/index.js';

const SALT_ROUNDS = 10;

export const hashPassword: HashFunction = async (password: string): Promise<string> => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

export const comparePassword: CompareFunction = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  return await bcrypt.compare(password, hashedPassword);
};
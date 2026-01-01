import { Request, Response, NextFunction } from 'express';
import { getUserById } from '../services/userService.js';
import { ApiResponse, UserData } from '../types/index.js';

export const getMe = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user || !(req.user as any).id) {
      res.status(401).json({
        success: false,
        message: 'User not authenticated',
      } as ApiResponse);
      return;
    }

    const userId = (req.user as any).id;
    const user = await getUserById(userId);

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'User not found',
      } as ApiResponse);
      return;
    }

    const userData: UserData = {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      mobileNumber: user.mobileNumber,
      email: user.email,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    res.status(200).json({
      success: true,
      data: userData,
    } as ApiResponse<UserData>);
  } catch (error) {
    next(error);
  }
};
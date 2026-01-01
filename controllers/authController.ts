import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import passport from 'passport';
import { createUser } from '../services/authService.js';
import { ApiResponse, UserData, LoginData } from '../types/index.js';

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      } as ApiResponse);
      return;
    }

    const { firstName, lastName, mobileNumber, email, password } = req.body;

    const user = await createUser({
      firstName,
      lastName,
      mobileNumber,
      email,
      password,
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
    } as ApiResponse<UserData>);
  } catch (error: any) {
    if (error.message === 'Email already registered' || error.message === 'Mobile number already registered') {
      res.status(409).json({
        success: false,
        message: error.message,
      } as ApiResponse);
      return;
    }
    next(error);
  }
};

export const login = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array(),
    } as ApiResponse);
    return;
  }

  passport.authenticate('local', (err: any, user: any, info: any) => {
    if (err) {
      return next(err);
    }

    if (!user) {
      res.status(401).json({
        success: false,
        message: info.message || 'Invalid credentials',
      } as ApiResponse);
      return;
    }

    req.logIn(user, (err) => {
      if (err) {
        return next(err);
      }

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          mobileNumber: user.mobileNumber,
          email: user.email,
        },
      } as ApiResponse<LoginData>);
    });
  })(req, res, next);
};

export const logout = (req: Request, res: Response, next: NextFunction): void => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }

    req.session.destroy((err) => {
      if (err) {
        return next(err);
      }

      res.clearCookie('connect.sid');
      res.status(200).json({
        success: true,
        message: 'Logout successful',
      } as ApiResponse);
    });
  });
};
import { Router } from 'express';
import { register, login, logout } from '../controllers/authController.js';
import { isNotAuthenticated, isAuthenticated } from '../middlewares/auth.js';
import { registerValidation, loginValidation } from '../utils/validation.js';

const router = Router();

router.post('/register', isNotAuthenticated, registerValidation, register);
router.post('/login', isNotAuthenticated, loginValidation, login);
router.post('/logout', isAuthenticated, logout);

export default router;
import express from 'express';
import { register, login, googleAuth, verifyToken } from '../controllers/authController.js';
import { verifyToken as verifyTokenMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/google', googleAuth);
router.get('/verify', verifyTokenMiddleware, verifyToken);

export default router;

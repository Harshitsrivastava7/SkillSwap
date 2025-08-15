import { Router } from 'express';
import authRoutes from './auth.js';
import userRoutes from './users.js';
import skillRoutes from './skills.js';
import swapRoutes from './swaps.js';
import reviewRoutes from './reviews.js';
import messageRoutes from './messages.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/skills', skillRoutes);
router.use('/swaps', swapRoutes);
router.use('/reviews', reviewRoutes);
router.use('/messages', messageRoutes);

export default router;



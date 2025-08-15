import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createSwap, listMySwaps, updateSwapStatus, validateCreateSwap } from '../controllers/swapsController.js';

const router = Router();

router.get('/', requireAuth, listMySwaps);
router.post('/', requireAuth, validateCreateSwap, createSwap);
router.patch('/:id/status', requireAuth, updateSwapStatus);

export default router;




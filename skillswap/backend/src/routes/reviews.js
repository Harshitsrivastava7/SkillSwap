import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { createOrUpdateReview, listUserReviews, validateReview } from '../controllers/reviewsController.js';

const router = Router();

router.get('/:userId', listUserReviews);
router.post('/', requireAuth, validateReview, createOrUpdateReview);

export default router;




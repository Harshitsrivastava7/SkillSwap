import { body, validationResult } from 'express-validator';
import { prisma } from '../config/prisma.js';

export const validateReview = [
  body('revieweeId').isString(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('comment').optional().isString()
];

export async function createOrUpdateReview(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { revieweeId, rating, comment } = req.body;
  if (revieweeId === req.user.id) return res.status(400).json({ message: 'Cannot review yourself' });

  const review = await prisma.review.upsert({
    where: { reviewerId_revieweeId: { reviewerId: req.user.id, revieweeId } },
    update: { rating, comment },
    create: { reviewerId: req.user.id, revieweeId, rating, comment }
  });
  res.status(201).json(review);
}

export async function listUserReviews(req, res) {
  const { userId } = req.params;
  const reviews = await prisma.review.findMany({ where: { revieweeId: userId }, orderBy: { createdAt: 'desc' } });
  res.json(reviews);
}



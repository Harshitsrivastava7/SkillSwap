import { body, validationResult } from 'express-validator';
import { prisma } from '../config/prisma.js';

export const validateCreateSwap = [
  body('responderId').isString(),
  body('offeredSkillId').isString(),
  body('requestedSkillId').isString(),
  body('message').optional().isString()
];

export async function createSwap(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { responderId, offeredSkillId, requestedSkillId, message } = req.body;
  if (responderId === req.user.id) return res.status(400).json({ message: 'Cannot request yourself' });

  const swap = await prisma.swapRequest.create({
    data: {
      requesterId: req.user.id,
      responderId,
      offeredSkillId,
      requestedSkillId,
      message
    },
    include: { offeredSkill: true, requestedSkill: true }
  });

  const io = req.app.get('io');
  io.to(`user:${responderId}`).emit('swap:new', swap);

  res.status(201).json(swap);
}

export async function listMySwaps(req, res) {
  const swaps = await prisma.swapRequest.findMany({
    where: { OR: [{ requesterId: req.user.id }, { responderId: req.user.id }] },
    orderBy: { createdAt: 'desc' },
    include: { offeredSkill: true, requestedSkill: true }
  });
  res.json(swaps);
}

export async function updateSwapStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body; // ACCEPTED | DECLINED | CANCELLED

  const swap = await prisma.swapRequest.findUnique({ where: { id } });
  if (!swap) return res.status(404).json({ message: 'Not found' });

  if (status === 'CANCELLED') {
    if (swap.requesterId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  } else {
    if (swap.responderId !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  }

  const updated = await prisma.swapRequest.update({ where: { id }, data: { status } });

  const io = req.app.get('io');
  io.to(`user:${swap.requesterId}`).emit('swap:update', updated);
  io.to(`user:${swap.responderId}`).emit('swap:update', updated);

  res.json(updated);
}



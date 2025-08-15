import { body, validationResult } from 'express-validator';
import { prisma } from '../config/prisma.js';

export const validateSendMessage = [
  body('recipientId').isString(),
  body('content').isString().isLength({ min: 1 })
];

async function getOrCreateConversation(userAId, userBId) {
  const existing = await prisma.conversation.findFirst({
    where: {
      AND: [
        { participants: { some: { userId: userAId } } },
        { participants: { some: { userId: userBId } } }
      ]
    },
    include: { participants: true }
  });
  if (existing) return existing;
  return prisma.conversation.create({
    data: {
      participants: {
        create: [{ userId: userAId }, { userId: userBId }]
      }
    }
  });
}

export async function sendMessage(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { recipientId, content } = req.body;
  if (recipientId === req.user.id) return res.status(400).json({ message: 'Cannot message yourself' });

  const conversation = await getOrCreateConversation(req.user.id, recipientId);

  const message = await prisma.message.create({
    data: {
      conversationId: conversation.id,
      senderId: req.user.id,
      content
    }
  });

  const io = req.app.get('io');
  io.to(`user:${recipientId}`).emit('message:new', { conversationId: conversation.id, message });
  res.status(201).json({ conversationId: conversation.id, message });
}

export async function listConversation(req, res) {
  const { otherUserId } = req.params;
  const conversation = await getOrCreateConversation(req.user.id, otherUserId);
  const messages = await prisma.message.findMany({
    where: { conversationId: conversation.id },
    orderBy: { createdAt: 'asc' }
  });
  res.json({ conversationId: conversation.id, messages });
}



import { Router } from 'express';
import { requireAuth } from '../middleware/auth.js';
import { listConversation, sendMessage, validateSendMessage } from '../controllers/messagesController.js';

const router = Router();

router.get('/:otherUserId', requireAuth, listConversation);
router.post('/', requireAuth, validateSendMessage, sendMessage);

export default router;




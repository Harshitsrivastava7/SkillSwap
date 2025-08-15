import { Router } from 'express';
import { googleOAuth, login, register, validateGoogle, validateLogin, validateRegister } from '../controllers/authController.js';

const router = Router();

router.post('/register', validateRegister, register);
router.post('/login', validateLogin, login);
router.post('/google', validateGoogle, googleOAuth);

export default router;



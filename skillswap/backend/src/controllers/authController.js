import bcrypt from 'bcryptjs';
import { body, validationResult } from 'express-validator';
import { OAuth2Client } from 'google-auth-library';
import { prisma } from '../config/prisma.js';
import { createJwt } from '../utils/jwt.js';

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const validateRegister = [
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('name').isLength({ min: 1 })
];

export async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password, name } = req.body;
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(409).json({ message: 'Email already in use' });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { email, password: passwordHash, name } });
  const token = createJwt(user.id);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
}

export const validateLogin = [
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];

export async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.password) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const token = createJwt(user.id);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
}

export const validateGoogle = [
  body('idToken').isString()
];

export async function googleOAuth(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { idToken } = req.body;
  const ticket = await googleClient.verifyIdToken({ idToken, audience: process.env.GOOGLE_CLIENT_ID });
  const payload = ticket.getPayload();
  const email = payload.email;
  const name = payload.name || email.split('@')[0];
  const googleId = payload.sub;

  let user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    user = await prisma.user.create({ data: { email, name, googleId } });
  }
  const token = createJwt(user.id);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
}



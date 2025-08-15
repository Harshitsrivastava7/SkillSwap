import dotenv from 'dotenv';
import express from 'express';
import http from 'http';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { Server as SocketIOServer } from 'socket.io';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Load .env from backend folder regardless of where Node is started
dotenv.config({ path: path.join(__dirname, '..', '.env') });
// Fallbacks for local development when .env is missing
if (!process.env.DATABASE_URL) process.env.DATABASE_URL = 'file:./dev.db';
if (!process.env.JWT_SECRET) process.env.JWT_SECRET = 'dev_secret_123';

const app = express();

const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || '*';

app.use(cors({ origin: CLIENT_ORIGIN === '*' ? true : CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(path.join(__dirname, '..', '..', process.env.UPLOAD_DIR || 'uploads')));
const publicDir = path.join(__dirname, 'public');
app.use(express.static(publicDir));
app.get('/', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Defer loading routes until after env is configured (so Prisma sees env vars)
const { default: routes } = await import('./routes/index.js');
app.use('/api', routes);

app.use(notFoundHandler);
app.use(errorHandler);

const server = http.createServer(app);

const io = new SocketIOServer(server, {
  cors: {
    origin: CLIENT_ORIGIN === '*' ? true : CLIENT_ORIGIN,
    methods: ['GET', 'POST', 'PATCH']
  }
});

app.set('io', io);

io.on('connection', (socket) => {
  // client should emit 'join' with the authenticated userId after login
  socket.on('join', (userId) => {
    if (userId) socket.join(`user:${userId}`);
  });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on port ${PORT}`);
});



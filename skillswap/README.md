## SkillSwap – A Peer-to-Peer Skill Exchange Platform

This repository contains a full-stack web application where users can exchange skills without money by offering and requesting help in areas like music, programming, cooking, etc.

### Stack
- Frontend: React (Vite) + Tailwind CSS + React Router + Context API
- Backend: Node.js + Express + Prisma (PostgreSQL) + Socket.IO
- Auth: JWT (email/password) + Google OAuth (ID token)
- Storage: Local uploads (Multer) or AWS S3 (optional)

### Monorepo Structure
- `backend/` – Express API, Prisma, WebSockets
- `frontend/` – React app (Vite) with Tailwind CSS

### Quickstart
1) Backend
- Copy `backend/.env.example` to `backend/.env` and fill values
- Install deps and generate Prisma client:
  - `cd backend`
  - `npm install`
  - `npx prisma migrate dev --name init`
  - `npm run dev`

2) Frontend
- Copy `frontend/.env.example` to `frontend/.env` and fill values
- Install deps and start dev server:
  - `cd frontend`
  - `npm install`
  - `npm run dev`

### Deployment
- Frontend: Vercel (VITE_ envs)
- Backend: Render / Fly.io (ensure PORT binding and `DATABASE_URL`)
- Database: Supabase / Railway (PostgreSQL)

See per-folder READMEs for detailed setup and environment variables.



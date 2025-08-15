import { Router } from 'express';
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { requireAuth } from '../middleware/auth.js';
import { getMe, getUserById, searchUsersBySkill, searchMutualMatches, updateProfile, validateUpdateProfile } from '../controllers/usersController.js';

const router = Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, '..', '..', process.env.UPLOAD_DIR || 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

router.get('/me', requireAuth, getMe);
router.get('/search', searchUsersBySkill);
router.get('/matches', searchMutualMatches);
router.get('/:id', getUserById);
router.patch('/me', requireAuth, upload.single('avatar'), validateUpdateProfile, updateProfile);

export default router;



import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { authRequired } from '../middleware/auth.js';

const router = Router();

router.post('/image', authRequired, upload.single('image'), async (req, res) => {
  res.json({ path: `/uploads/${req.file.filename}` });
});

router.post('/audio', authRequired, upload.single('audio'), async (req, res) => {
  res.json({ path: `/uploads/${req.file.filename}` });
});

export default router;

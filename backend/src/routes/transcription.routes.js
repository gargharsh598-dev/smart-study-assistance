import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { authRequired } from '../middleware/auth.js';
import { transcribeAudio } from '../services/transcription.service.js';

const router = Router();

router.post('/audio', authRequired, upload.single('audio'), async (req, res, next) => {
  try {
    const text = await transcribeAudio(req.file.path);
    res.json({ text });
  } catch (e) { next(e); }
});

export default router;

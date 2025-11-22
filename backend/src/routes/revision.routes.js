import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import Note from '../models/Note.js';

const router = Router();

router.get('/due', authRequired, async (req, res, next) => {
  try {
    const notes = await Note.find({ user: req.user.id, 'flashcards.nextReview': { $lte: new Date() } });
    res.json(notes);
  } catch (e) { next(e); }
});

router.post('/run', authRequired, async (req, res, next) => {
  try {
    // placeholder for scheduled notifications
    res.json({ ok: true });
  } catch (e) { next(e); }
});

export default router;

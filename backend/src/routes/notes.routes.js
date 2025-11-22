import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import Note from '../models/Note.js';
import { summarizeNotes } from '../services/summary.service.js';

const router = Router();

router.post('/', authRequired, async (req, res, next) => {
  try {
    const { title, content, tags } = req.body;
    const note = await Note.create({ user: req.user.id, title, content, tags });
    res.json(note);
  } catch (e) { next(e); }
});

router.get('/', authRequired, async (req, res, next) => {
  try {
    const notes = await Note.find({ user: req.user.id }).sort({ updatedAt: -1 });
    res.json(notes);
  } catch (e) { next(e); }
});

router.post('/:id/summarize', authRequired, async (req, res, next) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user.id });
    if (!note) return res.status(404).json({ message: 'Note not found' });
    const result = await summarizeNotes(note.content);
    note.summary = (result.summary || []).join('\n');
    note.flashcards = result.flashcards || [];
    await note.save();
    res.json(note);
  } catch (e) { next(e); }
});

router.post('/:id/flashcards/review', authRequired, async (req, res, next) => {
  try {
    const { index, rating } = req.body; // rating: 1-5
    const note = await Note.findOne({ _id: req.params.id, user: req.user.id });
    const card = note.flashcards[index];
    // SM-2 simplified
    const ease = Math.max(1.3, (card.ease || 2.5) + (0.1 - (5 - rating) * (0.08 + (5 - rating) * 0.02)));
    const interval = card.interval ? Math.round(card.interval * ease) : 1;
    const next = new Date();
    next.setDate(next.getDate() + interval);
    card.ease = ease;
    card.interval = interval;
    card.nextReview = next;
    await note.save();
    res.json({ card, note });
  } catch (e) { next(e); }
});

export default router;

import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { solveDoubt, chatBuddy } from '../services/ai.service.js';

const router = Router();

router.post('/solve', authRequired, async (req, res, next) => {
  try {
    const { prompt } = req.body;
    const result = await solveDoubt(prompt);
    res.json(result);
  } catch (e) { next(e); }
});

router.post('/chat', authRequired, async (req, res, next) => {
  try {
    const { message, context } = req.body;
    const reply = await chatBuddy(message, context || []);
    res.json({ reply });
  } catch (e) { next(e); }
});

export default router;

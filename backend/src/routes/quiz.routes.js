import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import Quiz from '../models/Quiz.js';
import { quizFromPdf, quizFromText } from '../services/quiz.service.js';
import fs from 'fs';

const router = Router();

router.post('/from-text', authRequired, async (req, res, next) => {
  try {
    const { text, topic } = req.body;
    const q = await quizFromText(text, topic);
    const quiz = await Quiz.create({ user: req.user.id, sourceType: 'text', topic, questions: q.questions || [] });
    res.json(quiz);
  } catch (e) { next(e); }
});

router.post('/from-pdf', authRequired, upload.single('file'), async (req, res, next) => {
  try {
    const { topic } = req.body;
    const buffer = fs.readFileSync(req.file.path);
    const q = await quizFromPdf(buffer, topic);
    const quiz = await Quiz.create({ user: req.user.id, sourceType: 'pdf', topic, questions: q.questions || [] });
    res.json(quiz);
  } catch (e) { next(e); }
});

router.post('/:id/attempt', authRequired, async (req, res, next) => {
  try {
    const { answers } = req.body;
    const quiz = await Quiz.findOne({ _id: req.params.id, user: req.user.id });
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    // simple scoring
    let score = 0;
    quiz.questions.forEach((q, i) => {
      if (q.type === 'mcq') {
        if (answers[i] === q.answer) score++;
      } else if (q.type === 'tf') {
        if (Boolean(answers[i]) === Boolean(q.answer)) score++;
      } else if (q.type === 'short') {
        if (String(answers[i] || '').trim().toLowerCase() === String(q.answer || '').trim().toLowerCase()) score++;
      }
    });
    quiz.attempts.push({ user: req.user.id, score, answers });
    await quiz.save();
    res.json({ score, total: quiz.questions.length, quiz });
  } catch (e) { next(e); }
});

router.get('/mine', authRequired, async (req, res, next) => {
  try {
    const quizzes = await Quiz.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(quizzes);
  } catch (e) { next(e); }
});

export default router;

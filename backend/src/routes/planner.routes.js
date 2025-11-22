import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import Plan from '../models/Plan.js';
import { generateTimetable, autoAdjustTimetable } from '../services/planner.service.js';

const router = Router();

router.post('/create', authRequired, async (req, res, next) => {
  try {
    const { examDate, dailyHours, subjects } = req.body;
    const timetable = generateTimetable(subjects, examDate, dailyHours);
    const plan = await Plan.create({ user: req.user.id, examDate, dailyHours, subjects, timetable });
    res.json(plan);
  } catch (e) { next(e); }
});

router.get('/me', authRequired, async (req, res, next) => {
  try {
    const plan = await Plan.findOne({ user: req.user.id });
    res.json(plan);
  } catch (e) { next(e); }
});

router.post('/complete', authRequired, async (req, res, next) => {
  try {
    const { date, subject, topic } = req.body;
    const plan = await Plan.findOne({ user: req.user.id });
    plan.timetable = plan.timetable.map((s) => ({ ...s.toObject?.() || s, completed: s.date?.toISOString?.() === new Date(date).toISOString() && s.subject === subject && s.topic === topic ? true : s.completed }));
    await plan.save();
    const adjusted = await autoAdjustTimetable(plan);
    res.json({ timetable: adjusted });
  } catch (e) { next(e); }
});

export default router;

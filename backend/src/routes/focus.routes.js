import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import User from '../models/User.js';

const router = Router();

router.post('/session', authRequired, async (req, res, next) => {
  try {
    const { minutes } = req.body; // pomodoro length
    const user = await User.findById(req.user.id);
    // Update streak and XP
    const today = new Date();
    const last = user.lastStudyDate ? new Date(user.lastStudyDate) : null;
    const isConsecutive = last && (new Date(today).setHours(0,0,0,0) - new Date(last).setHours(0,0,0,0)) === 24*60*60*1000;
    const isSameDay = last && new Date(today).toDateString() === new Date(last).toDateString();
    if (!isSameDay) user.streak = isConsecutive ? user.streak + 1 : 1;
    user.xp += Math.round((minutes || 25) * 2);
    user.lastStudyDate = today;
    await user.save();
    res.json({ streak: user.streak, xp: user.xp });
  } catch (e) { next(e); }
});

export default router;

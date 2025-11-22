import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import Bookmark from '../models/Bookmark.js';
import { extractTimestamps } from '../services/youtube.service.js';

const router = Router();

router.post('/', authRequired, async (req, res, next) => {
  try {
    const { videoUrl } = req.body;
    const data = await extractTimestamps(videoUrl);
    const bm = await Bookmark.create({ user: req.user.id, videoUrl, title: data.title || '', timestamps: data.timestamps || [] });
    res.json(bm);
  } catch (e) { next(e); }
});

router.get('/', authRequired, async (req, res, next) => {
  try {
    const list = await Bookmark.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(list);
  } catch (e) { next(e); }
});

export default router;

import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import fs from 'fs';
import pdfParse from 'pdf-parse';
import { analyzePastPapers } from '../services/analysis.service.js';

const router = Router();

router.post('/analyze', authRequired, upload.single('file'), async (req, res, next) => {
  try {
    let text = '';
    if (req.file) {
      const buffer = fs.readFileSync(req.file.path);
      const parsed = await pdfParse(buffer);
      text = parsed.text;
    } else {
      text = req.body.text || '';
    }
    const result = await analyzePastPapers(text);
    res.json(result);
  } catch (e) { next(e); }
});

export default router;

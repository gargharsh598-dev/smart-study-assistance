import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/auth.routes.js';
import aiRoutes from './routes/ai.routes.js';
import plannerRoutes from './routes/planner.routes.js';
import quizRoutes from './routes/quiz.routes.js';
import notesRoutes from './routes/notes.routes.js';
import focusRoutes from './routes/focus.routes.js';
import revisionRoutes from './routes/revision.routes.js';
import examRoutes from './routes/exam.routes.js';
import bookmarksRoutes from './routes/bookmarks.routes.js';
import uploadsRoutes from './routes/uploads.routes.js';

import { errorHandler, notFound } from './middleware/error.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(compression());

const limiter = rateLimit({ windowMs: 60 * 1000, max: 200 });
app.use(limiter);

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/planner', plannerRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/notes', notesRoutes);
app.use('/api/focus', focusRoutes);
app.use('/api/revision', revisionRoutes);
app.use('/api/exam', examRoutes);
app.use('/api/bookmarks', bookmarksRoutes);
app.use('/api/uploads', uploadsRoutes);

app.use('/uploads', express.static(path.join(__dirname, 'storage/uploads')));

app.use(notFound);
app.use(errorHandler);

export default app;

Smart Study Assistance App

Stack: React (Vite) + Node.js/Express + MongoDB + JWT + Google OAuth (scaffold) + TailwindCSS

Features implemented (MVP with AI integration points):
- Auth: Email/password + Google OAuth (placeholder). JWT-based sessions.
- AI Doubt Solver: Upload image or text; backend forwards to AI service (OpenAI-compatible) for step-by-step solutions.
- Personalized Study Planner: Create syllabus, subjects, exam dates, available hours. Dynamic timetable that adjusts on missed sessions.
- AI Quiz Generator: Upload PDF/text; generate MCQ/short/TF; track performance and weak topics.
- Notes Summarizer & Flashcards: Summarize notes and auto-create flashcards.
- Lecture Transcription: Upload audio; transcribe and structure notes.
- Revision Tracker: Spaced repetition scheduling; notifications (job scaffold).
- Focus Mode: Pomodoro timer with streaks and XP; distraction blocker placeholder.
- AI Study Buddy Chat: Chat interface backed by AI service.
- Exam Pattern Analyzer: Upload past papers; extract repeated questions and important chapters.
- Smart Bookmarks for YouTube: Extract timestamps, key points, and auto-quizzes from transcripts.

Monorepo structure
- backend: Express server, API routes, Mongo models, services, jobs
- frontend: React app with pages, components, state store

Environment setup
1) Prerequisites
- Node.js >= 18
- MongoDB running locally or a MongoDB Atlas connection string

2) Configure environment
Copy .env.example to .env in backend and frontend where applicable and fill values.

3) Install dependencies
- Backend
  cd backend
  npm install
- Frontend
  cd ../frontend
  npm install

4) Run dev
- Backend
  cd backend
  npm run dev
- Frontend
  cd ../frontend
  npm run dev

5) Open the app
- Frontend runs at http://localhost:5173
- Backend runs at http://localhost:4000

Authentication
- Email/password: /api/auth/register, /api/auth/login
- Google OAuth: placeholders with routes; set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env to enable.

AI integration
- Set OPENAI_API_KEY in backend .env. Services call ai.service with model and prompts. You can swap providers by editing src/services/ai.service.js.

Spaced repetition and notifications
- Job scaffold in src/jobs/spacedRepetition.js. Configure a scheduler (set CRON in .env). In this MVP, the job can be triggered manually via route /api/revision/run.

Uploads
- Files stored to backend/src/storage/uploads by Multer. For production, use S3/GCS.

Security & rate limiting
- Basic CORS and rate limiting enabled.

Docker (optional)
- docker-compose.yml included for combined Mongo + backend + frontend. Update environment values then: docker compose up --build

Testing
- Minimal sample tests scaffold (optional placeholder). Add your tests under backend/src/__tests__.


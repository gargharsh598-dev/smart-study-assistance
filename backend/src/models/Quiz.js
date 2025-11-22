import mongoose from 'mongoose';

const QuestionSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['mcq', 'short', 'tf'] },
    prompt: String,
    options: [String],
    answer: mongoose.Schema.Types.Mixed,
    explanation: String,
    topic: String,
    difficulty: { type: Number, default: 1 },
  },
  { _id: false }
);

const AttemptSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    score: Number,
    answers: [mongoose.Schema.Types.Mixed],
    at: { type: Date, default: Date.now },
  },
  { _id: false }
);

const QuizSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    sourceType: { type: String, enum: ['text', 'pdf', 'youtube', 'notes'] },
    sourceRef: String,
    topic: String,
    questions: [QuestionSchema],
    attempts: [AttemptSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Quiz', QuizSchema);

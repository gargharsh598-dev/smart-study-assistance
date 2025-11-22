import mongoose from 'mongoose';

const FlashcardSchema = new mongoose.Schema(
  {
    front: String,
    back: String,
    ease: { type: Number, default: 2.5 },
    interval: { type: Number, default: 1 },
    nextReview: Date,
  },
  { _id: false }
);

const NoteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: String,
    content: String,
    summary: String,
    flashcards: [FlashcardSchema],
    tags: [String],
  },
  { timestamps: true }
);

export default mongoose.model('Note', NoteSchema);

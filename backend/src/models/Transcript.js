import mongoose from 'mongoose';

const TranscriptSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    audioPath: String,
    text: String,
    structuredNotes: String,
    metadata: Object,
  },
  { timestamps: true }
);

export default mongoose.model('Transcript', TranscriptSchema);

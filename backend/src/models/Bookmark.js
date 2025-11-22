import mongoose from 'mongoose';

const BookmarkSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    videoUrl: String,
    title: String,
    timestamps: [
      {
        time: Number,
        label: String,
        keyPoints: [String],
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model('Bookmark', BookmarkSchema);

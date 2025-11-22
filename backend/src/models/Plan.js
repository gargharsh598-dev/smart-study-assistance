import mongoose from 'mongoose';

const SessionSchema = new mongoose.Schema(
  {
    subject: String,
    topic: String,
    date: Date,
    durationMins: Number,
    completed: { type: Boolean, default: false },
    notes: String,
  },
  { _id: false }
);

const PlanSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    examDate: Date,
    dailyHours: Number,
    subjects: [
      {
        name: String,
        chapters: [
          {
            title: String,
            weightage: { type: Number, default: 1 },
            difficulty: { type: Number, default: 1 },
            status: { type: String, enum: ['pending', 'learning', 'revised', 'mastered'], default: 'pending' },
          },
        ],
      },
    ],
    timetable: [SessionSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Plan', PlanSchema);

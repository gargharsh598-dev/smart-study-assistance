import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true, required: true },
    password: { type: String },
    provider: { type: String, default: 'local' },
    googleId: String,
    avatarUrl: String,
    settings: {
      dailyHours: { type: Number, default: 2 },
      timezone: { type: String, default: 'UTC' },
      goals: [{ type: String }],
    },
    xp: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    lastStudyDate: Date,
  },
  { timestamps: true }
);

UserSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.comparePassword = async function (candidate) {
  if (!this.password) return false;
  return bcrypt.compare(candidate, this.password);
};

export default mongoose.model('User', UserSchema);

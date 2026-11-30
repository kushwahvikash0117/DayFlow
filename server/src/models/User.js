import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  workdayStart: { type: String, default: '09:00' },
  workdayEnd: { type: String, default: '18:00' },
  dailyAvailableMinutes: { type: Number, default: 360 }
}, { timestamps: true });
export default mongoose.model('User', userSchema);

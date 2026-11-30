import mongoose from 'mongoose';
const recurrenceSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true }, description: { type: String, default: '' },
  weekdays: [{ type: Number, min: 0, max: 6 }], startDate: { type: Date, required: true },
  endDate: { type: Date, required: true }, deadlineTime: { type: String, default: '23:59' },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  estimatedMinutes: { type: Number, default: 45 }, active: { type: Boolean, default: true }
}, { timestamps: true });
export default mongoose.model('Recurrence', recurrenceSchema);

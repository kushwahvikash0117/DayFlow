import mongoose from 'mongoose';
const commentSchema = new mongoose.Schema({
  body: { type: String, required: true, trim: true },
  pinned: { type: Boolean, default: false }
}, { timestamps: true });
const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 140 },
  description: { type: String, default: '' },
  scheduledDate: { type: Date, required: true },
  deadline: { type: Date, required: true },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  pinned: { type: Boolean, default: false },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  estimatedMinutes: { type: Number, default: 45, min: 5, max: 720 },
  suggestedStart: { type: Date, default: null },
  completedAt: { type: Date, default: null },
  recurrenceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Recurrence', default: null },
  comments: [commentSchema],
  rolloverCount: { type: Number, default: 0 }
}, { timestamps: true });
taskSchema.index({ user: 1, scheduledDate: 1, status: 1 });
export default mongoose.model('Task', taskSchema);

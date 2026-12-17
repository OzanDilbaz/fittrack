import mongoose from 'mongoose';

const weightEntrySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    weight: { type: Number, required: true, min: 20, max: 400 },
    date: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model('WeightEntry', weightEntrySchema);
import mongoose from 'mongoose';

const setSchema = new mongoose.Schema(
  {
    reps: { type: Number, required: true, min: 1 },
    weight: { type: Number, required: true, min: 0 }
  },
  { _id: false }
);

const exerciseEntrySchema = new mongoose.Schema(
  {
    exerciseId: { type: Number, required: true },
    exerciseName: { type: String, required: true, trim: true },
    sets: { type: [setSchema], default: [] }
  },
  { _id: false }
);

const workoutSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    date: { type: Date, default: Date.now },
    note: { type: String, default: '', maxlength: 500 },
    exercises: { type: [exerciseEntrySchema], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model('Workout', workoutSchema);
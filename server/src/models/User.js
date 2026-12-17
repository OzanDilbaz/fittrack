import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    heightCm: { type: Number, default: 175, min: 100, max: 250 },
    goalWeight: { type: Number, default: 75, min: 30, max: 300 },
    unit: { type: String, enum: ['kg', 'lb'], default: 'kg' }
  },
  { timestamps: true }
);

userSchema.methods.toSafeJSON = function () {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    heightCm: this.heightCm,
    goalWeight: this.goalWeight,
    unit: this.unit,
    createdAt: this.createdAt
  };
};

export default mongoose.model('User', userSchema);
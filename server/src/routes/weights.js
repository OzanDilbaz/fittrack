import express from 'express';
import mongoose from 'mongoose';
import WeightEntry from '../models/WeightEntry.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const entries = await WeightEntry.find({ userId: req.userId }).sort({ date: -1, createdAt: -1 });
    res.json({ entries });
  } catch (err) {
    next(err);
  }
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const { weight, date } = req.body;
    const numericWeight = Number(weight);
    if (Number.isNaN(numericWeight) || numericWeight < 20 || numericWeight > 400) {
      return res.status(400).json({ message: 'Weight must be between 20 and 400 kg' });
    }

    const entry = await WeightEntry.create({
      userId: req.userId,
      weight: Math.round(numericWeight * 10) / 10,
      date: date ? new Date(date) : new Date()
    });

    res.status(201).json({ entry });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid weight entry id' });
    }
    const deleted = await WeightEntry.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!deleted) {
      return res.status(404).json({ message: 'Weight entry not found' });
    }
    res.json({ message: 'Weight entry deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
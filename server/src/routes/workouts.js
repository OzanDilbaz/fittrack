import express from 'express';
import mongoose from 'mongoose';
import Workout from '../models/Workout.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

function sanitizeExercises(exercises = []) {
  return exercises
    .filter((ex) => ex && ex.exerciseName && Array.isArray(ex.sets))
    .map((ex) => ({
      exerciseId: Number(ex.exerciseId) || 0,
      exerciseName: String(ex.exerciseName).trim(),
      sets: ex.sets
        .map((s) => ({ reps: Number(s.reps), weight: Number(s.weight) }))
        .filter((s) => s.reps > 0 && s.weight >= 0)
    }))
    .filter((ex) => ex.sets.length > 0);
}

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const workouts = await Workout.find({ userId: req.userId }).sort({ date: -1, createdAt: -1 });
    res.json({ workouts });
  } catch (err) {
    next(err);
  }
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const { name, date, note, exercises } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Workout name is required' });
    }

    const cleaned = sanitizeExercises(exercises);
    if (cleaned.length === 0) {
      return res.status(400).json({ message: 'Add at least one exercise with a valid set' });
    }

    const workout = await Workout.create({
      userId: req.userId,
      name: name.trim(),
      date: date ? new Date(date) : new Date(),
      note: note ? String(note).trim() : '',
      exercises: cleaned
    });

    res.status(201).json({ workout });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid workout id' });
    }
    const workout = await Workout.findOne({ _id: req.params.id, userId: req.userId });
    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }
    res.json({ workout });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid workout id' });
    }
    const { name, date, note, exercises } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Workout name is required' });
    }

    const cleaned = sanitizeExercises(exercises);
    if (cleaned.length === 0) {
      return res.status(400).json({ message: 'Add at least one exercise with a valid set' });
    }

    const workout = await Workout.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      {
        name: name.trim(),
        date: date ? new Date(date) : new Date(),
        note: note ? String(note).trim() : '',
        exercises: cleaned
      },
      { new: true }
    );

    if (!workout) {
      return res.status(404).json({ message: 'Workout not found' });
    }
    res.json({ workout });
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid workout id' });
    }
    const deleted = await Workout.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!deleted) {
      return res.status(404).json({ message: 'Workout not found' });
    }
    res.json({ message: 'Workout deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
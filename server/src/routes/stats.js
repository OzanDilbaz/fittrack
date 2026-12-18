import express from 'express';
import Workout from '../models/Workout.js';
import WeightEntry from '../models/WeightEntry.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.get('/dashboard', requireAuth, async (req, res, next) => {
  try {
    const now = new Date();
    const sevenDaysAgo = new Date(now);
    sevenDaysAgo.setDate(now.getDate() - 7);

    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(now.getDate() - 30);

    const [workouts, weights] = await Promise.all([
      Workout.find({ userId: req.userId }).sort({ date: -1 }),
      WeightEntry.find({ userId: req.userId }).sort({ date: 1 })
    ]);

    let workoutsThisWeek = 0;
    let totalVolume = 0;
    let weeklyVolume = 0;
    const prMap = new Map();

    for (const w of workouts) {
      const wDate = new Date(w.date);
      const isThisWeek = wDate >= sevenDaysAgo;
      if (isThisWeek) workoutsThisWeek += 1;

      for (const ex of w.exercises) {
        for (const s of ex.sets) {
          const vol = s.reps * s.weight;
          totalVolume += vol;
          if (isThisWeek) weeklyVolume += vol;

          const key = ex.exerciseName;
          const prev = prMap.get(key);
          if (
            !prev ||
            s.weight > prev.weight ||
            (s.weight === prev.weight && s.reps > prev.reps)
          ) {
            prMap.set(key, {
              exerciseId: ex.exerciseId,
              exerciseName: ex.exerciseName,
              weight: s.weight,
              reps: s.reps,
              date: w.date
            });
          }
        }
      }
    }

    const latestPRs = Array.from(prMap.values())
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    const currentWeight = weights.length > 0 ? weights[weights.length - 1].weight : null;
    const weightLast30Days = weights
      .filter((entry) => new Date(entry.date) >= thirtyDaysAgo)
      .map((entry) => ({ date: entry.date, weight: entry.weight }));

    res.json({
      workoutsThisWeek,
      totalWorkouts: workouts.length,
      totalVolume,
      weeklyVolume,
      currentWeight,
      weightLast30Days,
      latestPRs
    });
  } catch (err) {
    next(err);
  }
});

router.get('/exercise/:exerciseId', requireAuth, async (req, res, next) => {
  try {
    const targetId = Number(req.params.exerciseId);
    const workouts = await Workout.find({ userId: req.userId }).sort({ date: 1 });

    const byDate = new Map();
    for (const w of workouts) {
      const dateKey = new Date(w.date).toISOString().slice(0, 10);
      for (const ex of w.exercises) {
        if (ex.exerciseId !== targetId) continue;
        for (const s of ex.sets) {
          const prev = byDate.get(dateKey);
          if (!prev || s.weight > prev.maxWeight) {
            byDate.set(dateKey, { date: dateKey, maxWeight: s.weight, reps: s.reps });
          }
        }
      }
    }

    const points = Array.from(byDate.values()).sort((a, b) => a.date.localeCompare(b.date));
    res.json({ exerciseId: targetId, points });
  } catch (err) {
    next(err);
  }
});

export default router;
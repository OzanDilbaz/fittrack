import express from 'express';
import { requireAuth } from '../middleware/auth.js';
import { getExercises, getExerciseById } from '../services/wgerService.js';

const router = express.Router();

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const { muscle = '', q = '' } = req.query;
    let list = await getExercises();

    if (muscle && muscle.toLowerCase() !== 'all') {
      list = list.filter((e) => e.muscle.toLowerCase() === muscle.toLowerCase());
    }
    if (q.trim()) {
      const term = q.trim().toLowerCase();
      list = list.filter(
        (e) =>
          e.name.toLowerCase().includes(term) ||
          e.muscle.toLowerCase().includes(term)
      );
    }

    res.json({ exercises: list });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    const exercise = await getExerciseById(req.params.id);
    if (!exercise) {
      return res.status(404).json({ message: 'Exercise not found' });
    }
    res.json({ exercise });
  } catch (err) {
    next(err);
  }
});

export default router;
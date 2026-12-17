import express from 'express';
import User from '../models/User.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.put('/me', requireAuth, async (req, res, next) => {
  try {
    const { name, heightCm, goalWeight, unit } = req.body;
    const updates = {};

    if (name !== undefined) {
      if (String(name).trim().length < 2) {
        return res.status(400).json({ message: 'Name must be at least 2 characters' });
      }
      updates.name = String(name).trim();
    }
    if (heightCm !== undefined) {
      const h = Number(heightCm);
      if (Number.isNaN(h) || h < 100 || h > 250) {
        return res.status(400).json({ message: 'Height must be between 100 and 250 cm' });
      }
      updates.heightCm = h;
    }
    if (goalWeight !== undefined) {
      const gw = Number(goalWeight);
      if (Number.isNaN(gw) || gw < 30 || gw > 300) {
        return res.status(400).json({ message: 'Goal weight must be between 30 and 300 kg' });
      }
      updates.goalWeight = gw;
    }
    if (unit !== undefined) {
      if (!['kg', 'lb'].includes(unit)) {
        return res.status(400).json({ message: 'Unit must be kg or lb' });
      }
      updates.unit = unit;
    }

    const user = await User.findByIdAndUpdate(req.userId, updates, { new: true });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json({ user: user.toSafeJSON() });
  } catch (err) {
    next(err);
  }
});

export default router;
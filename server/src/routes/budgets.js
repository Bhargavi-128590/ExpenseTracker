import { Router } from 'express';
import { z } from 'zod';
import Budget from '../models/Budget.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { EXPENSE_CATEGORIES } from '../constants.js';

const router = Router();
router.use(requireAuth);

const toMap = (budgets) => Object.fromEntries(budgets.map((b) => [b.categoryId, b.limit]));

// { food: 12000, shopping: 6000, ... }
router.get(
  '/',
  asyncHandler(async (req, res) => {
    res.json(toMap(await Budget.find({ user: req.user.id })));
  })
);

// Set (or remove, when limit is 0) the monthly limit for one category
router.put(
  '/:categoryId',
  asyncHandler(async (req, res) => {
    const { categoryId } = req.params;
    if (!EXPENSE_CATEGORIES.includes(categoryId)) {
      return res.status(400).json({ message: 'Unknown expense category' });
    }
    const { limit } = z.object({ limit: z.number().min(0).max(1e9) }).parse(req.body);

    if (limit === 0) {
      await Budget.deleteOne({ user: req.user.id, categoryId });
    } else {
      await Budget.findOneAndUpdate(
        { user: req.user.id, categoryId },
        { limit },
        { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }
      );
    }
    res.json(toMap(await Budget.find({ user: req.user.id })));
  })
);

export default router;

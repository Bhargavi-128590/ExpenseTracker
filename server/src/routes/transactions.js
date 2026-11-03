import { Router } from 'express';
import { z } from 'zod';
import Transaction from '../models/Transaction.js';
import { requireAuth } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants.js';

const router = Router();
router.use(requireAuth);

const txSchema = z
  .object({
    type: z.enum(['income', 'expense']),
    amount: z.number({ invalid_type_error: 'Amount must be a number' }).positive('Amount must be greater than 0').max(1e9),
    description: z.string().trim().min(1, 'Description is required').max(120),
    category: z.string(),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
    notes: z.string().trim().max(200).optional().default(''),
  })
  .refine((d) => (d.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).includes(d.category), {
    message: 'Category does not match the transaction type',
    path: ['category'],
  });

// List (newest first)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const items = await Transaction.find({ user: req.user.id }).sort({ date: -1, createdAt: -1 });
    res.json(items);
  })
);

// Create
router.post(
  '/',
  asyncHandler(async (req, res) => {
    const data = txSchema.parse(req.body);
    const tx = await Transaction.create({ ...data, user: req.user.id });
    res.status(201).json(tx);
  })
);

// Bulk create (used by the "Load demo data" button)
router.post(
  '/bulk',
  asyncHandler(async (req, res) => {
    const list = z.array(txSchema).min(1).max(500).parse(req.body);
    const docs = await Transaction.insertMany(list.map((d) => ({ ...d, user: req.user.id })));
    res.status(201).json({ inserted: docs.length });
  })
);

// Update (only the owner's transaction can be changed)
router.put(
  '/:id',
  asyncHandler(async (req, res) => {
    const data = txSchema.parse(req.body);
    const tx = await Transaction.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, data, {
      new: true,
      runValidators: true,
    });
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    res.json(tx);
  })
);

// Delete one
router.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const tx = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    res.status(204).end();
  })
);

// Delete all of the current user's transactions
router.delete(
  '/',
  asyncHandler(async (req, res) => {
    await Transaction.deleteMany({ user: req.user.id });
    res.status(204).end();
  })
);

export default router;

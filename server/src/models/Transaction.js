import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: { type: String, enum: ['income', 'expense'], required: true },
    amount: { type: Number, required: true, min: 0.01 },
    description: { type: String, required: true, trim: true, maxlength: 120 },
    category: { type: String, required: true },
    // Stored as YYYY-MM-DD so it matches what the UI sends and avoids timezone shifts.
    date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
    notes: { type: String, trim: true, maxlength: 200, default: '' },
  },
  { timestamps: true }
);

transactionSchema.index({ user: 1, date: -1 });

transactionSchema.set('toJSON', {
  transform: (_doc, r) => ({
    id: r._id.toString(),
    type: r.type,
    amount: r.amount,
    description: r.description,
    category: r.category,
    date: r.date,
    notes: r.notes,
    createdAt: r.createdAt,
  }),
});

export default mongoose.model('Transaction', transactionSchema);

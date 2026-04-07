const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  description: { type: String },
  date: { type: Date, default: Date.now },
  isRecurring: { type: Boolean, default: false },
  recurringFrequency: { type: String, enum: ['monthly', 'weekly', 'yearly'], default: 'monthly' },
  recurringDay: { type: Number }, // Day of month (1-31) or week (0-6)
  recurringEndDate: { type: Date },
  lastGenerated: { type: Date }
});

module.exports = mongoose.model('Expense', ExpenseSchema);
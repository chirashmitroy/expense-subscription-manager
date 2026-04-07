const mongoose = require('mongoose');

const SplitExpenseSchema = new mongoose.Schema({
  paidBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  totalAmount: { type: Number, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, default: Date.now },
  splits: [{
    user: { type: String, required: true }, // Name or email
    amount: { type: Number, required: true },
    settled: { type: Boolean, default: false }
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SplitExpense', SplitExpenseSchema);
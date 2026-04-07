const Expense = require('../models/Expense');

exports.addExpense = async (req, res) => {
  try {
    const { amount, category, description, date } = req.body;
    
    const expense = new Expense({
      user: req.user.id,
      amount,
      category,
      description,
      date
    });

    await expense.save();
    res.json(expense);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id }).sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.updateExpense = async (req, res) => {
  try {
    let expense = await Expense.findById(req.params.id);
    
    if (!expense) return res.status(404).json({ msg: 'Expense not found' });
    if (expense.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    expense = await Expense.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    res.json(expense);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    let expense = await Expense.findById(req.params.id);
    
    if (!expense) return res.status(404).json({ msg: 'Expense not found' });
    if (expense.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await Expense.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Expense deleted' });
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.createRecurring = async (req, res) => {
  try {
    const { amount, category, description, recurringFrequency, recurringDay, recurringEndDate } = req.body;
    
    const expense = new Expense({
      user: req.user.id,
      amount,
      category,
      description,
      date: new Date(),
      isRecurring: true,
      recurringFrequency,
      recurringDay,
      recurringEndDate,
      lastGenerated: new Date()
    });

    await expense.save();
    res.json(expense);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.getRecurring = async (req, res) => {
  try {
    const recurring = await Expense.find({ 
      user: req.user.id, 
      isRecurring: true 
    }).sort({ date: -1 });
    res.json(recurring);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.deleteRecurring = async (req, res) => {
  try {
    let expense = await Expense.findById(req.params.id);
    
    if (!expense) return res.status(404).json({ msg: 'Recurring expense not found' });
    if (expense.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await Expense.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Recurring expense deleted' });
  } catch (err) {
    res.status(500).send('Server error');
  }
};
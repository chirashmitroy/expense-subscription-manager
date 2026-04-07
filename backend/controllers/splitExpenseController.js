const SplitExpense = require('../models/SplitExpense');

exports.createSplitExpense = async (req, res) => {
  try {
    const { totalAmount, category, description, date, splits } = req.body;
    
    const splitExpense = new SplitExpense({
      paidBy: req.user.id,
      totalAmount,
      category,
      description,
      date,
      splits
    });

    await splitExpense.save();
    res.json(splitExpense);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getSplitExpenses = async (req, res) => {
  try {
    const splitExpenses = await SplitExpense.find({ paidBy: req.user.id })
      .sort({ date: -1 });
    res.json(splitExpenses);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.settleSplit = async (req, res) => {
  try {
    const { splitId, userId } = req.body;
    
    const splitExpense = await SplitExpense.findById(splitId);
    
    if (!splitExpense) {
      return res.status(404).json({ msg: 'Split expense not found' });
    }
    
    if (splitExpense.paidBy.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    const split = splitExpense.splits.find(s => s.user === userId);
    if (split) {
      split.settled = true;
      await splitExpense.save();
      res.json(splitExpense);
    } else {
      res.status(404).json({ msg: 'Split not found' });
    }
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.deleteSplitExpense = async (req, res) => {
  try {
    const splitExpense = await SplitExpense.findById(req.params.id);
    
    if (!splitExpense) {
      return res.status(404).json({ msg: 'Split expense not found' });
    }
    
    if (splitExpense.paidBy.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await SplitExpense.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Split expense deleted' });
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.getSummary = async (req, res) => {
  try {
    const splitExpenses = await SplitExpense.find({ paidBy: req.user.id });
    
    const summary = {};
    splitExpenses.forEach(expense => {
      expense.splits.forEach(split => {
        if (!split.settled) {
          if (!summary[split.user]) {
            summary[split.user] = 0;
          }
          summary[split.user] += split.amount;
        }
      });
    });

    res.json(summary);
  } catch (err) {
    res.status(500).send('Server error');
  }
};
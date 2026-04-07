const Goal = require('../models/Goal');

exports.createGoal = async (req, res) => {
  try {
    const { name, targetAmount, category, deadline } = req.body;
    
    const goal = new Goal({
      user: req.user.id,
      name,
      targetAmount,
      category,
      deadline
    });

    await goal.save();
    res.json(goal);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(goals);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.addToGoal = async (req, res) => {
  try {
    const { amount, description } = req.body;
    const goal = await Goal.findById(req.params.id);
    
    if (!goal) {
      return res.status(404).json({ msg: 'Goal not found' });
    }
    
    if (goal.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    goal.currentAmount += parseFloat(amount);
    goal.transactions.push({ amount, description });
    
    // Auto-complete if target reached
    if (goal.currentAmount >= goal.targetAmount && goal.status === 'active') {
      goal.status = 'completed';
    }

    await goal.save();
    res.json(goal);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.withdrawFromGoal = async (req, res) => {
  try {
    const { amount, description } = req.body;
    const goal = await Goal.findById(req.params.id);
    
    if (!goal) {
      return res.status(404).json({ msg: 'Goal not found' });
    }
    
    if (goal.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    if (goal.currentAmount < amount) {
      return res.status(400).json({ msg: 'Insufficient amount in goal' });
    }

    goal.currentAmount -= parseFloat(amount);
    goal.transactions.push({ amount: -amount, description: description || 'Withdrawal' });
    
    // Change status back to active if was completed
    if (goal.currentAmount < goal.targetAmount && goal.status === 'completed') {
      goal.status = 'active';
    }

    await goal.save();
    res.json(goal);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.updateGoal = async (req, res) => {
  try {
    let goal = await Goal.findById(req.params.id);
    
    if (!goal) {
      return res.status(404).json({ msg: 'Goal not found' });
    }
    
    if (goal.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    goal = await Goal.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    res.json(goal);
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);
    
    if (!goal) {
      return res.status(404).json({ msg: 'Goal not found' });
    }
    
    if (goal.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    await Goal.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Goal deleted' });
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.getGoalStats = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user.id });
    
    const stats = {
      totalGoals: goals.length,
      activeGoals: goals.filter(g => g.status === 'active').length,
      completedGoals: goals.filter(g => g.status === 'completed').length,
      totalSaved: goals.reduce((sum, g) => sum + g.currentAmount, 0),
      totalTarget: goals.filter(g => g.status === 'active').reduce((sum, g) => sum + g.targetAmount, 0)
    };

    res.json(stats);
  } catch (err) {
    res.status(500).send('Server error');
  }
};
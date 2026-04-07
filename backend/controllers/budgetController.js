const User = require('../models/User');

exports.setBudget = async (req, res) => {
  try {
    const { budget } = req.body;
    await User.findByIdAndUpdate(req.user.id, { monthlyBudget: budget });
    res.json({ msg: 'Budget updated', budget });
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.getBudget = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({ budget: user.monthlyBudget });
  } catch (err) {
    res.status(500).send('Server error');
  }
};
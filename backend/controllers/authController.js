const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    user = new User({ name, email, password });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' }, (err, token) => {
      if (err) throw err;
      res.json({ token });
    });
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const payload = { user: { id: user.id } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' }, (err, token) => {
      if (err) throw err;
      res.json({ token });
    });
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
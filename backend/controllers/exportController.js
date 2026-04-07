const Expense = require('../models/Expense');
const Subscription = require('../models/Subscription');

exports.getMonthlyData = async (req, res) => {
  try {
    const { month, year } = req.query;
    
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const expenses = await Expense.find({
      user: req.user.id,
      date: { $gte: startDate, $lte: endDate }
    });

    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    const subscriptions = await Subscription.find({ user: req.user.id });
    const totalSubscriptions = subscriptions.reduce((sum, sub) => sum + sub.amount, 0);

    // Category-wise breakdown
    const categoryData = {};
    expenses.forEach(exp => {
      categoryData[exp.category] = (categoryData[exp.category] || 0) + exp.amount;
    });

    res.json({
      totalExpenses,
      totalSubscriptions,
      categoryData,
      upcomingSubscriptions: subscriptions.sort((a, b) => 
        new Date(a.nextBillingDate) - new Date(b.nextBillingDate)
      ).slice(0, 5)
    });
  } catch (err) {
    res.status(500).send('Server error');
  }
};

exports.exportCSV = async (req, res) => {
  try {
    const { month, year } = req.query;
    
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0);

    const expenses = await Expense.find({
      user: req.user.id,
      date: { $gte: startDate, $lte: endDate }
    }).sort({ date: -1 });

    let csv = 'Date,Category,Description,Amount\n';
    expenses.forEach(exp => {
      csv += `${exp.date.toISOString().split('T')[0]},${exp.category},"${exp.description || ''}",${exp.amount}\n`;
    });

    res.header('Content-Type', 'text/csv');
    res.attachment(`expenses_${month}_${year}.csv`);
    res.send(csv);
  } catch (err) {
    res.status(500).send('Server error');
  }
};
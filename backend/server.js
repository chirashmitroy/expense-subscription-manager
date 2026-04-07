const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

const { generateRecurringExpenses } = require('./services/recurringExpenseService');

// Run recurring expense check every hour
setInterval(() => {
  generateRecurringExpenses();
}, 3600000); // Every hour

// Run on server start
generateRecurringExpenses();

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/expenses', require('./routes/expenses'));
app.use('/api/subscriptions', require('./routes/subscriptions'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/export', require('./routes/export'));
app.use('/api/budget', require('./routes/budget'));
app.use('/api/pdf', require('./routes/pdf'));
app.use('/api/split-expenses', require('./routes/splitExpenses'));
app.use('/api/goals', require('./routes/goals'));

// Test route
app.get('/', (req, res) => {
  res.send('API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
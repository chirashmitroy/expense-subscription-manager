import React, { useState, useEffect } from 'react';
import { Repeat, TrendingUp, Calendar, Zap, Lightbulb } from 'lucide-react';
import Navbar from '../components/Navbar';
import RecurringExpenseForm from '../components/RecurringExpenseForm';
import RecurringExpenseList from '../components/RecurringExpenseList';
import StatCard from '../components/StatCard';
import { expenseService } from '../services/expenseService';

const RecurringExpenses = () => {
  const [recurringExpenses, setRecurringExpenses] = useState([]);
  const [formData, setFormData] = useState({
    amount: '',
    category: 'Bills',
    description: '',
    recurringFrequency: 'monthly',
    recurringDay: '',
    recurringEndDate: ''
  });

  const categories = [
    'Food',
    'Transport',
    'Entertainment',
    'Bills',
    'Shopping',
    'Healthcare',
    'Other',
  ];

  useEffect(() => {
    fetchRecurringExpenses();
  }, []);

  const fetchRecurringExpenses = async () => {
    try {
      const data = await expenseService.getRecurring();
      setRecurringExpenses(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await expenseService.createRecurring({
        ...formData,
        recurringDay: parseInt(formData.recurringDay)
      });
      resetForm();
      fetchRecurringExpenses();
    } catch (err) {
      console.error(err);
      alert('Failed to create recurring expense');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this recurring expense?')) {
      try {
        await expenseService.deleteRecurring(id);
        fetchRecurringExpenses();
      } catch (err) {
        console.error(err);
        alert('Failed to delete recurring expense');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      amount: '',
      category: 'Bills',
      description: '',
      recurringFrequency: 'monthly',
      recurringDay: '',
      recurringEndDate: ''
    });
  };

  // Calculate stats
  const totalMonthly = recurringExpenses.reduce((sum, exp) => {
    if (exp.recurringFrequency === 'monthly') return sum + exp.amount;
    if (exp.recurringFrequency === 'weekly') return sum + (exp.amount * 4);
    if (exp.recurringFrequency === 'yearly') return sum + (exp.amount / 12);
    return sum;
  }, 0);

  const totalYearly = totalMonthly * 12;

  const monthlyCount = recurringExpenses.filter(e => e.recurringFrequency === 'monthly').length;
  const weeklyCount = recurringExpenses.filter(e => e.recurringFrequency === 'weekly').length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />

      <div className="container mx-auto px-6 pb-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Recurring Expenses</h1>
          <p className="text-slate-600">Automate your regular bills and subscriptions</p>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6 mb-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <Lightbulb className="text-white" size={24} />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-green-900 mb-1">How Recurring Expenses Work</h3>
              <p className="text-green-800 text-sm leading-relaxed">
                Set up expenses like rent, subscriptions, or monthly bills once, and they'll automatically 
                be added to your expenses on the specified day. Never forget a payment again!
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        {recurringExpenses.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Monthly Total"
              value={`₹${totalMonthly.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`}
              color="green"
              gradient
              icon={TrendingUp}
            />
            <StatCard
              title="Yearly Total"
              value={`₹${totalYearly.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`}
              color="blue"
              gradient
              icon={Calendar}
            />
            <StatCard
              title="Monthly Expenses"
              value={monthlyCount}
              color="purple"
              gradient
              icon={Repeat}
            />
            <StatCard
              title="Weekly Expenses"
              value={weeklyCount}
              color="orange"
              gradient
              icon={Zap}
            />
          </div>
        )}

        <RecurringExpenseForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          categories={categories}
        />

        <RecurringExpenseList
          recurringExpenses={recurringExpenses}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default RecurringExpenses;
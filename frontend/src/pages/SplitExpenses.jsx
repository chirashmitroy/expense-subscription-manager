import React, { useState, useEffect } from 'react';
import { Split, Users, Coins, TrendingUp, Lightbulb } from 'lucide-react';
import Navbar from '../components/Navbar';
import SplitExpenseForm from '../components/SplitExpenseForm';
import SplitExpenseList from '../components/SplitExpenseList';
import SplitSummary from '../components/SplitSummary';
import StatCard from '../components/StatCard';
import { splitExpenseService } from '../services/splitExpenseService';

const SplitExpenses = () => {
  const [splitExpenses, setSplitExpenses] = useState([]);
  const [summary, setSummary] = useState({});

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
    fetchSplitExpenses();
    fetchSummary();
  }, []);

  const fetchSplitExpenses = async () => {
    try {
      const data = await splitExpenseService.getAll();
      setSplitExpenses(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchSummary = async () => {
    try {
      const data = await splitExpenseService.getSummary();
      setSummary(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreate = async (splitExpenseData) => {
    try {
      await splitExpenseService.create(splitExpenseData);
      fetchSplitExpenses();
      fetchSummary();
    } catch (err) {
      console.error(err);
      alert('Failed to create split expense');
    }
  };

  const handleSettle = async (splitId, userId) => {
    try {
      await splitExpenseService.settle(splitId, userId);
      fetchSplitExpenses();
      fetchSummary();
    } catch (err) {
      console.error(err);
      alert('Failed to settle');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this split expense?')) {
      try {
        await splitExpenseService.delete(id);
        fetchSplitExpenses();
        fetchSummary();
      } catch (err) {
        console.error(err);
        alert('Failed to delete');
      }
    }
  };

  // Calculate stats
  const totalOwed = Object.values(summary).reduce((sum, amount) => sum + amount, 0);
  const peopleCount = Object.keys(summary).length;
  const totalSplitExpenses = splitExpenses.reduce((sum, exp) => sum + exp.totalAmount, 0);
  const settledCount = splitExpenses.filter(exp => 
    exp.splits.every(s => s.settled)
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />

      <div className="container mx-auto px-6 pb-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Split Expenses</h1>
          <p className="text-slate-600">Share costs with friends and track who owes what</p>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-200 rounded-2xl p-6 mb-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                <Lightbulb className="text-white" size={24} />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-orange-900 mb-1">Split Bills Like a Pro</h3>
              <p className="text-orange-800 text-sm leading-relaxed">
                Easily split dinner bills, trip expenses, or group purchases. Track who owes you money 
                and settle up when they pay you back.
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        {splitExpenses.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Owed"
              value={`₹${totalOwed.toLocaleString('en-IN')}`}
              color="orange"
              gradient
              icon={Coins}
            />
            <StatCard
              title="People Owe You"
              value={peopleCount}
              color="purple"
              gradient
              icon={Users}
            />
            <StatCard
              title="Total Split"
              value={`₹${totalSplitExpenses.toLocaleString('en-IN')}`}
              color="blue"
              gradient
              icon={TrendingUp}
            />
            <StatCard
              title="Settled"
              value={settledCount}
              color="green"
              gradient
              icon={Split}
            />
          </div>
        )}

        <SplitSummary summary={summary} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SplitExpenseForm onSubmit={handleCreate} categories={categories} />
          <SplitExpenseList
            splitExpenses={splitExpenses}
            onSettle={handleSettle}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
};

export default SplitExpenses;
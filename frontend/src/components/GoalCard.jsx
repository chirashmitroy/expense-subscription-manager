import React, { useState } from 'react';
import { Plus, Minus, Trash2, Clock, Calendar, History, CheckCircle, Target } from 'lucide-react';

const GoalCard = ({ goal, onAddMoney, onWithdraw, onDelete }) => {
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [showTransactions, setShowTransactions] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const remaining = goal.targetAmount - goal.currentAmount;
  const daysLeft = goal.deadline 
    ? Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24))
    : null;

  const handleAddMoney = async (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    await onAddMoney(goal._id, parseFloat(amount), description);
    setAmount('');
    setDescription('');
    setShowAddMoney(false);
  };

  const handleWithdraw = async (e) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    await onWithdraw(goal._id, parseFloat(amount), description);
    setAmount('');
    setDescription('');
    setShowWithdraw(false);
  };

  const getStatusColor = () => {
    if (goal.status === 'completed') return 'from-green-500 to-emerald-600';
    if (progress >= 75) return 'from-blue-500 to-indigo-600';
    if (progress >= 50) return 'from-yellow-500 to-orange-600';
    return 'from-slate-400 to-slate-500';
  };

  const getBorderColor = () => {
    if (goal.status === 'completed') return 'border-green-300';
    if (progress >= 75) return 'border-blue-300';
    if (progress >= 50) return 'border-yellow-300';
    return 'border-slate-300';
  };

  const getBgColor = () => {
    if (goal.status === 'completed') return 'bg-green-50';
    if (progress >= 75) return 'bg-blue-50';
    if (progress >= 50) return 'bg-yellow-50';
    return 'bg-slate-50';
  };

  return (
    <div className={`border-2 rounded-2xl p-6 ${getBorderColor()} ${getBgColor()} hover:shadow-lg transition-all`}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <Target className="text-slate-600" size={20} />
            <h3 className="text-xl font-bold text-slate-900">{goal.name}</h3>
          </div>
          <p className="text-sm text-slate-600">{goal.category}</p>
        </div>
        {goal.status === 'completed' && (
          <span className="inline-flex items-center gap-1 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            <CheckCircle size={14} />
            Completed
          </span>
        )}
      </div>

      <div className="mb-5">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-semibold text-slate-700">Progress</span>
          <span className="text-slate-600 font-bold">{progress.toFixed(1)}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
          <div
            className={`bg-gradient-to-r ${getStatusColor()} h-4 rounded-full transition-all duration-500 flex items-center justify-end pr-2`}
            style={{ width: `${Math.min(progress, 100)}%` }}
          >
            {progress > 10 && (
              <span className="text-white text-xs font-bold">
                {progress.toFixed(0)}%
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="bg-white rounded-xl p-3">
          <p className="text-xs text-slate-600 mb-1">Current</p>
          <p className="text-lg font-bold text-blue-600">
            ₹{goal.currentAmount.toLocaleString('en-IN')}
          </p>
        </div>
        <div className="bg-white rounded-xl p-3">
          <p className="text-xs text-slate-600 mb-1">Target</p>
          <p className="text-lg font-bold text-slate-900">
            ₹{goal.targetAmount.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      {goal.status !== 'completed' && (
        <div className="mb-4 p-3 bg-white rounded-xl">
          <p className="text-xs text-slate-600 mb-1">Remaining</p>
          <p className="text-2xl font-bold text-orange-600">
            ₹{remaining.toLocaleString('en-IN')}
          </p>
        </div>
      )}

      {daysLeft !== null && goal.status !== 'completed' && (
        <div className="mb-4 flex items-center gap-2 text-sm">
          <Calendar className="text-slate-500" size={16} />
          <span className={`font-medium ${
            daysLeft < 0 ? 'text-red-600' : daysLeft <= 7 ? 'text-orange-600' : 'text-slate-600'
          }`}>
            {daysLeft > 0 ? `${daysLeft} days remaining` : daysLeft === 0 ? 'Due today!' : `${Math.abs(daysLeft)} days overdue`}
          </span>
        </div>
      )}

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setShowAddMoney(!showAddMoney)}
          className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-2.5 rounded-xl hover:bg-green-700 transition-colors font-medium"
        >
          <Plus size={18} />
          Add
        </button>
        <button
          onClick={() => setShowWithdraw(!showWithdraw)}
          className="flex-1 flex items-center justify-center gap-2 bg-orange-600 text-white py-2.5 rounded-xl hover:bg-orange-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={goal.currentAmount === 0}
        >
          <Minus size={18} />
          Withdraw
        </button>
        <button
          onClick={() => onDelete(goal._id)}
          className="p-2.5 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {showAddMoney && (
        <form onSubmit={handleAddMoney} className="mb-4 p-4 bg-white rounded-xl border-2 border-green-200">
          <h4 className="font-semibold text-slate-900 mb-3">Add Money</h4>
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg mb-2 focus:ring-2 focus:ring-green-500 outline-none"
            min="0"
            step="0.01"
            required
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg mb-3 focus:ring-2 focus:ring-green-500 outline-none"
          />
          <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-medium">
            Confirm
          </button>
        </form>
      )}

      {showWithdraw && (
        <form onSubmit={handleWithdraw} className="mb-4 p-4 bg-white rounded-xl border-2 border-orange-200">
          <h4 className="font-semibold text-slate-900 mb-3">Withdraw Money</h4>
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg mb-2 focus:ring-2 focus:ring-orange-500 outline-none"
            min="0"
            max={goal.currentAmount}
            step="0.01"
            required
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg mb-3 focus:ring-2 focus:ring-orange-500 outline-none"
          />
          <button type="submit" className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 font-medium">
            Confirm
          </button>
        </form>
      )}

      <button
        onClick={() => setShowTransactions(!showTransactions)}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 text-sm font-medium"
      >
        <History size={16} />
        {showTransactions ? 'Hide' : 'Show'} History ({goal.transactions.length})
      </button>

      {showTransactions && goal.transactions.length > 0 && (
        <div className="mt-4 border-t border-slate-200 pt-4">
          <h4 className="font-semibold text-slate-900 mb-3">Transaction History</h4>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {goal.transactions.slice().reverse().map((txn, index) => (
              <div key={index} className="flex justify-between items-start p-3 bg-white rounded-lg">
                <div>
                  <p className={`font-bold text-lg ${txn.amount >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {txn.amount >= 0 ? '+' : ''}₹{Math.abs(txn.amount).toLocaleString('en-IN')}
                  </p>
                  {txn.description && <p className="text-sm text-slate-600 mt-1">{txn.description}</p>}
                </div>
                <p className="text-xs text-slate-500">
                  {new Date(txn.date).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short'
                  })}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default GoalCard;
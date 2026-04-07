import React from 'react';
import { Target, TrendingUp, CheckCircle, DollarSign, HandCoins } from 'lucide-react';

const GoalStats = ({ stats }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -mr-12 -mt-12"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm opacity-90">Total Goals</h4>
            <Target size={20} />
          </div>
          <p className="text-4xl font-bold">{stats.totalGoals}</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -mr-12 -mt-12"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm opacity-90">Active Goals</h4>
            <TrendingUp size={20} />
          </div>
          <p className="text-4xl font-bold">{stats.activeGoals}</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -mr-12 -mt-12"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm opacity-90">Completed</h4>
            <CheckCircle size={20} />
          </div>
          <p className="text-4xl font-bold">{stats.completedGoals}</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white p-6 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-white opacity-10 rounded-full -mr-12 -mt-12"></div>
        <div className="relative">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-sm opacity-90">Total Saved</h4>
            <HandCoins size={20} />
          </div>
          <p className="text-3xl font-bold">₹{(stats.totalSaved || 0).toLocaleString('en-IN')}</p>
        </div>
      </div>
    </div>
  );
};

export default GoalStats;
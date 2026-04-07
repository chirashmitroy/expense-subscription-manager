import React, { useState, useEffect } from 'react';
import { Target, TrendingUp, CheckCircle, Lightbulb } from 'lucide-react';
import Navbar from '../components/Navbar';
import GoalForm from '../components/GoalForm';
import GoalCard from '../components/GoalCard';
import GoalStats from '../components/GoalStats';
import { goalService } from '../services/goalService';

const Goals = () => {
  const [goals, setGoals] = useState([]);
  const [stats, setStats] = useState({
    totalGoals: 0,
    activeGoals: 0,
    completedGoals: 0,
    totalSaved: 0,
    totalTarget: 0
  });
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    category: 'Savings',
    deadline: ''
  });
  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState('all');

  const categories = [
    'Savings',
    'Education',
    'Travel',
    'Shopping',
    'Property',
    'Vehicle',
    'Emergency Fund',
    'Other'
  ];

  useEffect(() => {
    fetchGoals();
    fetchStats();
  }, []);

  const fetchGoals = async () => {
    try {
      const data = await goalService.getAll();
      setGoals(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await goalService.getStats();
      setStats(data);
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
      if (editId) {
        await goalService.update(editId, formData);
        setEditId(null);
      } else {
        await goalService.create(formData);
      }
      resetForm();
      fetchGoals();
      fetchStats();
    } catch (err) {
      console.error(err);
      alert('Failed to save goal');
    }
  };

  const handleAddMoney = async (id, amount, description) => {
    try {
      await goalService.addToGoal(id, amount, description);
      fetchGoals();
      fetchStats();
    } catch (err) {
      console.error(err);
      alert('Failed to add money');
    }
  };

  const handleWithdraw = async (id, amount, description) => {
    try {
      await goalService.withdrawFromGoal(id, amount, description);
      fetchGoals();
      fetchStats();
    } catch (err) {
      console.error(err);
      alert('Failed to withdraw');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this goal?')) {
      try {
        await goalService.delete(id);
        fetchGoals();
        fetchStats();
      } catch (err) {
        console.error(err);
        alert('Failed to delete goal');
      }
    }
  };

  const handleCancel = () => {
    setEditId(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      targetAmount: '',
      category: 'Savings',
      deadline: ''
    });
  };

  const filteredGoals = goals.filter(goal => {
    if (filter === 'active') return goal.status === 'active';
    if (filter === 'completed') return goal.status === 'completed';
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />

      <div className="container mx-auto px-6 pb-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Savings Goals</h1>
          <p className="text-slate-600">Track your progress and achieve your financial dreams</p>
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-6 mb-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <Lightbulb className="text-white" size={24} />
              </div>
            </div>
            <div>
              <h3 className="font-bold text-blue-900 mb-1">Set Goals, Track Progress, Achieve Dreams</h3>
              <p className="text-blue-800 text-sm leading-relaxed">
                Create savings goals for anything - a new laptop, dream vacation, or emergency fund. 
                Add money manually and watch your progress grow with every contribution!
              </p>
            </div>
          </div>
        </div>

        <GoalStats stats={stats} />

        <GoalForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          editId={editId}
          categories={categories}
        />

        {/* Filter Buttons */}
        <div className="mb-6 flex flex-wrap gap-3">
          <button
            onClick={() => setFilter('all')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all ${
              filter === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-blue-300'
            }`}
          >
            <Target size={18} />
            All Goals ({goals.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all ${
              filter === 'active'
                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-green-300'
            }`}
          >
            <TrendingUp size={18} />
            Active ({stats.activeGoals})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all ${
              filter === 'completed'
                ? 'bg-gradient-to-r from-purple-600 to-purple-600 text-white shadow-lg'
                : 'bg-white text-slate-700 border-2 border-slate-200 hover:border-purple-300'
            }`}
          >
            <CheckCircle size={18} />
            Completed ({stats.completedGoals})
          </button>
        </div>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGoals.length > 0 ? (
            filteredGoals.map((goal) => (
              <GoalCard
                key={goal._id}
                goal={goal}
                onAddMoney={handleAddMoney}
                onWithdraw={handleWithdraw}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <Target className="mx-auto text-slate-300 mb-4" size={80} />
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {filter === 'all' ? 'No goals yet' : 
                 filter === 'active' ? 'No active goals' : 
                 'No completed goals'}
              </h3>
              <p className="text-slate-500 text-lg mb-6">
                {filter === 'all' 
                  ? 'Create your first savings goal to get started!' 
                  : filter === 'active'
                  ? 'All your goals are completed! Create a new one.'
                  : "Complete your active goals to see them here."}
              </p>
              {filter !== 'all' && (
                <button
                  onClick={() => setFilter('all')}
                  className="text-blue-600 hover:text-blue-700 font-semibold"
                >
                  View All Goals
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Goals;
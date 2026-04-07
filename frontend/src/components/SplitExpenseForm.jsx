import React, { useState } from 'react';
import { Split, Plus, X, Users, Coins, Calendar } from 'lucide-react';

const SplitExpenseForm = ({ onSubmit, categories }) => {
  const [formData, setFormData] = useState({
    totalAmount: '',
    category: 'Food',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [splits, setSplits] = useState([{ user: '', amount: '' }]);
  const [splitType, setSplitType] = useState('equal');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSplitChange = (index, field, value) => {
    const newSplits = [...splits];
    newSplits[index][field] = value;
    setSplits(newSplits);
  };

  const addSplit = () => {
    setSplits([...splits, { user: '', amount: '' }]);
  };

  const removeSplit = (index) => {
    setSplits(splits.filter((_, i) => i !== index));
  };

  const calculateEqualSplit = () => {
    if (!formData.totalAmount || splits.length === 0) return;
    const amountPerPerson = (parseFloat(formData.totalAmount) / splits.length).toFixed(2);
    const newSplits = splits.map(split => ({ ...split, amount: amountPerPerson }));
    setSplits(newSplits);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validSplits = splits.filter(s => s.user && s.amount);
    if (validSplits.length === 0) {
      alert('Please add at least one person to split with');
      return;
    }

    const totalSplit = validSplits.reduce((sum, s) => sum + parseFloat(s.amount), 0);
    if (Math.abs(totalSplit - parseFloat(formData.totalAmount)) > 0.01) {
      alert(`Split amounts (₹${totalSplit}) don't match total amount (₹${formData.totalAmount})`);
      return;
    }

    onSubmit({
      ...formData,
      splits: validSplits.map(s => ({ ...s, amount: parseFloat(s.amount) }))
    });

    // Reset form
    setFormData({
      totalAmount: '',
      category: 'Food',
      description: '',
      date: new Date().toISOString().split('T')[0]
    });
    setSplits([{ user: '', amount: '' }]);
  };

  const totalSplitAmount = splits.reduce((sum, s) => sum + (parseFloat(s.amount) || 0), 0);
  const remaining = parseFloat(formData.totalAmount || 0) - totalSplitAmount;

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Split className="text-orange-600" size={24} />
        <h3 className="text-xl font-bold text-slate-900">Split an Expense</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Total Amount (₹)
            </label>
            <input
              type="number"
              name="totalAmount"
              placeholder="0.00"
              value={formData.totalAmount}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
              min="0"
              step="0.01"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none bg-white"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Description
          </label>
          <input
            type="text"
            name="description"
            placeholder="e.g., Dinner at restaurant, Movie tickets"
            value={formData.description}
            onChange={handleChange}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Date
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full pl-11 pr-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
              required
            />
          </div>
        </div>

        <div className="border-t border-slate-200 pt-5">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Users className="text-slate-600" size={20} />
              <h4 className="font-semibold text-slate-900">Split With:</h4>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setSplitType('equal');
                  calculateEqualSplit();
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  splitType === 'equal' 
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Split Equally
              </button>
              <button
                type="button"
                onClick={() => setSplitType('custom')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  splitType === 'custom' 
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-md' 
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Custom Split
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {splits.map((split, index) => (
              <div key={index} className="flex gap-3">
                <div className="flex-1">
                  <input
                    type="text"
                    placeholder="Name or Email"
                    value={split.user}
                    onChange={(e) => handleSplitChange(index, 'user', e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                    required
                  />
                </div>
                <div className="flex gap-2 items-center">
                  <input
                    type="number"
                    placeholder="Amount"
                    value={split.amount}
                    onChange={(e) => handleSplitChange(index, 'amount', e.target.value)}
                    className="w-32 px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
                    min="0"
                    step="0.01"
                    required
                  />
                  {splits.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSplit(index)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <X size={20} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addSplit}
            className="flex items-center gap-1 text-orange-600 hover:text-orange-700 font-medium text-sm mt-3"
          >
            <Plus size={16} />
            Add Person
          </button>

          {/* Split Summary */}
          {formData.totalAmount && (
            <div className="mt-4 p-4 bg-slate-50 rounded-xl">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-600">Total Amount:</span>
                <span className="font-semibold text-slate-900">₹{parseFloat(formData.totalAmount).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-600">Split Total:</span>
                <span className="font-semibold text-slate-900">₹{totalSplitAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-slate-200">
                <span className="text-slate-600">Remaining:</span>
                <span className={`font-bold ${Math.abs(remaining) < 0.01 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{Math.abs(remaining).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-red-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
        >
          <Split size={18} />
          Create Split Expense
        </button>
      </form>
    </div>
  );
};

export default SplitExpenseForm;
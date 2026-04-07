import React from 'react';
import { Repeat, Plus, Info, Calendar } from 'lucide-react';

const RecurringExpenseForm = ({ 
  formData, 
  onChange, 
  onSubmit, 
  categories 
}) => {
  const getDayPlaceholder = () => {
    if (formData.recurringFrequency === 'monthly') return 'Day of Month (1-31)';
    if (formData.recurringFrequency === 'weekly') return 'Day of Week (0-6)';
    return 'Day';
  };

  const getHelpText = () => {
    if (formData.recurringFrequency === 'monthly') {
      return 'Enter day of month (1-31). Expense will auto-generate on this day every month.';
    }
    if (formData.recurringFrequency === 'weekly') {
      return 'Enter day of week (0=Sunday, 1=Monday, ... 6=Saturday). Expense will auto-generate weekly.';
    }
    return 'Expense will auto-generate once every year.';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Plus className="text-green-600" size={24} />
        <h3 className="text-xl font-bold text-slate-900">Add Recurring Expense</h3>
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Amount (₹)
            </label>
            <input
              type="number"
              name="amount"
              placeholder="0.00"
              value={formData.amount}
              onChange={onChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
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
              onChange={onChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-white"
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
            placeholder="e.g., Monthly Rent, Gym Membership, Internet Bill"
            value={formData.description}
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
            required
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Frequency
            </label>
            <div className="relative">
              <Repeat className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <select
                name="recurringFrequency"
                value={formData.recurringFrequency}
                onChange={onChange}
                className="w-full pl-11 pr-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-white"
              >
                <option value="monthly">Monthly</option>
                <option value="weekly">Weekly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Day
            </label>
            <input
              type="number"
              name="recurringDay"
              placeholder={getDayPlaceholder()}
              value={formData.recurringDay}
              onChange={onChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              min={formData.recurringFrequency === 'weekly' ? '0' : '1'}
              max={formData.recurringFrequency === 'monthly' ? '31' : formData.recurringFrequency === 'weekly' ? '6' : '31'}
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              End Date (Optional)
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="date"
                name="recurringEndDate"
                value={formData.recurringEndDate}
                onChange={onChange}
                className="w-full pl-11 pr-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
              />
            </div>
          </div>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex gap-2">
            <Info className="text-blue-600 flex-shrink-0 mt-0.5" size={18} />
            <div className="text-sm text-blue-800">
              <strong>How it works:</strong> {getHelpText()}
            </div>
          </div>
        </div>
        
        <button
          type="submit"
          className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
        >
          <Plus size={18} />
          Add Recurring Expense
        </button>
      </form>
    </div>
  );
};

export default RecurringExpenseForm;
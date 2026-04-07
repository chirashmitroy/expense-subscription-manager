import React from 'react';
import { Target, Plus, Edit3, X, Calendar } from 'lucide-react';

const GoalForm = ({ formData, onChange, onSubmit, onCancel, editId, categories }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        {editId ? (
          <Edit3 className="text-blue-600" size={24} />
        ) : (
          <Plus className="text-blue-600" size={24} />
        )}
        <h3 className="text-xl font-bold text-slate-900">
          {editId ? 'Edit Goal' : 'Create New Goal'}
        </h3>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Goal Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="e.g., Buy Laptop, Dream Vacation, Emergency Fund"
            value={formData.name}
            onChange={onChange}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Target Amount (₹)
            </label>
            <input
              type="number"
              name="targetAmount"
              placeholder="0.00"
              value={formData.targetAmount}
              onChange={onChange}
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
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
              className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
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
            Target Date (Optional)
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={onChange}
              className="w-full pl-11 pr-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            {editId ? (
              <>
                <Edit3 size={18} />
                Update Goal
              </>
            ) : (
              <>
                <Plus size={18} />
                Create Goal
              </>
            )}
          </button>
          
          {editId && (
            <button
              type="button"
              onClick={onCancel}
              className="flex items-center gap-2 px-6 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-all"
            >
              <X size={18} />
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default GoalForm;
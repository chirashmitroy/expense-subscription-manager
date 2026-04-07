import React from 'react';
import { Edit3, Trash2, Receipt } from 'lucide-react';

const ExpenseTable = ({ expenses, onEdit, onDelete }) => {
  const getCategoryColor = (category) => {
    const colors = {
      Food: 'bg-orange-100 text-orange-700',
      Transport: 'bg-blue-100 text-blue-700',
      Entertainment: 'bg-purple-100 text-purple-700',
      Bills: 'bg-red-100 text-red-700',
      Shopping: 'bg-pink-100 text-pink-700',
      Healthcare: 'bg-green-100 text-green-700',
      Other: 'bg-slate-100 text-slate-700',
    };
    return colors[category] || colors.Other;
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <Receipt className="text-indigo-600" size={24} />
          <h3 className="text-xl font-bold text-slate-900">Your Expenses</h3>
          <span className="ml-auto text-sm text-slate-500">
            {expenses.length} {expenses.length === 1 ? 'expense' : 'expenses'}
          </span>
        </div>
      </div>

      {expenses.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-4 text-sm font-semibold text-slate-700">Date</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-700">Category</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-700">Description</th>
                <th className="text-right p-4 text-sm font-semibold text-slate-700">Amount</th>
                <th className="text-center p-4 text-sm font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {expenses.map((exp) => (
                <tr key={exp._id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-sm text-slate-600">
                    {new Date(exp.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </td>
                  <td className="p-4">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(exp.category)}`}>
                      {exp.category}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-slate-900 font-medium">
                    {exp.description}
                  </td>
                  <td className="p-4 text-right text-base font-bold text-slate-900">
                    ₹{exp.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onEdit(exp)}
                        className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this expense?')) {
                            onDelete(exp._id);
                          }
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-16">
          <Receipt className="mx-auto text-slate-300 mb-4" size={64} />
          <h4 className="text-lg font-semibold text-slate-900 mb-2">No expenses yet</h4>
          <p className="text-slate-500">Start tracking by adding your first expense above</p>
        </div>
      )}
    </div>
  );
};

export default ExpenseTable;
import React from 'react';
import { Repeat, Trash2, Calendar, Clock } from 'lucide-react';

const RecurringExpenseList = ({ recurringExpenses, onDelete }) => {
  const getFrequencyText = (frequency, day) => {
    if (frequency === 'monthly') {
      const suffix = day === 1 ? 'st' : day === 2 ? 'nd' : day === 3 ? 'rd' : 'th';
      return `Every month on the ${day}${suffix}`;
    } else if (frequency === 'weekly') {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      return `Every ${days[day]}`;
    } else {
      return 'Once every year';
    }
  };

  const getFrequencyColor = (frequency) => {
    const colors = {
      monthly: 'from-blue-500 to-indigo-600',
      weekly: 'from-purple-500 to-pink-600',
      yearly: 'from-green-500 to-emerald-600',
    };
    return colors[frequency] || colors.monthly;
  };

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
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Repeat className="text-green-600" size={24} />
        <h3 className="text-xl font-bold text-slate-900">Your Recurring Expenses</h3>
        <span className="ml-auto text-sm text-slate-500">
          {recurringExpenses.length} active
        </span>
      </div>

      {recurringExpenses.length > 0 ? (
        <div className="space-y-4">
          {recurringExpenses.map((expense) => (
            <div
              key={expense._id}
              className="border-2 border-slate-100 rounded-xl p-5 hover:shadow-md hover:border-slate-200 transition-all bg-gradient-to-br from-white to-slate-50"
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  {/* Header */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-1 h-16 rounded-full bg-gradient-to-b ${getFrequencyColor(expense.recurringFrequency)}`}></div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg text-slate-900 mb-1">
                        {expense.description}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-2xl font-bold text-slate-900">
                          ₹{expense.amount.toLocaleString('en-IN')}
                        </span>
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(expense.category)}`}>
                          {expense.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex flex-wrap gap-4 text-sm ml-4">
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Repeat size={14} />
                      <span>{getFrequencyText(expense.recurringFrequency, expense.recurringDay)}</span>
                    </div>

                    {expense.recurringEndDate && (
                      <div className="flex items-center gap-1.5 text-slate-600">
                        <Calendar size={14} />
                        <span>Ends: {new Date(expense.recurringEndDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}</span>
                      </div>
                    )}

                    {expense.lastGenerated && (
                      <div className="flex items-center gap-1.5 text-slate-500">
                        <Clock size={14} />
                        <span className="text-xs">
                          Last: {new Date(expense.lastGenerated).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short'
                          })}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => onDelete(expense._id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Repeat className="mx-auto text-slate-300 mb-4" size={64} />
          <h4 className="text-lg font-semibold text-slate-900 mb-2">No recurring expenses yet</h4>
          <p className="text-slate-500">Set up automatic expense tracking for rent, bills, and subscriptions</p>
        </div>
      )}
    </div>
  );
};

export default RecurringExpenseList;
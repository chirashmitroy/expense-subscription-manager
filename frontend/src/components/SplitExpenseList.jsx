import React from 'react';
import { Split, CheckCircle, Trash2, User } from 'lucide-react';

const SplitExpenseList = ({ splitExpenses, onSettle, onDelete }) => {
  const getTotalOwed = (splits) => {
    return splits.filter(s => !s.settled).reduce((sum, s) => sum + s.amount, 0);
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
        <Split className="text-orange-600" size={24} />
        <h3 className="text-xl font-bold text-slate-900">Split Expenses</h3>
        <span className="ml-auto text-sm text-slate-500">
          {splitExpenses.length} total
        </span>
      </div>

      {splitExpenses.length > 0 ? (
        <div className="space-y-4 max-h-[600px] overflow-y-auto">
          {splitExpenses.map((expense) => {
            const totalOwed = getTotalOwed(expense.splits);
            const allSettled = expense.splits.every(s => s.settled);
            
            return (
              <div
                key={expense._id}
                className={`border-2 rounded-xl p-5 transition-all ${
                  allSettled 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-orange-200 bg-gradient-to-br from-orange-50 to-white hover:shadow-md'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-bold text-lg text-slate-900">
                        {expense.description}
                      </h4>
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(expense.category)}`}>
                        {expense.category}
                      </span>
                      {allSettled && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                          <CheckCircle size={12} />
                          Settled
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-600">
                      <span className="font-semibold text-slate-900 text-lg">
                        ₹{expense.totalAmount.toLocaleString('en-IN')}
                      </span>
                      <span>
                        {new Date(expense.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => onDelete(expense._id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <h5 className="text-sm font-semibold text-slate-700 mb-3">Split Details:</h5>
                  <div className="space-y-2">
                    {expense.splits.map((split, index) => (
                      <div
                        key={index}
                        className={`flex justify-between items-center p-3 rounded-lg transition-all ${
                          split.settled 
                            ? 'bg-green-100' 
                            : 'bg-white border border-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            split.settled ? 'bg-green-500' : 'bg-orange-500'
                          }`}>
                            <User className="text-white" size={16} />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{split.user}</p>
                            <p className="text-sm font-semibold text-slate-700">
                              ₹{split.amount.toLocaleString('en-IN')}
                            </p>
                          </div>
                        </div>
                        
                        {split.settled ? (
                          <span className="flex items-center gap-1 text-green-700 text-sm font-semibold">
                            <CheckCircle size={16} />
                            Settled
                          </span>
                        ) : (
                          <button
                            onClick={() => onSettle(expense._id, split.user)}
                            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                          >
                            Mark Settled
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {totalOwed > 0 && (
                  <div className="mt-4 pt-4 border-t border-orange-200">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-600">Total Pending:</span>
                      <span className="text-lg font-bold text-orange-600">
                        ₹{totalOwed.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16">
          <Split className="mx-auto text-slate-300 mb-4" size={64} />
          <h4 className="text-lg font-semibold text-slate-900 mb-2">No split expenses yet</h4>
          <p className="text-slate-500">Start splitting bills with friends</p>
        </div>
      )}
    </div>
  );
};

export default SplitExpenseList;
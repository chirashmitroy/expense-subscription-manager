import React from 'react';
import { Edit3, Trash2, CreditCard, Clock, Calendar } from 'lucide-react';

const SubscriptionTable = ({ subscriptions, onEdit, onDelete }) => {
  const getBillingColor = (cycle) => {
    const colors = {
      '1-month': 'bg-blue-100 text-blue-700',
      '3-months': 'bg-purple-100 text-purple-700',
      '6-months': 'bg-pink-100 text-pink-700',
      '1-year': 'bg-green-100 text-green-700',
    };
    return colors[cycle] || 'bg-slate-100 text-slate-700';
  };

  const getDaysUntil = (date) => {
    const days = Math.ceil((new Date(date) - new Date()) / (1000 * 60 * 60 * 24));
    if (days === 0) return { text: 'Today', color: 'text-red-600' };
    if (days === 1) return { text: 'Tomorrow', color: 'text-orange-600' };
    if (days <= 7) return { text: `In ${days} days`, color: 'text-yellow-600' };
    return { text: `In ${days} days`, color: 'text-slate-600' };
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <CreditCard className="text-purple-600" size={24} />
          <h3 className="text-xl font-bold text-slate-900">Your Subscriptions</h3>
          <span className="ml-auto text-sm text-slate-500">
            {subscriptions.length} active
          </span>
        </div>
      </div>

      {subscriptions.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-4 text-sm font-semibold text-slate-700">Service</th>
                <th className="text-right p-4 text-sm font-semibold text-slate-700">Amount</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-700">Billing Cycle</th>
                <th className="text-left p-4 text-sm font-semibold text-slate-700">Next Billing</th>
                <th className="text-center p-4 text-sm font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {subscriptions.map((sub) => {
                const daysInfo = getDaysUntil(sub.nextBillingDate);
                return (
                  <tr key={sub._id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
                          <CreditCard className="text-white" size={20} />
                        </div>
                        <span className="font-semibold text-slate-900">{sub.name}</span>
                      </div>
                    </td>
                    <td className="p-4 text-right">
                      <span className="text-lg font-bold text-slate-900">
                        ₹{sub.amount.toLocaleString('en-IN')}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${getBillingColor(sub.billingCycle)}`}>
                        {sub.billingCycle.replace("-", " ")}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-1 text-sm text-slate-900">
                          <Calendar size={14} />
                          {new Date(sub.nextBillingDate).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </div>
                        <span className={`text-xs font-medium mt-1 ${daysInfo.color}`}>
                          {daysInfo.text}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => onEdit(sub)}
                          className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit3 size={18} />
                        </button>
                        <button
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to delete ${sub.name}?`)) {
                              onDelete(sub._id);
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
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-16">
          <CreditCard className="mx-auto text-slate-300 mb-4" size={64} />
          <h4 className="text-lg font-semibold text-slate-900 mb-2">No subscriptions yet</h4>
          <p className="text-slate-500">Add your first subscription to start tracking</p>
        </div>
      )}
    </div>
  );
};

export default SubscriptionTable;
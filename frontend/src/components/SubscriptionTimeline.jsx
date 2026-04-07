import React from 'react';
import { Calendar, Clock, AlertCircle } from 'lucide-react';

const SubscriptionTimeline = ({ subscriptions }) => {
  const upcomingPayments = subscriptions
    .filter((s) => {
      const nextBilling = new Date(s.nextBillingDate);
      const today = new Date();
      const daysDiff = Math.ceil((nextBilling - today) / (1000 * 60 * 60 * 24));
      return daysDiff <= 30 && daysDiff >= 0;
    })
    .sort((a, b) => new Date(a.nextBillingDate) - new Date(b.nextBillingDate));

  const getDaysUntil = (date) => {
    return Math.ceil((new Date(date) - new Date()) / (1000 * 60 * 60 * 24));
  };

  const getDaysText = (days) => {
    if (days === 0) return 'Today';
    if (days === 1) return 'Tomorrow';
    return `In ${days} days`;
  };

  const getUrgencyColor = (days) => {
    if (days === 0) return 'from-red-500 to-rose-600';
    if (days <= 3) return 'from-orange-500 to-red-600';
    if (days <= 7) return 'from-yellow-500 to-orange-600';
    return 'from-purple-500 to-indigo-600';
  };

  const getUrgencyBg = (days) => {
    if (days === 0) return 'bg-red-50 border-red-200';
    if (days <= 3) return 'bg-orange-50 border-orange-200';
    if (days <= 7) return 'bg-yellow-50 border-yellow-200';
    return 'bg-purple-50 border-purple-200';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 mb-6">
      <div className="flex items-center gap-2 mb-6">
        <Calendar className="text-indigo-600" size={24} />
        <h3 className="text-xl font-bold text-slate-900">Payment Timeline</h3>
        <span className="ml-auto text-sm text-slate-500">Next 30 Days</span>
      </div>

      {upcomingPayments.length > 0 ? (
        <div className="space-y-3">
          {upcomingPayments.map((sub) => {
            const daysUntil = getDaysUntil(sub.nextBillingDate);
            return (
              <div
                key={sub._id}
                className={`relative p-4 rounded-xl border-2 ${getUrgencyBg(daysUntil)} hover:shadow-md transition-all`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`w-1 h-12 rounded-full bg-gradient-to-b ${getUrgencyColor(daysUntil)}`}></div>
                      <div>
                        <p className="font-bold text-slate-900">{sub.name}</p>
                        <div className="flex items-center gap-2 text-sm text-slate-600 mt-1">
                          <Clock size={14} />
                          <span>{new Date(sub.nextBillingDate).toLocaleDateString('en-IN', { 
                            day: 'numeric', 
                            month: 'short',
                            year: 'numeric'
                          })}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-2xl font-bold text-slate-900">₹{sub.amount.toLocaleString('en-IN')}</p>
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold mt-1 ${
                      daysUntil === 0 
                        ? 'bg-red-100 text-red-700'
                        : daysUntil <= 3
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-purple-100 text-purple-700'
                    }`}>
                      {daysUntil === 0 && <AlertCircle size={12} />}
                      {getDaysText(daysUntil)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <Calendar className="mx-auto text-slate-300 mb-3" size={48} />
          <p className="text-slate-500">No payments due in the next 30 days</p>
        </div>
      )}
    </div>
  );
};

export default SubscriptionTimeline;
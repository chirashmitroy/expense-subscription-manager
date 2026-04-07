import React from 'react';
import { Calendar, Clock } from 'lucide-react';

const AccountStats = ({ user }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 mb-6">
      <h3 className="text-xl font-bold text-slate-900 mb-6">Account Statistics</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <Calendar className="text-white" size={20} />
            </div>
            <p className="text-slate-600 text-sm font-medium">Member Since</p>
          </div>
          <p className="text-2xl font-bold text-blue-600">
            {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            }) : 'N/A'}
          </p>
        </div>

        <div className="p-5 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
              <Clock className="text-white" size={20} />
            </div>
            <p className="text-slate-600 text-sm font-medium">Last Active</p>
          </div>
          <p className="text-2xl font-bold text-purple-600">Today</p>
        </div>
      </div>
    </div>
  );
};

export default AccountStats;
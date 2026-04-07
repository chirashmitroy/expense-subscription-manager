import React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';

const DangerZone = ({ onDeleteAccount }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border-2 border-red-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="text-red-600" size={24} />
        <h3 className="text-xl font-bold text-red-600">Danger Zone</h3>
      </div>
      
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
        <p className="text-slate-700 leading-relaxed">
          <strong className="text-red-600">Warning:</strong> Once you delete your account, there is no going back. 
          All your data including expenses, subscriptions, goals, and split expenses will be permanently deleted.
        </p>
      </div>

      <button
        onClick={onDeleteAccount}
        className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 hover:shadow-lg transition-all"
      >
        <Trash2 size={18} />
        Delete Account Permanently
      </button>
    </div>
  );
};

export default DangerZone;
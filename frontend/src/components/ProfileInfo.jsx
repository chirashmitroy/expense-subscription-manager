import React from 'react';
import { User, Mail, Edit3, X, Save } from 'lucide-react';

const ProfileInfo = ({ user, isEditing, formData, onFormChange, onSave, onToggleEdit }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6 mb-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <User className="text-indigo-600" size={24} />
          <h3 className="text-xl font-bold text-slate-900">Profile Information</h3>
        </div>
        <button
          onClick={onToggleEdit}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
            isEditing
              ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'
          }`}
        >
          {isEditing ? (
            <>
              <X size={18} />
              Cancel
            </>
          ) : (
            <>
              <Edit3 size={18} />
              Edit
            </>
          )}
        </button>
      </div>

      {!isEditing ? (
        <div className="space-y-6">
          <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <User className="text-indigo-600" size={24} />
            </div>
            <div className="flex-1">
              <label className="text-slate-600 text-sm font-medium">Full Name</label>
              <p className="text-lg font-bold text-slate-900 mt-1">{user.name}</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Mail className="text-purple-600" size={24} />
            </div>
            <div className="flex-1">
              <label className="text-slate-600 text-sm font-medium">Email Address</label>
              <p className="text-lg font-bold text-slate-900 mt-1">{user.email}</p>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={onSave} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => onFormChange({ ...formData, name: e.target.value })}
                className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                placeholder="Enter your name"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => onFormChange({ ...formData, email: e.target.value })}
                className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            <Save size={18} />
            Save Changes
          </button>
        </form>
      )}
    </div>
  );
};

export default ProfileInfo;
import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, color = 'blue', gradient = false, trend, children, icon: Icon }) => {
  const colorClasses = {
    blue: gradient 
      ? 'bg-gradient-to-br from-blue-500 to-indigo-600' 
      : 'bg-white border border-slate-200',
    purple: gradient 
      ? 'bg-gradient-to-br from-purple-500 to-purple-600' 
      : 'bg-white border border-slate-200',
    pink: gradient 
      ? 'bg-gradient-to-br from-pink-500 to-rose-600' 
      : 'bg-white border border-slate-200',
    green: gradient 
      ? 'bg-gradient-to-br from-green-500 to-emerald-600' 
      : 'bg-white border border-slate-200',
    orange: gradient 
      ? 'bg-gradient-to-br from-orange-500 to-red-600' 
      : 'bg-white border border-slate-200',
  };

  const textColorClass = gradient ? 'text-white' : 'text-slate-700';
  const valueColorClass = gradient ? 'text-white' : `text-${color}-600`;

  return (
    <div className={`${colorClasses[color]} rounded-2xl shadow-lg hover:shadow-xl transition-all p-6 relative overflow-hidden`}>
      {/* Background decoration */}
      {gradient && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
      )}
      
      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <h3 className={`text-sm font-medium ${gradient ? 'text-white opacity-90' : 'text-slate-600'}`}>
            {title}
          </h3>
          {Icon && (
            <div className={`p-2 rounded-lg ${gradient ? 'bg-white bg-opacity-20' : 'bg-slate-100'}`}>
              <Icon size={20} className={gradient ? 'text-white' : `text-${color}-600`} />
            </div>
          )}
        </div>
        
        <div className="flex items-end justify-between">
          <p className={`text-3xl font-bold ${gradient ? 'text-white' : valueColorClass}`}>
            {value}
          </p>
          
          {trend && (
            <div className={`flex items-center gap-1 text-sm font-medium ${
              trend > 0 ? 'text-green-400' : 'text-red-400'
            }`}>
              {trend > 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span>{Math.abs(trend)}%</span>
            </div>
          )}
        </div>
        
        {children && (
          <div className="mt-3">
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
import React from 'react';
import { Users, TrendingUp } from 'lucide-react';

const SplitSummary = ({ summary }) => {
  const totalOwed = Object.values(summary).reduce((sum, amount) => sum + amount, 0);
  const peopleCount = Object.keys(summary).length;

  return (
    <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-2xl shadow-lg p-6 mb-8">
      <div className="flex items-center gap-2 mb-6">
        <Users size={28} />
        <h3 className="text-2xl font-bold">Who Owes You</h3>
      </div>

      {peopleCount > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
            {Object.entries(summary).map(([user, amount]) => (
              <div 
                key={user} 
                className="flex justify-between items-center bg-white bg-opacity-20 backdrop-blur-sm p-4 rounded-xl hover:bg-opacity-30 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white bg-opacity-30 rounded-full flex items-center justify-center">
                    <Users size={20} />
                  </div>
                  <span className="font-semibold text-lg">{user}</span>
                </div>
                <span className="font-bold text-2xl">
                  ₹{amount.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-white border-opacity-30 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white text-opacity-90 text-sm mb-1">Total Amount Owed</p>
                <p className="text-4xl font-bold">₹{totalOwed.toLocaleString('en-IN')}</p>
              </div>
              <div className="text-right">
                <p className="text-white text-opacity-90 text-sm mb-1">People</p>
                <p className="text-4xl font-bold">{peopleCount}</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp size={40} />
          </div>
          <p className="text-xl font-semibold">All settled up! 🎉</p>
          <p className="text-white text-opacity-80 mt-2">No one owes you money right now</p>
        </div>
      )}
    </div>
  );
};

export default SplitSummary;
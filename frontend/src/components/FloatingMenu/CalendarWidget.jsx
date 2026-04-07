import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const CalendarWidget = ({ onClose }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());

  // Mark special dates (you can customize this)
  const specialDates = [
    { date: 1, label: 'New Year', color: 'text-yellow-400' },
    { date: 14, label: 'Valentine', color: 'text-pink-400' },
    { date: 26, label: 'Republic Day', color: 'text-orange-400' },
  ];

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const days = getDaysInMonth(currentMonth);
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const isToday = (day) => {
    const today = new Date();
    return day === today.getDate() &&
           currentMonth.getMonth() === today.getMonth() &&
           currentMonth.getFullYear() === today.getFullYear();
  };

  const isSelected = (day) => {
    return day === selectedDate.getDate() &&
           currentMonth.getMonth() === selectedDate.getMonth() &&
           currentMonth.getFullYear() === selectedDate.getFullYear();
  };

  const isSpecialDate = (day) => {
    return specialDates.find(sd => sd.date === day && currentMonth.getMonth() === new Date().getMonth());
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      {/* Glass Background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-emerald-600/20 backdrop-blur-md"
        onClick={onClose}
      ></div>

      {/* Calendar */}
      <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-6 w-full max-w-md border border-white/20">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-white">Calendar</h3>
          <button 
            onClick={onClose} 
            className="text-white/80 hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex justify-between items-center mb-6 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
          <button 
            onClick={prevMonth} 
            className="p-2 hover:bg-white/20 rounded-lg transition-all text-white"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="font-bold text-xl text-white">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </span>
          <button 
            onClick={nextMonth} 
            className="p-2 hover:bg-white/20 rounded-lg transition-all text-white"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-3">
          {dayNames.map(day => (
            <div key={day} className="text-center text-sm font-bold text-white/80 py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map((day, index) => {
            const special = isSpecialDate(day);
            return (
              <button
                key={index}
                onClick={() => day && setSelectedDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day))}
                className={`relative p-3 rounded-xl text-center font-semibold transition-all ${
                  day
                    ? isSelected(day)
                      ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg scale-110'
                      : isToday(day)
                      ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-lg'
                      : special
                      ? 'bg-white/20 text-white border border-white/30'
                      : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                    : ''
                }`}
                disabled={!day}
              >
                {day}
                {special && (
                  <Star className={`absolute -top-1 -right-1 ${special.color}`} size={12} fill="currentColor" />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-6 p-4 bg-gradient-to-br from-indigo-500/30 to-purple-600/30 backdrop-blur-sm rounded-xl border border-white/20 text-center">
          <p className="text-sm text-white/80 font-medium mb-1">Selected Date</p>
          <p className="font-bold text-lg text-white">
            {selectedDate.toLocaleDateString('en-IN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </p>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-3 justify-center">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-green-500 to-emerald-600"></div>
            <span className="text-xs text-white/80 font-medium">Today</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="text-yellow-400" size={12} fill="currentColor" />
            <span className="text-xs text-white/80 font-medium">Special</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarWidget;
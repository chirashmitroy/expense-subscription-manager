import React, { useState } from 'react';
import { Calculator, Calendar, Moon, Sun, Plus, PanelTopClose, PanelTopOpen } from 'lucide-react';
import CalculatorWidget from './CalculatorWidget';
import CalendarWidget from './CalendarWidget';
import QuickAddExpense from './QuickAddExpense';

const FloatingMenu = ({ onQuickAddExpense, toggleDarkMode, isDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showQuickAdd, setShowQuickAdd] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      closeAllModals();
    }
  };

  const closeAllModals = () => {
    setShowCalculator(false);
    setShowCalendar(false);
    setShowQuickAdd(false);
  };

  const openCalculator = () => {
    closeAllModals();
    setShowCalculator(true);
  };

  const openCalendar = () => {
    closeAllModals();
    setShowCalendar(true);
  };

  const openQuickAdd = () => {
    closeAllModals();
    setShowQuickAdd(true);
  };

  const menuItems = [
    {
      icon: Calculator,
      label: 'Calculator',
      gradient: 'from-blue-500 to-indigo-600',
      onClick: openCalculator
    },
    {
      icon: Calendar,
      label: 'Calendar',
      gradient: 'from-green-500 to-emerald-600',
      onClick: openCalendar
    },
    {
      icon: isDarkMode ? Sun : Moon,
      label: isDarkMode ? 'Light Mode' : 'Dark Mode',
      gradient: 'from-purple-500 to-pink-600',
      onClick: toggleDarkMode
    },
    {
      icon: Plus,
      label: 'Quick Add',
      gradient: 'from-orange-500 to-red-600',
      onClick: openQuickAdd
    }
  ];

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 backdrop-blur-sm z-40 transition-opacity"
          onClick={toggleMenu}
        ></div>
      )}

      {/* Modals */}
      {showCalculator && <CalculatorWidget onClose={() => setShowCalculator(false)} />}
      {showCalendar && <CalendarWidget onClose={() => setShowCalendar(false)} />}
      {showQuickAdd && (
        <QuickAddExpense
          onClose={() => setShowQuickAdd(false)}
          onAdd={onQuickAddExpense}
        />
      )}

      {/* Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Menu Items */}
        {isOpen && (
          <div className="absolute bottom-24 right-0 flex flex-col gap-3 mb-2">
            {menuItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 animate-fadeIn"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <span className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg text-sm font-semibold whitespace-nowrap border border-white/20">
                  {item.label}
                </span>
                <button
                  onClick={item.onClick}
                  className={`bg-gradient-to-br ${item.gradient} w-14 h-14 rounded-full shadow-xl flex items-center justify-center text-white hover:scale-110 transition-all duration-300 border-2 border-white/30`}
                >
                  <item.icon size={22} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Main Toggle Button with Glow Effect */}
        <button
          onClick={toggleMenu}
          className="glow-button w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-white transition-all duration-500"
        >
          {isOpen ? <PanelTopOpen size={28} /> : <PanelTopClose size={28} />}
        </button>
      </div>
    </>
  );
};

export default FloatingMenu;
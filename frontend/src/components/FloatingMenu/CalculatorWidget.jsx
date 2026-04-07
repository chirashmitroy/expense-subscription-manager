import React, { useState } from 'react';
import { X } from 'lucide-react';

const CalculatorWidget = ({ onClose }) => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(String(num));
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const handleOperation = (op) => {
    const value = parseFloat(display);
    if (previousValue === null) {
      setPreviousValue(value);
    } else if (operation) {
      const result = calculate(previousValue, value, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return a / b;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const result = calculate(previousValue, parseFloat(display), operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setNewNumber(false);
    }
  };

  const buttons = [
    ['7', '8', '9', '÷'],
    ['4', '5', '6', '×'],
    ['1', '2', '3', '-'],
    ['C', '0', '.', '+'],
    ['=']
  ];

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      {/* Glass Background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-600/20 backdrop-blur-md"
        onClick={onClose}
      ></div>

      {/* Calculator */}
      <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-6 w-full max-w-sm border border-white/20">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-white">Calculator</h3>
          <button 
            onClick={onClose} 
            className="text-white/80 hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/10">
          <div className="text-right text-4xl font-bold text-white overflow-hidden break-all">
            {display}
          </div>
          {operation && previousValue !== null && (
            <div className="text-right text-sm text-white/60 mt-2">
              {previousValue} {operation}
            </div>
          )}
        </div>

        <div className="space-y-3">
          {buttons.map((row, rowIndex) => (
            <div key={rowIndex} className={`grid ${row.length === 1 ? 'grid-cols-1' : 'grid-cols-4'} gap-3`}>
              {row.map((btn) => (
                <button
                  key={btn}
                  onClick={() => {
                    if (btn === 'C') handleClear();
                    else if (btn === '=') handleEquals();
                    else if (btn === '.') handleDecimal();
                    else if (['+', '-', '×', '÷'].includes(btn)) handleOperation(btn);
                    else handleNumber(btn);
                  }}
                  className={`p-4 rounded-xl font-bold text-lg backdrop-blur-sm border transition-all transform hover:scale-105 ${
                    btn === '=' 
                      ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-white/20 shadow-lg'
                      : btn === 'C'
                      ? 'bg-gradient-to-br from-red-500 to-rose-600 text-white border-white/20 shadow-lg'
                      : ['+', '-', '×', '÷'].includes(btn)
                      ? 'bg-gradient-to-br from-orange-500 to-red-600 text-white border-white/20 shadow-lg'
                      : 'bg-white/20 text-white border-white/30 hover:bg-white/30'
                  }`}
                >
                  {btn}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CalculatorWidget;
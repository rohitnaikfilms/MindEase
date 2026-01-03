
import React, { useState, useEffect } from 'react';
import { MicroAction } from '../types';

interface MicroHabitProps {
  action: MicroAction;
  onComplete: () => void;
}

const MicroHabit: React.FC<MicroHabitProps> = ({ action, onComplete }) => {
  const [timeLeft, setTimeLeft] = useState(action.durationSeconds);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let timer: number;
    if (isActive && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isFinished) {
      setIsFinished(true);
      setIsActive(false);
      setTimeout(() => onComplete(), 1500);
    }
    return () => clearInterval(timer);
  }, [isActive, timeLeft, isFinished, onComplete]);

  return (
    <div className="w-full max-w-md bg-white rounded-[40px] p-8 md:p-12 shadow-sm border border-warm-100 flex flex-col items-center text-center transition-all">
      <div className="relative mb-10">
        <div className={`w-32 h-32 rounded-full flex items-center justify-center bg-warm-100 text-5xl transition-all duration-1000 ${isActive ? 'scale-110 shadow-inner' : ''}`}>
          {action.icon}
        </div>
        {isActive && (
          <div className="absolute top-0 left-0 w-32 h-32 rounded-full border-2 border-warm-400 breathing-circle" />
        )}
      </div>

      <h3 className="text-2xl font-serif text-warm-900 mb-4">{action.title}</h3>
      <p className="text-warm-600 mb-10 leading-relaxed">{action.description}</p>

      {isFinished ? (
        <div className="text-green-600 font-medium text-lg flex items-center space-x-2 fade-in">
          <span>Well done</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
        </div>
      ) : (
        <div className="flex flex-col items-center space-y-6 w-full">
          <button
            onClick={() => setIsActive(!isActive)}
            className={`w-full py-4 rounded-full font-semibold transition-all ${
              isActive 
                ? 'bg-warm-200 text-warm-700' 
                : 'bg-warm-800 text-white hover:bg-warm-900 shadow-md'
            }`}
          >
            {isActive ? 'Pause' : 'Start'}
          </button>
          
          <div className="text-3xl font-light text-warm-400 tabular-nums">
            {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </div>
        </div>
      )}
    </div>
  );
};

export default MicroHabit;

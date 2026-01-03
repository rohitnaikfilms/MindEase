
import React, { useState } from 'react';
import { MOODS } from '../constants';
import { MoodType, MoodEntry } from '../types';
import { addMoodEntry } from '../services/storage';

interface MoodSelectorProps {
  onMoodSelected: (mood: MoodType) => void;
}

const MoodSelector: React.FC<MoodSelectorProps> = ({ onMoodSelected }) => {
  const [intensity, setIntensity] = useState(3);

  const handleSelect = (mood: MoodType) => {
    const entry: MoodEntry = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      mood,
      intensity,
    };
    addMoodEntry(entry);
    onMoodSelected(mood);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-6 text-center fade-in">
      <h1 className="text-4xl md:text-5xl font-serif mb-4 text-warm-900 leading-tight">
        How are you feeling right now?
      </h1>
      <p className="text-warm-600 mb-12 max-w-sm font-light">
        No right or wrong answers. Just a moment for you.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 w-full max-w-2xl mb-12">
        {MOODS.map((m) => (
          <button
            key={m.type}
            onClick={() => handleSelect(m.type)}
            className="flex flex-col items-center p-6 rounded-3xl transition-all duration-300 hover:scale-105 active:scale-95 bg-warm-100 hover:bg-white shadow-sm border border-warm-200"
          >
            <span className="text-4xl mb-2">{m.icon}</span>
            <span className="text-sm font-medium text-warm-800">{m.label}</span>
          </button>
        ))}
      </div>

      <div className="w-full max-w-xs space-y-4">
        <div className="flex justify-between text-xs text-warm-500 font-medium tracking-wide uppercase">
          <span>Gentle</span>
          <span>Intense</span>
        </div>
        <input
          type="range"
          min="1"
          max="5"
          step="1"
          value={intensity}
          onChange={(e) => setIntensity(parseInt(e.target.value))}
          className="w-full h-1.5 bg-warm-200 rounded-lg appearance-none cursor-pointer accent-warm-600"
        />
      </div>
    </div>
  );
};

export default MoodSelector;


import React, { useMemo } from 'react';
import { MoodEntry, MoodType } from '../types';
import { MOODS } from '../constants';

interface MoodAuraProps {
  history: MoodEntry[];
}

// Simple hash to make the aura stable across renders
const getDeterministicValue = (id: string, seed: number) => {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = ((hash << 5) - hash) + id.charCodeAt(i);
    hash |= 0;
  }
  return (Math.abs(hash + seed) % 100) / 100;
};

const MoodAura: React.FC<MoodAuraProps> = ({ history }) => {
  // Use last 8 entries for the aura to show a richer pattern
  const recentHistory = useMemo(() => history.slice(-8), [history]);
  
  if (recentHistory.length === 0) {
    return (
      <div className="w-full h-56 bg-warm-100/50 rounded-[40px] flex items-center justify-center italic text-warm-400 border-2 border-dashed border-warm-200">
        Your emotional aura will blossom here
      </div>
    );
  }

  const moodColorMap: Record<MoodType, string> = {
    'Calm': '#A8D5BA',
    'Okay': '#F0E68C',
    'Tired': '#B0C4DE',
    'Anxious': '#F4A460',
    'Low': '#D8BFD8'
  };

  return (
    <div className="relative w-full h-72 overflow-hidden rounded-[40px] bg-white shadow-sm border border-warm-100 group">
      {/* Background soft glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-warm-50 to-white opacity-50" />
      
      {/* The Aura - Watercolor style blobs */}
      <div className="absolute inset-0 opacity-40 blur-[40px] md:blur-[60px] flex items-center justify-center">
        {recentHistory.map((entry, i) => {
          const xPos = getDeterministicValue(entry.id, 100);
          const yPos = getDeterministicValue(entry.id, 200);
          const sizeMod = getDeterministicValue(entry.id, 300);
          
          return (
            <div
              key={entry.id}
              className="absolute rounded-full transition-all duration-[4000ms] ease-in-out mix-blend-multiply"
              style={{
                width: `${25 + (entry.intensity * 12) + (sizeMod * 10)}%`,
                height: `${25 + (entry.intensity * 12) + (sizeMod * 10)}%`,
                backgroundColor: moodColorMap[entry.mood],
                left: `${(xPos * 60) + 10 + (i * 2)}%`,
                top: `${(yPos * 40) + 10}%`,
                opacity: 0.6 + (entry.intensity * 0.08),
                transform: `scale(${1 + (sizeMod * 0.2)}) rotate(${sizeMod * 360}deg)`,
              }}
            />
          );
        })}
      </div>
      
      {/* Overlay details */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/60 pointer-events-none" />
      
      <div className="absolute bottom-6 left-8 right-8 flex justify-between items-end">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-warm-500 mb-1.5">Mood Aura</span>
          <p className="text-xs text-warm-400 font-light max-w-[200px] leading-relaxed">
            The abstract colors of your last few check-ins, blending together.
          </p>
        </div>
        <div className="flex -space-x-1.5">
          {recentHistory.map((entry, i) => (
             <div 
               key={i} 
               title={`${entry.mood} (${entry.intensity})`}
               className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-sm shadow-sm border border-warm-50 transition-transform hover:scale-110 hover:z-10"
             >
               {MOODS.find(m => m.type === entry.mood)?.icon}
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MoodAura;

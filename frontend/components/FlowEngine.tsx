
import React, { useState, useEffect } from 'react';
import { MoodType, MicroAction } from '../types';
import { MICRO_ACTIONS } from '../constants';
import MicroHabit from './MicroHabit';

interface FlowEngineProps {
  mood: MoodType;
  onNavigateToJournal: () => void;
  onNavigateToSleep: () => void;
}

const FlowEngine: React.FC<FlowEngineProps> = ({ mood, onNavigateToJournal, onNavigateToSleep }) => {
  const [currentAction, setCurrentAction] = useState<MicroAction | null>(null);
  const [actionStep, setActionStep] = useState(0);

  useEffect(() => {
    const affinityActions = MICRO_ACTIONS.filter((a) => a.moodAffinity.includes(mood));
    const randomAction = affinityActions[Math.floor(Math.random() * affinityActions.length)];
    setCurrentAction(randomAction || MICRO_ACTIONS[0]);
  }, [mood]);

  const handleActionComplete = () => {
    setActionStep(1); // Move to reflection/next suggestion
  };

  if (actionStep === 0 && currentAction) {
    return (
      <div className="fade-in px-6 py-12 flex flex-col items-center">
        <span className="bg-warm-200 text-warm-600 text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full mb-6">
          Suggested for your {mood.toLowerCase()} mood
        </span>
        <MicroHabit action={currentAction} onComplete={handleActionComplete} />
      </div>
    );
  }

  return (
    <div className="fade-in px-6 py-12 max-w-lg mx-auto text-center">
      <h2 className="text-3xl font-serif mb-8 text-warm-900">Great work. <br/>What feels right next?</h2>
      
      <div className="space-y-4">
        <button 
          onClick={onNavigateToJournal}
          className="w-full p-6 bg-white border border-warm-200 rounded-3xl text-left flex items-center justify-between hover:border-warm-400 transition-all shadow-sm group"
        >
          <div>
            <h3 className="font-semibold text-warm-900">Reflect in Journal</h3>
            <p className="text-sm text-warm-500">Put your thoughts into words.</p>
          </div>
          <span className="text-2xl group-hover:translate-x-1 transition-transform">✍️</span>
        </button>

        <button 
          onClick={onNavigateToSleep}
          className="w-full p-6 bg-night text-white rounded-3xl text-left flex items-center justify-between hover:bg-night-soft transition-all shadow-lg group"
        >
          <div>
            <h3 className="font-semibold">Wind Down for Sleep</h3>
            <p className="text-sm text-warm-400">Dim the lights and prepare for rest.</p>
          </div>
          <span className="text-2xl group-hover:translate-y-1 transition-transform">🌙</span>
        </button>

        <button 
          onClick={() => setActionStep(0)}
          className="w-full p-6 bg-warm-100 text-warm-800 rounded-3xl text-center font-medium hover:bg-warm-200 transition-all"
        >
          Another small action
        </button>
      </div>
    </div>
  );
};

export default FlowEngine;

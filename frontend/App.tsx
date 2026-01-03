
import React, { useState, useEffect } from 'react';
import { MoodType, UserState } from './types';
import { loadState } from './services/storage';
import MoodSelector from './components/MoodSelector';
import FlowEngine from './components/FlowEngine';
import Journal from './components/Journal';
import SleepMode from './components/SleepMode';
import Insights from './components/Insights';
import Settings from './components/Settings';
import ReminderService from './components/ReminderService';

type ViewState = 'check-in' | 'flow' | 'journal' | 'sleep' | 'insights' | 'settings';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('check-in');
  const [currentMood, setCurrentMood] = useState<MoodType | null>(null);

  useEffect(() => {
    const saved = loadState();
    if (saved.currentMood) {
      // Logic could go here to reset mood if it's a new day, 
      // but for this MVP we start fresh with check-in each session.
    }
  }, []);

  const handleMoodSelected = (mood: MoodType) => {
    setCurrentMood(mood);
    setView('flow');
  };

  const renderView = () => {
    switch (view) {
      case 'check-in':
        return <MoodSelector onMoodSelected={handleMoodSelected} />;
      case 'flow':
        return currentMood ? (
          <FlowEngine 
            mood={currentMood} 
            onNavigateToJournal={() => setView('journal')}
            onNavigateToSleep={() => setView('sleep')}
          />
        ) : null;
      case 'journal':
        return currentMood ? (
          <Journal mood={currentMood} onBack={() => setView('flow')} />
        ) : null;
      case 'sleep':
        return <SleepMode onExit={() => setView('check-in')} />;
      case 'insights':
        return <Insights onBack={() => setView('check-in')} onGoToSettings={() => setView('settings')} />;
      case 'settings':
        return <Settings onBack={() => setView('check-in')} />;
      default:
        return <MoodSelector onMoodSelected={handleMoodSelected} />;
    }
  };

  return (
    <div className="min-h-screen bg-warm-50 flex flex-col transition-colors duration-1000">
      <ReminderService />
      
      {/* Top Navigation Bar */}
      <nav className="flex items-center justify-between px-6 py-4 md:py-8 max-w-5xl mx-auto w-full z-10">
        <div 
          onClick={() => setView('check-in')}
          className="cursor-pointer group flex items-center space-x-2"
        >
          <div className="w-8 h-8 rounded-full bg-warm-800 flex items-center justify-center transition-transform group-hover:rotate-12">
             <span className="text-white text-xs">SF</span>
          </div>
          <span className="font-serif text-xl tracking-tight text-warm-900 group-hover:text-warm-600 transition-colors">Serenity</span>
        </div>

        <div className="flex items-center space-x-2">
          <button 
            onClick={() => setView('insights')}
            className={`px-4 py-2 rounded-full text-sm transition-all ${view === 'insights' ? 'bg-warm-800 text-white shadow-sm' : 'text-warm-500 hover:bg-warm-100'}`}
          >
            Journey
          </button>
          <button 
            onClick={() => setView('settings')}
            className={`p-2 rounded-full transition-all ${view === 'settings' ? 'bg-warm-800 text-white shadow-sm' : 'text-warm-400 hover:bg-warm-100 hover:text-warm-600'}`}
            aria-label="Settings"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow w-full max-w-5xl mx-auto flex flex-col items-center">
        {renderView()}
      </main>

      {/* Bottom Footer / Tip */}
      <footer className="py-12 px-6 text-center text-warm-300 text-[10px] font-medium tracking-[0.2em] uppercase">
        {view === 'check-in' && "You're safe here"}
        {view === 'flow' && "Take your time"}
        {view === 'journal' && "Breathe as you write"}
        {view === 'insights' && "Your journey, step by step"}
        {view === 'settings' && "Your preferences"}
      </footer>
    </div>
  );
};

export default App;


import React, { useState, useEffect } from 'react';

interface SleepModeProps {
  onExit: () => void;
}

const SleepMode: React.FC<SleepModeProps> = ({ onExit }) => {
  const [step, setStep] = useState(0);

  const steps = [
    { text: "Take a deep breath. Let the screen's warmth fill your space.", action: "Next" },
    { text: "Notice any tension in your shoulders. Gently let it go.", action: "I've loosened up" },
    { text: "You've done enough for today. Tomorrow is a new beginning.", action: "Quiet the mind" },
    { text: "Now, put your phone down and close your eyes. Goodnight.", action: "Exit Sleep Mode" },
  ];

  return (
    <div className="fixed inset-0 bg-night text-warm-100 transition-colors duration-[5000ms] flex flex-col items-center justify-center p-8 z-50">
      <div className="max-w-xs text-center fade-in">
        <div className="w-16 h-16 bg-warm-800/20 rounded-full flex items-center justify-center mx-auto mb-12 animate-pulse">
           <span className="text-3xl">🌙</span>
        </div>
        
        <p className="text-xl md:text-2xl font-serif leading-relaxed mb-16 h-32 flex items-center justify-center">
          {steps[step].text}
        </p>

        <button
          onClick={() => step === steps.length - 1 ? onExit() : setStep(step + 1)}
          className="px-12 py-4 bg-warm-100 text-night rounded-full font-medium hover:bg-white transition-all shadow-xl active:scale-95"
        >
          {steps[step].action}
        </button>
      </div>

      <div className="absolute bottom-12 flex space-x-2">
        {steps.map((_, i) => (
          <div 
            key={i} 
            className={`w-1.5 h-1.5 rounded-full transition-all duration-700 ${i === step ? 'bg-warm-400 scale-125' : 'bg-warm-800'}`} 
          />
        ))}
      </div>
    </div>
  );
};

export default SleepMode;

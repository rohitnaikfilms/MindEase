
import React, { useState, useEffect } from 'react';
import { MoodType } from '../types';
import { generateReflection, getMoodPrompt } from '../services/gemini';
import { addJournalEntry } from '../services/storage';

interface JournalProps {
  mood: MoodType;
  onBack: () => void;
}

const Journal: React.FC<JournalProps> = ({ mood, onBack }) => {
  const [content, setContent] = useState('');
  const [prompt, setPrompt] = useState('How are you feeling right now?');
  const [isSaving, setIsSaving] = useState(false);
  const [reflection, setReflection] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrompt = async () => {
      const p = await getMoodPrompt(mood);
      setPrompt(p);
    };
    fetchPrompt();
  }, [mood]);

  const handleSave = async () => {
    if (!content.trim()) return;
    setIsSaving(true);
    
    const aiReflection = await generateReflection(content);
    setReflection(aiReflection);

    addJournalEntry({
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      content,
      moodType: mood,
      aiSummary: aiReflection,
      isVoice: false
    });
    
    setIsSaving(false);
  };

  if (reflection) {
    return (
      <div className="fade-in max-w-lg mx-auto px-6 py-12 text-center">
        <h2 className="text-3xl font-serif mb-6 text-warm-900">A soft reflection</h2>
        <div className="p-8 bg-white rounded-[40px] shadow-sm border border-warm-100 italic text-warm-700 leading-relaxed mb-10">
          "{reflection}"
        </div>
        <button 
          onClick={onBack}
          className="px-10 py-4 bg-warm-800 text-white rounded-full font-medium shadow-lg hover:bg-warm-900 transition-all"
        >
          Back to Flow
        </button>
      </div>
    );
  }

  return (
    <div className="fade-in max-w-2xl mx-auto px-6 py-8 flex flex-col min-h-[80vh]">
      <div className="flex justify-between items-center mb-8">
        <button onClick={onBack} className="text-warm-500 hover:text-warm-800 transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </button>
        <span className="bg-warm-100 text-warm-600 px-4 py-1 rounded-full text-sm font-medium">Journaling: {mood}</span>
        <div className="w-6" />
      </div>

      <h2 className="text-2xl font-serif text-warm-900 mb-6 leading-tight">{prompt}</h2>
      
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Start writing..."
        className="flex-grow w-full p-8 rounded-[40px] bg-white border border-warm-200 focus:outline-none focus:ring-2 focus:ring-warm-400 text-warm-800 leading-relaxed resize-none shadow-sm placeholder-warm-300"
      />

      <div className="mt-8 flex items-center justify-between gap-4">
        <button className="p-4 rounded-full bg-warm-100 text-warm-600 hover:bg-warm-200 transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
        </button>
        
        <button
          onClick={handleSave}
          disabled={!content.trim() || isSaving}
          className={`flex-grow py-4 rounded-full font-semibold transition-all ${
            !content.trim() || isSaving 
              ? 'bg-warm-200 text-warm-400 cursor-not-allowed' 
              : 'bg-warm-800 text-white hover:bg-warm-900 shadow-md'
          }`}
        >
          {isSaving ? 'Reflecting...' : 'Finish Reflection'}
        </button>
      </div>
    </div>
  );
};

export default Journal;


import React, { useState, useEffect } from 'react';
import { loadState, updateSettings } from '../services/storage';
import { MOODS } from '../constants';
import { generateWeeklyReflectionSummary } from '../services/gemini';
import MoodAura from './MoodAura';
import { MoodType } from '../types';

const Insights: React.FC<{ onBack: () => void; onGoToSettings: () => void }> = ({ onBack, onGoToSettings }) => {
  const [state, setState] = useState(loadState());
  const [weeklySummary, setWeeklySummary] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const { history, journal, settings } = state;

  const moodCounts = history.reduce((acc: Record<string, number>, curr) => {
    const moodKey = String(curr.mood);
    acc[moodKey] = (Number(acc[moodKey]) || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sortedMoods = Object.entries(moodCounts).sort((a, b) => (b[1] as number) - (a[1] as number));

  const toggleWeeklyAI = () => {
    const newVal = !settings.aiWeeklyOptIn;
    updateSettings({ aiWeeklyOptIn: newVal });
    setState(loadState());
  };

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    const recentEntries = journal.filter(e => (Date.now() - e.timestamp) < 14 * 24 * 60 * 60 * 1000);
    const summary = await generateWeeklyReflectionSummary(recentEntries);
    setWeeklySummary(summary);
    setIsGenerating(false);
  };

  return (
    <div className="fade-in max-w-2xl mx-auto px-6 py-12 pb-24">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center">
          <button onClick={onBack} className="mr-4 text-warm-400 hover:text-warm-800 transition-all p-2 rounded-full hover:bg-warm-100">
             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
          </button>
          <h1 className="text-3xl font-serif text-warm-900">Your Journey</h1>
        </div>
      </div>

      <div className="space-y-12">
        {settings.showMoodTrend ? (
          <section className="fade-in group relative">
             <MoodAura history={history} />
             <button 
                onClick={onGoToSettings}
                className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-white/80 backdrop-blur-sm rounded-full text-warm-400 hover:text-warm-700 shadow-sm"
                title="Aura Settings"
             >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /></svg>
             </button>
          </section>
        ) : (
          <section className="text-center p-8 border-2 border-dashed border-warm-200 rounded-[40px] text-warm-400">
            <p className="text-sm italic mb-4">Mood Aura is hidden.</p>
            <button onClick={onGoToSettings} className="text-xs text-warm-600 font-semibold underline">Enable it in Settings</button>
          </section>
        )}

        <section className="bg-white p-8 rounded-[40px] border border-warm-100 shadow-sm">
          <h2 className="text-lg font-semibold text-warm-800 mb-6">Moods Observed</h2>
          <div className="space-y-6">
            {sortedMoods.length > 0 ? (
              sortedMoods.map(([mood, count]) => {
                const moodData = MOODS.find(m => m.type === (mood as MoodType));
                const totalEntriesCount = history.length || 1;
                const percentage = ((count as number) / totalEntriesCount) * 100;
                return (
                  <div key={mood} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="flex items-center">
                        <span className="mr-2">{moodData?.icon}</span>
                        {mood}
                      </span>
                      <span className="text-warm-400 font-medium">{count} times</span>
                    </div>
                    <div className="w-full h-2 bg-warm-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${moodData?.color} opacity-70 transition-all duration-1000`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-warm-400 italic">Start tracking your mood to see patterns.</p>
            )}
          </div>
        </section>

        {/* AI Weekly Reflection Summary */}
        <section className="bg-warm-900 text-warm-100 p-8 rounded-[40px] shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-serif">Weekly Synthesis</h2>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.aiWeeklyOptIn} onChange={toggleWeeklyAI} className="sr-only peer" />
              <div className="w-11 h-6 bg-warm-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-warm-500"></div>
            </label>
          </div>

          {!settings.aiWeeklyOptIn ? (
            <div className="text-sm text-warm-300 space-y-4">
              <p>Turn on weekly AI summaries to see gentle themes from your reflections.</p>
              <div className="bg-warm-800/50 p-4 rounded-2xl text-[11px] leading-relaxed">
                <p className="font-bold mb-1 uppercase tracking-wider">Note on Privacy</p>
                This uses Gemini AI to mirror themes. It is for self-reflection and not medical advice.
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {weeklySummary ? (
                <div className="text-warm-100 leading-relaxed space-y-4 fade-in">
                  <div className="whitespace-pre-wrap italic opacity-90">
                    {weeklySummary}
                  </div>
                  <button 
                    onClick={() => setWeeklySummary(null)}
                    className="text-xs text-warm-400 hover:text-warm-100 transition-colors"
                  >
                    Refresh summary
                  </button>
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-sm text-warm-300 mb-6 italic">Review themes from the past 7 days.</p>
                  <button
                    onClick={handleGenerateSummary}
                    disabled={isGenerating || journal.length === 0}
                    className="px-8 py-3 bg-warm-100 text-warm-900 rounded-full font-semibold hover:bg-white transition-all disabled:opacity-50"
                  >
                    {isGenerating ? 'Synthesizing...' : 'Generate Reflection'}
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        <section>
          <div className="flex justify-between items-center mb-6 px-2">
             <h2 className="text-lg font-semibold text-warm-800">Recent Reflections</h2>
          </div>
          <div className="space-y-4">
            {journal.slice(0, 5).map((entry) => (
              <div key={entry.id} className="bg-white p-6 rounded-[30px] border border-warm-100 shadow-sm transition-transform hover:scale-[1.01]">
                <p className="text-[10px] text-warm-400 font-bold uppercase tracking-wider mb-2">
                  {new Date(entry.timestamp).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                </p>
                <p className="text-warm-800 italic leading-relaxed mb-4">"{entry.content}"</p>
                {entry.aiSummary && (
                  <div className="mt-4 pt-4 border-t border-warm-100 flex items-start space-x-3">
                    <span className="text-xs mt-0.5 opacity-50">✨</span>
                    <p className="text-sm text-warm-500 leading-relaxed font-light italic">{entry.aiSummary}</p>
                  </div>
                )}
              </div>
            ))}
            {journal.length === 0 && (
              <p className="text-warm-400 italic px-2">Your journal entries will appear here.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Insights;

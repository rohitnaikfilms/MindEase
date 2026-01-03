
import React, { useState } from 'react';
import { loadState, updateSettings, updateReminderSettings } from '../services/storage';

interface SettingsProps {
  onBack: () => void;
}

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const Settings: React.FC<SettingsProps> = ({ onBack }) => {
  const [state, setState] = useState(loadState());
  const { settings } = state;

  const handleToggleMoodTrend = () => {
    const newVal = !settings.showMoodTrend;
    updateSettings({ showMoodTrend: newVal });
    setState(loadState());
  };

  const handleToggleAIOptIn = () => {
    const newVal = !settings.aiOptIn;
    updateSettings({ aiOptIn: newVal });
    setState(loadState());
  };

  const handleToggleReminders = async () => {
    const newVal = !settings.reminders.enabled;
    
    if (newVal && "Notification" in window) {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        alert("To receive gentle reminders, please enable notifications in your browser.");
      }
    }

    updateReminderSettings({ enabled: newVal });
    setState(loadState());
  };

  const handleUpdateTime = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateReminderSettings({ preferredTime: e.target.value });
    setState(loadState());
  };

  const toggleSilentDay = (dayIndex: number) => {
    const silentDays = [...settings.reminders.silentDays];
    const index = silentDays.indexOf(dayIndex);
    if (index > -1) {
      silentDays.splice(index, 1);
    } else {
      silentDays.push(dayIndex);
    }
    updateReminderSettings({ silentDays });
    setState(loadState());
  };

  const clearAllData = () => {
    if (confirm("Are you sure? This will delete all your moods and journal entries forever.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="fade-in max-w-2xl mx-auto px-6 py-12 w-full">
      <div className="flex items-center mb-10">
        <button onClick={onBack} className="mr-4 text-warm-400 hover:text-warm-800 transition-all p-2 rounded-full hover:bg-warm-100">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
        </button>
        <h1 className="text-3xl font-serif text-warm-900">Settings</h1>
      </div>

      <div className="space-y-6">
        <section className="bg-white rounded-[32px] p-6 shadow-sm border border-warm-100">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-warm-400 mb-6 px-2">Reminders</h2>
          
          <div className="flex items-center justify-between p-2 mb-4">
            <div>
              <h3 className="font-medium text-warm-900">Gentle Invitations</h3>
              <p className="text-xs text-warm-500 mt-1">Receive at most one invitational check-in per day.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.reminders.enabled} onChange={handleToggleReminders} className="sr-only peer" />
              <div className="w-11 h-6 bg-warm-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-warm-800"></div>
            </label>
          </div>

          {settings.reminders.enabled && (
            <div className="mt-6 space-y-6 border-t border-warm-50 pt-6 px-2 fade-in">
              <div className="flex items-center justify-between">
                <span className="text-sm text-warm-700">Preferred Time</span>
                <input 
                  type="time" 
                  value={settings.reminders.preferredTime}
                  onChange={handleUpdateTime}
                  className="bg-warm-50 border border-warm-200 rounded-lg px-3 py-1 text-sm focus:ring-1 focus:ring-warm-400 outline-none"
                />
              </div>

              <div>
                <span className="text-sm text-warm-700 block mb-3">Silent Days (No interruptions)</span>
                <div className="flex justify-between">
                  {DAYS.map((day, i) => {
                    const isSilent = settings.reminders.silentDays.includes(i);
                    return (
                      <button
                        key={day}
                        onClick={() => toggleSilentDay(i)}
                        className={`w-9 h-9 rounded-full text-[10px] font-bold transition-all border ${
                          isSilent 
                            ? 'bg-warm-800 border-warm-800 text-white' 
                            : 'bg-warm-50 border-warm-100 text-warm-400 hover:border-warm-300'
                        }`}
                      >
                        {day[0]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="bg-white rounded-[32px] p-6 shadow-sm border border-warm-100">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-warm-400 mb-6 px-2">Visuals</h2>
          
          <div className="flex items-center justify-between p-2">
            <div>
              <h3 className="font-medium text-warm-900">Mood Aura Visualization</h3>
              <p className="text-xs text-warm-500 mt-1">Abstract colored patterns based on your mood history.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.showMoodTrend} onChange={handleToggleMoodTrend} className="sr-only peer" />
              <div className="w-11 h-6 bg-warm-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-warm-800"></div>
            </label>
          </div>
        </section>

        <section className="bg-white rounded-[32px] p-6 shadow-sm border border-warm-100">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-warm-400 mb-6 px-2">AI & Intelligence</h2>
          
          <div className="flex items-center justify-between p-2">
            <div>
              <h3 className="font-medium text-warm-900">Daily Mirror Reflection</h3>
              <p className="text-xs text-warm-500 mt-1">Receive a soft AI-generated response after journaling.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={settings.aiOptIn} onChange={handleToggleAIOptIn} className="sr-only peer" />
              <div className="w-11 h-6 bg-warm-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-warm-800"></div>
            </label>
          </div>
        </section>

        <section className="bg-white rounded-[32px] p-6 shadow-sm border border-warm-100">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-warm-400 mb-6 px-2">Privacy & Data</h2>
          
          <button 
            onClick={clearAllData}
            className="w-full text-left p-2 group"
          >
            <h3 className="font-medium text-red-600 group-hover:text-red-800 transition-colors">Clear all local data</h3>
            <p className="text-xs text-warm-500 mt-1">Permanently remove all history from this device.</p>
          </button>
        </section>

        <div className="px-6 text-center">
            <p className="text-[10px] text-warm-300 uppercase tracking-widest font-medium">Serenity Flow v1.0 • Offline-first</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;


import { UserState, MoodEntry, JournalEntry } from '../types';

const STORAGE_KEY = 'serenity_flow_data';

const DEFAULT_STATE: UserState = {
  currentMood: null,
  history: [],
  journal: [],
  completedActions: [],
  settings: {
    darkMode: false,
    voiceEnabled: false,
    aiOptIn: true,
    aiWeeklyOptIn: false,
    showMoodTrend: true,
    reminders: {
      enabled: false,
      preferredTime: "09:00",
      silentDays: [],
      lastNotificationDate: null,
    },
  },
};

export const saveState = (state: UserState) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const loadState = (): UserState => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return DEFAULT_STATE;
  try {
    const parsed = JSON.parse(saved);
    // Deep merge settings to ensure new fields are present
    return {
      ...DEFAULT_STATE,
      ...parsed,
      settings: { 
        ...DEFAULT_STATE.settings, 
        ...parsed.settings,
        reminders: {
          ...DEFAULT_STATE.settings.reminders,
          ...(parsed.settings?.reminders || {})
        }
      }
    };
  } catch {
    return DEFAULT_STATE;
  }
};

export const updateSettings = (settings: Partial<UserState['settings']>) => {
  const state = loadState();
  state.settings = { ...state.settings, ...settings };
  saveState(state);
};

export const updateReminderSettings = (reminders: Partial<UserState['settings']['reminders']>) => {
  const state = loadState();
  state.settings.reminders = { ...state.settings.reminders, ...reminders };
  saveState(state);
};

export const addMoodEntry = (entry: MoodEntry) => {
  const state = loadState();
  state.history.push(entry);
  state.currentMood = entry.mood;
  saveState(state);
};

export const addJournalEntry = (entry: JournalEntry) => {
  const state = loadState();
  state.journal.unshift(entry);
  saveState(state);
};

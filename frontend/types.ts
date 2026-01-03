
export type MoodType = 'Calm' | 'Okay' | 'Tired' | 'Anxious' | 'Low';

export interface MoodEntry {
  id: string;
  timestamp: number;
  mood: MoodType;
  intensity: number; // 1-5
}

export interface JournalEntry {
  id: string;
  timestamp: number;
  content: string;
  moodType: MoodType;
  aiSummary?: string;
  isVoice: boolean;
}

export interface MicroAction {
  id: string;
  title: string;
  description: string;
  durationSeconds: number;
  icon: string;
  moodAffinity: MoodType[];
}

export interface UserState {
  currentMood: MoodType | null;
  history: MoodEntry[];
  journal: JournalEntry[];
  completedActions: string[];
  settings: {
    darkMode: boolean;
    voiceEnabled: boolean;
    aiOptIn: boolean;
    aiWeeklyOptIn: boolean;
    showMoodTrend: boolean;
    reminders: {
      enabled: boolean;
      preferredTime: string; // "HH:mm"
      silentDays: number[]; // 0-6 (Sun-Sat)
      lastNotificationDate: string | null; // "YYYY-MM-DD"
    };
  };
}

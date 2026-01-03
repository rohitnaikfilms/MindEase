
import React, { useEffect, useState } from 'react';
import { loadState, updateReminderSettings } from '../services/storage';

const INVITATIONS = [
  "Take a small moment for yourself?",
  "How is your heart feeling today?",
  "A quiet space for peace awaits.",
  "Would you like to breathe with me?",
  "Checking in on your well-being.",
  "Softly inviting you to reflect.",
];

const ReminderService: React.FC = () => {
  const [showInAppReminder, setShowInAppReminder] = useState(false);
  const [invitationText, setInvitationText] = useState("");

  useEffect(() => {
    const checkReminders = () => {
      const state = loadState();
      const { reminders } = state.settings;

      if (!reminders.enabled) return;

      const now = new Date();
      const todayStr = now.toISOString().split('T')[0];
      const currentDay = now.getDay();

      // Rule: Never more than one per day
      if (reminders.lastNotificationDate === todayStr) return;

      // Rule: Silent days mode
      if (reminders.silentDays.includes(currentDay)) return;

      // Logic: Adaptive/Gentle check
      // For this implementation, we check if the preferred time has passed
      const [prefHour, prefMin] = reminders.preferredTime.split(':').map(Number);
      const scheduledTime = new Date();
      scheduledTime.setHours(prefHour, prefMin, 0, 0);

      if (now >= scheduledTime) {
        triggerReminder(todayStr);
      }
    };

    const triggerReminder = (dateStr: string) => {
      const text = INVITATIONS[Math.floor(Math.random() * INVITATIONS.length)];
      setInvitationText(text);

      // Try browser notification first if permitted
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Serenity Flow", {
          body: text,
          icon: "/favicon.ico", // Placeholder
        });
        updateReminderSettings({ lastNotificationDate: dateStr });
      } else {
        // Fallback to in-app gentle invitation
        setShowInAppReminder(true);
        updateReminderSettings({ lastNotificationDate: dateStr });
      }
    };

    // Check periodically or on load
    checkReminders();
    const interval = setInterval(checkReminders, 1000 * 60 * 15); // Check every 15 mins
    return () => clearInterval(interval);
  }, []);

  if (!showInAppReminder) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-sm fade-in">
      <div className="bg-warm-900 text-warm-50 p-6 rounded-[32px] shadow-2xl flex items-center justify-between border border-warm-800">
        <div className="flex-1 mr-4">
          <p className="text-sm font-medium leading-relaxed">{invitationText}</p>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={() => setShowInAppReminder(false)}
            className="p-2 text-warm-400 hover:text-warm-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReminderService;

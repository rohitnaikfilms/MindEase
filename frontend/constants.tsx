
import React from 'react';
import { MoodType, MicroAction } from './types';

export const MOODS: { type: MoodType; label: string; icon: string; color: string }[] = [
  { type: 'Calm', label: 'Calm', icon: '✨', color: 'bg-mood-calm' },
  { type: 'Okay', label: 'Okay', icon: '🙂', color: 'bg-mood-okay' },
  { type: 'Tired', label: 'Tired', icon: '☁️', color: 'bg-mood-tired' },
  { type: 'Anxious', label: 'Anxious', icon: '🌊', color: 'bg-mood-anxious' },
  { type: 'Low', label: 'Low', icon: '🌿', color: 'bg-mood-low' },
];

export const MICRO_ACTIONS: MicroAction[] = [
  {
    id: 'breath-1',
    title: '3 Deep Breaths',
    description: 'Inhale for 4, hold for 4, exhale for 4.',
    durationSeconds: 45,
    icon: '🌬️',
    moodAffinity: ['Anxious', 'Low', 'Tired'],
  },
  {
    id: 'water-1',
    title: 'Mindful Sip',
    description: 'Drink a glass of water slowly, feeling the temperature.',
    durationSeconds: 30,
    icon: '💧',
    moodAffinity: ['Tired', 'Okay', 'Calm'],
  },
  {
    id: 'stretch-1',
    title: 'Neck Roll',
    description: 'Gently roll your neck from side to side 3 times.',
    durationSeconds: 60,
    icon: '🧘',
    moodAffinity: ['Tired', 'Low', 'Anxious'],
  },
  {
    id: 'window-1',
    title: 'Look Outward',
    description: 'Focus on something far away through a window for 30 seconds.',
    durationSeconds: 30,
    icon: '🪟',
    moodAffinity: ['Anxious', 'Calm', 'Okay'],
  },
  {
    id: 'ground-1',
    title: 'Five Senses',
    description: 'Name 3 things you can see and 2 you can touch right now.',
    durationSeconds: 90,
    icon: '📍',
    moodAffinity: ['Anxious', 'Low'],
  },
];

import confetti from 'canvas-confetti';
import { soundManager } from './sound';

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  icon: string; // Emoji
  category: 'streak' | 'xp' | 'mastery' | 'quiz' | 'secret';
}

export const BADGES: BadgeDefinition[] = [
  {
    id: 'first_action',
    title: 'Erster Schritt',
    description: 'Erste Lerneinheit, Karteikarte oder Aufgabe absolviert.',
    icon: '🌱',
    category: 'mastery',
  },
  {
    id: 'streak_3',
    title: 'Am Ball bleiben',
    description: '3 Tage in Folge gelernt – der Duolingo-Effekt!',
    icon: '🔥',
    category: 'streak',
  },
  {
    id: 'streak_7',
    title: 'Wochenkrieger',
    description: 'Eine ganze Woche ununterbrochener Lern-Streak.',
    icon: '⚡',
    category: 'streak',
  },
  {
    id: 'daily_goal_1',
    title: 'Tagesziel erreicht',
    description: 'Dein erstes Tagesziel (z. B. 100 XP) vollständig gemeistert.',
    icon: '🎯',
    category: 'xp',
  },
  {
    id: 'xp_500',
    title: 'Wissensdurst',
    description: '500 Erfahrungspunkte gesammelt.',
    icon: '⭐',
    category: 'xp',
  },
  {
    id: 'xp_2000',
    title: 'Klausur-Profi',
    description: '2.000 Erfahrungspunkte gesammelt.',
    icon: '🏆',
    category: 'xp',
  },
  {
    id: 'perfect_quiz',
    title: 'Fehlerfrei',
    description: 'Ein Quiz mit 100% richtiger Quote im ersten Anlauf abgeschlossen.',
    icon: '💎',
    category: 'quiz',
  },
  {
    id: 'math_master',
    title: 'Formel-Dompteur',
    description: 'Erste knifflige Mathe-Aufgabe komplett ohne Hilfe gelöst.',
    icon: '🧠',
    category: 'mastery',
  },
  {
    id: 'night_owl',
    title: 'Nachteule',
    description: 'Nach 23:00 Uhr noch produktiv für die 1,0 gearbeitet.',
    icon: '🦉',
    category: 'secret',
  },
  {
    id: 'first_topic_complete',
    title: 'Erstes Thema gemeistert',
    description: 'Ein komplettes Prüfungsthema auf Status „Gelernt“ gesetzt.',
    icon: '🎓',
    category: 'mastery',
  },
];

export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextLevelXp: number;
  progressPercent: number;
}

export const LEVEL_TIERS = [
  { level: 1, title: 'Ersti', minXp: 0, nextXp: 100 },
  { level: 2, title: 'Campus-Forscher', minXp: 100, nextXp: 300 },
  { level: 3, title: 'Bibliotheks-Stammgast', minXp: 300, nextXp: 700 },
  { level: 4, title: 'Klausur-Stratege', minXp: 700, nextXp: 1400 },
  { level: 5, title: 'Klausur-Profi', minXp: 1400, nextXp: 2500 },
  { level: 6, title: '1,0-Maschine', minXp: 2500, nextXp: 5000 },
  { level: 7, title: 'Legende der Fakultät', minXp: 5000, nextXp: 10000 },
];

export function calculateLevel(xp: number): LevelInfo {
  let currentTier = LEVEL_TIERS[0];
  for (let i = LEVEL_TIERS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_TIERS[i].minXp) {
      currentTier = LEVEL_TIERS[i];
      break;
    }
  }

  const range = currentTier.nextXp - currentTier.minXp;
  const currentInRange = Math.max(0, xp - currentTier.minXp);
  const progressPercent = Math.min(100, Math.round((currentInRange / range) * 100));

  return {
    level: currentTier.level,
    title: currentTier.title,
    minXp: currentTier.minXp,
    nextLevelXp: currentTier.nextXp,
    progressPercent,
  };
}

export function triggerConfetti() {
  try {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#3b82f6'],
    });
  } catch {
    // Canvas confetti fallback
  }
}

export function triggerSuperConfetti() {
  try {
    const end = Date.now() + 1000;
    const colors = ['#6366f1', '#10b981', '#f59e0b', '#ec4899'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  } catch {
    // Fallback
  }
}

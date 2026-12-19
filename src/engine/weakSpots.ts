import { LanguageProgress, WeakSpotRecord, WeakSpotSource } from '../types';
import { stripAccents, todayKey } from './text';

export interface WeakSpotEntry extends WeakSpotRecord {
  key: string;
}

export function weakSpotKey(target: string): string {
  const norm = stripAccents(target);
  return norm || target.trim().toLowerCase();
}

export function recordWeakSpot(
  progress: LanguageProgress,
  item: { target: string; english: string; source: WeakSpotSource }
): LanguageProgress {
  const target = item.target.trim();
  const english = item.english.trim();
  if (!target || !english) return progress;
  const key = weakSpotKey(target);
  const existingMap = progress.weakSpots || {};
  const prev = existingMap[key];
  const nextRec: WeakSpotRecord = {
    target: prev?.target || target,
    english: prev?.english || english,
    misses: (prev?.misses ?? 0) + 1,
    streak: 0,
    lastMissed: todayKey(),
    source: item.source,
    cleared: false
  };
  return {
    ...progress,
    weakSpots: {
      ...existingMap,
      [key]: nextRec
    }
  };
}

export function recordWeakSpotAttempt(
  progress: LanguageProgress,
  key: string,
  correct: boolean
): { next: LanguageProgress; clearedNow: boolean; streak: number } {
  const existingMap = progress.weakSpots || {};
  const prev = existingMap[key];
  if (!prev) return { next: progress, clearedNow: false, streak: 0 };

  if (correct) {
    const streak = (prev.streak ?? 0) + 1;
    const clearedNow = streak >= 2;
    return {
      clearedNow,
      streak,
      next: {
        ...progress,
        weakSpots: {
          ...existingMap,
          [key]: {
            ...prev,
            streak,
            cleared: clearedNow ? true : prev.cleared
          }
        }
      }
    };
  }

  return {
    clearedNow: false,
    streak: 0,
    next: {
      ...progress,
      weakSpots: {
        ...existingMap,
        [key]: {
          ...prev,
          misses: prev.misses + 1,
          streak: 0,
          lastMissed: todayKey(),
          cleared: false
        }
      }
    }
  };
}

export function getActiveWeakSpots(progress: LanguageProgress): WeakSpotEntry[] {
  const map = progress.weakSpots || {};
  return Object.entries(map)
    .filter(([, rec]) => !rec.cleared)
    .map(([key, rec]) => ({ key, ...rec }))
    .sort((a, b) => {
      if (b.misses !== a.misses) return b.misses - a.misses;
      return b.lastMissed.localeCompare(a.lastMissed);
    });
}

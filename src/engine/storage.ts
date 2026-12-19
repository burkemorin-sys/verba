import {
  AppSettings,
  CEFRLevel,
  DeckCard,
  FSRSCardRecord,
  LanguageId,
  LanguagePack,
  LanguageProgress,
  PersistedState
} from '../types';
import { todayKey } from './text';

const STORAGE_KEY = 'verba_v1_state';

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  colorTheme: 'auto',
  dailyGoal: 15,
  showPinyin: true,
  toneColors: true,
  audioSpeed: 1.0,
  reviewMode: 'flip',
  soundEffects: true
};

export function createEmptyLanguageProgress(pack: LanguagePack): LanguageProgress {
  return {
    dialect: pack.meta.defaultDialect,
    completedLessons: [],
    readStories: [],
    completedRoleplays: [],
    fsrs: {},
    customCards: [],
    topicStats: {},
    dailyLog: [],
    totalReviews: 0,
    totalCorrectReviews: 0
  };
}

export function sanitizeVoiceMap(raw: unknown): Record<string, string> {
  const out: Record<string, string> = {};
  if (raw && typeof raw === 'object') {
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (typeof v === 'string') out[k] = v;
    }
  }
  return out;
}

function normalizeSpeed(v: unknown): 0.75 | 1.0 | 1.25 {
  if (v === 0.75) return 0.75;
  if (v === 1.25 || v === 1.2) return 1.25;
  return 1.0;
}

export function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        version: 1,
        activeLanguage: 'es',
        settings: { ...DEFAULT_SETTINGS },
        languages: {},
        voiceByDialect: {},
      studentGender: 'male',
      dismissedVoiceNotices: []
      };
    }
    const parsed = JSON.parse(raw) as PersistedState;
    return {
      version: 1,
      activeLanguage: parsed.activeLanguage || 'es',
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}), audioSpeed: normalizeSpeed(parsed.settings?.audioSpeed) },
      languages: parsed.languages || {},
      voiceByDialect: sanitizeVoiceMap(parsed.voiceByDialect),
      studentGender: parsed.studentGender === 'female' ? 'female' : 'male',
      dismissedVoiceNotices: Array.isArray(parsed.dismissedVoiceNotices) ? parsed.dismissedVoiceNotices.filter((k) => typeof k === 'string') : []
    };
  } catch {
    return {
      version: 1,
      activeLanguage: 'es',
      settings: { ...DEFAULT_SETTINGS },
      languages: {},
      voiceByDialect: {},
      studentGender: 'male',
      dismissedVoiceNotices: []
    };
  }
}

export function saveState(state: PersistedState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function getLangProgress(state: PersistedState, pack: LanguagePack): LanguageProgress {
  return state.languages[pack.meta.id] ?? createEmptyLanguageProgress(pack);
}

export function logDailyItems(progress: LanguageProgress, items = 1, minutes = 0.5): LanguageProgress {
  const key = todayKey();
  const list = [...progress.dailyLog];
  const idx = list.findIndex((d) => d.date === key);
  if (idx >= 0) {
    list[idx] = {
      ...list[idx],
      items: list[idx].items + items,
      minutes: Number((list[idx].minutes + minutes).toFixed(1))
    };
  } else {
    list.push({ date: key, items, minutes: Number(minutes.toFixed(1)) });
  }
  // Keep last 60 days
  const trimmed = list.slice(-60);
  return { ...progress, dailyLog: trimmed };
}

export function computeStreak(progress: LanguageProgress): number {
  if (!progress.dailyLog.length) return 0;
  const set = new Set(progress.dailyLog.filter((d) => d.items > 0).map((d) => d.date));
  let streak = 0;
  const cur = new Date();
  for (let i = 0; i < 365; i++) {
    const y = cur.getFullYear();
    const m = String(cur.getMonth() + 1).padStart(2, '0');
    const day = String(cur.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${day}`;
    if (set.has(key)) {
      streak++;
    } else if (i > 0) {
      break;
    }
    cur.setDate(cur.getDate() - 1);
  }
  return streak;
}

export function todayItemCount(progress: LanguageProgress): number {
  const key = todayKey();
  return progress.dailyLog.find((d) => d.date === key)?.items ?? 0;
}

export function recordTopicAnswer(progress: LanguageProgress, topic: string, correct: boolean): LanguageProgress {
  const prev = progress.topicStats[topic] ?? { correct: 0, total: 0 };
  return {
    ...progress,
    topicStats: {
      ...progress.topicStats,
      [topic]: {
        correct: prev.correct + (correct ? 1 : 0),
        total: prev.total + 1
      }
    }
  };
}

export function upsertFsrsRecord(progress: LanguageProgress, rec: FSRSCardRecord, passed: boolean): LanguageProgress {
  const updated = logDailyItems(
    {
      ...progress,
      fsrs: { ...progress.fsrs, [rec.cardId]: rec },
      totalReviews: progress.totalReviews + 1,
      totalCorrectReviews: progress.totalCorrectReviews + (passed ? 1 : 0)
    },
    1,
    0.4
  );
  return updated;
}

export function addCustomCard(progress: LanguageProgress, card: DeckCard): LanguageProgress {
  const exists = progress.customCards.some((c) => c.id === card.id);
  if (exists) return progress;
  return {
    ...progress,
    customCards: [card, ...progress.customCards]
  };
}

export function setPlacedLevel(progress: LanguageProgress, level: CEFRLevel): LanguageProgress {
  return { ...progress, placedLevel: level };
}

export function exportStateJson(state: PersistedState): string {
  return JSON.stringify(state, null, 2);
}

export function parseImportedState(raw: string): PersistedState | null {
  try {
    const parsed = JSON.parse(raw) as PersistedState;
    if (!parsed || parsed.version !== 1 || !parsed.languages) return null;
    return {
      version: 1,
      activeLanguage: parsed.activeLanguage || 'es',
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}), audioSpeed: normalizeSpeed(parsed.settings?.audioSpeed) },
      languages: parsed.languages,
      voiceByDialect: sanitizeVoiceMap(parsed.voiceByDialect),
      studentGender: parsed.studentGender === 'female' ? 'female' : 'male',
      dismissedVoiceNotices: Array.isArray(parsed.dismissedVoiceNotices) ? parsed.dismissedVoiceNotices.filter((k) => typeof k === 'string') : []
    };
  } catch {
    return null;
  }
}

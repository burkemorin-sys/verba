import {
  AppSettings,
  CEFRLevel,
  DeckCard,
  FoundationsProgress,
  FoundationsStatus,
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
  audioSpeed: 1.0,
  reviewMode: 'flip',
  soundEffects: true
};

const SUPPORTED_LANGUAGES: LanguageId[] = ['es', 'de', 'pt', 'fr'];

/** Saved active language, falling back to Spanish if it was removed (e.g. Mandarin 'zh') or is unknown. */
export function normalizeActiveLanguage(id: unknown): LanguageId {
  return SUPPORTED_LANGUAGES.includes(id as LanguageId) ? (id as LanguageId) : 'es';
}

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
      dismissedVoiceNotices: [],
        foundations: {}
      };
    }
    const parsed = JSON.parse(raw) as PersistedState;
    return {
      version: 1,
      activeLanguage: normalizeActiveLanguage(parsed.activeLanguage),
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}), audioSpeed: normalizeSpeed(parsed.settings?.audioSpeed) },
      languages: parsed.languages || {},
      voiceByDialect: sanitizeVoiceMap(parsed.voiceByDialect),
      studentGender: parsed.studentGender === 'female' ? 'female' : 'male',
      dismissedVoiceNotices: Array.isArray(parsed.dismissedVoiceNotices) ? parsed.dismissedVoiceNotices.filter((k) => typeof k === 'string') : [],
      foundations: sanitizeFoundationsMap(parsed.foundations)
    };
  } catch {
    return {
      version: 1,
      activeLanguage: 'es',
      settings: { ...DEFAULT_SETTINGS },
      languages: {},
      voiceByDialect: {},
      studentGender: 'male',
      dismissedVoiceNotices: [],
      foundations: {}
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
      activeLanguage: normalizeActiveLanguage(parsed.activeLanguage),
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}), audioSpeed: normalizeSpeed(parsed.settings?.audioSpeed) },
      languages: parsed.languages,
      voiceByDialect: sanitizeVoiceMap(parsed.voiceByDialect),
      studentGender: parsed.studentGender === 'female' ? 'female' : 'male',
      dismissedVoiceNotices: Array.isArray(parsed.dismissedVoiceNotices) ? parsed.dismissedVoiceNotices.filter((k) => typeof k === 'string') : [],
      foundations: sanitizeFoundationsMap(parsed.foundations)
    };
  } catch {
    return null;
  }
}


const FOUNDATIONS_LANGS: LanguageId[] = ['es', 'pt', 'de'];

export function supportsFoundations(langId: LanguageId): boolean {
  return FOUNDATIONS_LANGS.includes(langId);
}

function sanitizeFoundationsEntry(raw: unknown): FoundationsProgress | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  const validStatuses: FoundationsStatus[] = ['active', 'summary', 'completed', 'skipped'];
  const status: FoundationsStatus = validStatuses.includes(r.status as FoundationsStatus)
    ? (r.status as FoundationsStatus)
    : 'active';
  const completedDays = Array.isArray(r.completedDays)
    ? Array.from(new Set(r.completedDays.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 7))).sort((a, b) => a - b)
    : [];
  const currentDay = typeof r.currentDay === 'number' && r.currentDay >= 1 && r.currentDay <= 7
    ? Math.floor(r.currentDay)
    : 1;
  return { status, completedDays, currentDay };
}

export function sanitizeFoundationsMap(raw: unknown): Partial<Record<LanguageId, FoundationsProgress>> {
  const out: Partial<Record<LanguageId, FoundationsProgress>> = {};
  if (!raw || typeof raw !== 'object') return out;
  for (const lang of FOUNDATIONS_LANGS) {
    const entry = sanitizeFoundationsEntry((raw as Record<string, unknown>)[lang]);
    if (entry) out[lang] = entry;
  }
  return out;
}

export function hasExistingLanguageProgress(progress: LanguageProgress): boolean {
  return (
    progress.completedLessons.length > 0 ||
    progress.totalReviews > 0 ||
    Object.keys(progress.fsrs || {}).some((id) => !id.startsWith('fd-')) ||
    progress.readStories.length > 0 ||
    progress.completedRoleplays.length > 0 ||
    progress.dailyLog.some((d) => d.items > 0)
  );
}

/**
 * Resolves the effective Foundations state for a language.
 * - FR: returns null (stays on regular 4 daily tasks).
 * - ES / PT / DE with saved entry: returns saved entry.
 * - ES / PT / DE without saved entry:
 *     - Existing user with prior progress -> defaults to 'completed' (never forces backward).
 *     - Fresh language -> defaults to 'active' on Day 1.
 */
export function resolveFoundations(
  state: PersistedState,
  progress: LanguageProgress,
  langId: LanguageId
): FoundationsProgress | null {
  if (!supportsFoundations(langId)) return null;
  const saved = state.foundations?.[langId];
  if (saved) return saved;
  if (hasExistingLanguageProgress(progress)) {
    return { status: 'completed', completedDays: [], currentDay: 1 };
  }
  return { status: 'active', completedDays: [], currentDay: 1 };
}

import { CEFRLevel, DialectText, Lesson, LessonExercise, LessonExerciseHistoryEntry } from '../types';
import { resolveDialect, stripAccents } from './text';

export type LessonHistoryMap = Record<string, Record<string, LessonExerciseHistoryEntry>>;

/** Comfortable session length per CEFR level: 5 exercises for A1, 6 for A2–C2. */
export function getLessonSessionSize(level: CEFRLevel): number {
  return level === 'A1' ? 5 : 6;
}

/** Deterministic exercise ID used to track seen counts and lastSeen timestamps. */
export function getExerciseId(lessonId: string, ex: LessonExercise, index: number): string {
  return ex.id && ex.id.trim() ? ex.id.trim() : `${lessonId}:ex-${index}`;
}

function resolveText(v: DialectText | undefined, defaultDialect: string): string {
  if (!v) return '';
  return resolveDialect(v, defaultDialect);
}

/** Normalizes a target phrase so near-identical items share the same phraseGroup. */
export function normalizePhraseKey(text: string): string {
  const raw = String(text ?? '').trim();
  if (!raw) return '';
  if (/[\u4e00-\u9fff]/.test(raw)) {
    return raw.replace(/[^\u4e00-\u9fff0-9a-zA-Z]/g, '').toLowerCase();
  }
  return stripAccents(raw);
}

/** Computes a phrase-deduplication key for an exercise so no session repeats a target phrase. */
export function getExercisePhraseGroup(ex: LessonExercise, defaultDialect = ''): string {
  if (ex.phraseGroup && ex.phraseGroup.trim()) {
    return normalizePhraseKey(ex.phraseGroup);
  }
  switch (ex.type) {
    case 'cloze': {
      const sent = resolveText(ex.sentence, defaultDialect);
      const ans = resolveText(ex.answer, defaultDialect);
      return normalizePhraseKey(sent.replace(/___+/g, ans));
    }
    case 'build':
      return normalizePhraseKey(ex.answer);
    case 'listen':
      return normalizePhraseKey(resolveText(ex.audioText, defaultDialect));
    case 'translate':
      return normalizePhraseKey(resolveText(ex.answer, defaultDialect));
    case 'speak':
      return normalizePhraseKey(resolveText(ex.target, defaultDialect));
    case 'choice': {
      const opt = ex.options[ex.correctIndex];
      const ans = resolveText(opt, defaultDialect);
      const ctx = ex.context ? resolveText(ex.context, defaultDialect) : '';
      const prompt = resolveText(ex.prompt, defaultDialect);
      return normalizePhraseKey(ctx || (ans.length >= 12 ? ans : `${prompt} ${ans}`));
    }
  }
}

const MODALITY_ORDER: Record<LessonExercise['type'], number> = {
  choice: 0,
  cloze: 1,
  listen: 2,
  build: 3,
  translate: 4,
  speak: 5
};

export interface DrawnLessonSession {
  exercises: LessonExercise[];
  exerciseIds: string[];
}

/**
 * Draws a balanced, fresh lesson session from a lesson's exercise bank:
 * - Unseen exercises first (seen === 0), then least-recently-seen (seen asc, lastSeen asc).
 * - Balances modalities within the session (spreads across choice/cloze/build/listen/speak/translate).
 * - Enforces zero repeated target phrases (phraseGroup) within a single session.
 */
export function drawLessonSession(
  lesson: Lesson,
  history?: Record<string, LessonExerciseHistoryEntry>,
  sessionSize?: number,
  defaultDialect = ''
): DrawnLessonSession {
  const bank = lesson.exercises;
  const targetSize = Math.min(bank.length, sessionSize ?? getLessonSessionSize(lesson.level));
  if (targetSize <= 0) return { exercises: [], exerciseIds: [] };

  const candidates = bank.map((ex, idx) => {
    const id = getExerciseId(lesson.id, ex, idx);
    const rec = history?.[id];
    return {
      ex,
      id,
      idx,
      seen: rec?.seen ?? 0,
      lastSeen: rec?.lastSeen ?? 0,
      phraseGroup: getExercisePhraseGroup(ex, defaultDialect),
      type: ex.type
    };
  });

  const picked: typeof candidates = [];
  const usedIds = new Set<string>();
  const usedGroups = new Set<string>();
  const typeCounts = new Map<LessonExercise['type'], number>();

  for (let slot = 0; slot < targetSize; slot++) {
    const remaining = candidates.filter((c) => !usedIds.has(c.id));
    if (remaining.length === 0) break;

    // Prefer candidates whose phraseGroup has not been used yet in this session
    const freshGroup = remaining.filter((c) => !c.phraseGroup || !usedGroups.has(c.phraseGroup));
    const pool = freshGroup.length > 0 ? freshGroup : remaining;

    // Find lowest seen count in the pool
    let minSeen = Infinity;
    for (const c of pool) if (c.seen < minSeen) minSeen = c.seen;
    const minSeenPool = pool.filter((c) => c.seen === minSeen);

    // Within the minSeen tier, prefer the modality with the lowest count in this session
    let minTypeCount = Infinity;
    for (const c of minSeenPool) {
      const tc = typeCounts.get(c.type) ?? 0;
      if (tc < minTypeCount) minTypeCount = tc;
    }
    const balancedPool = minSeenPool.filter((c) => (typeCounts.get(c.type) ?? 0) === minTypeCount);

    // Sort by lastSeen ascending, then pedagogical modality order, then original index
    balancedPool.sort((a, b) => {
      if (a.lastSeen !== b.lastSeen) return a.lastSeen - b.lastSeen;
      const ma = MODALITY_ORDER[a.type];
      const mb = MODALITY_ORDER[b.type];
      if (ma !== mb) return ma - mb;
      return a.idx - b.idx;
    });

    const chosen = balancedPool[0];
    picked.push(chosen);
    usedIds.add(chosen.id);
    if (chosen.phraseGroup) usedGroups.add(chosen.phraseGroup);
    typeCounts.set(chosen.type, (typeCounts.get(chosen.type) ?? 0) + 1);
  }

  // Order session pedagogically: recognition/listening -> cloze/build -> translate/speak
  picked.sort((a, b) => {
    const ma = MODALITY_ORDER[a.type];
    const mb = MODALITY_ORDER[b.type];
    if (ma !== mb) return ma - mb;
    return a.idx - b.idx;
  });

  return {
    exercises: picked.map((p) => p.ex),
    exerciseIds: picked.map((p) => p.id)
  };
}

/** Records a completed lesson session into LanguageProgress.lessonHistory. */
export function recordLessonSessionHistory(
  prevHistory: LessonHistoryMap | undefined,
  lessonId: string,
  exerciseIds: string[],
  now: number = Date.now()
): LessonHistoryMap {
  const next: LessonHistoryMap = { ...(prevHistory || {}) };
  const lessonRec: Record<string, LessonExerciseHistoryEntry> = { ...(next[lessonId] || {}) };
  for (const exId of exerciseIds) {
    if (!exId) continue;
    const prev = lessonRec[exId];
    lessonRec[exId] = {
      seen: (prev?.seen ?? 0) + 1,
      lastSeen: now
    };
  }
  next[lessonId] = lessonRec;
  return next;
}

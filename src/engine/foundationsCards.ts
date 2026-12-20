import { DeckCard, FSRSCardRecord, LanguageId, LanguagePack, LanguageProgress } from '../types';
import { FOUNDATIONS_CURRICULUM, resolveWordNote, resolveWordTarget, wordsForDialect } from './foundations';

export const FOUNDATIONS_CARD_PREFIX = 'fd-';

export function isFoundationsCardId(id: string): boolean {
  return id.startsWith(FOUNDATIONS_CARD_PREFIX);
}

/** Builds the deterministic review cards for one Foundations day (dialect-resolved). */
export function foundationsDayCards(langId: LanguageId, dialectId: string, dayNum: number): DeckCard[] {
  const day = FOUNDATIONS_CURRICULUM[langId]?.find((d) => d.day === dayNum);
  if (!day) return [];
  const words = wordsForDialect(day, dialectId).map((w) => ({
    target: resolveWordTarget(w, dialectId),
    english: w.english,
    note: resolveWordNote(w, dialectId)
  }));
  const extra = (day.extraStrip?.items || []).map((it) => ({
    target: it.targetByDialect?.[dialectId] ?? it.target,
    english: it.english,
    note: undefined as string | undefined
  }));
  return [...words, ...extra].map((w, idx) => ({
    id: `fd-${langId}-d${dayNum}-${idx}`,
    level: 'A1',
    freqBand: 'top-500',
    sentence: w.target,
    clozeTarget: w.target,
    translation: w.english,
    ...(w.note ? { literalNote: w.note } : {}),
    grammarTag: 'Foundations · Day ' + dayNum,
    custom: true
  }));
}

/**
 * Seeds the review deck with every word from the given completed Foundations days.
 * Idempotent: deterministic ids mean replaying a day never creates duplicates, and
 * cards/records the learner has already reviewed are left untouched.
 */
export function seedFoundationsCards(
  progress: LanguageProgress,
  pack: LanguagePack,
  langId: LanguageId,
  completedDays: number[]
): LanguageProgress {
  if (!FOUNDATIONS_CURRICULUM[langId] || !completedDays.length) return progress;
  const dialectId = progress.dialect || pack.meta.defaultDialect;
  const existing = new Set(progress.customCards.map((c) => c.id));
  const add: DeckCard[] = [];
  for (const d of [...completedDays].sort((a, b) => a - b)) {
    for (const c of foundationsDayCards(langId, dialectId, d)) {
      if (!existing.has(c.id)) {
        existing.add(c.id);
        add.push(c);
      }
    }
  }
  const fsrs: Record<string, FSRSCardRecord> = { ...progress.fsrs };
  let fsrsChanged = false;
  const now = Date.now();
  const mk = (id: string): FSRSCardRecord => ({ cardId: id, state: 'new', stability: 0, difficulty: 5, reps: 0, lapses: 0, due: now });
  for (const c of add) {
    if (!fsrs[c.id]) {
      fsrs[c.id] = mk(c.id);
      fsrsChanged = true;
    }
  }
  for (const c of progress.customCards) {
    if (isFoundationsCardId(c.id) && !fsrs[c.id]) {
      fsrs[c.id] = mk(c.id);
      fsrsChanged = true;
    }
  }
  if (!add.length && !fsrsChanged) return progress;
  const customCards = add.length ? [...progress.customCards, ...add] : progress.customCards;
  let next: LanguageProgress = { ...progress, customCards, fsrs };
  // If today's review session hasn't been started yet, rebuild it so Foundations words lead.
  const plan = next.dailyPlan;
  if (add.length && plan && plan.reviewDone.length === 0) {
    next = { ...next, dailyPlan: { ...plan, reviewSession: [] } };
  }
  return next;
}

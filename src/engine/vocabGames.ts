import { CEFRLevel, DeckCard, GameHighScores, LanguagePack, LanguageProgress } from '../types';
import { isMastered } from './fsrs';
import { isFoundationsCardId } from './foundationsCards';
import { resolveDialect, todayKey } from './text';
import { optionShape, shapeDistance } from './distractors';

export const MASTERY_STREAK_TARGET = 5;

const CEFR_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export interface VocabItem {
  /** Stable normalized key for persistence (lowercase trimmed target). */
  id: string;
  /** Target-language word or short phrase. */
  target: string;
  /** Crisp English translation. */
  english: string;
  /** CEFR level. */
  level: CEFRLevel;
  /** Optional pinyin (Mandarin). */
  pinyin?: string;
  /** Optional part-of-speech hint. */
  pos?: string;
  /** Optional linked FSRS deck card id for unified mastery deduplication. */
  cardId?: string;
}

export function normalizeVocabKey(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/[¡!¿?.,;:()"""'']/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanEnglish(raw: string): string {
  let s = raw.trim();
  // Remove parenthetical grammar tags like (m. sg.), (fem.), (inf.), (lit. ...), (formal)
  s = s.replace(/\s*\([^)]*\)/g, '').trim();
  // Normalize separators
  s = s.replace(/\s*[;]\s*/g, ' / ').replace(/\s*\/\s*/g, ' / ').replace(/\s+/g, ' ').trim();
  // If multiple slash meanings, keep up to 2 if compact, else first
  if (s.includes(' / ')) {
    const parts = s.split(' / ').map((p) => p.trim()).filter(Boolean);
    if (parts.length >= 2 && (parts[0].length + parts[1].length + 3) <= 22) {
      s = parts[0] + ' / ' + parts[1];
    } else if (parts.length >= 1) {
      s = parts[0];
    }
  }
  // Trim trailing punctuation
  s = s.replace(/[.,;:]+$/, '').trim();
  return s;
}

const SKIP_POS = new Set(['art.', 'prep.', 'conj.', 'pron.', 'contr.', 'part.', 'dem.']);

function isGoodTarget(target: string, isHanzi: boolean): boolean {
  const t = target.trim();
  if (!t) return false;
  if (isHanzi) {
    return t.length >= 1 && t.length <= 6;
  }
  const words = t.split(/\s+/);
  if (words.length > 3) return false;
  if (t.length < 2 || t.length > 24) return false;
  if (/^\d+$/.test(t)) return false;
  return true;
}

function isGoodEnglish(en: string, target: string): boolean {
  if (!en || en.length < 2 || en.length > 26) return false;
  if (en.split(/\s+/).length > 4) return false;
  // Skip trivial identical proper nouns like Paris -> Paris
  if (normalizeVocabKey(en) === normalizeVocabKey(target)) return false;
  return true;
}

/**
 * Extract clean, distinct vocabulary pairs from the active language pack.
 * Draws from story glosses, conjugation verbs, short lesson examples, and phonetic examples,
 * linking to deck cards when a card's clozeTarget matches so Words Mastered never double-counts.
 */
export function extractVocabPool(pack: LanguagePack, dialectId: string): VocabItem[] {
  const isHanzi = pack.meta.scriptType === 'hanzi';

  // Map normalized clozeTarget -> deck cardId for deduplication with FSRS
  const cardByKey = new Map<string, string>();
  for (const card of pack.deck) {
    const cloze = resolveDialect(card.clozeTarget, dialectId);
    const key = normalizeVocabKey(cloze);
    if (key && !cardByKey.has(key)) {
      cardByKey.set(key, card.id);
    }
  }

  const byKey = new Map<string, VocabItem>();
  const addItem = (
    targetRaw: string,
    enRaw: string,
    level: CEFRLevel,
    opts?: { pinyin?: string; pos?: string }
  ) => {
    const target = targetRaw.trim().replace(/^[¡¿]+|[.,;:!?。，！？；：]+$/g, '').trim();
    if (!isGoodTarget(target, isHanzi)) return;
    const english = cleanEnglish(enRaw);
    if (!isGoodEnglish(english, target)) return;
    const id = normalizeVocabKey(target);
    if (!id || byKey.has(id)) return;
    byKey.set(id, {
      id,
      target,
      english,
      level,
      pinyin: opts?.pinyin,
      pos: opts?.pos,
      cardId: cardByKey.get(id)
    });
  };

  // 1. Conjugation verbs (super crisp infinitive -> English pairs)
  if (pack.conjugation?.verbs?.length) {
    pack.conjugation.verbs.forEach((v, idx) => {
      const lv: CEFRLevel = idx < 10 ? 'A1' : idx < 18 ? 'A2' : 'B1';
      addItem(v.infinitive, v.english, lv, { pos: 'v.' });
    });
  }

  // 2. Story glossed tokens across all levels (A1 -> C2)
  const storiesSorted = [...pack.stories].sort(
    (a, b) => CEFR_ORDER.indexOf(a.level) - CEFR_ORDER.indexOf(b.level)
  );
  for (const story of storiesSorted) {
    for (const sent of story.sentences) {
      for (const tok of sent.tokens) {
        if (tok.punct || !tok.en) continue;
        const pos = (tok.pos || '').toLowerCase().trim();
        // Skip tiny function words (articles, prepositions, etc.) when shorter than 4 chars
        if (!isHanzi && SKIP_POS.has(pos) && tok.text.trim().length < 4) continue;
        if (pos === 'prop. n.') continue;
        // Prefer lemma for nouns/adjectives/verbs when clean, else surface text
        const display = tok.text.trim();
        addItem(display, tok.en, story.level, { pinyin: tok.pinyin, pos: tok.pos });
      }
    }
  }

  // 3. Short lesson concept examples
  const lessonsSorted = [...pack.curriculum].sort(
    (a, b) => CEFR_ORDER.indexOf(a.level) - CEFR_ORDER.indexOf(b.level)
  );
  for (const lesson of lessonsSorted) {
    for (const concept of lesson.concepts) {
      for (const ex of concept.examples) {
        const target = resolveDialect(ex.target, dialectId);
        addItem(target, ex.english, lesson.level, { pinyin: ex.pinyin });
      }
    }
  }

  // 4. Phonetic examples (especially helpful for French A1)
  for (const ph of pack.meta.phonetics) {
    for (const ex of ph.examples) {
      addItem(ex.word, ex.meaning, 'A1', { pinyin: ex.pinyin });
    }
  }

  return Array.from(byKey.values());
}

export function getAvailableLevels(pool: VocabItem[]): CEFRLevel[] {
  const present = new Set(pool.map((w) => w.level));
  return CEFR_ORDER.filter((lv) => present.has(lv));
}

export function getWordStreak(progress: LanguageProgress, wordId: string): number {
  return progress.gameVocab?.[wordId]?.streak ?? 0;
}

export function isWordGameMastered(progress: LanguageProgress, item: VocabItem): boolean {
  if (progress.gameVocab?.[item.id]?.mastered) return true;
  if (item.cardId && isMastered(progress.fsrs[item.cardId])) return true;
  return false;
}

export function filterVocabPool(
  pool: VocabItem[],
  progress: LanguageProgress,
  level: CEFRLevel | 'ALL',
  unmasteredOnly: boolean
): VocabItem[] {
  const filtered = pool.filter((item) => {
    if (level !== 'ALL' && item.level !== level) return false;
    if (unmasteredOnly && isWordGameMastered(progress, item)) return false;
    return true;
  });
  // Fallback: if unmasteredOnly leaves fewer than 6 words, relax unmastered filter so game remains playable
  if (filtered.length < 6 && unmasteredOnly) {
    return pool.filter((item) => (level === 'ALL' ? true : item.level === level));
  }
  return filtered.length >= 6 ? filtered : pool;
}

/**
 * Apply the 5-in-a-row mastery rule for a word answered in either arcade game.
 * - Correct: streak + 1; hitting 5 promotes word to mastered = true.
 * - Wrong: resets streak to 0 (if not already mastered).
 */
export function recordGameAnswer(
  progress: LanguageProgress,
  item: VocabItem,
  correct: boolean
): { next: LanguageProgress; streak: number; justMastered: boolean } {
  const prevMap = progress.gameVocab || {};
  const prev = prevMap[item.id] || { streak: 0, mastered: false };

  if (correct) {
    const rawStreak = prev.streak + 1;
    const streak = Math.min(rawStreak, MASTERY_STREAK_TARGET);
    const alreadyMastered = prev.mastered;
    const nowMastered = alreadyMastered || streak >= MASTERY_STREAK_TARGET;
    const justMastered = !alreadyMastered && nowMastered;
    return {
      next: {
        ...progress,
        gameVocab: {
          ...prevMap,
          [item.id]: {
            streak,
            mastered: nowMastered,
            masteredAt: justMastered ? todayKey() : prev.masteredAt
          }
        }
      },
      streak,
      justMastered
    };
  } else {
    // Miss resets streak to 0 unless already mastered
    const nextRec = prev.mastered
      ? prev
      : { streak: 0, mastered: false, masteredAt: prev.masteredAt };
    return {
      next: {
        ...progress,
        gameVocab: {
          ...prevMap,
          [item.id]: nextRec
        }
      },
      streak: nextRec.streak,
      justMastered: false
    };
  }
}

export function updateGameScores(
  progress: LanguageProgress,
  patch: Partial<GameHighScores>
): LanguageProgress {
  const prev = progress.gameScores || {};
  const next: GameHighScores = {
    interceptBest: Math.max(prev.interceptBest ?? 0, patch.interceptBest ?? 0) || undefined,
    interceptBestWave: Math.max(prev.interceptBestWave ?? 0, patch.interceptBestWave ?? 0) || undefined,
  };
  return { ...progress, gameScores: next };
}

/** Count words mastered specifically via the 5-in-a-row arcade games. */
export function countGameMasteredWords(progress: LanguageProgress): number {
  const map = progress.gameVocab;
  if (!map) return 0;
  let n = 0;
  for (const rec of Object.values(map)) {
    if (rec.mastered) n++;
  }
  return n;
}

/**
 * Unified Words Mastered count used by Today's Course Progress pill, Stats, and Travel Passport.
 * Combines FSRS-mastered deck cards + 5-in-a-row game-mastered words without double-counting.
 */
export function countUnifiedMasteredWords(pack: LanguagePack, progress: LanguageProgress): number {
  const allCards = [...progress.customCards, ...pack.deck];
  const fsrsMasteredKeys = new Set<string>();
  let fsrsCount = 0;
  const dialectId = progress.dialect || pack.meta.defaultDialect;
  const keyOf = (card: DeckCard) => normalizeVocabKey(resolveDialect(card.clozeTarget, dialectId));

  for (const card of allCards) {
    if (isMastered(progress.fsrs[card.id])) {
      fsrsCount++;
      const key = keyOf(card);
      if (key) fsrsMasteredKeys.add(key);
    }
  }

  // Completed Foundations words count as learned from the day they were finished.
  // Each is counted once: skipped if the same card is already FSRS-mastered, or if the
  // same word is already mastered elsewhere (a deck card via FSRS, or another Foundations card).
  const countedKeys = new Set(fsrsMasteredKeys);
  for (const card of allCards) {
    if (!isFoundationsCardId(card.id) || isMastered(progress.fsrs[card.id])) continue;
    const key = keyOf(card);
    if (key && countedKeys.has(key)) continue;
    if (key) countedKeys.add(key);
    fsrsCount++;
    if (key) fsrsMasteredKeys.add(key);
  }

  let extraGameMastered = 0;
  if (progress.gameVocab) {
    for (const [key, rec] of Object.entries(progress.gameVocab)) {
      if (rec.mastered && !fsrsMasteredKeys.has(key)) {
        extraGameMastered++;
      }
    }
  }

  return fsrsCount + extraGameMastered;
}

/** Pick random distinct items from a pool, avoiding duplicate normalized English translations. */
export function pickDistinctVocab(
  pool: VocabItem[],
  count: number,
  excludeIds: Set<string> = new Set(),
  excludeEnglish: Set<string> = new Set()
): VocabItem[] {
  const candidates = pool.filter(
    (w) => !excludeIds.has(w.id) && !excludeEnglish.has(normalizeVocabKey(w.english))
  );
  // Fisher-Yates partial shuffle
  const copy = [...candidates];
  const out: VocabItem[] = [];
  const usedEn = new Set(excludeEnglish);
  for (let i = copy.length - 1; i > 0 && out.length < count; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
    const enKey = normalizeVocabKey(copy[i].english);
    if (!usedEn.has(enKey)) {
      usedEn.add(enKey);
      out.push(copy[i]);
    }
  }
  if (out.length < count && copy.length > 0) {
    const enKey = normalizeVocabKey(copy[0].english);
    if (!usedEn.has(enKey)) out.push(copy[0]);
  }
  return out;
}

/**
 * Relative spawn weight of a 5-star (mastered) word versus an unmastered word (weight 1) in
 * Word Intercept, while at least one unmastered word is still available. 0.2 = a mastered word
 * is one-fifth as likely to fall as any given unmastered word, so mastered words return only as
 * an occasional refresher.
 */
export const MASTERED_SPAWN_WEIGHT = 0.2;

/** True when a word is 5-star: mastered via the 5-in-a-row arcade streak, or FSRS-mastered. */
export function isFiveStarVocab(progress: LanguageProgress, item: VocabItem): boolean {
  const rec = progress.gameVocab?.[item.id];
  if (rec?.mastered || (rec?.streak ?? 0) >= MASTERY_STREAK_TARGET) return true;
  return isWordGameMastered(progress, item);
}

/**
 * Pick distinct words to SPAWN in Word Intercept, down-weighting 5-star (mastered) words by
 * MASTERED_SPAWN_WEIGHT whenever at least one unmastered candidate remains. When every
 * remaining candidate is mastered, all are weighted equally so play continues normally.
 * Distractor (button) selection is unaffected.
 */
export function pickSpawnVocab(
  pool: VocabItem[],
  progress: LanguageProgress,
  count: number,
  excludeIds: Set<string> = new Set(),
  excludeEnglish: Set<string> = new Set()
): VocabItem[] {
  const remaining = pool.filter(
    (w) => !excludeIds.has(w.id) && !excludeEnglish.has(normalizeVocabKey(w.english))
  );
  const out: VocabItem[] = [];
  const usedEn = new Set(excludeEnglish);
  while (out.length < count && remaining.length > 0) {
    const eligible = remaining.filter((w) => !usedEn.has(normalizeVocabKey(w.english)));
    if (eligible.length === 0) break;
    const flags = eligible.map((w) => isFiveStarVocab(progress, w));
    const anyUnmastered = flags.some((f) => !f);
    const weights = flags.map((f) => (anyUnmastered && f ? MASTERED_SPAWN_WEIGHT : 1));
    const total = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * total;
    let pick = eligible.length - 1;
    for (let i = 0; i < eligible.length; i++) {
      r -= weights[i];
      if (r < 0) {
        pick = i;
        break;
      }
    }
    const chosen = eligible[pick];
    out.push(chosen);
    usedEn.add(normalizeVocabKey(chosen.english));
    remaining.splice(remaining.indexOf(chosen), 1);
  }
  return out;
}

/**
 * Pick distinct distractor items whose English translations match the shape of the answers
 * currently on screen (word count, length, punctuation/notes), so no button stands out as the
 * obvious answer or the obvious decoy. Falls back to any distinct item when needed.
 */
export function pickShapeMatchedVocab(
  pool: VocabItem[],
  count: number,
  anchors: VocabItem[],
  excludeIds: Set<string> = new Set(),
  excludeEnglish: Set<string> = new Set()
): VocabItem[] {
  if (count <= 0) return [];
  const candidates = pool.filter(
    (w) => !excludeIds.has(w.id) && !excludeEnglish.has(normalizeVocabKey(w.english))
  );
  if (anchors.length === 0) return pickDistinctVocab(pool, count, excludeIds, excludeEnglish);
  // Give every falling answer its own share of decoys that match ITS shape, so a phrase among
  // single words (or a single word among phrases) never stands out on the board.
  const anchorShapes = anchors.map((a) => optionShape(a.english));
  const scored = candidates.map((w) => ({ w, shape: optionShape(w.english), jitter: Math.random() * 6 }));
  const out: VocabItem[] = [];
  const usedEn = new Set(excludeEnglish);
  const usedIds = new Set<VocabItem>();
  for (let slot = 0; slot < count; slot++) {
    const anchor = anchorShapes[slot % anchorShapes.length];
    let best: { w: VocabItem; score: number } | null = null;
    for (const c of scored) {
      if (usedIds.has(c.w)) continue;
      const enKey = normalizeVocabKey(c.w.english);
      if (usedEn.has(enKey)) continue;
      const score = shapeDistance(anchor, c.shape) + c.jitter;
      if (!best || score < best.score) best = { w: c.w, score };
    }
    if (!best) break;
    usedIds.add(best.w);
    usedEn.add(normalizeVocabKey(best.w.english));
    out.push(best.w);
  }
  return out;
}

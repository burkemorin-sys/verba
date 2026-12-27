import { CEFRLevel, DeckCard, GameHighScores, LanguagePack, LanguageProgress } from '../types';
import { isMastered } from './fsrs';
import { isFoundationsCardId } from './foundationsCards';
import { resolveDialect, todayKey } from './text';
import { FOUNDATIONS_CURRICULUM, resolveWordTarget, wordsForDialect } from './foundations';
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
  // Trim trailing punctuation (and dangling separators such as "have /")
  s = s.replace(/[.,;:/]+$/, '').trim();
  return s;
}

/**
 * Core English meaning tokens of a gloss: split on "/", ";", ","; drop parenthetical notes
 * such as "(informal)" or "(f.)"; drop leading "to" / "a" / "an" / "the". So "high / tall" and
 * "tall / high (f.)" both yield {high, tall}, and "to return" yields {return}.
 */
export function englishMeaningTokens(en: string): string[] {
  const s = (en || '')
    .toLowerCase()
    .replace(/\([^)]*\)/g, ' ')
    .replace(/["“”‘’]/g, '');
  const out: string[] = [];
  for (const raw of s.split(/\s*[\/;,]\s*/)) {
    let t = raw
      .replace(/[^\p{L}\p{N}' -]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    // Strip leading articles / infinitive marker (repeat for "to be the ..." style glosses).
    let prev = '';
    while (t !== prev) {
      prev = t;
      t = t.replace(/^(?:to|a|an|the)\s+/, '').trim();
    }
    if (t && !out.includes(t)) out.push(t);
  }
  return out;
}

const meaningCache = new Map<string, Set<string>>();
function meaningSet(en: string): Set<string> {
  let set = meaningCache.get(en);
  if (!set) {
    set = new Set(englishMeaningTokens(en));
    if (meaningCache.size > 20000) meaningCache.clear();
    meaningCache.set(en, set);
  }
  return set;
}

/**
 * True when two English glosses share at least one core meaning (order-insensitive), e.g.
 * "high / tall" ~ "tall / high", "big / large" ~ "large", "to return" ~ "return".
 * Two buttons whose meanings overlap would make the right answer ambiguous.
 */
export function englishMeaningsOverlap(a: string, b: string): boolean {
  if (normalizeVocabKey(a) === normalizeVocabKey(b)) return true;
  const sa = meaningSet(a);
  if (sa.size === 0) return false;
  for (const t of meaningSet(b)) if (sa.has(t)) return true;
  return false;
}

/** True when `en` overlaps the meaning of any gloss in `others`. */
export function meaningConflictsWithAny(en: string, others: Iterable<string>): boolean {
  for (const o of others) if (englishMeaningsOverlap(en, o)) return true;
  return false;
}

/**
 * True when a tapped answer button counts as correct for a falling word: same item, same
 * target word, or an overlapping English meaning (forgiving, so a genuinely valid English
 * match never registers as a miss).
 */
export function vocabAnswerMatches(option: VocabItem, falling: VocabItem): boolean {
  if (option.id === falling.id) return true;
  if (normalizeVocabKey(option.target) === normalizeVocabKey(falling.target)) return true;
  return englishMeaningsOverlap(option.english, falling.english);
}

const SKIP_POS = new Set(['art.', 'prep.', 'conj.', 'pron.', 'contr.', 'part.', 'dem.']);

function isGoodTarget(target: string, isHanzi: boolean): boolean {
  const t = target.trim();
  if (!t) return false;
  // Minimal-pair / gender-pair labels such as "pero / perro" or "ils / elles" are not one word.
  if (/\//.test(t)) return false;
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
        if (pos === 'prop. n.' || pos === 'func.') continue;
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

  // 5. Foundations ramp-up words (clean word -> English pairs; fills gaps, especially A1).
  const fdays = FOUNDATIONS_CURRICULUM[pack.meta.id] || [];
  for (const day of fdays) {
    for (const w of wordsForDialect(day, dialectId)) {
      let target = resolveWordTarget(w, dialectId);
      // Gender pairs like "grand / grande": use the base form.
      if (target.includes(' / ')) target = target.split(' / ')[0].trim();
      addItem(target, w.english, 'A1');
    }
    for (const it of day.extraStrip?.items || []) {
      let target = it.targetByDialect?.[dialectId] ?? it.target;
      if (target.includes(' / ')) target = target.split(' / ')[0].trim();
      addItem(target, it.english, 'A1');
    }
  }

  // 6. Deck cards whose literal note glosses the clozed word itself ("Schlange = queue (lit. snake)").
  //    Only single-word cloze targets, and only when the note's left-hand side IS that word, so
  //    sentence translations are never mistaken for word meanings.
  for (const card of pack.deck) {
    const cloze = resolveDialect(card.clozeTarget, dialectId).trim();
    if (!cloze || /\s/.test(cloze)) continue;
    const key = normalizeVocabKey(cloze);
    if (!key || byKey.has(key)) continue;
    const note = resolveDialect(card.literalNote, dialectId);
    if (!note) continue;
    const gloss = deckNoteGloss(note, cloze);
    if (!gloss) continue;
    addItem(cloze, gloss, card.level, { pinyin: card.pinyin });
  }

  return Array.from(byKey.values());
}

const NOTE_ARTICLES = /^(?:der|die|das|el|la|los|las|le|les|un|une|o|a|os|as)\s+/i;

/** Extract the English gloss of `cloze` from a deck card's literal note, if the note defines it. */
function deckNoteGloss(note: string, cloze: string): string | null {
  const want = normalizeVocabKey(cloze);
  // Segments separated by ; or sentence breaks; each may look like "LHS = gloss".
  // Drop parenthetical remarks first so "(vs. UMfahren = run over!)" never becomes a gloss.
  const segments = note.replace(/\([^)]*\)?/g, ' ').split(/;|(?<=[.!])\s+/);
  for (const seg of segments) {
    const eq = seg.indexOf('=');
    if (eq <= 0) continue;
    let lhs = seg.slice(0, eq).trim().replace(/^[\s"“”(]+/, '').replace(NOTE_ARTICLES, '').trim();
    // Drop a leading discourse word ("Literally:") if present.
    lhs = lhs.replace(/^(?:literally|lit\.?)\s*:?\s*/i, '').replace(NOTE_ARTICLES, '').trim();
    if (normalizeVocabKey(lhs) !== want) continue;
    let rhs = seg.slice(eq + 1).trim();
    // Cut at a parenthetical or a second definition.
    rhs = rhs.split(/\s*\(|\s=\s|,\s*(?:bergab|not)\b/)[0].trim();
    rhs = rhs.replace(/["“”]/g, '').replace(/[.!)\]]+$/, '').trim();
    if (!rhs) continue;
    // Skip explanatory notes rather than translations.
    if (/\d/.test(rhs)) continue;
    if (/\b(register|conjunction|verb-final|v2|lit|literally|speaker|never|always|formal|informal|synonym|elevated|inseparable|separable)\b/i.test(rhs)) continue;
    if (/[()\[\]=]/.test(rhs)) continue;
    return rhs;
  }
  return null;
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

/** Pick random distinct items from a pool, avoiding English translations whose meanings overlap. */
export function pickDistinctVocab(
  pool: VocabItem[],
  count: number,
  excludeIds: Set<string> = new Set(),
  excludeEnglish: Set<string> = new Set()
): VocabItem[] {
  const candidates = pool.filter(
    (w) => !excludeIds.has(w.id) && !meaningConflictsWithAny(w.english, excludeEnglish)
  );
  // Fisher-Yates partial shuffle
  const copy = [...candidates];
  const out: VocabItem[] = [];
  const usedEn = new Set(excludeEnglish);
  const usedIds = new Set<string>();
  for (let i = copy.length - 1; i > 0 && out.length < count; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
    const w = copy[i];
    if (!usedIds.has(w.id) && !meaningConflictsWithAny(w.english, usedEn)) {
      usedEn.add(w.english);
      usedIds.add(w.id);
      out.push(w);
    }
  }
  if (out.length < count && copy.length > 0) {
    const w = copy[0];
    if (!usedIds.has(w.id) && !meaningConflictsWithAny(w.english, usedEn)) out.push(w);
  }
  return out;
}

/**
 * Relative spawn weight of a 5-star (mastered) word versus an in-progress unmastered word
 * (weight 1) in Word Intercept, while at least one unmastered word is still available.
 * 0.05 = a mastered word is one-twentieth as likely to fall as any given in-progress word, so
 * mastered words return only as a rare refresher.
 */
export const MASTERED_SPAWN_WEIGHT = 0.05;

/**
 * Spawn weight boost for words the learner has never played in the arcade and never reviewed
 * on their linked deck card, so new words are introduced steadily.
 */
export const UNSEEN_SPAWN_WEIGHT = 1.5;

/** How many recently spawned words Word Intercept tries to avoid repeating. */
export const RECENT_SPAWN_COOLDOWN = 14;

/** True when a word is 5-star: mastered via the 5-in-a-row arcade streak, or FSRS-mastered. */
export function isFiveStarVocab(progress: LanguageProgress, item: VocabItem): boolean {
  const rec = progress.gameVocab?.[item.id];
  if (rec?.mastered || (rec?.streak ?? 0) >= MASTERY_STREAK_TARGET) return true;
  return isWordGameMastered(progress, item);
}

/** True when the learner has never answered this word in the arcade and never reviewed its card. */
export function isUnseenVocab(progress: LanguageProgress, item: VocabItem): boolean {
  if (progress.gameVocab?.[item.id]) return false;
  if (item.cardId) {
    const rec = progress.fsrs?.[item.cardId];
    if (rec && (rec.reps ?? 0) > 0) return false;
  }
  return true;
}

export interface SpawnPickOptions {
  /** Recently spawned word ids to avoid while enough fresh candidates remain. */
  recentIds?: Set<string>;
}

/**
 * Pick distinct words to SPAWN in Word Intercept.
 * - 5-star (mastered) words are down-weighted by MASTERED_SPAWN_WEIGHT whenever at least one
 *   unmastered candidate remains; when every remaining candidate is mastered, all are weighted
 *   equally so play continues normally.
 * - Never-played words get UNSEEN_SPAWN_WEIGHT so new words keep being introduced.
 * - Recently spawned words (recentIds) are skipped while at least one unmastered, non-recent
 *   candidate exists (or, if all are mastered, any non-recent candidate).
 * - Never picks a word whose English meaning overlaps an excluded gloss or another pick.
 * Distractor (button) selection is unaffected by the weighting.
 */
export function pickSpawnVocab(
  pool: VocabItem[],
  progress: LanguageProgress,
  count: number,
  excludeIds: Set<string> = new Set(),
  excludeEnglish: Set<string> = new Set(),
  opts: SpawnPickOptions = {}
): VocabItem[] {
  const remaining = pool.filter(
    (w) => !excludeIds.has(w.id) && !meaningConflictsWithAny(w.english, excludeEnglish)
  );
  const recent = opts.recentIds;
  const out: VocabItem[] = [];
  const usedEn = new Set(excludeEnglish);
  while (out.length < count && remaining.length > 0) {
    let eligible = remaining.filter((w) => !meaningConflictsWithAny(w.english, usedEn));
    if (eligible.length === 0) break;
    if (recent && recent.size > 0) {
      const fresh = eligible.filter((w) => !recent.has(w.id));
      const freshUnmastered = fresh.some((w) => !isFiveStarVocab(progress, w));
      const anyUnmastered = eligible.some((w) => !isFiveStarVocab(progress, w));
      // Prefer fresh words; never trade an unmastered word for a recent 5-star one.
      if (fresh.length > 0 && (freshUnmastered || !anyUnmastered)) eligible = fresh;
    }
    const five = eligible.map((w) => isFiveStarVocab(progress, w));
    const anyUnmastered = five.some((f) => !f);
    const weights = eligible.map((w, i) => {
      if (five[i]) return anyUnmastered ? MASTERED_SPAWN_WEIGHT : 1;
      return isUnseenVocab(progress, w) ? UNSEEN_SPAWN_WEIGHT : 1;
    });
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
    usedEn.add(chosen.english);
    remaining.splice(remaining.indexOf(chosen), 1);
  }
  return out;
}

/**
 * Pick distinct distractor items whose English translations match the shape of the answers
 * currently on screen (word count, length, punctuation/notes), so no button stands out as the
 * obvious answer or the obvious decoy. Never picks a gloss whose meaning overlaps an answer or
 * another decoy. Falls back to any distinct item when needed.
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
    (w) => !excludeIds.has(w.id) && !meaningConflictsWithAny(w.english, excludeEnglish)
  );
  if (anchors.length === 0) return pickDistinctVocab(pool, count, excludeIds, excludeEnglish);
  // Give every falling answer its own share of decoys that match ITS shape, so a phrase among
  // single words (or a single word among phrases) never stands out on the board.
  const anchorShapes = anchors.map((a) => optionShape(a.english));
  const scored = candidates.map((w) => ({ w, shape: optionShape(w.english), jitter: Math.random() * 6 }));
  const out: VocabItem[] = [];
  const usedEn = new Set(excludeEnglish);
  const usedIds = new Set<string>();
  for (let slot = 0; slot < count; slot++) {
    const anchor = anchorShapes[slot % anchorShapes.length];
    let best: { w: VocabItem; score: number } | null = null;
    for (const c of scored) {
      if (usedIds.has(c.w.id)) continue;
      if (meaningConflictsWithAny(c.w.english, usedEn)) continue;
      const score = shapeDistance(anchor, c.shape) + c.jitter;
      if (!best || score < best.score) best = { w: c.w, score };
    }
    if (!best) break;
    usedIds.add(best.w.id);
    usedEn.add(best.w.english);
    out.push(best.w);
  }
  return out;
}

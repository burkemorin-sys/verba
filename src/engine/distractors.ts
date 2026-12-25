/**
 * Shape-aware multiple-choice distractor selection.
 *
 * A multiple-choice question gives its answer away when the correct option has a different
 * "shape" from the wrong ones: a single word among phrases, a bare word among full sentences,
 * the only option with a slash, parentheses, a question mark, and so on.
 *
 * This module describes the shape of an option (word-count bucket, length, punctuation and
 * capitalization style) and picks distractors that match the correct answer's shape as closely
 * as possible, preferring the same CEFR level when candidate levels are known. Selection is
 * deterministic for a given seed, so a question looks the same every time it is shown.
 */

export interface OptionShape {
  /** Words in the main text (parenthetical notes ignored). */
  words: number;
  /** 1 = single word, 2 = short phrase (2-3 words), 3 = phrase/sentence (4+ words). */
  bucket: 1 | 2 | 3;
  /** Characters in the main text. */
  chars: number;
  paren: boolean;
  slash: boolean;
  question: boolean;
  exclaim: boolean;
  /** Ends with sentence punctuation (. ! ? …). */
  endPunct: boolean;
  ellipsis: boolean;
  quote: boolean;
  dash: boolean;
  startsUpper: boolean;
  hasDigit: boolean;
}

const PAREN_RE = /\s*\([^)]*\)/g;

const coreCache = new Map<string, string>();
const wordsCache = new Map<string, number>();
const shapeCache = new Map<string, OptionShape>();
const normCache = new Map<string, string>();
const looseCache = new Map<string, string>();
const candCache = new WeakMap<object, CandInfo[]>();

interface CandInfo {
  text: string;
  level?: string;
  key: string;
  loose: string;
  shape: OptionShape;
}

/** Text used for word/length comparison: parenthetical notes removed. */
export function shapeCore(s: string): string {
  const hit = coreCache.get(s);
  if (hit !== undefined) return hit;
  const raw = String(s ?? '').trim();
  const stripped = raw.replace(PAREN_RE, ' ').replace(/\s+/g, ' ').trim();
  const out = stripped || raw;
  if (coreCache.size < 20000) coreCache.set(s, out);
  return out;
}

export function optionWords(s: string): number {
  const hit = wordsCache.get(s);
  if (hit !== undefined) return hit;
  const core = shapeCore(s)
    .replace(/[¿¡?!.,;:"“”«»„…]/g, ' ')
    .replace(/(^|\s)[—–-](\s|$)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  let out = 0;
  if (core) {
    if (/[\u4e00-\u9fff]/.test(core)) {
      const cjkLen = (core.match(/[\u4e00-\u9fff]/g) || []).length;
      const nonCjk = core.replace(/[\u4e00-\u9fff]+/g, ' ').trim();
      const extraWords = nonCjk ? nonCjk.split(/\s+/).length : 0;
      const cjkWords = cjkLen <= 2 ? 1 : cjkLen <= 5 ? 2 : cjkLen <= 9 ? 3 : 4;
      out = cjkWords + extraWords;
    } else {
      out = core.split(' ').length;
    }
  }
  if (wordsCache.size < 20000) wordsCache.set(s, out);
  return out;
}

export function optionShape(s: string): OptionShape {
  const hit = shapeCache.get(s);
  if (hit) return hit;
  const raw = String(s ?? '').trim();
  const core = shapeCore(raw);
  const words = optionWords(raw);
  const bucket: 1 | 2 | 3 = words <= 1 ? 1 : words <= 3 ? 2 : 3;
  const shape: OptionShape = {
    words,
    bucket,
    chars: core.length,
    paren: /[()]/.test(raw),
    slash: /\//.test(raw),
    question: /[?¿]/.test(raw),
    exclaim: /[!¡]/.test(raw),
    endPunct: /[.!?…]['\"”’»]?$/.test(raw),
    ellipsis: /\.\.\.|…/.test(raw),
    quote: /["“”«»„]/.test(raw),
    dash: /—|–/.test(raw),
    startsUpper: /^[\p{Lu}]/u.test(core.replace(/^[¿¡"'“«„]+/, '')),
    hasDigit: /\d/.test(raw)
  };
  if (shapeCache.size < 20000) shapeCache.set(s, shape);
  return shape;
}

const STYLE_KEYS: (keyof OptionShape)[] = [
  'paren',
  'slash',
  'question',
  'exclaim',
  'endPunct',
  'ellipsis',
  'quote',
  'dash',
  'startsUpper'
];

/**
 * Penalty for using `cand` as a distractor for `correct` (0 = identical shape).
 * Word-count bucket mismatches dominate, then length, then punctuation/capitalization style.
 */
export function shapeDistance(correct: OptionShape, cand: OptionShape): number {
  let d = 0;
  const bucketDiff = Math.abs(correct.bucket - cand.bucket);
  d += bucketDiff * 100;
  if (bucketDiff === 0 && correct.words !== cand.words) d += Math.min(12, Math.abs(correct.words - cand.words) * 4);

  const a = Math.max(1, correct.chars);
  const b = Math.max(1, cand.chars);
  const ratio = b / a;
  if (ratio < 0.55 || ratio > 1.75) d += 40;
  d += Math.min(30, Math.abs(Math.log(ratio)) * 20);

  for (const k of STYLE_KEYS) if (correct[k] !== cand[k]) d += 14;
  if (correct.hasDigit !== cand.hasDigit) d += 6;
  return d;
}

export function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function normKey(s: string): string {
  const hit = normCache.get(s);
  if (hit !== undefined) return hit;
  const out = String(s ?? '')
    .trim()
    .toLowerCase()
    .replace(/[¿¡?!.,;:"“”«»„]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (normCache.size < 40000) normCache.set(s, out);
  return out;
}

/** Loose key: ignores parenthetical notes, so "you (formal)" duplicates "you". */
function looseKey(s: string): string {
  const hit = looseCache.get(s);
  if (hit !== undefined) return hit;
  const out = normKey(shapeCore(s));
  if (looseCache.size < 40000) looseCache.set(s, out);
  return out;
}

function candidateInfos(candidates: ReadonlyArray<string | DistractorCandidate>): CandInfo[] {
  const cached = candCache.get(candidates as object);
  if (cached) return cached;
  const infos: CandInfo[] = [];
  for (const c of candidates) {
    const text = (typeof c === 'string' ? c : c?.text ?? '').trim();
    if (!text) continue;
    infos.push({ text, level: typeof c === 'string' ? undefined : c.level, key: normKey(text), loose: looseKey(text), shape: optionShape(text) });
  }
  candCache.set(candidates as object, infos);
  return infos;
}

export interface DistractorCandidate {
  text: string;
  level?: string;
}

export interface PickDistractorOptions {
  /** Deterministic seed (e.g. question id). Omit for a random pick. */
  seed?: string | number;
  /** CEFR level of the correct answer; same-level candidates are preferred. */
  level?: string;
  /** Candidates the correct answer must not duplicate (e.g. the prompt). */
  exclude?: string[];
}

/**
 * Pick `count` distractors for `correct` whose shape matches it as closely as possible.
 * Candidates with the same word-count bucket come first; the broader pool is only used when the
 * matching bucket has fewer than `count` usable candidates.
 */
export function pickDistractors(
  correct: string,
  candidates: ReadonlyArray<string | DistractorCandidate>,
  count = 3,
  opts: PickDistractorOptions = {}
): string[] {
  const target = optionShape(correct);
  const correctKey = normKey(correct);
  const correctLoose = looseKey(correct);
  const excluded = new Set((opts.exclude ?? []).map(normKey));
  const seedNum = opts.seed === undefined ? Math.floor(Math.random() * 0xffffffff) : typeof opts.seed === 'number' ? opts.seed >>> 0 : hashString(String(opts.seed));

  const seen = new Set<string>([correctKey]);
  const seenLoose = new Set<string>([correctLoose]);
  const scored: { text: string; score: number; tie: number; idx: number }[] = [];
  const infos = candidateInfos(candidates);
  for (let idx = 0; idx < infos.length; idx++) {
    const info = infos[idx];
    if (!info.key || seen.has(info.key) || seenLoose.has(info.loose) || excluded.has(info.key)) continue;
    seen.add(info.key);
    seenLoose.add(info.loose);
    let score = shapeDistance(target, info.shape);
    if (opts.level && info.level && info.level !== opts.level) score += 10;
    // Deterministic pseudo-random tie-break so equally good distractors vary per question.
    const tie = (Math.imul(seedNum ^ Math.imul(idx + 1, 2654435761), 2246822519) >>> 0);
    scored.push({ text: info.text, score, tie, idx });
  }

  scored.sort((x, y) => x.score - y.score || x.tie - y.tie || x.idx - y.idx);
  return scored.slice(0, count).map((s) => s.text);
}

/**
 * Build a full option list: the correct answer plus shape-matched distractors, with the correct
 * answer placed deterministically (by seed) or randomly.
 */
export function buildChoiceOptions(
  correct: string,
  candidates: ReadonlyArray<string | DistractorCandidate>,
  count = 3,
  opts: PickDistractorOptions = {}
): { options: string[]; correctIndex: number } {
  const distractors = pickDistractors(correct, candidates, count, opts);
  const options = [correct, ...distractors];
  const seedNum = opts.seed === undefined ? Math.floor(Math.random() * 0xffffffff) : typeof opts.seed === 'number' ? opts.seed >>> 0 : hashString(String(opts.seed) + '#pos');
  const pos = options.length > 1 ? seedNum % options.length : 0;
  [options[0], options[pos]] = [options[pos], options[0]];
  return { options, correctIndex: options.indexOf(correct) };
}

/**
 * Remove trailing parenthetical notes from an English gloss used as a listening option,
 * e.g. "the speed limit (feminine from -ung)" -> "the speed limit". Inline notes are kept.
 */
export function stripGlossNote(s: string): string {
  const out = String(s ?? '').replace(/\s*\([^)]*\)\s*$/, '').trim();
  return out || String(s ?? '').trim();
}

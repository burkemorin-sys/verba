import { DialectText, DialectVariant, DialectVariantMap } from '../types';

export function resolveDialect(value: DialectText | undefined, dialect: string): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  if (value[dialect]) return value[dialect];
  const first = Object.values(value)[0];
  return first ?? '';
}

/**
 * Resolves text using optional structured dialectVariants first (e.g. es-419 vs es-ES, pt-BR vs pt-PT),
 * falling back to DialectText resolution.
 */
export function resolveDialectText(
  value: DialectText | undefined,
  dialect: string,
  variants?: DialectVariantMap,
  field: keyof DialectVariant = 'target'
): string {
  const override = variants?.[dialect]?.[field];
  if (override && override.trim()) return override;
  return resolveDialect(value, dialect);
}

export function stripAccents(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿¡?!.,;:"'()\[\]—–\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function normalizeExact(str: string): string {
  return str
    .replace(/[¿¡?!.,;:"'()\[\]—–\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    const ca = a.charCodeAt(i - 1);
    for (let j = 1; j <= b.length; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

export type GradeStatus = 'exact' | 'accent' | 'typo' | 'wrong';

export interface GradeResult {
  status: GradeStatus;
  correct: boolean;
  expected: string;
  feedback?: string;
}

/**
 * Forgiving answer grader used across Lessons, Review "Type it", Weak Spots, and CEFR Checkpoints.
 * - Exact match -> { status: 'exact', correct: true }
 * - Accent/diacritic-only difference -> { status: 'accent', correct: true, feedback: 'Almost! Watch the accent: ...' }
 * - Minor typo (Levenshtein <= 1 on >= 4 chars, or <= 2 on >= 14 chars) -> { status: 'typo', correct: true, feedback: 'Close enough! Spelling: ...' }
 */
export function gradeTypedAnswer(
  input: string,
  expected: string,
  acceptedAnswers: string[] = []
): GradeResult {
  const candidates = [expected, ...acceptedAnswers].filter((c) => typeof c === 'string' && c.trim().length > 0);
  const normIn = normalizeExact(input);
  if (!normIn || candidates.length === 0) {
    return { status: 'wrong', correct: false, expected };
  }

  for (const c of candidates) {
    if (normIn === normalizeExact(c)) {
      return { status: 'exact', correct: true, expected: c };
    }
  }

  const strippedIn = stripAccents(input);
  for (const c of candidates) {
    if (strippedIn && strippedIn === stripAccents(c)) {
      return {
        status: 'accent',
        correct: true,
        expected: c,
        feedback: `Almost! Watch the accent: ${c}`
      };
    }
  }

  // Typo tolerance on accent-folded strings
  for (const c of candidates) {
    const strippedC = stripAccents(c);
    if (!strippedC) continue;
    const maxDist = strippedC.length >= 14 ? 2 : strippedC.length >= 4 ? 1 : 0;
    if (maxDist > 0 && levenshtein(strippedIn, strippedC) <= maxDist) {
      return {
        status: 'typo',
        correct: true,
        expected: c,
        feedback: `Close enough! Spelling: ${c}`
      };
    }
  }

  return { status: 'wrong', correct: false, expected };
}

export type AnswerCheck = 'exact' | 'accent-close' | 'wrong';

export function checkTypedAnswer(input: string, expected: string, extras: string[] = []): AnswerCheck {
  const res = gradeTypedAnswer(input, expected, extras);
  if (res.status === 'exact') return 'exact';
  if (res.status === 'accent' || res.status === 'typo') return 'accent-close';
  return 'wrong';
}


export function toneColorClass(tone?: number): string {
  if (!tone) return '';
  if (tone === 1) return 'tone-1';
  if (tone === 2) return 'tone-2';
  if (tone === 3) return 'tone-3';
  if (tone === 4) return 'tone-4';
  return 'tone-5';
}

export function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

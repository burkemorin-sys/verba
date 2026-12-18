import { DialectText } from '../types';

export function resolveDialect(value: DialectText | undefined, dialect: string): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  if (value[dialect]) return value[dialect];
  const first = Object.values(value)[0];
  return first ?? '';
}

export function stripAccents(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿¡?!.,;:"'()\[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function normalizeExact(str: string): string {
  return str
    .replace(/[¿¡?!.,;:"'()\[\]]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export type AnswerCheck = 'exact' | 'accent-close' | 'wrong';

export function checkTypedAnswer(input: string, expected: string, extras: string[] = []): AnswerCheck {
  const candidates = [expected, ...extras];
  const normIn = normalizeExact(input);
  if (!normIn) return 'wrong';
  for (const c of candidates) {
    if (normIn === normalizeExact(c)) return 'exact';
  }
  const strippedIn = stripAccents(input);
  for (const c of candidates) {
    if (strippedIn && strippedIn === stripAccents(c)) return 'accent-close';
  }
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

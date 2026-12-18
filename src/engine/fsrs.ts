import { FSRSCardRecord, Rating } from '../types';

const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_MS = 60 * 1000;

/**
 * Clean FSRS-4.5-inspired spaced repetition scheduler.
 * Tracks stability (days), difficulty (1..10), state, reps, and lapses.
 */
const W = {
  initS: [0.4, 1.1, 2.8, 6.5], // initial stability in days for Again, Hard, Good, Easy
  initD: [7.2, 5.8, 4.6, 3.2], // initial difficulty
  targetRetention: 0.9
};

export function createNewRecord(cardId: string, now = Date.now()): FSRSCardRecord {
  return {
    cardId,
    state: 'new',
    stability: 0,
    difficulty: 5.0,
    reps: 0,
    lapses: 0,
    due: now
  };
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function retrievability(elapsedDays: number, stability: number): number {
  if (stability <= 0) return 0;
  return Math.pow(1 + elapsedDays / (9 * stability), -1);
}

export function nextIntervalMs(record: FSRSCardRecord, rating: Rating, now = Date.now()): { next: FSRSCardRecord; intervalMs: number } {
  const prev = record;
  let stability = prev.stability;
  let difficulty = prev.difficulty;
  let state = prev.state;
  let reps = prev.reps + 1;
  let lapses = prev.lapses;
  let intervalMs: number;

  if (prev.state === 'new') {
    stability = W.initS[rating - 1];
    difficulty = W.initD[rating - 1];
    if (rating === 1) {
      state = 'learning';
      intervalMs = 2 * MIN_MS;
      lapses += 1;
    } else if (rating === 2) {
      state = 'learning';
      intervalMs = 10 * MIN_MS;
    } else if (rating === 3) {
      state = 'review';
      intervalMs = Math.round(stability * DAY_MS);
    } else {
      state = 'review';
      intervalMs = Math.round(stability * DAY_MS);
    }
  } else {
    const elapsedDays = prev.lastReview ? Math.max(0, (now - prev.lastReview) / DAY_MS) : 0;
    const r = prev.stability > 0 ? retrievability(elapsedDays, prev.stability) : 0.9;

    // Update difficulty with mean reversion toward 5
    const deltaD = rating === 1 ? 1.4 : rating === 2 ? 0.5 : rating === 3 ? -0.15 : -0.75;
    difficulty = clamp(difficulty + deltaD * (1 - 0.1 * (difficulty - 5) / 5), 1.2, 9.8);

    if (rating === 1) {
      state = 'relearning';
      lapses += 1;
      stability = clamp(Math.max(0.4, prev.stability * 0.35), 0.4, 365);
      intervalMs = 5 * MIN_MS;
    } else {
      state = 'review';
      const hardFactor = rating === 2 ? 0.8 : 1.0;
      const easyBonus = rating === 4 ? 1.35 : 1.0;
      const growth = 1 + (11 - difficulty) * 0.22 * Math.pow(Math.max(0.5, stability), -0.15) * (Math.exp(0.8 * (1 - r)) - 0.15);
      stability = clamp(Math.max(0.8, prev.stability * Math.max(1.15, growth * hardFactor * easyBonus)), 0.8, 3650);
      const rawDays = Math.max(1, Math.round(stability));
      intervalMs = rawDays * DAY_MS;
    }
  }

  return {
    next: {
      cardId: prev.cardId,
      state,
      stability: Number(stability.toFixed(2)),
      difficulty: Number(difficulty.toFixed(2)),
      reps,
      lapses,
      due: now + intervalMs,
      lastReview: now
    },
    intervalMs
  };
}

export function formatInterval(ms: number): string {
  const mins = Math.round(ms / MIN_MS);
  if (mins < 60) return `${Math.max(1, mins)}m`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.round(ms / DAY_MS);
  if (days < 30) return `${days}d`;
  const months = (days / 30).toFixed(1).replace(/\.0$/, '');
  if (days < 365) return `${months}mo`;
  const years = (days / 365).toFixed(1).replace(/\.0$/, '');
  return `${years}y`;
}

export function isMastered(rec?: FSRSCardRecord): boolean {
  return !!rec && rec.state === 'review' && rec.stability >= 10 && rec.reps >= 2;
}

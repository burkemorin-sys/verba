import { CEFRLevel, DeckCard, LanguagePack, LanguageProgress, DailyPlanState, LabDrillId } from '../types';
import { todayKey } from './text';
import { isFoundationsCardId } from './foundationsCards';

export const REVIEW_GOAL_OPTIONS = [8, 12, 15, 20];
export const DEFAULT_REVIEW_GOAL = 12;
export const CEFR_ORDER: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

export const LAB_DRILL_LABEL: Record<LabDrillId, string> = {
  shadowing: 'Shadowing',
  conjugation: 'Conjugation Trainer',
  grammar: 'Grammar Drills',
  roleplay: 'Roleplay'
};

export const LAB_DRILL_TARGET: Record<LabDrillId, number> = {
  shadowing: 3,
  conjugation: 5,
  grammar: 5,
  roleplay: 1
};

export function labDrillGoalText(drill: LabDrillId): string {
  if (drill === 'shadowing') return '3 sentences · ~3 min';
  if (drill === 'roleplay') return '1 exchange · ~3 min';
  return '5 answers · ~3 min';
}

export function reviewGoalOf(progress: LanguageProgress): number {
  const g = progress.reviewGoal;
  return g && REVIEW_GOAL_OPTIONS.includes(g) ? g : DEFAULT_REVIEW_GOAL;
}

function freshPlan(): DailyPlanState {
  return { date: todayKey(), reviewSession: [], reviewDone: [], reviewExtra: [], lessonDone: false, readDone: false, labDone: false, labProgress: 0 };
}

/** Returns today's plan, resetting it when the local date has changed. */
export function getTodayPlan(progress: LanguageProgress): DailyPlanState {
  const p = progress.dailyPlan;
  if (p && p.date === todayKey()) {
    return {
      ...freshPlan(),
      ...p,
      reviewSession: Array.isArray(p.reviewSession) ? p.reviewSession : [],
      reviewDone: Array.isArray(p.reviewDone) ? p.reviewDone : [],
      reviewExtra: Array.isArray(p.reviewExtra) ? p.reviewExtra : []
    };
  }
  return freshPlan();
}

function allCards(progress: LanguageProgress, pack: LanguagePack): DeckCard[] {
  return [...progress.customCards, ...pack.deck];
}

/** Picks up to count cards: due reviews first (oldest due first), then new cards near the current CEFR level. */
export function pickReviewCards(progress: LanguageProgress, pack: LanguagePack, count: number, exclude: Set<string>): string[] {
  if (count <= 0) return [];
  const now = Date.now();
  const cards = allCards(progress, pack).filter((c) => !exclude.has(c.id));
  const due: DeckCard[] = [];
  const fresh: DeckCard[] = [];
  // Foundations words the learner just met but hasn't reviewed yet lead the session,
  // so the first post-Foundations Review opens with "Look what I already remember!" cards.
  const fdFresh: DeckCard[] = [];
  for (const c of cards) {
    const rec = progress.fsrs[c.id];
    if (isFoundationsCardId(c.id) && (!rec || rec.reps === 0)) {
      fdFresh.push(c);
      continue;
    }
    if (!rec) fresh.push(c);
    else if (rec.due <= now) due.push(c);
  }
  due.sort((a, b) => (progress.fsrs[a.id]?.due ?? 0) - (progress.fsrs[b.id]?.due ?? 0));
  const level = progress.placedLevel || 'A1';
  const li = CEFR_ORDER.indexOf(level);
  const dist = (c: DeckCard) => {
    const ci = CEFR_ORDER.indexOf(c.level);
    if (ci === li) return 0;
    return ci < li ? (li - ci) * 2 - 1 : (ci - li) * 2;
  };
  const freshSorted = fresh
    .map((c, i) => ({ c, i }))
    .sort((a, b) => dist(a.c) - dist(b.c) || a.i - b.i)
    .map((x) => x.c);
  return [...fdFresh, ...due, ...freshSorted].slice(0, count).map((c) => c.id);
}

/** Ensures today's review session exists and matches the daily goal. Returns the same object if nothing changed. */
export function ensureDailyPlan(progress: LanguageProgress, pack: LanguagePack): LanguageProgress {
  const plan = getTodayPlan(progress);
  const goal = reviewGoalOf(progress);
  const ids = new Set(allCards(progress, pack).map((c) => c.id));
  let session = plan.reviewSession.filter((id) => ids.has(id));
  const done = plan.reviewDone.filter((id) => session.includes(id));
  let changed = !progress.dailyPlan || progress.dailyPlan.date !== plan.date || session.length !== plan.reviewSession.length;

  if (session.length === 0) {
    session = pickReviewCards(progress, pack, goal, new Set());
    changed = true;
  } else {
    const pending = session.length - done.length;
    if (session.length < goal && pending > 0) {
      const add = pickReviewCards(progress, pack, goal - session.length, new Set([...session, ...plan.reviewExtra]));
      if (add.length) {
        session = [...session, ...add];
        changed = true;
      }
    } else if (session.length > goal && pending > 0) {
      const target = Math.max(goal, done.length);
      const keep: string[] = [];
      for (const id of session) {
        if (done.includes(id) || keep.length < target) keep.push(id);
      }
      if (keep.length !== session.length) {
        session = keep;
        changed = true;
      }
    }
  }
  if (!changed) return progress;
  return { ...progress, dailyPlan: { ...plan, reviewSession: session, reviewDone: done } };
}

export interface ReviewStatus {
  goal: number;
  total: number;
  done: number;
  left: number;
  complete: boolean;
  remaining: string[];
}

export function reviewStatus(progress: LanguageProgress): ReviewStatus {
  const plan = getTodayPlan(progress);
  const doneSet = new Set(plan.reviewDone);
  const remaining = plan.reviewSession.filter((id) => !doneSet.has(id));
  const total = plan.reviewSession.length;
  const done = total - remaining.length;
  return { goal: reviewGoalOf(progress), total, done, left: remaining.length, complete: remaining.length === 0, remaining };
}

export function recordReviewInPlan(progress: LanguageProgress, cardId: string): LanguageProgress {
  const plan = getTodayPlan(progress);
  if (plan.reviewSession.includes(cardId) && !plan.reviewDone.includes(cardId)) {
    return { ...progress, dailyPlan: { ...plan, reviewDone: [...plan.reviewDone, cardId] } };
  }
  if (plan.reviewExtra.includes(cardId)) {
    return { ...progress, dailyPlan: { ...plan, reviewExtra: plan.reviewExtra.filter((id) => id !== cardId) } };
  }
  return progress.dailyPlan && progress.dailyPlan.date === plan.date ? progress : { ...progress, dailyPlan: plan };
}

/** Adds an optional extra batch (up to count cards) after today's session is complete. */
export function addExtraReview(progress: LanguageProgress, pack: LanguagePack, count = 10): LanguageProgress {
  const plan = getTodayPlan(progress);
  let extra = pickReviewCards(progress, pack, count, new Set([...plan.reviewSession, ...plan.reviewExtra]));
  if (!extra.length) {
    // Nothing new or due: offer cards already seen, preferring ones not reviewed today.
    extra = allCards(progress, pack).filter((c) => !plan.reviewExtra.includes(c.id)).slice(0, count).map((c) => c.id);
  }
  return { ...progress, dailyPlan: { ...plan, reviewExtra: [...plan.reviewExtra, ...extra] } };
}

export function markPlanStep(progress: LanguageProgress, step: 'lessonDone' | 'readDone' | 'labDone'): LanguageProgress {
  const plan = getTodayPlan(progress);
  if (plan[step] && progress.dailyPlan && progress.dailyPlan.date === plan.date) return progress;
  return { ...progress, dailyPlan: { ...plan, [step]: true } };
}

export function todaysLabDrill(pack: LanguagePack, date = new Date()): LabDrillId {
  const order: LabDrillId[] = pack.conjugation.supported
    ? ['shadowing', 'conjugation', 'grammar', 'roleplay']
    : ['shadowing', 'grammar', 'roleplay'];
  const dayNumber = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return order[((dayNumber % order.length) + order.length) % order.length];
}

export function recordLabProgress(progress: LanguageProgress, pack: LanguagePack, drill: LabDrillId, amount = 1): LanguageProgress {
  const plan = getTodayPlan(progress);
  if (drill !== todaysLabDrill(pack) || plan.labDone) {
    return progress.dailyPlan && progress.dailyPlan.date === plan.date ? progress : { ...progress, dailyPlan: plan };
  }
  const labProgress = plan.labProgress + amount;
  return { ...progress, dailyPlan: { ...plan, labProgress, labDone: labProgress >= LAB_DRILL_TARGET[drill] } };
}

/** The single next unfinished lesson at or above the placed level. */
export function nextLessonFor(progress: LanguageProgress, pack: LanguagePack) {
  const placedIdx = progress.placedLevel ? CEFR_ORDER.indexOf(progress.placedLevel) : 0;
  return (
    pack.curriculum.find((l) => CEFR_ORDER.indexOf(l.level) >= placedIdx && !progress.completedLessons.includes(l.id)) ||
    pack.curriculum.find((l) => !progress.completedLessons.includes(l.id)) ||
    null
  );
}

/** Today's recommended story: first unread at/above placed level, else first unread, else the first story. */
export function recommendedStoryFor(progress: LanguageProgress, pack: LanguagePack) {
  const placedIdx = progress.placedLevel ? CEFR_ORDER.indexOf(progress.placedLevel) : 0;
  return (
    pack.stories.find((s) => !progress.readStories.includes(s.id) && CEFR_ORDER.indexOf(s.level) >= placedIdx) ||
    pack.stories.find((s) => !progress.readStories.includes(s.id)) ||
    pack.stories[0] ||
    null
  );
}

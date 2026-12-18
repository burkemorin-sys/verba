import React from 'react';
import { LanguagePack, LanguageProgress } from '../types';
import { isMastered } from '../engine/fsrs';

const CEFR_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/** Same mastery rule as the Stats dashboard: FSRS review state, stability >= 10 days, reps >= 2. */
export function countMasteredWords(pack: LanguagePack, progress: LanguageProgress): number {
  const all = [...progress.customCards, ...pack.deck];
  return all.filter((c) => isMastered(progress.fsrs[c.id])).length;
}

export const CourseProgressBar: React.FC<{ pack: LanguagePack; progress: LanguageProgress }> = ({ pack, progress }) => {
  const lessons = pack.curriculum;
  const total = lessons.length;
  const ids = new Set(lessons.map((l) => l.id));
  const done = new Set(progress.completedLessons.filter((id) => ids.has(id))).size;
  const frac = total > 0 ? done / total : 0;
  const pct = Math.round(frac * 100);

  const levels = CEFR_ORDER.filter((lv) => lessons.some((l) => l.level === lv)).map((lv) => {
    const inLevel = lessons.filter((l) => l.level === lv);
    const levelDone = inLevel.filter((l) => progress.completedLessons.includes(l.id)).length;
    return { level: lv, count: inLevel.length, done: levelDone, complete: levelDone === inLevel.length };
  });
  const firstIncomplete = levels.findIndex((l) => !l.complete);

  const mastered = countMasteredWords(pack, progress);
  const glow = Math.max(0, (frac - 0.5) / 0.5); // glow ramps in from ~50% toward 100%
  const range = levels.length > 1 ? levels[0].level + ' \u2192 ' + levels[levels.length - 1].level : levels[0]?.level || '';

  const style = {
    ['--cp' as string]: frac.toFixed(4),
    ['--cp-glow' as string]: glow.toFixed(4)
  } as React.CSSProperties;

  return (
    <section
      className="course-progress"
      style={style}
      data-testid="course-progress"
      data-progress={pct}
      aria-label={'Course progress ' + range + ': ' + pct + '%, ' + done + ' of ' + total + ' lessons, ' + mastered + ' words mastered'}
    >
      <div className="course-progress-head">
        <div className="course-progress-title">
          Course Progress <span className="course-progress-range">{range}</span>
        </div>
        <div className="course-progress-meta">
          <span className="words-mastered-pill" data-testid="words-mastered" title="Words mastered: FSRS review cards with stability of 10+ days and 2+ reviews">
            <strong>{mastered}</strong> {mastered === 1 ? 'word' : 'words'} mastered
          </span>
          <span className="course-progress-pct" data-testid="course-progress-pct">
            {pct}% <span className="course-progress-count">· {done}/{total}</span>
          </span>
        </div>
      </div>
      <div
        className="course-progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label="Overall course completion"
      >
        <div className="course-progress-fill" data-testid="course-progress-fill" style={{ width: frac * 100 + '%' }} />
        {levels.slice(0, -1).map((lv, i) => {
          const boundary = (levels.slice(0, i + 1).reduce((a, l) => a + l.count, 0) / Math.max(1, total)) * 100;
          return <span key={lv.level} className="course-progress-tick" style={{ left: boundary + '%' }} aria-hidden="true" />;
        })}
      </div>
      <div className="course-progress-levels" aria-hidden="true">
        {levels.map((lv, i) => {
          const state = lv.complete ? ' complete' : i === firstIncomplete || lv.done > 0 ? ' reached' : '';
          return (
            <span key={lv.level} className={'course-progress-level' + state} style={{ flexGrow: lv.count }} data-testid={'course-level-' + lv.level}>
              {lv.level}
            </span>
          );
        })}
      </div>
    </section>
  );
};

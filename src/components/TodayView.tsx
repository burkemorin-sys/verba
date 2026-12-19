import React, { useState } from 'react';
import { AudioSpeed, DialectOption, FoundationsProgress, LabDrillId, LanguagePack, LanguageProgress, Lesson } from '../types';
import { LabSubTab } from './LabView';
import { computeStreak } from '../engine/storage';
import {
  LAB_DRILL_LABEL,
  LAB_DRILL_TARGET,
  getTodayPlan,
  labDrillGoalText,
  nextLessonFor,
  recommendedStoryFor,
  reviewStatus,
  todaysLabDrill
} from '../engine/dailyPlan';
import { IconCheck, IconChevronRight, IconPlay } from './Icons';
import { IconCompass } from './StudyFlow';
import { FoundationsView } from './FoundationsView';
import { CourseProgressBar } from './CourseProgressBar';
import { LanguageMascot } from './LanguageMascot';
import { todayKey } from '../engine/text';
import { getActiveWeakSpots } from '../engine/weakSpots';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  progress: LanguageProgress;
  dailyGoal: number;
  dueCount: number;
  onStartReview: () => void;
  onOpenLesson: (lesson: Lesson) => void;
  onOpenStory: (storyId: string) => void;
  onOpenLab: (sub?: LabSubTab) => void;
  onOpenPlacement: () => void;
  onOpenStudyFlow: () => void;
  onReplayCelebration?: () => void;
  audioSpeed: AudioSpeed;
  foundations: FoundationsProgress | null;
  onSelectFoundationsDay: (day: number) => void;
  onCompleteFoundationsDay: (day: number) => void;
  onSkipFoundations: () => void;
  onBeginDailySteps: () => void;
  onOpenFoundations: () => void;
}

export const TodayView: React.FC<Props> = ({
  pack,
  dialect,
  progress,
  onStartReview,
  onOpenLesson,
  onOpenStory,
  onOpenLab,
  onOpenPlacement,
  onOpenStudyFlow,
  onReplayCelebration,
  audioSpeed,
  foundations,
  onSelectFoundationsDay,
  onCompleteFoundationsDay,
  onSkipFoundations,
  onBeginDailySteps,
  onOpenFoundations
}) => {
  const streak = computeStreak(progress);
  const plan = getTodayPlan(progress);
  const review = reviewStatus(progress);
  const nextLesson = nextLessonFor(progress, pack);
  const story = recommendedStoryFor(progress, pack);
  const drill: LabDrillId = todaysLabDrill(pack);
  const drillTarget = LAB_DRILL_TARGET[drill];

  const steps = [
    { key: 'review', done: review.complete },
    { key: 'lesson', done: plan.lessonDone },
    { key: 'read', done: plan.readDone },
    { key: 'lab', done: plan.labDone }
  ];
  const doneCount = steps.filter((s) => s.done).length;
  const nextIdx = steps.findIndex((s) => !s.done);

  const openDrill = () => onOpenLab(drill);

  const cta = (() => {
    if (nextIdx === -1) return null;
    if (nextIdx === 0) return { label: review.done > 0 ? 'Continue Review (' + review.left + ' left)' : 'Start Review (' + review.left + ' left)', run: onStartReview };
    if (nextIdx === 1) return { label: nextLesson ? "Start Today's Lesson" : 'Open Review', run: nextLesson ? () => onOpenLesson(nextLesson) : onStartReview };
    if (nextIdx === 2) return { label: story ? "Read Today's Story" : 'Open Read', run: story ? () => onOpenStory(story.id) : () => {} };
    return { label: "Do Today's Lab Drill", run: openDrill };
  })();

  const reviewDetail = review.complete
    ? 'Done ✓'
    : review.done > 0
    ? review.done + ' of ' + review.total + ' done · ' + review.left + ' left'
    : review.left + ' cards left · ~5 min';

  const lessonDetail = plan.lessonDone
    ? 'Done ✓'
    : nextLesson
    ? nextLesson.level + ' · ' + nextLesson.title
    : 'All lessons complete · revisit any lesson below';

  const storyDetail = plan.readDone
    ? 'Done ✓'
    : story
    ? story.level + ' · ' + story.title
    : 'No stories yet';

  const labDetail = plan.labDone
    ? 'Done ✓'
    : LAB_DRILL_LABEL[drill] + ' · ' + (plan.labProgress > 0 ? Math.min(plan.labProgress, drillTarget) + ' / ' + drillTarget + ' · ' : '') + labDrillGoalText(drill);

  const rows: { n: number; title: string; detail: string; done: boolean; run: () => void; testId: string }[] = [
    { n: 1, title: 'Review', detail: reviewDetail, done: review.complete, run: onStartReview, testId: 'plan-step-review' },
    { n: 2, title: 'Lesson', detail: lessonDetail, done: plan.lessonDone, run: () => nextLesson && onOpenLesson(nextLesson), testId: 'plan-step-lesson' },
    { n: 3, title: 'Read', detail: storyDetail, done: plan.readDone, run: () => story && onOpenStory(story.id), testId: 'plan-step-read' },
    { n: 4, title: 'Lab', detail: labDetail, done: plan.labDone, run: openDrill, testId: 'plan-step-lab' }
  ];

  // Curriculum grouped by unit; the current unit (of the next lesson) starts expanded.
  const units = Array.from(new Set(pack.curriculum.map((l) => l.unit)));
  const currentUnit = (nextLesson || pack.curriculum[pack.curriculum.length - 1])?.unit;
  const [openUnits, setOpenUnits] = useState<Record<string, boolean>>({});
  const isOpen = (u: string) => (u in openUnits ? openUnits[u] : u === currentUnit);

  const activeWeakSpots = getActiveWeakSpots(progress);
  const weakTopics = Object.entries(progress.topicStats)
    .filter(([, s]) => s.total >= 2)
    .map(([topic, s]) => ({ topic, acc: Math.round((s.correct / s.total) * 100), total: s.total }))
    .sort((a, b) => a.acc - b.acc);

  return (
    <div className="stack">
      <CourseProgressBar pack={pack} progress={progress} />
      <LanguageMascot
        pack={pack}
        studiedToday={(progress.dailyLog.find((d) => d.date === todayKey())?.items ?? 0) > 0 || doneCount > 0}
        allDoneToday={doneCount === 4}
        streak={streak}
      />

      {foundations && (foundations.status === 'active' || foundations.status === 'summary') ? (
        <FoundationsView
          pack={pack}
          dialect={dialect}
          audioSpeed={audioSpeed}
          foundations={foundations}
          onSelectDay={onSelectFoundationsDay}
          onCompleteDay={onCompleteFoundationsDay}
          onSkip={onSkipFoundations}
          onBeginDailySteps={onBeginDailySteps}
          onRevisit={onOpenFoundations}
          onOpenStudyFlow={onOpenStudyFlow}
        />
      ) : (
      <>
      <section className="hero-card stack dp-card" aria-labelledby="daily-plan-title" data-testid="daily-plan">
        <div className="row-between" style={{ alignItems: 'flex-start', gap: 10 }}>
          <div style={{ minWidth: 0 }}>
            <p className="eyebrow">Daily Studio · {pack.meta.nativeName} ({dialect.shortLabel})</p>
            <h1 id="daily-plan-title" className="page-title" style={{ marginBottom: 2 }}>Today’s Plan</h1>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-muted)' }} data-testid="daily-plan-count">
              <strong style={{ color: 'var(--text)' }}>{doneCount} of 4 done</strong>
              {streak > 0 ? ' · ' + streak + '-day streak' : ''}
              {progress.placedLevel ? ' · Level ' + progress.placedLevel : ''}
            </p>
          </div>
          <button type="button" className="sf-pill" style={{ marginLeft: 0 }} onClick={onOpenStudyFlow} data-testid="study-flow-btn" aria-haspopup="dialog">
            <IconCompass size={15} /> Study Flow
          </button>
        </div>

        <div className="dp-bar" role="progressbar" aria-valuemin={0} aria-valuemax={4} aria-valuenow={doneCount} aria-label="Today's plan progress">
          <div className="dp-bar-fill" style={{ width: (doneCount / 4) * 100 + '%' }} />
        </div>

        {cta ? (
          <button className="btn btn-primary btn-full dp-cta" onClick={cta.run} data-testid="daily-plan-cta">
            <IconPlay size={16} /> {cta.label}
          </button>
        ) : (
          <div className="dp-all-done" data-testid="daily-plan-all-done">
            <div className="dp-all-done-icon"><IconCheck size={22} /></div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>All Done for Today!</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>All 4 steps complete. Enjoy the rest of your day, or keep exploring below.</div>
              {onReplayCelebration && (
                <button type="button" className="btn btn-secondary btn-sm dp-replay" onClick={onReplayCelebration} data-testid="replay-celebration">
                  🎉 Replay celebration
                </button>
              )}
            </div>
          </div>
        )}

        <ol className="dp-list">
          {rows.map((r, i) => (
            <li key={r.n}>
              <button
                type="button"
                className={'dp-row' + (r.done ? ' done' : '') + (i === nextIdx ? ' next' : '')}
                onClick={r.run}
                data-testid={r.testId}
                aria-label={r.title + ': ' + r.detail}
              >
                <span className={'dp-check' + (r.done ? ' done' : '')} aria-hidden="true">
                  {r.done ? <IconCheck size={16} /> : r.n}
                </span>
                <span className="dp-row-text">
                  <span className="dp-row-title">
                    {r.title}
                    {i === nextIdx && <span className="dp-next-tag">Up next</span>}
                  </span>
                  <span className={'dp-row-detail' + (r.done ? ' done' : '')}>{r.detail}</span>
                </span>
                <IconChevronRight size={18} />
              </button>
            </li>
          ))}
        </ol>
      </section>

      {/* Quick access to 7-Day Foundations for ES/PT/DE */}
      {foundations && (foundations.status === 'completed' || foundations.status === 'skipped') && (
        <div className="card-flat row-between" style={{ marginTop: 4, gap: 10 }} data-testid="today-foundations-card">
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 14.5 }}>7-Day Foundations</div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              {foundations.completedDays.length >= 7
                ? 'All 7 days complete · Replay core words & verb charts anytime.'
                : 'Review ~140 essential beginner words & present-tense verb charts.'}
            </div>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenFoundations} data-testid="open-foundations-btn">
            {foundations.completedDays.length >= 7 ? 'Replay' : 'Open'}
          </button>
        </div>
      )}

      {/* Placement check banner if not placed yet */}
      {!progress.placedLevel && (
        <div className="card-flat row-between" style={{ marginTop: 4 }}>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>Already know some {pack.meta.name}?</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Take a 2-minute placement check to calibrate your starting CEFR level.
            </div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={onOpenPlacement} data-testid="placement-btn">
            Place Me
          </button>
        </div>
      )}

      {/* Closed-Loop Weak Spots Mini-Drill (surfaces when >= 3 active weak spots) */}
      {activeWeakSpots.length >= 3 && (
        <div className="card-flat row-between" style={{ gap: 10 }} data-testid="today-weak-spots-card">
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>
              Weak Spots Ready ({activeWeakSpots.length})
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              Target words you missed recently — nail each 2× to clear it.
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onOpenLab('weakspots')}
            data-testid="today-weak-spots-btn"
          >
            Drill Now
          </button>
        </div>
      )}

      {/* Weak Spots */}
      {weakTopics.length > 0 && (
        <div className="card-flat stack" style={{ gap: 8 }}>
          <div className="row-between">
            <span style={{ fontWeight: 700, fontSize: 14 }}>Focus Areas</span>
            <button className="btn btn-ghost btn-sm" onClick={() => onOpenLab('grammar')}>
              Drill Now
            </button>
          </div>
          <div className="row-wrap">
            {weakTopics.slice(0, 3).map((w) => (
              <span key={w.topic} className={'pill ' + (w.acc < 70 ? 'pill-warn' : 'pill-ok')}>
                {w.topic} · {w.acc}%
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Bonus Arcade Launcher — separate from the 4-step daily flow */}
      <button
        type="button"
        className="bonus-arcade-card"
        onClick={() => onOpenLab('games')}
        data-testid="today-bonus-arcade"
      >
        <div className="bonus-arcade-icon" aria-hidden="true">🎮</div>
        <div style={{ flex: 1, textAlign: 'left' }}>
          <div className="bonus-arcade-title">Bonus Arcade · Play Anytime</div>
          <div className="bonus-arcade-sub">
            Word Intercept · 5× in a row masters a word
          </div>
        </div>
        <IconChevronRight size={17} />
      </button>

      {/* Full Curriculum, grouped by collapsible units */}
      <div className="section-heading">
        <span>Full Curriculum ({progress.completedLessons.length}/{pack.curriculum.length})</span>
        <span style={{ fontSize: 12, fontWeight: 500, textTransform: 'none' }}>{units.length} units</span>
      </div>

      {units.map((unit, ui) => {
        const lessons = pack.curriculum.filter((l) => l.unit === unit);
        const done = lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
        const open = isOpen(unit);
        return (
          <div key={unit} className="stack" style={{ gap: 8 }}>
            <button
              type="button"
              className="unit-toggle"
              onClick={() => setOpenUnits((prev) => ({ ...prev, [unit]: !open }))}
              aria-expanded={open}
              data-testid={'unit-toggle-' + ui}
            >
              <span className="unit-toggle-text">
                <span className="unit-toggle-title">{unit}</span>
                <span className="unit-toggle-sub">
                  {done}/{lessons.length} lessons{unit === currentUnit ? ' · Current unit' : ''}
                </span>
              </span>
              <span className={'unit-chevron' + (open ? ' open' : '')} aria-hidden="true">
                <IconChevronRight size={18} />
              </span>
            </button>
            {open &&
              lessons.map((lesson) => {
                const isDone = progress.completedLessons.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    className="flow-step"
                    onClick={() => onOpenLesson(lesson)}
                    data-testid={'lesson-' + lesson.id}
                  >
                    <div className={'flow-num ' + (isDone ? 'done' : '')}>
                      {isDone ? <IconCheck size={15} /> : lesson.level}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 14.5 }}>{lesson.title}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{lesson.subtitle}</div>
                    </div>
                    <IconChevronRight size={17} />
                  </button>
                );
              })}
          </div>
        );
      })}
      </>
      )}
    </div>
  );
};

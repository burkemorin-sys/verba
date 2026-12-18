import React, { useState } from 'react';
import { DialectOption, LanguagePack, LanguageProgress, Lesson } from '../types';
import { computeStreak, todayItemCount } from '../engine/storage';
import { IconCheck, IconChevronRight, IconPlay } from './Icons';
import { IconCompass } from './StudyFlow';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  progress: LanguageProgress;
  dailyGoal: number;
  dueCount: number;
  onStartReview: () => void;
  onOpenLesson: (lesson: Lesson) => void;
  onOpenStory: (storyId: string) => void;
  onOpenLab: (subtab?: 'conjugation' | 'grammar' | 'shadowing' | 'roleplay') => void;
  onOpenPlacement: () => void;
  onOpenStudyFlow: () => void;
}

export const TodayView: React.FC<Props> = ({
  pack,
  dialect,
  progress,
  dailyGoal,
  dueCount,
  onStartReview,
  onOpenLesson,
  onOpenStory,
  onOpenLab,
  onOpenPlacement,
  onOpenStudyFlow
}) => {
  const doneToday = todayItemCount(progress);
  const pct = Math.min(100, Math.round((doneToday / Math.max(1, dailyGoal)) * 100));
  const streak = computeStreak(progress);
  const r = 32;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);

  const [levelFilter, setLevelFilter] = useState<string>('ALL');
  const cefrOrder = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const placedIdx = progress.placedLevel ? cefrOrder.indexOf(progress.placedLevel) : 0;
  const nextLesson =
    pack.curriculum.find((l) => cefrOrder.indexOf(l.level) >= placedIdx && !progress.completedLessons.includes(l.id)) ||
    pack.curriculum.find((l) => !progress.completedLessons.includes(l.id)) ||
    pack.curriculum[0];
  const nextStory =
    pack.stories.find((s) => !progress.readStories.includes(s.id)) || pack.stories[0];

  // Find weakest grammar topic if any
  const weakTopics = Object.entries(progress.topicStats)
    .filter(([, s]) => s.total >= 2)
    .map(([topic, s]) => ({ topic, acc: Math.round((s.correct / s.total) * 100), total: s.total }))
    .sort((a, b) => a.acc - b.acc);

  const handleStartGuidedSession = () => {
    if (dueCount > 0) {
      onStartReview();
    } else if (nextLesson && !progress.completedLessons.includes(nextLesson.id)) {
      onOpenLesson(nextLesson);
    } else if (nextStory) {
      onOpenStory(nextStory.id);
    } else {
      onOpenLab('grammar');
    }
  };

  const availLevels = cefrOrder.filter((lvl) => pack.curriculum.some((l) => l.level === lvl));
  const filteredCurriculum = pack.curriculum.filter((l) => levelFilter === 'ALL' || l.level === levelFilter);
  const units = Array.from(new Set(filteredCurriculum.map((l) => l.unit)));

  return (
    <div className="stack">
      <div className="hero-card stack">
        <div className="row-between" style={{ alignItems: 'flex-start' }}>
          <div>
            <p className="eyebrow">Daily Studio · {pack.meta.nativeName} ({dialect.shortLabel})</p>
            <h1 className="page-title" style={{ marginBottom: 4 }}>Today’s Session</h1>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)' }}>
              {streak > 0 ? `${streak}-day streak · ` : ''}
              {progress.placedLevel ? `Level ${progress.placedLevel} · ` : ''}
              10–15 min focused flow
            </p>
          </div>
          <div className="ring-wrap" aria-label={`${doneToday} of ${dailyGoal} daily items`}>
            <svg width="78" height="78" viewBox="0 0 78 78">
              <circle cx="39" cy="39" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="6" />
              <circle
                cx="39"
                cy="39"
                r={r}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={offset}
                transform="rotate(-90 39 39)"
              />
            </svg>
            <div className="ring-center">
              <span className="ring-val">{doneToday}/{dailyGoal}</span>
              <span className="ring-lbl">today</span>
            </div>
          </div>
        </div>

        <button className="btn btn-primary btn-full" onClick={handleStartGuidedSession} data-testid="start-today-btn">
          <IconPlay size={16} />
          {dueCount > 0
            ? `Start Today’s Session (${dueCount} due reviews)`
            : nextLesson
            ? `Continue: ${nextLesson.title}`
            : 'Open Grammar Lab'}
        </button>
      </div>

      {/* 4-Step Daily Guided Flow */}
      <div className="section-heading">
        <span>Guided Flow</span>
        <button type="button" className="sf-pill" onClick={onOpenStudyFlow} data-testid="study-flow-btn" aria-haspopup="dialog">
          <IconCompass size={15} /> Study Flow
        </button>
      </div>

      <div className="stack" style={{ gap: 8 }}>
        <button className="flow-step" onClick={onStartReview}>
          <div className={`flow-num ${dueCount === 0 ? 'done' : ''}`}>
            {dueCount === 0 ? <IconCheck size={16} /> : '1'}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>FSRS Sentence Reviews</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              {dueCount > 0 ? `${dueCount} cards ready for recall in context` : 'All caught up — practice new cards anytime'}
            </div>
          </div>
          <IconChevronRight size={18} />
        </button>

        {nextLesson && (
          <button className="flow-step flow-step-2" onClick={() => onOpenLesson(nextLesson)}>
            <div className={`flow-num ${progress.completedLessons.includes(nextLesson.id) ? 'done' : ''}`}>
              {progress.completedLessons.includes(nextLesson.id) ? <IconCheck size={16} /> : '2'}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>{nextLesson.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                {nextLesson.level} · {nextLesson.durationMin} min grammar & pattern lesson
              </div>
            </div>
            <IconChevronRight size={18} />
          </button>
        )}

        {nextStory && (
          <button className="flow-step flow-step-3" onClick={() => onOpenStory(nextStory.id)}>
            <div className={`flow-num ${progress.readStories.includes(nextStory.id) ? 'done' : ''}`}>
              {progress.readStories.includes(nextStory.id) ? <IconCheck size={16} /> : '3'}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 15 }}>Read: {nextStory.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                {nextStory.level} · Tap-to-translate story ({nextStory.readingMin} min)
              </div>
            </div>
            <IconChevronRight size={18} />
          </button>
        )}

        <button className="flow-step" onClick={() => onOpenLab('roleplay')}>
          <div className="flow-num">4</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 15 }}>Active Production & Shadowing</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Speak aloud in Shadowing Studio or run a real-world Roleplay
            </div>
          </div>
          <IconChevronRight size={18} />
        </button>
      </div>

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
              <span key={w.topic} className={`pill ${w.acc < 70 ? 'pill-warn' : 'pill-ok'}`}>
                {w.topic} · {w.acc}%
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Curriculum Roadmap */}
      <div className="section-heading">
        <span>Curriculum ({progress.completedLessons.length}/{pack.curriculum.length})</span>
      </div>
      {availLevels.length > 1 && (
        <div className="seg-control" style={{ marginBottom: 4 }}>
          {['ALL', ...availLevels].map((lvl) => (
            <button
              key={lvl}
              className={`seg-btn ${levelFilter === lvl ? 'active' : ''}`}
              onClick={() => setLevelFilter(lvl)}
              data-testid={`curr-filter-${lvl}`}
            >
              {lvl}
            </button>
          ))}
        </div>
      )}

      {units.map((unit) => (
        <div key={unit} className="stack" style={{ gap: 8 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', marginTop: 4 }}>{unit}</div>
          {filteredCurriculum
            .filter((l) => l.unit === unit)
            .map((lesson) => {
              const done = progress.completedLessons.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  className="flow-step"
                  onClick={() => onOpenLesson(lesson)}
                  data-testid={`lesson-${lesson.id}`}
                >
                  <div className={`flow-num ${done ? 'done' : ''}`}>
                    {done ? <IconCheck size={15} /> : lesson.level}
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
      ))}
    </div>
  );
};

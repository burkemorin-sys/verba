import React, { useEffect, useRef } from 'react';
import { IconBook, IconX } from './Icons';

export type StudyFlowTarget = 'settings' | 'placement' | 'foundations' | 'review' | 'lesson' | 'read' | 'lab' | 'stats';

export const IconCompass: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.25" />
    <path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z" />
  </svg>
);

const Step: React.FC<{
  num: string;
  title: string;
  time: string;
  children: React.ReactNode;
  action?: string;
  onAction?: () => void;
  testId?: string;
}> = ({ num, title, time, children, action, onAction, testId }) => (
  <li className="sf-step">
    <div className="sf-num" aria-hidden="true">{num}</div>
    <div className="sf-body">
      <div className="sf-step-head">
        <span className="sf-step-title">{title}</span>
        <span className="sf-time">{time}</span>
      </div>
      <p className="sf-text">{children}</p>
      {action && onAction && (
        <button type="button" className="sf-jump" onClick={onAction} data-testid={testId}>
          {action} <span aria-hidden="true">→</span>
        </button>
      )}
    </div>
  </li>
);

export const StudyFlowModal: React.FC<{
  languageName: string;
  supportsFoundations?: boolean;
  onGo: (target: StudyFlowTarget) => void;
  onClose: () => void;
}> = ({ languageName, supportsFoundations, onGo, onClose }) => {
  const sheetRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    sheetRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="popover-backdrop" onClick={onClose} data-testid="study-flow-modal">
      <div
        ref={sheetRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="study-flow-title"
        className="popover-sheet sf-sheet"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sf-header">
          <div>
            <p className="eyebrow" style={{ margin: 0 }}>Recommended workflow · {languageName}</p>
            <h2 id="study-flow-title" className="sf-title">Study Flow</h2>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close" data-testid="study-flow-close">
            <IconX size={17} />
          </button>
        </div>

        <p className="sf-intro">A simple routine that works for Spanish, German, Portuguese, French and Mandarin. About 15–20 minutes a day.</p>

        <section className="sf-card" aria-labelledby="sf-setup">
          <div className="sf-card-head">
            <span className="sf-kicker">Start here</span>
            <span className="sf-time">2 min</span>
          </div>
          <h3 id="sf-setup" className="sf-card-title">Day 1 Setup</h3>
          <p className="sf-text">
            Open <strong>Settings</strong> to choose your dialect (e.g., Latin America or Spain) and your <strong>Student</strong> setting
            (Male/Female), then run the <strong>Placement Check</strong> so Verba starts you at the right CEFR level (A1–C2).
          </p>
          <div className="sf-actions">
            <button type="button" className="sf-jump" onClick={() => onGo('settings')} data-testid="sf-open-settings">Open Settings <span aria-hidden="true">→</span></button>
            <button type="button" className="sf-jump" onClick={() => onGo('placement')} data-testid="sf-open-placement">Placement Check <span aria-hidden="true">→</span></button>
          </div>
        </section>

        {supportsFoundations && (
          <section className="sf-card" aria-labelledby="sf-foundations">
            <div className="sf-card-head">
              <span className="sf-kicker">Stage 1 · Ramp-Up</span>
              <span className="sf-time">7 days</span>
            </div>
            <h3 id="sf-foundations" className="sf-card-title">7-Day Foundations</h3>
            <p className="sf-text">
              Start with ~140 high-frequency words (greetings, pronouns, numbers, days, top verbs, everyday nouns &amp; adjectives) paired with basic present-tense conjugation charts before unlocking the 4 daily tasks.
            </p>
            <div className="sf-actions">
              <button type="button" className="sf-jump" onClick={() => onGo('foundations')} data-testid="sf-open-foundations">
                Open 7-Day Foundations <span aria-hidden="true">→</span>
              </button>
            </div>
          </section>
        )}

        <div className="sf-section-label">
          <span>{supportsFoundations ? 'Stage 2 · Daily 15–20 min loop' : 'Daily 15–20 min loop'}</span>
          <span>4 daily tasks</span>
        </div>
        <ol className="sf-steps">
          <Step num="1" title="Review" time="5 min" action="Open Review" testId="sf-open-review" onAction={() => onGo('review')}>
            Clear due sentence cards first while you’re fresh. Listen before flipping, say the sentence out loud, and rate your recall honestly so spaced repetition brings hard cards back sooner.
          </Step>
          <Step num="2" title="Today" time="5–10 min" action="Start Lesson" testId="sf-start-lesson" onAction={() => onGo('lesson')}>
            Do one structured lesson in your current unit to pick up new vocabulary and grammar in context.
          </Step>
          <Step num="3" title="Read" time="5 min" action="Open Read" testId="sf-open-read" onAction={() => onGo('read')}>
            Open a graded story or essay at your level. Tap <strong>Listen All</strong> to hear the flow, tap unfamiliar words for instant translations, and add useful ones to your Review deck.
          </Step>
          <Step num="4" title="Lab" time="3–5 min" action="Open Lab" testId="sf-open-lab" onAction={() => onGo('lab')}>
            Finish with one active-output drill. Rotate daily between <strong>Shadowing</strong>, <strong>Conjugation Trainer</strong>, <strong>Grammar Drills</strong> and <strong>Roleplays</strong>.
          </Step>
        </ol>

        <section className="sf-card" aria-labelledby="sf-weekly">
          <div className="sf-card-head">
            <span className="sf-kicker">Once a week</span>
          </div>
          <h3 id="sf-weekly" className="sf-card-title">Weekly Check-in</h3>
          <p className="sf-text">Check <strong>Stats</strong> once a week to track your streak and level progress.</p>
          <div className="sf-actions">
            <button type="button" className="sf-jump" onClick={() => onGo('stats')} data-testid="sf-open-stats">Open Stats <span aria-hidden="true">→</span></button>
          </div>
        </section>

        <section className="sf-golden" aria-labelledby="sf-golden-title">
          <div className="sf-golden-icon" aria-hidden="true"><IconBook size={18} /></div>
          <div>
            <h3 id="sf-golden-title" className="sf-card-title">Golden Rule</h3>
            <p className="sf-text">
              If your <strong>Review</strong> pile ever grows, pause new lessons for a day or two and clear Reviews first. That’s what makes everything stick.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

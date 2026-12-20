import React, { useRef, useState } from 'react';
import { CEFRLevel, LanguagePack, LanguageProgress, PersistedState } from '../types';
import { isMastered } from '../engine/fsrs';
import { countMasteredWords } from './CourseProgressBar';
import { isFoundationsCardId } from '../engine/foundationsCards';
import { TravelPassport } from './TravelPassport';
import { computeStreak, exportStateJson, parseImportedState } from '../engine/storage';

interface Props {
  state: PersistedState;
  pack: LanguagePack;
  progress: LanguageProgress;
  onImportState: (next: PersistedState) => void;
  onResetLanguage: () => void;
  onLaunchGrammar: () => void;
  onLaunchCheckpoints?: () => void;
}

export const StatsView: React.FC<Props> = ({
  state,
  pack,
  progress,
  onImportState,
  onResetLanguage,
  onLaunchGrammar,
  onLaunchCheckpoints
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const allCards = [...progress.customCards, ...pack.deck];
  const mastered = countMasteredWords(pack, progress);
  // Foundations words count as learned in Words Mastered, so they are not also "In Learning".
  const learning = allCards.filter(
    (c) => progress.fsrs[c.id] && !isMastered(progress.fsrs[c.id]) && !isFoundationsCardId(c.id)
  ).length;
  const fdLearned = allCards.filter((c) => isFoundationsCardId(c.id) && !isMastered(progress.fsrs[c.id])).length;
  const retention = progress.totalReviews > 0
    ? Math.round((progress.totalCorrectReviews / progress.totalReviews) * 100)
    : null;
  const newCards = Math.max(0, allCards.length - mastered - learning - fdLearned);
  const masteredPct = allCards.length > 0 ? (mastered / allCards.length) * 100 : 0;
  const learningPct = allCards.length > 0 ? (learning / allCards.length) * 100 : 0;
  const streak = computeStreak(progress);
  const totalMins = Math.round(progress.dailyLog.reduce((a, d) => a + d.minutes, 0));

  // Last 7 days bar chart
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const key = `${y}-${m}-${day}`;
    const entry = progress.dailyLog.find((x) => x.date === key);
    return {
      label: d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2),
      items: entry?.items ?? 0
    };
  });
  const maxItems = Math.max(5, ...last7.map((d) => d.items));

  const topicEntries = Object.entries(progress.topicStats)
    .map(([topic, s]) => ({ topic, correct: s.correct, total: s.total, pct: Math.round((s.correct / Math.max(1, s.total)) * 100) }))
    .sort((a, b) => a.pct - b.pct);

  const handleExport = () => {
    const blob = new Blob([exportStateJson(state)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `verba-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Backup JSON downloaded.');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseImportedState(String(reader.result || ''));
      if (parsed) {
        onImportState(parsed);
        setStatusMsg('Backup imported successfully.');
      } else {
        setStatusMsg('Invalid backup file format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="stack">
      <div>
        <p className="eyebrow">Mastery Dashboard · {pack.meta.name}</p>
        <h1 className="page-title" style={{ marginBottom: 4 }}>Progress & Stats</h1>
        <p className="page-subtitle" style={{ marginBottom: 0 }}>
          {progress.placedLevel ? `Current level: ${progress.placedLevel} · ` : ''}
          {progress.completedLessons.length}/{pack.curriculum.length} lessons · {progress.readStories.length}/{pack.stories.length} stories read
        </p>
      </div>

      <section className="card words-mastered-card" data-testid="stats-words-mastered" aria-labelledby="words-mastered-title">
        <div className="row-between" style={{ alignItems: 'flex-end' }}>
          <div>
            <div className="stat-lbl" id="words-mastered-title">Words Mastered</div>
            <div className="words-mastered-big" data-testid="stats-words-mastered-count">{mastered}</div>
          </div>
          <span className="pill pill-accent">{allCards.length > 0 ? Math.round(masteredPct) : 0}% of deck</span>
        </div>
        <div className="wm-track" role="img" aria-label={mastered + ' mastered, ' + learning + ' learning, ' + newCards + ' not started, of ' + allCards.length + ' total'}>
          <div className="wm-seg wm-mastered" style={{ width: masteredPct + '%' }} />
          <div className="wm-seg wm-learning" style={{ width: learningPct + '%' }} />
        </div>
        <div className="wm-legend">
          <span><i className="wm-dot wm-mastered" />Mastered <strong>{mastered}</strong></span>
          <span><i className="wm-dot wm-learning" />Learning <strong>{learning}</strong></span>
          <span><i className="wm-dot wm-new" />Not started <strong>{newCards}</strong></span>
          <span className="wm-total">Total <strong>{allCards.length}</strong></span>
        </div>
        <p className="wm-note">Mastered = review cards remembered with 10+ days of FSRS stability across 2+ reviews.</p>
      </section>

      <div className="stat-grid">
        <div className="stat-tile">
          <div className="stat-num">{learning}</div>
          <div className="stat-lbl">In Learning</div>
        </div>
        <div className="stat-tile">
          <div className="stat-num" data-testid="stats-retention">{retention === null ? '—' : retention + '%'}</div>
          <div className="stat-lbl">FSRS Retention</div>
        </div>
        <div className="stat-tile">
          <div className="stat-num" data-testid="stats-streak">{streak} day streak</div>
          <div className="stat-lbl">{totalMins} min studied</div>
        </div>
      </div>

      {/* CEFR Mastery Checkpoints */}
      <div className="card stack" data-testid="stats-cefr-checkpoints">
        <div className="row-between">
          <strong style={{ fontSize: 15 }}>CEFR Mastery Checkpoints</strong>
          {onLaunchCheckpoints && (
            <button className="btn btn-ghost btn-sm" onClick={onLaunchCheckpoints} data-testid="stats-open-checkpoints">
              Take Exam
            </button>
          )}
        </div>
        <div className="row-wrap" style={{ gap: 6 }}>
          {(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as CEFRLevel[]).map((lvl) => {
            const rec = progress.cefrCheckpoints?.[lvl];
            return (
              <span
                key={lvl}
                className={`pill ${rec?.passed ? 'pill-ok' : rec?.bestScore ? 'pill-warn' : ''}`}
                data-testid={`stats-cefr-${lvl}`}
              >
                {lvl} {rec?.passed ? `✓ ${rec.bestScore}%` : rec?.bestScore ? `${rec.bestScore}%` : '—'}
              </span>
            );
          })}
        </div>
      </div>

      <TravelPassport pack={pack} progress={progress} />

      {/* 7-Day Activity */}
      <div className="card stack">
        <div className="row-between">
          <strong style={{ fontSize: 15 }}>Last 7 Days</strong>
          <span className="pill">{progress.totalReviews} total reviews</span>
        </div>
        <div className="bar-chart">
          {last7.map((d, i) => (
            <div className="bar-col" key={i}>
              <div
                className="bar-fill"
                style={{
                  height: `${Math.max(6, Math.round((d.items / maxItems) * 84))}px`,
                  opacity: d.items > 0 ? 1 : 0.22
                }}
                title={`${d.items} items`}
              />
              <span className="bar-day">{d.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grammar Accuracy by Topic */}
      <div className="card stack">
        <div className="row-between">
          <strong style={{ fontSize: 15 }}>Grammar & Conjugation Accuracy</strong>
          <button className="btn btn-ghost btn-sm" onClick={onLaunchGrammar}>Practice Weak Spots</button>
        </div>
        {topicEntries.length === 0 ? (
          <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
            Complete a few Conjugation or Grammar Lab drills to track accuracy by topic.
          </div>
        ) : (
          <div className="stack" style={{ gap: 10 }}>
            {topicEntries.map((t) => (
              <div key={t.topic} className="stack" style={{ gap: 4 }}>
                <div className="row-between" style={{ fontSize: 13.5 }}>
                  <span>{t.topic}</span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {t.pct}% ({t.correct}/{t.total})
                  </span>
                </div>
                <div className="prog-track">
                  <div className="prog-fill" style={{ width: `${t.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Backup & Reset */}
      <div className="card-flat stack">
        <strong style={{ fontSize: 15 }}>Backup & Data</strong>
        <div className="row-wrap">
          <button className="btn btn-secondary btn-sm" onClick={handleExport}>Export JSON Backup</button>
          <button className="btn btn-secondary btn-sm" onClick={() => fileRef.current?.click()}>Import Backup</button>
          <input ref={fileRef} type="file" accept="application/json" style={{ display: 'none' }} onChange={handleImportFile} />
          {!confirmReset ? (
            <button className="btn btn-ghost btn-sm" style={{ color: 'var(--err)' }} onClick={() => setConfirmReset(true)}>
              Reset {pack.meta.name}
            </button>
          ) : (
            <div className="row">
              <button
                className="btn btn-sm"
                style={{ background: 'var(--err)', color: '#fff' }}
                onClick={() => {
                  onResetLanguage();
                  setConfirmReset(false);
                  setStatusMsg(`Reset ${pack.meta.name} progress.`);
                }}
              >
                Confirm Reset
              </button>
              <button className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(false)}>Cancel</button>
            </div>
          )}
        </div>
        {statusMsg && <div className="notice-bar">{statusMsg}</div>}
      </div>
    </div>
  );
};

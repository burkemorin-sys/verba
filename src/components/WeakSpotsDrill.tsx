import React, { useEffect, useMemo, useState } from 'react';
import { AudioSpeed, DialectOption, LanguagePack, LanguageProgress } from '../types';
import { getActiveWeakSpots, WeakSpotEntry } from '../engine/weakSpots';
import { buildChoiceOptions, DistractorCandidate } from '../engine/distractors';
import { FOUNDATIONS_CURRICULUM, wordsForDialect } from '../engine/foundations';
import { extractVocabPool } from '../engine/vocabGames';
import { GradeResult, gradeTypedAnswer, resolveDialect } from '../engine/text';
import { speech } from '../engine/speech';
import { applyStudentGender } from '../engine/gender';
import { playCorrect, playFanfare, playWrong } from '../engine/sfx';
import { IconCheck, IconVolume } from './Icons';
import { SpeedPill } from './SpeechControls';
import { ComboPill } from './ComboPill';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  progress: LanguageProgress;
  audioSpeed: AudioSpeed;
  onChangeAudioSpeed: (spd: AudioSpeed) => void;
  onAttemptWeakSpot: (key: string, correct: boolean) => { clearedNow: boolean; streak: number };
  onBackToPlan?: () => void;
}

type DrillMode = 'listen' | 'type' | 'choice';

function modeFor(idx: number, entry: WeakSpotEntry): DrillMode {
  // Rotate listen -> type -> choice; favor typing on the 2nd streak rep to lock in active recall.
  if ((entry.streak ?? 0) >= 1) return idx % 2 === 0 ? 'type' : 'listen';
  const modes: DrillMode[] = ['listen', 'choice', 'type'];
  return modes[idx % modes.length];
}

export const WeakSpotsDrill: React.FC<Props> = ({
  pack,
  dialect,
  progress,
  audioSpeed,
  onChangeAudioSpeed,
  onAttemptWeakSpot,
  onBackToPlan
}) => {
  const activeSpots = useMemo(() => getActiveWeakSpots(progress), [progress]);
  const [drilling, setDrilling] = useState(false);
  const [queue, setQueue] = useState<WeakSpotEntry[]>([]);
  const [qIdx, setQIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [checked, setChecked] = useState<null | {
    grade: GradeResult;
    clearedNow: boolean;
    streak: number;
  }>(null);
  const [clearedCount, setClearedCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [done, setDone] = useState(false);

  // English meanings from the whole course (sentences, lesson examples, vocabulary and
  // Foundations words) so every weak spot, whether a single word or a full sentence, can be
  // paired with wrong answers of the same shape.
  const distractorPool = useMemo(() => {
    const out: DistractorCandidate[] = [];
    for (const c of pack.deck) {
      if (c.translation) out.push({ text: c.translation, level: c.level });
    }
    for (const l of pack.curriculum) {
      for (const concept of l.concepts) {
        for (const ex of concept.examples) {
          if (ex.english) out.push({ text: ex.english, level: l.level });
        }
      }
    }
    for (const w of extractVocabPool(pack, dialect.id)) out.push({ text: w.english, level: w.level });
    for (const day of FOUNDATIONS_CURRICULUM[pack.meta.id] ?? []) {
      for (const w of wordsForDialect(day, dialect.id)) out.push({ text: w.english, level: 'A1' });
    }
    return out;
  }, [pack, dialect.id]);

  const current = queue[qIdx];
  const currentMode: DrillMode = current ? modeFor(qIdx, current) : 'choice';

  const options = useMemo(() => {
    if (!current || currentMode === 'type') return [];
    const correctEn = current.english;
    // Shape-matched distractors: same word-count bucket, similar length, same punctuation style.
    const { options } = buildChoiceOptions(correctEn, distractorPool, 3, {
      seed: `${current.key}:${qIdx}`
    });
    return options;
  }, [current, currentMode, distractorPool, qIdx]);

  useEffect(() => {
    if (drilling && !done && current && currentMode === 'listen') {
      const spoken = applyStudentGender(current.target, speech.getStudentGender(), pack.meta.id);
      speech.speak(spoken, dialect, audioSpeed);
    }
  }, [drilling, done, qIdx, current?.key, currentMode]);

  const startSession = () => {
    const batch = activeSpots.slice(0, 8);
    setQueue(batch);
    setQIdx(0);
    setTyped('');
    setSelectedOpt(null);
    setChecked(null);
    setClearedCount(0);
    setCorrectCount(0);
    setDone(false);
    setDrilling(true);
  };

  const handleCheckChoice = (optIdx: number) => {
    if (checked || !current) return;
    setSelectedOpt(optIdx);
    const ok = options[optIdx] === current.english;
    if (ok) {
      setCorrectCount((c) => c + 1);
      playCorrect();
    } else {
      playWrong();
    }
    const res = onAttemptWeakSpot(current.key, ok);
    if (res.clearedNow) setClearedCount((c) => c + 1);
    setChecked({
      grade: { status: ok ? 'exact' : 'wrong', correct: ok, expected: current.english },
      clearedNow: res.clearedNow,
      streak: res.streak
    });
  };

  const handleCheckTyped = () => {
    if (checked || !current || !typed.trim()) return;
    const expected = applyStudentGender(current.target, speech.getStudentGender(), pack.meta.id);
    const grade = gradeTypedAnswer(typed, expected, [current.target]);
    if (grade.correct) {
      setCorrectCount((c) => c + 1);
      playCorrect();
    } else {
      playWrong();
    }
    const res = onAttemptWeakSpot(current.key, grade.correct);
    if (res.clearedNow) setClearedCount((c) => c + 1);
    setChecked({ grade, clearedNow: res.clearedNow, streak: res.streak });
  };

  const handleNext = () => {
    if (qIdx + 1 < queue.length) {
      setQIdx((i) => i + 1);
      setTyped('');
      setSelectedOpt(null);
      setChecked(null);
    } else {
      setDone(true);
      playFanfare();
    }
  };

  const allClearedCount = Object.values(progress.weakSpots || {}).filter((w) => w.cleared).length;

  if (!drilling) {
    return (
      <div className="stack" data-testid="weak-spots-view">
        <div className="card stack">
          <div className="row-between">
            <div>
              <p className="eyebrow" style={{ marginBottom: 2 }}>Closed-Loop Targeting</p>
              <h2 style={{ margin: 0, fontSize: 19, fontFamily: 'var(--font-serif)' }}>Weak Spots Mini-Drill</h2>
            </div>
            <span className={`pill ${activeSpots.length > 0 ? 'pill-warn' : 'pill-ok'}`} data-testid="weak-spots-count">
              {activeSpots.length} active · {allClearedCount} cleared
            </span>
          </div>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-muted)' }}>
            Words and phrases you miss in Review, Lessons, or Word Intercept automatically land here. Answer a weak spot correctly <strong>2× in a row</strong> to clear it.
          </p>

          {activeSpots.length > 0 ? (
            <>
              <button className="btn btn-primary btn-full" onClick={startSession} data-testid="start-weak-spots-btn">
                Drill {Math.min(activeSpots.length, 8)} Weak Spot{activeSpots.length === 1 ? '' : 's'}
              </button>
              <div className="stack" style={{ gap: 6 }}>
                {activeSpots.slice(0, 12).map((w) => (
                  <div key={w.key} className="card-flat row-between" style={{ padding: '10px 12px' }} data-testid="weak-spot-row">
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{w.target}</div>
                      <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{w.english}</div>
                    </div>
                    <div className="row" style={{ gap: 6 }}>
                      <span className="pill">{w.source}</span>
                      <span className={`pill ${(w.streak ?? 0) >= 1 ? 'pill-ok' : 'pill-warn'}`}>
                        {w.streak ?? 0}/2
                      </span>
                      <button
                        className="icon-btn"
                        style={{ width: 32, height: 32 }}
                        onClick={() => speech.speak(applyStudentGender(w.target, speech.getStudentGender(), pack.meta.id), dialect, audioSpeed)}
                        aria-label="Listen"
                      >
                        <IconVolume size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="notice-bar" data-testid="weak-spots-empty">
              No active weak spots right now! Anytime you miss an item in Review, Lessons, or Word Intercept, it will appear here for targeted practice.
            </div>
          )}
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="card stack" style={{ textAlign: 'center', padding: 26 }} data-testid="weak-spots-complete">
        <div style={{ width: 52, height: 52, borderRadius: 16, background: 'var(--ok-soft)', color: 'var(--ok)', display: 'grid', placeItems: 'center', margin: '0 auto' }}>
          <IconCheck size={26} />
        </div>
        <h2 className="page-title" style={{ margin: 0 }}>Weak Spots Round Complete</h2>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          {correctCount} / {queue.length} correct · <strong>{clearedCount}</strong> weak spot{clearedCount === 1 ? '' : 's'} cleared!
        </p>
        <div className="row" style={{ justifyContent: 'center', gap: 8 }}>
          <button className="btn btn-primary" onClick={() => setDrilling(false)}>Back to Weak Spots</button>
          {onBackToPlan && (
            <button className="btn btn-secondary" onClick={onBackToPlan}>Today’s Plan</button>
          )}
        </div>
      </div>
    );
  }

  const spokenTarget = current ? applyStudentGender(current.target, speech.getStudentGender(), pack.meta.id) : '';

  return (
    <div className="card stack" data-testid="weak-spots-runner">
      <div className="row-between">
        <span className="eyebrow" style={{ margin: 0 }}>
          Weak Spot {qIdx + 1} / {queue.length} · {(current?.streak ?? 0)}/2 to clear
        </span>
        <div className="row" style={{ gap: 6 }}>
          <ComboPill />
          <SpeedPill speed={audioSpeed} onChange={onChangeAudioSpeed} testIdPrefix="ws-speed" />
        </div>
      </div>

      <div className="prog-track">
        <div className="prog-fill" style={{ width: `${Math.round(((qIdx + (checked ? 1 : 0)) / Math.max(1, queue.length)) * 100)}%` }} />
      </div>

      {current && currentMode === 'listen' && (
        <>
          <div className="listen-card stack" style={{ gap: 8 }}>
            <div className="row-between">
              <span className="pill pill-accent">Audio-Only Listening</span>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Tap to replay</span>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => speech.speak(spokenTarget, dialect, audioSpeed)}
              data-testid="ws-listen-play"
            >
              <IconVolume size={18} /> Play Audio
            </button>
            {checked ? (
              <div style={{ fontWeight: 600, fontSize: 17, fontFamily: 'var(--font-serif)', textAlign: 'center' }}>
                {spokenTarget}
              </div>
            ) : (
              <div className="listen-hidden-hint">Transcript reveals after answering</div>
            )}
          </div>
          <div style={{ fontSize: 14.5, color: 'var(--text-muted)' }}>What does this mean?</div>
          <div className="opt-list">
            {options.map((opt, i) => {
              const cls = checked
                ? opt === current.english
                  ? 'opt-btn correct'
                  : i === selectedOpt
                  ? 'opt-btn wrong'
                  : 'opt-btn'
                : 'opt-btn';
              return (
                <button key={i} className={cls} onClick={() => handleCheckChoice(i)} data-testid={`ws-opt-${i}`}>
                  {opt}
                </button>
              );
            })}
          </div>
        </>
      )}

      {current && currentMode === 'choice' && (
        <>
          <div className="row-between">
            <span className="pill">Recall</span>
            <button className="icon-btn" onClick={() => speech.speak(spokenTarget, dialect, audioSpeed)} aria-label="Listen">
              <IconVolume size={16} />
            </button>
          </div>
          <div style={{ fontSize: 21, fontWeight: 600, fontFamily: 'var(--font-serif)' }}>{spokenTarget}</div>
          <div className="opt-list">
            {options.map((opt, i) => {
              const cls = checked
                ? opt === current.english
                  ? 'opt-btn correct'
                  : i === selectedOpt
                  ? 'opt-btn wrong'
                  : 'opt-btn'
                : 'opt-btn';
              return (
                <button key={i} className={cls} onClick={() => handleCheckChoice(i)} data-testid={`ws-opt-${i}`}>
                  {opt}
                </button>
              );
            })}
          </div>
        </>
      )}

      {current && currentMode === 'type' && (
        <>
          <span className="pill pill-accent" style={{ alignSelf: 'flex-start' }}>Active Typing</span>
          <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>Type in {pack.meta.name}:</div>
          <div style={{ fontSize: 19, fontWeight: 600, fontFamily: 'var(--font-serif)' }}>{current.english}</div>
          <input
            className="text-input"
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !checked && handleCheckTyped()}
            placeholder={`Type in ${pack.meta.name}...`}
            disabled={!!checked}
            autoComplete="off"
            autoCapitalize="none"
            data-testid="ws-type-input"
          />
          {!checked && pack.meta.specialChars.length > 0 && (
            <div className="char-bar">
              {pack.meta.specialChars.map((ch) => (
                <button key={ch} type="button" className="char-key" onClick={() => setTyped((v) => v + ch)}>
                  {ch}
                </button>
              ))}
            </div>
          )}
          {!checked && (
            <button className="btn btn-primary" onClick={handleCheckTyped} disabled={!typed.trim()} data-testid="ws-type-check">
              Check Answer
            </button>
          )}
        </>
      )}

      {checked && (
        <>
          <div className={`feedback-box ${checked.grade.status === 'exact' ? 'ok' : checked.grade.correct ? 'warn' : 'err'}`} data-testid="ws-feedback">
            <div style={{ fontWeight: 700, marginBottom: 4 }}>
              {checked.clearedNow
                ? 'Cleared! You nailed this weak spot 2× in a row ✓'
                : checked.grade.status === 'exact'
                ? `Correct! (${checked.streak}/2 to clear)`
                : checked.grade.feedback
                ? `${checked.grade.feedback} (${checked.streak}/2 to clear)`
                : `Answer: ${checked.grade.expected}`}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              {resolveDialect(current.target, dialect.id)} — {current.english}
            </div>
          </div>
          <button className="btn btn-primary btn-full" onClick={handleNext} data-testid="ws-next">
            {qIdx + 1 < queue.length ? 'Next Weak Spot' : 'Finish Drill'}
          </button>
        </>
      )}
    </div>
  );
};

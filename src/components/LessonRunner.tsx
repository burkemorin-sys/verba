import { applyStudentGender } from '../engine/gender';
import React, { useState } from 'react';
import { DialectOption, LanguagePack, Lesson } from '../types';
import { checkTypedAnswer, resolveDialect } from '../engine/text';
import { speech } from '../engine/speech';
import { IconCheck, IconChevronLeft, IconVolume } from './Icons';
import { playCorrect, playFanfare, playWrong } from '../engine/sfx';
import { ComboPill } from './ComboPill';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  lesson: Lesson;
  audioSpeed: 0.75 | 1.0 | 1.2;
  onComplete: (lessonId: string, correct: number, total: number) => void;
  onBack: () => void;
}

export const LessonRunner: React.FC<Props> = ({ pack, dialect, lesson, audioSpeed, onComplete, onBack }) => {
  const [phase, setPhase] = useState<'learn' | 'practice' | 'done'>('learn');
  const [exIdx, setExIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [built, setBuilt] = useState<string[]>([]);
  const [checked, setChecked] = useState<null | { status: 'exact' | 'accent-close' | 'wrong'; explanation: string; answer?: string }>(null);
  const [score, setScore] = useState(0);

  const ex = lesson.exercises[exIdx];
  const progressPct = phase === 'learn' ? 20 : phase === 'done' ? 100 : Math.round(25 + ((exIdx + (checked ? 1 : 0)) / Math.max(1, lesson.exercises.length)) * 75);

  const resetExercise = () => {
    setSelectedOpt(null);
    setTyped('');
    setBuilt([]);
    setChecked(null);
  };

  const handleCheckChoice = (i: number) => {
    if (checked || ex.type !== 'choice') return;
    setSelectedOpt(i);
    const ok = i === ex.correctIndex;
    if (ok) { setScore((s) => s + 1); playCorrect(); } else playWrong();
    setChecked({
      status: ok ? 'exact' : 'wrong',
      explanation: resolveDialect(ex.explanation, dialect.id)
    });
  };

  const handleCheckCloze = () => {
    if (checked || ex.type !== 'cloze') return;
    const expected = applyStudentGender(resolveDialect(ex.answer, dialect.id), speech.getStudentGender(), pack.meta.id);
    const res = checkTypedAnswer(typed, expected, ex.accepted || []);
    if (res !== 'wrong') { setScore((s) => s + 1); playCorrect(); } else playWrong();
    setChecked({
      status: res,
      answer: expected,
      explanation: resolveDialect(ex.explanation, dialect.id)
    });
  };

  const handleCheckBuild = () => {
    if (checked || ex.type !== 'build') return;
    const res = checkTypedAnswer(built.join(' '), typeof ex.answer === 'string' ? applyStudentGender(ex.answer, speech.getStudentGender(), pack.meta.id) : ex.answer);
    if (res !== 'wrong') { setScore((s) => s + 1); playCorrect(); } else playWrong();
    setChecked({
      status: res,
      answer: typeof ex.answer === 'string' ? applyStudentGender(ex.answer, speech.getStudentGender(), pack.meta.id) : ex.answer,
      explanation: resolveDialect(ex.explanation, dialect.id)
    });
  };

  const handleNext = () => {
    if (exIdx + 1 < lesson.exercises.length) {
      setExIdx((i) => i + 1);
      resetExercise();
    } else {
      setPhase('done');
      playFanfare();
      onComplete(lesson.id, score, lesson.exercises.length);
    }
  };

  return (
    <div className="stack">
      <div className="row-between">
        <button className="btn btn-ghost btn-sm" onClick={onBack}>
          <IconChevronLeft size={16} /> Back
        </button>
        <span className="row" style={{ gap: 8 }}>
          <ComboPill />
          <span className="pill pill-accent">{lesson.level} · {lesson.durationMin} min</span>
        </span>
      </div>

      <div className="prog-track">
        <div className="prog-fill" style={{ width: `${progressPct}%` }} />
      </div>

      {phase === 'learn' && (
        <div className="stack">
          <div>
            <p className="eyebrow">{lesson.unit}</p>
            <h1 className="page-title">{lesson.title}</h1>
            <p className="page-subtitle">{lesson.subtitle}</p>
          </div>

          {lesson.concepts.map((c, idx) => (
            <div className="card stack" key={idx}>
              <h2 style={{ margin: 0, fontSize: 18, fontFamily: 'var(--font-serif)' }}>{c.heading}</h2>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: 15 }}>
                {resolveDialect(c.body, dialect.id)}
              </p>
              {c.tip && (
                <div className="notice-bar">
                  <strong style={{ color: 'var(--accent-text)' }}>Tip: </strong>
                  {resolveDialect(c.tip, dialect.id)}
                </div>
              )}
              <div className="stack" style={{ gap: 8 }}>
                {c.examples.map((exm, eIdx) => {
                  const target = applyStudentGender(resolveDialect(exm.target, dialect.id), speech.getStudentGender(), pack.meta.id);
                  return (
                    <div
                      key={eIdx}
                      style={{
                        padding: '11px 13px',
                        borderRadius: 12,
                        background: 'var(--bg-elev)',
                        border: '1px solid var(--border)'
                      }}
                    >
                      <div className="row-between">
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 16 }}>{target}</div>
                          {exm.pinyin && (
                            <div style={{ fontSize: 12.5, color: 'var(--accent-text)', marginTop: 1 }}>{exm.pinyin}</div>
                          )}
                          <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 2 }}>{exm.english}</div>
                          {exm.note && (
                            <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 3 }}>
                              {resolveDialect(exm.note, dialect.id)}
                            </div>
                          )}
                        </div>
                        <button
                          className="icon-btn"
                          onClick={() => speech.speak(target, dialect, audioSpeed)}
                          aria-label="Listen to example"
                        >
                          <IconVolume size={17} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          <button className="btn btn-primary btn-full" onClick={() => setPhase('practice')}>
            Start Practice ({lesson.exercises.length} exercises)
          </button>
        </div>
      )}

      {phase === 'practice' && ex && (
        <div className="card stack">
          <div className="row-between">
            <span className="eyebrow" style={{ margin: 0 }}>
              Exercise {exIdx + 1} of {lesson.exercises.length}
            </span>
            <span className="pill">{ex.type === 'choice' ? 'Select' : ex.type === 'cloze' ? 'Fill in the blank' : 'Build sentence'}</span>
          </div>

          {ex.type === 'choice' && (
            <>
              <div style={{ fontSize: 18, fontWeight: 600, fontFamily: 'var(--font-serif)' }}>
                {resolveDialect(ex.prompt, dialect.id)}
              </div>
              <div className="opt-list">
                {ex.options.map((o, i) => {
                  const text = applyStudentGender(resolveDialect(o, dialect.id), speech.getStudentGender(), pack.meta.id);
                  const cls = checked
                    ? i === ex.correctIndex
                      ? 'opt-btn correct'
                      : i === selectedOpt
                      ? 'opt-btn wrong'
                      : 'opt-btn'
                    : 'opt-btn';
                  return (
                    <button key={i} className={cls} onClick={() => handleCheckChoice(i)}>
                      {text}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {ex.type === 'cloze' && (
            <>
              <div style={{ fontSize: 19, fontWeight: 600, fontFamily: 'var(--font-serif)' }}>
                {applyStudentGender(resolveDialect(ex.sentence, dialect.id), speech.getStudentGender(), pack.meta.id)}
              </div>
              <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>{ex.translation}</div>
              {ex.hint && <div style={{ fontSize: 12.5, color: 'var(--text-faint)' }}>Hint: {ex.hint}</div>}
              <input
                className="text-input"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !checked && handleCheckCloze()}
                placeholder="Type the missing word..."
                disabled={!!checked}
                autoComplete="off"
                autoCapitalize="none"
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
                <button className="btn btn-primary" onClick={handleCheckCloze} disabled={!typed.trim()}>
                  Check Answer
                </button>
              )}
            </>
          )}

          {ex.type === 'build' && (
            <>
              <div style={{ fontSize: 15, color: 'var(--text-muted)' }}>Translate into {pack.meta.name}:</div>
              <div style={{ fontSize: 18, fontWeight: 600, fontFamily: 'var(--font-serif)' }}>{ex.english}</div>
              <div
                style={{
                  minHeight: 54,
                  padding: '10px 12px',
                  borderRadius: 12,
                  background: 'var(--bg-elev)',
                  border: '1px dashed var(--border-strong)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 6
                }}
              >
                {built.length === 0 ? (
                  <span style={{ color: 'var(--text-faint)', fontSize: 14 }}>Tap words below in order...</span>
                ) : (
                  built.map((w, idx) => (
                    <button
                      key={idx}
                      className="pill pill-accent"
                      onClick={() => !checked && setBuilt((b) => b.filter((_, j) => j !== idx))}
                    >
                      {w}
                    </button>
                  ))
                )}
              </div>
              <div className="row-wrap">
                {[...ex.tokens].sort().map((tok, i) => {
                  const usedCount = built.filter((b) => b === tok).length;
                  const totalCount = ex.tokens.filter((t) => t === tok).length;
                  const disabled = usedCount >= totalCount || !!checked;
                  return (
                    <button
                      key={i}
                      className="btn btn-secondary btn-sm"
                      disabled={disabled}
                      onClick={() => setBuilt((b) => [...b, tok])}
                    >
                      {tok}
                    </button>
                  );
                })}
              </div>
              {!checked && (
                <button className="btn btn-primary" onClick={handleCheckBuild} disabled={built.length === 0}>
                  Check Sentence
                </button>
              )}
            </>
          )}

          {checked && (
            <>
              <div className={`feedback-box ${checked.status === 'exact' ? 'ok' : checked.status === 'accent-close' ? 'warn' : 'err'}`}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>
                  {checked.status === 'exact'
                    ? 'Correct!'
                    : checked.status === 'accent-close'
                    ? `Almost — watch the accent: ${checked.answer}`
                    : checked.answer
                    ? `Answer: ${checked.answer}`
                    : 'Not quite'}
                </div>
                <div>{checked.explanation}</div>
              </div>
              <button className="btn btn-primary btn-full" onClick={handleNext}>
                {exIdx + 1 < lesson.exercises.length ? 'Next Exercise' : 'Finish Lesson'}
              </button>
            </>
          )}
        </div>
      )}

      {phase === 'done' && (
        <div className="card stack" style={{ textAlign: 'center', padding: 28 }}>
          <div style={{ width: 52, height: 52, borderRadius: 16, background: 'var(--ok-soft)', color: 'var(--ok)', display: 'grid', placeItems: 'center', margin: '0 auto' }}>
            <IconCheck size={26} />
          </div>
          <h2 className="page-title" style={{ margin: 0 }}>Lesson Complete</h2>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            You scored {score} / {lesson.exercises.length} on <strong>{lesson.title}</strong>.
          </p>
          <button className="btn btn-primary" onClick={onBack}>Back to Today</button>
        </div>
      )}
    </div>
  );
};

import { applyStudentGender } from '../engine/gender';
import { buildChoiceOptions, DistractorCandidate, stripGlossNote } from '../engine/distractors';
import { FOUNDATIONS_CURRICULUM } from '../engine/foundations';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AudioSpeed, DialectOption, LanguagePack, Lesson, LessonExercise, LessonExerciseHistoryEntry, WeakSpotSource } from '../types';
import { drawLessonSession } from '../engine/lessonSession';
import { GradeResult, gradeTypedAnswer, resolveDialect, resolveDialectText } from '../engine/text';
import { hasSpeechRecognition, scoreSpokenPhrase, speech, SpokenScoreResult, startRecognition } from '../engine/speech';
import { IconCheck, IconChevronLeft, IconMic, IconStop, IconVolume } from './Icons';
import { playCorrect, playFanfare, playWrong } from '../engine/sfx';
import { ComboPill } from './ComboPill';
import { SpeedPill, SpokenFeedback } from './SpeechControls';
import { MascotCheer } from './LanguageMascot';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  lesson: Lesson;
  lessonHistory?: Record<string, LessonExerciseHistoryEntry>;
  audioSpeed: AudioSpeed;
  onChangeAudioSpeed: (spd: AudioSpeed) => void;
  onRecordWeakSpot?: (item: { target: string; english: string; source: WeakSpotSource }) => void;
  onComplete: (lessonId: string, correct: number, total: number, exerciseIds?: string[]) => void;
  onBack: () => void;
  /** Optional "continue to the next daily step" action shown on the Lesson Complete screen. */
  nextStep?: { label: string; run: () => void } | null;
}

/**
 * Ensures every lesson has at least 1 audio-only listening step by synthesizing one from the
 * lesson's own examples if the lesson does not already include an explicit 'listen' exercise.
 */
function buildLessonExercises(lesson: Lesson, pack: LanguagePack, dialectId: string): LessonExercise[] {
  const base = [...lesson.exercises];
  if (base.some((e) => e.type === 'listen')) return base;

  const examples = lesson.concepts.flatMap((c) => c.examples).filter((ex) => {
    const t = resolveDialectText(ex.target, dialectId, ex.dialectVariants, 'target');
    return Boolean(t && ex.english);
  });
  if (examples.length === 0) return base;

  const primary = examples[0];
  const primaryText = resolveDialectText(primary.target, dialectId, primary.dialectVariants, 'target');
  const candidates: DistractorCandidate[] = [];
  for (const ex of examples.slice(1)) {
    if (ex.english) candidates.push({ text: stripGlossNote(ex.english), level: lesson.level });
  }
  for (const c of pack.deck) {
    if (c.translation) candidates.push({ text: stripGlossNote(c.translation), level: c.level });
  }
  for (const day of FOUNDATIONS_CURRICULUM[pack.meta.id] ?? []) {
    for (const w of day.words) candidates.push({ text: stripGlossNote(w.english), level: 'A1' });
  }
  // Short glosses from lesson examples across the course, so word/phrase prompts get
  // word/phrase distractors instead of full sentences.
  for (const l of pack.curriculum) {
    for (const con of l.concepts) {
      for (const ex of con.examples) {
        if (ex.english) candidates.push({ text: stripGlossNote(ex.english), level: l.level });
      }
    }
  }

  const { options: opts, correctIndex } = buildChoiceOptions(stripGlossNote(primary.english), candidates, 3, {
    seed: lesson.id + ':synth-listen',
    level: lesson.level
  });
  if (opts.length < 2) return base;

  const synthListen: LessonExercise = {
    type: 'listen',
    audioText: primaryText,
    translation: primary.english,
    prompt: 'Audio-only listening: what did you hear?',
    options: opts,
    correctIndex,
    explanation: `“${primaryText}” means “${primary.english}”.`
  };

  // Insert as the second exercise (or at the end if lesson has <= 1 exercise)
  const insertAt = Math.min(1, base.length);
  base.splice(insertAt, 0, synthListen);
  return base;
}

export const LessonRunner: React.FC<Props> = ({
  pack,
  dialect,
  lesson,
  lessonHistory,
  audioSpeed,
  onChangeAudioSpeed,
  onRecordWeakSpot,
  onComplete,
  onBack,
  nextStep
}) => {
  const [sessionSeed, setSessionSeed] = useState(0);
  // Snapshot the drawn session when the lesson opens (or when replaying), so saving history on completion
  // does not re-shuffle exercises while on the Lesson Complete screen.
  const historyRef = useRef(lessonHistory);
  historyRef.current = lessonHistory;
  const session = useMemo(() => {
    if (lesson.exercises.length >= 15) {
      return drawLessonSession(lesson, historyRef.current, undefined, pack.meta.defaultDialect);
    }
    const builtList = buildLessonExercises(lesson, pack, dialect.id);
    return drawLessonSession({ ...lesson, exercises: builtList }, historyRef.current, undefined, pack.meta.defaultDialect);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson, pack, dialect.id, sessionSeed]);
  const exercises = session.exercises;
  const [phase, setPhase] = useState<'learn' | 'practice' | 'done'>('learn');
  const [exIdx, setExIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [built, setBuilt] = useState<string[]>([]);
  const [checked, setChecked] = useState<null | { grade: GradeResult; explanation: string; skipped?: boolean }>(null);
  const [score, setScore] = useState(0);
  const [skippedCount, setSkippedCount] = useState(0);

  // Speaking exercise state
  const [listeningMic, setListeningMic] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [spokenResult, setSpokenResult] = useState<SpokenScoreResult | null>(null);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const stopRecogRef = useRef<(() => void) | null>(null);

  const ex = exercises[exIdx];
  const progressPct =
    phase === 'learn'
      ? 20
      : phase === 'done'
      ? 100
      : Math.round(25 + ((exIdx + (checked ? 1 : 0)) / Math.max(1, exercises.length)) * 75);

  // Auto-play audio on 'listen' exercises
  useEffect(() => {
    if (phase === 'practice' && ex && ex.type === 'listen') {
      const target = applyStudentGender(
        resolveDialectText(ex.audioText, dialect.id, ex.dialectVariants, 'target'),
        speech.getStudentGender(),
        pack.meta.id
      );
      if (target) speech.speak(target, dialect, audioSpeed);
    }
    return () => {
      stopRecogRef.current?.();
      stopRecogRef.current = null;
    };
  }, [phase, exIdx]);

  const resetExercise = () => {
    stopRecogRef.current?.();
    stopRecogRef.current = null;
    setSelectedOpt(null);
    setTyped('');
    setBuilt([]);
    setChecked(null);
    setListeningMic(false);
    setInterimText('');
    setSpokenResult(null);
    setMicNotice(null);
  };

  const recordMiss = (target: string, english: string) => {
    if (onRecordWeakSpot && target.trim() && english.trim()) {
      onRecordWeakSpot({ target: target.trim(), english: english.trim(), source: 'lesson' });
    }
  };

  const handleCheckChoice = (i: number) => {
    if (checked || (ex.type !== 'choice' && ex.type !== 'listen') || !ex.options || ex.correctIndex === undefined) return;
    setSelectedOpt(i);
    const ok = i === ex.correctIndex;
    const correctOpt = applyStudentGender(resolveDialect(ex.options[ex.correctIndex], dialect.id), speech.getStudentGender(), pack.meta.id);
    if (ok) {
      setScore((s) => s + 1);
      playCorrect();
    } else {
      playWrong();
      if (ex.type === 'listen') {
        const audioTxt = applyStudentGender(
          resolveDialectText(ex.audioText, dialect.id, ex.dialectVariants, 'target'),
          speech.getStudentGender(),
          pack.meta.id
        );
        recordMiss(audioTxt, ex.translation);
      } else {
        recordMiss(correctOpt, resolveDialect(ex.prompt, dialect.id));
      }
    }
    setChecked({
      grade: { status: ok ? 'exact' : 'wrong', correct: ok, expected: correctOpt },
      explanation: resolveDialect(ex.explanation, dialect.id)
    });
  };

  const handleCheckTyped = () => {
    if (checked) return;
    if (ex.type === 'cloze') {
      const expected = applyStudentGender(
        resolveDialectText(ex.answer, dialect.id, ex.dialectVariants, 'answer'),
        speech.getStudentGender(),
        pack.meta.id
      );
      const extras = [...(ex.accepted || []), ...(ex.acceptedAnswers || [])];
      const grade = gradeTypedAnswer(typed, expected, extras);
      if (grade.correct) {
        setScore((s) => s + 1);
        playCorrect();
      } else {
        playWrong();
        recordMiss(expected, ex.translation);
      }
      setChecked({ grade, explanation: resolveDialect(ex.explanation, dialect.id) });
    } else if (ex.type === 'translate') {
      const expected = applyStudentGender(
        resolveDialectText(ex.answer, dialect.id, ex.dialectVariants, 'answer'),
        speech.getStudentGender(),
        pack.meta.id
      );
      const grade = gradeTypedAnswer(typed, expected, ex.acceptedAnswers || []);
      if (grade.correct) {
        setScore((s) => s + 1);
        playCorrect();
      } else {
        playWrong();
        recordMiss(expected, ex.english);
      }
      setChecked({ grade, explanation: resolveDialect(ex.explanation, dialect.id) });
    } else if (ex.type === 'listen' && !ex.options) {
      const rawExpected = ex.answer
        ? resolveDialectText(ex.answer, dialect.id, ex.dialectVariants, 'answer')
        : resolveDialectText(ex.audioText, dialect.id, ex.dialectVariants, 'target');
      const expected = applyStudentGender(rawExpected, speech.getStudentGender(), pack.meta.id);
      const grade = gradeTypedAnswer(typed, expected, ex.acceptedAnswers || []);
      if (grade.correct) {
        setScore((s) => s + 1);
        playCorrect();
      } else {
        playWrong();
        recordMiss(expected, ex.translation);
      }
      setChecked({ grade, explanation: resolveDialect(ex.explanation, dialect.id) });
    }
  };

  const handleCheckBuild = () => {
    if (checked || ex.type !== 'build') return;
    const expected = applyStudentGender(
      resolveDialectText(ex.answer, dialect.id, ex.dialectVariants, 'answer'),
      speech.getStudentGender(),
      pack.meta.id
    );
    const joined = built.join(pack.meta.scriptType === 'hanzi' ? '' : ' ');
    const grade = gradeTypedAnswer(joined, expected, ex.acceptedAnswers || []);
    if (grade.correct) {
      setScore((s) => s + 1);
      playCorrect();
    } else {
      playWrong();
      recordMiss(expected, ex.english);
    }
    setChecked({ grade, explanation: resolveDialect(ex.explanation, dialect.id) });
  };

  const handleStartSpeak = () => {
    if (ex.type !== 'speak') return;
    setMicNotice(null);
    setInterimText('');
    setSpokenResult(null);
    if (!hasSpeechRecognition()) {
      setMicNotice('Speech recognition is not supported in this browser. Tap “Can’t speak now · Skip” below to continue.');
      return;
    }
    const target = applyStudentGender(
      resolveDialectText(ex.target, dialect.id, ex.dialectVariants, 'target'),
      speech.getStudentGender(),
      pack.meta.id
    );
    setListeningMic(true);
    stopRecogRef.current = startRecognition(
      dialect.bcp47,
      (transcript) => {
        setListeningMic(false);
        setInterimText('');
        const res = scoreSpokenPhrase(transcript, target, ex.acceptedAnswers || []);
        setSpokenResult(res);
        if (res.passed) {
          setScore((s) => s + 1);
          playCorrect();
          setChecked({
            grade: { status: 'exact', correct: true, expected: target },
            explanation: resolveDialect(ex.explanation, dialect.id)
          });
        } else {
          playWrong();
        }
      },
      (msg) => {
        setListeningMic(false);
        setMicNotice(msg);
      },
      {
        onInterim: (t) => setInterimText(t),
        onEnd: () => setListeningMic(false)
      }
    );
  };

  const handleSkipSpeak = () => {
    if (ex.type !== 'speak' || checked) return;
    stopRecogRef.current?.();
    setListeningMic(false);
    const target = applyStudentGender(
      resolveDialectText(ex.target, dialect.id, ex.dialectVariants, 'target'),
      speech.getStudentGender(),
      pack.meta.id
    );
    // Skipped speaking is neutral: not scored and excluded from the score denominator.
    setSpokenResult(null);
    setMicNotice(null);
    setSkippedCount((n) => n + 1);
    setChecked({
      grade: { status: 'exact', correct: true, expected: target },
      explanation: '',
      skipped: true
    });
  };

  const handleNext = () => {
    if (exIdx + 1 < exercises.length) {
      setExIdx((i) => i + 1);
      resetExercise();
    } else {
      setPhase('done');
      playFanfare();
      onComplete(lesson.id, score, Math.max(0, exercises.length - skippedCount), session.exerciseIds);
    }
  };

  const exerciseLabel = (type: LessonExercise['type']) => {
    switch (type) {
      case 'choice': return 'Select';
      case 'cloze': return 'Fill in the blank';
      case 'build': return 'Build sentence';
      case 'listen': return 'Audio-only listening';
      case 'translate': return 'Translate';
      case 'speak': return 'Speak aloud';
    }
  };

  return (
    <div className="stack">
      <div className="row-between" style={{ gap: 6, flexWrap: 'wrap' }}>
        <button className="btn btn-ghost btn-sm" onClick={onBack}>
          <IconChevronLeft size={16} /> Back
        </button>
        <div className="row" style={{ gap: 6 }}>
          <SpeedPill speed={audioSpeed} onChange={onChangeAudioSpeed} testIdPrefix="lesson-speed" />
          <ComboPill />
          <span className="pill pill-accent">{lesson.level}</span>
        </div>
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
                  const target = applyStudentGender(
                    resolveDialectText(exm.target, dialect.id, exm.dialectVariants, 'target'),
                    speech.getStudentGender(),
                    pack.meta.id
                  );
                  const note = resolveDialectText(exm.note, dialect.id, exm.dialectVariants, 'note');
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
                          {note && (
                            <div style={{ fontSize: 12, color: 'var(--text-faint)', marginTop: 3 }}>{note}</div>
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

          <button className="btn btn-primary btn-full" onClick={() => setPhase('practice')} data-testid="start-practice-btn">
            Start Practice ({exercises.length} exercises)
          </button>
        </div>
      )}

      {phase === 'practice' && ex && (
        <div className="card stack" data-testid="lesson-exercise-card">
          <div className="row-between">
            <span className="eyebrow" style={{ margin: 0 }}>
              Exercise {exIdx + 1} of {exercises.length}
            </span>
            <span className="pill" data-testid="lesson-ex-type">{exerciseLabel(ex.type)}</span>
          </div>

          {ex.type === 'choice' && (
            <>
              <div style={{ fontSize: 18, fontWeight: 600, fontFamily: 'var(--font-serif)' }}>
                {resolveDialectText(ex.prompt, dialect.id, ex.dialectVariants, 'prompt')}
              </div>
              {ex.context && (
                <div className="notice-bar" style={{ fontSize: 14.5, color: 'var(--text)' }}>
                  {resolveDialect(ex.context, dialect.id)}
                </div>
              )}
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
                    <button key={i} className={cls} onClick={() => handleCheckChoice(i)} data-testid={`lesson-opt-${i}`}>
                      {text}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {ex.type === 'listen' && (() => {
            const audioTxt = applyStudentGender(
              resolveDialectText(ex.audioText, dialect.id, ex.dialectVariants, 'target'),
              speech.getStudentGender(),
              pack.meta.id
            );
            return (
              <>
                <div className="listen-card stack" style={{ gap: 8 }} data-testid="lesson-listen-card">
                  <div className="listen-wave" aria-hidden="true">
                    <span /><span /><span /><span /><span /><span /><span />
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    onClick={() => speech.speak(audioTxt, dialect, audioSpeed)}
                    data-testid="lesson-listen-play"
                  >
                    <IconVolume size={18} /> Tap to Replay
                  </button>
                  {checked ? (
                    <div style={{ textAlign: 'center', fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 600 }} data-testid="lesson-listen-transcript">
                      {audioTxt}
                    </div>
                  ) : (
                    <div className="listen-hidden-hint" data-testid="lesson-listen-hidden">
                      Tap to replay · Reveal text after answering
                    </div>
                  )}
                </div>

                <div style={{ fontSize: 16.5, fontWeight: 600, fontFamily: 'var(--font-serif)' }}>
                  {resolveDialectText(ex.prompt, dialect.id, ex.dialectVariants, 'prompt') || 'What did you hear?'}
                </div>

                {ex.options ? (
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
                        <button key={i} className={cls} onClick={() => handleCheckChoice(i)} data-testid={`lesson-opt-${i}`}>
                          {text}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <>
                    <input
                      className="text-input"
                      value={typed}
                      onChange={(e) => setTyped(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && !checked && handleCheckTyped()}
                      placeholder={`Type what you heard in ${pack.meta.name}...`}
                      disabled={!!checked}
                      autoComplete="off"
                      autoCapitalize="none"
                      data-testid="lesson-type-input"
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
                      <button className="btn btn-primary" onClick={handleCheckTyped} disabled={!typed.trim()} data-testid="lesson-type-check">
                        Check Answer
                      </button>
                    )}
                  </>
                )}
              </>
            );
          })()}

          {ex.type === 'cloze' && (
            <>
              <div style={{ fontSize: 19, fontWeight: 600, fontFamily: 'var(--font-serif)' }}>
                {applyStudentGender(resolveDialectText(ex.sentence, dialect.id, ex.dialectVariants, 'target'), speech.getStudentGender(), pack.meta.id)}
              </div>
              <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>{ex.translation}</div>
              {ex.hint && <div style={{ fontSize: 12.5, color: 'var(--text-faint)' }}>Hint: {ex.hint}</div>}
              <input
                className="text-input"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !checked && handleCheckTyped()}
                placeholder="Type the missing word..."
                disabled={!!checked}
                autoComplete="off"
                autoCapitalize="none"
                data-testid="lesson-type-input"
              />
              {!checked && pack.meta.specialChars.length > 0 && (
                <div className="char-bar" data-testid="lesson-accent-bar">
                  {pack.meta.specialChars.map((ch) => (
                    <button key={ch} type="button" className="char-key" onClick={() => setTyped((v) => v + ch)}>
                      {ch}
                    </button>
                  ))}
                </div>
              )}
              {!checked && (
                <button className="btn btn-primary" onClick={handleCheckTyped} disabled={!typed.trim()} data-testid="lesson-type-check">
                  Check Answer
                </button>
              )}
            </>
          )}

          {ex.type === 'translate' && (
            <>
              <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
                {resolveDialectText(ex.prompt, dialect.id, ex.dialectVariants, 'prompt') || `Translate into ${pack.meta.name}:`}
              </div>
              <div style={{ fontSize: 19, fontWeight: 600, fontFamily: 'var(--font-serif)' }}>{ex.english}</div>
              {ex.hint && <div style={{ fontSize: 12.5, color: 'var(--text-faint)' }}>Hint: {ex.hint}</div>}
              <input
                className="text-input"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !checked && handleCheckTyped()}
                placeholder={`Type the ${pack.meta.name} translation...`}
                disabled={!!checked}
                autoComplete="off"
                autoCapitalize="none"
                data-testid="lesson-type-input"
              />
              {!checked && pack.meta.specialChars.length > 0 && (
                <div className="char-bar" data-testid="lesson-accent-bar">
                  {pack.meta.specialChars.map((ch) => (
                    <button key={ch} type="button" className="char-key" onClick={() => setTyped((v) => v + ch)}>
                      {ch}
                    </button>
                  ))}
                </div>
              )}
              {!checked && (
                <button className="btn btn-primary" onClick={handleCheckTyped} disabled={!typed.trim()} data-testid="lesson-type-check">
                  Check Translation
                </button>
              )}
            </>
          )}

          {ex.type === 'speak' && (() => {
            const target = applyStudentGender(
              resolveDialectText(ex.target, dialect.id, ex.dialectVariants, 'target'),
              speech.getStudentGender(),
              pack.meta.id
            );
            return (
              <>
                <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
                  {resolveDialectText(ex.prompt, dialect.id, ex.dialectVariants, 'prompt') || 'Listen, then speak this phrase aloud:'}
                </div>
                <div style={{ fontSize: 21, fontWeight: 600, fontFamily: pack.meta.scriptType === 'hanzi' ? 'var(--font-cjk)' : 'var(--font-serif)' }}>{target}</div>
                {ex.pinyin && <div style={{ fontSize: 13.5, color: 'var(--accent-text)', fontWeight: 600 }}>{ex.pinyin}</div>}
                <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>{ex.english}</div>

                <div className="row-wrap">
                  <button type="button" className="btn btn-secondary" onClick={() => speech.speak(target, dialect, audioSpeed)}>
                    <IconVolume size={16} /> Listen Native
                  </button>
                  {!checked && (
                    !listeningMic ? (
                      <button type="button" className="btn btn-primary" onClick={handleStartSpeak} data-testid="lesson-speak-btn">
                        <IconMic size={16} /> Speak
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        style={{ borderColor: 'var(--err)', color: 'var(--err)' }}
                        onClick={() => {
                          stopRecogRef.current?.();
                          setListeningMic(false);
                        }}
                      >
                        <IconStop size={15} /> Stop Listening
                      </button>
                    )
                  )}
                </div>

                {listeningMic && (
                  <div className="notice-bar">
                    Listening ({dialect.bcp47})… {interimText ? <em>“{interimText}”</em> : 'Speak now'}
                  </div>
                )}

                {spokenResult && <SpokenFeedback result={spokenResult} />}
                {micNotice && <div className="notice-bar">{micNotice}</div>}

                {!checked && (
                  <button type="button" className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }} onClick={handleSkipSpeak} data-testid="lesson-speak-skip">
                    Can’t speak now · Skip
                  </button>
                )}
              </>
            );
          })()}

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
              <div
                className={`feedback-box ${checked.grade.status === 'exact' ? 'ok' : checked.grade.correct ? 'warn' : 'err'}`}
                data-testid="lesson-feedback"
              >
                <div style={{ fontWeight: 700, marginBottom: 4 }}>
                  {checked.skipped
                    ? 'Skipped for now — you can practice speaking anytime.'
                    : checked.grade.status === 'exact'
                    ? 'Correct!'
                    : checked.grade.feedback
                    ? checked.grade.feedback
                    : checked.grade.expected
                    ? `Answer: ${checked.grade.expected}`
                    : 'Not quite'}
                </div>
                {!checked.skipped && <div>{checked.explanation}</div>}
              </div>
              <button className="btn btn-primary btn-full" onClick={handleNext} data-testid="lesson-next-btn">
                {exIdx + 1 < exercises.length ? 'Next Exercise' : 'Finish Lesson'}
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
            You scored {score} / {Math.max(0, exercises.length - skippedCount)} on <strong>{lesson.title}</strong>.
            {skippedCount > 0 && (
              <span data-testid="lesson-skipped-note">
                {' '}({skippedCount} speaking {skippedCount === 1 ? 'exercise' : 'exercises'} skipped, not scored)
              </span>
            )}
          </p>
          <MascotCheer language={pack.meta.id} message="Great work! Another lesson down — keep the momentum going." />
          {nextStep && (
            <button className="btn btn-primary btn-full" onClick={nextStep.run} data-testid="lesson-continue-next-step">
              {nextStep.label}
            </button>
          )}
          {lesson.exercises.length >= 10 && (
            <button
              className="btn btn-secondary btn-full"
              data-testid="lesson-replay-fresh"
              onClick={() => {
                setSessionSeed((n) => n + 1);
                setPhase('practice');
                setExIdx(0);
                setScore(0);
                setSkippedCount(0);
                resetExercise();
              }}
            >
              Practice Again (Fresh Set)
            </button>
          )}
          <button className={'btn ' + (nextStep ? 'btn-secondary' : 'btn-primary')} onClick={onBack} data-testid="lesson-back-today">Back to Today</button>
        </div>
      )}
    </div>
  );
};

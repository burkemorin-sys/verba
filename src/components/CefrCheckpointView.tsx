import React, { useEffect, useMemo, useState } from 'react';
import { AudioSpeed, CEFRLevel, DialectOption, GrammarQuestion, LanguagePack, LanguageProgress } from '../types';
import { GrammarEnglishNote } from './GrammarEnglishNote';
import { GradeResult, gradeTypedAnswer, resolveDialect, stripAccents, todayKey } from '../engine/text';
import { speech } from '../engine/speech';
import { applyStudentGender } from '../engine/gender';
import { playCorrect, playFanfare, playWrong } from '../engine/sfx';
import { IconCheck, IconChevronLeft, IconVolume } from './Icons';
import { pickDistractors, DistractorCandidate } from '../engine/distractors';
import { SpeedPill } from './SpeechControls';

const LEVELS: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

interface CheckpointQuestion {
  id: string;
  section: 'listen' | 'read' | 'type';
  prompt: string;
  audioText?: string;
  context?: string;
  options?: string[];
  correctIndex?: number;
  expected?: string;
  acceptedAnswers?: string[];
  explanation: string;
  /** Source grammar-drill question (Lab grammar), used to show its English after answering. */
  grammar?: GrammarQuestion;
}

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  progress: LanguageProgress;
  audioSpeed: AudioSpeed;
  onChangeAudioSpeed: (spd: AudioSpeed) => void;
  onSaveCheckpoint: (level: CEFRLevel, passed: boolean, scorePct: number, passedAt?: string) => void;
}

function deterministicPick<T>(arr: T[], count: number, seed: number): T[] {
  if (arr.length <= count) return [...arr];
  const copy = [...arr];
  const out: T[] = [];
  let s = seed;
  while (out.length < count && copy.length > 0) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const idx = s % copy.length;
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
}

function buildCheckpointExam(pack: LanguagePack, level: CEFRLevel, dialectId: string): CheckpointQuestion[] {
  const gender = speech.getStudentGender();
  const langId = pack.meta.id;
  const seedBase = level.charCodeAt(0) * 97 + level.charCodeAt(1) * 31 + langId.charCodeAt(0) * 13;

  const levelDeck = pack.deck.filter((c) => c.level === level);
  const fallbackDeck = levelDeck.length >= 6 ? levelDeck : pack.deck;
  const levelLessons = pack.curriculum.filter((l) => l.level === level);
  const levelGrammar = pack.grammarDrills.filter((g) => g.level === level);
  const levelStories = pack.stories.filter((s) => s.level === level);

  // Pool of English meanings for distractors
  // Broader, level-tagged pool of English meanings (whole deck + lesson examples) so distractors
  // can match the correct answer's shape even when one level's deck is uniform.
  const shapePool: DistractorCandidate[] = [
    ...pack.deck.filter((c) => Boolean(c.translation)).map((c) => ({ text: c.translation, level: c.level })),
    ...pack.curriculum.flatMap((l) =>
      l.concepts.flatMap((con) => con.examples.filter((ex) => Boolean(ex.english)).map((ex) => ({ text: ex.english, level: l.level })))
    )
  ];

  // 1. 3 Audio-Only Listening Questions
  const listenCards = deterministicPick(fallbackDeck, 3, seedBase + 1);
  const listenQs: CheckpointQuestion[] = listenCards.map((c, i) => {
    const spoken = applyStudentGender(resolveDialect(c.sentence, dialectId), gender, langId);
    const distractors = pickDistractors(c.translation, shapePool, 3, {
      seed: seedBase + 10 + i,
      level: c.level
    });
    const opts = [c.translation, ...distractors];
    const correctIndex = (seedBase + i) % opts.length;
    [opts[0], opts[correctIndex]] = [opts[correctIndex], opts[0]];
    return {
      id: `cp-${level}-listen-${i}`,
      section: 'listen',
      prompt: 'Listen carefully and choose the matching English meaning:',
      audioText: spoken,
      options: opts,
      correctIndex,
      explanation: `${spoken} = ${c.translation}`
    };
  });

  // 2. 4 Reading / Comprehension & Grammar Questions
  const readCandidates: CheckpointQuestion[] = [];
  for (const mod of levelGrammar) {
    for (const q of mod.questions) {
      readCandidates.push({
        id: `cp-${level}-gram-${q.id}`,
        section: 'read',
        prompt: resolveDialect(q.prompt, dialectId),
        context: q.sentence ? applyStudentGender(resolveDialect(q.sentence, dialectId), gender, langId) : undefined,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: resolveDialect(q.explanation, dialectId),
        grammar: q
      });
    }
  }
  for (const l of levelLessons) {
    for (let idx = 0; idx < l.exercises.length; idx++) {
      const ex = l.exercises[idx];
      if (ex.type === 'choice') {
        readCandidates.push({
          id: `cp-${level}-les-${l.id}-${idx}`,
          section: 'read',
          prompt: resolveDialect(ex.prompt, dialectId),
          context: ex.context ? resolveDialect(ex.context, dialectId) : undefined,
          options: ex.options.map((o) => applyStudentGender(resolveDialect(o, dialectId), gender, langId)),
          correctIndex: ex.correctIndex,
          explanation: resolveDialect(ex.explanation, dialectId)
        });
      }
    }
  }
  for (const st of levelStories) {
    for (const s of st.sentences.slice(0, 2)) {
      const text = applyStudentGender(resolveDialect(s.text, dialectId), gender, langId);
      const distractors = pickDistractors(s.english, shapePool, 3, {
        seed: seedBase + 50 + readCandidates.length,
        level: st.level
      });
      if (distractors.length === 3) {
        const opts = [s.english, ...distractors];
        const ci = (seedBase + readCandidates.length) % opts.length;
        [opts[0], opts[ci]] = [opts[ci], opts[0]];
        readCandidates.push({
          id: `cp-${level}-st-${st.id}-${s.id}`,
          section: 'read',
          prompt: `From “${st.title}” — what does this sentence mean?`,
          context: text,
          options: opts,
          correctIndex: ci,
          explanation: `${text} — ${s.english}`
        });
      }
    }
  }
  // Fallback from placement or deck if fewer than 4
  if (readCandidates.length < 4) {
    const extraCards = deterministicPick(fallbackDeck, 4 - readCandidates.length, seedBase + 77);
    extraCards.forEach((c, i) => {
      const text = applyStudentGender(resolveDialect(c.sentence, dialectId), gender, langId);
      const distractors = pickDistractors(c.translation, shapePool, 3, {
        seed: seedBase + 90 + i,
        level: c.level
      });
      const opts = [c.translation, ...distractors];
      const ci = (seedBase + i + 2) % opts.length;
      [opts[0], opts[ci]] = [opts[ci], opts[0]];
      readCandidates.push({
        id: `cp-${level}-rd-${i}`,
        section: 'read',
        prompt: 'Choose the best translation:',
        context: text,
        options: opts,
        correctIndex: ci,
        explanation: `${text} = ${c.translation}`
      });
    });
  }
  const readQs = deterministicPick(readCandidates, 4, seedBase + 2);

  // 3. 3 Active Typed Production Questions
  const typeCandidates: CheckpointQuestion[] = [];
  for (const l of levelLessons) {
    for (let idx = 0; idx < l.exercises.length; idx++) {
      const ex = l.exercises[idx];
      if (ex.type === 'cloze') {
        const expected = applyStudentGender(resolveDialect(ex.answer, dialectId), gender, langId);
        typeCandidates.push({
          id: `cp-${level}-clz-${l.id}-${idx}`,
          section: 'type',
          prompt: `Fill in the blank: ${applyStudentGender(resolveDialect(ex.sentence, dialectId), gender, langId)}`,
          context: ex.translation,
          expected,
          acceptedAnswers: [...(ex.accepted || []), ...(ex.acceptedAnswers || [])],
          explanation: resolveDialect(ex.explanation, dialectId)
        });
      } else if (ex.type === 'translate') {
        const expected = applyStudentGender(resolveDialect(ex.answer, dialectId), gender, langId);
        typeCandidates.push({
          id: `cp-${level}-trn-${l.id}-${idx}`,
          section: 'type',
          prompt: `Translate into ${pack.meta.name}:`,
          context: ex.english,
          expected,
          acceptedAnswers: ex.acceptedAnswers || [],
          explanation: resolveDialect(ex.explanation, dialectId)
        });
      }
    }
  }
  // Supplement with deck cloze cards so we always have 3 active typing questions
  const usedListenIds = new Set(listenCards.map((c) => c.id));
  const typeDeckPool = fallbackDeck.filter((c) => !usedListenIds.has(c.id));
  for (const c of deterministicPick(typeDeckPool.length ? typeDeckPool : fallbackDeck, 6, seedBase + 3)) {
    const sentence = applyStudentGender(resolveDialect(c.sentence, dialectId), gender, langId);
    const target = applyStudentGender(resolveDialect(c.clozeTarget, dialectId), gender, langId);
    if (!target || stripAccents(target).length < 2) continue;
    const masked = sentence.replace(new RegExp(target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '_____');
    typeCandidates.push({
      id: `cp-${level}-dk-${c.id}`,
      section: 'type',
      prompt: masked !== sentence ? `Fill in the missing word: ${masked}` : `Type the key phrase for: ${c.translation}`,
      context: c.translation,
      expected: target,
      explanation: `${sentence} — ${c.translation}`
    });
  }
  const typeQs = deterministicPick(typeCandidates, 3, seedBase + 4);

  return [...listenQs, ...readQs, ...typeQs];
}

export const CefrCheckpointView: React.FC<Props> = ({
  pack,
  dialect,
  progress,
  audioSpeed,
  onChangeAudioSpeed,
  onSaveCheckpoint
}) => {
  const [activeLevel, setActiveLevel] = useState<CEFRLevel | null>(null);
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [typed, setTyped] = useState('');
  const [checked, setChecked] = useState<null | { grade: GradeResult; explanation: string }>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const availableLevels = useMemo(() => {
    const present = new Set<CEFRLevel>([
      ...pack.curriculum.map((l) => l.level),
      ...pack.deck.map((c) => c.level)
    ]);
    return LEVELS.filter((lvl) => present.has(lvl));
  }, [pack]);

  const exam = useMemo(() => {
    if (!activeLevel) return [];
    return buildCheckpointExam(pack, activeLevel, dialect.id);
  }, [pack, activeLevel, dialect.id]);

  const current = exam[qIdx];

  useEffect(() => {
    if (activeLevel && !finished && current?.section === 'listen' && current.audioText) {
      speech.speak(current.audioText, dialect, audioSpeed);
    }
  }, [activeLevel, finished, qIdx, current?.id]);

  const startLevel = (lvl: CEFRLevel) => {
    setActiveLevel(lvl);
    setQIdx(0);
    setSelectedOpt(null);
    setTyped('');
    setChecked(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleChoice = (i: number) => {
    if (checked || !current || current.correctIndex === undefined) return;
    setSelectedOpt(i);
    const ok = i === current.correctIndex;
    if (ok) {
      setCorrectCount((c) => c + 1);
      playCorrect();
    } else {
      playWrong();
    }
    setChecked({
      grade: { status: ok ? 'exact' : 'wrong', correct: ok, expected: current.options?.[current.correctIndex] || '' },
      explanation: current.explanation
    });
  };

  const handleTypeCheck = () => {
    if (checked || !current || !current.expected || !typed.trim()) return;
    const grade = gradeTypedAnswer(typed, current.expected, current.acceptedAnswers || []);
    if (grade.correct) {
      setCorrectCount((c) => c + 1);
      playCorrect();
    } else {
      playWrong();
    }
    setChecked({ grade, explanation: current.explanation });
  };

  const handleNext = () => {
    if (qIdx + 1 < exam.length) {
      setQIdx((i) => i + 1);
      setSelectedOpt(null);
      setTyped('');
      setChecked(null);
    } else if (activeLevel) {
      const pct = Math.round((correctCount / Math.max(1, exam.length)) * 100);
      const passed = pct >= 80;
      onSaveCheckpoint(activeLevel, passed, pct, passed ? todayKey() : undefined);
      setFinished(true);
      if (passed) playFanfare();
    }
  };

  if (!activeLevel) {
    const passedCount = availableLevels.filter((l) => progress.cefrCheckpoints?.[l]?.passed).length;
    return (
      <div className="stack" data-testid="cefr-checkpoints-hub">
        <div className="card stack">
          <div className="row-between">
            <div>
              <p className="eyebrow" style={{ marginBottom: 2 }}>Mastery Verification</p>
              <h2 style={{ margin: 0, fontSize: 19, fontFamily: 'var(--font-serif)' }}>CEFR Mastery Checkpoints</h2>
            </div>
            <span className="pill pill-accent">{passedCount}/{availableLevels.length} verified</span>
          </div>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-muted)' }}>
            Each checkpoint is a balanced 10-question exam (3 audio-only listening · 4 reading & grammar · 3 active typed production). Score <strong>80% or higher</strong> to earn your verified CEFR badge.
          </p>
          <div className="checkpoint-grid">
            {availableLevels.map((lvl) => {
              const rec = progress.cefrCheckpoints?.[lvl];
              return (
                <button
                  key={lvl}
                  type="button"
                  className={`checkpoint-tile ${rec?.passed ? 'passed' : ''}`}
                  onClick={() => startLevel(lvl)}
                  data-testid={`checkpoint-start-${lvl}`}
                >
                  <div className="row-between" style={{ width: '100%' }}>
                    <span className="checkpoint-lvl">{lvl}</span>
                    {rec?.passed ? (
                      <span className="pill pill-ok" data-testid={`checkpoint-badge-${lvl}`}>✓ Verified</span>
                    ) : rec?.bestScore ? (
                      <span className="pill pill-warn">Best {rec.bestScore}%</span>
                    ) : (
                      <span className="pill">10 Qs</span>
                    )}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-muted)', textAlign: 'left' }}>
                    {rec?.passed
                      ? `Passed (${rec.bestScore}%)${rec.passedAt ? ' · ' + rec.passedAt : ''}`
                      : 'Listen · Read · Type'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    const pct = Math.round((correctCount / Math.max(1, exam.length)) * 100);
    const passed = pct >= 80;
    return (
      <div className="card stack" style={{ textAlign: 'center', padding: 26 }} data-testid="checkpoint-result">
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: passed ? 'var(--ok-soft)' : 'var(--warn-soft)',
            color: passed ? 'var(--ok)' : 'var(--warn)',
            display: 'grid',
            placeItems: 'center',
            margin: '0 auto',
            fontWeight: 800,
            fontSize: 20
          }}
        >
          {passed ? <IconCheck size={28} /> : activeLevel}
        </div>
        <h2 className="page-title" style={{ margin: 0 }}>
          {passed ? `${activeLevel} Mastery Verified!` : `${activeLevel} Checkpoint: ${pct}%`}
        </h2>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          You scored <strong>{correctCount} / {exam.length} ({pct}%)</strong>.{' '}
          {passed
            ? `Your verified ${activeLevel} badge is now unlocked in Stats & Checkpoints.`
            : 'Score 80% (8/10) to unlock the verified badge. Review your Weak Spots and try again anytime!'}
        </p>
        <div className="row" style={{ justifyContent: 'center', gap: 8 }}>
          <button className="btn btn-primary" onClick={() => setActiveLevel(null)} data-testid="checkpoint-back-hub">
            All Checkpoints
          </button>
          <button className="btn btn-secondary" onClick={() => startLevel(activeLevel)}>
            Retake {activeLevel}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="stack" data-testid="checkpoint-exam">
      <div className="row-between">
        <button className="btn btn-ghost btn-sm" onClick={() => setActiveLevel(null)}>
          <IconChevronLeft size={16} /> Checkpoints
        </button>
        <div className="row" style={{ gap: 6 }}>
          <SpeedPill speed={audioSpeed} onChange={onChangeAudioSpeed} testIdPrefix="cp-speed" />
          <span className="pill pill-accent">{activeLevel} · {qIdx + 1}/{exam.length}</span>
        </div>
      </div>

      <div className="prog-track">
        <div className="prog-fill" style={{ width: `${Math.round(((qIdx + (checked ? 1 : 0)) / Math.max(1, exam.length)) * 100)}%` }} />
      </div>

      {current && (
        <div className="card stack">
          <div className="row-between">
            <span className="pill pill-accent">
              {current.section === 'listen'
                ? 'Listening (Audio-Only)'
                : current.section === 'read'
                ? 'Reading & Grammar'
                : 'Active Production'}
            </span>
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Score: {correctCount}/{qIdx + (checked ? 1 : 0)}</span>
          </div>

          {current.section === 'listen' && (
            <div className="listen-card stack" style={{ gap: 8 }}>
              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={() => current.audioText && speech.speak(current.audioText, dialect, audioSpeed)}
                data-testid="cp-listen-play"
              >
                <IconVolume size={18} /> Replay Audio
              </button>
              {checked ? (
                <div style={{ fontWeight: 600, fontSize: 16.5, fontFamily: 'var(--font-serif)', textAlign: 'center' }}>
                  {current.audioText}
                </div>
              ) : (
                <div className="listen-hidden-hint">Tap to replay · Transcript reveals after answering</div>
              )}
            </div>
          )}

          <div style={{ fontSize: 17.5, fontWeight: 600, fontFamily: 'var(--font-serif)' }}>{current.prompt}</div>

          {current.context && (
            <div className="notice-bar" style={{ fontSize: 15, color: 'var(--text)' }}>
              {current.context}
            </div>
          )}

          {current.options ? (
            <div className="opt-list">
              {current.options.map((opt, i) => {
                const cls = checked
                  ? i === current.correctIndex
                    ? 'opt-btn correct'
                    : i === selectedOpt
                    ? 'opt-btn wrong'
                    : 'opt-btn'
                  : 'opt-btn';
                return (
                  <button key={i} className={cls} onClick={() => handleChoice(i)} data-testid={`cp-opt-${i}`}>
                    {opt}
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
                onKeyDown={(e) => e.key === 'Enter' && !checked && handleTypeCheck()}
                placeholder={`Type your answer in ${pack.meta.name}...`}
                disabled={!!checked}
                autoComplete="off"
                autoCapitalize="none"
                data-testid="cp-type-input"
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
                <button className="btn btn-primary" onClick={handleTypeCheck} disabled={!typed.trim()} data-testid="cp-type-check">
                  Check Answer
                </button>
              )}
            </>
          )}

          {checked && (
            <>
              <div className={`feedback-box ${checked.grade.status === 'exact' ? 'ok' : checked.grade.correct ? 'warn' : 'err'}`} data-testid="cp-feedback">
                <div style={{ fontWeight: 700, marginBottom: 4 }}>
                  {checked.grade.status === 'exact'
                    ? 'Correct!'
                    : checked.grade.feedback
                    ? checked.grade.feedback
                    : `Answer: ${checked.grade.expected}`}
                </div>
                <div>{checked.explanation}</div>
                {current.grammar && (
                  <GrammarEnglishNote q={current.grammar} dialectId={dialect.id} langId={pack.meta.id} />
                )}
              </div>
              <button className="btn btn-primary btn-full" onClick={handleNext} data-testid="cp-next">
                {qIdx + 1 < exam.length ? 'Next Question' : 'See Exam Result'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

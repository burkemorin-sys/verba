import React, { useEffect, useMemo, useState } from 'react';
import { AudioSpeed, DialectOption, FoundationsProgress, LanguagePack } from '../types';
import {
  FOUNDATIONS_CURRICULUM,
  FoundationsChartForm,
  FoundationsChartRow,
  FoundationsDay,
  FoundationsWord,
  resolveWordAudio,
  resolveWordNote,
  resolveWordTarget,
  totalFoundationsWords,
  wordsForDialect
} from '../engine/foundations';
import { speech } from '../engine/speech';
import { buildChoiceOptions, stripGlossNote } from '../engine/distractors';
import { playCorrect, playFanfare } from '../engine/sfx';
import { IconCheck, IconChevronRight, IconPlay, IconVolume } from './Icons';
import { IconCompass } from './StudyFlow';
import { MascotCheer } from './LanguageMascot';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  audioSpeed: AudioSpeed;
  foundations: FoundationsProgress;
  onSelectDay: (day: number) => void;
  onCompleteDay: (day: number) => void;
  onSkip: () => void;
  onBeginDailySteps: () => void;
  onRevisit: () => void;
  onOpenStudyFlow: () => void;
}

interface VocabQuizItem {
  target: string;
  audio: string;
  correctEnglish: string;
  options: string[];
}

function buildVocabQuiz(
  words: FoundationsWord[],
  dialectId: string,
  count = 8,
  distractorWords: FoundationsWord[] = words
): VocabQuizItem[] {
  const n = Math.min(count, words.length);
  if (n === 0) return [];
  const picked: FoundationsWord[] = [];
  const step = words.length / n;
  for (let i = 0; i < n; i++) {
    const idx = Math.min(words.length - 1, Math.floor(i * step));
    picked.push(words[idx]);
  }
  // Distractors come from the whole Foundations vocabulary and are matched to the correct
  // answer's shape (single word vs phrase, length, parentheses/slash notes) so the answer
  // never stands out by appearance alone.
  // Number glosses like "2 (two)" drop the parenthetical so they don't stand out next to plain words.
  const quizGloss = (en: string) => (/^\d+\s*\(/.test(en.trim()) ? stripGlossNote(en) : en);
  const allEnglish = (distractorWords.length >= 12 ? distractorWords : words).map((w) => quizGloss(w.english));
  return picked.map((w, qIdx) => {
    const correct = quizGloss(w.english);
    const { options: rotated } = buildChoiceOptions(correct, allEnglish, 3, {
      seed: `foundations:${dialectId}:${qIdx}:${resolveWordTarget(w, dialectId)}`
    });
    return {
      target: resolveWordTarget(w, dialectId),
      audio: resolveWordAudio(w, dialectId),
      correctEnglish: correct,
      options: rotated
    };
  });
}

function rowVisible(row: FoundationsChartRow, dialectId: string): boolean {
  return !row.onlyDialects || row.onlyDialects.includes(dialectId);
}

const ChartFormBtn: React.FC<{ form: FoundationsChartForm; onSpeak: (t: string) => void }> = ({ form, onSpeak }) => {
  const speakText = form.speak || (form.stem + form.end);
  return (
    <button
      type="button"
      className="vc-form"
      onClick={() => onSpeak(speakText)}
      aria-label={'Hear ' + speakText}
    >
      {form.stem}
      {form.end && <span className="vc-end">{form.end}</span>}
    </button>
  );
};

export const FoundationsView: React.FC<Props> = ({
  pack,
  dialect,
  audioSpeed,
  foundations,
  onSelectDay,
  onCompleteDay,
  onSkip,
  onBeginDailySteps,
  onRevisit,
  onOpenStudyFlow
}) => {
  const days = FOUNDATIONS_CURRICULUM[pack.meta.id];
  const dialectId = dialect.id;
  const totalWords = useMemo(() => totalFoundationsWords(pack.meta.id, dialectId), [pack.meta.id, dialectId]);

  const currentDayNum = Math.min(7, Math.max(1, foundations.currentDay || 1));
  const day: FoundationsDay | undefined = days?.find((d) => d.day === currentDayNum) || days?.[0];

  const [part, setPart] = useState<'vocab' | 'verbs'>('vocab');
  const [heardSet, setHeardSet] = useState<Record<string, boolean>>({});
  const [inVocabQuiz, setInVocabQuiz] = useState(false);
  const [vocabIdx, setVocabIdx] = useState(0);
  const [vocabPick, setVocabPick] = useState<number | null>(null);
  const [vocabScore, setVocabScore] = useState(0);
  const [vocabPassedDays, setVocabPassedDays] = useState<Record<number, boolean>>({});

  const [verbIdx, setVerbIdx] = useState(0);
  const [verbPick, setVerbPick] = useState<number | null>(null);
  const [verbScore, setVerbScore] = useState(0);
  const [verbPassedDays, setVerbPassedDays] = useState<Record<number, boolean>>({});
  const [justCompletedDay, setJustCompletedDay] = useState<number | null>(null);

  useEffect(() => {
    if (foundations.status === 'summary') {
      try { window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior }); } catch {}
    }
  }, [foundations.status]);

  useEffect(() => {
    setPart('vocab');
    setInVocabQuiz(false);
    setVocabIdx(0);
    setVocabPick(null);
    setVocabScore(0);
    setVerbIdx(0);
    setVerbPick(null);
    setVerbScore(0);
    setJustCompletedDay(null);
  }, [currentDayNum, pack.meta.id, dialectId]);

  if (!days || !day) return null;

  const speak = (text: string) => {
    speech.speak(text, dialect, audioSpeed);
  };

  if (foundations.status === 'summary') {
    const workflowSteps = [
      {
        n: 1,
        title: 'Daily Lesson',
        detail: 'Structured A1 → C2 progression with grammar, dialogues & active drills'
      },
      {
        n: 2,
        title: 'Smart Review',
        detail: 'Spaced-repetition sentence cards & active typing recall'
      },
      {
        n: 3,
        title: 'Read & Listen',
        detail: 'Graded stories with tap-to-translate & Studio Neural audio'
      },
      {
        n: 4,
        title: 'Practice Lab',
        detail: 'Grammar drills, verb charts, shadowing & real-world roleplay'
      }
    ];

    return (
      <section className="hero-card stack fd-summary-card" aria-labelledby="fd-summary-title" data-testid="foundations-summary">
        <div className="row-between" style={{ alignItems: 'flex-start', gap: 10 }}>
          <div style={{ minWidth: 0 }}>
            <p className="eyebrow">Stage 1 Complete · {pack.meta.nativeName} ({dialect.shortLabel})</p>
            <h1 id="fd-summary-title" className="page-title" style={{ marginBottom: 4 }}>
              Foundations Complete!
            </h1>
            <p className="fd-summary-lead">
              You’ve built your core {pack.meta.name} vocabulary and present-tense verb instincts. Your full 4-step daily flow is ready.
            </p>
          </div>
          <div className="fd-trophy" aria-hidden="true">
            <IconCheck size={24} />
          </div>
        </div>

        <MascotCheer language={pack.meta.id} message="You did it! Seven days of foundations — I'm so proud of you." />

        <div className="fd-stat-row">
          <div className="fd-stat-pill">
            <strong>7 / 7</strong>
            <span>Days</span>
          </div>
          <div className="fd-stat-pill">
            <strong>{totalWords}</strong>
            <span>Core Words</span>
          </div>
          <div className="fd-stat-pill">
            <strong>7</strong>
            <span>{pack.meta.id === 'zh' ? 'Tones & Charts' : 'Verb Charts'}</span>
          </div>
        </div>

        <div className="fd-workflow-box">
          <div className="fd-workflow-kicker">Quick Summary · Your New Daily Workflow</div>
          <p className="fd-workflow-sub">
            From here on, each day takes ~15–20 minutes across 4 focused steps:
          </p>
          <ol className="fd-workflow-list">
            {workflowSteps.map((s) => (
              <li key={s.n} className="fd-workflow-item">
                <span className="fd-workflow-num" aria-hidden="true">{s.n}</span>
                <div className="fd-workflow-text">
                  <div className="fd-workflow-title">{s.title}</div>
                  <div className="fd-workflow-detail">{s.detail}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-full dp-cta"
          onClick={() => {
            playFanfare();
            onBeginDailySteps();
          }}
          data-testid="foundations-begin-daily"
        >
          <IconPlay size={16} /> Begin the 4 Daily Steps
        </button>

        <button
          type="button"
          className="fd-skip-btn"
          onClick={onRevisit}
          data-testid="foundations-revisit"
        >
          Revisit Foundations days anytime
        </button>
      </section>
    );
  }

  const words = wordsForDialect(day, dialectId);
  const allFoundationsWords = (days ?? []).flatMap((d) => wordsForDialect(d, dialectId));
  const vocabQuiz = buildVocabQuiz(words, dialectId, 8, allFoundationsWords);
  const completedSet = new Set(foundations.completedDays);
  const dayAlreadyDone = completedSet.has(day.day);
  const vocabDone = dayAlreadyDone || Boolean(vocabPassedDays[day.day]);
  const verbDone = dayAlreadyDone || Boolean(verbPassedDays[day.day]);

  const learnedWords = days
    .filter((d) => completedSet.has(d.day))
    .reduce((sum, d) => sum + wordsForDialect(d, dialectId).length, 0);

  const curVocabQ = vocabQuiz[vocabIdx];
  const curVerbQ = day.verbCheck[verbIdx];
  const verbPrompt = curVerbQ ? (curVerbQ.promptByDialect?.[dialectId] ?? curVerbQ.prompt) : '';
  const verbOptions = curVerbQ ? (curVerbQ.optionsByDialect?.[dialectId] ?? curVerbQ.options) : [];
  const verbCorrectIdx = curVerbQ ? (curVerbQ.correctIndexByDialect?.[dialectId] ?? curVerbQ.correctIndex) : 0;

  const handleVocabPick = (optIdx: number) => {
    if (vocabPick !== null || !curVocabQ) return;
    setVocabPick(optIdx);
    const isRight = curVocabQ.options[optIdx] === curVocabQ.correctEnglish;
    if (isRight) {
      setVocabScore((s) => s + 1);
      playCorrect();
    }
  };

  const handleVocabNext = () => {
    if (vocabIdx + 1 < vocabQuiz.length) {
      setVocabIdx(vocabIdx + 1);
      setVocabPick(null);
    } else {
      setVocabPassedDays((prev) => ({ ...prev, [day.day]: true }));
      setInVocabQuiz(false);
      setPart('verbs');
    }
  };

  const handleVerbPick = (optIdx: number) => {
    if (verbPick !== null || !curVerbQ) return;
    setVerbPick(optIdx);
    const isRight = optIdx === verbCorrectIdx;
    if (isRight) {
      setVerbScore((s) => s + 1);
      playCorrect();
    }
    const chosen = verbOptions[verbCorrectIdx];
    if (chosen) speak(chosen);
  };

  const handleVerbNext = () => {
    if (verbIdx + 1 < day.verbCheck.length) {
      setVerbIdx(verbIdx + 1);
      setVerbPick(null);
    } else {
      setVerbPassedDays((prev) => ({ ...prev, [day.day]: true }));
      setJustCompletedDay(day.day);
      onCompleteDay(day.day);
    }
  };

  const dialectNote = day.chart.dialectNote?.[dialectId];

  return (
    <section className="hero-card stack fd-card" aria-labelledby="fd-title" data-testid="foundations-view">
      <div className="stack" style={{ gap: 4 }}>
        <div className="row-between" style={{ alignItems: 'center', gap: 8 }}>
          <p className="eyebrow" style={{ margin: 0 }}>Stage 1 · Foundations · {pack.meta.nativeName} ({dialect.shortLabel})</p>
          <button type="button" className="sf-pill" style={{ marginLeft: 0, flex: 'none' }} onClick={onOpenStudyFlow} data-testid="study-flow-btn" aria-haspopup="dialog">
            <IconCompass size={14} /> Study Flow
          </button>
        </div>
        <h1 id="fd-title" className="page-title fd-title">
          Day {day.day}: {day.title}
        </h1>
        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-muted)' }} data-testid="fd-progress-text">
          <strong style={{ color: 'var(--text)' }}>{foundations.completedDays.length} of 7 days</strong>
          {' · '}{learnedWords}/{totalWords} core words
        </p>
      </div>

      <div className="dp-bar" role="progressbar" aria-valuemin={0} aria-valuemax={7} aria-valuenow={foundations.completedDays.length} aria-label="Foundations 7-day progress">
        <div className="dp-bar-fill" style={{ width: (foundations.completedDays.length / 7) * 100 + '%' }} />
      </div>

      <div className="fd-stepper" role="tablist" aria-label="Foundations 7-day stepper" data-testid="fd-stepper">
        {days.map((d) => {
          const done = completedSet.has(d.day);
          const active = d.day === day.day;
          return (
            <button
              key={d.day}
              type="button"
              role="tab"
              aria-selected={active}
              className={'fd-step' + (active ? ' active' : '') + (done ? ' done' : '')}
              onClick={() => onSelectDay(d.day)}
              data-testid={'fd-day-' + d.day}
              aria-label={'Day ' + d.day + ': ' + d.shortTitle + (done ? ' (completed)' : '')}
            >
              <span className="fd-step-num">{done ? <IconCheck size={13} /> : d.day}</span>
              <span className="fd-step-label">D{d.day}</span>
              {done && <span className="fd-step-stamp" aria-hidden="true">★</span>}
            </button>
          );
        })}
      </div>

      <div className="fd-parts" role="tablist" aria-label="Day activities">
        <button
          type="button"
          role="tab"
          aria-selected={part === 'vocab'}
          className={'fd-part-btn' + (part === 'vocab' ? ' active' : '') + (vocabDone ? ' done' : '')}
          onClick={() => setPart('vocab')}
          data-testid="fd-part-vocab"
        >
          <span className="fd-part-badge">{vocabDone ? <IconCheck size={12} /> : '1'}</span>
          <span>Vocabulary ({words.length})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={part === 'verbs'}
          className={'fd-part-btn' + (part === 'verbs' ? ' active' : '') + (verbDone ? ' done' : '')}
          onClick={() => setPart('verbs')}
          data-testid="fd-part-verbs"
        >
          <span className="fd-part-badge">{verbDone ? <IconCheck size={12} /> : '2'}</span>
          <span>{pack.meta.id === 'zh' ? 'Tones & Charts' : 'Verb Chart'}</span>
        </button>
      </div>

      {(justCompletedDay === day.day || dayAlreadyDone) && day.day < 7 && (
        <div className="fd-day-done" data-testid="fd-day-complete-banner">
          <div className="fd-day-done-icon"><IconCheck size={18} /></div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>Day {day.day} Complete!</div>
            <MascotCheer language={pack.meta.id} message={'Day ' + day.day + ' done — lovely work today!'} />
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              Great work — wrap up for today or jump right into Day {day.day + 1}.
            </div>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onSelectDay(day.day + 1)}
            data-testid="fd-next-day"
          >
            Day {day.day + 1} <IconChevronRight size={14} />
          </button>
        </div>
      )}

      {part === 'vocab' && (
        <div className="stack" style={{ gap: 12 }}>
          {!inVocabQuiz ? (
            <>
              <p className="fd-hint">{day.subtitle} Tap any card to hear it.</p>
              <div className="fd-word-grid" data-testid="fd-word-grid">
                {words.map((w, idx) => {
                  const target = resolveWordTarget(w, dialectId);
                  const audio = resolveWordAudio(w, dialectId);
                  const note = resolveWordNote(w, dialectId);
                  const key = day.day + ':' + target;
                  const heard = Boolean(heardSet[key]);
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={'fd-word-card' + (heard ? ' heard' : '')}
                      onClick={() => {
                        setHeardSet((prev) => ({ ...prev, [key]: true }));
                        speak(audio);
                      }}
                      data-testid={'fd-word-' + idx}
                      aria-label={target + ', ' + w.english + '. Tap to hear.'}
                    >
                      <div className="fd-word-top">
                        <span className="fd-word-target">{target}</span>
                        <span className="fd-word-audio" aria-hidden="true"><IconVolume size={13} /></span>
                      </div>
                      <div className="fd-word-en">{w.english}</div>
                      {note && <div className="fd-word-note">{note}</div>}
                    </button>
                  );
                })}
              </div>

              {day.extraStrip && (
                <div className="fd-extra-strip">
                  <div className="fd-extra-label">{day.extraStrip.label}</div>
                  <div className="fd-chip-grid">
                    {day.extraStrip.items.map((item, i) => {
                      const t = item.targetByDialect?.[dialectId] ?? item.target;
                      return (
                        <button
                          key={i}
                          type="button"
                          className="fd-num-chip"
                          onClick={() => speak(t)}
                          aria-label={t + ' (' + item.english + ')'}
                        >
                          <span className="fd-num-digit">{item.english}</span>
                          <span>{t}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <button
                type="button"
                className="btn btn-primary btn-full dp-cta"
                onClick={() => {
                  setInVocabQuiz(true);
                  setVocabIdx(0);
                  setVocabPick(null);
                  setVocabScore(0);
                  if (vocabQuiz[0]) speak(vocabQuiz[0].audio);
                }}
                data-testid="fd-start-vocab-check"
              >
                <IconPlay size={16} /> {vocabDone ? 'Practice Vocab Check Again' : 'Start Quick Vocab Check (' + vocabQuiz.length + ' items)'}
              </button>
            </>
          ) : curVocabQ ? (
            <div className="fd-quiz-box" data-testid="fd-vocab-quiz">
              <div className="row-between" style={{ marginBottom: 8 }}>
                <span className="fd-quiz-kicker">Quick Vocab Check · {vocabIdx + 1} / {vocabQuiz.length}</span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setInVocabQuiz(false)}
                >
                  Word List
                </button>
              </div>
              <button
                type="button"
                className="fd-quiz-prompt-btn"
                onClick={() => speak(curVocabQ.audio)}
                data-testid="fd-vocab-speak"
              >
                <IconVolume size={18} />
                <span>{curVocabQ.target}</span>
              </button>
              <div className="fd-quiz-options">
                {curVocabQ.options.map((opt, oi) => {
                  const isCorrect = opt === curVocabQ.correctEnglish;
                  const isPicked = vocabPick === oi;
                  let cls = 'fd-quiz-opt';
                  if (vocabPick !== null) {
                    if (isCorrect) cls += ' correct';
                    else if (isPicked) cls += ' wrong';
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      className={cls}
                      onClick={() => handleVocabPick(oi)}
                      disabled={vocabPick !== null}
                      data-testid={'fd-vocab-opt-' + oi}
                      data-correct={isCorrect ? '1' : '0'}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {vocabPick !== null && (
                <div className="fd-quiz-footer">
                  <div className="fd-quiz-feedback">
                    {curVocabQ.options[vocabPick] === curVocabQ.correctEnglish
                      ? '✓ Nice! ' + curVocabQ.target + ' = ' + curVocabQ.correctEnglish
                      : 'Answer: ' + curVocabQ.target + ' = ' + curVocabQ.correctEnglish}
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    onClick={() => {
                      if (vocabIdx + 1 < vocabQuiz.length) {
                        const nextQ = vocabQuiz[vocabIdx + 1];
                        if (nextQ) speak(nextQ.audio);
                      }
                      handleVocabNext();
                    }}
                    data-testid="fd-vocab-next"
                  >
                    {vocabIdx + 1 < vocabQuiz.length ? 'Next Word →' : (pack.meta.id === 'zh' ? 'Continue to Tones & Charts →' : 'Continue to Verb Chart →')}
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </div>
      )}

      {part === 'verbs' && (
        <div className="stack" style={{ gap: 12 }}>
          <div className="fd-chart-box" data-testid="fd-verb-chart">
            <div className="fd-chart-head">
              <h2 className="fd-chart-title">{day.chart.title}</h2>
              <p className="fd-chart-sub">{day.chart.subtitle}</p>
              {dialectNote && <p className="fd-dialect-note">{dialectNote}</p>}
            </div>
            <table className={'vc-table vc-cols-' + day.chart.columns.length}>
              <thead>
                <tr>
                  <th scope="col" className="vc-person-h"></th>
                  {day.chart.columns.map((c, ci) => (
                    <th scope="col" key={ci}>
                      <span className="vc-col-label">{c.label}</span>
                      {c.model && <span className="vc-col-model">{c.model}</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {day.chart.rows.filter((r) => rowVisible(r, dialectId)).map((row) => {
                  const hi = row.highlightDialects?.includes(dialectId);
                  const forms = row.formsByDialect?.[dialectId] || row.forms;
                  return (
                    <tr key={row.person} className={hi ? 'vc-row-hi' : ''}>
                      <th scope="row" className="vc-person">{row.person}</th>
                      {forms.map((fm, fi) => (
                        <td key={fi}>
                          <ChartFormBtn form={fm} onSpeak={speak} />
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="fd-chart-tip">Tap any highlighted form above to hear it.</p>
          </div>

          {curVerbQ && (
            <div className="fd-quiz-box" data-testid="fd-verb-quiz">
              <div className="row-between" style={{ marginBottom: 6 }}>
                <span className="fd-quiz-kicker">
                  {day.day === 7 ? 'Days 1–7 Mini-Check' : 'Quick Conjugation Check'} · {verbIdx + 1} / {day.verbCheck.length}
                </span>
                {verbScore > 0 && <span className="fd-quiz-score">{verbScore} right</span>}
              </div>
              <div className="fd-verb-prompt">{verbPrompt}</div>
              <div className="fd-quiz-options">
                {verbOptions.map((opt, oi) => {
                  const isCorrect = oi === verbCorrectIdx;
                  const isPicked = verbPick === oi;
                  let cls = 'fd-quiz-opt';
                  if (verbPick !== null) {
                    if (isCorrect) cls += ' correct';
                    else if (isPicked) cls += ' wrong';
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      className={cls}
                      onClick={() => handleVerbPick(oi)}
                      disabled={verbPick !== null}
                      data-testid={'fd-verb-opt-' + oi}
                      data-correct={isCorrect ? '1' : '0'}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {verbPick !== null && (
                <div className="fd-quiz-footer">
                  <div className="fd-quiz-feedback">
                    {verbPick === verbCorrectIdx ? '✓ ' : 'Tip: '}{curVerbQ.explanation}
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    onClick={handleVerbNext}
                    data-testid="fd-verb-next"
                  >
                    {verbIdx + 1 < day.verbCheck.length
                      ? 'Next Question →'
                      : day.day === 7
                      ? 'Finish Foundations & Unlock Daily Flow ✓'
                      : 'Complete Day ' + day.day + ' ✓'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <button
        type="button"
        className="fd-skip-btn"
        onClick={onSkip}
        data-testid="fd-skip-btn"
      >
        Already know the basics? Skip to 4 daily tasks
      </button>
    </section>
  );
};

import { applyStudentGender } from '../engine/gender';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AudioSpeed, DeckCard, DialectOption, FSRSCardRecord, LanguagePack, LanguageProgress, Rating, WeakSpotSource } from '../types';
import { createNewRecord, formatInterval, isMastered, nextIntervalMs } from '../engine/fsrs';
import { GradeResult, gradeTypedAnswer, resolveDialect, resolveDialectText } from '../engine/text';
import { speech } from '../engine/speech';
import { IconCheck, IconPlus, IconVolume } from './Icons';
import { ReviewStatus, getTodayPlan } from '../engine/dailyPlan';
import { isFoundationsCardId } from '../engine/foundationsCards';
import { playCorrect, playFanfare, playNeutral, playWrong } from '../engine/sfx';
import { ComboPill } from './ComboPill';
import { SpeedPill } from './SpeechControls';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  progress: LanguageProgress;
  audioSpeed: AudioSpeed;
  reviewMode: 'flip' | 'type';
  showPinyin: boolean;
  onChangeAudioSpeed: (spd: AudioSpeed) => void;
  onChangeReviewMode: (mode: 'flip' | 'type') => void;
  onRecordWeakSpot?: (item: { target: string; english: string; source: WeakSpotSource }) => void;
  onRateCard: (rec: FSRSCardRecord, passed: boolean) => void;
  onAddCustomCard: (card: DeckCard) => void;
  review: ReviewStatus;
  onPracticeMore: () => void;
  onBackToPlan: () => void;
}

export const ReviewView: React.FC<Props> = ({
  pack,
  dialect,
  progress,
  audioSpeed,
  reviewMode,
  showPinyin,
  onChangeAudioSpeed,
  onChangeReviewMode,
  onRecordWeakSpot,
  onRateCard,
  onAddCustomCard,
  review,
  onPracticeMore,
  onBackToPlan
}) => {
  const [mode, setMode] = useState<'queue' | 'browse'>('queue');
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState('');
  const [typeGrade, setTypeGrade] = useState<GradeResult | null>(null);
  const [, setSessionCount] = useState(0);
  const [filterLevel, setFilterLevel] = useState<string>('ALL');
  const [showAdd, setShowAdd] = useState(false);
  const [newSentence, setNewSentence] = useState('');
  const [newCloze, setNewCloze] = useState('');
  const [newEn, setNewEn] = useState('');

  const allCards = useMemo(() => [...progress.customCards, ...pack.deck], [progress.customCards, pack.deck]);

  const plan = getTodayPlan(progress);
  const extraQueue = plan.reviewExtra;
  const inExtra = review.complete && extraQueue.length > 0;
  const queueIds = inExtra ? extraQueue : review.remaining;
  const dueQueue = queueIds
    .map((id) => allCards.find((c) => c.id === id))
    .filter((c): c is DeckCard => !!c);

  const current = dueQueue[0];
  const currentRec = current ? progress.fsrs[current.id] ?? createNewRecord(current.id, Date.now()) : null;

  const previews = useMemo(() => {
    if (!currentRec) return null;
    const t = Date.now();
    return ([1, 2, 3, 4] as Rating[]).map((r) => ({
      rating: r,
      label: r === 1 ? 'Again' : r === 2 ? 'Hard' : r === 3 ? 'Good' : 'Easy',
      interval: formatInterval(nextIntervalMs(currentRec, r, t).intervalMs)
    }));
  }, [currentRec]);

  const handleCheckTyped = () => {
    if (!current || !typed.trim()) return;
    const expectedCloze = applyStudentGender(
      resolveDialectText(current.clozeTarget, dialect.id, current.dialectVariants, 'answer'),
      speech.getStudentGender(),
      pack.meta.id
    );
    const fullSentence = applyStudentGender(
      resolveDialectText(current.sentence, dialect.id, current.dialectVariants, 'target'),
      speech.getStudentGender(),
      pack.meta.id
    );
    const grade = gradeTypedAnswer(typed, expectedCloze, [fullSentence]);
    setTypeGrade(grade);
    setRevealed(true);
    speech.speak(fullSentence, dialect, audioSpeed);
    if (grade.correct) {
      playCorrect();
    } else {
      playWrong();
      onRecordWeakSpot?.({ target: expectedCloze, english: current.translation, source: 'review' });
    }
  };

  const handleRate = (rating: Rating) => {
    if (!current || !currentRec) return;
    const { next } = nextIntervalMs(currentRec, rating, Date.now());
    onRateCard(next, rating >= 3);
    if (rating === 1) {
      const target = applyStudentGender(
        resolveDialectText(current.clozeTarget, dialect.id, current.dialectVariants, 'answer'),
        speech.getStudentGender(),
        pack.meta.id
      );
      onRecordWeakSpot?.({ target, english: current.translation, source: 'review' });
      playWrong();
    } else if (rating >= 3) {
      playCorrect();
    } else {
      playNeutral();
    }
    setRevealed(false);
    setTyped('');
    setTypeGrade(null);
    setSessionCount((n) => n + 1);
  };

  // Fanfare once when today's finite review session is finished.
  const wasReviewComplete = useRef(review.complete);
  useEffect(() => {
    if (review.complete && !wasReviewComplete.current) playFanfare();
    wasReviewComplete.current = review.complete;
  }, [review.complete]);

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSentence.trim() || !newEn.trim()) return;
    const card: DeckCard = {
      id: `custom-${Date.now()}`,
      level: 'A1',
      freqBand: 'top-500',
      sentence: newSentence.trim(),
      clozeTarget: newCloze.trim() || newSentence.trim().split(' ')[0],
      translation: newEn.trim(),
      grammarTag: 'Personal',
      custom: true
    };
    onAddCustomCard(card);
    setNewSentence('');
    setNewCloze('');
    setNewEn('');
    setShowAdd(false);
  };

  const renderClozeSentence = (sentence: string, target: string, showAnswer: boolean) => {
    const idx = sentence.toLowerCase().indexOf(target.toLowerCase());
    if (idx < 0) return sentence;
    const before = sentence.slice(0, idx);
    const match = sentence.slice(idx, idx + target.length);
    const after = sentence.slice(idx + target.length);
    return (
      <>
        {before}
        <span
          style={{
            padding: '2px 8px',
            borderRadius: 8,
            background: showAnswer ? 'var(--ok-soft)' : 'var(--accent-soft)',
            color: showAnswer ? 'var(--ok)' : 'var(--accent-text)',
            fontWeight: 700
          }}
        >
          {showAnswer ? match : '_____'}
        </span>
        {after}
      </>
    );
  };

  const masteredCount = allCards.filter((c) => isMastered(progress.fsrs[c.id])).length;
  const suggestedRating: Rating | null = typeGrade ? (typeGrade.correct ? 3 : 1) : null;

  return (
    <div className="stack">
      <div className="row-between" style={{ flexWrap: 'wrap', gap: 8 }}>
        <div>
          <p className="eyebrow">FSRS Spaced Repetition</p>
          <h1 className="page-title" style={{ marginBottom: 0 }}>Sentence Review</h1>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <ComboPill />
          <div className="seg-control">
            <button className={`seg-btn ${mode === 'queue' ? 'active' : ''}`} onClick={() => setMode('queue')}>
              {inExtra ? 'Extra' : 'Today'} ({dueQueue.length})
            </button>
            <button className={`seg-btn ${mode === 'browse' ? 'active' : ''}`} onClick={() => setMode('browse')}>
              Deck ({allCards.length})
            </button>
          </div>
        </div>
      </div>

      {mode === 'queue' && (
        <div className="card-flat rv-progress" data-testid="review-progress">
          <div className="row-between" style={{ gap: 8, flexWrap: 'wrap' }}>
            <span className="rv-progress-title">{inExtra ? 'Extra Practice (optional)' : "Today's Review"}</span>
            <span className="rv-progress-count" data-testid="review-progress-count">
              {inExtra
                ? extraQueue.length + ' left'
                : review.done + ' of ' + review.total + ' done · ' + review.left + ' left'}
            </span>
          </div>
          <div className="dp-bar" role="progressbar" aria-valuemin={0} aria-valuemax={inExtra ? undefined : review.total} aria-valuenow={inExtra ? undefined : review.done} aria-label="Review progress">
            <div className="dp-bar-fill" style={{ width: (inExtra ? 0 : review.total ? (review.done / review.total) * 100 : 100) + '%' }} />
          </div>
          <div className="row-between" style={{ marginTop: 8, gap: 8, flexWrap: 'wrap' }}>
            <div className="seg-control" role="group" aria-label="Review study mode">
              <button
                type="button"
                className={`seg-btn ${reviewMode === 'flip' ? 'active' : ''}`}
                style={{ minHeight: 28, padding: '3px 10px', fontSize: 12 }}
                onClick={() => onChangeReviewMode('flip')}
                data-testid="review-mode-flip"
              >
                Flip
              </button>
              <button
                type="button"
                className={`seg-btn ${reviewMode === 'type' ? 'active' : ''}`}
                style={{ minHeight: 28, padding: '3px 10px', fontSize: 12 }}
                onClick={() => onChangeReviewMode('type')}
                data-testid="review-mode-type"
              >
                Type it
              </button>
            </div>
            <SpeedPill speed={audioSpeed} onChange={onChangeAudioSpeed} testIdPrefix="review-speed" />
          </div>
        </div>
      )}

      {mode === 'queue' && (
        <>
          {current && currentRec && previews ? (() => {
            const fullSentence = applyStudentGender(
              resolveDialectText(current.sentence, dialect.id, current.dialectVariants, 'target'),
              speech.getStudentGender(),
              pack.meta.id
            );
            const clozeText = applyStudentGender(
              resolveDialectText(current.clozeTarget, dialect.id, current.dialectVariants, 'answer'),
              speech.getStudentGender(),
              pack.meta.id
            );
            return (
              <>
              {isFoundationsCardId(current.id) && (progress.fsrs[current.id]?.reps ?? 0) === 0 && review.done === 0 && (
                <div className="fd-review-note" data-testid="review-foundations-note">
                  ✨ Look what you already remember! These are words from your 7-Day Foundations.
                </div>
              )}
              <div className="card stack" style={{ padding: 22 }} data-testid="fsrs-card">
                <div className="row-between">
                  <div className="row" style={{ gap: 6 }}>
                    <span className="pill pill-accent">{current.level}</span>
                    <span className="pill">{current.grammarTag}</span>
                    {current.custom && <span className="pill pill-ok">{isFoundationsCardId(current.id) ? 'Foundations' : 'Saved'}</span>}
                  </div>
                  <button
                    className="icon-btn"
                    onClick={() => speech.speak(fullSentence, dialect, audioSpeed)}
                    aria-label="Play audio"
                  >
                    <IconVolume size={18} />
                  </button>
                </div>

                <div
                  style={{
                    fontFamily: pack.meta.scriptType === 'hanzi' ? 'var(--font-cjk)' : 'var(--font-serif)',
                    fontSize: pack.meta.scriptType === 'hanzi' ? 25 : 23,
                    lineHeight: 1.55,
                    padding: '14px 0 6px'
                  }}
                >
                  {renderClozeSentence(fullSentence, clozeText, revealed)}
                </div>

                {pack.meta.scriptType === 'hanzi' && showPinyin && current.pinyin && revealed && (
                  <div style={{ fontSize: 15, color: 'var(--accent-text)', fontWeight: 600 }}>{current.pinyin}</div>
                )}

                <div style={{ fontSize: 15, color: 'var(--text-muted)' }}>{current.translation}</div>

                {!revealed ? (
                  reviewMode === 'type' ? (
                    <div className="stack" style={{ gap: 8, marginTop: 6 }} data-testid="review-type-box">
                      <input
                        className="text-input"
                        value={typed}
                        onChange={(e) => setTyped(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && typed.trim() && handleCheckTyped()}
                        placeholder={`Type the missing ${pack.meta.name} word/phrase...`}
                        autoComplete="off"
                        autoCapitalize="none"
                        data-testid="review-type-input"
                      />
                      {pack.meta.specialChars.length > 0 && (
                        <div className="char-bar">
                          {pack.meta.specialChars.map((ch) => (
                            <button key={ch} type="button" className="char-key" onClick={() => setTyped((v) => v + ch)}>
                              {ch}
                            </button>
                          ))}
                        </div>
                      )}
                      <div className="row" style={{ gap: 8 }}>
                        <button
                          type="button"
                          className="btn btn-primary"
                          style={{ flex: 1 }}
                          disabled={!typed.trim()}
                          onClick={handleCheckTyped}
                          data-testid="review-type-check"
                        >
                          Check Answer
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost"
                          onClick={() => {
                            setRevealed(true);
                            speech.speak(fullSentence, dialect, audioSpeed);
                          }}
                          data-testid="reveal-card-btn"
                        >
                          Reveal
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      className="btn btn-primary btn-full"
                      style={{ marginTop: 10 }}
                      onClick={() => {
                        setRevealed(true);
                        speech.speak(fullSentence, dialect, audioSpeed);
                      }}
                      data-testid="reveal-card-btn"
                    >
                      Reveal Answer & Listen
                    </button>
                  )
                ) : (
                  <>
                    {typeGrade && (
                      <div
                        className={`feedback-box ${typeGrade.status === 'exact' ? 'ok' : typeGrade.correct ? 'warn' : 'err'}`}
                        style={{ marginTop: 0 }}
                        data-testid="review-type-feedback"
                      >
                        <strong>
                          {typeGrade.status === 'exact'
                            ? 'Spot on!'
                            : typeGrade.feedback
                            ? typeGrade.feedback
                            : `Expected: ${typeGrade.expected}`}
                        </strong>
                        {!typeGrade.correct && (
                          <div style={{ fontSize: 12.5, marginTop: 2, color: 'var(--text-muted)' }}>
                            Added to your Weak Spots for targeted practice.
                          </div>
                        )}
                      </div>
                    )}
                    {current.literalNote && (
                      <div className="notice-bar">
                        <strong style={{ color: 'var(--text)' }}>Note: </strong>
                        {resolveDialectText(current.literalNote, dialect.id, current.dialectVariants, 'note')}
                      </div>
                    )}
                    <div className="rating-grid">
                      {previews.map((p) => {
                        const isSuggested = suggestedRating === p.rating;
                        return (
                          <button
                            key={p.rating}
                            className={`rate-btn r${p.rating}${isSuggested ? ' suggested' : ''}`}
                            onClick={() => handleRate(p.rating)}
                            data-testid={`rate-${p.rating}`}
                          >
                            {p.label}
                            <span>{isSuggested ? `${p.interval} · ★` : p.interval}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
              </>
            );
          })() : review.complete ? (
            <div className="card stack rv-done" style={{ textAlign: 'center', padding: 28 }} data-testid="review-done">
              <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--ok-soft)', color: 'var(--ok)', display: 'grid', placeItems: 'center', margin: '0 auto' }}>
                <IconCheck size={28} />
              </div>
              <h2 className="page-title" style={{ margin: 0 }}>Reviews Done for Today!</h2>
              <p style={{ margin: 0, color: 'var(--text-muted)' }} data-testid="review-done-summary">
                {review.done} of {review.total} cards reviewed today. Mastered: {masteredCount} / {allCards.length}.
              </p>
              <button className="btn btn-primary btn-full" onClick={onBackToPlan} data-testid="review-back-to-plan">
                Back to Today's Plan
              </button>
              <button className="btn btn-ghost btn-full" onClick={onPracticeMore} data-testid="review-practice-more">
                Practice 10 More (Optional)
              </button>
            </div>
          ) : null}

          <div className="row-between" style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            <span>{review.complete ? 'Daily review goal reached' : 'Card ' + (review.done + 1) + ' of ' + review.total}</span>
            <span>Mastered: {masteredCount} / {allCards.length}</span>
          </div>
        </>
      )}

      {mode === 'browse' && (
        <div className="stack">
          <div className="row-between">
            <div className="seg-control">
              {['ALL', ...(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].filter((l) => allCards.some((c) => c.level === l)))].map((lvl) => (
                <button
                  key={lvl}
                  className={`seg-btn ${filterLevel === lvl ? 'active' : ''}`}
                  onClick={() => setFilterLevel(lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => setShowAdd((v) => !v)}>
              <IconPlus size={15} /> Add Card
            </button>
          </div>

          {showAdd && (
            <form className="card stack" onSubmit={handleCreateCard}>
              <strong style={{ fontSize: 15 }}>Add Custom Sentence Card</strong>
              <input
                className="text-input"
                placeholder={`Sentence in ${pack.meta.name}...`}
                value={newSentence}
                onChange={(e) => setNewSentence(e.target.value)}
                required
              />
              <input
                className="text-input"
                placeholder="Word or phrase to blank out (optional)"
                value={newCloze}
                onChange={(e) => setNewCloze(e.target.value)}
              />
              <input
                className="text-input"
                placeholder="English translation..."
                value={newEn}
                onChange={(e) => setNewEn(e.target.value)}
                required
              />
              <div className="row">
                <button type="submit" className="btn btn-primary btn-sm">Save to Deck</button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}>Cancel</button>
              </div>
            </form>
          )}

          {allCards
            .filter((c) => filterLevel === 'ALL' || c.level === filterLevel)
            .map((c) => {
              const rec = progress.fsrs[c.id];
              const text = applyStudentGender(resolveDialect(c.sentence, dialect.id), speech.getStudentGender(), pack.meta.id);
              return (
                <div key={c.id} className="card-flat row-between">
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15 }}>{text}</div>
                    <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{c.translation}</div>
                    <div className="row" style={{ gap: 6, marginTop: 6 }}>
                      <span className="pill">{c.level}</span>
                      <span className="pill">{c.grammarTag}</span>
                      {rec && <span className="pill pill-ok">{rec.state} · S:{rec.stability}d</span>}
                    </div>
                  </div>
                  <button className="icon-btn" onClick={() => speech.speak(text, dialect, audioSpeed)} aria-label="Listen">
                    <IconVolume size={16} />
                  </button>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
};

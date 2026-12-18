import { applyStudentGender } from '../engine/gender';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { DeckCard, DialectOption, FSRSCardRecord, LanguagePack, LanguageProgress, Rating } from '../types';
import { createNewRecord, formatInterval, isMastered, nextIntervalMs } from '../engine/fsrs';
import { resolveDialect } from '../engine/text';
import { speech } from '../engine/speech';
import { IconCheck, IconPlus, IconVolume } from './Icons';
import { ReviewStatus, getTodayPlan } from '../engine/dailyPlan';
import { playCorrect, playFanfare, playNeutral, playWrong } from '../engine/sfx';
import { ComboPill } from './ComboPill';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  progress: LanguageProgress;
  audioSpeed: 0.75 | 1.0 | 1.2;
  showPinyin: boolean;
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
  showPinyin,
  onRateCard,
  onAddCustomCard,
  review,
  onPracticeMore,
  onBackToPlan
}) => {
  const [mode, setMode] = useState<'queue' | 'browse'>('queue');
  const [revealed, setRevealed] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);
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

  const handleRate = (rating: Rating) => {
    if (!current || !currentRec) return;
    const { next } = nextIntervalMs(currentRec, rating, Date.now());
    onRateCard(next, rating >= 3);
    if (rating >= 3) playCorrect();
    else if (rating === 1) playWrong();
    else playNeutral();
    setRevealed(false);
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

  return (
    <div className="stack">
      <div className="row-between">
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
          <div className="row-between" style={{ gap: 8 }}>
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
        </div>
      )}

      {mode === 'queue' && (
        <>
          {current && currentRec && previews ? (
            <div className="card stack" style={{ padding: 22 }} data-testid="fsrs-card">
              <div className="row-between">
                <div className="row" style={{ gap: 6 }}>
                  <span className="pill pill-accent">{current.level}</span>
                  <span className="pill">{current.grammarTag}</span>
                  {current.custom && <span className="pill pill-ok">Saved</span>}
                </div>
                <button
                  className="icon-btn"
                  onClick={() => speech.speak(applyStudentGender(resolveDialect(current.sentence, dialect.id), speech.getStudentGender(), pack.meta.id), dialect, audioSpeed)}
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
                {renderClozeSentence(
                  applyStudentGender(resolveDialect(current.sentence, dialect.id), speech.getStudentGender(), pack.meta.id),
                  resolveDialect(current.clozeTarget, dialect.id),
                  revealed
                )}
              </div>

              {pack.meta.scriptType === 'hanzi' && showPinyin && current.pinyin && revealed && (
                <div style={{ fontSize: 15, color: 'var(--accent-text)', fontWeight: 600 }}>{current.pinyin}</div>
              )}

              <div style={{ fontSize: 15, color: 'var(--text-muted)' }}>{current.translation}</div>

              {!revealed ? (
                <button
                  className="btn btn-primary btn-full"
                  style={{ marginTop: 10 }}
                  onClick={() => {
                    setRevealed(true);
                    speech.speak(applyStudentGender(resolveDialect(current.sentence, dialect.id), speech.getStudentGender(), pack.meta.id), dialect, audioSpeed);
                  }}
                  data-testid="reveal-card-btn"
                >
                  Reveal Answer & Listen
                </button>
              ) : (
                <>
                  {current.literalNote && (
                    <div className="notice-bar">
                      <strong style={{ color: 'var(--text)' }}>Note: </strong>
                      {resolveDialect(current.literalNote, dialect.id)}
                    </div>
                  )}
                  <div className="rating-grid">
                    {previews.map((p) => (
                      <button
                        key={p.rating}
                        className={`rate-btn r${p.rating}`}
                        onClick={() => handleRate(p.rating)}
                        data-testid={`rate-${p.rating}`}
                      >
                        {p.label}
                        <span>{p.interval}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          ) : review.complete ? (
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
            <span>{review.complete ? 'Daily review goal reached' : 'Next up: card ' + (review.done + 1) + ' of ' + review.total}</span>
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
              <div style={{ fontWeight: 700, fontSize: 15 }}>Add Custom Sentence Card</div>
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

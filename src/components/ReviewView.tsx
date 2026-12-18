import { applyStudentGender } from '../engine/gender';
import React, { useMemo, useState } from 'react';
import { DeckCard, DialectOption, FSRSCardRecord, LanguagePack, LanguageProgress, Rating } from '../types';
import { createNewRecord, formatInterval, isMastered, nextIntervalMs } from '../engine/fsrs';
import { resolveDialect } from '../engine/text';
import { speech } from '../engine/speech';
import { IconCheck, IconPlus, IconVolume } from './Icons';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  progress: LanguageProgress;
  audioSpeed: 0.75 | 1.0 | 1.2;
  showPinyin: boolean;
  onRateCard: (rec: FSRSCardRecord, passed: boolean) => void;
  onAddCustomCard: (card: DeckCard) => void;
}

export const ReviewView: React.FC<Props> = ({
  pack,
  dialect,
  progress,
  audioSpeed,
  showPinyin,
  onRateCard,
  onAddCustomCard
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

  const now = Date.now();
  const dueQueue = useMemo(() => {
    const due: DeckCard[] = [];
    const fresh: DeckCard[] = [];
    for (const c of allCards) {
      const rec = progress.fsrs[c.id];
      if (!rec) {
        fresh.push(c);
      } else if (rec.due <= now) {
        due.push(c);
      }
    }
    // Sort due cards oldest-due first, then add up to 10 new cards
    due.sort((a, b) => (progress.fsrs[a.id]?.due ?? 0) - (progress.fsrs[b.id]?.due ?? 0));
    return [...due, ...fresh.slice(0, 12)];
  }, [allCards, progress.fsrs, sessionCount]);

  const current = dueQueue[0];
  const currentRec = current ? progress.fsrs[current.id] ?? createNewRecord(current.id, now) : null;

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
    setRevealed(false);
    setSessionCount((n) => n + 1);
  };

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
        <div className="seg-control">
          <button className={`seg-btn ${mode === 'queue' ? 'active' : ''}`} onClick={() => setMode('queue')}>
            Study ({dueQueue.length})
          </button>
          <button className={`seg-btn ${mode === 'browse' ? 'active' : ''}`} onClick={() => setMode('browse')}>
            Deck ({allCards.length})
          </button>
        </div>
      </div>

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
          ) : (
            <div className="card stack" style={{ textAlign: 'center', padding: 28 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--ok-soft)', color: 'var(--ok)', display: 'grid', placeItems: 'center', margin: '0 auto' }}>
                <IconCheck size={24} />
              </div>
              <h2 className="page-title" style={{ margin: 0 }}>Queue Complete</h2>
              <p style={{ margin: 0, color: 'var(--text-muted)' }}>
                You’ve reviewed all due cards in {pack.meta.name}. Mastered: {masteredCount} / {allCards.length}.
              </p>
            </div>
          )}

          <div className="row-between" style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            <span>Reviewed this session: {sessionCount}</span>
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

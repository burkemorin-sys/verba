import React, { useEffect, useRef, useState } from 'react';
import { AppSettings, DeckCard, DialectOption, LanguagePack, LanguageProgress, Story, StorySentence, StoryToken } from '../types';
import { resolveDialect, toneColorClass } from '../engine/text';
import { speech } from '../engine/speech';
import { IconCheck, IconChevronLeft, IconPlay, IconPlus, IconStop, IconVolume, IconX } from './Icons';
import { getTodayPlan, recommendedStoryFor } from '../engine/dailyPlan';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  progress: LanguageProgress;
  settings: AppSettings;
  initialStoryId?: string | null;
  onClearInitialStory: () => void;
  onMarkStoryRead: (storyId: string) => void;
  onBackToPlan: () => void;
  onAddCustomCard: (card: DeckCard) => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
}

export const ReaderView: React.FC<Props> = ({
  pack,
  dialect,
  progress,
  settings,
  initialStoryId,
  onClearInitialStory,
  onMarkStoryRead,
  onBackToPlan,
  onAddCustomCard,
  onUpdateSettings
}) => {
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [filterLevel, setFilterLevel] = useState<string>('ALL');
  const [showTranslations, setShowTranslations] = useState(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<{ token: StoryToken; sentence: StorySentence } | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const playingRef = useRef(false);

  useEffect(() => {
    if (initialStoryId) {
      const found = pack.stories.find((s) => s.id === initialStoryId);
      if (found) setActiveStory(found);
      onClearInitialStory();
    }
  }, [initialStoryId, pack.stories]);

  // Close the open story only when the user switches language (not on first mount,
  // which would cancel a story opened directly from Today's Plan).
  const langRef = useRef(pack.meta.id);
  useEffect(() => {
    if (langRef.current !== pack.meta.id) {
      langRef.current = pack.meta.id;
      setActiveStory(null);
      stopReading();
    }
  }, [pack.meta.id]);

  const stopReading = () => {
    playingRef.current = false;
    speech.stop();
    setSpeakingIdx(null);
  };

  useEffect(() => () => stopReading(), []);

  const playFrom = (story: Story, startIdx: number) => {
    stopReading();
    playingRef.current = true;
    const step = (idx: number) => {
      if (!playingRef.current || idx >= story.sentences.length) {
        playingRef.current = false;
        setSpeakingIdx(null);
        return;
      }
      setSpeakingIdx(idx);
      const sent = story.sentences[idx];
      const text = resolveDialect(sent.text, dialect.id);
      const res = speech.speak(text, dialect, settings.audioSpeed, () => {
        if (playingRef.current) step(idx + 1);
      });
      if (res.notice) setSpeechNotice(res.notice);
    };
    step(startIdx);
  };

  const handleSaveWordToDeck = (token: StoryToken, sentence: StorySentence) => {
    const id = `reader-${pack.meta.id}-${(token.lemma || token.text).toLowerCase()}`;
    const card: DeckCard = {
      id,
      level: activeStory?.level || 'A1',
      freqBand: 'top-1500',
      sentence: sentence.text,
      clozeTarget: token.text,
      translation: sentence.english,
      literalNote: `${token.text} (${token.lemma || token.text}) = ${token.en || ''}${token.note ? ' · ' + token.note : ''}`,
      grammarTag: 'From Reader',
      pinyin: token.pinyin,
      custom: true
    };
    onAddCustomCard(card);
    setSavedIds((prev) => new Set(prev).add(id));
  };

  const pick = recommendedStoryFor(progress, pack);
  const readDoneToday = getTodayPlan(progress).readDone;

  if (!activeStory) {
    const stories = pack.stories.filter((s) => filterLevel === 'ALL' || s.level === filterLevel);
    return (
      <div className="stack">
        <div className="row-between">
          <div>
            <p className="eyebrow">Comprehensible Input</p>
            <h1 className="page-title" style={{ marginBottom: 0 }}>Graded Reader</h1>
          </div>
          <div className="seg-control">
            {['ALL', ...(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].filter((l) => pack.stories.some((s) => s.level === l)))].map((lvl) => (
              <button
                key={lvl}
                className={`seg-btn ${filterLevel === lvl ? 'active' : ''}`}
                onClick={() => setFilterLevel(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>
        <p className="page-subtitle" style={{ marginBottom: 4 }}>
          Tap any word in a story for an instant translation, lemma, grammar note, and one-tap save to your FSRS deck.
        </p>

        <div className="stack">
          {stories.map((story) => {
            const read = progress.readStories.includes(story.id);
            return (
              <button
                key={story.id}
                className="card-flat row-between"
                style={{ textAlign: 'left', width: '100%' }}
                onClick={() => setActiveStory(story)}
                data-testid={`story-${story.id}`}
              >
                <div style={{ flex: 1 }}>
                  <div className="row" style={{ gap: 6, marginBottom: 5 }}>
                    <span className="pill pill-accent">{story.level}</span>
                    <span className="pill">{story.category}</span>
                    <span className="pill">{story.readingMin} min</span>
                    {read && <span className="pill pill-ok" data-testid="story-read-badge">Read ✓</span>}
                    {pick && pick.id === story.id && <span className="pill pill-today" data-testid="story-today-pick">Today's Pick</span>}
                  </div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 700 }}>{story.title}</div>
                  <div style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 2 }}>{story.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const isCjk = pack.meta.scriptType === 'hanzi';
  const isRead = progress.readStories.includes(activeStory.id);

  return (
    <div className="stack">
      <div className="row-between">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => {
            stopReading();
            setActiveStory(null);
          }}
        >
          <IconChevronLeft size={16} /> Library
        </button>
        <div className="row" style={{ gap: 6 }}>
          <span className="pill pill-accent">{activeStory.level}</span>
          <span className="pill">{activeStory.category}</span>
        </div>
      </div>

      {/* Story Header & Reader Controls */}
      <div className="card stack">
        <div>
          <h1 className="page-title" style={{ marginBottom: 4 }}>{activeStory.title}</h1>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--text-muted)' }}>{activeStory.subtitle}</p>
        </div>

        <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
          <div className="row" style={{ gap: 6 }}>
            {speakingIdx === null ? (
              <button className="btn btn-primary btn-sm" onClick={() => playFrom(activeStory, 0)}>
                <IconPlay size={14} /> Listen All
              </button>
            ) : (
              <button className="btn btn-secondary btn-sm" onClick={stopReading}>
                <IconStop size={14} /> Stop
              </button>
            )}
            <div className="seg-control">
              {([0.75, 1.0, 1.2] as const).map((spd) => (
                <button
                  key={spd}
                  className={`seg-btn ${settings.audioSpeed === spd ? 'active' : ''}`}
                  style={{ minHeight: 30, padding: '4px 9px', fontSize: 12 }}
                  onClick={() => onUpdateSettings({ audioSpeed: spd })}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>

          <div className="row-wrap" style={{ gap: 6 }}>
            <button
              className={`btn btn-sm ${showTranslations ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setShowTranslations((v) => !v)}
              data-testid="toggle-translation-btn"
            >
              {showTranslations ? 'Hide English' : 'Show English'}
            </button>
            {isCjk && (
              <>
                <button
                  className={`btn btn-sm ${settings.showPinyin ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => onUpdateSettings({ showPinyin: !settings.showPinyin })}
                  data-testid="toggle-pinyin-btn"
                >
                  Pinyin
                </button>
                <button
                  className={`btn btn-sm ${settings.toneColors ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => onUpdateSettings({ toneColors: !settings.toneColors })}
                  data-testid="toggle-tones-btn"
                >
                  Tones
                </button>
              </>
            )}
          </div>
        </div>

        {speechNotice && <div className="notice-bar">{speechNotice}</div>}

        <div className="divider" style={{ margin: '6px 0' }} />

        {/* Story Sentences */}
        <div className={`reader-body ${isCjk ? 'cjk' : ''}`}>
          {activeStory.sentences.map((sent, sIdx) => {
            const resolved = resolveDialect(sent.text, dialect.id);
            const active = speakingIdx === sIdx;
            // If dialect text differs from default tokenized text, keep tokens in sync for display
            const useDialectOverride = typeof sent.text !== 'string' && dialect.id !== pack.meta.defaultDialect;
            const displayTokens: StoryToken[] = useDialectOverride
              ? (resolved.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+/g) || []).map((part) => {
                  const isWord = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(part);
                  if (!isWord) return { text: part, punct: true };
                  const match = sent.tokens.find((t) => t.text.toLowerCase() === part.toLowerCase());
                  if (match) return { ...match, text: part };
                  return { text: part, lemma: part.toLowerCase(), pos: 'regional', en: sent.dialectNote || part };
                })
              : sent.tokens;

            return (
              <div key={sent.id} className={`story-sentence ${active ? 'speaking' : ''}`}>
                <div className="row-between" style={{ alignItems: 'flex-start', gap: 8 }}>
                  <div style={{ flex: 1 }}>
                    {sent.speaker && <span className="speaker-tag">{sent.speaker}</span>}
                    {displayTokens.map((tok, tIdx) => {
                      if (tok.punct) {
                        return (
                          <span key={tIdx} style={{ marginRight: tok.text === '—' || tok.text === '¿' || tok.text === '¡' ? 0 : 4 }}>
                            {tok.text}
                          </span>
                        );
                      }
                      const toneCls = isCjk && settings.toneColors ? toneColorClass(tok.tone) : '';
                      const isSel = selectedWord?.token === tok && selectedWord?.sentence.id === sent.id;
                      return (
                        <React.Fragment key={tIdx}>
                          <span
                            className={`word-tok ${toneCls} ${isSel ? 'selected' : ''}`}
                            onClick={() => setSelectedWord({ token: tok, sentence: sent })}
                            data-testid={sIdx === 0 && tIdx === 0 ? 'first-story-word' : undefined}
                          >
                            {isCjk && settings.showPinyin && tok.pinyin && (
                              <span className="ruby-py">{tok.pinyin}</span>
                            )}
                            <span>{tok.text}</span>
                          </span>
                          {!isCjk && !(displayTokens[tIdx + 1]?.punct && /^[.,;:?!)]/.test(displayTokens[tIdx + 1].text)) && ' '}
                        </React.Fragment>
                      );
                    })}
                  </div>
                  <button
                    className="icon-btn"
                    style={{ width: 34, height: 34, flexShrink: 0 }}
                    onClick={() => playFrom(activeStory, sIdx)}
                    aria-label="Play sentence"
                  >
                    <IconVolume size={15} />
                  </button>
                </div>

                {sent.dialectNote && (
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--accent-text)', marginTop: 3 }}>
                    Regional note: {sent.dialectNote}
                  </div>
                )}

                {showTranslations && <div className="sentence-en">{sent.english}</div>}
              </div>
            );
          })}
        </div>

        <div className="divider" />

        <div className="story-complete stack" data-testid="story-complete-box">
          {!isRead ? (
            <button
              className="btn btn-primary btn-full"
              onClick={() => onMarkStoryRead(activeStory.id)}
              data-testid="mark-story-complete"
            >
              <IconCheck size={16} /> Mark Story Complete
            </button>
          ) : (
            <>
              <div className="story-complete-done" data-testid="story-completed-note">
                <IconCheck size={18} /> Story complete{readDoneToday ? ' · Read step done for today' : ''}
              </div>
              <button className="btn btn-secondary btn-full" onClick={() => { stopReading(); onBackToPlan(); }} data-testid="story-back-to-plan">
                Back to Today's Plan
              </button>
            </>
          )}
          <span style={{ fontSize: 12.5, color: 'var(--text-muted)', textAlign: 'center' }}>
            Tap any word above to inspect & save it to Review
          </span>
        </div>
      </div>

      {/* Tap-to-Translate Word Popover */}
      {selectedWord && (
        <div className="popover-backdrop" onClick={() => setSelectedWord(null)} data-testid="word-popover">
          <div className="popover-sheet stack" onClick={(e) => e.stopPropagation()}>
            <div className="row-between">
              <div className="row" style={{ gap: 8 }}>
                <span
                  style={{
                    fontFamily: isCjk ? 'var(--font-cjk)' : 'var(--font-serif)',
                    fontSize: 26,
                    fontWeight: 700
                  }}
                  className={isCjk && settings.toneColors ? toneColorClass(selectedWord.token.tone) : ''}
                >
                  {selectedWord.token.text}
                </span>
                {selectedWord.token.pos && <span className="pill">{selectedWord.token.pos}</span>}
              </div>
              <button className="icon-btn" onClick={() => setSelectedWord(null)} aria-label="Close">
                <IconX size={17} />
              </button>
            </div>

            {selectedWord.token.pinyin && (
              <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--accent-text)' }}>
                {selectedWord.token.pinyin}
                {selectedWord.token.tone ? ` · Tone ${selectedWord.token.tone === 5 ? 'neutral' : selectedWord.token.tone}` : ''}
              </div>
            )}

            <div style={{ fontSize: 18, fontWeight: 600 }}>{selectedWord.token.en || '—'}</div>

            {selectedWord.token.lemma && selectedWord.token.lemma !== selectedWord.token.text.toLowerCase() && (
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>
                Base form: <strong>{selectedWord.token.lemma}</strong>
              </div>
            )}

            {selectedWord.token.note && (
              <div className="notice-bar">{selectedWord.token.note}</div>
            )}

            <div style={{ fontSize: 13, color: 'var(--text-muted)', padding: '8px 10px', borderRadius: 10, background: 'var(--bg-elev)' }}>
              <div>{resolveDialect(selectedWord.sentence.text, dialect.id)}</div>
              <div style={{ color: 'var(--text-faint)', marginTop: 2 }}>{selectedWord.sentence.english}</div>
            </div>

            <div className="row">
              <button
                className="btn btn-secondary"
                onClick={() => speech.speak(selectedWord.token.text, dialect, settings.audioSpeed)}
              >
                <IconVolume size={16} /> Pronounce
              </button>
              {(() => {
                const cid = `reader-${pack.meta.id}-${(selectedWord.token.lemma || selectedWord.token.text).toLowerCase()}`;
                const already = savedIds.has(cid) || progress.customCards.some((c) => c.id === cid);
                return (
                  <button
                    className={`btn ${already ? 'btn-secondary' : 'btn-primary'}`}
                    style={{ flex: 1 }}
                    onClick={() => handleSaveWordToDeck(selectedWord.token, selectedWord.sentence)}
                    data-testid="add-to-review-btn"
                  >
                    {already ? <><IconCheck size={16} /> Added to Review</> : <><IconPlus size={16} /> Add to Review</>}
                  </button>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

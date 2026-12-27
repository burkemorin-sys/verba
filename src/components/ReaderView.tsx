import React, { useEffect, useRef, useState } from 'react';
import { AppSettings, DeckCard, DialectOption, LanguagePack, LanguageProgress, Story, StorySentence, StoryToken } from '../types';
import { resolveDialect, toneColorClass } from '../engine/text';
import { speech } from '../engine/speech';
import { IconCheck, IconChevronLeft, IconPlay, IconPlus, IconStop, IconTrash, IconVolume, IconX } from './Icons';
import { getTodayPlan, recommendedStoryFor } from '../engine/dailyPlan';
import {
  deletePastedPassage,
  loadPastedPassages,
  passageToStory,
  PastedPassage,
  savePastedPassage
} from '../engine/pasteReader';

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
  // English translation under each paragraph is ON by default; the toggle turns it off.
  const [showTranslations, setShowTranslations] = useState(true);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<{ token: StoryToken; sentence: StorySentence } | null>(null);
  const [customMeaning, setCustomMeaning] = useState<string>('');
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [pastedPassages, setPastedPassages] = useState<PastedPassage[]>(() => loadPastedPassages(pack.meta.id));
  const [showPasteComposer, setShowPasteComposer] = useState(false);
  const [pasteTitle, setPasteTitle] = useState('');
  const [pasteBody, setPasteBody] = useState('');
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
      setShowPasteComposer(false);
      setPastedPassages(loadPastedPassages(pack.meta.id));
      stopReading();
    }
  }, [pack.meta.id]);

  const stopReading = () => {
    playingRef.current = false;
    speech.stop();
    setSpeakingIdx(null);
  };

  useEffect(() => () => stopReading(), []);

  const openWordPopover = (token: StoryToken, sentence: StorySentence) => {
    setSelectedWord({ token, sentence });
    setCustomMeaning(token.en || '');
  };

  // Per-paragraph speaker: read only this one paragraph/sentence, then stop cleanly.
  // (Listen All above keeps reading the whole story sequentially via playFrom.)
  const playOne = (story: Story, idx: number) => {
    if (speakingIdx === idx) {
      // Tapping the active paragraph's speaker again stops playback.
      stopReading();
      return;
    }
    stopReading();
    const sent = story.sentences[idx];
    if (!sent) return;
    playingRef.current = true;
    setSpeakingIdx(idx);
    const text = resolveDialect(sent.text, dialect.id);
    const res = speech.speak(text, dialect, settings.audioSpeed, () => {
      playingRef.current = false;
      setSpeakingIdx((cur) => (cur === idx ? null : cur));
    });
    if (res.notice) setSpeechNotice(res.notice);
  };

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

  const handleSaveWordToDeck = (token: StoryToken, sentence: StorySentence, meaningOverride?: string) => {
    const id = `reader-${pack.meta.id}-${(token.lemma || token.text).toLowerCase()}`;
    const resolvedMeaning = (meaningOverride ?? token.en ?? '').trim();
    const isPasted = activeStory?.category === 'Pasted Text';
    const card: DeckCard = {
      id,
      level: activeStory?.level || 'A1',
      freqBand: 'top-1500',
      sentence: sentence.text,
      clozeTarget: token.text,
      translation: sentence.english || (resolvedMeaning ? `"${token.text}" — ${resolvedMeaning}` : `From "${activeStory?.title || 'Pasted Text'}"`),
      literalNote: `${token.text}${token.lemma && token.lemma !== token.text.toLowerCase() ? ` (${token.lemma})` : ''}${resolvedMeaning ? ` = ${resolvedMeaning}` : ''}${token.note ? ' · ' + token.note : ''}`,
      grammarTag: isPasted ? 'From Pasted Text' : 'From Reader',
      pinyin: token.pinyin,
      custom: true
    };
    onAddCustomCard(card);
    setSavedIds((prev) => new Set(prev).add(id));
  };

  const handleSavePastedText = () => {
    const trimmed = pasteBody.trim();
    if (!trimmed) return;
    const passage: PastedPassage = {
      id: `paste-${Date.now()}`,
      langId: pack.meta.id,
      title: pasteTitle.trim() || trimmed.split(/[.!?\n]/)[0].trim().slice(0, 44) || 'Pasted Text',
      rawText: trimmed,
      createdAt: Date.now()
    };
    savePastedPassage(passage);
    setPastedPassages(loadPastedPassages(pack.meta.id));
    setPasteTitle('');
    setPasteBody('');
    setShowPasteComposer(false);
    setActiveStory(passageToStory(passage, pack));
  };

  const handleDeletePasted = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    deletePastedPassage(id);
    setPastedPassages(loadPastedPassages(pack.meta.id));
    if (activeStory?.id === id) {
      stopReading();
      setActiveStory(null);
    }
  };

  const pick = recommendedStoryFor(progress, pack);
  const readDoneToday = getTodayPlan(progress).readDone;

  if (!activeStory) {
    const stories = pack.stories.filter((s) => filterLevel === 'ALL' || s.level === filterLevel);
    return (
      <div className="stack">
        <div className="row-between" style={{ alignItems: 'flex-start', gap: 10 }}>
          <div>
            <p className="eyebrow">Comprehensible Input</p>
            <h1 className="page-title" style={{ marginBottom: 0 }}>Graded Reader</h1>
          </div>
          <button
            className={`btn btn-sm ${showPasteComposer ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setShowPasteComposer((v) => !v)}
            data-testid="paste-text-open-btn"
          >
            <IconPlus size={14} /> Paste Text
          </button>
        </div>

        <p className="page-subtitle" style={{ marginBottom: 2 }}>
          Tap any word in a story — or paste your own text — for instant translation, audio, and one-tap save to Review.
        </p>

        {showPasteComposer && (
          <div className="card stack" data-testid="paste-text-composer">
            <div className="row-between">
              <div style={{ fontWeight: 700, fontSize: 15 }}>Paste Your Own Text</div>
              <button className="icon-btn" style={{ width: 30, height: 30 }} onClick={() => setShowPasteComposer(false)} aria-label="Close">
                <IconX size={15} />
              </button>
            </div>
            <input
              type="text"
              className="text-input"
              placeholder="Title (optional, e.g. News article or email)"
              value={pasteTitle}
              onChange={(e) => setPasteTitle(e.target.value)}
              data-testid="paste-title-input"
            />
            <textarea
              className="text-input"
              rows={5}
              placeholder="Paste any passage here to read sentence-by-sentence with tap-to-translate and Add to Review..."
              value={pasteBody}
              onChange={(e) => setPasteBody(e.target.value)}
              style={{ resize: 'vertical', minHeight: 110, fontFamily: 'var(--font-serif)', fontSize: 15, lineHeight: 1.5 }}
              data-testid="paste-body-input"
            />
            <div className="row" style={{ justifyContent: 'flex-end', gap: 8 }}>
              <button className="btn btn-ghost btn-sm" onClick={() => setShowPasteComposer(false)}>
                Cancel
              </button>
              <button
                className="btn btn-primary btn-sm"
                disabled={!pasteBody.trim()}
                onClick={handleSavePastedText}
                data-testid="paste-save-btn"
              >
                Save & Read
              </button>
            </div>
          </div>
        )}

        {pastedPassages.length > 0 && (
          <div className="stack" style={{ gap: 8 }} data-testid="pasted-passages-list">
            <div className="eyebrow" style={{ marginBottom: 0 }}>Your Pasted Texts</div>
            {pastedPassages.map((p) => (
              <div
                key={p.id}
                className="card-flat row-between"
                style={{ cursor: 'pointer', gap: 10 }}
                onClick={() => setActiveStory(passageToStory(p, pack))}
                data-testid={`pasted-item-${p.id}`}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="row" style={{ gap: 6, marginBottom: 4 }}>
                    <span className="pill pill-accent">Pasted</span>
                    <span className="pill">{p.rawText.trim().split(/\s+/).filter(Boolean).length} words</span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {p.title}
                  </div>
                </div>
                <button
                  className="icon-btn"
                  style={{ width: 34, height: 34, flexShrink: 0 }}
                  onClick={(e) => handleDeletePasted(p.id, e)}
                  aria-label="Delete pasted text"
                  data-testid={`delete-pasted-${p.id}`}
                >
                  <IconTrash size={15} />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="seg-control" style={{ alignSelf: 'flex-start', flexWrap: 'wrap' }}>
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
  const isPastedStory = activeStory.category === 'Pasted Text';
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
          {!isPastedStory && <span className="pill pill-accent">{activeStory.level}</span>}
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
              {([0.75, 1.0, 1.25] as const).map((spd) => (
                <button
                  key={spd}
                  className={`seg-btn ${settings.audioSpeed === spd ? 'active' : ''}`}
                  style={{ minHeight: 30, padding: '4px 9px', fontSize: 12 }}
                  onClick={() => onUpdateSettings({ audioSpeed: spd })}
                >
                  {spd === 1.0 ? '1×' : spd + '×'}
                </button>
              ))}
            </div>
          </div>

          <div className="row-wrap" style={{ gap: 6 }}>
            {!isPastedStory && (
              <button
                className={`btn btn-sm ${showTranslations ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setShowTranslations((v) => !v)}
                data-testid="toggle-translation-btn"
              >
                {showTranslations ? 'Hide English' : 'Show English'}
              </button>
            )}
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
            const useDialectOverride = typeof sent.text !== 'string' && dialect.id !== pack.meta.defaultDialect;
            const displayTokens: StoryToken[] = useDialectOverride
              ? (resolved.match(/[A-Za-zÀ-ÖØ-öø-ÿ]+|[^A-Za-zÀ-ÖØ-öø-ÿ\s]+/g) || []).map((part) => {
                  const isWord = /^[A-Za-zÀ-ÖØ-öø-ÿ]+$/.test(part);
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
                        if (isCjk && /^[。，！？；：、」』”’）》]/.test(tok.text) && tIdx > 0 && !displayTokens[tIdx - 1]?.punct) {
                          return null;
                        }
                        return (
                          <span key={tIdx} style={{ marginRight: tok.text === '—' || tok.text === '¿' || tok.text === '¡' ? 0 : 4 }}>
                            {tok.text}
                          </span>
                        );
                      }
                      const nextTok = displayTokens[tIdx + 1];
                      const trailCjkPunct = isCjk && nextTok?.punct && /^[。，！？；：、」』”’）》]/.test(nextTok.text) ? nextTok.text : '';
                      const toneCls = isCjk && settings.toneColors ? toneColorClass(tok.tone) : '';
                      const isSel = selectedWord?.token === tok && selectedWord?.sentence.id === sent.id;
                      return (
                        <React.Fragment key={tIdx}>
                          {trailCjkPunct ? (
                            <span style={{ whiteSpace: 'nowrap', display: 'inline-block' }}>
                              <span
                                className={`word-tok ${toneCls} ${isSel ? 'selected' : ''}`}
                                onClick={() => openWordPopover(tok, sent)}
                                data-testid={sIdx === 0 && tIdx === 0 ? 'first-story-word' : undefined}
                              >
                                {isCjk && settings.showPinyin && tok.pinyin && (
                                  <span className="ruby-py">{tok.pinyin}</span>
                                )}
                                <span>{tok.text}</span>
                              </span>
                              <span className="cjk-punct-glue">{trailCjkPunct}</span>
                            </span>
                          ) : (
                            <span
                              className={`word-tok ${toneCls} ${isSel ? 'selected' : ''}`}
                              onClick={() => openWordPopover(tok, sent)}
                              data-testid={sIdx === 0 && tIdx === 0 ? 'first-story-word' : undefined}
                            >
                              {isCjk && settings.showPinyin && tok.pinyin && (
                                <span className="ruby-py">{tok.pinyin}</span>
                              )}
                              <span>{tok.text}</span>
                            </span>
                          )}
                          {!isCjk && !(nextTok?.punct && /^[.,;:?!)]/.test(nextTok.text)) && ' '}
                        </React.Fragment>
                      );
                    })}
                  </div>
                  <button
                    className="icon-btn"
                    style={{ width: 34, height: 34, flexShrink: 0 }}
                    onClick={() => playOne(activeStory, sIdx)}
                    aria-label={active ? 'Stop paragraph' : 'Play paragraph'}
                  >
                    <IconVolume size={15} />
                  </button>
                </div>

                {sent.dialectNote && (
                  <div style={{ fontFamily: 'var(--font-sans)', fontSize: 12, color: 'var(--accent-text)', marginTop: 3 }}>
                    Regional note: {sent.dialectNote}
                  </div>
                )}

                {showTranslations && sent.english && <div className="sentence-en">{sent.english}</div>}
              </div>
            );
          })}
        </div>

        <div className="divider" />

        {isPastedStory ? (
          <div className="story-complete stack" data-testid="pasted-story-footer">
            <div className="row" style={{ gap: 8 }}>
              <button
                className="btn btn-secondary"
                style={{ flex: 1 }}
                onClick={() => {
                  stopReading();
                  setActiveStory(null);
                }}
              >
                Back to Library
              </button>
              <button
                className="btn btn-ghost"
                onClick={() => handleDeletePasted(activeStory.id)}
                data-testid="delete-active-pasted"
              >
                <IconTrash size={15} /> Delete
              </button>
            </div>
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)', textAlign: 'center' }}>
              Tap any word above to see its meaning, edit it, and add a cloze card to Review
            </span>
          </div>
        ) : (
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
        )}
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

            {isPastedStory || !selectedWord.token.en ? (
              <div className="stack" style={{ gap: 6 }}>
                {selectedWord.token.en ? (
                  <div style={{ fontSize: 18, fontWeight: 600 }} data-testid="popover-lookup-en">{selectedWord.token.en}</div>
                ) : (
                  <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }} data-testid="popover-unknown-note">
                    Not in offline dictionary — add a quick English meaning below to save it to Review.
                  </div>
                )}
                <input
                  type="text"
                  className="text-input"
                  placeholder="English meaning (editable)..."
                  value={customMeaning}
                  onChange={(e) => setCustomMeaning(e.target.value)}
                  data-testid="popover-meaning-input"
                />
              </div>
            ) : (
              <div style={{ fontSize: 18, fontWeight: 600 }} data-testid="popover-lookup-en">{selectedWord.token.en}</div>
            )}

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
              {selectedWord.sentence.english && (
                <div style={{ color: 'var(--text-faint)', marginTop: 2 }}>{selectedWord.sentence.english}</div>
              )}
            </div>

            <div className="row">
              <button
                className="btn btn-secondary"
                onClick={() => speech.speak(selectedWord.token.text, dialect, settings.audioSpeed)}
              >
                <IconVolume size={16} /> Listen
              </button>
              {(() => {
                const cid = `reader-${pack.meta.id}-${(selectedWord.token.lemma || selectedWord.token.text).toLowerCase()}`;
                const alreadySaved = savedIds.has(cid) || progress.customCards.some((c) => c.id === cid);
                return (
                  <button
                    className={`btn ${alreadySaved ? 'btn-secondary' : 'btn-primary'}`}
                    style={{ flex: 1 }}
                    disabled={alreadySaved}
                    onClick={() => handleSaveWordToDeck(selectedWord.token, selectedWord.sentence, customMeaning)}
                    data-testid="save-word-to-deck"
                  >
                    {alreadySaved ? <><IconCheck size={16} /> Saved to Review</> : <><IconPlus size={16} /> Add to Review</>}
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

import React, { useEffect, useMemo, useState } from 'react';
import { AppSettings, DialectOption, LanguagePack } from '../types';
import {
  DIALECT_TAG,
  INTENSITY_LABEL,
  SLANG,
  SlangEntry,
  SlangSection,
  dialectTagLabel,
  slangForDialect
} from '../engine/slang';
import { toneColorClass } from '../engine/text';
import { speech } from '../engine/speech';
import { IconChevronLeft, IconChevronRight, IconVolume } from './Icons';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  settings: AppSettings;
  onOpenSettings?: () => void;
}

const TONE_MARKS: Record<string, number> = {
  ā: 1, ē: 1, ī: 1, ō: 1, ū: 1, ǖ: 1,
  á: 2, é: 2, í: 2, ó: 2, ú: 2, ǘ: 2,
  ǎ: 3, ě: 3, ǐ: 3, ǒ: 3, ǔ: 3, ǚ: 3,
  à: 4, è: 4, ì: 4, ò: 4, ù: 4, ǜ: 4
};

export function syllableTone(syl: string): number {
  for (const ch of syl.toLowerCase()) {
    if (TONE_MARKS[ch]) return TONE_MARKS[ch];
  }
  return 5;
}

/** Tone-colored Pinyin; respects the Pinyin and Tone Colors settings. */
const Pinyin: React.FC<{ text?: string; settings: AppSettings; className?: string }> = ({ text, settings, className }) => {
  if (!text || !settings.showPinyin) return null;
  const parts = text.split(/(\s+)/);
  return (
    <span className={'slang-py ' + (className || '')} lang="zh-Latn">
      {parts.map((p, i) =>
        /^\s+$/.test(p) ? (
          p
        ) : (
          <span key={i} className={settings.toneColors ? toneColorClass(syllableTone(p)) : ''}>
            {p}
          </span>
        )
      )}
    </span>
  );
};

const SpeakBtn: React.FC<{ text: string; dialect: DialectOption; rate: number; label: string; small?: boolean }> = ({
  text,
  dialect,
  rate,
  label,
  small
}) => (
  <button
    type="button"
    className={'slang-speak' + (small ? ' slang-speak-sm' : '')}
    aria-label={label}
    title={label}
    onClick={(e) => {
      e.stopPropagation();
      speech.speak(text, dialect, rate);
    }}
    data-testid="slang-speak"
  >
    <IconVolume size={small ? 15 : 18} />
  </button>
);

const IntensityPill: React.FC<{ entry: SlangEntry }> = ({ entry }) => (
  <span className={'slang-intensity slang-int-' + entry.intensity} data-testid="slang-intensity">
    {INTENSITY_LABEL[entry.intensity]}
  </span>
);

export const SlangPanel: React.FC<Props> = ({ pack, dialect, settings, onOpenSettings }) => {
  const lang = pack.meta.id;
  const isZh = pack.meta.scriptType === 'hanzi';
  const matureOn = settings.matureContent === true;
  const langDialects = pack.meta.dialects.map((d) => d.id);

  const [section, setSection] = useState<SlangSection>('everyday');
  const [query, setQuery] = useState('');
  const [quiz, setQuiz] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [quizScore, setQuizScore] = useState({ knew: 0, seen: 0 });

  // If mature content is switched off while viewing it, fall back to Everyday Slang.
  useEffect(() => {
    if (!matureOn && section === 'mature') setSection('everyday');
  }, [matureOn, section]);

  useEffect(() => {
    setQuery('');
    setQuiz(false);
    setSection('everyday');
  }, [lang]);

  const data = SLANG[lang];
  const everyday = useMemo(() => slangForDialect(data.everyday, dialect.id), [data, dialect.id]);
  const mature = useMemo(() => slangForDialect(data.mature, dialect.id), [data, dialect.id]);

  const list = section === 'mature' && matureOn ? mature : everyday;
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter((e) =>
      [e.term, e.pinyin || '', e.meaning, e.exampleEn].some((s) => s.toLowerCase().includes(q))
    );
  }, [list, query]);

  useEffect(() => {
    setQuizIdx(0);
    setRevealed(false);
  }, [section, dialect.id, lang, quiz]);

  const regionLabel = DIALECT_TAG[dialect.id] || dialect.shortLabel;
  const showRegionNote = langDialects.length > 1;

  const startQuiz = () => {
    setQuiz(true);
    setQuizScore({ knew: 0, seen: 0 });
    setQuizIdx(0);
    setRevealed(false);
    window.scrollTo({ top: 0 });
  };

  const quizCard = filtered.length ? filtered[quizIdx % filtered.length] : null;

  const nextQuiz = (knew: boolean) => {
    setQuizScore((s) => ({ knew: s.knew + (knew ? 1 : 0), seen: s.seen + 1 }));
    setQuizIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    setRevealed(false);
  };

  return (
    <div className="stack slang-panel" data-testid="slang-panel" data-section={section} data-mature={matureOn ? 'on' : 'off'}>
      <p className="slang-intro">
        {matureOn
          ? 'Browse real informal language. Check the strength and the region before you use a word.'
          : 'Casual, non-vulgar words and phrases people really use. Swear words and insults stay hidden unless mature content is turned on in Settings.'}
        {showRegionNote && (
          <>
            {' '}Showing <strong>{regionLabel}</strong> usage.
          </>
        )}
      </p>

      <div className="seg-control slang-tabs" role="tablist" aria-label="Slang section" data-testid="slang-tabs">
        <button
          type="button"
          role="tab"
          aria-selected={section === 'everyday'}
          className={'seg-btn ' + (section === 'everyday' ? 'active' : '')}
          onClick={() => setSection('everyday')}
          data-testid="slang-tab-everyday"
        >
          Everyday Slang
        </button>
        {matureOn ? (
          <button
            type="button"
            role="tab"
            aria-selected={section === 'mature'}
            className={'seg-btn ' + (section === 'mature' ? 'active' : '')}
            onClick={() => setSection('mature')}
            data-testid="slang-tab-mature"
          >
            Swear Words &amp; Insults
          </button>
        ) : (
          <button
            type="button"
            role="tab"
            aria-selected={false}
            className="seg-btn slang-tab-locked"
            onClick={() => onOpenSettings?.()}
            data-testid="slang-tab-locked"
            title="Turn on Show mature content (18+) in Settings"
          >
            <LockIcon /> 18+
          </button>
        )}
      </div>

      {!matureOn && (
        <div className="slang-locked-note" data-testid="slang-locked-note">
          <LockIcon />
          <span>
            Swear words &amp; insults are hidden. To see them, turn on <strong>Show mature content (18+)</strong> in Settings.
          </span>
          {onOpenSettings && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenSettings} data-testid="slang-open-settings">
              Settings
            </button>
          )}
        </div>
      )}

      {section === 'mature' && matureOn && (
        <div className="slang-warning" data-testid="slang-mature-warning">
          These words are vulgar or offensive. Learn them so you understand movies, music and conversations, but be careful using them.
        </div>
      )}

      <div className="slang-toolbar">
        <input
          type="search"
          className="text-input slang-search"
          placeholder="Search…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search slang"
          data-testid="slang-search"
        />
        {!quiz ? (
          <button type="button" className="btn btn-secondary btn-sm" onClick={startQuiz} disabled={!filtered.length} data-testid="slang-quiz-start">
            Quiz me
          </button>
        ) : (
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setQuiz(false)} data-testid="slang-quiz-exit">
            Back to list
          </button>
        )}
      </div>

      <div className="slang-count" data-testid="slang-count">
        {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
        {quiz && quizScore.seen > 0 && (
          <>
            {' '}· knew {quizScore.knew}/{quizScore.seen}
          </>
        )}
      </div>

      {quiz && quizCard ? (
        <div className="card slang-quiz" data-testid="slang-quiz">
          <div className="slang-card-top">
            <span className="slang-dialect-tag">{dialectTagLabel(quizCard, langDialects)}</span>
            <IntensityPill entry={quizCard} />
          </div>
          <div className="slang-quiz-term-row">
            <div>
              {isZh && <Pinyin text={quizCard.pinyin} settings={settings} className="slang-py-term" />}
              <div className="slang-term slang-quiz-term" data-testid="slang-quiz-term">{quizCard.term}</div>
            </div>
            <SpeakBtn text={quizCard.term} dialect={dialect} rate={settings.audioSpeed} label={'Hear ' + quizCard.term} />
          </div>
          {!revealed ? (
            <button type="button" className="btn btn-primary btn-full" onClick={() => setRevealed(true)} data-testid="slang-quiz-reveal">
              Show meaning
            </button>
          ) : (
            <>
              <div className="slang-meaning" data-testid="slang-quiz-meaning">{quizCard.meaning}</div>
              {!isPlaceholder(quizCard.example) && (
                <div className="slang-example">
                  <div className="slang-example-text">
                    {isZh && <Pinyin text={quizCard.examplePinyin} settings={settings} />}
                    <span>{quizCard.example}</span>
                  </div>
                  <div className="slang-example-en">{quizCard.exampleEn}</div>
                </div>
              )}
              <div className="slang-quiz-actions">
                <button type="button" className="btn btn-secondary" onClick={() => nextQuiz(false)} data-testid="slang-quiz-again">
                  <IconChevronLeft size={16} /> Still learning
                </button>
                <button type="button" className="btn btn-primary" onClick={() => nextQuiz(true)} data-testid="slang-quiz-knew">
                  Knew it <IconChevronRight size={16} />
                </button>
              </div>
            </>
          )}
        </div>
      ) : quiz ? (
        <div className="card-flat">No entries match your search.</div>
      ) : (
        <div className="stack slang-list" data-testid="slang-list">
          {filtered.map((e) => (
            <article key={e.id} className="slang-card" data-testid="slang-card" data-term={e.term}>
              <div className="slang-card-top">
                <span className="slang-dialect-tag" data-testid="slang-dialect-tag">{dialectTagLabel(e, langDialects)}</span>
                <IntensityPill entry={e} />
              </div>
              <div className="slang-term-row">
                <div className="slang-term-block">
                  {isZh && <Pinyin text={e.pinyin} settings={settings} className="slang-py-term" />}
                  <h3 className="slang-term">{e.term}</h3>
                </div>
                <SpeakBtn text={e.term} dialect={dialect} rate={settings.audioSpeed} label={'Hear ' + e.term} />
              </div>
              <div className="slang-meaning">{e.meaning}</div>
              {e.literal && e.literal !== '—' && (
                <div className="slang-literal">
                  <span>Literally:</span> {e.literal}
                </div>
              )}
              {!isPlaceholder(e.example) && (
                <div className="slang-example">
                  <div className="slang-example-row">
                    <div className="slang-example-text">
                      {isZh && <Pinyin text={e.examplePinyin} settings={settings} />}
                      <span>{e.example}</span>
                    </div>
                    <SpeakBtn text={e.example} dialect={dialect} rate={settings.audioSpeed} label="Hear example" small />
                  </div>
                  <div className="slang-example-en">{e.exampleEn}</div>
                </div>
              )}
              <div className="slang-usage">
                <span className="slang-usage-label">When to use:</span> {e.usage}
              </div>
              {e.warning && (
                <div className="slang-flag" data-testid="slang-warning">
                  <span aria-hidden="true">⚠</span> {e.warning}
                </div>
              )}
            </article>
          ))}
          {!filtered.length && <div className="card-flat">No entries match your search.</div>}
        </div>
      )}
    </div>
  );
};

const isPlaceholder = (s: string) => /^\(.*\)$/.test(s.trim());

const LockIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
);

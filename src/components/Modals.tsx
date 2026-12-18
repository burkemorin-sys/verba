import { COLOR_THEMES, DIALECT_THEME } from '../engine/themes';
import React, { useState } from 'react';
import { AppSettings, CEFRLevel, LanguageId, LanguagePack, LanguageProgress } from '../types';
import { LANGUAGE_LIST } from '../packs';
import { resolveDialect } from '../engine/text';
import { IconCheck, IconX } from './Icons';

export const LanguageModal: React.FC<{
  activeId: LanguageId;
  activeDialect: string;
  onSelectLanguage: (id: LanguageId, dialect?: string) => void;
  onClose: () => void;
}> = ({ activeId, activeDialect, onSelectLanguage, onClose }) => {
  return (
    <div className="popover-backdrop" onClick={onClose} data-testid="lang-modal">
      <div className="popover-sheet stack" onClick={(e) => e.stopPropagation()}>
        <div className="row-between">
          <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 21 }}>Languages & Dialects</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><IconX size={17} /></button>
        </div>

        <div className="stack" style={{ gap: 10 }}>
          {LANGUAGE_LIST.map((p) => {
            const isCur = p.meta.id === activeId;
            return (
              <div
                key={p.meta.id}
                className="card-flat stack"
                style={{
                  gap: 10,
                  borderColor: isCur ? p.meta.accentColor : undefined,
                  padding: 13
                }}
              >
                <div className="row-between">
                  <button
                    className="row"
                    style={{ textAlign: 'left', flex: 1 }}
                    onClick={() => {
                      onSelectLanguage(p.meta.id);
                      onClose();
                    }}
                    data-testid={`select-lang-${p.meta.id}`}
                  >
                    <span style={{ fontSize: 24 }}>{p.meta.flag}</span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 15.5 }}>
                        {p.meta.name} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>· {p.meta.nativeName}</span>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {p.curriculum.length} lessons · {p.deck.length} cards · {p.stories.length} {p.stories.length === 1 ? 'story' : 'stories'}
                      </div>
                    </div>
                  </button>
                  {isCur && <span className="pill pill-accent"><IconCheck size={13} /> Active</span>}
                </div>

                {p.meta.dialects.length > 1 && (
                  <div className="row-wrap">
                    {p.meta.dialects.map((d) => {
                      const sel = isCur && activeDialect === d.id;
                      return (
                        <button
                          key={d.id}
                          className={`btn btn-sm ${sel ? 'btn-primary' : 'btn-secondary'}`}
                          onClick={() => {
                            onSelectLanguage(p.meta.id, d.id);
                            onClose();
                          }}
                          data-testid={`select-dialect-${d.id}`}
                        >
                          {d.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const SettingsModal: React.FC<{
  pack: LanguagePack;
  progress: LanguageProgress;
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onChangeDialect: (dialectId: string) => void;
  onOpenPlacement: () => void;
  onClose: () => void;
}> = ({ pack, progress, settings, onUpdateSettings, onChangeDialect, onOpenPlacement, onClose }) => {
  return (
    <div className="popover-backdrop" onClick={onClose} data-testid="settings-modal">
      <div className="popover-sheet stack" onClick={(e) => e.stopPropagation()}>
        <div className="row-between">
          <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: 21 }}>Settings</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><IconX size={17} /></button>
        </div>

        <div className="stack" style={{ gap: 6 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>Appearance</span>
          <div className="seg-control" style={{ width: '100%' }}>
            {(['system', 'dark', 'light'] as const).map((t) => (
              <button
                key={t}
                className={`seg-btn ${settings.theme === t ? 'active' : ''}`}
                style={{ flex: 1, textTransform: 'capitalize' }}
                onClick={() => onUpdateSettings({ theme: t })}
                data-testid={`theme-${t}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="stack" style={{ gap: 8 }}>
          <div className="row-between">
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>Color Theme</span>
            <span style={{ fontSize: 12, color: 'var(--text-muted)' }} data-testid="color-theme-current">
              {(settings.colorTheme || 'auto') === 'auto'
                ? 'Auto · ' + (COLOR_THEMES.find((t) => t.id === DIALECT_THEME[progress.dialect])?.name || '')
                : COLOR_THEMES.find((t) => t.id === settings.colorTheme)?.name}
            </span>
          </div>
          <div className="theme-grid" role="group" aria-label="Color theme">
            <button
              className={'theme-option theme-option-auto' + ((settings.colorTheme || 'auto') === 'auto' ? ' active' : '')}
              onClick={() => onUpdateSettings({ colorTheme: 'auto' })}
              aria-pressed={(settings.colorTheme || 'auto') === 'auto'}
              data-testid="color-theme-auto"
            >
              <span className="theme-swatches" aria-hidden="true">
                {COLOR_THEMES.filter((t) => !t.showcase).slice(0, 4).map((t) => (
                  <span key={t.id} style={{ background: t.light['--accent'] }} />
                ))}
              </span>
              <span className="theme-option-text">
                <span className="theme-option-name">Match Language &amp; Country</span>
                <span className="theme-option-sub">Auto · changes with the country you choose</span>
              </span>
            </button>
            {COLOR_THEMES.map((t) => {
              const active = settings.colorTheme === t.id;
              return (
                <button
                  key={t.id}
                  className={'theme-option' + (active ? ' active' : '')}
                  onClick={() => onUpdateSettings({ colorTheme: t.id })}
                  aria-pressed={active}
                  data-testid={'color-theme-' + t.id}
                >
                  <span className="theme-swatches" aria-hidden="true">
                    <span style={{ background: t.light['--accent'] }} />
                    <span style={{ background: t.light['--accent-2'] }} />
                    <span style={{ background: t.light['--accent-3'] }} />
                  </span>
                  <span className="theme-option-text">
                    <span className="theme-option-name">{t.name}</span>
                    <span className="theme-option-sub">{t.showcase ? 'Showcase' : t.origin}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="stack" style={{ gap: 6 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>Daily Goal (items/day)</span>
          <div className="seg-control" style={{ width: '100%' }}>
            {[10, 15, 25, 40].map((g) => (
              <button
                key={g}
                className={`seg-btn ${settings.dailyGoal === g ? 'active' : ''}`}
                style={{ flex: 1 }}
                onClick={() => onUpdateSettings({ dailyGoal: g })}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {pack.meta.dialects.length > 1 && (
          <div className="stack" style={{ gap: 6 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>{pack.meta.name} Dialect</span>
            <div className="seg-control" style={{ width: '100%' }}>
              {pack.meta.dialects.map((d) => (
                <button
                  key={d.id}
                  className={`seg-btn ${progress.dialect === d.id ? 'active' : ''}`}
                  style={{ flex: 1 }}
                  onClick={() => onChangeDialect(d.id)}
                >
                  {d.label}
                </button>
              ))}
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              {pack.meta.dialects.find((d) => d.id === progress.dialect)?.note}
            </div>
          </div>
        )}

        {pack.meta.scriptType === 'hanzi' && (
          <div className="stack" style={{ gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-muted)' }}>Mandarin Display</span>
            <div className="row">
              <button
                className={`btn btn-sm ${settings.showPinyin ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => onUpdateSettings({ showPinyin: !settings.showPinyin })}
              >
                Pinyin Ruby: {settings.showPinyin ? 'On' : 'Off'}
              </button>
              <button
                className={`btn btn-sm ${settings.toneColors ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => onUpdateSettings({ toneColors: !settings.toneColors })}
              >
                Tone Colors: {settings.toneColors ? 'On' : 'Off'}
              </button>
            </div>
          </div>
        )}

        <div className="divider" style={{ margin: '4px 0' }} />

        <button
          className="btn btn-secondary btn-full"
          onClick={() => {
            onClose();
            onOpenPlacement();
          }}
        >
          {progress.placedLevel ? `Retake Placement Check (Current: ${progress.placedLevel})` : 'Take Placement Check'}
        </button>
      </div>
    </div>
  );
};

export const PlacementModal: React.FC<{
  pack: LanguagePack;
  dialectId: string;
  onFinish: (level: CEFRLevel) => void;
  onClose: () => void;
}> = ({ pack, dialectId, onFinish, onClose }) => {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const [chosen, setChosen] = useState<CEFRLevel | null>(null);
  const q = pack.placement[idx];
  const done = idx >= pack.placement.length;
  const pct = done ? score / Math.max(1, pack.placement.length) : 0;
  const hasC2 = pack.curriculum.some((l) => l.level === 'C2');
  const recommended: CEFRLevel = hasC2
    ? pct >= 0.92 ? 'C2' : pct >= 0.75 ? 'C1' : pct >= 0.58 ? 'B2' : pct >= 0.42 ? 'B1' : pct >= 0.25 ? 'A2' : 'A1'
    : pct >= 0.78 ? 'B1' : pct >= 0.45 ? 'A2' : 'A1';
  const allLevels: CEFRLevel[] = hasC2 ? ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] : ['A1', 'A2', 'B1'];
  const finalLevel = chosen ?? recommended;

  return (
    <div className="popover-backdrop" onClick={onClose} data-testid="placement-modal">
      <div className="popover-sheet stack" onClick={(e) => e.stopPropagation()}>
        <div className="row-between">
          <span className="eyebrow" style={{ margin: 0 }}>{pack.meta.name} Placement Check</span>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><IconX size={17} /></button>
        </div>

        {done ? (
          <div className="stack" style={{ textAlign: 'center', padding: '12px 0' }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Recommended Starting Level</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 42, fontWeight: 700, color: 'var(--accent-text)' }} data-testid="placement-result-level">
              {finalLevel}
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              You answered {score} of {pack.placement.length} correctly. Recommended: <strong>{recommended}</strong> — or pick any starting level below:
            </div>
            <div className="seg-control" style={{ margin: '4px auto' }}>
              {allLevels.map((lvl) => (
                <button
                  key={lvl}
                  className={`seg-btn ${finalLevel === lvl ? 'active' : ''}`}
                  onClick={() => setChosen(lvl)}
                  data-testid={`placement-pick-${lvl}`}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <button
              className="btn btn-primary btn-full"
              onClick={() => {
                onFinish(finalLevel);
                onClose();
              }}
              data-testid="placement-confirm-btn"
            >
              Start at {finalLevel}
            </button>
          </div>
        ) : (
          <>
            <div className="prog-track">
              <div className="prog-fill" style={{ width: `${Math.round(((idx + 1) / pack.placement.length) * 100)}%` }} />
            </div>
            <div className="row-between">
              <span className="pill">{q.level}</span>
              <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{idx + 1} / {pack.placement.length}</span>
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 19, fontWeight: 600 }}>
              {resolveDialect(q.prompt, dialectId)}
            </div>
            <div className="opt-list">
              {q.options.map((o, i) => {
                const cls = picked !== null
                  ? i === q.correctIndex
                    ? 'opt-btn correct'
                    : i === picked
                    ? 'opt-btn wrong'
                    : 'opt-btn'
                  : 'opt-btn';
                return (
                  <button
                    key={i}
                    className={cls}
                    onClick={() => {
                      if (picked !== null) return;
                      setPicked(i);
                      if (i === q.correctIndex) setScore((s) => s + 1);
                    }}
                  >
                    {o}
                  </button>
                );
              })}
            </div>
            {picked !== null && (
              <>
                <div className={`feedback-box ${picked === q.correctIndex ? 'ok' : 'err'}`}>{q.explanation}</div>
                <button
                  className="btn btn-primary btn-full"
                  onClick={() => {
                    setIdx((i) => i + 1);
                    setPicked(null);
                  }}
                >
                  {idx + 1 < pack.placement.length ? 'Next Question' : 'See My Level'}
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

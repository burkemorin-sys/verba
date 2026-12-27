import { applyStudentGender } from '../engine/gender';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AudioSpeed,
  CEFRLevel,
  AppSettings,
  DeckCard,
  DialectOption,
  GrammarDrillModule,
  LanguagePack,
  RoleplayScenario,
  TenseId
} from '../types';
import { checkTypedAnswer, resolveDialect, resolveDialectText } from '../engine/text';
import { hasSpeechRecognition, scoreSpokenPhrase, speech, SpokenScoreResult, startRecognition } from '../engine/speech';
import { getActiveWeakSpots } from '../engine/weakSpots';
import { SpeedPill, SpokenFeedback } from './SpeechControls';
import { WeakSpotsDrill } from './WeakSpotsDrill';
import { CefrCheckpointView } from './CefrCheckpointView';
import { VerbChartsPanel } from './VerbChartsPanel';
import { VERB_RULES } from '../engine/verbRules';
import { IconCheck, IconChevronLeft, IconChevronRight, IconMic, IconPlay, IconPlus, IconStop, IconVolume } from './Icons';
import { LabDrillId, LanguageProgress } from '../types';
import { LAB_DRILL_LABEL, LAB_DRILL_TARGET, LAB_STEP_DRILLS, getTodayPlan, todaysLabDrill, labDrillProgress, labUnitWord } from '../engine/dailyPlan';
import { DrillCompleteCard, RoundCounter } from './DrillComplete';
import { playCorrect, playFanfare, playWrong } from '../engine/sfx';
import { ComboPill } from './ComboPill';
import { GamesHub } from './GamesHub';
import { GameHighScores } from '../types';
import { VocabItem } from '../engine/vocabGames';
import { SlangPanel } from './SlangPanel';
import { GrammarEnglishNote } from './GrammarEnglishNote';

export type LabSubTab = 'conjugation' | 'grammar' | 'shadowing' | 'roleplay' | 'weakspots' | 'checkpoints' | 'games' | 'slang';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  settings: AppSettings;
  initialSubTab?: LabSubTab;
  /** Bumped by App when the Lab bottom tab is tapped directly → show the Hub. */
  hubSignal?: number;
  onRecordTopic: (topic: string, correct: boolean) => void;
  onAddCustomCard: (card: DeckCard) => void;
  onCompleteRoleplay: (id: string) => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  progress: LanguageProgress;
  onLabProgress: (drill: LabDrillId) => void;
  onBackToPlan: () => void;
  onRecordGameAnswer: (item: VocabItem, correct: boolean) => { streak: number; justMastered: boolean };
  onUpdateGameScores: (patch: Partial<GameHighScores>) => void;
  onUpdateInterceptLevel?: (level: CEFRLevel | 'ALL') => void;
  onAttemptWeakSpot: (key: string, correct: boolean) => { clearedNow: boolean; streak: number };
  onSaveCheckpoint: (level: CEFRLevel, passed: boolean, scorePct: number, passedAt?: string) => void;
  onOpenSettings?: () => void;
}

const TOOL_TITLE: Record<LabSubTab, string> = {
  conjugation: 'Verbs',
  grammar: 'Grammar',
  shadowing: 'Speak & Listen',
  roleplay: 'Speak & Listen',
  weakspots: 'Weak Spots',
  checkpoints: 'Level Checkpoints',
  games: 'Word Intercept',
  slang: 'Slang'
};

const HubIcon: React.FC<{ kind: 'verbs' | 'grammar' | 'speak' | 'games' | 'target' | 'flag' | 'spark' | 'chat' }> = ({ kind }) => {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true
  };
  switch (kind) {
    case 'verbs':
      return (
        <svg {...common}>
          <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z" />
          <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" />
          <path d="M7 8h2M7 11h2M15 8h2M15 11h2" />
        </svg>
      );
    case 'grammar':
      return (
        <svg {...common}>
          <path d="M4 7h10M4 12h16M4 17h7" />
          <circle cx="18" cy="7" r="1.6" />
          <circle cx="15" cy="17" r="1.6" />
        </svg>
      );
    case 'speak':
      return (
        <svg {...common}>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6" />
        </svg>
      );
    case 'games':
      return (
        <svg {...common}>
          <path d="M7 8h10a4 4 0 0 1 4 3.6l.4 4.2a2.3 2.3 0 0 1-4.1 1.6L15.8 15H8.2l-1.5 2.4a2.3 2.3 0 0 1-4.1-1.6L3 11.6A4 4 0 0 1 7 8z" />
          <path d="M7.5 10.8v2.4M6.3 12h2.4M16 11.2h.01M17.8 12.8h.01" />
        </svg>
      );
    case 'target':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1" />
        </svg>
      );
    case 'flag':
      return (
        <svg {...common}>
          <path d="M5 21V4" />
          <path d="M5 4.5h11.5l-2 4 2 4H5" />
        </svg>
      );
    case 'chat':
      return (
        <svg {...common}>
          <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-4 3.5V16H6a2 2 0 0 1-2-2z" />
          <path d="M8 9h8M8 12h5" />
        </svg>
      );
    case 'spark':
    default:
      return (
        <svg {...common}>
          <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z" />
          <path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
        </svg>
      );
  }
};

export const LabView: React.FC<Props> = ({
  pack,
  dialect,
  settings,
  initialSubTab,
  hubSignal,
  onRecordTopic,
  onAddCustomCard,
  onCompleteRoleplay,
  onUpdateSettings,
  progress,
  onLabProgress,
  onBackToPlan,
  onRecordGameAnswer,
  onUpdateGameScores,
  onUpdateInterceptLevel,
  onAttemptWeakSpot,
  onSaveCheckpoint,
  onOpenSettings
}) => {
  const hasRulesOnly = !pack.conjugation.supported && Boolean(VERB_RULES[pack.meta.id]);
  const normalizeTab = (t: LabSubTab): LabSubTab =>
    t === 'conjugation' && !pack.conjugation.supported && !hasRulesOnly ? 'grammar' : t;

  const [mode, setMode] = useState<'hub' | 'tool'>(initialSubTab ? 'tool' : 'hub');
  const [subTab, setSubTab] = useState<LabSubTab>(initialSubTab ? normalizeTab(initialSubTab) : 'grammar');
  const [playingGame, setPlayingGame] = useState(false);
  const todayDrill = todaysLabDrill(pack);
  const plan = getTodayPlan(progress);
  const weakCount = getActiveWeakSpots(progress).length;

  useEffect(() => {
    if (initialSubTab) {
      setSubTab(normalizeTab(initialSubTab));
      setMode('tool');
    } else if (!pack.conjugation.supported && !hasRulesOnly && subTab === 'conjugation') {
      setSubTab('grammar');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pack.meta.id, initialSubTab]);

  // Only react to *changes* of hubSignal (a fresh tap on the Lab tab), not its value at mount,
  // so deep links that mount LabView directly into a tool are not overridden.
  const lastHubSignal = useRef(hubSignal);
  useEffect(() => {
    if (hubSignal !== lastHubSignal.current) {
      lastHubSignal.current = hubSignal;
      setMode('hub');
      setPlayingGame(false);
    }
  }, [hubSignal]);

  const openTool = (t: LabSubTab) => {
    setSubTab(normalizeTab(t));
    setMode('tool');
    window.scrollTo({ top: 0 });
  };

  const backToHub = () => {
    setMode('hub');
    setPlayingGame(false);
    window.scrollTo({ top: 0 });
  };

  const drillTarget = LAB_DRILL_TARGET[todayDrill];
  const drillDone = labDrillProgress(plan, todayDrill, todayDrill);
  const pickCta = plan.labDone ? 'Practice Again' : drillDone > 0 ? 'Continue' : 'Start';
  // "Today's Pick" badge on the hub card that holds today's suggested drill (while Step 4 is open).
  const pickBadge = (drills: LabDrillId[]) =>
    !plan.labDone && drills.includes(todayDrill) ? (
      <span className="pill pill-today lab-tool-pick" data-testid="lab-hub-pick-badge">Today's Pick</span>
    ) : null;
  // Live Step 4 progress inside whichever eligible drill is open.
  const stepDrill: LabDrillId | null = (LAB_STEP_DRILLS as string[]).includes(subTab) ? (subTab as LabDrillId) : null;
  const stepDone = stepDrill ? labDrillProgress(plan, todayDrill, stepDrill) : 0;
  const stepTarget = stepDrill ? LAB_DRILL_TARGET[stepDrill] : 0;
  const wasLabDone = useRef(plan.labDone);
  const [showLabComplete, setShowLabComplete] = useState(false);
  useEffect(() => {
    if (!wasLabDone.current && plan.labDone) {
      setShowLabComplete(true);
      const t = window.setTimeout(() => setShowLabComplete(false), 4500);
      wasLabDone.current = true;
      return () => window.clearTimeout(t);
    }
    wasLabDone.current = plan.labDone;
  }, [plan.labDone]);
  const cpLevels: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const cpPassed = cpLevels.filter((l) => progress.cefrCheckpoints?.[l]?.passed).length;
  const isSpeak = subTab === 'shadowing' || subTab === 'roleplay';
  const hideChrome = subTab === 'games' && playingGame;
  const matureOn = settings.matureContent === true;

  if (mode === 'hub') {
    return (
      <div className="lab-hub" data-testid="lab-hub">
        <div className="lab-hub-head">
          <p className="eyebrow">Practice Studio</p>
          <h1 className="page-title">Practice Lab</h1>
          <p className="lab-hub-subtitle">Pick one focus at a time.</p>
        </div>

        <section className="lab-pick" data-testid="lab-hub-today">
          <div className="lab-pick-top">
            <span className="lab-pick-icon" aria-hidden="true"><HubIcon kind="spark" /></span>
            <div className="lab-pick-text">
              <div className="lab-pick-eyebrow">Today's Pick · Step 4</div>
              <div className="lab-pick-title">{LAB_DRILL_LABEL[todayDrill]}</div>
            </div>
            {plan.labDone ? (
              <span className="pill pill-ok" data-testid="lab-done-today">Done ✓</span>
            ) : (
              <span className="lab-pick-count" data-testid="lab-today-count">{drillDone}/{drillTarget}</span>
            )}
          </div>
          <button
            type="button"
            className="btn btn-primary btn-full lab-pick-cta"
            onClick={() => openTool(todayDrill)}
            data-testid="lab-hub-today-start"
          >
            {pickCta}
          </button>
          {weakCount > 0 && (
            <button
              type="button"
              className="lab-weak-pill"
              onClick={() => openTool('weakspots')}
              data-testid="lab-hub-weakspots"
            >
              <HubIcon kind="target" />
              <span>Weak Spots ({weakCount})</span>
              <span className="lab-weak-hint">Clear missed words</span>
              <IconChevronRight size={16} />
            </button>
          )}
        </section>

        <div className="lab-hub-section">Core Practice</div>
        <div className={`lab-hub-grid ${pack.conjugation.supported || hasRulesOnly ? '' : 'lab-hub-grid-3'}`}>
          {pack.conjugation.supported && (
            <button type="button" className="lab-tool-card" onClick={() => openTool('conjugation')} data-testid="lab-hub-verbs">
              <span className="lab-tool-icon" aria-hidden="true"><HubIcon kind="verbs" /></span>
              <span className="lab-tool-title">Verbs</span>
              <span className="lab-tool-sub">Drills + Rules &amp; Charts</span>
              {pickBadge(['conjugation'])}
            </button>
          )}
          {hasRulesOnly && (
            <button type="button" className="lab-tool-card" onClick={() => openTool('conjugation')} data-testid="lab-hub-verbs">
              <span className="lab-tool-icon" aria-hidden="true"><HubIcon kind="verbs" /></span>
              <span className="lab-tool-title">Rules &amp; Charts</span>
              <span className="lab-tool-sub">Particles, aspect &amp; measure words</span>
            </button>
          )}
          <button type="button" className="lab-tool-card" onClick={() => openTool('grammar')} data-testid="lab-hub-grammar">
            <span className="lab-tool-icon" aria-hidden="true"><HubIcon kind="grammar" /></span>
            <span className="lab-tool-title">Grammar</span>
            <span className="lab-tool-sub">Targeted topic drills</span>
            {pickBadge(['grammar'])}
          </button>
          <button type="button" className="lab-tool-card" onClick={() => openTool('shadowing')} data-testid="lab-hub-speak">
            <span className="lab-tool-icon" aria-hidden="true"><HubIcon kind="speak" /></span>
            <span className="lab-tool-title">Speak &amp; Listen</span>
            <span className="lab-tool-sub">Shadowing &amp; Roleplay</span>
            {pickBadge(['shadowing', 'roleplay'])}
          </button>
          <button type="button" className="lab-tool-card" onClick={() => openTool('games')} data-testid="lab-hub-games">
            <span className="lab-tool-icon" aria-hidden="true"><HubIcon kind="games" /></span>
            <span className="lab-tool-title">Word Intercept</span>
            <span className="lab-tool-sub">Bonus vocab arcade</span>
          </button>
        </div>

        <button type="button" className="lab-checkpoint-card" onClick={() => openTool('checkpoints')} data-testid="lab-hub-checkpoints">
          <span className="lab-tool-icon lab-tool-icon-alt" aria-hidden="true"><HubIcon kind="flag" /></span>
          <span className="lab-checkpoint-text">
            <span className="lab-tool-title">Level Checkpoints</span>
            <span className="lab-tool-sub">A1–C2 · Test your mastery</span>
          </span>
          <span className="pill lab-checkpoint-count" data-testid="lab-hub-checkpoints-count">{cpPassed}/6 passed</span>
          <IconChevronRight size={17} />
        </button>

        <div className="lab-hub-section">Reference</div>
        <button type="button" className="lab-checkpoint-card lab-slang-card" onClick={() => openTool('slang')} data-testid="lab-hub-slang">
          <span className="lab-tool-icon lab-tool-icon-alt" aria-hidden="true"><HubIcon kind="chat" /></span>
          <span className="lab-checkpoint-text">
            <span className="lab-tool-title">{matureOn ? 'Slang & Swearing' : 'Everyday Slang'}</span>
            <span className="lab-tool-sub">{matureOn ? 'Everyday slang, swear words & insults' : 'Casual words & phrases people really use'}</span>
          </span>
          <IconChevronRight size={17} />
        </button>
      </div>
    );
  }

  return (
    <div className="stack lab-tool-view" data-testid={`lab-tool-${subTab}`}>
      {!hideChrome && (
        <div className="lab-tool-head">
          <div className="lab-tool-bar">
            <button type="button" className="lab-back-btn" onClick={backToHub} data-testid="lab-back-btn">
              <IconChevronLeft size={18} /> Lab
            </button>
            <h1 className="lab-tool-bar-title">{subTab === 'conjugation' && hasRulesOnly ? 'Rules & Charts' : subTab === 'slang' ? (matureOn ? 'Slang & Swearing' : 'Everyday Slang') : TOOL_TITLE[subTab]}</h1>
          </div>
          {isSpeak && (
            <div className="seg-control lab-speak-toggle" role="tablist" aria-label="Speak & Listen mode" data-testid="speak-mode-toggle">
              <button
                type="button"
                role="tab"
                aria-selected={subTab === 'shadowing'}
                className={`seg-btn ${subTab === 'shadowing' ? 'active' : ''}`}
                onClick={() => setSubTab('shadowing')}
                data-testid="speak-mode-shadowing"
              >
                Shadowing
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={subTab === 'roleplay'}
                className={`seg-btn ${subTab === 'roleplay' ? 'active' : ''}`}
                onClick={() => setSubTab('roleplay')}
                data-testid="speak-mode-roleplay"
              >
                Roleplay
              </button>
            </div>
          )}
          {stepDrill && (!plan.labDone || showLabComplete) && (
            <div
              className={`lab-today-strip lab-step-pill ${plan.labDone ? 'is-complete' : ''}`}
              data-testid="lab-today-strip"
              role="status"
            >
              {plan.labDone ? (
                <span className="lab-step-pill-text" data-testid="lab-step-complete">Today's Lab complete ✓</span>
              ) : (
                <>
                  {stepDrill === todayDrill && <span className="pill pill-today">Today's Pick</span>}
                  <span className="lab-step-pill-text" data-testid="lab-step-progress">
                    Today's Lab · {stepDone} / {stepTarget} {labUnitWord(stepDrill, stepTarget)}
                  </span>
                  <span className="lab-step-meter" aria-hidden="true">
                    <span style={{ width: Math.round((stepDone / stepTarget) * 100) + '%' }} />
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {subTab === 'slang' && (
        <SlangPanel pack={pack} dialect={dialect} settings={settings} onOpenSettings={onOpenSettings} />
      )}

      {subTab === 'games' && (
        <GamesHub
          pack={pack}
          dialect={dialect}
          settings={settings}
          progress={progress}
          onRecordGameAnswer={onRecordGameAnswer}
          onUpdateGameScores={onUpdateGameScores}
          onUpdateInterceptLevel={onUpdateInterceptLevel}
          onPlayingChange={setPlayingGame}
          onExit={backToHub}
        />
      )}

      {subTab === 'conjugation' && pack.conjugation.supported && (
        <ConjugationPanel pack={pack} dialect={dialect} audioSpeed={settings.audioSpeed} onRecordTopic={onRecordTopic} plan={plan} isToday={todayDrill === 'conjugation'} onLabProgress={onLabProgress} onBackToPlan={onBackToPlan} />
      )}
      {subTab === 'conjugation' && hasRulesOnly && (
        <VerbChartsPanel pack={pack} dialect={dialect} audioSpeed={settings.audioSpeed} />
      )}
      {subTab === 'grammar' && (
        <GrammarDrillsPanel pack={pack} dialect={dialect} onRecordTopic={onRecordTopic} plan={plan} isToday={todayDrill === 'grammar'} onLabProgress={onLabProgress} onBackToPlan={onBackToPlan} />
      )}
      {subTab === 'shadowing' && (
        <ShadowingPanel pack={pack} dialect={dialect} settings={settings} onUpdateSettings={onUpdateSettings} plan={plan} isToday={todayDrill === 'shadowing'} onLabProgress={onLabProgress} onBackToPlan={onBackToPlan} />
      )}
      {subTab === 'roleplay' && (
        <RoleplayPanel
          pack={pack}
          dialect={dialect}
          audioSpeed={settings.audioSpeed}
          onChangeAudioSpeed={(spd) => onUpdateSettings({ audioSpeed: spd })}
          onAddCustomCard={onAddCustomCard}
          onCompleteRoleplay={onCompleteRoleplay}
          plan={plan}
          isToday={todayDrill === 'roleplay'}
          onLabProgress={onLabProgress}
          onBackToPlan={onBackToPlan}
        />
      )}
      {subTab === 'weakspots' && (
        <WeakSpotsDrill
          pack={pack}
          dialect={dialect}
          progress={progress}
          audioSpeed={settings.audioSpeed}
          onChangeAudioSpeed={(spd) => onUpdateSettings({ audioSpeed: spd })}
          onAttemptWeakSpot={onAttemptWeakSpot}
          onBackToPlan={onBackToPlan}
        />
      )}
      {subTab === 'checkpoints' && (
        <CefrCheckpointView
          pack={pack}
          dialect={dialect}
          progress={progress}
          audioSpeed={settings.audioSpeed}
          onChangeAudioSpeed={(spd) => onUpdateSettings({ audioSpeed: spd })}
          onSaveCheckpoint={onSaveCheckpoint}
        />
      )}
    </div>
  );
};

/* ---------- 1. Conjugation Trainer ---------- */
const ConjugationPanel: React.FC<{
  pack: LanguagePack;
  dialect: DialectOption;
  audioSpeed: AudioSpeed;
  onRecordTopic: (topic: string, correct: boolean) => void;
  plan: ReturnType<typeof getTodayPlan>;
  isToday: boolean;
  onLabProgress: (drill: LabDrillId) => void;
  onBackToPlan: () => void;
}> = ({ pack, dialect, audioSpeed, onRecordTopic, plan, isToday, onLabProgress, onBackToPlan }) => {
  const [roundDone, setRoundDone] = useState(0);
  const [roundCorrect, setRoundCorrect] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const ROUND = 5;
  const [panelMode, setPanelMode] = useState<'drill' | 'charts'>('drill');
  const cfg = pack.conjugation;
  const tenses = Object.keys(cfg.tenseLabels) as TenseId[];
  const [selectedTense, setSelectedTense] = useState<TenseId>(tenses[0] || 'present');
  const [inputMode, setInputMode] = useState<'type' | 'choice' | 'table'>('type');
  const [selectedVerbIdx, setSelectedVerbIdx] = useState(0);
  const [personIdx, setPersonIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [result, setResult] = useState<null | { status: 'exact' | 'accent-close' | 'wrong'; answer: string }>(null);
  const [streak, setStreak] = useState(0);

  const pronouns = cfg.pronounsByDialect[dialect.id] || Object.values(cfg.pronounsByDialect)[0];
  const skipSet = new Set(cfg.skipPersonIndicesByDialect?.[dialect.id] || []);
  const validPersons = [0, 1, 2, 3, 4, 5].filter((i) => !skipSet.has(i));

  const verb = cfg.verbs[selectedVerbIdx % cfg.verbs.length];
  const forms = verb?.tenses[selectedTense]?.forms || verb?.tenses[tenses[0]]?.forms;
  const activePerson = validPersons.includes(personIdx) ? personIdx : validPersons[0];
  const expected = forms ? forms[activePerson] : '';

  const choices = useMemo(() => {
    if (!forms) return [];
    const set = new Set<string>([expected]);
    const pool = forms.filter((f) => f !== expected);
    for (const f of pool) {
      if (set.size < 4) set.add(f);
    }
    return Array.from(set).sort();
  }, [verb?.id, selectedTense, activePerson]);

  const nextPrompt = () => {
    const nextV = Math.floor(Math.random() * cfg.verbs.length);
    const nextP = validPersons[Math.floor(Math.random() * validPersons.length)];
    setSelectedVerbIdx(nextV);
    setPersonIdx(nextP);
    setTyped('');
    setResult(null);
  };

  const evaluate = (val: string) => {
    if (result) return;
    const status = checkTypedAnswer(val, expected);
    const ok = status !== 'wrong';
    setResult({ status, answer: expected });
    setStreak((s) => (ok ? s + 1 : 0));
    if (ok) playCorrect(); else playWrong();
    setRoundDone((n) => n + 1);
    if (ok) setRoundCorrect((n) => n + 1);
    onLabProgress('conjugation');
    onRecordTopic(`Conjugation: ${cfg.tenseLabels[selectedTense] || selectedTense}`, ok);
  };

  const modeToggle = (
    <div className="seg-control vc-mode-toggle" role="tablist" aria-label="Verbs mode" data-testid="verb-mode-toggle">
      <button
        role="tab"
        aria-selected={panelMode === 'drill'}
        className={'seg-btn ' + (panelMode === 'drill' ? 'active' : '')}
        onClick={() => setPanelMode('drill')}
        data-testid="verb-mode-drill"
      >
        Drill
      </button>
      <button
        role="tab"
        aria-selected={panelMode === 'charts'}
        className={'seg-btn ' + (panelMode === 'charts' ? 'active' : '')}
        onClick={() => setPanelMode('charts')}
        data-testid="verb-mode-charts"
      >
        Rules &amp; Charts
      </button>
    </div>
  );

  if (panelMode === 'charts') {
    return (
      <div className="stack">
        {modeToggle}
        <VerbChartsPanel pack={pack} dialect={dialect} audioSpeed={audioSpeed} />
      </div>
    );
  }

  return (
    <div className="stack">
      {modeToggle}
      <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
        <div className="seg-control">
          {tenses.map((t) => (
            <button
              key={t}
              className={`seg-btn ${selectedTense === t ? 'active' : ''}`}
              onClick={() => {
                setSelectedTense(t);
                setResult(null);
                setTyped('');
              }}
            >
              {cfg.tenseLabels[t]}
            </button>
          ))}
        </div>
        <div className="seg-control">
          <button className={`seg-btn ${inputMode === 'type' ? 'active' : ''}`} onClick={() => setInputMode('type')}>Type</button>
          <button className={`seg-btn ${inputMode === 'choice' ? 'active' : ''}`} onClick={() => setInputMode('choice')}>Choices</button>
          <button className={`seg-btn ${inputMode === 'table' ? 'active' : ''}`} onClick={() => setInputMode('table')}>Table</button>
        </div>
      </div>

      {showComplete ? (
        <DrillCompleteCard
          summary={'You answered ' + ROUND + ' conjugation prompts (' + roundCorrect + ' correct).' + (plan.labDone ? " Today's Lab step is done." : '')}
          onBackToPlan={onBackToPlan}
          onKeepGoing={() => {
            setShowComplete(false);
            setRoundDone(0);
            setRoundCorrect(0);
          }}
        />
      ) : inputMode === 'table' ? (
        <div className="card stack">
          <div className="row-between">
            <select
              className="text-input"
              style={{ width: 'auto', minHeight: 40, padding: '6px 12px' }}
              value={selectedVerbIdx}
              onChange={(e) => setSelectedVerbIdx(Number(e.target.value))}
            >
              {cfg.verbs.map((v, i) => (
                <option key={v.id} value={i}>
                  {v.infinitive} — {v.english}
                </option>
              ))}
            </select>
            <span className="pill pill-accent">{dialect.shortLabel}</span>
          </div>
          {forms && (
            <table className="conj-table">
              <tbody>
                {validPersons.map((idx) => (
                  <tr key={idx}>
                    <td>{pronouns[idx]}</td>
                    <td>
                      <div className="row-between">
                        <span>{forms[idx]}</span>
                        <button
                          className="icon-btn"
                          style={{ width: 32, height: 32 }}
                          onClick={() => speech.speak(`${pronouns[idx].split('/')[0].trim()} ${forms[idx]}`, dialect, audioSpeed)}
                          aria-label="Pronounce form"
                        >
                          <IconVolume size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ) : (
        <div className="card stack" data-testid="conjugation-drill">
          <div className="row-between">
            <span className="pill pill-accent">{cfg.tenseLabels[selectedTense]} · {dialect.shortLabel}</span>
            <span className="row" style={{ gap: 6 }}>
              <ComboPill />
              <span className="pill">Streak: {streak}</span>
            </span>
          </div>
          <RoundCounter label="This round" done={roundDone} total={ROUND} testId="conj-round" />

          <div style={{ padding: '10px 0 4px' }}>
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Conjugate ({verb.english})</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, marginTop: 2 }}>
              {verb.infinitive}
            </div>
            <div style={{ fontSize: 17, color: 'var(--accent-text)', fontWeight: 600, marginTop: 4 }}>
              {pronouns[activePerson]} → ___
            </div>
          </div>

          {inputMode === 'type' ? (
            <>
              <input
                className="text-input"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (!result ? evaluate(typed) : nextPrompt())}
                placeholder="Type conjugated form..."
                disabled={!!result}
                autoCapitalize="none"
                autoComplete="off"
                data-testid="conj-input"
              />
              {!result && pack.meta.specialChars.length > 0 && (
                <div className="char-bar">
                  {pack.meta.specialChars.map((ch) => (
                    <button key={ch} type="button" className="char-key" onClick={() => setTyped((v) => v + ch)}>
                      {ch}
                    </button>
                  ))}
                </div>
              )}
              {!result && (
                <button className="btn btn-primary" onClick={() => evaluate(typed)} disabled={!typed.trim()} data-testid="conj-check">
                  Check
                </button>
              )}
            </>
          ) : (
            <div className="opt-list">
              {choices.map((ch) => {
                const cls = result
                  ? ch === expected
                    ? 'opt-btn correct'
                    : 'opt-btn'
                  : 'opt-btn';
                return (
                  <button key={ch} className={cls} onClick={() => evaluate(ch)}>
                    {ch}
                  </button>
                );
              })}
            </div>
          )}

          {result && (
            <>
              <div className={`feedback-box ${result.status === 'exact' ? 'ok' : result.status === 'accent-close' ? 'warn' : 'err'}`}>
                <strong>
                  {result.status === 'exact'
                    ? 'Exact!'
                    : result.status === 'accent-close'
                    ? `Watch the accent: ${result.answer}`
                    : `Correct form: ${result.answer}`}
                </strong>
              </div>
              <div className="row">
                <button
                  className="btn btn-secondary"
                  onClick={() => speech.speak(result.answer, dialect, audioSpeed)}
                >
                  <IconVolume size={16} /> Listen
                </button>
                <button
                  className="btn btn-primary"
                  style={{ flex: 1 }}
                  onClick={() => {
                    nextPrompt();
                    if (roundDone >= ROUND) setShowComplete(true);
                  }}
                  data-testid="conj-next"
                >
                  {roundDone >= ROUND ? 'Finish Round' : 'Next Verb'}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

const CEFR_SORT: CEFRLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
/** Stable sort of grammar drill modules by CEFR level (A1 → C2). */
function sortGrammarByLevel(mods: GrammarDrillModule[]): GrammarDrillModule[] {
  return mods
    .map((m, i) => ({ m, i }))
    .sort((a, b) => CEFR_SORT.indexOf(a.m.level) - CEFR_SORT.indexOf(b.m.level) || a.i - b.i)
    .map((x) => x.m);
}
/** Dialect-aware module titles (LatAm Spanish has no vosotros). */
function grammarTitleFor(mod: GrammarDrillModule, dialectId: string): string {
  if (mod.id === 'es-gd-imperatives') {
    return dialectId === 'es-ES'
      ? 'Imperatives (Commands — tú / usted / vosotros)'
      : 'Imperatives (Commands — tú / usted / ustedes)';
  }
  return mod.title;
}

/* ---------- 2. Tricky Grammar Drills ---------- */
const GrammarDrillsPanel: React.FC<{
  pack: LanguagePack;
  dialect: DialectOption;
  onRecordTopic: (topic: string, correct: boolean) => void;
  plan: ReturnType<typeof getTodayPlan>;
  isToday: boolean;
  onLabProgress: (drill: LabDrillId) => void;
  onBackToPlan: () => void;
}> = ({ pack, dialect, onRecordTopic, plan, isToday, onLabProgress, onBackToPlan }) => {
  const [activeMod, setActiveMod] = useState<GrammarDrillModule | null>(null);
  const [roundAnswered, setRoundAnswered] = useState(0);
  const [roundCorrect, setRoundCorrect] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const ROUND = 5;
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showSheet, setShowSheet] = useState(true);

  if (!activeMod) {
    return (
      <div className="stack">
        {sortGrammarByLevel(pack.grammarDrills).map((mod) => (
          <button
            key={mod.id}
            className="card-flat row-between"
            style={{ textAlign: 'left', width: '100%' }}
            onClick={() => {
              setActiveMod(mod);
              setQIdx(0);
              setPicked(null);
              setScore(0);
            }}
            data-testid={`drill-${mod.id}`}
          >
            <div>
              <div className="row" style={{ gap: 6, marginBottom: 4 }}>
                <span className="pill pill-accent">{mod.level}</span>
                <span className="pill">{mod.questions.length} drills</span>
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 700 }}>{grammarTitleFor(mod, dialect.id)}</div>
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{mod.subtitle}</div>
            </div>
          </button>
        ))}
      </div>
    );
  }

  const finished = qIdx >= activeMod.questions.length;
  const q = activeMod.questions[qIdx];

  return (
    <div className="stack">
      <div className="row-between">
        <button className="btn btn-ghost btn-sm" onClick={() => setActiveMod(null)}>
          <IconChevronLeft size={16} /> All Drills
        </button>
        <ComboPill />
        <button className="btn btn-secondary btn-sm" onClick={() => setShowSheet((v) => !v)}>
          {showSheet ? 'Hide Cheat Sheet' : 'Cheat Sheet'}
        </button>
      </div>

      {showSheet && (
        <div className="card-flat stack" style={{ gap: 6 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--accent-text)' }}>{activeMod.cheatSheet.title}</div>
          {activeMod.cheatSheet.points.map((pt, i) => (
            <div key={i} style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>• {pt}</div>
          ))}
        </div>
      )}

      {showComplete || (finished && roundAnswered > 0 && showComplete) ? (
        <DrillCompleteCard
          summary={'You answered ' + roundAnswered + ' grammar questions (' + roundCorrect + ' correct).' + (plan.labDone ? " Today's Lab step is done." : '')}
          onBackToPlan={onBackToPlan}
          onKeepGoing={() => {
            setShowComplete(false);
            setRoundAnswered(0);
            setRoundCorrect(0);
            if (finished) {
              setQIdx(0);
              setPicked(null);
              setScore(0);
            }
          }}
        />
      ) : finished ? (
        <div className="card stack" style={{ textAlign: 'center', padding: 26 }}>
          <h2 className="page-title" style={{ margin: 0 }}>Drill Complete</h2>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            Score: <strong>{score} / {activeMod.questions.length}</strong> ({Math.round((score / activeMod.questions.length) * 100)}%)
          </p>
          <div className="row" style={{ justifyContent: 'center' }}>
            <button
              className="btn btn-primary"
              onClick={() => {
                setQIdx(0);
                setPicked(null);
                setScore(0);
              }}
            >
              Practice Again
            </button>
            <button className="btn btn-secondary" onClick={() => setActiveMod(null)}>All Modules</button>
          </div>
        </div>
      ) : (
        <div className="card stack">
          <div className="row-between">
            <span className="eyebrow" style={{ margin: 0 }}>
              {grammarTitleFor(activeMod, dialect.id)} · {qIdx + 1}/{activeMod.questions.length}
            </span>
            <span className="pill">Score: {score}</span>
          </div>
          <RoundCounter label="Today's round" done={roundAnswered} total={ROUND} testId="grammar-round" />
          <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>{resolveDialect(q.prompt, dialect.id)}</div>
          {q.sentence && (
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 600 }}>
              {resolveDialect(q.sentence, dialect.id)}
            </div>
          )}
          <div className="opt-list">
            {q.options.map((opt, idx) => {
              const cls = picked !== null
                ? idx === q.correctIndex
                  ? 'opt-btn correct'
                  : idx === picked
                  ? 'opt-btn wrong'
                  : 'opt-btn'
                : 'opt-btn';
              return (
                <button
                  key={idx}
                  className={cls}
                  onClick={() => {
                    if (picked !== null) return;
                    setPicked(idx);
                    const ok = idx === q.correctIndex;
                    if (ok) setScore((s) => s + 1);
                    if (ok) playCorrect(); else playWrong();
                    onRecordTopic(activeMod.title, ok);
                    setRoundAnswered((n) => n + 1);
                    if (ok) setRoundCorrect((n) => n + 1);
                    onLabProgress('grammar');
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <>
              <div className={`feedback-box ${picked === q.correctIndex ? 'ok' : 'err'}`}>
                <strong>{picked === q.correctIndex ? 'Correct! ' : 'Not quite. '}</strong>
                {resolveDialect(q.explanation, dialect.id)}
                <GrammarEnglishNote q={q} dialectId={dialect.id} langId={pack.meta.id} />
              </div>
              <button
                className="btn btn-primary btn-full"
                data-testid="grammar-next"
                onClick={() => {
                  setQIdx((i) => i + 1);
                  setPicked(null);
                  if (roundAnswered >= ROUND) setShowComplete(true);
                }}
              >
                {roundAnswered >= ROUND ? 'Finish Round' : qIdx + 1 < activeMod.questions.length ? 'Next Question' : 'See Results'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

/* ---------- 3. Listening & Shadowing Studio ---------- */
const ShadowingPanel: React.FC<{
  pack: LanguagePack;
  dialect: DialectOption;
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  plan: ReturnType<typeof getTodayPlan>;
  isToday: boolean;
  onLabProgress: (drill: LabDrillId) => void;
  onBackToPlan: () => void;
}> = ({ pack, dialect, settings, onUpdateSettings, plan, isToday, onLabProgress, onBackToPlan }) => {
  const [shadowDone, setShadowDone] = useState(0);
  const [showComplete, setShowComplete] = useState(false);
  const [idx, setIdx] = useState(0);
  const [recording, setRecording] = useState(false);
  const [listeningMic, setListeningMic] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [spokenResult, setSpokenResult] = useState<SpokenScoreResult | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const stopRecogRef = useRef<(() => void) | null>(null);

  const item = pack.shadowing[idx % pack.shadowing.length];
  const text = item
    ? applyStudentGender(resolveDialectText(item.text, dialect.id, item.dialectVariants, 'target'), speech.getStudentGender(), pack.meta.id)
    : '';

  useEffect(() => {
    return () => {
      stopRecogRef.current?.();
    };
  }, []);

  const startSpeakScore = () => {
    setNotice(null);
    setInterimText('');
    setSpokenResult(null);
    if (!hasSpeechRecognition()) {
      setNotice('Voice scoring uses browser Speech Recognition, which isn’t available in this browser. Use Record & Compare or open Verba in Safari/Chrome on mobile.');
      return;
    }
    setListeningMic(true);
    stopRecogRef.current = startRecognition(
      dialect.bcp47,
      (t) => {
        setListeningMic(false);
        setInterimText('');
        const res = scoreSpokenPhrase(t, text);
        setSpokenResult(res);
        if (res.passed) playCorrect();
      },
      (msg) => {
        setListeningMic(false);
        setNotice(msg);
      },
      {
        onInterim: (t) => setInterimText(t),
        onEnd: () => setListeningMic(false)
      }
    );
  };

  const stopSpeakScore = () => {
    stopRecogRef.current?.();
    setListeningMic(false);
  };

  const startRec = async () => {
    setNotice(null);
    setSpokenResult(null);
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setNotice('Microphone recording is not available in this browser context.');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mr.start();
      recorderRef.current = mr;
      setRecording(true);

      if (hasSpeechRecognition()) {
        stopRecogRef.current = startRecognition(
          dialect.bcp47,
          (t) => setSpokenResult(scoreSpokenPhrase(t, text)),
          () => {}
        );
      }
    } catch {
      setNotice('Microphone permission was denied or no microphone was detected.');
    }
  };

  const stopRec = () => {
    recorderRef.current?.stop();
    stopRecogRef.current?.();
    setRecording(false);
  };

  // One mic button: record + score together when possible; fall back to live scoring,
  // then to plain recording, depending on what the browser supports.
  const startMic = async () => {
    setNotice(null);
    setSpokenResult(null);
    setAudioUrl(null);
    if (!!navigator.mediaDevices?.getUserMedia && typeof (window as unknown as { MediaRecorder?: unknown }).MediaRecorder !== 'undefined') {
      await startRec();
      return;
    }
    if (hasSpeechRecognition()) {
      startSpeakScore();
      return;
    }
    setNotice('Microphone access isn’t available in this browser. You can still listen and repeat aloud.');
  };

  return (
    <div className="stack">
      {showComplete ? (
        <DrillCompleteCard
          summary={'You practiced ' + shadowDone + ' shadowing sentences.' + (plan.labDone ? " Today's Lab step is done." : '')}
          onBackToPlan={onBackToPlan}
          onKeepGoing={() => {
            setShowComplete(false);
            setShadowDone(0);
          }}
        />
      ) : item && (
        <div className="card stack">
          <RoundCounter label="Shadowing round" done={shadowDone} total={3} testId="shadow-round" />
          <div className="row-between">
            <span className="pill pill-accent">{item.level} · {idx + 1}/{pack.shadowing.length}</span>
            <SpeedPill speed={settings.audioSpeed} onChange={(spd) => onUpdateSettings({ audioSpeed: spd })} testIdPrefix="shadow-speed" />
          </div>

          <div style={{ fontFamily: pack.meta.scriptType === 'hanzi' ? 'var(--font-cjk)' : 'var(--font-serif)', fontSize: 22, lineHeight: 1.5 }}>
            {text}
          </div>
          {item.pinyin && <div style={{ color: 'var(--accent-text)', fontSize: 14, fontWeight: 600 }}>{item.pinyin}</div>}
          <div style={{ fontSize: 14.5, color: 'var(--text-muted)' }}>{item.english}</div>
          <div className="notice-bar">
            <strong style={{ color: 'var(--text)' }}>Focus: </strong>{item.focus}
          </div>

          <div className="row-wrap">
            <button
              className="btn btn-secondary"
              onClick={() => {
                const res = speech.speak(text, dialect, settings.audioSpeed);
                if (res.notice) setNotice(res.notice);
              }}
            >
              <IconVolume size={17} /> Listen Native
            </button>
            {listeningMic || recording ? (
              <button
                className="btn btn-primary"
                style={{ borderColor: 'var(--err)', background: 'var(--err)', color: '#fff' }}
                onClick={() => {
                  if (recording) stopRec();
                  if (listeningMic) stopSpeakScore();
                }}
                data-testid="shadow-speak-btn"
              >
                <IconStop size={16} /> Stop
              </button>
            ) : (
              <button className="btn btn-primary" onClick={startMic} data-testid="shadow-speak-btn">
                <IconMic size={17} /> Speak &amp; Score
              </button>
            )}
            <button
              className="btn btn-ghost"
              onClick={() => {
                stopRecogRef.current?.();
                setListeningMic(false);
                setIdx((i) => (i + 1) % pack.shadowing.length);
                setAudioUrl(null);
                setSpokenResult(null);
                setInterimText('');
                setNotice(null);
                const n = shadowDone + 1;
                setShadowDone(n);
                onLabProgress('shadowing');
                if (n >= 3) setShowComplete(true);
              }}
              data-testid="shadow-next"
            >
              {shadowDone + 1 >= 3 ? 'Finish Round →' : 'Next Sentence →'}
            </button>
          </div>

          {listeningMic && (
            <div className="notice-bar">
              Listening ({dialect.bcp47})… {interimText ? <em>“{interimText}”</em> : 'Speak the phrase aloud'}
            </div>
          )}

          {spokenResult && <SpokenFeedback result={spokenResult} />}

          {audioUrl && (
            <div className="stack" style={{ gap: 6 }}>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Your recording — compare rhythm & vowels:</div>
              <audio controls src={audioUrl} style={{ width: '100%' }} />
            </div>
          )}

          {notice && <div className="notice-bar" data-testid="shadow-notice">{notice}</div>}
        </div>
      )}

      {/* Phonetics Guide */}
      <div className="section-heading">
        <span>{pack.meta.name} Phonetics Guide</span>
      </div>
      {pack.meta.phonetics.map((ph, i) => (
        <div key={i} className="card-flat stack" style={{ gap: 8 }}>
          <div className="row-between">
            <strong style={{ fontSize: 15 }}>{ph.name}</strong>
            <span className="pill pill-accent">{ph.symbol}</span>
          </div>
          <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-muted)' }}>{ph.guide}</p>
          <div className="row-wrap">
            {ph.examples.map((ex, j) => (
              <button
                key={j}
                className="pill"
                onClick={() => speech.speak(ex.word.split('/')[0].trim(), dialect, settings.audioSpeed)}
              >
                <IconVolume size={12} /> <strong>{ex.word}</strong> {ex.pinyin ? `(${ex.pinyin})` : ''} · {ex.meaning}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

/* ---------- 4. Multi-Turn Roleplay ---------- */
const RoleplayPanel: React.FC<{
  pack: LanguagePack;
  dialect: DialectOption;
  audioSpeed: AudioSpeed;
  onChangeAudioSpeed: (spd: AudioSpeed) => void;
  onAddCustomCard: (card: DeckCard) => void;
  onCompleteRoleplay: (id: string) => void;
  plan: ReturnType<typeof getTodayPlan>;
  isToday: boolean;
  onLabProgress: (drill: LabDrillId) => void;
  onBackToPlan: () => void;
}> = ({ pack, dialect, audioSpeed, onChangeAudioSpeed, onAddCustomCard, onCompleteRoleplay, plan, isToday, onLabProgress, onBackToPlan }) => {
  const [exchangeDone, setExchangeDone] = useState(false);
  const [scenario, setScenario] = useState<RoleplayScenario | null>(null);
  const [turnIdx, setTurnIdx] = useState(0);
  const [draft, setDraft] = useState('');
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [savedModel, setSavedModel] = useState(false);
  const [listeningMic, setListeningMic] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [spokenResult, setSpokenResult] = useState<SpokenScoreResult | null>(null);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const stopRecogRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      stopRecogRef.current?.();
    };
  }, []);

  if (!scenario) {
    return (
      <div className="stack">
        {pack.roleplays.map((rp) => (
          <button
            key={rp.id}
            className="card-flat row-between"
            style={{ textAlign: 'left', width: '100%' }}
            onClick={() => {
              setScenario(rp);
              setTurnIdx(0);
              setDraft('');
              setSubmitted(null);
              setSavedModel(false);
              setSpokenResult(null);
              setMicNotice(null);
            }}
            data-testid={`roleplay-${rp.id}`}
          >
            <div>
              <div className="row" style={{ gap: 6, marginBottom: 4 }}>
                <span className="pill pill-accent">{rp.level}</span>
                <span className="pill">{rp.turns.length} turns · {rp.partnerRole}</span>
              </div>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 18, fontWeight: 700 }}>{rp.title}</div>
              <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{rp.setting}</div>
            </div>
          </button>
        ))}
      </div>
    );
  }

  const turn = scenario.turns[turnIdx];
  const partnerText = turn ? resolveDialectText(turn.partnerLine, dialect.id, turn.dialectVariants, 'target') : '';
  const modelText = turn
    ? applyStudentGender(resolveDialectText(turn.modelAnswer, dialect.id, turn.dialectVariants, 'answer'), speech.getStudentGender(), pack.meta.id)
    : '';
  const resolvedQuickReplies = turn
    ? turn.quickReplies.map((qr) => applyStudentGender(resolveDialect(qr, dialect.id), speech.getStudentGender(), pack.meta.id))
    : [];

  const handleSpeakReply = () => {
    setMicNotice(null);
    setInterimText('');
    if (!hasSpeechRecognition()) {
      setMicNotice('Voice reply uses browser Speech Recognition, which isn’t available here. Type your reply or tap a Quick Assist option below.');
      return;
    }
    setListeningMic(true);
    stopRecogRef.current = startRecognition(
      dialect.bcp47,
      (transcript) => {
        setListeningMic(false);
        setInterimText('');
        setDraft(transcript);
        const res = scoreSpokenPhrase(transcript, modelText, resolvedQuickReplies);
        setSpokenResult(res);
        if (res.passed) playCorrect();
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

  return (
    <div className="stack">
      <div className="row-between" style={{ gap: 6, flexWrap: 'wrap' }}>
        <button className="btn btn-ghost btn-sm" onClick={() => setScenario(null)}>
          <IconChevronLeft size={16} /> Scenarios
        </button>
        <div className="row" style={{ gap: 6 }}>
          <SpeedPill speed={audioSpeed} onChange={onChangeAudioSpeed} testIdPrefix="rp-speed" />
          <span className="pill pill-accent">Turn {Math.min(turnIdx + 1, scenario.turns.length)} / {scenario.turns.length}</span>
        </div>
      </div>

      {exchangeDone && plan.labDone && (
        <DrillCompleteCard
          title="Exchange Complete!"
          summary="You completed today's roleplay exchange. Today's Lab step is done."
          onBackToPlan={onBackToPlan}
          onKeepGoing={() => setExchangeDone(false)}
          keepGoingLabel="Continue Roleplay"
        />
      )}

      {!turn ? (
        <div className="card stack" style={{ textAlign: 'center', padding: 26 }}>
          <h2 className="page-title" style={{ margin: 0 }}>Scenario Complete</h2>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            Great conversation practice in <strong>{scenario.title}</strong>!
          </p>
          <button className="btn btn-primary" onClick={() => setScenario(null)}>Back to Scenarios</button>
        </div>
      ) : (
        <div className="card stack">
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{scenario.setting}</div>

          {/* Partner line */}
          <div className="rp-bubble rp-partner stack" style={{ gap: 4 }}>
            <div className="row-between">
              <span className="speaker-tag" style={{ margin: 0 }}>{scenario.partnerRole}</span>
              <button className="icon-btn" style={{ width: 32, height: 32 }} onClick={() => speech.speak(partnerText, dialect, audioSpeed)}>
                <IconVolume size={14} />
              </button>
            </div>
            <div style={{ fontSize: 16.5, fontWeight: 600 }}>{partnerText}</div>
            {turn.partnerPinyin && <div style={{ fontSize: 13, color: 'var(--accent-text)' }}>{turn.partnerPinyin}</div>}
            <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{turn.partnerEnglish}</div>
          </div>

          {/* User prompt */}
          <div className="notice-bar">
            <strong style={{ color: 'var(--text)' }}>Your turn: </strong>{turn.userPrompt}
          </div>

          {!submitted ? (
            <>
              <div className="row-wrap">
                {!listeningMic ? (
                  <button type="button" className="btn btn-secondary" onClick={handleSpeakReply} data-testid="roleplay-speak-btn">
                    <IconMic size={16} /> Speak Reply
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
                    <IconStop size={15} /> Stop Mic
                  </button>
                )}
              </div>

              {listeningMic && (
                <div className="notice-bar">
                  Listening ({dialect.bcp47})… {interimText ? <em>“{interimText}”</em> : 'Speak your reply aloud'}
                </div>
              )}

              {spokenResult && <SpokenFeedback result={spokenResult} />}
              {micNotice && <div className="notice-bar" data-testid="roleplay-mic-notice">{micNotice}</div>}

              <textarea
                className="text-input"
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Speak or write your reply in ${pack.meta.name}...`}
              />
              {pack.meta.specialChars.length > 0 && (
                <div className="char-bar">
                  {pack.meta.specialChars.slice(0, 10).map((ch) => (
                    <button key={ch} type="button" className="char-key" onClick={() => setDraft((v) => v + ch)}>
                      {ch}
                    </button>
                  ))}
                </div>
              )}
              <div className="row-wrap">
                {resolvedQuickReplies.map((t, i) => (
                  <button key={i} className="btn btn-secondary btn-sm" onClick={() => setDraft(t)}>
                    Quick assist: {t.slice(0, 36)}…
                  </button>
                ))}
              </div>
              <button className="btn btn-primary" disabled={!draft.trim()} onClick={() => {
                setSubmitted(draft.trim());
                onLabProgress('roleplay');
                setExchangeDone(true);
              }} data-testid="roleplay-submit">
                Send Reply
              </button>
            </>
          ) : (
            <>
              <div className="rp-bubble rp-user">
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', color: 'var(--accent-text)' }}>You</div>
                <div style={{ fontSize: 15.5, fontWeight: 500 }}>{submitted}</div>
              </div>

              {spokenResult && <SpokenFeedback result={spokenResult} />}

              <div className="feedback-box ok stack" style={{ gap: 6 }}>
                <div className="row-between">
                  <strong>Natural Model Reply ({dialect.shortLabel})</strong>
                  <button className="icon-btn" style={{ width: 32, height: 32 }} onClick={() => speech.speak(modelText, dialect, audioSpeed)}>
                    <IconVolume size={14} />
                  </button>
                </div>
                <div style={{ fontSize: 16, fontWeight: 600 }}>{modelText}</div>
                {turn.modelPinyin && <div style={{ fontSize: 13, color: 'var(--accent-text)' }}>{turn.modelPinyin}</div>}
                <div style={{ fontSize: 13.5, color: 'var(--text-muted)' }}>{turn.modelEnglish}</div>
                {turn.dialectNote && <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Note: {turn.dialectNote}</div>}
                <button
                  className="btn btn-secondary btn-sm"
                  style={{ alignSelf: 'flex-start', marginTop: 4 }}
                  onClick={() => {
                    onAddCustomCard({
                      id: `rp-${scenario.id}-${turn.id}`,
                      level: scenario.level,
                      freqBand: 'top-1500',
                      sentence: turn.modelAnswer,
                      clozeTarget: modelText.split(' ').slice(0, 2).join(' '),
                      translation: turn.modelEnglish,
                      grammarTag: 'Roleplay',
                      custom: true
                    });
                    setSavedModel(true);
                  }}
                >
                  {savedModel ? <><IconCheck size={14} /> Saved to Review</> : <><IconPlus size={14} /> Add Phrase to Review</>}
                </button>
              </div>

              <button
                className="btn btn-primary btn-full"
                onClick={() => {
                  if (turnIdx + 1 >= scenario.turns.length) {
                    onCompleteRoleplay(scenario.id);
                  }
                  setTurnIdx((i) => i + 1);
                  setDraft('');
                  setSubmitted(null);
                  setSavedModel(false);
                  setSpokenResult(null);
                  setMicNotice(null);
                }}
              >
                {turnIdx + 1 < scenario.turns.length ? 'Next Turn' : 'Finish Scenario'}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

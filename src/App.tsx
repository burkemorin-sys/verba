import React, { useEffect, useMemo, useState } from 'react';
import { AppSettings, CEFRLevel, DeckCard, FSRSCardRecord, LanguageId, Lesson, PersistedState } from './types';
import { LANGUAGE_PACKS } from './packs';
import {
  addCustomCard,
  createEmptyLanguageProgress,
  getLangProgress,
  loadState,
  logDailyItems,
  recordTopicAnswer,
  saveState,
  setPlacedLevel,
  upsertFsrsRecord
} from './engine/storage';
import { applyColorTheme, resolveColorTheme } from './engine/themes';
import { speech } from './engine/speech';
import { Header } from './components/Header';
import { TabBar, TabId } from './components/TabBar';
import { TodayView } from './components/TodayView';
import { LessonRunner } from './components/LessonRunner';
import { ReviewView } from './components/ReviewView';
import { ReaderView } from './components/ReaderView';
import { LabSubTab, LabView } from './components/LabView';
import { StatsView } from './components/StatsView';
import { LanguageModal, PlacementModal, SettingsModal } from './components/Modals';
import { StudyFlowModal, StudyFlowTarget } from './components/StudyFlow';

export const App: React.FC = () => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [tab, setTab] = useState<TabId>('today');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [initialStoryId, setInitialStoryId] = useState<string | null>(null);
  const [labSubTab, setLabSubTab] = useState<LabSubTab | undefined>(undefined);
  const [showLangModal, setShowLangModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showPlacement, setShowPlacement] = useState(false);
  const [showStudyFlow, setShowStudyFlow] = useState(false);

  const pack = LANGUAGE_PACKS[state.activeLanguage] || LANGUAGE_PACKS.es;
  const progress = useMemo(() => getLangProgress(state, pack), [state, pack]);
  const dialect = useMemo(
    () => pack.meta.dialects.find((d) => d.id === progress.dialect) || pack.meta.dialects[0],
    [pack, progress.dialect]
  );

  // Persist state on change
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Apply light/dark appearance and the per-country color theme
  const [systemLight, setSystemLight] = useState(
    () => !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches)
  );
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = (e: MediaQueryListEvent) => setSystemLight(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const resolvedTheme: 'light' | 'dark' =
    state.settings.theme === 'system' ? (systemLight ? 'light' : 'dark') : state.settings.theme;
  const colorTheme = resolveColorTheme(state.settings.colorTheme, dialect.id, pack.meta.id);

  useEffect(() => {
    applyColorTheme(colorTheme, resolvedTheme);
  }, [colorTheme, resolvedTheme]);

  // Keep the speech engine in sync with the saved per-dialect voice choices
  const voiceByDialect = state.voiceByDialect;
  useEffect(() => {
    speech.setVoicePrefs(voiceByDialect);
  }, [voiceByDialect]);

  const setVoiceForDialect = (dialectId: string, voiceURI: string) => {
    setState((prev) => {
      const next = { ...(prev.voiceByDialect || {}) };
      if (!voiceURI || voiceURI === 'auto') delete next[dialectId];
      else next[dialectId] = voiceURI;
      return { ...prev, voiceByDialect: next };
    });
  };

  // Keep the speech engine and first-person text in sync with the student gender
  const studentGender: 'male' | 'female' = state.studentGender === 'female' ? 'female' : 'male';
  speech.setStudentGender(studentGender);
  useEffect(() => {
    speech.setStudentGender(studentGender);
  }, [studentGender]);

  const updateLangProgress = (updater: (prev: ReturnType<typeof getLangProgress>) => ReturnType<typeof getLangProgress>) => {
    setState((prev) => {
      const cur = getLangProgress(prev, pack);
      return {
        ...prev,
        languages: {
          ...prev.languages,
          [pack.meta.id]: updater(cur)
        }
      };
    });
  };

  const updateSettings = (patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch }
    }));
  };

  const handleSelectLanguage = (id: LanguageId, dialectId?: string) => {
    setActiveLesson(null);
    setInitialStoryId(null);
    setState((prev) => {
      const nextPack = LANGUAGE_PACKS[id];
      const curProg = getLangProgress(prev, nextPack);
      return {
        ...prev,
        activeLanguage: id,
        languages: {
          ...prev.languages,
          [id]: dialectId ? { ...curProg, dialect: dialectId } : curProg
        }
      };
    });
  };

  const dueCount = useMemo(() => {
    const now = Date.now();
    const allCards = [...progress.customCards, ...pack.deck];
    let due = 0;
    let fresh = 0;
    for (const c of allCards) {
      const rec = progress.fsrs[c.id];
      if (!rec) fresh++;
      else if (rec.due <= now) due++;
    }
    return due + Math.min(fresh, 12);
  }, [progress.customCards, progress.fsrs, pack.deck]);

  return (
    <div className="app-shell">
      <TabBar
        active={tab}
        dueCount={dueCount}
        onChange={(nextTab) => {
          setActiveLesson(null);
          setTab(nextTab);
        }}
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Header
          pack={pack}
          dialect={dialect}
          onOpenLangModal={() => setShowLangModal(true)}
          onOpenSettings={() => setShowSettings(true)}
        />

        <main className="main-content">
          {activeLesson ? (
            <LessonRunner
              pack={pack}
              dialect={dialect}
              lesson={activeLesson}
              audioSpeed={state.settings.audioSpeed}
              onBack={() => setActiveLesson(null)}
              onComplete={(lessonId, correct, total) => {
                updateLangProgress((cur) => {
                  const completed = cur.completedLessons.includes(lessonId)
                    ? cur.completedLessons
                    : [...cur.completedLessons, lessonId];
                  return logDailyItems({ ...cur, completedLessons: completed }, Math.max(2, total), Math.max(2, correct));
                });
              }}
            />
          ) : (
            <>
              {tab === 'today' && (
                <>
                <TodayView
                  pack={pack}
                  dialect={dialect}
                  progress={progress}
                  dailyGoal={state.settings.dailyGoal}
                  dueCount={dueCount}
                  onStartReview={() => setTab('review')}
                  onOpenLesson={(l) => setActiveLesson(l)}
                  onOpenStory={(storyId) => {
                    setInitialStoryId(storyId);
                    setTab('read');
                  }}
                  onOpenLab={(sub) => {
                    setLabSubTab(sub);
                    setTab('lab');
                  }}
                  onOpenPlacement={() => setShowPlacement(true)}
                  onOpenStudyFlow={() => setShowStudyFlow(true)}
                />
                </>
              )}

              {tab === 'review' && (
                <ReviewView
                  pack={pack}
                  dialect={dialect}
                  progress={progress}
                  audioSpeed={state.settings.audioSpeed}
                  showPinyin={state.settings.showPinyin}
                  onRateCard={(rec: FSRSCardRecord, passed: boolean) =>
                    updateLangProgress((cur) => upsertFsrsRecord(cur, rec, passed))
                  }
                  onAddCustomCard={(card: DeckCard) =>
                    updateLangProgress((cur) => addCustomCard(cur, card))
                  }
                />
              )}

              {tab === 'read' && (
                <ReaderView
                  pack={pack}
                  dialect={dialect}
                  progress={progress}
                  settings={state.settings}
                  initialStoryId={initialStoryId}
                  onClearInitialStory={() => setInitialStoryId(null)}
                  onMarkStoryRead={(storyId) =>
                    updateLangProgress((cur) => {
                      const list = cur.readStories.includes(storyId) ? cur.readStories : [...cur.readStories, storyId];
                      return logDailyItems({ ...cur, readStories: list }, 2, 2);
                    })
                  }
                  onAddCustomCard={(card) => updateLangProgress((cur) => addCustomCard(cur, card))}
                  onUpdateSettings={updateSettings}
                />
              )}

              {tab === 'lab' && (
                <>
                <LabView
                  pack={pack}
                  dialect={dialect}
                  settings={state.settings}
                  initialSubTab={labSubTab}
                  onRecordTopic={(topic, correct) =>
                    updateLangProgress((cur) => logDailyItems(recordTopicAnswer(cur, topic, correct), 1, 0.3))
                  }
                  onAddCustomCard={(card) => updateLangProgress((cur) => addCustomCard(cur, card))}
                  onCompleteRoleplay={(id) =>
                    updateLangProgress((cur) => {
                      const list = cur.completedRoleplays.includes(id)
                        ? cur.completedRoleplays
                        : [...cur.completedRoleplays, id];
                      return logDailyItems({ ...cur, completedRoleplays: list }, 3, 2);
                    })
                  }
                  onUpdateSettings={updateSettings}
                />
                </>
              )}

              {tab === 'stats' && (
                <StatsView
                  state={state}
                  pack={pack}
                  progress={progress}
                  onImportState={(next) => setState(next)}
                  onResetLanguage={() => updateLangProgress(() => createEmptyLanguageProgress(pack))}
                  onLaunchGrammar={() => {
                    setLabSubTab('grammar');
                    setTab('lab');
                  }}
                />
              )}
            </>
          )}
        </main>
      </div>

      {showLangModal && (
        <LanguageModal
          activeId={pack.meta.id}
          activeDialect={dialect.id}
          onSelectLanguage={handleSelectLanguage}
          onClose={() => setShowLangModal(false)}
        />
      )}

      {showSettings && (
        <SettingsModal
          pack={pack}
          progress={progress}
          settings={state.settings}
          onUpdateSettings={updateSettings}
          onChangeDialect={(dId) => updateLangProgress((cur) => ({ ...cur, dialect: dId }))}
          dialect={dialect}
          voiceURI={(state.voiceByDialect || {})[dialect.id] || 'auto'}
          studentGender={studentGender}
          onChangeStudentGender={(g) => setState((prev) => ({ ...prev, studentGender: g }))}
          onChangeVoice={(uri) => setVoiceForDialect(dialect.id, uri)}
          onOpenPlacement={() => setShowPlacement(true)}
          onOpenStudyFlow={() => {
            setShowSettings(false);
            setShowStudyFlow(true);
          }}
          onClose={() => setShowSettings(false)}
        />
      )}

      {showStudyFlow && (
        <StudyFlowModal
          languageName={pack.meta.name}
          onClose={() => setShowStudyFlow(false)}
          onGo={(target: StudyFlowTarget) => {
            setShowStudyFlow(false);
            setActiveLesson(null);
            if (target === 'settings') setShowSettings(true);
            else if (target === 'placement') setShowPlacement(true);
            else if (target === 'lesson') {
              setTab('today');
              const order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
              const placedIdx = progress.placedLevel ? order.indexOf(progress.placedLevel) : 0;
              const next =
                pack.curriculum.find((l) => order.indexOf(l.level) >= placedIdx && !progress.completedLessons.includes(l.id)) ||
                pack.curriculum.find((l) => !progress.completedLessons.includes(l.id));
              if (next) setActiveLesson(next);
            } else {
              setTab(target);
            }
          }}
        />
      )}

      {showPlacement && (
        <PlacementModal
          pack={pack}
          dialectId={dialect.id}
          onFinish={(level: CEFRLevel) => updateLangProgress((cur) => setPlacedLevel(cur, level))}
          onClose={() => setShowPlacement(false)}
        />
      )}
    </div>
  );
};

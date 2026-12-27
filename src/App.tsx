import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AppSettings, CEFRLevel, DeckCard, FSRSCardRecord, LanguageId, Lesson, PersistedState } from './types';
import { LANGUAGE_PACKS } from './packs';
import {
  addCustomCard,
  createEmptyLanguageProgress,
  getLangProgress,
  loadState,
  logDailyItems,
  recordTopicAnswer,
  resolveFoundations,
  saveState,
  setPlacedLevel,
  upsertFsrsRecord
} from './engine/storage';
import { applyColorTheme, resolveColorTheme } from './engine/themes';
import { playFanfare, setSfxEnabled } from './engine/sfx';
import { recordGameAnswer, updateGameScores } from './engine/vocabGames';
import { recordWeakSpot, recordWeakSpotAttempt } from './engine/weakSpots';
import { todayKey } from './engine/text';
import { seedFoundationsCards } from './engine/foundationsCards';
import { DailyCelebration } from './components/DailyCelebration';
import { speech } from './engine/speech';
import {
  addExtraReview,
  ensureDailyPlan,
  getTodayPlan,
  markPlanStep,
  recordLabProgress,
  recordReviewInPlan,
  reviewStatus,
  recommendedStoryFor,
  todaysLabDrill
} from './engine/dailyPlan';
import { LabDrillId } from './types';
import { Header } from './components/Header';
import { TabBar, TabId } from './components/TabBar';
import { TodayView } from './components/TodayView';
import { LessonRunner } from './components/LessonRunner';
import { recordLessonSessionHistory } from './engine/lessonSession';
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
  const [labHubSignal, setLabHubSignal] = useState(0);
  const [showLangModal, setShowLangModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showPlacement, setShowPlacement] = useState(false);
  const [showStudyFlow, setShowStudyFlow] = useState(false);
  const [celebration, setCelebration] = useState<LanguageId | null>(null);

  const pack = LANGUAGE_PACKS[state.activeLanguage] || LANGUAGE_PACKS.es;
  const progress = useMemo(() => getLangProgress(state, pack), [state, pack]);
  const dialect = useMemo(
    () => pack.meta.dialects.find((d) => d.id === progress.dialect) || pack.meta.dialects[0],
    [pack, progress.dialect]
  );

  // Sound effects setting (default ON)
  useEffect(() => {
    setSfxEnabled(state.settings.soundEffects !== false);
  }, [state.settings.soundEffects]);

  // Language-themed celebration, once per day per language, when Today's Plan reaches 4 of 4.
  const planNow = getTodayPlan(progress);
  const reviewNow = reviewStatus(progress);
  const allDoneToday = reviewNow.complete && planNow.lessonDone && planNow.readDone && planNow.labDone;
  const prevDoneRef = useRef<{ lang: string; done: boolean } | null>(null);
  useEffect(() => {
    const lang = pack.meta.id;
    const prev = prevDoneRef.current;
    prevDoneRef.current = { lang, done: allDoneToday };
    if (!allDoneToday) return;
    const key = 'verba_celebrated_' + lang + '_' + todayKey();
    let already = false;
    try { already = localStorage.getItem(key) === '1'; } catch {}
    const justCompleted = prev !== null && prev.lang === lang && !prev.done;
    if (justCompleted || !already) {
      try { localStorage.setItem(key, '1'); } catch {}
      setCelebration(lang);
      playFanfare();
    }
  }, [allDoneToday, pack.meta.id]);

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

  // Make sure today's finite review session exists (and resets each morning).
  useEffect(() => {
    const cur = getLangProgress(state, pack);
    const next = ensureDailyPlan(cur, pack);
    if (next !== cur) {
      setState((prev) => {
        const c = getLangProgress(prev, pack);
        const n = ensureDailyPlan(c, pack);
        if (n === c) return prev;
        return { ...prev, languages: { ...prev.languages, [pack.meta.id]: n } };
      });
    }
  });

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

  // Tab badge shows how many cards are left in today's finite review session.
  const foundations = useMemo(
    () => resolveFoundations(state, progress, pack.meta.id),
    [state, progress, pack.meta.id]
  );

  const updateFoundations = (
    updater: (cur: NonNullable<typeof foundations>) => NonNullable<typeof foundations>
  ) => {
    setState((prev) => {
      const curProg = getLangProgress(prev, pack);
      const curFd = resolveFoundations(prev, curProg, pack.meta.id);
      if (!curFd) return prev;
      return {
        ...prev,
        foundations: {
          ...(prev.foundations || {}),
          [pack.meta.id]: updater(curFd)
        }
      };
    });
  };

  const handleCompleteFoundationsDay = (dayNum: number) => {
    setState((prev) => {
      const curProg = getLangProgress(prev, pack);
      const curFd = resolveFoundations(prev, curProg, pack.meta.id);
      if (!curFd) return prev;
      const completedDays = curFd.completedDays.includes(dayNum)
        ? curFd.completedDays
        : [...curFd.completedDays, dayNum].sort((a, b) => a - b);
      const nextStatus = dayNum === 7 ? 'summary' : 'active';
      const nextProg = seedFoundationsCards(logDailyItems(curProg, 8, 5), pack, pack.meta.id, completedDays);
      return {
        ...prev,
        languages: {
          ...prev.languages,
          [pack.meta.id]: nextProg
        },
        foundations: {
          ...(prev.foundations || {}),
          [pack.meta.id]: {
            status: nextStatus,
            completedDays,
            currentDay: dayNum
          }
        }
      };
    });
  };

  const handleOpenFoundations = () => {
    updateFoundations((cur) => {
      const firstOpen = [1, 2, 3, 4, 5, 6, 7].find((d) => !cur.completedDays.includes(d)) || 1;
      return {
        ...cur,
        status: 'active',
        currentDay: cur.status === 'active' ? cur.currentDay : firstOpen
      };
    });
    setTab('today');
  };

  // Backfill: learners who finished Foundations days before words were linked to Review get them seeded once.
  const fdCompletedKey = foundations ? foundations.completedDays.join(',') : '';
  useEffect(() => {
    if (!foundations || !foundations.completedDays.length) return;
    setState((prev) => {
      const curProg = getLangProgress(prev, pack);
      const fd = resolveFoundations(prev, curProg, pack.meta.id);
      if (!fd || !fd.completedDays.length) return prev;
      const seeded = seedFoundationsCards(curProg, pack, pack.meta.id, fd.completedDays);
      if (seeded === curProg) return prev;
      return {
        ...prev,
        languages: { ...prev.languages, [pack.meta.id]: seeded },
        foundations: { ...(prev.foundations || {}), [pack.meta.id]: fd }
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pack.meta.id, fdCompletedKey]);

  const dueCount = reviewStatus(ensureDailyPlan(progress, pack)).left;

  return (
    <div className="app-shell">
      <TabBar
        active={tab}
        dueCount={foundations && (foundations.status === 'active' || foundations.status === 'summary') ? 0 : dueCount}
        onChange={(nextTab) => {
          setActiveLesson(null);
          if (nextTab === 'lab') {
            // Tapping Lab directly always lands on the calm Lab Hub (also when re-tapped inside a tool).
            setLabSubTab(undefined);
            setLabHubSignal((n) => n + 1);
          }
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
              lessonHistory={progress.lessonHistory?.[activeLesson.id]}
              audioSpeed={state.settings.audioSpeed}
              onChangeAudioSpeed={(audioSpeed) => updateSettings({ audioSpeed })}
              onRecordWeakSpot={(item) => updateLangProgress((cur) => recordWeakSpot(cur, item))}
              onBack={() => setActiveLesson(null)}
              nextStep={(() => {
                const pl = getTodayPlan(progress);
                const rv = reviewStatus(progress);
                const story = recommendedStoryFor(progress, pack);
                if (!pl.readDone && story) return { label: 'Continue to Step 3 · Read', run: () => { setActiveLesson(null); setInitialStoryId(story.id); setTab('read'); } };
                if (!pl.labDone) return { label: 'Continue to Step 4 · Lab', run: () => { setActiveLesson(null); setLabSubTab(todaysLabDrill(pack)); setTab('lab'); } };
                if (!rv.complete) return { label: 'Continue to Step 1 · Review', run: () => { setActiveLesson(null); setTab('review'); } };
                return null;
              })()}
              onComplete={(lessonId, correct, total, exerciseIds) => {
                updateLangProgress((cur) => {
                  const completed = cur.completedLessons.includes(lessonId)
                    ? cur.completedLessons
                    : [...cur.completedLessons, lessonId];
                  const nextHistory =
                    exerciseIds && exerciseIds.length > 0
                      ? recordLessonSessionHistory(cur.lessonHistory, lessonId, exerciseIds)
                      : cur.lessonHistory;
                  return markPlanStep(
                    logDailyItems({ ...cur, completedLessons: completed, lessonHistory: nextHistory }, Math.max(2, total), Math.max(2, correct)),
                    'lessonDone'
                  );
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
                  onReplayCelebration={() => {
                    setCelebration(pack.meta.id);
                    playFanfare();
                  }}
                  audioSpeed={state.settings.audioSpeed}
                  foundations={foundations}
                  onSelectFoundationsDay={(day) =>
                    updateFoundations((cur) => ({ ...cur, status: 'active', currentDay: day }))
                  }
                  onCompleteFoundationsDay={handleCompleteFoundationsDay}
                  onSkipFoundations={() =>
                    updateFoundations((cur) => ({ ...cur, status: 'skipped' }))
                  }
                  onBeginDailySteps={() =>
                    updateFoundations((cur) => ({ ...cur, status: 'completed' }))
                  }
                  onOpenFoundations={handleOpenFoundations}
                />
                </>
              )}

              {tab === 'review' && (
                <ReviewView
                  pack={pack}
                  dialect={dialect}
                  progress={progress}
                  audioSpeed={state.settings.audioSpeed}
                  reviewMode={state.settings.reviewMode || 'flip'}
                  showPinyin={state.settings.showPinyin}
                  onChangeAudioSpeed={(audioSpeed) => updateSettings({ audioSpeed })}
                  onChangeReviewMode={(reviewMode) => updateSettings({ reviewMode })}
                  onRecordWeakSpot={(item) => updateLangProgress((cur) => recordWeakSpot(cur, item))}
                  review={reviewStatus(progress)}
                  onPracticeMore={() => updateLangProgress((cur) => addExtraReview(cur, pack, 10))}
                  onBackToPlan={() => setTab('today')}
                  onRateCard={(rec: FSRSCardRecord, passed: boolean) =>
                    updateLangProgress((cur) => recordReviewInPlan(upsertFsrsRecord(cur, rec, passed), rec.cardId))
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
                      return markPlanStep(logDailyItems({ ...cur, readStories: list }, 2, 2), 'readDone');
                    })
                  }
                  onBackToPlan={() => {
                    setInitialStoryId(null);
                    setTab('today');
                  }}
                  onAddCustomCard={(card) => updateLangProgress((cur) => addCustomCard(cur, card))}
                  onUpdateSettings={updateSettings}
                />
              )}

              {tab === 'lab' && (
                <>
                <LabView
                  pack={pack}
                  dialect={dialect}
                  progress={progress}
                  settings={state.settings}
                  initialSubTab={labSubTab}
                  hubSignal={labHubSignal}
                  onRecordTopic={(topic, correct) =>
                    updateLangProgress((cur) => logDailyItems(recordTopicAnswer(cur, topic, correct), 1, 0.3))
                  }
                  onLabProgress={(drill: LabDrillId) => updateLangProgress((cur) => recordLabProgress(cur, pack, drill, 1))}
                  onBackToPlan={() => setTab('today')}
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
                  onRecordGameAnswer={(item, correct) => {
                    let result = { streak: 0, justMastered: false };
                    setState((prev) => {
                      const cur = getLangProgress(prev, pack);
                      const r = recordGameAnswer(cur, item, correct);
                      const withWeak = correct
                        ? r.next
                        : recordWeakSpot(r.next, { target: item.target, english: item.english, source: 'game' });
                      result = { streak: r.streak, justMastered: r.justMastered };
                      return {
                        ...prev,
                        languages: { ...prev.languages, [pack.meta.id]: withWeak }
                      };
                    });
                    // Compute immediate return value from current progress snapshot for instant UI feedback
                    const immediate = recordGameAnswer(progress, item, correct);
                    return { streak: immediate.streak, justMastered: immediate.justMastered };
                  }}
                  onAttemptWeakSpot={(key, correct) => {
                    const immediate = recordWeakSpotAttempt(progress, key, correct);
                    updateLangProgress((cur) => logDailyItems(recordWeakSpotAttempt(cur, key, correct).next, 1, 0.3));
                    return { clearedNow: immediate.clearedNow, streak: immediate.streak };
                  }}
                  onOpenSettings={() => setShowSettings(true)}
                  onSaveCheckpoint={(level, passed, scorePct, passedAt) => {
                    updateLangProgress((cur) => {
                      const prev = cur.cefrCheckpoints?.[level];
                      const bestScore = Math.max(prev?.bestScore ?? 0, scorePct);
                      const nextPassed = Boolean(prev?.passed || passed);
                      return logDailyItems(
                        {
                          ...cur,
                          cefrCheckpoints: {
                            ...(cur.cefrCheckpoints || {}),
                            [level]: {
                              passed: nextPassed,
                              bestScore,
                              passedAt: prev?.passedAt || (passed ? passedAt : undefined)
                            }
                          }
                        },
                        5,
                        4
                      );
                    });
                  }}
                  onUpdateGameScores={(patch) =>
                    updateLangProgress((cur) => updateGameScores(cur, patch))
                  }
                  onUpdateInterceptLevel={(level) =>
                    updateLangProgress((cur) => ({ ...cur, interceptLevel: level }))
                  }
                />
                </>
              )}

              {tab === 'stats' && (
                <StatsView
                  state={state}
                  pack={pack}
                  progress={progress}
                  onImportState={(next) => setState(next)}
                  onResetLanguage={() => {
                    setState((prev) => {
                      const nextFoundations = { ...(prev.foundations || {}) };
                      delete nextFoundations[pack.meta.id];
                      return {
                        ...prev,
                        languages: {
                          ...prev.languages,
                          [pack.meta.id]: createEmptyLanguageProgress(pack)
                        },
                        foundations: nextFoundations
                      };
                    });
                  }}
                  onLaunchGrammar={() => {
                    setLabSubTab('grammar');
                    setTab('lab');
                  }}
                  onLaunchCheckpoints={() => {
                    setLabSubTab('checkpoints');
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
          onChangeReviewGoal={(g) => updateLangProgress((cur) => ensureDailyPlan({ ...cur, reviewGoal: g }, pack))}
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
          supportsFoundations={Boolean(foundations)}
          onClose={() => setShowStudyFlow(false)}
          onGo={(target: StudyFlowTarget) => {
            setShowStudyFlow(false);
            setActiveLesson(null);
            if (target === 'settings') setShowSettings(true);
            else if (target === 'placement') setShowPlacement(true);
            else if (target === 'foundations') handleOpenFoundations();
            else if (target === 'lesson') {
              setTab('today');
              const order = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
              const placedIdx = progress.placedLevel ? order.indexOf(progress.placedLevel) : 0;
              const next =
                pack.curriculum.find((l) => order.indexOf(l.level) >= placedIdx && !progress.completedLessons.includes(l.id)) ||
                pack.curriculum.find((l) => !progress.completedLessons.includes(l.id));
              if (next) setActiveLesson(next);
            } else {
              if (target === 'lab') {
                setLabSubTab(undefined);
                setLabHubSignal((n) => n + 1);
              }
              setTab(target);
            }
          }}
        />
      )}

      {celebration && <DailyCelebration language={celebration} onClose={() => setCelebration(null)} />}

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

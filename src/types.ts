import { ColorThemeSetting } from './engine/themes';
export type LanguageId = 'es' | 'de' | 'pt' | 'fr' | 'zh';
export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type ScriptType = 'latin' | 'hanzi';
export type AudioSpeed = 0.75 | 1.0 | 1.25;
export type DialectCode = string;

export interface DialectOption {
  id: string;
  label: string;
  shortLabel: string;
  bcp47: string;
  voicePrefs: string[];
  note: string;
}

/** A string that can either be uniform across dialects or vary by dialect id */
export type DialectText = string | Record<string, string>;

/** Optional structured per-dialect overrides (e.g. es-419 vs es-ES, pt-BR vs pt-PT) */
export interface DialectVariant {
  target?: string;
  prompt?: string;
  answer?: string;
  note?: string;
}

export type DialectVariantMap = Partial<Record<DialectCode, DialectVariant>>;

export interface PhoneticItem {
  symbol: string;
  name: string;
  guide: string;
  examples: { word: string; meaning: string; pinyin?: string; note?: string }[];
}

export interface PlacementQuestion {
  id: string;
  level: CEFRLevel;
  prompt: DialectText;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LanguageMeta {
  id: LanguageId;
  name: string;
  nativeName: string;
  flag: string;
  accentColor: string;
  accentSoftDark: string;
  accentSoftLight: string;
  scriptType: ScriptType;
  dialects: DialectOption[];
  defaultDialect: string;
  specialChars: string[];
  phonetics: PhoneticItem[];
}

export interface LessonExample {
  target: DialectText;
  pinyin?: string;
  english: string;
  note?: DialectText;
  dialectVariants?: DialectVariantMap;
}

export interface LessonConcept {
  heading: string;
  body: DialectText;
  tip?: DialectText;
  examples: LessonExample[];
}

export interface LessonExerciseMeta {
  /** Stable unique identifier within the lesson bank for rotation history tracking. */
  id?: string;
  /** Normalized phrase key used to prevent repeating the same target phrase in one session. */
  phraseGroup?: string;
}

export type LessonExercise = LessonExerciseMeta & (
  | {
      type: 'choice';
      prompt: DialectText;
      context?: DialectText;
      options: DialectText[];
      correctIndex: number;
      explanation: DialectText;
      dialectVariants?: DialectVariantMap;
    }
  | {
      type: 'cloze';
      sentence: DialectText; // use ___ for blank
      translation: string;
      answer: DialectText;
      accepted?: string[];
      acceptedAnswers?: string[];
      hint?: string;
      explanation: DialectText;
      dialectVariants?: DialectVariantMap;
    }
  | {
      type: 'build';
      english: string;
      tokens: string[];
      answer: string;
      acceptedAnswers?: string[];
      explanation: DialectText;
      dialectVariants?: DialectVariantMap;
    }
  | {
      type: 'listen';
      audioText: DialectText;
      translation: string;
      prompt?: DialectText;
      options?: DialectText[];
      correctIndex?: number;
      answer?: DialectText;
      acceptedAnswers?: string[];
      explanation: DialectText;
      dialectVariants?: DialectVariantMap;
    }
  | {
      type: 'translate';
      prompt?: DialectText;
      english: string;
      answer: DialectText;
      acceptedAnswers?: string[];
      hint?: string;
      explanation: DialectText;
      dialectVariants?: DialectVariantMap;
    }
  | {
      type: 'speak';
      prompt?: DialectText;
      target: DialectText;
      pinyin?: string;
      english: string;
      acceptedAnswers?: string[];
      explanation: DialectText;
      dialectVariants?: DialectVariantMap;
    }
);

export interface Lesson {
  id: string;
  unit: string;
  level: CEFRLevel;
  title: string;
  subtitle: string;
  durationMin: number;
  concepts: LessonConcept[];
  exercises: LessonExercise[];
}

export interface DeckCard {
  id: string;
  level: CEFRLevel;
  freqBand: 'top-500' | 'top-1500' | 'top-3000' | 'advanced';
  sentence: DialectText;
  clozeTarget: DialectText;
  translation: string;
  literalNote?: DialectText;
  grammarTag: string;
  pinyin?: string;
  tones?: number[]; // for Mandarin
  custom?: boolean;
  dialectVariants?: DialectVariantMap;
}

export interface StoryToken {
  text: string;
  lemma?: string;
  pos?: string;
  en?: string;
  note?: string;
  pinyin?: string;
  tone?: number; // 1..4 or 5 neutral
  punct?: boolean;
}

export interface StorySentence {
  id: string;
  speaker?: string;
  text: DialectText;
  english: string;
  tokens: StoryToken[];
  dialectNote?: string;
  dialectVariants?: DialectVariantMap;
}

export interface Story {
  id: string;
  level: CEFRLevel;
  title: string;
  subtitle: string;
  category: string;
  readingMin: number;
  sentences: StorySentence[];
}

export type TenseId =
  | 'present'
  | 'preterite'
  | 'imperfect'
  | 'presentPerfect'
  | 'pluperfect'
  | 'future'
  | 'conditional'
  | 'subjunctive'
  | 'imperfectSubjunctive'
  | 'pluperfectSubjunctive';

export interface ConjugationForms {
  // 6 slots: 0=1sg, 1=2sg, 2=3sg, 3=1pl, 4=2pl (vosotros/ihr/vous), 5=3pl (ustedes/sie/ils)
  forms: [string, string, string, string, string, string];
}

export interface VerbEntry {
  id: string;
  infinitive: string;
  english: string;
  regular: boolean;
  group?: string;
  tenses: Partial<Record<TenseId, ConjugationForms>>;
}

export interface ConjugationConfig {
  supported: boolean;
  tenseLabels: Partial<Record<TenseId, string>>;
  pronounsByDialect: Record<string, [string, string, string, string, string, string]>;
  // indices to skip in drills for a given dialect (e.g. skip index 4 vosotros in es-419)
  skipPersonIndicesByDialect?: Record<string, number[]>;
  verbs: VerbEntry[];
}

export interface GrammarQuestion {
  id: string;
  prompt: DialectText;
  sentence?: DialectText;
  options: string[];
  correctIndex: number;
  explanation: DialectText;
  /** English translation of the completed sentence; shown only after an answer is picked. */
  english?: DialectText;
  dialectVariants?: DialectVariantMap;
}

export interface GrammarDrillModule {
  id: string;
  title: string;
  subtitle: string;
  level: CEFRLevel;
  cheatSheet: { title: string; points: string[] };
  questions: GrammarQuestion[];
}

export interface ShadowingItem {
  id: string;
  level: CEFRLevel;
  text: DialectText;
  pinyin?: string;
  english: string;
  focus: string;
  dialectVariants?: DialectVariantMap;
}

export interface RoleplayTurn {
  id: string;
  partnerLine: DialectText;
  partnerPinyin?: string;
  partnerEnglish: string;
  userPrompt: string;
  hints: DialectText[];
  quickReplies: DialectText[];
  modelAnswer: DialectText;
  modelPinyin?: string;
  modelEnglish: string;
  dialectNote?: string;
  dialectVariants?: DialectVariantMap;
}

export interface RoleplayScenario {
  id: string;
  level: CEFRLevel;
  title: string;
  setting: string;
  partnerRole: string;
  turns: RoleplayTurn[];
}

export interface LanguagePack {
  meta: LanguageMeta;
  placement: PlacementQuestion[];
  curriculum: Lesson[];
  deck: DeckCard[];
  stories: Story[];
  conjugation: ConjugationConfig;
  grammarDrills: GrammarDrillModule[];
  shadowing: ShadowingItem[];
  roleplays: RoleplayScenario[];
}

// ---------- Persistence & FSRS Types ----------

export type CardState = 'new' | 'learning' | 'review' | 'relearning';
export type Rating = 1 | 2 | 3 | 4; // 1=Again, 2=Hard, 3=Good, 4=Easy

export interface FSRSCardRecord {
  cardId: string;
  state: CardState;
  stability: number;   // in days
  difficulty: number;  // 1..10
  reps: number;
  lapses: number;
  due: number;         // epoch ms
  lastReview?: number; // epoch ms
}

export interface TopicStat {
  correct: number;
  total: number;
}

export interface DailyActivity {
  date: string; // YYYY-MM-DD local
  items: number;
  minutes: number;
}

export type LabDrillId = 'shadowing' | 'conjugation' | 'grammar' | 'roleplay';

export type WeakSpotSource = 'review' | 'lesson' | 'game';

export interface WeakSpotRecord {
  target: string;
  english: string;
  misses: number;
  streak?: number;
  lastMissed: string;
  source: WeakSpotSource;
  cleared?: boolean;
}

export interface LessonExerciseHistoryEntry {
  seen: number;
  lastSeen: number;
}

export interface CefrCheckpointRecord {
  passed: boolean;
  bestScore: number;
  passedAt?: string;
}

/** Per-language record of today's 4-step Daily Plan (resets when 'date' changes). */
export interface DailyPlanState {
  date: string;
  reviewSession: string[];
  reviewDone: string[];
  reviewExtra: string[];
  lessonDone: boolean;
  readDone: boolean;
  labDone: boolean;
  labProgress: number;
  /**
   * Step 4 progress per Lab drill (shadowing sentences, conjugation/grammar answers, roleplay exchanges).
   * Any eligible drill that reaches its own target completes Step 4. Optional for backward compatibility
   * with older saves, where `labProgress` counted only toward that day's suggested drill.
   */
  labProgressByDrill?: Partial<Record<LabDrillId, number>>;
}

export interface LanguageProgress {
  /** Daily review goal in cards (8 / 12 / 15 / 20). Defaults to 12. */
  reviewGoal?: number;
  dailyPlan?: DailyPlanState;
  dialect: string;
  placedLevel?: CEFRLevel;
  completedLessons: string[];
  readStories: string[];
  completedRoleplays: string[];
  fsrs: Record<string, FSRSCardRecord>;
  customCards: DeckCard[];
  topicStats: Record<string, TopicStat>;
  dailyLog: DailyActivity[];
  totalReviews: number;
  totalCorrectReviews: number;
  /** Per-word arcade mastery tracking (5 consecutive correct -> mastered). */
  gameVocab?: Record<string, GameVocabRecord>;
  /** Per-language arcade high scores. */
  gameScores?: GameHighScores;
  /** Last Word Intercept level filter chosen for this language ('ALL' = All). */
  interceptLevel?: CEFRLevel | 'ALL';
  /** Closed-loop weakness tracker: missed items from Review, Lessons, and Games. */
  weakSpots?: Record<string, WeakSpotRecord>;
  /** CEFR mastery checkpoint exam outcomes by level (A1..C2). */
  cefrCheckpoints?: Partial<Record<CEFRLevel, CefrCheckpointRecord>>;
  /** Per-lesson exercise rotation history (lessonId -> exerciseId -> { seen, lastSeen }). */
  lessonHistory?: Record<string, Record<string, LessonExerciseHistoryEntry>>;
}

export interface GameVocabRecord {
  streak: number;
  mastered: boolean;
  masteredAt?: string;
}

export interface GameHighScores {
  interceptBest?: number;
  interceptBestWave?: number;
}

export interface AppSettings {
  theme: 'system' | 'dark' | 'light';
  colorTheme?: ColorThemeSetting;
  dailyGoal: number;
  showPinyin: boolean;
  toneColors: boolean;
  audioSpeed: AudioSpeed;
  /** Review mode preference: Flip cards or Type-it active recall. */
  reviewMode?: 'flip' | 'type';
  /** UI sound effects (chimes, fanfares). Default ON; independent of spoken audio. */
  soundEffects?: boolean;
  /** Show Swear Words & Insults in Lab → Slang. Default OFF (18+). */
  matureContent?: boolean;
}

export type FoundationsStatus = 'active' | 'summary' | 'completed' | 'skipped';

export interface FoundationsProgress {
  status: FoundationsStatus;
  completedDays: number[];
  currentDay: number;
}

export interface PersistedState {
  version: 1;
  activeLanguage: LanguageId;
  settings: AppSettings;
  languages: Partial<Record<LanguageId, LanguageProgress>>;
  /** dialect id -> chosen voiceURI; missing, '' or 'auto' means Auto (Best Available) */
  voiceByDialect?: Record<string, string>;
  /** Student gender: picks the matching default Auto voice and first-person gendered forms. */
  studentGender?: 'male' | 'female';
  /** Dismissed voice-download notices, keyed as 'dialectId:gender'. */
  dismissedVoiceNotices?: string[];
  /** Per-language 7-day Foundations ramp-up state (ES, PT, DE). */
  foundations?: Partial<Record<LanguageId, FoundationsProgress>>;
}

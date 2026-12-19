import { ColorThemeSetting } from './engine/themes';
export type LanguageId = 'es' | 'de' | 'pt' | 'fr' | 'zh';
export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type ScriptType = 'latin' | 'hanzi';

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

export interface PhoneticItem {
  symbol: string;
  name: string;
  guide: string;
  examples: { word: string; pinyin?: string; meaning: string; note?: string }[];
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
}

export interface LessonConcept {
  heading: string;
  body: DialectText;
  tip?: DialectText;
  examples: LessonExample[];
}

export type LessonExercise =
  | {
      type: 'choice';
      prompt: DialectText;
      context?: DialectText;
      options: DialectText[];
      correctIndex: number;
      explanation: DialectText;
    }
  | {
      type: 'cloze';
      sentence: DialectText; // use ___ for blank
      translation: string;
      answer: DialectText;
      accepted?: string[];
      hint?: string;
      explanation: DialectText;
    }
  | {
      type: 'build';
      english: string;
      tokens: string[];
      answer: string;
      explanation: DialectText;
    };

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
  audioSpeed: 0.75 | 1.0 | 1.2;
  /** UI sound effects (chimes, fanfares). Default ON; independent of spoken audio. */
  soundEffects?: boolean;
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
}

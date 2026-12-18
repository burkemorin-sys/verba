import { DialectOption } from '../types';

export type StudentGender = 'male' | 'female';

export interface SpeechResult {
  spoken: boolean;
  notice?: string;
}

export type VoiceQuality = 'premium' | 'enhanced' | 'natural' | 'standard';
export type VoiceGender = 'male' | 'female' | 'unknown';

export interface RankedVoice {
  voice: SpeechSynthesisVoice;
  label: string;
  quality: VoiceQuality;
  gender: VoiceGender;
  exactDialect: boolean;
  novelty: boolean;
  score: number;
}

/** Apple novelty / effect voices that sound robotic rather than like a natural speaker. */
const NOVELTY_VOICES = [
  'Eddy', 'Flo', 'Grandma', 'Grandpa', 'Reed', 'Rocko', 'Sandy', 'Shelley',
  'Bells', 'Boing', 'Bubbles', 'Cellos', 'Good News', 'Jester', 'Organ', 'Superstar',
  'Trinoids', 'Whisper', 'Wobble', 'Zarvox', 'Albert', 'Bad News', 'Bahh', 'Kathy',
  'Junior', 'Ralph', 'Fred'
];

const QUALITY_LABEL: Record<VoiceQuality, string> = {
  premium: 'Premium',
  enhanced: 'Enhanced',
  natural: 'Natural',
  standard: 'Standard'
};

const GENDER_LABEL: Record<VoiceGender, string> = {
  male: 'Male',
  female: 'Female',
  unknown: ''
};

const fold = (s: string) =>
  (s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

const norm = (s: string) => (s || '').toLowerCase().replace(/_/g, '-');

/**
 * Curated voice-name -> gender map for Apple (iOS/macOS), Google and Microsoft voices
 * in Spanish, German, Portuguese, French and Mandarin. Keys are accent-folded lowercase.
 */
const MALE_NAMES = [
  // Spanish
  'juan', 'jorge', 'diego', 'carlos', 'mateo', 'alvaro', 'alonso', 'pablo', 'enrique', 'tomas',
  'andres', 'emilio', 'raul', 'dario', 'martin', 'luis', 'arnau', 'gerardo', 'liberto', 'miguel',
  // German
  'markus', 'viktor', 'yannick', 'stefan', 'conrad', 'killian', 'hans', 'florian', 'bernd',
  // Portuguese
  'felipe', 'joaquim', 'cristiano', 'antonio', 'duarte', 'ricardo', 'julio', 'thiago', 'fabio', 'nicolau',
  // French
  'thomas', 'nicolas', 'henri', 'mathieu', 'remy', 'paul', 'claude', 'guillaume', 'antoine', 'alain', 'maurice', 'jean',
  // Mandarin
  'li-mu', 'limu', 'li mu', 'yunxi', 'yunjian', 'yunyang', 'kangkang', 'binbin', 'yunfeng', 'yunhao',
  // shared names that are male in these languages
  'daniel', 'eddy-male'
];

const FEMALE_NAMES = [
  // Spanish
  'paulina', 'monica', 'marisol', 'angelica', 'isabela', 'sofia', 'jimena', 'soledad', 'francisca', 'elena',
  'elvira', 'dalia', 'paloma', 'lucia', 'conchita', 'laura', 'sabina', 'helena', 'penelope', 'esperanza', 'camila-es',
  // German
  'anna', 'petra', 'katja', 'amala', 'marlene', 'vicki', 'hedda', 'helena-de', 'klara', 'louisa',
  // Portuguese
  'luciana', 'joana', 'catarina', 'ines', 'fernanda', 'raquel', 'camila', 'vitoria', 'maria', 'francisca-pt',
  // French
  'amelie', 'audrey', 'aurelie', 'chantal', 'denise', 'celine', 'lea', 'julie', 'hortense', 'sylvie', 'marie', 'flo-female',
  // Mandarin
  'tingting', 'ting-ting', 'ting ting', 'meijia', 'mei-jia', 'mei jia', 'sinji', 'sin-ji', 'sin ji',
  'xiaoxiao', 'xiaoyi', 'huihui', 'yaoyao', 'lili', 'zhiyu', 'xiaobei', 'xiaoni', 'hsiaochen'
];

/**
 * Apple Siri voices are exposed with numbered names that differ by platform.
 * Where the numbering is documented we map it; otherwise the gender stays unknown.
 */
const SIRI_GENDER: Record<string, VoiceGender> = {};

function tokens(name: string): string[] {
  return fold(name)
    .replace(/\(.*?\)/g, ' ')
    .replace(/[^a-z\- ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

export function classifyVoiceGender(v: { name: string; voiceURI?: string }): VoiceGender {
  const raw = fold((v.name || '') + ' ' + (v.voiceURI || ''));
  if (/\bfemale\b|\bwoman\b|#female|_female|-female/.test(raw)) return 'female';
  if (/\bmale\b|\bman\b|#male|_male|-male/.test(raw)) return 'male';

  const siri = fold(v.name).match(/siri\s*(?:voice)?\s*(\d+)/);
  if (siri && SIRI_GENDER[siri[1]]) return SIRI_GENDER[siri[1]];

  const toks = tokens(v.name);
  const joined = toks.join(' ');
  const uriTail = fold(v.voiceURI || '').split('.').pop() || '';
  const candidates = [...toks, joined, uriTail, uriTail.replace(/-/g, ' ')];
  // multi-word Mandarin names
  for (const key of ['li-mu', 'li mu', 'ting-ting', 'ting ting', 'mei-jia', 'mei jia', 'sin-ji', 'sin ji']) {
    if (fold(v.name).includes(key)) candidates.push(key);
  }
  for (const c of candidates) {
    const base = c.replace(/-(es|de|pt|fr)$/, '');
    if (FEMALE_NAMES.includes(c) || FEMALE_NAMES.includes(base)) return 'female';
    if (MALE_NAMES.includes(c) || MALE_NAMES.includes(base)) return 'male';
  }
  return 'unknown';
}

function isNovelty(v: SpeechSynthesisVoice): boolean {
  const name = (v.name || '').toLowerCase();
  const uri = (v.voiceURI || '').toLowerCase();
  if (/novelty|eloquence/.test(uri)) return true;
  return NOVELTY_VOICES.some((n) => {
    const ln = n.toLowerCase();
    return name === ln || name.startsWith(ln + ' ') || name.startsWith(ln + '(');
  });
}

function qualityOf(v: SpeechSynthesisVoice): VoiceQuality {
  const s = ((v.name || '') + ' ' + (v.voiceURI || '')).toLowerCase();
  if (/premium/.test(s)) return 'premium';
  if (/enhanced/.test(s)) return 'enhanced';
  if (/natural|neural|google|siri|online/.test(s)) return 'natural';
  return 'standard';
}

function qualityScore(q: VoiceQuality): number {
  return q === 'premium' ? 300 : q === 'enhanced' ? 200 : q === 'natural' ? 100 : 0;
}

/** "Paulina (Enhanced)" / "Eddy (Spanish (Mexico))" -> "Paulina" / "Eddy" */
function cleanName(name: string): string {
  return (name || '').replace(/\s*\(.*$/, '').replace(/\s+-\s+.*$/, '').trim() || name;
}


export interface VoiceRecommendation {
  dialectId: string;
  gender: StudentGender;
  /** Short reason, e.g. "No Male Enhanced or Premium voice found for Spanish (LatAm)". */
  reason: string;
  /** Recommended iOS voices to download, e.g. ["Juan", "Carlos"]. */
  voices: string[];
  dialectLabel: string;
}

const RECOMMENDED_IOS_VOICES: Record<string, Record<StudentGender, string[]>> = {
  'es-419': { male: ['Juan', 'Carlos'], female: ['Paulina', 'Isabela'] },
  'es-ES': { male: ['Jorge'], female: ['Mónica', 'Marisol'] },
  'de-DE': { male: ['Markus', 'Viktor'], female: ['Anna', 'Petra'] },
  'pt-BR': { male: ['Felipe'], female: ['Luciana'] },
  'pt-PT': { male: ['Joaquim'], female: ['Joana', 'Catarina'] },
  'fr-FR': { male: ['Thomas', 'Nicolas'], female: ['Audrey', 'Amélie'] },
  'fr-CA': { male: ['Nicolas'], female: ['Amélie', 'Chantal'] },
  'zh-CN': { male: ['Li-Mu'], female: ['Tingting', 'Meijia'] }
};

const DIALECT_LABELS: Record<string, string> = {
  'es-419': 'Spanish (LatAm)',
  'es-ES': 'Spanish (Spain)',
  'de-DE': 'German',
  'pt-BR': 'Portuguese (Brazil)',
  'pt-PT': 'Portuguese (Portugal)',
  'fr-FR': 'French (France)',
  'fr-CA': 'French (Québec)',
  'zh-CN': 'Mandarin'
};

export const IPHONE_VOICE_PATH = 'iPhone Settings → Accessibility → Spoken Content → Voices';

class SpeechManager {
  private voices: SpeechSynthesisVoice[] = [];
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private voiceByDialect: Record<string, string> = {};
  private studentGender: StudentGender = 'male';
  private listeners = new Set<() => void>();

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.refreshVoices();
      const onChange = () => {
        this.refreshVoices();
      };
      try {
        window.speechSynthesis.addEventListener('voiceschanged', onChange);
      } catch {
        window.speechSynthesis.onvoiceschanged = onChange;
      }
    }
  }

  /** Re-reads the browser's voice list (iOS loads voices asynchronously). */
  refreshVoices(): SpeechSynthesisVoice[] {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    try {
      const list = window.speechSynthesis.getVoices() || [];
      const changed = list.length !== this.voices.length || list.some((v, i) => v.voiceURI !== this.voices[i]?.voiceURI);
      this.voices = list;
      if (changed) this.listeners.forEach((l) => l());
    } catch {
      // ignore
    }
    return this.voices;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /** Saved per-dialect voice choices (dialect id -> voiceURI, or '' / 'auto'). */
  setVoicePrefs(prefs: Record<string, string> | undefined) {
    this.voiceByDialect = { ...(prefs || {}) };
  }

  setStudentGender(gender: StudentGender | undefined) {
    const g: StudentGender = gender === 'female' ? 'female' : 'male';
    if (g !== this.studentGender) {
      this.studentGender = g;
      this.listeners.forEach((l) => l());
    }
  }

  getStudentGender(): StudentGender {
    return this.studentGender;
  }

  getVoicePref(dialectId: string): string {
    const v = this.voiceByDialect[dialectId];
    return v && v !== 'auto' ? v : '';
  }

  private supported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  private currentVoices(): SpeechSynthesisVoice[] {
    if (!this.supported()) return [];
    if (!this.voices.length) this.refreshVoices();
    return this.voices;
  }

  private rank(v: SpeechSynthesisVoice, dialect: DialectOption, index: number): RankedVoice {
    const lang = norm(v.lang);
    const prefs = dialect.voicePrefs.map(norm);
    const exactDialect = prefs.includes(lang) || lang === norm(dialect.bcp47);
    const quality = qualityOf(v);
    const novelty = isNovelty(v);
    const gender = classifyVoiceGender(v);

    // Priority: novelty last > exact dialect > gender match > quality tier.
    let score = exactDialect ? 100000 : 0;
    if (gender === this.studentGender) score += 10000;
    else if (gender === 'unknown') score += 1000; // unknown sits between matching and opposite gender
    score += qualityScore(quality);
    if (novelty) score -= 1000000;
    // Prefer local voices slightly, and keep the browser order as the final tiebreaker.
    if (v.localService) score += 5;
    if (v.default) score += 2;
    score -= index * 0.001;

    const region = (v.lang || '').replace(/_/g, '-');
    const tags = [novelty ? 'Novelty' : QUALITY_LABEL[quality]];
    if (gender !== 'unknown') tags.push(GENDER_LABEL[gender]);
    return {
      voice: v,
      quality,
      gender,
      exactDialect,
      novelty,
      score,
      label: cleanName(v.name) + ' (' + region + ' · ' + tags.join(' · ') + ')'
    };
  }

  /** All voices for the dialect's language, best first for the current student gender. */
  getVoicesForDialect(dialect: DialectOption): RankedVoice[] {
    const base = dialect.bcp47.split('-')[0].toLowerCase();
    return this.currentVoices()
      .map((v, i) => ({ v, i }))
      .filter(({ v }) => norm(v.lang).split('-')[0] === base)
      .map(({ v, i }) => this.rank(v, dialect, i))
      .sort((a, b) => b.score - a.score);
  }

  /** The voice Auto mode would choose. */
  getAutoVoice(dialect: DialectOption): RankedVoice | null {
    const ranked = this.getVoicesForDialect(dialect);
    return ranked.length ? ranked[0] : null;
  }


  /**
   * Suggests iOS Enhanced/Premium voices to download when the active dialect has no
   * high-quality voice matching the student's gender. Returns null when no notice is needed.
   */
  getVoiceRecommendation(dialect: DialectOption, gender: StudentGender = this.studentGender): VoiceRecommendation | null {
    if (!this.supported()) return null;
    const voices = this.currentVoices();
    if (!voices.length) return null; // voices not loaded yet (iOS loads them asynchronously)
    const prefs = dialect.voicePrefs.map(norm);
    const dialectVoices = this.getVoicesForDialect(dialect).filter(
      (r) => !r.novelty && (prefs.includes(norm(r.voice.lang)) || norm(r.voice.lang) === norm(dialect.bcp47))
    );
    const matching = dialectVoices.filter((r) => r.gender === gender);
    const highQuality = matching.some((r) => r.quality === 'premium' || r.quality === 'enhanced' || r.quality === 'natural');
    if (highQuality) return null;

    const g = gender === 'female' ? 'Female' : 'Male';
    const label = DIALECT_LABELS[dialect.id] || dialect.label;
    let reason: string;
    if (matching.length === 0) {
      reason = 'No ' + g + ' voice found for ' + label + '.';
    } else {
      reason = 'No ' + g + ' Enhanced or Premium voice found for ' + label + '.';
    }
    const rec = RECOMMENDED_IOS_VOICES[dialect.id];
    return {
      dialectId: dialect.id,
      gender,
      reason,
      voices: rec ? rec[gender] : [],
      dialectLabel: label
    };
  }

  /** Resolves the voice to use: saved choice if still installed, otherwise Auto. */
  resolveVoice(dialect: DialectOption, overrideURI?: string): { voice: SpeechSynthesisVoice | null; usedSaved: boolean } {
    const voices = this.currentVoices();
    const wanted = overrideURI !== undefined ? overrideURI : this.getVoicePref(dialect.id);
    if (wanted && wanted !== 'auto') {
      const saved = voices.find((v) => v.voiceURI === wanted);
      if (saved) return { voice: saved, usedSaved: true };
    }
    const auto = this.getAutoVoice(dialect);
    return { voice: auto ? auto.voice : null, usedSaved: false };
  }

  stop() {
    if (this.supported()) {
      window.speechSynthesis.cancel();
    }
    this.activeUtterance = null;
  }

  speak(text: string, dialect: DialectOption, rate = 1.0, onEnd?: () => void, overrideURI?: string): SpeechResult {
    if (!this.supported()) {
      onEnd?.();
      return { spoken: false, notice: 'Speech synthesis is not available in this browser.' };
    }
    this.stop();
    const utt = new SpeechSynthesisUtterance(text);
    const { voice } = this.resolveVoice(dialect, overrideURI);
    if (voice) {
      utt.voice = voice;
      utt.lang = voice.lang;
    } else {
      utt.lang = dialect.bcp47;
    }
    utt.rate = rate;
    utt.onend = () => {
      this.activeUtterance = null;
      onEnd?.();
    };
    utt.onerror = () => {
      this.activeUtterance = null;
      onEnd?.();
    };
    this.activeUtterance = utt;
    try {
      window.speechSynthesis.speak(utt);
      return {
        spoken: true,
        notice: voice ? undefined : 'Using system fallback voice (' + dialect.bcp47 + '). Install native voices in device settings for best pronunciation.'
      };
    } catch {
      onEnd?.();
      return { spoken: false, notice: 'Audio playback unavailable on this device.' };
    }
  }
}

export const speech = new SpeechManager();

export function hasSpeechRecognition(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as unknown as Record<string, unknown>;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function startRecognition(
  bcp47: string,
  onResult: (transcript: string) => void,
  onError: (msg: string) => void
): () => void {
  const w = window as unknown as Record<string, new () => {
    lang: string;
    interimResults: boolean;
    maxAlternatives: number;
    onresult: (e: { results: { [i: number]: { [j: number]: { transcript: string } } } }) => void;
    onerror: (e: { error: string }) => void;
    start: () => void;
    stop: () => void;
  }>;
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Ctor) {
    onError('Speech recognition is not supported in this browser.');
    return () => {};
  }
  const rec = new Ctor();
  rec.lang = bcp47;
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onresult = (e) => {
    const t = e.results?.[0]?.[0]?.transcript ?? '';
    onResult(t);
  };
  rec.onerror = (e) => {
    onError('Mic / recognition error: ' + e.error);
  };
  try {
    rec.start();
  } catch {
    onError('Could not start speech recognition.');
  }
  return () => {
    try { rec.stop(); } catch {}
  };
}

import { DialectOption } from '../types';
import { AUDIO_MANIFEST } from './audioManifest';
import { audioClipKey } from './sha256';
import { applyStudentGender, langOf } from './gender';
import { levenshtein, stripAccents } from './text';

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


/** Names of the built-in studio neural voices (pre-generated MP3 clips) per dialect and student gender. */
export const STUDIO_VOICES: Record<string, Record<StudentGender, { name: string; accent: string }>> = {
  'es-419': { male: { name: 'Jorge', accent: 'Mexican Spanish' }, female: { name: 'Dalia', accent: 'Mexican Spanish' } },
  'es-ES': { male: { name: '\u00c1lvaro', accent: 'Spain Spanish' }, female: { name: 'Elvira', accent: 'Spain Spanish' } },
  'de-DE': { male: { name: 'Conrad', accent: 'German' }, female: { name: 'Katja', accent: 'German' } },
  'pt-BR': { male: { name: 'Ant\u00f4nio', accent: 'Brazilian Portuguese' }, female: { name: 'Francisca', accent: 'Brazilian Portuguese' } },
  'pt-PT': { male: { name: 'Duarte', accent: 'European Portuguese' }, female: { name: 'Raquel', accent: 'European Portuguese' } },
  'fr-FR': { male: { name: 'Henri', accent: 'French (France)' }, female: { name: 'Denise', accent: 'French (France)' } },
  'fr-CA': { male: { name: 'Antoine', accent: 'Qu\u00e9bec French' }, female: { name: 'Sylvie', accent: 'Qu\u00e9bec French' } },
  'zh-CN': { male: { name: 'Yunxi', accent: 'Mandarin' }, female: { name: 'Xiaoxiao', accent: 'Mandarin' } }
};

/** e.g. "Jorge (Mexican Spanish \u00b7 Male)" */
export function studioVoiceLabel(dialectId: string, gender: StudentGender): string {
  const entry = STUDIO_VOICES[dialectId];
  if (!entry) return '';
  const v = entry[gender === 'female' ? 'female' : 'male'];
  return v.name + ' (' + v.accent + ' \u00b7 ' + (gender === 'female' ? 'Female' : 'Male') + ')';
}

class SpeechManager {
  private voices: SpeechSynthesisVoice[] = [];
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private activeAudio: HTMLAudioElement | null = null;
  private playToken = 0;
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

  private stopAudio() {
    const a = this.activeAudio;
    if (!a) return;
    this.activeAudio = null;
    a.onended = null;
    a.onerror = null;
    try { a.pause(); } catch {}
    try {
      a.removeAttribute('src');
      a.load();
    } catch {}
  }

  stop() {
    this.playToken++;
    this.stopAudio();
    if (this.supported()) {
      window.speechSynthesis.cancel();
    }
    this.activeUtterance = null;
  }

  /** True when the user explicitly chose a device voice for this dialect. */
  private hasExplicitDeviceVoice(dialect: DialectOption, overrideURI?: string): boolean {
    const wanted = overrideURI !== undefined ? overrideURI : this.getVoicePref(dialect.id);
    if (!wanted || wanted === 'auto' || wanted === 'studio') return false;
    return this.currentVoices().some((v) => v.voiceURI === wanted);
  }

  /** Manifest key of the studio clip for this text, or '' if none exists. */
  studioClipKey(text: string, dialect: DialectOption): string {
    const gender = this.studentGender;
    const spoken = applyStudentGender(text, gender, langOf(dialect.bcp47 || dialect.id));
    const key = audioClipKey(dialect.id, gender, spoken);
    return AUDIO_MANIFEST.has(key) ? key : '';
  }

  private playStudio(key: string, text: string, dialect: DialectOption, rate: number, onEnd: (() => void) | undefined, token: number): boolean {
    try {
      const audio = new Audio('./audio/' + key + '.mp3');
      audio.preload = 'auto';
      const a = audio as HTMLAudioElement & { webkitPreservesPitch?: boolean; mozPreservesPitch?: boolean };
      a.preservesPitch = true;
      a.webkitPreservesPitch = true;
      a.mozPreservesPitch = true;
      audio.playbackRate = rate;
      let finished = false;
      const finish = (failed: boolean) => {
        if (finished) return;
        finished = true;
        if (token !== this.playToken) return; // superseded by a newer speak/stop
        if (this.activeAudio === audio) this.activeAudio = null;
        if (failed && this.supported()) {
          // Clip unavailable (e.g. offline and not cached yet): fall back to the device voice.
          this.speakDevice(text, dialect, rate, onEnd);
          return;
        }
        onEnd?.();
      };
      audio.onended = () => finish(false);
      audio.onerror = () => finish(true);
      this.activeAudio = audio;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch((err: unknown) => {
          // play() interrupted by a newer clip is not a failure.
          const name = (err as { name?: string } | null)?.name;
          if (name === 'AbortError') return;
          finish(true);
        });
      }
      return true;
    } catch {
      return false;
    }
  }

  speak(text: string, dialect: DialectOption, rate = 1.0, onEnd?: () => void, overrideURI?: string): SpeechResult {
    this.stop();
    const token = this.playToken;
    // Default (Studio Neural) mode: play the built-in native neural MP3 when one exists for this text.
    if (typeof Audio !== 'undefined' && !this.hasExplicitDeviceVoice(dialect, overrideURI)) {
      const key = this.studioClipKey(text, dialect);
      if (key && this.playStudio(key, text, dialect, rate, onEnd, token)) {
        return { spoken: true };
      }
    }
    return this.speakDevice(text, dialect, rate, onEnd, overrideURI);
  }

  private speakDevice(text: string, dialect: DialectOption, rate = 1.0, onEnd?: () => void, overrideURI?: string): SpeechResult {
    if (!this.supported()) {
      onEnd?.();
      return { spoken: false, notice: 'Speech synthesis is not available in this browser.' };
    }
    const spokenText = applyStudentGender(text, this.studentGender, langOf(dialect.bcp47 || dialect.id));
    const utt = new SpeechSynthesisUtterance(spokenText);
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
        notice: voice ? undefined : 'Using your device\u2019s default voice (' + dialect.bcp47 + ').'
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

export interface SpokenWordMatch {
  word: string;
  status: 'match' | 'near' | 'miss';
}

export interface SpokenScoreResult {
  transcript: string;
  expected: string;
  score: number; // 0..100
  words: SpokenWordMatch[];
  passed: boolean;
}

function splitSpeechUnits(str: string): { display: string[]; folded: string[] } {
  const cleaned = str.replace(/[¿¡?!.,;:"'()\[\]—–\-。，！？、]/g, ' ').trim();
  if (!cleaned) return { display: [], folded: [] };
  const hasCjk = /[\u4e00-\u9fff]/.test(cleaned);
  if (hasCjk) {
    const chars = cleaned.replace(/\s+/g, '').split('');
    return { display: chars, folded: chars.map((c) => c.toLowerCase()) };
  }
  const display = cleaned.split(/\s+/).filter(Boolean);
  const folded = display.map((w) => stripAccents(w));
  return { display, folded };
}

function scoreSinglePhrase(transcript: string, expected: string): SpokenScoreResult {
  const exp = splitSpeechUnits(expected);
  const tr = splitSpeechUnits(transcript);
  if (exp.display.length === 0) {
    return { transcript, expected, score: 0, words: [], passed: false };
  }

  const used = new Set<number>();
  const words: SpokenWordMatch[] = [];
  let points = 0;

  for (let i = 0; i < exp.display.length; i++) {
    const ew = exp.folded[i];
    // 1. Exact folded match
    let matchedIdx = -1;
    for (let j = 0; j < tr.folded.length; j++) {
      if (!used.has(j) && tr.folded[j] === ew) {
        matchedIdx = j;
        break;
      }
    }
    if (matchedIdx >= 0) {
      used.add(matchedIdx);
      words.push({ word: exp.display[i], status: 'match' });
      points += 1;
      continue;
    }

    // 2. Fuzzy near-match (Levenshtein <= 1 on words >= 4 chars, or <= 2 on words >= 8 chars)
    const maxDist = ew.length >= 8 ? 2 : ew.length >= 4 ? 1 : 0;
    let nearIdx = -1;
    if (maxDist > 0) {
      for (let j = 0; j < tr.folded.length; j++) {
        if (!used.has(j) && levenshtein(tr.folded[j], ew) <= maxDist) {
          nearIdx = j;
          break;
        }
      }
    }
    if (nearIdx >= 0) {
      used.add(nearIdx);
      words.push({ word: exp.display[i], status: 'near' });
      points += 0.7;
    } else {
      words.push({ word: exp.display[i], status: 'miss' });
    }
  }

  const score = Math.round((points / exp.display.length) * 100);
  return {
    transcript,
    expected,
    score,
    words,
    passed: score >= 65
  };
}

/**
 * Scores a spoken transcript word-by-word against the expected phrase (and any accepted variants),
 * returning the best match with per-word status ('match' | 'near' | 'miss') and 0..100 score.
 */
export function scoreSpokenPhrase(
  transcript: string,
  expected: string,
  acceptedAnswers: string[] = []
): SpokenScoreResult {
  const candidates = [expected, ...acceptedAnswers].filter((c) => typeof c === 'string' && c.trim().length > 0);
  if (!candidates.length) {
    return { transcript, expected, score: 0, words: [], passed: false };
  }
  let best = scoreSinglePhrase(transcript, candidates[0]);
  for (let i = 1; i < candidates.length; i++) {
    const res = scoreSinglePhrase(transcript, candidates[i]);
    if (res.score > best.score) best = res;
  }
  return best;
}

export interface RecognitionOptions {
  onInterim?: (transcript: string) => void;
  onEnd?: () => void;
}

function friendlySpeechError(code: string): string {
  switch (code) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'Microphone access was blocked. Allow microphone permission in your browser settings to use voice practice.';
    case 'no-speech':
      return 'No speech was heard. Tap the mic and try speaking clearly.';
    case 'audio-capture':
      return 'No microphone was detected on this device.';
    case 'network':
      return 'Speech recognition needs a network connection in this browser.';
    default:
      return 'Speech recognition could not complete (' + code + '). You can try again or continue without voice.';
  }
}

export function startRecognition(
  bcp47: string,
  onResult: (transcript: string) => void,
  onError: (msg: string) => void,
  options?: RecognitionOptions
): () => void {
  const w = window as unknown as Record<string, new () => {
    lang: string;
    interimResults: boolean;
    maxAlternatives: number;
    continuous: boolean;
    onresult: (e: {
      results: {
        length: number;
        [i: number]: { isFinal?: boolean; [j: number]: { transcript: string } };
      };
    }) => void;
    onerror: (e: { error: string }) => void;
    onend: () => void;
    start: () => void;
    stop: () => void;
  }>;
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Ctor) {
    onError('Speech recognition is not supported in this browser. Try Safari or Chrome on your phone, or continue with text.');
    options?.onEnd?.();
    return () => {};
  }
  const rec = new Ctor();
  rec.lang = bcp47;
  rec.interimResults = Boolean(options?.onInterim);
  rec.maxAlternatives = 1;
  rec.continuous = false;
  let delivered = false;
  let latestTranscript = '';

  rec.onresult = (e) => {
    let combined = '';
    let isFinal = false;
    for (let i = 0; i < e.results.length; i++) {
      const piece = e.results[i]?.[0]?.transcript ?? '';
      combined += (combined ? ' ' : '') + piece;
      if (e.results[i]?.isFinal) isFinal = true;
    }
    latestTranscript = combined.trim();
    if (isFinal && latestTranscript) {
      delivered = true;
      onResult(latestTranscript);
    } else if (options?.onInterim && latestTranscript) {
      options.onInterim(latestTranscript);
    }
  };
  rec.onerror = (e) => {
    if (e.error === 'aborted') return;
    onError(friendlySpeechError(e.error));
  };
  rec.onend = () => {
    if (!delivered && latestTranscript) {
      delivered = true;
      onResult(latestTranscript);
    }
    options?.onEnd?.();
  };
  try {
    rec.start();
  } catch {
    onError('Could not start speech recognition.');
    options?.onEnd?.();
  }
  return () => {
    try { rec.stop(); } catch {}
  };
}

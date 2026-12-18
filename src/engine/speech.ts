import { DialectOption } from '../types';

export interface SpeechResult {
  spoken: boolean;
  notice?: string;
}

export type VoiceQuality = 'premium' | 'enhanced' | 'natural' | 'standard';

export interface RankedVoice {
  voice: SpeechSynthesisVoice;
  label: string;
  quality: VoiceQuality;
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

const norm = (s: string) => (s || '').toLowerCase().replace(/_/g, '-');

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

class SpeechManager {
  private voices: SpeechSynthesisVoice[] = [];
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private voiceByDialect: Record<string, string> = {};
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
    let score = exactDialect ? 1000 : 100;
    score += qualityScore(quality);
    if (novelty) score -= 5000;
    // Prefer local voices slightly, and keep the browser order as the final tiebreaker.
    if (v.localService) score += 5;
    if (v.default) score += 2;
    score -= index * 0.001;
    const region = (v.lang || '').replace(/_/g, '-');
    return {
      voice: v,
      quality,
      exactDialect,
      novelty,
      score,
      label: cleanName(v.name) + ' (' + region + ' · ' + (novelty ? 'Novelty' : QUALITY_LABEL[quality]) + ')'
    };
  }

  /** All voices for the dialect's language, best first (exact dialect and higher quality first). */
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

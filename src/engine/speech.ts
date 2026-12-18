import { DialectOption } from '../types';

export interface SpeechResult {
  spoken: boolean;
  notice?: string;
}

class SpeechManager {
  private voices: SpeechSynthesisVoice[] = [];
  private activeUtterance: SpeechSynthesisUtterance | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const load = () => {
        this.voices = window.speechSynthesis.getVoices();
      };
      load();
      window.speechSynthesis.onvoiceschanged = load;
    }
  }

  private pickVoice(dialect: DialectOption): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    if (!this.voices.length) this.voices = window.speechSynthesis.getVoices();
    if (!this.voices.length) return null;

    // 1. Exact preferred voice name or locale match
    for (const pref of dialect.voicePrefs) {
      const exact = this.voices.find((v) => v.lang.toLowerCase() === pref.toLowerCase());
      if (exact) return exact;
    }
    // 2. Prefix match (e.g. es-MX or es)
    const base = dialect.bcp47.split('-')[0].toLowerCase();
    const sameLang = this.voices.find((v) => v.lang.toLowerCase().startsWith(base));
    return sameLang || null;
  }

  stop() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.activeUtterance = null;
  }

  speak(text: string, dialect: DialectOption, rate = 1.0, onEnd?: () => void): SpeechResult {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onEnd?.();
      return { spoken: false, notice: 'Speech synthesis is not available in this browser.' };
    }
    this.stop();
    const utt = new SpeechSynthesisUtterance(text);
    const voice = this.pickVoice(dialect);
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
        notice: voice ? undefined : `Using system fallback voice (${dialect.bcp47}). Install native voices in device settings for best pronunciation.`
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
    onError(`Mic / recognition error: ${e.error}`);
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

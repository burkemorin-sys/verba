// Subtle synthesized UI sound effects (Web Audio API, no audio files).
// Independent of spoken audio; can be muted via Settings > Sound Effects.

type Listener = () => void;

let enabled = true;
let ctx: AudioContext | null = null;
let master: GainNode | null = null;

// Answer-combo streak shared across Review, Lessons and Lab drills.
let combo = 0;
const comboListeners = new Set<Listener>();

export function setSfxEnabled(on: boolean): void {
  enabled = on;
}

export function isSfxEnabled(): boolean {
  return enabled;
}

export function getCombo(): number {
  return combo;
}

export function subscribeCombo(fn: Listener): () => void {
  comboListeners.add(fn);
  return () => comboListeners.delete(fn);
}

function setCombo(n: number): void {
  if (n === combo) return;
  combo = n;
  comboListeners.forEach((fn) => fn());
}

export function resetCombo(): void {
  setCombo(0);
}

function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.9;
      // Gentle limiter so layered notes never clip.
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.knee.value = 12;
      comp.ratio.value = 6;
      comp.attack.value = 0.003;
      comp.release.value = 0.15;
      master.connect(comp);
      comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

interface ToneOpts {
  freq: number;
  at?: number; // seconds from now
  dur?: number;
  gain?: number;
  type?: OscillatorType;
  glideTo?: number;
  attack?: number;
}

function tone(c: AudioContext, o: ToneOpts): void {
  if (!master) return;
  const t0 = c.currentTime + (o.at || 0);
  const dur = o.dur ?? 0.25;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = o.type || 'sine';
  osc.frequency.setValueAtTime(o.freq, t0);
  if (o.glideTo) osc.frequency.exponentialRampToValueAtTime(o.glideTo, t0 + dur);
  const peak = o.gain ?? 0.12;
  const attack = o.attack ?? 0.006;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

const PENTA = [0, 2, 4, 7, 9, 12, 14, 16]; // major pentatonic steps

/** Crisp soft chime; pitch rises gently with the current combo. */
export function playCorrect(): void {
  const next = combo + 1;
  setCombo(next);
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  const step = PENTA[Math.min(next - 1, PENTA.length - 1)];
  const f = 659.25 * Math.pow(2, step / 12); // E5 upward
  tone(c, { freq: f, dur: 0.28, gain: 0.11, type: 'sine' });
  tone(c, { freq: f * 2, dur: 0.16, gain: 0.03, type: 'triangle', at: 0.005 });
  if (next >= 3) tone(c, { freq: f * 1.5, at: 0.07, dur: 0.26, gain: 0.06, type: 'sine' });
}

/** Gentle muted low thud for wrong answers / Again. */
export function playWrong(): void {
  setCombo(0);
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  tone(c, { freq: 150, glideTo: 92, dur: 0.2, gain: 0.13, type: 'sine', attack: 0.004 });
  tone(c, { freq: 300, glideTo: 200, dur: 0.08, gain: 0.025, type: 'triangle' });
}

/** Soft neutral tick (e.g. "Hard": recalled, but not counted toward the combo). */
export function playNeutral(): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  tone(c, { freq: 440, dur: 0.12, gain: 0.05, type: 'sine' });
}

/** Bright celebratory fanfare / burst. */
export function playFanfare(): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  // Burst: short filtered noise pop
  try {
    if (master) {
      const len = Math.floor(c.sampleRate * 0.18);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
      const src = c.createBufferSource();
      src.buffer = buf;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1800;
      bp.Q.value = 0.7;
      const g = c.createGain();
      g.gain.value = 0.16;
      src.connect(bp);
      bp.connect(g);
      g.connect(master);
      src.start();
    }
  } catch {
    /* ignore */
  }
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((f, i) => {
    tone(c, { freq: f, at: 0.06 + i * 0.1, dur: i === notes.length - 1 ? 0.9 : 0.32, gain: 0.1, type: 'triangle' });
    tone(c, { freq: f * 2, at: 0.06 + i * 0.1, dur: 0.2, gain: 0.025, type: 'sine' });
  });
  // shimmering chord tail
  [523.25, 659.25, 783.99].forEach((f) => tone(c, { freq: f, at: 0.46, dur: 1.1, gain: 0.045, type: 'sine', attack: 0.03 }));
}

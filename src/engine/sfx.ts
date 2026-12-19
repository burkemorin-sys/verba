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

// ---------- Arcade Game Sound Effects (respect Settings > Sound Effects) ----------

function noiseBurst(c: AudioContext, dur: number, freq: number, q: number, peak: number, at = 0): void {
  if (!master) return;
  try {
    const t0 = c.currentTime + at;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);
    }
    const src = c.createBufferSource();
    src.buffer = buf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(freq, t0);
    bp.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(peak, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(bp);
    bp.connect(g);
    g.connect(master);
    src.start(t0);
  } catch {
    /* ignore */
  }
}

/** Missile launch / laser zap whoosh. */
export function playLaserLaunch(): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  tone(c, { freq: 320, glideTo: 1180, dur: 0.14, gain: 0.08, type: 'sawtooth', attack: 0.004 });
  noiseBurst(c, 0.12, 2200, 1.4, 0.07);
}

/** Punchy arcade explosion pop. */
export function playExplosion(): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  tone(c, { freq: 140, glideTo: 42, dur: 0.24, gain: 0.16, type: 'triangle', attack: 0.003 });
  noiseBurst(c, 0.22, 680, 0.7, 0.15);
}

/** Heavy thud when an enemy missile or invader hits your base. */
export function playFortHit(): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  tone(c, { freq: 110, glideTo: 36, dur: 0.34, gain: 0.0560, type: 'sawtooth', attack: 0.003 });
  noiseBurst(c, 0.28, 340, 0.6, 0.0504);
}

/** Sparkling 5-in-a-row Words Mastered chime! */
export function playMasteredChime(): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  const notes = [587.33, 739.99, 880, 1174.66, 1479.98];
  notes.forEach((f, i) => {
    tone(c, { freq: f, at: i * 0.06, dur: i === notes.length - 1 ? 0.55 : 0.2, gain: 0.09, type: 'sine', attack: 0.004 });
  });
}

/** Short celebratory wave-clear fanfare. */
export function playWaveClear(): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  [440, 554.37, 659.25, 880].forEach((f, i) => {
    tone(c, { freq: f, at: i * 0.075, dur: i === 3 ? 0.45 : 0.18, gain: 0.0252, type: 'triangle', attack: 0.005 });
  });
}

/** Punchier filtered-noise whoosh as an interceptor launches. */
export function playInterceptorWhoosh(): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  tone(c, { freq: 320, glideTo: 1400, dur: 0.16, gain: 0.0196, type: 'sawtooth', attack: 0.004 });
  noiseBurst(c, 0.2, 2600, 0.9, 0.0308);
  noiseBurst(c, 0.12, 900, 1.2, 0.0168, 0.03);
}

/** Layered bass boom + crackle for a mid-air intercept. */
export function playBigExplosion(): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  tone(c, { freq: 160, glideTo: 38, dur: 0.38, gain: 0.0616, type: 'sine', attack: 0.002 });
  tone(c, { freq: 90, glideTo: 30, dur: 0.5, gain: 0.0392, type: 'triangle', attack: 0.004 });
  noiseBurst(c, 0.3, 900, 0.6, 0.0504);
  for (let i = 0; i < 5; i++) noiseBurst(c, 0.035, 3200 + i * 400, 2.5, 0.0168, 0.05 + i * 0.045 + Math.random() * 0.02);
}

/** Rising combo chime; pitch climbs with the combo count. */
export function playComboChime(comboCount: number): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  const step = PENTA[Math.min(Math.max(0, comboCount - 1), PENTA.length - 1)];
  const f = 523.25 * Math.pow(2, step / 12);
  tone(c, { freq: f, dur: 0.14, gain: 0.0224, type: 'triangle', attack: 0.003 });
  tone(c, { freq: f * 1.5, at: 0.06, dur: 0.2, gain: 0.0168, type: 'sine', attack: 0.003 });
}

/** Shimmering shield-repair sweep on wave clear. */
export function playRepairShimmer(): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  [880, 1108.73, 1318.51, 1760, 2217.46].forEach((f, i) => {
    tone(c, { freq: f, at: i * 0.05, dur: 0.35, gain: 0.0140, type: 'sine', attack: 0.01 });
  });
  noiseBurst(c, 0.4, 5200, 3, 0.0098);
}

/** Triumphant mastery fanfare for a 5-in-a-row word. */
export function playMasteryFanfare(): void {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
  notes.forEach((f, i) => {
    tone(c, { freq: f, at: i * 0.07, dur: i === notes.length - 1 ? 0.7 : 0.2, gain: 0.0280, type: 'triangle', attack: 0.004 });
    tone(c, { freq: f * 2, at: i * 0.07, dur: 0.14, gain: 0.0070, type: 'sine' });
  });
  [523.25, 659.25, 783.99, 1046.5].forEach((f) => tone(c, { freq: f, at: 0.36, dur: 0.9, gain: 0.0098, type: 'sine', attack: 0.04 }));
}

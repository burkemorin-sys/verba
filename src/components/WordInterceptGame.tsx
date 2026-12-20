import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppSettings, CEFRLevel, DialectOption, LanguagePack, LanguageProgress } from '../types';
import {
  MASTERY_STREAK_TARGET,
  VocabItem,
  extractVocabPool,
  filterVocabPool,
  getAvailableLevels,
  countGameMasteredWords,
  getWordStreak,
  normalizeVocabKey,
  pickDistinctVocab
} from '../engine/vocabGames';
import {
  playFortHit,
  playInterceptorWhoosh,
  playBigExplosion,
  playComboChime,
  playMasteryFanfare,
  playRepairShimmer,
  playWaveClear,
  playWrong
} from '../engine/sfx';
import { speech } from '../engine/speech';
import { IconChevronLeft, IconVolume } from './Icons';

interface Props {
  pack: LanguagePack;
  dialect: DialectOption;
  settings: AppSettings;
  progress: LanguageProgress;
  onRecordAnswer: (item: VocabItem, correct: boolean) => { streak: number; justMastered: boolean };
  onRecordScore: (score: number, wave: number) => void;
  onLevelChange?: (level: CEFRLevel | 'ALL') => void;
  onBack: () => void;
}

interface IncomingMissile {
  uid: number;
  item: VocabItem;
  startX: number;
  startY: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  fortIdx: number;
  speed: number; // progress per second (0..1)
  t: number; // 0..1 along path
  intercepted: boolean;
}

interface Interceptor {
  uid: number;
  startX: number;
  startY: number;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  t: number;
  duration: number;
  color: string;
  targetMissileUid: number;
  popupText: string;
  popupSub?: string;
  isMastered: boolean;
  fortIdx: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  drag?: number; // velocity damping per second
  gravity?: number;
  smoke?: boolean; // soft expanding puff
  grow?: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  speed: number;
  width: number;
  color: string;
}

interface Flash {
  x: number;
  y: number;
  radius: number;
  life: number;
  maxLife: number;
  color: string;
}

interface FloatingText {
  x: number;
  y: number;
  vy: number;
  text: string;
  sub?: string;
  life: number;
  maxLife: number;
  color: string;
}

function pulse01(t: number, seed: number): number {
  return 0.5 + 0.5 * Math.sin(t * 9 + seed);
}

const FORT_POSITIONS = [0.15, 0.38, 0.62, 0.85];
const INTERCEPTS_PER_WAVE = 10;

export const WordInterceptGame: React.FC<Props> = ({
  pack,
  dialect,
  settings,
  progress,
  onRecordAnswer,
  onRecordScore,
  onLevelChange,
  onBack
}) => {
  const fullPool = useMemo(() => extractVocabPool(pack, dialect.id), [pack, dialect.id]);
  const availableLevels = useMemo(() => getAvailableLevels(fullPool), [fullPool]);

  const resolveSavedLevel = (saved: CEFRLevel | 'ALL' | undefined, levels: CEFRLevel[]): CEFRLevel | 'ALL' => {
    if (saved === 'ALL') return 'ALL';
    if (saved && levels.includes(saved)) return saved;
    // Nothing chosen yet: start at the learner's current level (A1 for beginners) instead of 'All'.
    const current: CEFRLevel = progress.placedLevel || 'A1';
    return levels.includes(current) ? current : levels[0] || 'ALL';
  };
  const [levelFilter, setLevelFilterState] = useState<CEFRLevel | 'ALL'>(() =>
    resolveSavedLevel(progress.interceptLevel, getAvailableLevels(extractVocabPool(pack, dialect.id)))
  );
  const chooseLevel = (lv: CEFRLevel | 'ALL') => {
    setLevelFilterState(lv);
    onLevelChange?.(lv);
  };
  // Restore the saved level when switching languages while the game stays mounted.
  const savedLevel = progress.interceptLevel;
  useEffect(() => {
    setLevelFilterState(resolveSavedLevel(savedLevel, availableLevels));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pack.meta.id]);
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [paused, setPaused] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const [score, setScore] = useState(0);
  const [wave, setWave] = useState(1);
  const [combo, setCombo] = useState(0);
  const [fortHp, setFortHp] = useState<number[]>([2, 2, 2, 2]);
  const [sessionMastered, setSessionMastered] = useState(0);
  const [waveIntercepts, setWaveIntercepts] = useState(0);
  const [options, setOptions] = useState<VocabItem[]>([]);
  const [wrongOptId, setWrongOptId] = useState<string | null>(null);
  const [masteredToast, setMasteredToast] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const activePool = useMemo(
    () => filterVocabPool(fullPool, progress, levelFilter, unmasteredOnly),
    [fullPool, progress, levelFilter, unmasteredOnly]
  );

  const poolRef = useRef<VocabItem[]>(activePool);
  poolRef.current = activePool;
  const progressRef = useRef<LanguageProgress>(progress);
  progressRef.current = progress;
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const gameOverRef = useRef(gameOver);
  gameOverRef.current = gameOver;
  const voiceRef = useRef(voiceOn);
  voiceRef.current = voiceOn;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const uidRef = useRef(1);

  // Mutable simulation state for 60fps canvas loop
  const simRef = useRef({
    missiles: [] as IncomingMissile[],
    interceptors: [] as Interceptor[],
    particles: [] as Particle[],
    shockwaves: [] as Shockwave[],
    flashes: [] as Flash[],
    turretAngle: [-Math.PI / 2, -Math.PI / 2, -Math.PI / 2, -Math.PI / 2] as number[],
    muzzle: [0, 0, 0, 0] as number[],
    fortSmokeTimer: 0,
    shakeMag: 6,
    redFlash: 0,
    goldFlash: 0,
    repairBeam: null as null | { fortIdx: number; life: number },
    trailTimer: 0,
    popups: [] as FloatingText[],
    forts: [2, 2, 2, 2] as number[],
    wave: 1,
    score: 0,
    combo: 0,
    waveIntercepts: 0,
    spawnTimer: 0.4,
    shakeTime: 0,
    radarAngle: 0,
    stars: Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.7,
      r: 0.4 + Math.pow(Math.random(), 2.2) * 1.9,
      tw: Math.random() * Math.PI * 2,
      warm: Math.random() < 0.18
    })),
    skyline: Array.from({ length: 26 }, (_, i) => ({
      x: i / 26 + Math.random() * 0.012,
      w: 0.018 + Math.random() * 0.024,
      h: 6 + Math.random() * 20,
      lights: Array.from({ length: 6 }, () => Math.random() < 0.55)
    }))
  });

  // Current 6 choice buttons (kept in a ref so spawn/elimination logic can update them synchronously).
  const optionsRef = useRef<VocabItem[]>([]);
  const commitOptions = (next: VocabItem[]) => {
    optionsRef.current = next;
    setOptions(next);
  };

  const activeAnswerKeys = () => {
    const sim = simRef.current;
    return new Set(sim.missiles.filter((m) => !m.intercepted).map((m) => normalizeVocabKey(m.item.english)));
  };

  /** Elimination / reset: rebuild all 6 buttons (remaining active answers + fresh distractors) and shuffle. */
  const syncOptions = useCallback(() => {
    const sim = simRef.current;
    const active = sim.missiles.filter((m) => !m.intercepted);
    const chosen: VocabItem[] = [];
    const usedIds = new Set<string>();
    const usedEn = new Set<string>();

    const sorted = [...active].sort((a, b) => b.t - a.t);
    for (const m of sorted) {
      if (chosen.length >= 6) break;
      const enKey = normalizeVocabKey(m.item.english);
      if (!usedEn.has(enKey)) {
        usedIds.add(m.item.id);
        usedEn.add(enKey);
        chosen.push(m.item);
      }
    }

    if (chosen.length < 6) {
      const extra = pickDistinctVocab(poolRef.current, 6 - chosen.length, usedIds, usedEn);
      chosen.push(...extra);
    }

    // Fisher-Yates shuffle (only ever called on elimination, reset, or level change)
    for (let i = chosen.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chosen[i], chosen[j]] = [chosen[j], chosen[i]];
    }

    optionsRef.current = chosen;
    setOptions(chosen);
  }, []);

  /**
   * New missile spawned while words are falling: never move existing buttons.
   * If its translation isn't shown yet, swap it into ONE distractor slot in place.
   */
  const ensureOptionForSpawn = (item: VocabItem) => {
    const current = optionsRef.current;
    const key = normalizeVocabKey(item.english);
    if (current.length < 6) {
      syncOptions();
      return;
    }
    if (current.some((o) => normalizeVocabKey(o.english) === key)) return;
    const activeKeys = activeAnswerKeys();
    const distractorSlots = current
      .map((o, idx) => ({ idx, key: normalizeVocabKey(o.english) }))
      .filter((s) => !activeKeys.has(s.key))
      .map((s) => s.idx);
    if (distractorSlots.length === 0) return;
    const slot = distractorSlots[Math.floor(Math.random() * distractorSlots.length)];
    const next = [...current];
    next[slot] = item;
    commitOptions(next);
  };

  const spawnMissile = useCallback((width: number, height: number) => {
    const sim = simRef.current;
    const aliveForts = sim.forts
      .map((hp, i) => ({ hp, i }))
      .filter((f) => f.hp > 0);
    if (aliveForts.length === 0) return;

    const active = sim.missiles.filter((m) => !m.intercepted);
    const maxConcurrent = Math.min(4, 2 + Math.floor((sim.wave - 1) / 2));
    if (active.length >= maxConcurrent) return;

    const usedIds = new Set(active.map((m) => m.item.id));
    const usedEn = new Set(active.map((m) => normalizeVocabKey(m.item.english)));
    // Prefer (when available) a word whose translation already sits in a distractor button,
    // so spawning never has to change any button at all.
    const shownKeys = new Set(optionsRef.current.map((o) => normalizeVocabKey(o.english)));
    const distractorShown = poolRef.current.filter(
      (wd) =>
        shownKeys.has(normalizeVocabKey(wd.english)) &&
        !usedIds.has(wd.id) &&
        !usedEn.has(normalizeVocabKey(wd.english))
    );
    let item: VocabItem;
    if (distractorShown.length > 0 && Math.random() < 0.5) {
      item = distractorShown[Math.floor(Math.random() * distractorShown.length)];
    } else {
      const picks = pickDistinctVocab(poolRef.current, 1, usedIds, usedEn);
      if (picks.length === 0) return;
      item = picks[0];
    }

    const fort = aliveForts[Math.floor(Math.random() * aliveForts.length)];
    const startX = width * (0.14 + Math.random() * 0.72);
    const startY = -12;
    const targetX = width * FORT_POSITIONS[fort.i];
    const targetY = height - 30;
    // Comfortable arcade descent speed: ~14s on Wave 1, gently speeding up per wave
    const baseSpeed = 0.068 + Math.min(0.065, (sim.wave - 1) * 0.009);
    const speed = baseSpeed * (0.9 + Math.random() * 0.22);

    sim.missiles.push({
      uid: uidRef.current++,
      item,
      startX,
      startY,
      x: startX,
      y: startY,
      targetX,
      targetY,
      fortIdx: fort.i,
      speed,
      t: 0.04,
      intercepted: false
    });
    ensureOptionForSpawn(item);
  }, [syncOptions]);

  const spawnExplosion = (x: number, y: number, color: string, count = 30, heavy = false) => {
    const sim = simRef.current;
    const palette = heavy
      ? ['#FF4D5A', '#FB923C', '#FDE68A', '#FFFFFF', '#F97316']
      : [color, '#FFD166', '#FFFFFF', '#FDBA74', '#7DD3FC'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const spd = (heavy ? 70 : 55) + Math.random() * (heavy ? 210 : 170);
      sim.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        life: 0,
        maxLife: 0.4 + Math.random() * 0.45,
        size: 1.6 + Math.random() * (heavy ? 3.6 : 3),
        color: palette[i % palette.length],
        drag: 2.2,
        gravity: 110
      });
    }
    // lingering smoke puffs
    for (let i = 0; i < (heavy ? 7 : 4); i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 12 + Math.random() * 30;
      sim.particles.push({
        x: x + Math.cos(ang) * 4,
        y: y + Math.sin(ang) * 4,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 18,
        life: 0,
        maxLife: 0.7 + Math.random() * 0.5,
        size: 5 + Math.random() * 5,
        color: heavy ? 'rgba(90, 70, 70, 0.55)' : 'rgba(170, 190, 220, 0.4)',
        drag: 1.6,
        gravity: -12,
        smoke: true,
        grow: 14
      });
    }
    if (heavy) {
      // debris chunks
      for (let i = 0; i < 9; i++) {
        const ang = -Math.PI + Math.random() * Math.PI;
        const spd = 60 + Math.random() * 120;
        sim.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0,
          maxLife: 0.6 + Math.random() * 0.3,
          size: 2.2 + Math.random() * 2.4,
          color: i % 2 ? '#64748B' : '#334155',
          drag: 0.6,
          gravity: 320
        });
      }
    }
    sim.shockwaves.push({ x, y, radius: 4, maxRadius: heavy ? 62 : 50, life: 0, speed: 1.7, width: 3, color: heavy ? '#FCA5A5' : '#FDE68A' });
    sim.shockwaves.push({ x, y, radius: 2, maxRadius: heavy ? 44 : 34, life: -0.18, speed: 1.7, width: 1.8, color: heavy ? '#FB923C' : color });
    sim.flashes.push({ x, y, radius: heavy ? 38 : 26, life: 0, maxLife: heavy ? 0.28 : 0.22, color: heavy ? '#FDBA74' : '#FFF7D6' });
  };

  const resetGame = useCallback(() => {
    const sim = simRef.current;
    sim.missiles = [];
    sim.interceptors = [];
    sim.particles = [];
    sim.shockwaves = [];
    sim.flashes = [];
    sim.popups = [];
    sim.redFlash = 0;
    sim.goldFlash = 0;
    sim.repairBeam = null;
    sim.muzzle = [0, 0, 0, 0];
    sim.forts = [2, 2, 2, 2];
    sim.wave = 1;
    sim.score = 0;
    sim.combo = 0;
    sim.waveIntercepts = 0;
    sim.spawnTimer = 0.2;
    sim.shakeTime = 0;
    setScore(0);
    setWave(1);
    setCombo(0);
    setFortHp([2, 2, 2, 2]);
    setSessionMastered(0);
    setWaveIntercepts(0);
    setGameOver(false);
    setPaused(false);
    setStatusBanner(null);
    setMasteredToast(null);
    optionsRef.current = [];
    const canvas = canvasRef.current;
    const w = canvas ? canvas.clientWidth || 358 : 358;
    const h = canvas ? canvas.clientHeight || 295 : 295;
    spawnMissile(w, h);
    spawnMissile(w, h);
  }, [spawnMissile]);

  // Reset when language changes
  useEffect(() => {
    resetGame();
  }, [pack.meta.id, resetGame]);

  // Level / unmastered filter change = explicit user action: rebuild choices once.
  const filterKeyRef = useRef(`${levelFilter}|${unmasteredOnly}`);
  useEffect(() => {
    const key = `${levelFilter}|${unmasteredOnly}`;
    if (filterKeyRef.current === key) return;
    filterKeyRef.current = key;
    syncOptions();
  }, [levelFilter, unmasteredOnly, syncOptions]);

  // Main animation loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = canvas.clientWidth || 358;
        const h = canvas.clientHeight || 295;
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          const sim = simRef.current;
          if (!pausedRef.current && !gameOverRef.current) {
            sim.radarAngle = (sim.radarAngle + dt * 0.9) % (Math.PI * 2);
            if (sim.shakeTime > 0) sim.shakeTime = Math.max(0, sim.shakeTime - dt);

            // Spawn timer
            sim.spawnTimer -= dt;
            const activeCount = sim.missiles.filter((m) => !m.intercepted).length;
            if (sim.spawnTimer <= 0 || activeCount === 0) {
              spawnMissile(w, h);
              const interval = Math.max(1.4, 3.1 - (sim.wave - 1) * 0.22);
              sim.spawnTimer = interval;
            }

            // Update incoming missiles
            let missilesChanged = false;
            const remainingMissiles: IncomingMissile[] = [];
            for (const m of sim.missiles) {
              if (!m.intercepted) {
                m.t += m.speed * dt;
                m.x = m.startX + (m.targetX - m.startX) * m.t;
                m.y = m.startY + (m.targetY - m.startY) * m.t;
                if (m.t >= 1) {
                  // Impact on fort!
                  missilesChanged = true;
                  sim.forts[m.fortIdx] = Math.max(0, sim.forts[m.fortIdx] - 1);
                  sim.combo = 0;
                  sim.shakeTime = 0.5;
                  sim.shakeMag = 16;
                  sim.redFlash = 0.45;
                  spawnExplosion(m.targetX, m.targetY - 6, '#FF4D5A', 36, true);
                  playFortHit();
                  onRecordAnswer(m.item, false);
                  setCombo(0);
                  setFortHp([...sim.forts]);
                  sim.popups.push({
                    x: m.targetX,
                    y: m.targetY - 24,
                    vy: -32,
                    text: 'FORT HIT!',
                    sub: m.item.target + ' = ' + m.item.english,
                    life: 0,
                    maxLife: 1.4,
                    color: '#FF6B7A'
                  });
                  if (sim.forts.every((hp) => hp <= 0)) {
                    gameOverRef.current = true;
                    setGameOver(true);
                    onRecordScore(sim.score, sim.wave);
                  }
                  continue;
                }
              }
              remainingMissiles.push(m);
            }
            sim.missiles = remainingMissiles;
            if (missilesChanged) syncOptions();

            // Update interceptors
            const remainingInterceptors: Interceptor[] = [];
            for (const ic of sim.interceptors) {
              ic.t += dt / ic.duration;
              ic.x = ic.startX + (ic.targetX - ic.startX) * Math.min(1, ic.t);
              ic.y = ic.startY + (ic.targetY - ic.startY) * Math.min(1, ic.t);
              if (ic.t >= 1) {
                // Remove intercepted missile and trigger explosion
                sim.missiles = sim.missiles.filter((m) => m.uid !== ic.targetMissileUid);
                spawnExplosion(ic.targetX, ic.targetY, ic.isMastered ? '#FFD166' : '#38BDF8', ic.isMastered ? 36 : 30);
                sim.shakeTime = Math.max(sim.shakeTime, ic.isMastered ? 0.22 : 0.14);
                if (sim.shakeMag < 12 || sim.shakeTime <= 0.22) sim.shakeMag = ic.isMastered ? 9 : 6;
                if (ic.isMastered) playMasteryFanfare();
                else {
                  playBigExplosion();
                  if (sim.combo >= 2) playComboChime(sim.combo);
                }
                sim.popups.push({
                  x: Math.max(40, Math.min(w - 40, ic.targetX)),
                  y: ic.targetY + 30,
                  vy: -36,
                  text: ic.popupText,
                  sub: ic.popupSub,
                  life: 0,
                  maxLife: ic.isMastered ? 1.5 : 1.0,
                  color: ic.isMastered ? '#FFD166' : '#7DD3FC'
                });
              } else {
                remainingInterceptors.push(ic);
              }
            }
            sim.interceptors = remainingInterceptors;

            // Decay cinematic timers
            sim.redFlash = Math.max(0, sim.redFlash - dt);
            sim.goldFlash = Math.max(0, sim.goldFlash - dt);
            for (let f = 0; f < 4; f++) sim.muzzle[f] = Math.max(0, sim.muzzle[f] - dt * 7);
            if (sim.repairBeam) {
              sim.repairBeam.life += dt;
              if (sim.repairBeam.life > 1.3) sim.repairBeam = null;
            }

            // Turrets swivel toward the nearest threat (or back to vertical)
            for (let f = 0; f < 4; f++) {
              const fx = w * FORT_POSITIONS[f];
              const fy = h - 30;
              let desired = -Math.PI / 2;
              if (sim.forts[f] > 0) {
                let best: { x: number; y: number } | null = null;
                let bestD = Infinity;
                for (const m of sim.missiles) {
                  const d = Math.hypot(m.x - fx, m.y - fy) + (m.fortIdx === f ? -60 : 0);
                  if (d < bestD) {
                    bestD = d;
                    best = m;
                  }
                }
                if (best) desired = Math.atan2(best.y - fy, best.x - fx);
              }
              desired = Math.max(-Math.PI + 0.25, Math.min(-0.25, desired));
              let diff = desired - sim.turretAngle[f];
              while (diff > Math.PI) diff -= Math.PI * 2;
              while (diff < -Math.PI) diff += Math.PI * 2;
              sim.turretAngle[f] += diff * Math.min(1, dt * 7);
            }

            // Smoke & embers rising from destroyed forts; sparks on cracked shields
            sim.fortSmokeTimer -= dt;
            if (sim.fortSmokeTimer <= 0) {
              sim.fortSmokeTimer = 0.09;
              sim.forts.forEach((hp, f) => {
                const fx = w * FORT_POSITIONS[f];
                if (hp <= 0) {
                  sim.particles.push({
                    x: fx + (Math.random() - 0.5) * 14,
                    y: h - 26,
                    vx: (Math.random() - 0.5) * 10 + 4,
                    vy: -18 - Math.random() * 14,
                    life: 0,
                    maxLife: 1.3 + Math.random() * 0.6,
                    size: 4 + Math.random() * 3,
                    color: 'rgba(120, 120, 135, 0.42)',
                    smoke: true,
                    grow: 9
                  });
                  if (Math.random() < 0.5) {
                    sim.particles.push({
                      x: fx + (Math.random() - 0.5) * 16,
                      y: h - 24,
                      vx: (Math.random() - 0.5) * 20,
                      vy: -30 - Math.random() * 30,
                      life: 0,
                      maxLife: 0.6,
                      size: 1.3,
                      color: '#FB923C',
                      gravity: -10
                    });
                  }
                } else if (hp === 1 && Math.random() < 0.6) {
                  sim.particles.push({
                    x: fx + (Math.random() - 0.5) * 30,
                    y: h - 26 - Math.random() * 16,
                    vx: (Math.random() - 0.5) * 60,
                    vy: (Math.random() - 0.5) * 60,
                    life: 0,
                    maxLife: 0.22,
                    size: 1.2,
                    color: '#FDE68A'
                  });
                }
              });
            }

            // Missile exhaust smoke puffs + interceptor trailing sparks
            sim.trailTimer -= dt;
            if (sim.trailTimer <= 0) {
              sim.trailTimer = 0.045;
              for (const m of sim.missiles) {
                if (m.intercepted || m.y < 0) continue;
                const dx = m.startX - m.targetX;
                const dy = m.startY - m.targetY;
                const len = Math.hypot(dx, dy) || 1;
                sim.particles.push({
                  x: m.x + (dx / len) * 9 + (Math.random() - 0.5) * 2,
                  y: m.y + (dy / len) * 9,
                  vx: (dx / len) * 14 + (Math.random() - 0.5) * 8,
                  vy: (dy / len) * 14,
                  life: 0,
                  maxLife: 0.55,
                  size: 2 + Math.random() * 1.5,
                  color: 'rgba(203, 213, 225, 0.32)',
                  smoke: true,
                  grow: 6
                });
              }
              for (const ic of sim.interceptors) {
                sim.particles.push({
                  x: ic.x,
                  y: ic.y,
                  vx: (Math.random() - 0.5) * 40,
                  vy: (Math.random() - 0.5) * 40,
                  life: 0,
                  maxLife: 0.3,
                  size: 1.6,
                  color: ic.isMastered ? '#FDE68A' : '#7DD3FC',
                  drag: 3
                });
              }
            }

            // Update particles (velocity + drag)
            sim.particles = sim.particles.filter((p) => {
              p.life += dt;
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              p.vy += (p.gravity ?? 0) * dt;
              if (p.drag) {
                const k = Math.max(0, 1 - p.drag * dt);
                p.vx *= k;
                p.vy *= k;
              }
              if (p.grow) p.size += p.grow * dt;
              return p.life < p.maxLife;
            });

            // Update shockwaves
            sim.shockwaves = sim.shockwaves.filter((sw) => {
              sw.life += dt * sw.speed;
              if (sw.life > 0) {
                const e = 1 - Math.pow(1 - Math.min(1, sw.life), 2);
                sw.radius = 4 + (sw.maxRadius - 4) * e;
              }
              return sw.life < 1;
            });

            sim.flashes = sim.flashes.filter((fl) => {
              fl.life += dt;
              return fl.life < fl.maxLife;
            });

            // Update popups
            sim.popups = sim.popups.filter((p) => {
              p.life += dt;
              p.y += p.vy * dt;
              return p.life < p.maxLife;
            });
          }

          // ---------- RENDER ----------
          if (sim.shakeTime > 0) {
            const mag = sim.shakeTime * sim.shakeMag * 2;
            ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
          }
          const timeSec = now * 0.001;
          const horizon = h - 30;

          // Deep twilight / midnight sky with atmospheric glow
          const sky = ctx.createLinearGradient(0, 0, 0, h);
          sky.addColorStop(0, '#03061A');
          sky.addColorStop(0.45, '#0B1436');
          sky.addColorStop(0.78, '#1B2456');
          sky.addColorStop(1, '#2A2552');
          ctx.fillStyle = sky;
          ctx.fillRect(-10, -10, w + 20, h + 20);

          const horizonGlow = ctx.createRadialGradient(w * 0.5, horizon, 10, w * 0.5, horizon, w * 0.75);
          horizonGlow.addColorStop(0, 'rgba(129, 140, 248, 0.28)');
          horizonGlow.addColorStop(0.5, 'rgba(99, 102, 241, 0.10)');
          horizonGlow.addColorStop(1, 'rgba(99, 102, 241, 0)');
          ctx.fillStyle = horizonGlow;
          ctx.fillRect(0, 0, w, h);
          const warmGlow = ctx.createRadialGradient(w * 0.82, horizon, 4, w * 0.82, horizon, w * 0.4);
          warmGlow.addColorStop(0, 'rgba(251, 146, 60, 0.16)');
          warmGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
          ctx.fillStyle = warmGlow;
          ctx.fillRect(0, 0, w, h);

          // Twinkling multi-size stars
          for (const st of sim.stars) {
            const alpha = 0.3 + 0.6 * (0.5 + 0.5 * Math.sin(timeSec * (1.4 + st.r) + st.tw));
            ctx.fillStyle = st.warm ? `rgba(254, 240, 200,${alpha.toFixed(2)})` : `rgba(226, 238, 255,${alpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
            ctx.fill();
            if (st.r > 1.7) {
              ctx.strokeStyle = `rgba(226, 238, 255,${(alpha * 0.45).toFixed(2)})`;
              ctx.lineWidth = 0.7;
              ctx.beginPath();
              ctx.moveTo(st.x * w - st.r * 2.6, st.y * h);
              ctx.lineTo(st.x * w + st.r * 2.6, st.y * h);
              ctx.moveTo(st.x * w, st.y * h - st.r * 2.6);
              ctx.lineTo(st.x * w, st.y * h + st.r * 2.6);
              ctx.stroke();
            }
          }

          // Radar range rings + sweeping translucent arc
          ctx.save();
          const rcx = w / 2;
          const rcy = horizon + 4;
          for (let r = 50; r <= 260; r += 46) {
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.10)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(rcx, rcy, r, Math.PI, Math.PI * 2);
            ctx.stroke();
          }
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.07)';
          for (let k = 1; k < 6; k++) {
            const a = Math.PI + (Math.PI * k) / 6;
            ctx.beginPath();
            ctx.moveTo(rcx, rcy);
            ctx.lineTo(rcx + Math.cos(a) * 260, rcy + Math.sin(a) * 260);
            ctx.stroke();
          }
          const sweepAng = Math.PI + ((sim.radarAngle / (Math.PI * 2)) * Math.PI);
          const sweepSpan = 0.42;
          const sweepGrad = ctx.createRadialGradient(rcx, rcy, 0, rcx, rcy, 260);
          sweepGrad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
          sweepGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = sweepGrad;
          ctx.beginPath();
          ctx.moveTo(rcx, rcy);
          ctx.arc(rcx, rcy, 260, sweepAng - sweepSpan, sweepAng);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.35)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(rcx, rcy);
          ctx.lineTo(rcx + Math.cos(sweepAng) * 260, rcy + Math.sin(sweepAng) * 260);
          ctx.stroke();
          ctx.restore();

          // Layered coastal mountains (far, then near)
          ctx.fillStyle = '#141B3D';
          ctx.beginPath();
          ctx.moveTo(0, horizon + 2);
          ctx.lineTo(w * 0.08, horizon - 40);
          ctx.lineTo(w * 0.2, horizon - 22);
          ctx.lineTo(w * 0.33, horizon - 52);
          ctx.lineTo(w * 0.45, horizon - 28);
          ctx.lineTo(w * 0.58, horizon - 46);
          ctx.lineTo(w * 0.72, horizon - 24);
          ctx.lineTo(w * 0.86, horizon - 50);
          ctx.lineTo(w, horizon - 26);
          ctx.lineTo(w, h);
          ctx.lineTo(0, h);
          ctx.closePath();
          ctx.fill();
          // moonlit ridge highlight
          ctx.strokeStyle = 'rgba(165, 180, 252, 0.18)';
          ctx.lineWidth = 1;
          ctx.stroke();

          // Lit-city skyline silhouettes along the horizon
          for (const b of sim.skyline) {
            const bx = b.x * w;
            const bw = b.w * w;
            const by = horizon - b.h - 2;
            ctx.fillStyle = '#0C1330';
            ctx.fillRect(bx, by, bw, b.h + 8);
            b.lights.forEach((on, li) => {
              if (!on) return;
              const lx = bx + 2 + (li % 2) * Math.max(3, bw - 6);
              const ly = by + 3 + Math.floor(li / 2) * 5;
              if (ly > horizon - 2) return;
              ctx.fillStyle = li % 3 === 0 ? 'rgba(253, 224, 71, 0.75)' : 'rgba(125, 211, 252, 0.6)';
              ctx.fillRect(lx, ly, 1.6, 2.2);
            });
          }

          ctx.fillStyle = '#0A1026';
          ctx.beginPath();
          ctx.moveTo(0, horizon + 4);
          ctx.lineTo(w * 0.16, horizon - 18);
          ctx.lineTo(w * 0.3, horizon - 8);
          ctx.lineTo(w * 0.5, horizon - 22);
          ctx.lineTo(w * 0.7, horizon - 9);
          ctx.lineTo(w * 0.88, horizon - 20);
          ctx.lineTo(w, horizon - 6);
          ctx.lineTo(w, h);
          ctx.lineTo(0, h);
          ctx.closePath();
          ctx.fill();

          // Coastal ground + faint water reflection below the ridge
          const groundGrad = ctx.createLinearGradient(0, horizon - 2, 0, h);
          groundGrad.addColorStop(0, '#16213F');
          groundGrad.addColorStop(0.35, '#0E1730');
          groundGrad.addColorStop(1, '#070C1C');
          ctx.fillStyle = groundGrad;
          ctx.fillRect(0, horizon - 2, w, h - horizon + 2);
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.22)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, horizon - 1.5);
          ctx.lineTo(w, horizon - 1.5);
          ctx.stroke();
          for (let k = 0; k < 7; k++) {
            const ry = horizon + 3 + k * 3.6;
            if (ry > h - 1) break;
            const shimmer = 0.05 + 0.05 * Math.sin(timeSec * 1.6 + k * 1.3);
            ctx.strokeStyle = `rgba(147, 197, 253,${shimmer.toFixed(3)})`;
            ctx.beginPath();
            const off = Math.sin(timeSec * 0.8 + k) * 10;
            ctx.moveTo(w * 0.05 + off + k * 6, ry);
            ctx.lineTo(w * 0.42 + off, ry);
            ctx.moveTo(w * 0.58 - off, ry);
            ctx.lineTo(w * 0.95 - off - k * 5, ry);
            ctx.stroke();
          }

          // ---------- 4 coastal defense batteries ----------
          FORT_POSITIONS.forEach((px, idx) => {
            const fx = w * px;
            const fy = h - 16;
            const hp = sim.forts[idx];

            // ground shadow
            ctx.fillStyle = 'rgba(0,0,0,0.35)';
            ctx.beginPath();
            ctx.ellipse(fx, fy + 9, 27, 4.5, 0, 0, Math.PI * 2);
            ctx.fill();

            if (hp <= 0) {
              // dark ruined hull
              const rg = ctx.createLinearGradient(0, fy - 8, 0, fy + 9);
              rg.addColorStop(0, '#3A3A44');
              rg.addColorStop(1, '#171A24');
              ctx.fillStyle = rg;
              ctx.beginPath();
              ctx.moveTo(fx - 22, fy + 9);
              ctx.lineTo(fx - 17, fy - 2);
              ctx.lineTo(fx - 9, fy - 6);
              ctx.lineTo(fx - 4, fy - 1);
              ctx.lineTo(fx + 4, fy - 7);
              ctx.lineTo(fx + 11, fy - 2);
              ctx.lineTo(fx + 18, fy - 4);
              ctx.lineTo(fx + 22, fy + 9);
              ctx.closePath();
              ctx.fill();
              ctx.strokeStyle = 'rgba(248, 113, 113, 0.35)';
              ctx.lineWidth = 1;
              ctx.stroke();
              // broken barrel
              ctx.strokeStyle = '#4B4B57';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.moveTo(fx - 2, fy - 3);
              ctx.lineTo(fx + 9, fy - 7);
              ctx.stroke();
              // dying ember glow
              const eg = ctx.createRadialGradient(fx, fy, 1, fx, fy, 16);
              eg.addColorStop(0, `rgba(249, 115, 22,${(0.25 + 0.15 * Math.sin(timeSec * 9 + idx)).toFixed(2)})`);
              eg.addColorStop(1, 'rgba(249, 115, 22, 0)');
              ctx.fillStyle = eg;
              ctx.beginPath();
              ctx.arc(fx, fy, 16, 0, Math.PI * 2);
              ctx.fill();
              return;
            }

            const full = hp === 2;
            const shieldColor = full ? '56, 189, 248' : '251, 191, 36';

            // armored base with 3D shading
            const baseGrad = ctx.createLinearGradient(fx - 22, fy - 10, fx + 22, fy + 9);
            if (full) {
              baseGrad.addColorStop(0, '#6D8BC4');
              baseGrad.addColorStop(0.45, '#3B5385');
              baseGrad.addColorStop(1, '#1E2C4E');
            } else {
              baseGrad.addColorStop(0, '#9A7A6A');
              baseGrad.addColorStop(0.45, '#5E4650');
              baseGrad.addColorStop(1, '#2E2433');
            }
            ctx.fillStyle = baseGrad;
            ctx.beginPath();
            ctx.moveTo(fx - 23, fy + 9);
            ctx.lineTo(fx - 18, fy - 5);
            ctx.quadraticCurveTo(fx - 16, fy - 9, fx - 11, fy - 9);
            ctx.lineTo(fx + 11, fy - 9);
            ctx.quadraticCurveTo(fx + 16, fy - 9, fx + 18, fy - 5);
            ctx.lineTo(fx + 23, fy + 9);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = full ? 'rgba(147, 197, 253, 0.8)' : 'rgba(253, 186, 116, 0.8)';
            ctx.lineWidth = 1.2;
            ctx.stroke();
            // armor panel lines + rivets
            ctx.strokeStyle = 'rgba(255,255,255,0.14)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(fx - 20, fy + 2);
            ctx.lineTo(fx + 20, fy + 2);
            ctx.stroke();
            ctx.fillStyle = 'rgba(255,255,255,0.35)';
            for (const rx of [-16, -8, 8, 16]) {
              ctx.beginPath();
              ctx.arc(fx + rx, fy + 5.5, 0.9, 0, Math.PI * 2);
              ctx.fill();
            }
            // rim light on top edge
            ctx.strokeStyle = 'rgba(255,255,255,0.35)';
            ctx.beginPath();
            ctx.moveTo(fx - 11, fy - 9);
            ctx.lineTo(fx + 11, fy - 9);
            ctx.stroke();

            // rotating turret: dome + twin barrels
            const tx = fx;
            const ty = fy - 9;
            const ang = sim.turretAngle[idx];
            ctx.save();
            ctx.translate(tx, ty);
            ctx.rotate(ang + Math.PI / 2);
            const barrelGrad = ctx.createLinearGradient(-4, 0, 4, 0);
            barrelGrad.addColorStop(0, '#E0F2FE');
            barrelGrad.addColorStop(0.5, full ? '#7DD3FC' : '#FDBA74');
            barrelGrad.addColorStop(1, '#334155');
            ctx.fillStyle = barrelGrad;
            ctx.beginPath();
            ctx.roundRect(-4.2, -19, 3, 19, 1.2);
            ctx.roundRect(1.2, -19, 3, 19, 1.2);
            ctx.fill();
            // muzzle flash
            const mz = sim.muzzle[idx];
            if (mz > 0) {
              ctx.globalAlpha = Math.min(1, mz);
              const fg = ctx.createRadialGradient(0, -21, 1, 0, -21, 13);
              fg.addColorStop(0, '#FFFFFF');
              fg.addColorStop(0.35, '#FDE68A');
              fg.addColorStop(1, 'rgba(56, 189, 248, 0)');
              ctx.fillStyle = fg;
              ctx.beginPath();
              ctx.arc(0, -21, 13, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#FFFBEB';
              ctx.beginPath();
              ctx.moveTo(-5, -19);
              ctx.lineTo(0, -30 - mz * 4);
              ctx.lineTo(5, -19);
              ctx.closePath();
              ctx.fill();
              ctx.globalAlpha = 1;
            }
            ctx.restore();
            const domeGrad = ctx.createRadialGradient(tx - 2.5, ty - 3, 1, tx, ty, 8);
            domeGrad.addColorStop(0, '#F8FAFC');
            domeGrad.addColorStop(0.4, full ? '#60A5FA' : '#FB923C');
            domeGrad.addColorStop(1, full ? '#1E3A8A' : '#7C2D12');
            ctx.fillStyle = domeGrad;
            ctx.beginPath();
            ctx.arc(tx, ty, 7, Math.PI, Math.PI * 2);
            ctx.lineTo(tx - 7, ty + 1);
            ctx.lineTo(tx + 7, ty + 1);
            ctx.closePath();
            ctx.fill();
            // core light
            ctx.fillStyle = full ? '#67E8F9' : '#FCD34D';
            ctx.shadowColor = ctx.fillStyle;
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(fx, fy - 3, 2.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;

            // energy shield dome
            const pulse = 0.5 + 0.5 * Math.sin(timeSec * (full ? 2.2 : 7) + idx);
            const domeR = 30;
            const sg = ctx.createRadialGradient(fx, fy + 2, domeR * 0.3, fx, fy + 2, domeR);
            sg.addColorStop(0, `rgba(${shieldColor}, 0.02)`);
            sg.addColorStop(0.75, `rgba(${shieldColor}, ${full ? 0.1 : 0.08 + pulse * 0.08})`);
            sg.addColorStop(1, `rgba(${shieldColor}, ${full ? 0.32 : 0.3 + pulse * 0.25})`);
            ctx.fillStyle = sg;
            ctx.beginPath();
            ctx.arc(fx, fy + 2, domeR, Math.PI, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = `rgba(${shieldColor}, ${full ? 0.7 : 0.55 + pulse * 0.4})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(fx, fy + 2, domeR, Math.PI, Math.PI * 2);
            ctx.stroke();
            // hexagonal shimmer arcs
            ctx.strokeStyle = `rgba(${shieldColor}, 0.18)`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.ellipse(fx, fy + 2, domeR * 0.55, domeR, 0, Math.PI, Math.PI * 2);
            ctx.stroke();
            if (!full) {
              // cracks
              ctx.strokeStyle = `rgba(254, 240, 138, ${(0.6 + pulse * 0.4).toFixed(2)})`;
              ctx.lineWidth = 1.1;
              ctx.beginPath();
              ctx.moveTo(fx + 12, fy - 24);
              ctx.lineTo(fx + 8, fy - 17);
              ctx.lineTo(fx + 13, fy - 13);
              ctx.lineTo(fx + 9, fy - 6);
              ctx.moveTo(fx + 8, fy - 17);
              ctx.lineTo(fx + 2, fy - 19);
              ctx.stroke();
            }

            // HP pips
            for (let p = 0; p < 2; p++) {
              ctx.fillStyle = p < hp ? (full ? '#34D399' : '#FBBF24') : 'rgba(255,255,255,0.16)';
              ctx.beginPath();
              ctx.roundRect(fx - 9 + p * 10, fy + 10.5, 8, 2.6, 1.3);
              ctx.fill();
            }

            // repair beam
            if (sim.repairBeam && sim.repairBeam.fortIdx === idx) {
              const rl = sim.repairBeam.life;
              const a = Math.max(0, 1 - rl / 1.3);
              const bg = ctx.createLinearGradient(0, 0, 0, fy);
              bg.addColorStop(0, 'rgba(253, 224, 71, 0)');
              bg.addColorStop(1, `rgba(253, 224, 71, ${(0.55 * a).toFixed(2)})`);
              ctx.fillStyle = bg;
              ctx.beginPath();
              ctx.moveTo(fx - 4, 0);
              ctx.lineTo(fx + 4, 0);
              ctx.lineTo(fx + 18, fy + 6);
              ctx.lineTo(fx - 18, fy + 6);
              ctx.closePath();
              ctx.fill();
              ctx.strokeStyle = `rgba(254, 249, 195, ${(0.9 * a).toFixed(2)})`;
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(fx, fy - 4, 12 + rl * 26, 0, Math.PI * 2);
              ctx.stroke();
            }
          });

          // Find lowest active missile for target reticle
          let lowestUid = -1;
          let maxT = -1;
          for (const m of sim.missiles) {
            if (!m.intercepted && m.t > maxT) {
              maxT = m.t;
              lowestUid = m.uid;
            }
          }

          // ---------- Lay out word pills (avoid overlaps between nearby missiles) ----------
          const pillLayout = new Map<number, { px: number; py: number; pillW: number; pillH: number; pillCx: number; sub: string }>();
          {
            const placed: { x: number; y: number; w: number; h: number }[] = [];
            const order = [...sim.missiles].sort((a, b) => a.y - b.y);
            for (const m of order) {
              const label = m.item.target;
              const sub = pack.meta.scriptType === 'hanzi' && settings.showPinyin && m.item.pinyin ? m.item.pinyin : '';
              ctx.font = '800 13.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
              const textW = ctx.measureText(label).width;
              const pillW = Math.max(66, Math.min(160, textW + 22));
              const pillH = sub ? 40 : 31;
              const pillCx = Math.max(6 + pillW / 2, Math.min(w - pillW / 2 - 6, m.x));
              let px = pillCx - pillW / 2;
              let py = Math.max(5, m.y - pillH - 16);
              for (let iter = 0; iter < 6; iter++) {
                let moved = false;
                for (const q of placed) {
                  const overlapX = px < q.x + q.w + 4 && px + pillW + 4 > q.x;
                  const overlapY = py < q.y + q.h + 3 && py + pillH + 3 > q.y;
                  if (overlapX && overlapY) {
                    // try sliding sideways away from the other pill, else stack below it
                    const dir = px + pillW / 2 >= q.x + q.w / 2 ? 1 : -1;
                    const sideX = dir > 0 ? q.x + q.w + 4 : q.x - pillW - 4;
                    if (sideX >= 4 && sideX + pillW <= w - 4 && Math.abs(sideX - px) < pillW * 0.9) {
                      px = sideX;
                    } else {
                      py = q.y + q.h + 3;
                    }
                    moved = true;
                  }
                }
                if (!moved) break;
              }
              placed.push({ x: px, y: py, w: pillW, h: pillH });
              pillLayout.set(m.uid, { px, py, pillW, pillH, pillCx: px + pillW / 2, sub });
            }
          }

          // ---------- Incoming missiles & word pills ----------
          for (const m of sim.missiles) {
            const urgent = m.uid === lowestUid;
            const danger = Math.max(0, Math.min(1, (m.t - 0.45) / 0.55)); // 0 -> 1 as it nears its fort
            const dx = m.x - m.startX;
            const dy = m.y - m.startY;
            const len = Math.hypot(dx, dy) || 1;
            const ux = dx / len;
            const uy = dy / len;
            const nx = -uy;
            const ny = ux;

            // tapered glowing contrail
            const tailLen = Math.min(len, 70);
            const tx0 = m.x - ux * tailLen;
            const ty0 = m.y - uy * tailLen;
            const trailGrad = ctx.createLinearGradient(tx0, ty0, m.x, m.y);
            trailGrad.addColorStop(0, 'rgba(248, 113, 113, 0)');
            trailGrad.addColorStop(1, danger > 0.5 ? 'rgba(251, 113, 60, 0.75)' : 'rgba(251, 146, 60, 0.55)');
            ctx.fillStyle = trailGrad;
            ctx.beginPath();
            ctx.moveTo(tx0, ty0);
            ctx.lineTo(m.x + nx * 3.2, m.y + ny * 3.2);
            ctx.lineTo(m.x - nx * 3.2, m.y - ny * 3.2);
            ctx.closePath();
            ctx.fill();

            // flickering exhaust plume behind the body
            const flick = 0.7 + 0.3 * Math.sin(timeSec * 40 + m.uid);
            const ex = m.x - ux * 7;
            const ey = m.y - uy * 7;
            const plume = ctx.createRadialGradient(ex, ey, 0.5, ex, ey, 9 * flick);
            plume.addColorStop(0, 'rgba(255, 251, 235, 0.95)');
            plume.addColorStop(0.4, 'rgba(251, 191, 36, 0.75)');
            plume.addColorStop(1, 'rgba(239, 68, 68, 0)');
            ctx.fillStyle = plume;
            ctx.beginPath();
            ctx.arc(ex, ey, 9 * flick, 0, Math.PI * 2);
            ctx.fill();

            // danger glow (amber -> red) near forts
            if (danger > 0) {
              const dg = ctx.createRadialGradient(m.x, m.y, 1, m.x, m.y, 12 + danger * 10);
              const col = danger > 0.55 ? '239, 68, 68' : '251, 146, 60';
              dg.addColorStop(0, `rgba(${col}, ${(0.55 * danger + 0.15 * pulse01(timeSec, m.uid)).toFixed(2)})`);
              dg.addColorStop(1, `rgba(${col}, 0)`);
              ctx.fillStyle = dg;
              ctx.beginPath();
              ctx.arc(m.x, m.y, 12 + danger * 10, 0, Math.PI * 2);
              ctx.fill();
            }

            // sleek missile body with glowing warhead nose cone
            ctx.save();
            ctx.translate(m.x, m.y);
            ctx.rotate(Math.atan2(uy, ux) + Math.PI / 2);
            // fins
            ctx.fillStyle = '#94A3B8';
            ctx.beginPath();
            ctx.moveTo(-2.6, 3);
            ctx.lineTo(-6, 8);
            ctx.lineTo(-2.6, 7);
            ctx.closePath();
            ctx.moveTo(2.6, 3);
            ctx.lineTo(6, 8);
            ctx.lineTo(2.6, 7);
            ctx.closePath();
            ctx.fill();
            // body
            const bodyGrad = ctx.createLinearGradient(-3, 0, 3, 0);
            bodyGrad.addColorStop(0, '#F8FAFC');
            bodyGrad.addColorStop(0.5, '#CBD5E1');
            bodyGrad.addColorStop(1, '#64748B');
            ctx.fillStyle = bodyGrad;
            ctx.beginPath();
            ctx.roundRect(-2.8, -4, 5.6, 12, 2);
            ctx.fill();
            // nose cone
            const noseGrad = ctx.createLinearGradient(-3, 0, 3, 0);
            noseGrad.addColorStop(0, danger > 0.5 ? '#FECACA' : '#FED7AA');
            noseGrad.addColorStop(0.5, danger > 0.5 ? '#EF4444' : '#F97316');
            noseGrad.addColorStop(1, '#7F1D1D');
            ctx.fillStyle = noseGrad;
            ctx.beginPath();
            ctx.moveTo(-2.8, -3.5);
            ctx.quadraticCurveTo(0, -12, 2.8, -3.5);
            ctx.closePath();
            ctx.fill();
            ctx.restore();

            // animated rotating/pulsing target reticle on the lead threat
            if (urgent && !m.intercepted) {
              const pulse = 1 + 0.12 * Math.sin(timeSec * 7);
              const rr = 15 * pulse;
              ctx.save();
              ctx.translate(m.x, m.y);
              ctx.rotate(timeSec * 1.8);
              ctx.strokeStyle = 'rgba(251, 191, 36, 0.9)';
              ctx.lineWidth = 1.6;
              for (let k = 0; k < 4; k++) {
                ctx.beginPath();
                ctx.arc(0, 0, rr, (Math.PI / 2) * k + 0.25, (Math.PI / 2) * k + 1.15);
                ctx.stroke();
              }
              ctx.restore();
              ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(m.x - rr - 5, m.y);
              ctx.lineTo(m.x - rr + 2, m.y);
              ctx.moveTo(m.x + rr - 2, m.y);
              ctx.lineTo(m.x + rr + 5, m.y);
              ctx.stroke();
            }

            // Word pill above warhead
            const label = m.item.target;
            const lay = pillLayout.get(m.uid)!;
            const { px, py, pillW, pillH, pillCx, sub } = lay;

            ctx.save();
            ctx.shadowColor = urgent ? 'rgba(251, 191, 36, 0.55)' : 'rgba(0, 0, 0, 0.55)';
            ctx.shadowBlur = urgent ? 10 : 6;
            ctx.shadowOffsetY = 2;
            const pillGrad = ctx.createLinearGradient(0, py, 0, py + pillH);
            if (urgent) {
              pillGrad.addColorStop(0, 'rgba(49, 46, 99, 0.98)');
              pillGrad.addColorStop(1, 'rgba(24, 27, 60, 0.98)');
            } else {
              pillGrad.addColorStop(0, 'rgba(30, 41, 75, 0.97)');
              pillGrad.addColorStop(1, 'rgba(12, 18, 40, 0.97)');
            }
            ctx.fillStyle = pillGrad;
            ctx.beginPath();
            ctx.roundRect(px, py, pillW, pillH, 10);
            ctx.fill();
            ctx.restore();
            ctx.strokeStyle = urgent ? '#FBBF24' : danger > 0.5 ? 'rgba(248, 113, 113, 0.8)' : 'rgba(148, 163, 184, 0.6)';
            ctx.lineWidth = urgent ? 1.8 : 1.2;
            ctx.beginPath();
            ctx.roundRect(px, py, pillW, pillH, 10);
            ctx.stroke();
            // glossy top highlight
            ctx.fillStyle = 'rgba(255,255,255,0.08)';
            ctx.beginPath();
            ctx.roundRect(px + 3, py + 2, pillW - 6, pillH * 0.38, 7);
            ctx.fill();
            // tether from pill to missile
            ctx.strokeStyle = urgent ? 'rgba(251, 191, 36, 0.6)' : 'rgba(148, 163, 184, 0.4)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pillCx, py + pillH);
            ctx.lineTo(m.x - ux * 8, m.y - uy * 8 - 2);
            ctx.stroke();

            ctx.fillStyle = '#FFFFFF';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.font = '800 13.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
            ctx.fillText(label, px + pillW / 2, py + (sub ? 12 : 11.5), pillW - 10);

            if (sub) {
              ctx.font = '600 10px -apple-system, BlinkMacSystemFont, sans-serif';
              ctx.fillStyle = '#93C5FD';
              ctx.fillText(sub, px + pillW / 2, py + 24, pillW - 10);
            }

            // 5 mastery dots along bottom of pill
            const streak = getWordStreak(progressRef.current, m.item.id);
            const dotY = py + pillH - 5.5;
            for (let d = 0; d < MASTERY_STREAK_TARGET; d++) {
              const ddx = px + pillW / 2 + (d - 2) * 7.5;
              ctx.fillStyle = d < streak ? '#34D399' : 'rgba(255, 255, 255, 0.22)';
              ctx.beginPath();
              ctx.arc(ddx, dotY, 2.3, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // ---------- Interceptor rockets ----------
          for (const ic of sim.interceptors) {
            const tt = Math.min(1, ic.t);
            const dx = ic.x - ic.startX;
            const dy = ic.y - ic.startY;
            // curved streak: quadratic curve bowing sideways
            const mx = (ic.startX + ic.x) / 2 + (ic.startX - ic.targetX) * 0.12;
            const my = (ic.startY + ic.y) / 2;
            ctx.save();
            ctx.shadowColor = ic.color;
            ctx.shadowBlur = 10;
            const grad = ctx.createLinearGradient(ic.startX, ic.startY, ic.x, ic.y);
            grad.addColorStop(0, 'rgba(56, 189, 248, 0.05)');
            grad.addColorStop(0.7, ic.color);
            grad.addColorStop(1, '#FFFFFF');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 3.2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(ic.startX, ic.startY);
            ctx.quadraticCurveTo(mx, my, ic.x, ic.y);
            ctx.stroke();
            ctx.restore();

            // thruster flare
            const fl = ctx.createRadialGradient(ic.x, ic.y, 0.5, ic.x, ic.y, 11);
            fl.addColorStop(0, '#FFFFFF');
            fl.addColorStop(0.35, '#FDE68A');
            fl.addColorStop(0.7, ic.isMastered ? 'rgba(250, 204, 21, 0.6)' : 'rgba(34, 211, 238, 0.6)');
            fl.addColorStop(1, 'rgba(34, 211, 238, 0)');
            ctx.fillStyle = fl;
            ctx.beginPath();
            ctx.arc(ic.x, ic.y, 11, 0, Math.PI * 2);
            ctx.fill();

            // interceptor body
            const ang = Math.atan2(dy, dx) + Math.PI / 2;
            ctx.save();
            ctx.translate(ic.x, ic.y);
            ctx.rotate(ang);
            ctx.fillStyle = '#F8FAFC';
            ctx.beginPath();
            ctx.moveTo(0, -8);
            ctx.lineTo(2.6, -1);
            ctx.lineTo(2.2, 5);
            ctx.lineTo(-2.2, 5);
            ctx.lineTo(-2.6, -1);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
            void tt;
          }

          // Smoke puffs first (behind sparks)
          for (const p of sim.particles) {
            if (!p.smoke) continue;
            ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife) * 0.9;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;

          // Shockwaves (double rings)
          for (const sw of sim.shockwaves) {
            if (sw.life < 0) continue;
            ctx.save();
            ctx.strokeStyle = sw.color;
            ctx.globalAlpha = Math.max(0, 1 - sw.life);
            ctx.lineWidth = sw.width * (1 - sw.life * 0.6);
            ctx.shadowColor = sw.color;
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          // Core flashes
          for (const fl of sim.flashes) {
            const k = 1 - fl.life / fl.maxLife;
            const g = ctx.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.radius * (1.2 - k * 0.4));
            g.addColorStop(0, `rgba(255, 255, 255, ${(0.7 * k).toFixed(2)})`);
            g.addColorStop(0.3, fl.color);
            g.addColorStop(0.6, 'rgba(255, 200, 120, 0.18)');
            g.addColorStop(1, 'rgba(255, 255, 255, 0)');
            ctx.globalAlpha = k;
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(fl.x, fl.y, fl.radius * (1.2 - k * 0.4), 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          }

          // Spark / ember / debris particles
          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          for (const p of sim.particles) {
            if (p.smoke) continue;
            const k = Math.max(0, 1 - p.life / p.maxLife);
            ctx.globalAlpha = k;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * (0.5 + k * 0.5), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          ctx.globalAlpha = 1;

          // Floating popups
          for (const pop of sim.popups) {
            const k = pop.life / pop.maxLife;
            ctx.globalAlpha = Math.max(0, 1 - k * k);
            ctx.textAlign = 'center';
            ctx.save();
            const scale = k < 0.15 ? 0.7 + (k / 0.15) * 0.45 : 1.15 - Math.min(0.15, (k - 0.15) * 0.5);
            ctx.translate(pop.x, pop.y);
            ctx.scale(scale, scale);
            ctx.shadowColor = 'rgba(0,0,0,0.7)';
            ctx.shadowBlur = 4;
            if (pop.text.includes('MASTERED')) {
              // golden starburst behind mastery text
              ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
              ctx.beginPath();
              for (let k2 = 0; k2 < 16; k2++) {
                const a = (Math.PI * 2 * k2) / 16 + timeSec * 2;
                const rad = k2 % 2 ? 12 : 26;
                ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
              }
              ctx.closePath();
              ctx.fill();
            }
            ctx.font = '900 15px -apple-system, BlinkMacSystemFont, sans-serif';
            ctx.lineWidth = 3;
            ctx.strokeStyle = 'rgba(2, 6, 23, 0.8)';
            ctx.strokeText(pop.text, 0, 0);
            ctx.fillStyle = pop.color;
            ctx.fillText(pop.text, 0, 0);
            if (pop.sub) {
              ctx.font = '800 11px -apple-system, BlinkMacSystemFont, sans-serif';
              ctx.strokeText(pop.sub, 0, 15);
              ctx.fillStyle = pop.text.includes('MASTERED') ? '#FDE68A' : '#E0F2FE';
              ctx.fillText(pop.sub, 0, 15);
            }
            ctx.restore();
            ctx.globalAlpha = 1;
          }

          // Wave clear golden sky flash
          if (sim.goldFlash > 0) {
            ctx.fillStyle = `rgba(253, 224, 71, ${(0.28 * Math.min(1, sim.goldFlash / 0.7)).toFixed(3)})`;
            ctx.fillRect(-10, -10, w + 20, h + 20);
          }
          // Fort impact red edge flash
          if (sim.redFlash > 0) {
            const a = Math.min(1, sim.redFlash / 0.45);
            const rg = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.7);
            rg.addColorStop(0, 'rgba(239, 68, 68, 0)');
            rg.addColorStop(1, `rgba(239, 68, 68, ${(0.6 * a).toFixed(2)})`);
            ctx.fillStyle = rg;
            ctx.fillRect(-10, -10, w + 20, h + 20);
          }

          ctx.restore();
        }
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [onRecordAnswer, onRecordScore, pack.meta.scriptType, settings.showPinyin, spawnMissile, syncOptions]);

  const handleOptionTap = (opt: VocabItem) => {
    if (paused || gameOver) return;
    const sim = simRef.current;
    const optEn = normalizeVocabKey(opt.english);
    // Find lowest active missile whose translation matches tapped button
    const matching = sim.missiles
      .filter((m) => !m.intercepted && normalizeVocabKey(m.item.english) === optEn)
      .sort((a, b) => b.t - a.t);

    if (matching.length > 0) {
      const target = matching[0];
      target.intercepted = true;
      // Eliminated instantly on tap: reshuffle the choices right now (not after the interceptor flight).
      syncOptions();

      // Nearest intact fort
      const canvas = canvasRef.current;
      const w = canvas ? canvas.clientWidth || 358 : 358;
      const h = canvas ? canvas.clientHeight || 295 : 295;
      let bestFort = 0;
      let bestDist = Infinity;
      sim.forts.forEach((hp, idx) => {
        if (hp > 0) {
          const fx = w * FORT_POSITIONS[idx];
          const d = Math.abs(fx - target.x);
          if (d < bestDist) {
            bestDist = d;
            bestFort = idx;
          }
        }
      });

      const res = onRecordAnswer(target.item, true);
      sim.combo += 1;
      const pts = 100 + Math.min(150, (sim.combo - 1) * 25);
      sim.score += pts;
      sim.waveIntercepts += 1;

      setScore(sim.score);
      setCombo(sim.combo);
      setWaveIntercepts(sim.waveIntercepts);

      if (res.justMastered) {
        setSessionMastered((n) => n + 1);
        setMasteredToast(`✨ Mastered! (5/5) ${target.item.target} · ${target.item.english}`);
        window.setTimeout(() => setMasteredToast(null), 2600);
      }

      playInterceptorWhoosh();
      if (voiceRef.current) {
        // Let the brief explosion transient finish before the native pronunciation begins.
        const spokenWord = target.item.target;
        window.setTimeout(() => {
          if (voiceRef.current) speech.speak(spokenWord, dialect, settings.audioSpeed);
        }, 160);
      }

      sim.interceptors.push({
        uid: uidRef.current++,
        startX: w * FORT_POSITIONS[bestFort],
        startY: h - 34,
        x: w * FORT_POSITIONS[bestFort],
        y: h - 34,
        targetX: target.x,
        targetY: target.y,
        t: 0,
        duration: 0.19,
        color: res.justMastered ? '#FFD166' : '#38BDF8',
        targetMissileUid: target.uid,
        popupText: res.justMastered ? '★ MASTERED!' : `+${pts}`,
        popupSub: res.justMastered
          ? `${target.item.target} · ${target.item.english}`
          : sim.combo >= 2
            ? `🔥 ${sim.combo}x  ·  ${res.streak}/5`
            : `${res.streak}/5`,
        isMastered: res.justMastered,
        fortIdx: bestFort
      });
      sim.muzzle[bestFort] = 1;
      sim.turretAngle[bestFort] = Math.atan2(target.y - (h - 30), target.x - w * FORT_POSITIONS[bestFort]);

      // Check wave clear (every 10 intercepts)
      if (sim.waveIntercepts >= INTERCEPTS_PER_WAVE) {
        sim.waveIntercepts = 0;
        sim.wave += 1;
        sim.score += 250;
        // Repair 1 damaged fort if any
        const dmgIdx = sim.forts.findIndex((hp) => hp > 0 && hp < 2);
        const deadIdx = sim.forts.findIndex((hp) => hp === 0);
        let repaired = -1;
        if (dmgIdx >= 0) {
          sim.forts[dmgIdx] = 2;
          repaired = dmgIdx;
        } else if (deadIdx >= 0) {
          sim.forts[deadIdx] = 1;
          repaired = deadIdx;
        }
        sim.goldFlash = 0.7;
        if (repaired >= 0) {
          sim.repairBeam = { fortIdx: repaired, life: 0 };
          playRepairShimmer();
        }
        setWave(sim.wave);
        setScore(sim.score);
        setWaveIntercepts(0);
        setFortHp([...sim.forts]);
        playWaveClear();
        setStatusBanner(`Wave ${sim.wave - 1} Cleared! +250${repaired >= 0 ? ' · Fort Repaired' : ''}`);
        window.setTimeout(() => setStatusBanner(null), 2400);
        onRecordScore(sim.score, sim.wave);
      } else {
        onRecordScore(sim.score, sim.wave);
      }
    } else {
      // Wrong tap: reset streak on lowest active missile
      const active = sim.missiles.filter((m) => !m.intercepted).sort((a, b) => b.t - a.t);
      sim.combo = 0;
      setCombo(0);
      setWrongOptId(opt.id);
      window.setTimeout(() => setWrongOptId(null), 420);
      playWrong();
      if (active.length > 0) {
        onRecordAnswer(active[0].item, false);
        setStatusBanner(`Miss! Streak reset on "${active[0].item.target}"`);
        window.setTimeout(() => setStatusBanner(null), 1500);
      }
    }
  };

  const fortsAlive = fortHp.filter((hp) => hp > 0).length;

  return (
    <div className="arcade-shell wi-shell stack" data-testid="word-intercept-game">
      {/* Compact Header & HUD */}
      <div className="arcade-topbar">
        <button className="btn btn-ghost btn-sm" onClick={onBack} data-testid="wi-back">
          <IconChevronLeft size={16} /> Lab
        </button>
        <div className="arcade-title-group">
          <span className="arcade-title">Word Intercept</span>
          <span className="arcade-sub">Wave {wave} · {waveIntercepts}/{INTERCEPTS_PER_WAVE}</span>
        </div>
        <div className="row" style={{ gap: 6 }}>
          <button
            className={'btn btn-sm ' + (voiceOn ? 'btn-secondary' : 'btn-ghost')}
            onClick={() => setVoiceOn((v) => !v)}
            title={voiceOn ? 'Mute spoken words' : 'Unmute spoken words'}
            aria-label="Toggle spoken word audio"
          >
            <IconVolume size={15} />
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setShowFilters((s) => !s)}
            data-testid="wi-filter-btn"
          >
            {levelFilter === 'ALL' ? 'All' : levelFilter}
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setPaused((p) => !p)}
            data-testid="wi-pause-btn"
          >
            {paused ? 'Resume' : 'Pause'}
          </button>
        </div>
      </div>

      {/* Collapsible Level & Mastery Filter Strip */}
      {showFilters && (
        <div className="arcade-filter-bar" data-testid="wi-filters">
          <div className="row-wrap" style={{ gap: 5 }}>
            <button
              className={'chip ' + (levelFilter === 'ALL' ? 'active' : '')}
              onClick={() => chooseLevel('ALL')}
            >
              All
            </button>
            {availableLevels.map((lv) => (
              <button
                key={lv}
                className={'chip ' + (levelFilter === lv ? 'active' : '')}
                onClick={() => chooseLevel(lv)}
              >
                {lv}
              </button>
            ))}
          </div>
          <label className="arcade-toggle-label">
            <input
              type="checkbox"
              checked={unmasteredOnly}
              onChange={(e) => setUnmasteredOnly(e.target.checked)}
            />
            <span>Unmastered only ({activePool.length} words)</span>
          </label>
        </div>
      )}

      {/* Live HUD pills */}
      <div className="arcade-hud-row">
        <div className="arcade-stat-pill">
          <span className="arcade-stat-label">Score</span>
          <strong data-testid="wi-score">{score}</strong>
        </div>
        <div className="arcade-stat-pill">
          <span className="arcade-stat-label">Combo</span>
          <strong data-testid="wi-combo">{combo > 0 ? `🔥 ${combo}x` : '—'}</strong>
        </div>
        <div className="arcade-stat-pill">
          <span className="arcade-stat-label">Forts</span>
          <strong data-testid="wi-forts">🏰 {fortsAlive}/4</strong>
        </div>
        <div className="arcade-stat-pill accent">
          <span className="arcade-stat-label">Mastered</span>
          <strong data-testid="wi-mastered">★ {sessionMastered}</strong>
        </div>
      </div>

      {/* Best score / mastered summary */}
      <div className="wi-best-strip" data-testid="wi-best-strip">
        <span className="pill" data-testid="wi-best-score">
          🏆 Best {progress.gameScores?.interceptBest ?? 0}
        </span>
        <span className="pill">Best wave {progress.gameScores?.interceptBestWave ?? 0}</span>
        <span className="pill pill-ok" data-testid="wi-game-mastered">
          ★ {countGameMasteredWords(progress)} mastered in games
        </span>
      </div>

      {/* Canvas Battlefield */}
      <div className="arcade-canvas-wrap">
        <canvas
          ref={canvasRef}
          className="arcade-canvas"
          style={{ width: '100%' }}
          data-testid="wi-canvas"
        />

        {masteredToast && (
          <div className="arcade-mastered-toast" data-testid="wi-mastered-toast">
            {masteredToast}
          </div>
        )}

        {statusBanner && !masteredToast && (
          <div className="arcade-status-banner">{statusBanner}</div>
        )}

        {paused && !gameOver && (
          <div className="arcade-overlay">
            <div className="arcade-overlay-card">
              <h3>Paused</h3>
              <p>Match falling {pack.meta.name} words to launch interceptors. 5 in a row masters a word!</p>
              <div className="row" style={{ gap: 8, justifyContent: 'center' }}>
                <button className="btn btn-primary" onClick={() => setPaused(false)}>Resume</button>
                <button className="btn btn-secondary" onClick={resetGame}>Restart</button>
              </div>
            </div>
          </div>
        )}

        {gameOver && (
          <div className="arcade-overlay" data-testid="wi-gameover">
            <div className="arcade-overlay-card">
              <h3>Defenses Breached!</h3>
              <p>Wave {wave} · Score <strong>{score}</strong> · <strong>{sessionMastered}</strong> words mastered</p>
              <div className="row" style={{ gap: 8, justifyContent: 'center' }}>
                <button className="btn btn-primary" onClick={resetGame} data-testid="wi-restart">Play Again</button>
                <button className="btn btn-secondary" onClick={onBack}>Back to Lab</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 2x3 Tap-to-Intercept Translation Grid */}
      <div className="wi-grid" data-testid="wi-options">
        {options.map((opt, idx) => (
          <button
            key={opt.id + '-' + idx}
            type="button"
            className={'wi-opt-btn ' + (wrongOptId === opt.id ? 'wrong' : '')}
            onClick={() => handleOptionTap(opt)}
            data-testid={'wi-opt-' + idx}
            data-word-id={opt.id}
            data-target-word={opt.target}
          >
            {opt.english}
          </button>
        ))}
      </div>
    </div>
  );
};

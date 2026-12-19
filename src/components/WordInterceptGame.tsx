import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppSettings, CEFRLevel, DialectOption, LanguagePack, LanguageProgress } from '../types';
import {
  MASTERY_STREAK_TARGET,
  VocabItem,
  extractVocabPool,
  filterVocabPool,
  getAvailableLevels,
  getWordStreak,
  normalizeVocabKey,
  pickDistinctVocab
} from '../engine/vocabGames';
import {
  playExplosion,
  playFortHit,
  playLaserLaunch,
  playMasteredChime,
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
  isMastered: boolean;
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
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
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

const FORT_POSITIONS = [0.15, 0.38, 0.62, 0.85];
const INTERCEPTS_PER_WAVE = 10;

export const WordInterceptGame: React.FC<Props> = ({
  pack,
  dialect,
  settings,
  progress,
  onRecordAnswer,
  onRecordScore,
  onBack
}) => {
  const fullPool = useMemo(() => extractVocabPool(pack, dialect.id), [pack, dialect.id]);
  const availableLevels = useMemo(() => getAvailableLevels(fullPool), [fullPool]);

  const [levelFilter, setLevelFilter] = useState<CEFRLevel | 'ALL'>('ALL');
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
    popups: [] as FloatingText[],
    forts: [2, 2, 2, 2] as number[],
    wave: 1,
    score: 0,
    combo: 0,
    waveIntercepts: 0,
    spawnTimer: 0.4,
    shakeTime: 0,
    radarAngle: 0,
    stars: Array.from({ length: 42 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.68,
      r: 0.6 + Math.random() * 1.4,
      tw: Math.random() * Math.PI * 2
    }))
  });

  const syncOptions = useCallback(() => {
    const sim = simRef.current;
    const active = sim.missiles.filter((m) => !m.intercepted);
    const chosen: VocabItem[] = [];
    const usedIds = new Set<string>();
    const usedEn = new Set<string>();

    // Always include all active incoming missiles' translations (up to 6)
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

    // Fill remaining slots with distinct distractors from active pool
    if (chosen.length < 6) {
      const extra = pickDistinctVocab(poolRef.current, 6 - chosen.length, usedIds, usedEn);
      chosen.push(...extra);
    }

    // Deterministic-feel shuffle only when set changes significantly, or keep stable slot order
    // Sort by hash of id so buttons don't jump around every time one word is added
    chosen.sort((a, b) => {
      const ha = a.id.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7) % 997;
      const hb = b.id.split('').reduce((acc, ch) => acc * 31 + ch.charCodeAt(0), 7) % 997;
      return ha - hb;
    });

    setOptions(chosen);
  }, []);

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
    const picks = pickDistinctVocab(poolRef.current, 1, usedIds, usedEn);
    if (picks.length === 0) return;
    const item = picks[0];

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
    syncOptions();
  }, [syncOptions]);

  const spawnExplosion = (x: number, y: number, color: string, count = 22) => {
    const sim = simRef.current;
    const palette = [color, '#FFD166', '#FFFFFF', '#FF6B6B'];
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const spd = 45 + Math.random() * 140;
      sim.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0,
        maxLife: 0.35 + Math.random() * 0.35,
        size: 1.8 + Math.random() * 3.2,
        color: palette[i % palette.length]
      });
    }
    sim.shockwaves.push({
      x,
      y,
      radius: 6,
      maxRadius: 48,
      life: 0,
      color
    });
  };

  const resetGame = useCallback(() => {
    const sim = simRef.current;
    sim.missiles = [];
    sim.interceptors = [];
    sim.particles = [];
    sim.shockwaves = [];
    sim.popups = [];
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
                  sim.shakeTime = 0.35;
                  spawnExplosion(m.targetX, m.targetY - 6, '#FF4D5A', 28);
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
                spawnExplosion(ic.targetX, ic.targetY, ic.isMastered ? '#FFD166' : '#38BDF8', ic.isMastered ? 32 : 22);
                if (ic.isMastered) playMasteredChime();
                else playExplosion();
                sim.popups.push({
                  x: ic.targetX,
                  y: ic.targetY - 6,
                  vy: -36,
                  text: ic.popupText,
                  sub: ic.isMastered ? '★ MASTERED!' : undefined,
                  life: 0,
                  maxLife: ic.isMastered ? 1.5 : 1.0,
                  color: ic.isMastered ? '#FFD166' : '#7DD3FC'
                });
                syncOptions();
              } else {
                remainingInterceptors.push(ic);
              }
            }
            sim.interceptors = remainingInterceptors;

            // Update particles
            sim.particles = sim.particles.filter((p) => {
              p.life += dt;
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              p.vy += 90 * dt;
              return p.life < p.maxLife;
            });

            // Update shockwaves
            sim.shockwaves = sim.shockwaves.filter((s) => {
              s.life += dt * 2.6;
              s.radius = 6 + (s.maxRadius - 6) * s.life;
              return s.life < 1;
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
            const mag = sim.shakeTime * 14;
            ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
          }

          // Twilight arcade sky
          const sky = ctx.createLinearGradient(0, 0, 0, h);
          sky.addColorStop(0, '#070D1F');
          sky.addColorStop(0.55, '#101C3B');
          sky.addColorStop(0.84, '#1F2A54');
          sky.addColorStop(1, '#182038');
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          // Stars
          const timeSec = now * 0.001;
          for (const st of sim.stars) {
            const alpha = 0.35 + 0.45 * Math.sin(timeSec * 2 + st.tw);
            ctx.fillStyle = 'rgba(226, 238, 255,' + alpha.toFixed(2) + ')';
            ctx.beginPath();
            ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
            ctx.fill();
          }

          // Subtle coastal radar arcs
          ctx.save();
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
          ctx.lineWidth = 1;
          for (let r = 65; r <= 220; r += 55) {
            ctx.beginPath();
            ctx.arc(w / 2, h - 22, r, Math.PI, Math.PI * 2);
            ctx.stroke();
          }
          // Radar sweep beam
          const sweepAng = Math.PI + ((sim.radarAngle / (Math.PI * 2)) * Math.PI);
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
          ctx.beginPath();
          ctx.moveTo(w / 2, h - 22);
          ctx.lineTo(w / 2 + Math.cos(sweepAng) * 230, h - 22 + Math.sin(sweepAng) * 230);
          ctx.stroke();
          ctx.restore();

          // Distant coastal mountains & skyline ridge
          ctx.fillStyle = '#0D152B';
          ctx.beginPath();
          ctx.moveTo(0, h - 24);
          ctx.lineTo(w * 0.12, h - 54);
          ctx.lineTo(w * 0.28, h - 38);
          ctx.lineTo(w * 0.46, h - 62);
          ctx.lineTo(w * 0.64, h - 40);
          ctx.lineTo(w * 0.82, h - 58);
          ctx.lineTo(w, h - 34);
          ctx.lineTo(w, h);
          ctx.lineTo(0, h);
          ctx.closePath();
          ctx.fill();

          // Coastal water & ground ridge
          const groundGrad = ctx.createLinearGradient(0, h - 28, 0, h);
          groundGrad.addColorStop(0, '#1B2848');
          groundGrad.addColorStop(1, '#0A1022');
          ctx.fillStyle = groundGrad;
          ctx.fillRect(0, h - 26, w, 26);

          // Draw 4 defense forts
          FORT_POSITIONS.forEach((px, idx) => {
            const fx = w * px;
            const fy = h - 22;
            const hp = sim.forts[idx];

            if (hp <= 0) {
              // Rubble
              ctx.fillStyle = '#2B3347';
              ctx.beginPath();
              ctx.moveTo(fx - 20, fy + 6);
              ctx.lineTo(fx - 10, fy - 2);
              ctx.lineTo(fx + 2, fy + 2);
              ctx.lineTo(fx + 14, fy - 3);
              ctx.lineTo(fx + 20, fy + 6);
              ctx.closePath();
              ctx.fill();
              return;
            }

            // Shield dome glow for full-HP forts
            if (hp === 2) {
              ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(fx, fy + 4, 23, Math.PI, Math.PI * 2);
              ctx.stroke();
            }

            // Fort base
            ctx.fillStyle = hp === 2 ? '#334870' : '#4C3B4D';
            ctx.beginPath();
            ctx.moveTo(fx - 20, fy + 8);
            ctx.lineTo(fx - 14, fy - 8);
            ctx.lineTo(fx + 14, fy - 8);
            ctx.lineTo(fx + 20, fy + 8);
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = hp === 2 ? '#60A5FA' : '#F97316';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Turret barrel
            ctx.fillStyle = hp === 2 ? '#93C5FD' : '#FDBA74';
            ctx.fillRect(fx - 3, fy - 16, 6, 9);

            // Core light
            ctx.fillStyle = hp === 2 ? '#38BDF8' : '#FB923C';
            ctx.beginPath();
            ctx.arc(fx, fy - 1, 3.2, 0, Math.PI * 2);
            ctx.fill();

            // 2 HP pips under fort
            for (let p = 0; p < 2; p++) {
              ctx.fillStyle = p < hp ? '#34D399' : 'rgba(255,255,255,0.16)';
              ctx.fillRect(fx - 9 + p * 10, fy + 10, 8, 3);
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

          // Draw incoming missiles & word pills
          for (const m of sim.missiles) {
            const urgent = m.uid === lowestUid;
            // Contrail
            const trailGrad = ctx.createLinearGradient(m.startX, m.startY, m.x, m.y);
            trailGrad.addColorStop(0, 'rgba(248, 113, 113, 0.04)');
            trailGrad.addColorStop(1, urgent ? 'rgba(251, 146, 60, 0.85)' : 'rgba(248, 113, 113, 0.55)');
            ctx.strokeStyle = trailGrad;
            ctx.lineWidth = urgent ? 2.6 : 1.8;
            ctx.beginPath();
            ctx.moveTo(m.startX, m.startY);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();

            // Glowing warhead tip
            ctx.fillStyle = urgent ? '#FBBF24' : '#F87171';
            ctx.beginPath();
            ctx.arc(m.x, m.y, urgent ? 4.5 : 3.5, 0, Math.PI * 2);
            ctx.fill();

            // Target reticle on most urgent missile
            if (urgent && !m.intercepted) {
              const pulse = 1 + 0.14 * Math.sin(timeSec * 8);
              ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.arc(m.x, m.y, 11 * pulse, 0, Math.PI * 2);
              ctx.stroke();
            }

            // Word pill above warhead
            const label = m.item.target;
            const sub = pack.meta.scriptType === 'hanzi' && settings.showPinyin && m.item.pinyin ? m.item.pinyin : '';
            ctx.font = '700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
            const textW = ctx.measureText(label).width;
            const pillW = Math.max(66, Math.min(156, textW + 20));
            const pillH = sub ? 39 : 30;
            const px = Math.max(6, Math.min(w - pillW - 6, m.x - pillW / 2));
            const py = Math.max(6, m.y - pillH - 8);

            // Pill background
            ctx.fillStyle = urgent ? 'rgba(30, 41, 78, 0.96)' : 'rgba(15, 23, 48, 0.92)';
            ctx.strokeStyle = urgent ? '#FBBF24' : 'rgba(148, 163, 184, 0.55)';
            ctx.lineWidth = urgent ? 1.8 : 1.2;
            ctx.beginPath();
            ctx.roundRect(px, py, pillW, pillH, 9);
            ctx.fill();
            ctx.stroke();

            // Word text
            ctx.fillStyle = '#F8FAFC';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(label, px + pillW / 2, py + (sub ? 12 : 11.5), pillW - 10);

            if (sub) {
              ctx.font = '500 10px -apple-system, BlinkMacSystemFont, sans-serif';
              ctx.fillStyle = '#93C5FD';
              ctx.fillText(sub, px + pillW / 2, py + 23.5, pillW - 10);
            }

            // 5 streak dots along bottom of pill
            const streak = getWordStreak(progressRef.current, m.item.id);
            const dotY = py + pillH - 5.5;
            for (let d = 0; d < MASTERY_STREAK_TARGET; d++) {
              const dx = px + pillW / 2 + (d - 2) * 7.5;
              ctx.fillStyle = d < streak ? '#34D399' : 'rgba(255, 255, 255, 0.22)';
              ctx.beginPath();
              ctx.arc(dx, dotY, 2.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Draw interceptor rockets
          for (const ic of sim.interceptors) {
            const grad = ctx.createLinearGradient(ic.startX, ic.startY, ic.x, ic.y);
            grad.addColorStop(0, 'rgba(56, 189, 248, 0.12)');
            grad.addColorStop(1, ic.color);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(ic.startX, ic.startY);
            ctx.lineTo(ic.x, ic.y);
            ctx.stroke();

            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(ic.x, ic.y, 4, 0, Math.PI * 2);
            ctx.fill();
          }

          // Shockwaves
          for (const sw of sim.shockwaves) {
            ctx.strokeStyle = sw.color;
            ctx.globalAlpha = Math.max(0, 1 - sw.life);
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = 1;
          }

          // Particles
          for (const p of sim.particles) {
            ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          }

          // Floating popups
          for (const pop of sim.popups) {
            ctx.globalAlpha = Math.max(0, 1 - pop.life / pop.maxLife);
            ctx.textAlign = 'center';
            ctx.font = '800 13px -apple-system, BlinkMacSystemFont, sans-serif';
            ctx.fillStyle = pop.color;
            ctx.fillText(pop.text, pop.x, pop.y);
            if (pop.sub) {
              ctx.font = '700 11px -apple-system, BlinkMacSystemFont, sans-serif';
              ctx.fillStyle = '#FEF08A';
              ctx.fillText(pop.sub, pop.x, pop.y + 14);
            }
            ctx.globalAlpha = 1;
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

      playLaserLaunch();
      if (voiceRef.current) {
        speech.speak(target.item.target, dialect, settings.audioSpeed);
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
        popupText: `+${pts}  ${res.streak}/5`,
        isMastered: res.justMastered
      });

      // Check wave clear (every 10 intercepts)
      if (sim.waveIntercepts >= INTERCEPTS_PER_WAVE) {
        sim.waveIntercepts = 0;
        sim.wave += 1;
        sim.score += 250;
        // Repair 1 damaged fort if any
        const dmgIdx = sim.forts.findIndex((hp) => hp > 0 && hp < 2);
        const deadIdx = sim.forts.findIndex((hp) => hp === 0);
        if (dmgIdx >= 0) sim.forts[dmgIdx] = 2;
        else if (deadIdx >= 0) sim.forts[deadIdx] = 1;
        setWave(sim.wave);
        setScore(sim.score);
        setWaveIntercepts(0);
        setFortHp([...sim.forts]);
        playWaveClear();
        setStatusBanner(`Wave ${sim.wave - 1} Cleared! +250 · Fort Repaired`);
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
    <div className="arcade-shell stack" style={{ gap: 10 }} data-testid="word-intercept-game">
      {/* Compact Header & HUD */}
      <div className="arcade-topbar">
        <button className="btn btn-ghost btn-sm" onClick={onBack} data-testid="wi-back">
          <IconChevronLeft size={16} /> Games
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
              onClick={() => setLevelFilter('ALL')}
            >
              All
            </button>
            {availableLevels.map((lv) => (
              <button
                key={lv}
                className={'chip ' + (levelFilter === lv ? 'active' : '')}
                onClick={() => setLevelFilter(lv)}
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

      {/* Canvas Battlefield */}
      <div className="arcade-canvas-wrap">
        <canvas
          ref={canvasRef}
          className="arcade-canvas"
          style={{ width: '100%', height: 295 }}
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
                <button className="btn btn-secondary" onClick={onBack}>Games Hub</button>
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

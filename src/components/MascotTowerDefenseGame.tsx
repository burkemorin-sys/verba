import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppSettings, CEFRLevel, DialectOption, LanguageId, LanguagePack, LanguageProgress } from '../types';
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
  playTowerPlace,
  playTowerUpgrade,
  playWaveClear,
  playWrong
} from '../engine/sfx';
import { speech } from '../engine/speech';
import { MASCOTS } from './LanguageMascot';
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

type TowerKind = 'blaster' | 'frost' | 'laser' | 'mortar';

interface TowerDef {
  kind: TowerKind;
  name: string;
  cost: number;
  range: number; // normalized fraction of canvas width
  cooldown: number; // seconds
  damage: number;
  color: string;
  accent: string;
  desc: string;
}

const TOWER_DEFS: Record<TowerKind, TowerDef> = {
  blaster: {
    kind: 'blaster',
    name: 'Blaster',
    cost: 25,
    range: 0.25,
    cooldown: 0.55,
    damage: 18,
    color: '#F59E0B',
    accent: '#FEF08A',
    desc: 'Fast twin bolts'
  },
  frost: {
    kind: 'frost',
    name: 'Frost',
    cost: 35,
    range: 0.24,
    cooldown: 0.85,
    damage: 12,
    color: '#38BDF8',
    accent: '#E0F2FE',
    desc: 'Chills & slows'
  },
  laser: {
    kind: 'laser',
    name: 'Laser',
    cost: 45,
    range: 0.29,
    cooldown: 0.45,
    damage: 26,
    color: '#C084FC',
    accent: '#F5D0FE',
    desc: 'High-power beam'
  },
  mortar: {
    kind: 'mortar',
    name: 'Mortar',
    cost: 60,
    range: 0.34,
    cooldown: 1.35,
    damage: 42,
    color: '#EF4444',
    accent: '#FCA5A5',
    desc: 'Splash shells'
  }
};

const TOWER_ORDER: TowerKind[] = ['blaster', 'frost', 'laser', 'mortar'];

// Winding S-curve path in normalized [0..1] coordinates (top-left UFO portal -> bottom-right Mascot Pen)
const PATH_POINTS: [number, number][] = [
  [0.09, 0.16],
  [0.34, 0.16],
  [0.52, 0.22],
  [0.72, 0.22],
  [0.82, 0.34],
  [0.74, 0.48],
  [0.44, 0.48],
  [0.24, 0.54],
  [0.18, 0.68],
  [0.32, 0.80],
  [0.60, 0.80],
  [0.84, 0.82]
];

// 8 circular turret pads positioned neatly along the bends
const PAD_COORDS: [number, number][] = [
  [0.24, 0.31],
  [0.47, 0.35],
  [0.66, 0.35],
  [0.88, 0.50],
  [0.58, 0.63],
  [0.36, 0.66],
  [0.12, 0.84],
  [0.48, 0.92]
];

interface PlacedTower {
  padIdx: number;
  kind: TowerKind;
  level: 1 | 2 | 3;
  invested: number;
  cooldownLeft: number;
  angle: number;
}

type EnemyKind = 'scout' | 'brute' | 'boss';

interface Enemy {
  uid: number;
  kind: EnemyKind;
  hp: number;
  maxHp: number;
  speed: number; // path progress per second
  dist: number; // 0..totalPathLen
  x: number;
  y: number;
  slowTimer: number;
  bounty: number;
  heartCost: number;
  bobPhase: number;
}

interface Projectile {
  uid: number;
  kind: TowerKind | 'hero';
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  targetUid: number;
  t: number;
  duration: number;
  damage: number;
  color: string;
  splashRadius: number;
  slows: boolean;
}

interface BeamEffect {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  life: number;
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

interface FloatPopup {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

function computePathLengths(w: number, h: number) {
  const pts = PATH_POINTS.map(([nx, ny]) => ({ x: nx * w, y: ny * h }));
  const segLens: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = pts[i + 1].x - pts[i].x;
    const dy = pts[i + 1].y - pts[i].y;
    const len = Math.hypot(dx, dy);
    segLens.push(len);
    total += len;
  }
  return { pts, segLens, total };
}

function pointAtDist(
  pts: { x: number; y: number }[],
  segLens: number[],
  dist: number
): { x: number; y: number } {
  let rem = dist;
  for (let i = 0; i < segLens.length; i++) {
    if (rem <= segLens[i] || i === segLens.length - 1) {
      const f = segLens[i] > 0 ? Math.max(0, Math.min(1, rem / segLens[i])) : 0;
      return {
        x: pts[i].x + (pts[i + 1].x - pts[i].x) * f,
        y: pts[i].y + (pts[i + 1].y - pts[i].y) * f
      };
    }
    rem -= segLens[i];
  }
  return pts[pts.length - 1];
}

function upgradeCost(t: PlacedTower): number {
  const base = TOWER_DEFS[t.kind].cost;
  return Math.round(base * (t.level === 1 ? 0.9 : 1.35));
}

function towerDamage(t: PlacedTower): number {
  const base = TOWER_DEFS[t.kind].damage;
  return Math.round(base * (1 + (t.level - 1) * 0.58));
}

function towerRangePx(t: PlacedTower, w: number): number {
  const base = TOWER_DEFS[t.kind].range;
  return base * (1 + (t.level - 1) * 0.12) * w;
}

/** Draw an adorable mini version of the active language's mascot inside the wooden pen. */
function drawMiniMascot(
  ctx: CanvasRenderingContext2D,
  lang: LanguageId,
  cx: number,
  cy: number,
  t: number,
  hurtFlash: number
) {
  const bounce = Math.abs(Math.sin(t * 4.2)) * 3.5;
  const y = cy - bounce;

  ctx.save();
  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 12, 11, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (lang === 'es') {
    // Luma the Llama
    ctx.fillStyle = '#FFF7ED';
    ctx.beginPath();
    ctx.ellipse(cx, y + 3, 10, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Woven Andean blanket
    ctx.fillStyle = '#EF4444';
    ctx.fillRect(cx - 7, y - 1, 14, 6);
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(cx - 7, y + 1, 14, 2);
    // Neck & head
    ctx.fillStyle = '#FFF7ED';
    ctx.beginPath();
    ctx.roundRect(cx - 10, y - 12, 8, 13, 4);
    ctx.fill();
    // Ears
    ctx.beginPath();
    ctx.ellipse(cx - 9, y - 15, 2.2, 4.5, -0.2, 0, Math.PI * 2);
    ctx.ellipse(cx - 4, y - 15, 2.2, 4.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
    // Eye
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(cx - 8, y - 8, 1.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (lang === 'pt') {
    // Capi the Capybara with orange on head
    ctx.fillStyle = '#A16207';
    ctx.beginPath();
    ctx.ellipse(cx, y + 2, 12, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#CA8A04';
    ctx.beginPath();
    ctx.ellipse(cx - 5, y - 3, 7, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Glossy orange on head
    ctx.fillStyle = '#FB923C';
    ctx.beginPath();
    ctx.arc(cx - 4, y - 10, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#22C55E';
    ctx.fillRect(cx - 4.5, y - 15, 2, 3);
    // Eye
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(cx - 8, y - 4, 1.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (lang === 'de') {
    // Bretzel the Dachshund
    ctx.fillStyle = '#9A3412';
    ctx.beginPath();
    ctx.roundRect(cx - 12, y - 1, 22, 9, 5);
    ctx.fill();
    // Head
    ctx.beginPath();
    ctx.arc(cx - 10, y - 5, 6, 0, Math.PI * 2);
    ctx.fill();
    // Floppy ear
    ctx.fillStyle = '#7C2D12';
    ctx.beginPath();
    ctx.ellipse(cx - 7, y - 3, 3, 5, 0.25, 0, Math.PI * 2);
    ctx.fill();
    // Collar
    ctx.fillStyle = '#FACC15';
    ctx.fillRect(cx - 6, y - 1, 3, 8);
    // Eye
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(cx - 12, y - 6, 1.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (lang === 'fr') {
    // Mimi the Beret Cat
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.ellipse(cx, y + 3, 9, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, y - 6, 6.5, 0, Math.PI * 2);
    ctx.fill();
    // Crimson beret
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.ellipse(cx + 1, y - 11.5, 7.5, 3.2, -0.15, 0, Math.PI * 2);
    ctx.fill();
    // Eyes
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(cx - 2.3, y - 6.5, 1.3, 0, Math.PI * 2);
    ctx.arc(cx + 2.3, y - 6.5, 1.3, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Bao the Panda
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.ellipse(cx, y + 3, 10, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, y - 6, 7, 0, Math.PI * 2);
    ctx.fill();
    // Black ears & eye patches
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.arc(cx - 5.5, y - 11.5, 2.8, 0, Math.PI * 2);
    ctx.arc(cx + 5.5, y - 11.5, 2.8, 0, Math.PI * 2);
    ctx.arc(cx - 2.6, y - 6.5, 2, 0, Math.PI * 2);
    ctx.arc(cx + 2.6, y - 6.5, 2, 0, Math.PI * 2);
    ctx.fill();
    // White eye glints
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(cx - 2.6, y - 6.8, 0.8, 0, Math.PI * 2);
    ctx.arc(cx + 2.6, y - 6.8, 0.8, 0, Math.PI * 2);
    ctx.fill();
  }

  if (hurtFlash > 0) {
    ctx.fillStyle = 'rgba(239, 68, 68, 0.85)';
    ctx.font = '800 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('!', cx, y - 18);
  }
  ctx.restore();
}

export const MascotTowerDefenseGame: React.FC<Props> = ({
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
  const mascotInfo = MASCOTS[pack.meta.id] || MASCOTS.es;

  const [levelFilter, setLevelFilter] = useState<CEFRLevel | 'ALL'>('ALL');
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);
  const [voiceOn, setVoiceOn] = useState(true);
  const [speedMult, setSpeedMult] = useState<1 | 2>(1);
  const [autoWave, setAutoWave] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [gold, setGold] = useState(50);
  const [hearts, setHearts] = useState(10);
  const [wave, setWave] = useState(1);
  const [waveActive, setWaveActive] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [sessionMastered, setSessionMastered] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const [selectedPad, setSelectedPad] = useState<number | null>(null);
  const [towers, setTowers] = useState<PlacedTower[]>([]);

  // Vocab match board: 3 pairs (left target tiles, right shuffled English tiles)
  const [boardPairs, setBoardPairs] = useState<VocabItem[]>([]);
  const [rightOrder, setRightOrder] = useState<number[]>([0, 1, 2]);
  const [selLeft, setSelLeft] = useState<number | null>(null);
  const [selRight, setSelRight] = useState<number | null>(null);
  const [wrongFlash, setWrongFlash] = useState<{ left: number; right: number } | null>(null);
  const [masteredToast, setMasteredToast] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const activePool = useMemo(
    () => filterVocabPool(fullPool, progress, levelFilter, unmasteredOnly),
    [fullPool, progress, levelFilter, unmasteredOnly]
  );

  const poolRef = useRef(activePool);
  poolRef.current = activePool;
  const speedRef = useRef(speedMult);
  speedRef.current = speedMult;
  const autoWaveRef = useRef(autoWave);
  autoWaveRef.current = autoWave;
  const voiceRef = useRef(voiceOn);
  voiceRef.current = voiceOn;
  const gameOverRef = useRef(gameOver);
  gameOverRef.current = gameOver;
  const selectedPadRef = useRef(selectedPad);
  selectedPadRef.current = selectedPad;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const uidRef = useRef(1);

  const simRef = useRef({
    towers: [] as PlacedTower[],
    enemies: [] as Enemy[],
    projectiles: [] as Projectile[],
    beams: [] as BeamEffect[],
    particles: [] as Particle[],
    popups: [] as FloatPopup[],
    gold: 50,
    hearts: 10,
    wave: 1,
    score: 0,
    combo: 0,
    waveActive: false,
    spawnQueue: [] as EnemyKind[],
    spawnTimer: 0,
    autoWaveDelay: 1.4,
    speedJoltTimer: 0,
    mascotHurtFlash: 0
  });

  const initBoard = useCallback((pool: VocabItem[]) => {
    const picks = pickDistinctVocab(pool, 3);
    setBoardPairs(picks);
    // Shuffle right indices so it's never trivially aligned
    const order = [0, 1, 2].slice(0, picks.length);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order.length === 3 && order[0] === 0 && order[1] === 1 && order[2] === 2) {
      [order[0], order[1]] = [order[1], order[0]];
    }
    setRightOrder(order);
    setSelLeft(null);
    setSelRight(null);
  }, []);

  const buildWaveQueue = (waveNum: number): EnemyKind[] => {
    const q: EnemyKind[] = [];
    const total = 5 + waveNum * 2;
    for (let i = 0; i < total; i++) {
      if (waveNum >= 2 && i % 3 === 2) q.push('brute');
      else q.push('scout');
    }
    if (waveNum % 3 === 0) q.push('boss');
    return q;
  };

  const startNextWave = useCallback(() => {
    const sim = simRef.current;
    if (sim.waveActive || gameOverRef.current) return;
    sim.waveActive = true;
    sim.spawnQueue = buildWaveQueue(sim.wave);
    sim.spawnTimer = 0.25;
    setWaveActive(true);
  }, []);

  const resetGame = useCallback(() => {
    const sim = simRef.current;
    sim.towers = [];
    sim.enemies = [];
    sim.projectiles = [];
    sim.beams = [];
    sim.particles = [];
    sim.popups = [];
    sim.gold = 50;
    sim.hearts = 10;
    sim.wave = 1;
    sim.score = 0;
    sim.combo = 0;
    sim.waveActive = false;
    sim.spawnQueue = [];
    sim.spawnTimer = 0;
    sim.autoWaveDelay = 1.6;
    sim.speedJoltTimer = 0;
    sim.mascotHurtFlash = 0;

    setGold(50);
    setHearts(10);
    setWave(1);
    setWaveActive(false);
    setScore(0);
    setCombo(0);
    setSessionMastered(0);
    setGameOver(false);
    setTowers([]);
    setSelectedPad(null);
    setStatusBanner(null);
    setMasteredToast(null);
    initBoard(poolRef.current);
  }, [initBoard]);

  useEffect(() => {
    resetGame();
  }, [pack.meta.id, resetGame]);

  // Refresh board when filter changes
  useEffect(() => {
    initBoard(activePool);
  }, [levelFilter, unmasteredOnly, initBoard, activePool]);

  const spawnBurst = (x: number, y: number, color: string, count = 14) => {
    const sim = simRef.current;
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const s = 30 + Math.random() * 85;
      sim.particles.push({
        x,
        y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 0,
        maxLife: 0.28 + Math.random() * 0.24,
        size: 1.6 + Math.random() * 2.5,
        color
      });
    }
  };

  // Main 60fps Tower Defense simulation & render loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const rawDt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const dt = rawDt * speedRef.current;

      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = canvas.clientWidth || 358;
        const h = canvas.clientHeight || 305;
        if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
          canvas.width = Math.round(w * dpr);
          canvas.height = Math.round(h * dpr);
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);

          const sim = simRef.current;
          const { pts, segLens, total: totalPathLen } = computePathLengths(w, h);

          if (!gameOverRef.current) {
            if (sim.speedJoltTimer > 0) sim.speedJoltTimer = Math.max(0, sim.speedJoltTimer - dt);
            if (sim.mascotHurtFlash > 0) sim.mascotHurtFlash = Math.max(0, sim.mascotHurtFlash - rawDt);

            // Auto-wave trigger
            if (!sim.waveActive && autoWaveRef.current) {
              sim.autoWaveDelay -= dt;
              if (sim.autoWaveDelay <= 0) {
                sim.waveActive = true;
                sim.spawnQueue = buildWaveQueue(sim.wave);
                sim.spawnTimer = 0.2;
                setWaveActive(true);
              }
            }

            // Spawn enemies from queue
            if (sim.waveActive && sim.spawnQueue.length > 0) {
              sim.spawnTimer -= dt;
              if (sim.spawnTimer <= 0) {
                const kind = sim.spawnQueue.shift()!;
                const scale = 1 + (sim.wave - 1) * 0.26;
                const maxHp =
                  kind === 'boss' ? Math.round(240 * scale) : kind === 'brute' ? Math.round(88 * scale) : Math.round(42 * scale);
                const speed = kind === 'boss' ? 28 : kind === 'brute' ? 35 : 52;
                const startPt = pts[0];
                sim.enemies.push({
                  uid: uidRef.current++,
                  kind,
                  hp: maxHp,
                  maxHp,
                  speed,
                  dist: 0,
                  x: startPt.x,
                  y: startPt.y,
                  slowTimer: 0,
                  bounty: kind === 'boss' ? 45 : kind === 'brute' ? 14 : 8,
                  heartCost: kind === 'boss' ? 3 : 1,
                  bobPhase: Math.random() * Math.PI * 2
                });
                sim.spawnTimer = kind === 'boss' ? 1.8 : 1.05;
              }
            }

            // Move enemies along path
            const aliveEnemies: Enemy[] = [];
            for (const e of sim.enemies) {
              if (e.hp <= 0) continue;
              if (e.slowTimer > 0) e.slowTimer = Math.max(0, e.slowTimer - dt);
              const slowFactor = e.slowTimer > 0 ? 0.55 : 1;
              const joltFactor = sim.speedJoltTimer > 0 ? 1.55 : 1;
              e.dist += e.speed * slowFactor * joltFactor * dt;
              const pos = pointAtDist(pts, segLens, e.dist);
              e.x = pos.x;
              e.y = pos.y;

              if (e.dist >= totalPathLen) {
                // Reached Mascot Sanctuary!
                sim.hearts = Math.max(0, sim.hearts - e.heartCost);
                sim.mascotHurtFlash = 1.0;
                setHearts(sim.hearts);
                playFortHit();
                spawnBurst(pos.x, pos.y, '#EF4444', 18);
                if (sim.hearts <= 0) {
                  gameOverRef.current = true;
                  setGameOver(true);
                  onRecordScore(sim.score, sim.wave);
                }
                continue;
              }
              aliveEnemies.push(e);
            }
            sim.enemies = aliveEnemies;

            // Towers acquire furthest enemy in range and fire
            for (const tower of sim.towers) {
              if (tower.cooldownLeft > 0) {
                tower.cooldownLeft = Math.max(0, tower.cooldownLeft - dt);
              }
              const [px, py] = PAD_COORDS[tower.padIdx];
              const tx = px * w;
              const ty = py * h;
              const range = towerRangePx(tower, w);

              let best: Enemy | null = null;
              for (const e of sim.enemies) {
                if (e.hp <= 0) continue;
                const d = Math.hypot(e.x - tx, e.y - ty);
                if (d <= range && (!best || e.dist > best.dist)) {
                  best = e;
                }
              }

              if (best) {
                tower.angle = Math.atan2(best.y - ty, best.x - tx);
                if (tower.cooldownLeft <= 0) {
                  const def = TOWER_DEFS[tower.kind];
                  const dmg = towerDamage(tower);
                  tower.cooldownLeft = def.cooldown;

                  if (tower.kind === 'laser') {
                    // Instant glowing plasma beam
                    best.hp -= dmg;
                    sim.beams.push({ x1: tx, y1: ty - 4, x2: best.x, y2: best.y, color: def.color, life: 0 });
                    spawnBurst(best.x, best.y, def.accent, 6);
                    if (best.hp <= 0) {
                      sim.gold += best.bounty;
                      sim.score += best.bounty * 10;
                      setGold(sim.gold);
                      setScore(sim.score);
                      spawnBurst(best.x, best.y, '#C084FC', 14);
                      sim.popups.push({ x: best.x, y: best.y - 8, text: '+' + best.bounty + 'g', color: '#FDE047', life: 0 });
                    }
                  } else {
                    sim.projectiles.push({
                      uid: uidRef.current++,
                      kind: tower.kind,
                      x: tx,
                      y: ty - 4,
                      startX: tx,
                      startY: ty - 4,
                      targetX: best.x,
                      targetY: best.y,
                      targetUid: best.uid,
                      t: 0,
                      duration: tower.kind === 'mortar' ? 0.36 : 0.16,
                      damage: dmg,
                      color: def.color,
                      splashRadius: tower.kind === 'mortar' ? 38 : 0,
                      slows: tower.kind === 'frost'
                    });
                  }
                }
              }
            }

            // Update projectiles
            const nextProj: Projectile[] = [];
            for (const p of sim.projectiles) {
              const target = sim.enemies.find((e) => e.uid === p.targetUid && e.hp > 0);
              if (target) {
                p.targetX = target.x;
                p.targetY = target.y;
              }
              p.t += dt / p.duration;
              const f = Math.min(1, p.t);
              p.x = p.startX + (p.targetX - p.startX) * f;
              // Mortar & hero volleys have a fun vertical arc
              const arc = p.kind === 'mortar' || p.kind === 'hero' ? Math.sin(f * Math.PI) * 26 : 0;
              p.y = p.startY + (p.targetY - p.startY) * f - arc;

              if (p.t >= 1) {
                const applyHit = (enemy: Enemy, dmg: number) => {
                  const wasAlive = enemy.hp > 0;
                  enemy.hp -= dmg;
                  if (p.slows) enemy.slowTimer = Math.max(enemy.slowTimer, 2.4);
                  if (wasAlive && enemy.hp <= 0) {
                    sim.gold += enemy.bounty;
                    sim.score += enemy.bounty * 10;
                    setGold(sim.gold);
                    setScore(sim.score);
                    spawnBurst(enemy.x, enemy.y, p.color, 16);
                    sim.popups.push({ x: enemy.x, y: enemy.y - 8, text: '+' + enemy.bounty + 'g', color: '#FDE047', life: 0 });
                  }
                };

                if (p.splashRadius > 0) {
                  for (const e of sim.enemies) {
                    if (e.hp > 0 && Math.hypot(e.x - p.targetX, e.y - p.targetY) <= p.splashRadius) {
                      applyHit(e, p.damage);
                    }
                  }
                  spawnBurst(p.targetX, p.targetY, '#FB923C', 18);
                } else if (target) {
                  applyHit(target, p.damage);
                  spawnBurst(p.targetX, p.targetY, p.color, 7);
                }
              } else {
                nextProj.push(p);
              }
            }
            sim.projectiles = nextProj;

            // Check wave complete
            if (sim.waveActive && sim.spawnQueue.length === 0 && sim.enemies.length === 0) {
              sim.waveActive = false;
              const bonusGold = 15 + sim.wave * 5;
              sim.gold += bonusGold;
              sim.score += 150 * sim.wave;
              const clearedWave = sim.wave;
              sim.wave += 1;
              sim.autoWaveDelay = 3.2;
              setWaveActive(false);
              setWave(sim.wave);
              setGold(sim.gold);
              setScore(sim.score);
              playWaveClear();
              onRecordScore(sim.score, sim.wave);
              setStatusBanner(`Wave ${clearedWave} Cleared! +${bonusGold}g`);
              window.setTimeout(() => setStatusBanner(null), 2200);
            }

            // Decay beams, particles, popups
            sim.beams = sim.beams.filter((b) => {
              b.life += dt * 4.5;
              return b.life < 1;
            });
            sim.particles = sim.particles.filter((p) => {
              p.life += dt;
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              return p.life < p.maxLife;
            });
            sim.popups = sim.popups.filter((p) => {
              p.life += dt * 1.1;
              p.y -= 24 * dt;
              return p.life < 1;
            });
          }

          // ---------- RENDER TOWER MADNESS MEADOW ----------
          const timeSec = now * 0.001;

          // Lush green meadow background with subtle sunlit gradient
          const meadowGrad = ctx.createLinearGradient(0, 0, w, h);
          meadowGrad.addColorStop(0, '#4E9F4D');
          meadowGrad.addColorStop(0.5, '#5BB352');
          meadowGrad.addColorStop(1, '#3F8E47');
          ctx.fillStyle = meadowGrad;
          ctx.fillRect(0, 0, w, h);

          // Soft sunlit hill patches for 3D Tower Madness depth
          ctx.fillStyle = 'rgba(134, 239, 172, 0.16)';
          ctx.beginPath();
          ctx.ellipse(w * 0.25, h * 0.25, 95, 58, -0.2, 0, Math.PI * 2);
          ctx.ellipse(w * 0.72, h * 0.66, 105, 64, 0.2, 0, Math.PI * 2);
          ctx.fill();

          // Cute decorative pine trees & mossy rocks around borders
          const trees: [number, number, number][] = [
            [0.92, 0.14, 1.0],
            [0.86, 0.20, 0.85],
            [0.06, 0.44, 0.95],
            [0.08, 0.56, 0.8],
            [0.93, 0.66, 0.9],
            [0.24, 0.94, 0.82]
          ];
          for (const [tx, ty, sc] of trees) {
            const x = tx * w;
            const y = ty * h;
            ctx.fillStyle = 'rgba(0,0,0,0.18)';
            ctx.beginPath();
            ctx.ellipse(x + 2, y + 8 * sc, 9 * sc, 4 * sc, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#1E5B32';
            ctx.beginPath();
            ctx.moveTo(x, y - 14 * sc);
            ctx.lineTo(x - 9 * sc, y + 6 * sc);
            ctx.lineTo(x + 9 * sc, y + 6 * sc);
            ctx.closePath();
            ctx.fill();
            ctx.fillStyle = '#2E7D44';
            ctx.beginPath();
            ctx.moveTo(x, y - 17 * sc);
            ctx.lineTo(x - 7 * sc, y - 1 * sc);
            ctx.lineTo(x + 7 * sc, y - 1 * sc);
            ctx.closePath();
            ctx.fill();
          }

          // Winding stone/dirt path (outer dark rim + warm sandy interior)
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.strokeStyle = '#785A3C';
          ctx.lineWidth = 28;
          ctx.beginPath();
          pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
          ctx.stroke();

          ctx.strokeStyle = '#D6B98C';
          ctx.lineWidth = 22;
          ctx.beginPath();
          pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
          ctx.stroke();

          // Dashed center track line
          ctx.save();
          ctx.strokeStyle = 'rgba(138, 102, 66, 0.35)';
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 8]);
          ctx.beginPath();
          pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
          ctx.stroke();
          ctx.restore();

          // Top-left Alien UFO Portal
          const portal = pts[0];
          ctx.save();
          ctx.translate(portal.x, portal.y);
          ctx.rotate(timeSec * 1.8);
          const pGrad = ctx.createRadialGradient(0, 0, 3, 0, 0, 19);
          pGrad.addColorStop(0, '#F0ABFC');
          pGrad.addColorStop(0.5, '#7C3AED');
          pGrad.addColorStop(1, 'rgba(56, 189, 248, 0.1)');
          ctx.fillStyle = pGrad;
          ctx.beginPath();
          ctx.arc(0, 0, 19, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, 13, 0, Math.PI * 1.3);
          ctx.stroke();
          ctx.restore();

          // Bottom-right Wooden-Fenced Mascot Sanctuary Pen
          const pen = pts[pts.length - 1];
          const penX = pen.x - 4;
          const penY = pen.y - 2;
          ctx.fillStyle = '#65C466';
          ctx.strokeStyle = '#92400E';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(penX - 28, penY - 22, 56, 44, 10);
          ctx.fill();
          ctx.stroke();
          // Picket fence posts
          ctx.fillStyle = '#FEF3C7';
          for (let fx = -24; fx <= 24; fx += 12) {
            ctx.fillRect(penX + fx - 2, penY - 25, 4, 8);
            ctx.fillRect(penX + fx - 2, penY + 18, 4, 8);
          }
          // Draw active language's mini mascot inside the pen!
          drawMiniMascot(ctx, pack.meta.id, penX, penY, timeSec, sim.mascotHurtFlash);

          // Selected tower range ring (drawn underneath towers)
          if (selectedPadRef.current !== null) {
            const selTower = sim.towers.find((t) => t.padIdx === selectedPadRef.current);
            if (selTower) {
              const [sx, sy] = PAD_COORDS[selTower.padIdx];
              const rad = towerRangePx(selTower, w);
              ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.arc(sx * w, sy * h, rad, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }
          }

          // Draw 8 circular turret pads & placed towers
          PAD_COORDS.forEach(([nx, ny], idx) => {
            const px = nx * w;
            const py = ny * h;
            const tower = sim.towers.find((t) => t.padIdx === idx);
            const isSel = selectedPadRef.current === idx;

            // Pad shadow + stone ring
            ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
            ctx.beginPath();
            ctx.ellipse(px, py + 4, 16, 13, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = tower ? '#334155' : 'rgba(241, 245, 249, 0.85)';
            ctx.strokeStyle = isSel
              ? '#FACC15'
              : !tower && sim.gold >= 25
              ? '#FEF08A'
              : '#64748B';
            ctx.lineWidth = isSel ? 2.8 : 1.8;
            ctx.beginPath();
            ctx.ellipse(px, py, 15, 13, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            if (!tower) {
              // Build '+' sign on open pad
              ctx.strokeStyle = sim.gold >= 25 ? '#15803D' : '#64748B';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(px - 5, py);
              ctx.lineTo(px + 5, py);
              ctx.moveTo(px, py - 5);
              ctx.lineTo(px, py + 5);
              ctx.stroke();
            } else {
              const def = TOWER_DEFS[tower.kind];
              // 3D turret base
              ctx.fillStyle = def.color;
              ctx.beginPath();
              ctx.arc(px, py - 2, 10.5, 0, Math.PI * 2);
              ctx.fill();
              ctx.strokeStyle = '#0F172A';
              ctx.lineWidth = 1.4;
              ctx.stroke();

              // Rotating turret barrel / crystal
              ctx.save();
              ctx.translate(px, py - 2);
              ctx.rotate(tower.angle);
              if (tower.kind === 'frost') {
                // Crystal diamond
                ctx.fillStyle = def.accent;
                ctx.beginPath();
                ctx.moveTo(9, 0);
                ctx.lineTo(0, -5);
                ctx.lineTo(-6, 0);
                ctx.lineTo(0, 5);
                ctx.closePath();
                ctx.fill();
              } else if (tower.kind === 'mortar') {
                ctx.fillStyle = '#1E293B';
                ctx.fillRect(-3, -4.5, 13, 9);
                ctx.fillStyle = def.accent;
                ctx.fillRect(6, -3, 4, 6);
              } else if (tower.kind === 'laser') {
                ctx.fillStyle = def.accent;
                ctx.fillRect(0, -2.5, 12, 5);
                ctx.beginPath();
                ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
                ctx.fill();
              } else {
                // Twin blaster barrels
                ctx.fillStyle = '#1E293B';
                ctx.fillRect(2, -4.5, 10, 3);
                ctx.fillRect(2, 1.5, 10, 3);
                ctx.fillStyle = def.accent;
                ctx.beginPath();
                ctx.arc(0, 0, 4, 0, Math.PI * 2);
                ctx.fill();
              }
              ctx.restore();

              // Level stars under turret
              ctx.fillStyle = '#FACC15';
              ctx.font = '700 8px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('★'.repeat(tower.level), px, py + 11);
            }
          });

          // Draw Alien Invaders
          for (const e of sim.enemies) {
            const bob = Math.sin(timeSec * 8 + e.bobPhase) * 2;
            const ey = e.y + bob;
            const r = e.kind === 'boss' ? 14 : e.kind === 'brute' ? 10 : 7.5;

            // Ground shadow
            ctx.fillStyle = 'rgba(0,0,0,0.28)';
            ctx.beginPath();
            ctx.ellipse(e.x, e.y + r * 0.7, r * 0.9, r * 0.35, 0, 0, Math.PI * 2);
            ctx.fill();

            // Body color (icy tint when chilled)
            const chilled = e.slowTimer > 0;
            const bodyColor = chilled
              ? '#38BDF8'
              : e.kind === 'boss'
              ? '#DC2626'
              : e.kind === 'brute'
              ? '#7C3AED'
              : '#84CC16';

            ctx.fillStyle = bodyColor;
            ctx.strokeStyle = '#0F172A';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(e.x, ey, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Alien visor / eyes
            ctx.fillStyle = e.kind === 'boss' ? '#FEF08A' : '#FFFFFF';
            ctx.beginPath();
            ctx.arc(e.x - r * 0.32, ey - r * 0.12, r * 0.24, 0, Math.PI * 2);
            ctx.arc(e.x + r * 0.32, ey - r * 0.12, r * 0.24, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#0F172A';
            ctx.beginPath();
            ctx.arc(e.x - r * 0.32, ey - r * 0.12, r * 0.11, 0, Math.PI * 2);
            ctx.arc(e.x + r * 0.32, ey - r * 0.12, r * 0.11, 0, Math.PI * 2);
            ctx.fill();

            // HP bar
            const barW = r * 2.4;
            const hpFrac = Math.max(0, e.hp / e.maxHp);
            ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
            ctx.fillRect(e.x - barW / 2, ey - r - 7, barW, 4);
            ctx.fillStyle = hpFrac > 0.5 ? '#22C55E' : hpFrac > 0.25 ? '#FACC15' : '#EF4444';
            ctx.fillRect(e.x - barW / 2, ey - r - 7, barW * hpFrac, 4);
          }

          // Plasma laser beams
          for (const b of sim.beams) {
            ctx.save();
            ctx.globalAlpha = Math.max(0, 1 - b.life);
            ctx.strokeStyle = b.color;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(b.x1, b.y1);
            ctx.lineTo(b.x2, b.y2);
            ctx.stroke();
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.restore();
          }

          // Projectiles
          for (const p of sim.projectiles) {
            ctx.fillStyle = p.kind === 'hero' ? '#FACC15' : p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.kind === 'mortar' || p.kind === 'hero' ? 4.8 : 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          // Particles
          for (const pt of sim.particles) {
            ctx.globalAlpha = Math.max(0, 1 - pt.life / pt.maxLife);
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
          }

          // Floating gold / damage popups
          for (const pop of sim.popups) {
            ctx.globalAlpha = Math.max(0, 1 - pop.life);
            ctx.font = '800 11.5px -apple-system, BlinkMacSystemFont, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = pop.color;
            ctx.fillText(pop.text, pop.x, pop.y);
            ctx.globalAlpha = 1;
          }

          ctx.restore();
        }
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [onRecordScore, pack.meta.id]);

  // Handle canvas tap to select a build pad
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameOver) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    let hitIdx: number | null = null;
    let bestDist = 30;
    PAD_COORDS.forEach(([nx, ny], idx) => {
      const d = Math.hypot(nx * rect.width - x, ny * rect.height - y);
      if (d < bestDist) {
        bestDist = d;
        hitIdx = idx;
      }
    });
    setSelectedPad(hitIdx);
  };

  const handleBuildTower = (kind: TowerKind) => {
    if (selectedPad === null) return;
    const sim = simRef.current;
    const def = TOWER_DEFS[kind];
    if (sim.gold < def.cost) return;
    if (sim.towers.some((t) => t.padIdx === selectedPad)) return;

    const placed: PlacedTower = {
      padIdx: selectedPad,
      kind,
      level: 1,
      invested: def.cost,
      cooldownLeft: 0.1,
      angle: 0
    };
    sim.gold -= def.cost;
    sim.towers = [...sim.towers, placed];
    setGold(sim.gold);
    setTowers([...sim.towers]);
    playTowerPlace();
  };

  const handleUpgradeTower = () => {
    if (selectedPad === null) return;
    const sim = simRef.current;
    const t = sim.towers.find((x) => x.padIdx === selectedPad);
    if (!t || t.level >= 3) return;
    const cost = upgradeCost(t);
    if (sim.gold < cost) return;
    sim.gold -= cost;
    t.level = (t.level + 1) as 2 | 3;
    t.invested += cost;
    setGold(sim.gold);
    setTowers([...sim.towers]);
    playTowerUpgrade();
  };

  const handleSellTower = () => {
    if (selectedPad === null) return;
    const sim = simRef.current;
    const idx = sim.towers.findIndex((x) => x.padIdx === selectedPad);
    if (idx < 0) return;
    const refund = Math.round(sim.towers[idx].invested * 0.7);
    sim.towers.splice(idx, 1);
    sim.gold += refund;
    setGold(sim.gold);
    setTowers([...sim.towers]);
    setSelectedPad(null);
    playTowerPlace();
  };

  // Evaluate a vocab pair match
  const evaluateMatch = (leftIdx: number, rightPairIdx: number) => {
    const leftItem = boardPairs[leftIdx];
    const rightItem = boardPairs[rightPairIdx];
    if (!leftItem || !rightItem) return;

    const sim = simRef.current;
    const isMatch =
      leftItem.id === rightItem.id ||
      normalizeVocabKey(leftItem.english) === normalizeVocabKey(rightItem.english);

    if (isMatch) {
      const res = onRecordAnswer(leftItem, true);
      sim.combo += 1;
      const goldEarned = Math.min(25, 15 + Math.floor((sim.combo - 1) / 2) * 2);
      sim.gold += goldEarned;
      sim.score += 50 + sim.combo * 10;
      setGold(sim.gold);
      setScore(sim.score);
      setCombo(sim.combo);
      onRecordScore(sim.score, sim.wave);

      // Fire Mascot Hero Volley from the Sanctuary at the lead alien!
      const canvas = canvasRef.current;
      const w = canvas ? canvas.clientWidth || 358 : 358;
      const h = canvas ? canvas.clientHeight || 305 : 305;
      const pen = PATH_POINTS[PATH_POINTS.length - 1];
      const lead = [...sim.enemies].sort((a, b) => b.dist - a.dist)[0];
      if (lead) {
        sim.projectiles.push({
          uid: uidRef.current++,
          kind: 'hero',
          x: pen[0] * w,
          y: pen[1] * h - 10,
          startX: pen[0] * w,
          startY: pen[1] * h - 10,
          targetX: lead.x,
          targetY: lead.y,
          targetUid: lead.uid,
          t: 0,
          duration: 0.24,
          damage: 28 + sim.wave * 6,
          color: '#FACC15',
          splashRadius: 0,
          slows: false
        });
      }
      sim.popups.push({
        x: pen[0] * w - 6,
        y: pen[1] * h - 28,
        text: `+${goldEarned}g (${res.streak}/5)`,
        color: res.justMastered ? '#FEF08A' : '#86EFAC',
        life: 0
      });

      if (res.justMastered) {
        setSessionMastered((n) => n + 1);
        playMasteredChime();
        setMasteredToast(`✨ Mastered! (5/5) ${leftItem.target} · ${leftItem.english}`);
        window.setTimeout(() => setMasteredToast(null), 2600);
      } else {
        playLaserLaunch();
        playExplosion();
      }

      if (voiceRef.current) {
        speech.speak(leftItem.target, dialect, settings.audioSpeed);
      }

      // Replace the matched slot with a fresh distinct word
      const excludeIds = new Set(boardPairs.map((b) => b.id));
      const excludeEn = new Set(boardPairs.map((b) => normalizeVocabKey(b.english)));
      const [fresh] = pickDistinctVocab(poolRef.current, 1, excludeIds, excludeEn);
      const nextPairs = [...boardPairs];
      if (fresh) {
        nextPairs[leftIdx] = fresh;
      } else {
        const [fallback] = pickDistinctVocab(poolRef.current, 1);
        if (fallback) nextPairs[leftIdx] = fallback;
      }
      setBoardPairs(nextPairs);
      // Re-shuffle right column order so next match stays engaging
      const order = [0, 1, 2].slice(0, nextPairs.length);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      setRightOrder(order);
      setSelLeft(null);
      setSelRight(null);
    } else {
      // Wrong match: reset streak on left word + 1.5s alien speed jolt!
      sim.combo = 0;
      sim.speedJoltTimer = 1.5;
      setCombo(0);
      onRecordAnswer(leftItem, false);
      playWrong();
      setWrongFlash({ left: leftIdx, right: rightPairIdx });
      setStatusBanner(`Miss! Aliens sped up · streak reset on "${leftItem.target}"`);
      window.setTimeout(() => {
        setWrongFlash(null);
        setSelLeft(null);
        setSelRight(null);
      }, 380);
      window.setTimeout(() => setStatusBanner(null), 1600);
    }
  };

  const handleSelectLeft = (idx: number) => {
    if (gameOver) return;
    if (selRight !== null) {
      evaluateMatch(idx, selRight);
    } else {
      setSelLeft(selLeft === idx ? null : idx);
    }
  };

  const handleSelectRight = (pairIdx: number) => {
    if (gameOver) return;
    if (selLeft !== null) {
      evaluateMatch(selLeft, pairIdx);
    } else {
      setSelRight(selRight === pairIdx ? null : pairIdx);
    }
  };

  const selectedTower = selectedPad !== null ? towers.find((t) => t.padIdx === selectedPad) || null : null;

  return (
    <div className="arcade-shell stack" style={{ gap: 10 }} data-testid="mascot-td-game">
      {/* Compact Header */}
      <div className="arcade-topbar">
        <button className="btn btn-ghost btn-sm" onClick={onBack} data-testid="mtd-back">
          <IconChevronLeft size={16} /> Games
        </button>
        <div className="arcade-title-group">
          <span className="arcade-title">Mascot Tower Defense</span>
          <span className="arcade-sub">Defend {mascotInfo.name} · Wave {wave}</span>
        </div>
        <div className="row" style={{ gap: 5 }}>
          <button
            className={'btn btn-sm ' + (voiceOn ? 'btn-secondary' : 'btn-ghost')}
            onClick={() => setVoiceOn((v) => !v)}
            aria-label="Toggle spoken word audio"
          >
            <IconVolume size={15} />
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setSpeedMult((s) => (s === 1 ? 2 : 1))}
            data-testid="mtd-speed-btn"
          >
            {speedMult}×
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setShowFilters((s) => !s)}
            data-testid="mtd-filter-btn"
          >
            {levelFilter === 'ALL' ? 'All' : levelFilter}
          </button>
        </div>
      </div>

      {/* Collapsible Level & Mastery Filter Strip */}
      {showFilters && (
        <div className="arcade-filter-bar" data-testid="mtd-filters">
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

      {/* Live HUD Row */}
      <div className="arcade-hud-row">
        <div className="arcade-stat-pill gold">
          <span className="arcade-stat-label">Gold</span>
          <strong data-testid="mtd-gold">🪙 {gold}g</strong>
        </div>
        <div className="arcade-stat-pill">
          <span className="arcade-stat-label">{mascotInfo.name}</span>
          <strong data-testid="mtd-hearts">❤️ {hearts}/10</strong>
        </div>
        <div className="arcade-stat-pill">
          <span className="arcade-stat-label">Score</span>
          <strong data-testid="mtd-score">{score}</strong>
        </div>
        <div className="arcade-stat-pill accent">
          <span className="arcade-stat-label">Mastered</span>
          <strong data-testid="mtd-mastered">★ {sessionMastered}</strong>
        </div>
      </div>

      {/* Tower Madness Meadow Battlefield Canvas */}
      <div className="arcade-canvas-wrap">
        <canvas
          ref={canvasRef}
          className="arcade-canvas"
          style={{ width: '100%', height: 285, cursor: 'pointer' }}
          onClick={handleCanvasClick}
          data-testid="mtd-canvas"
        />

        {/* Subtle Wave Control Pill on top-right of canvas */}
        <div className="mtd-wave-controls">
          {!waveActive && !gameOver && (
            <button className="mtd-wave-btn" onClick={startNextWave} data-testid="mtd-start-wave">
              ▶ Wave {wave}
            </button>
          )}
          <button
            className={'mtd-auto-btn ' + (autoWave ? 'on' : '')}
            onClick={() => setAutoWave((a) => !a)}
            title="Auto-start waves"
          >
            Auto {autoWave ? 'ON' : 'OFF'}
          </button>
        </div>

        {masteredToast && (
          <div className="arcade-mastered-toast" data-testid="mtd-mastered-toast">
            {masteredToast}
          </div>
        )}

        {statusBanner && !masteredToast && (
          <div className="arcade-status-banner">{statusBanner}</div>
        )}

        {gameOver && (
          <div className="arcade-overlay" data-testid="mtd-gameover">
            <div className="arcade-overlay-card">
              <h3>Aliens Reached {mascotInfo.name}!</h3>
              <p>Wave {wave} · Score <strong>{score}</strong> · <strong>{sessionMastered}</strong> words mastered</p>
              <div className="row" style={{ gap: 8, justifyContent: 'center' }}>
                <button className="btn btn-primary" onClick={resetGame} data-testid="mtd-restart">Play Again</button>
                <button className="btn btn-secondary" onClick={onBack}>Games Hub</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Compact Tower Build / Upgrade Bar */}
      <div className="mtd-build-bar" data-testid="mtd-build-bar">
        {selectedPad === null ? (
          <div className="mtd-build-hint">
            <span>Tap any <strong>+ pad</strong> on the meadow to build a tower · Match words below for <strong>+15g</strong> &amp; hero volleys!</span>
          </div>
        ) : selectedTower ? (
          <div className="mtd-tower-actions">
            <div className="mtd-tower-info">
              <strong>{TOWER_DEFS[selectedTower.kind].name} Lv.{selectedTower.level}</strong>
              <span>{TOWER_DEFS[selectedTower.kind].desc}</span>
            </div>
            <div className="row" style={{ gap: 6 }}>
              {selectedTower.level < 3 ? (
                <button
                  className="btn btn-primary btn-sm"
                  disabled={gold < upgradeCost(selectedTower)}
                  onClick={handleUpgradeTower}
                  data-testid="mtd-upgrade-btn"
                >
                  Upgrade ({upgradeCost(selectedTower)}g)
                </button>
              ) : (
                <span className="pill pill-ok">MAX Lv.3</span>
              )}
              <button className="btn btn-secondary btn-sm" onClick={handleSellTower} data-testid="mtd-sell-btn">
                Sell (+{Math.round(selectedTower.invested * 0.7)}g)
              </button>
            </div>
          </div>
        ) : (
          <div className="mtd-tower-picker">
            {TOWER_ORDER.map((kind) => {
              const def = TOWER_DEFS[kind];
              const canAfford = gold >= def.cost;
              return (
                <button
                  key={kind}
                  type="button"
                  className={'mtd-tower-btn ' + (canAfford ? '' : 'locked')}
                  disabled={!canAfford}
                  onClick={() => handleBuildTower(kind)}
                  data-testid={'mtd-build-' + kind}
                >
                  <span className="mtd-tower-dot" style={{ background: def.color }} />
                  <span className="mtd-tower-name">{def.name}</span>
                  <span className="mtd-tower-cost">{def.cost}g</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Vocab Match Board (3 target left, 3 English right) */}
      <div className="mtd-match-board" data-testid="mtd-match-board">
        <div className="mtd-match-col">
          {boardPairs.map((item, idx) => {
            const streak = getWordStreak(progress, item.id);
            const isSel = selLeft === idx;
            const isWrong = wrongFlash?.left === idx;
            return (
              <button
                key={'L-' + item.id + '-' + idx}
                type="button"
                className={'mtd-tile target ' + (isSel ? 'selected ' : '') + (isWrong ? 'wrong' : '')}
                onClick={() => handleSelectLeft(idx)}
                data-testid={'mtd-target-' + idx}
                data-word-id={item.id}
              >
                <span className="mtd-tile-main">{item.target}</span>
                {pack.meta.scriptType === 'hanzi' && settings.showPinyin && item.pinyin && (
                  <span className="mtd-tile-pinyin">{item.pinyin}</span>
                )}
                <span className="mtd-streak-dots" aria-label={streak + ' of 5 streak'}>
                  {Array.from({ length: MASTERY_STREAK_TARGET }, (_, d) => (
                    <span key={d} className={'mtd-dot ' + (d < streak ? 'on' : '')} />
                  ))}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mtd-match-col">
          {rightOrder.map((pairIdx, pos) => {
            const item = boardPairs[pairIdx];
            if (!item) return null;
            const isSel = selRight === pairIdx;
            const isWrong = wrongFlash?.right === pairIdx;
            return (
              <button
                key={'R-' + item.id + '-' + pos}
                type="button"
                className={'mtd-tile english ' + (isSel ? 'selected ' : '') + (isWrong ? 'wrong' : '')}
                onClick={() => handleSelectRight(pairIdx)}
                data-testid={'mtd-en-' + pos}
                data-word-id={item.id}
              >
                <span className="mtd-tile-main">{item.english}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useRef } from 'react';
import { LanguageId } from '../types';

interface Theme {
  title: string;
  sub: string;
  emoji: string;
  colors: string[];
  shapes: ParticleShape[];
  button: string;
}

type ParticleShape = 'ribbon' | 'star' | 'candy' | 'feather' | 'spark' | 'petal' | 'confetti';

const THEMES: Record<string, Theme> = {
  es: {
    title: '¡Día Completo!',
    sub: '¡Bien hecho! You finished all 4 steps of today’s plan.',
    emoji: '🪅',
    colors: ['#F72585', '#FFD60A', '#3A86FF', '#06D6A0', '#FF7B00', '#9B5DE5', '#EF476F'],
    shapes: ['ribbon', 'star', 'candy', 'ribbon', 'confetti'],
    button: '¡Gracias!'
  },
  pt: {
    title: 'Dia Completo!',
    sub: 'Parabéns! You finished all 4 steps of today’s plan.',
    emoji: '🎭',
    colors: ['#1FA35B', '#FFD23F', '#E5177B', '#2BB3A8', '#8E44AD', '#FF8C1A'],
    shapes: ['feather', 'confetti', 'spark', 'feather'],
    button: 'Obrigado!'
  },
  de: {
    title: 'Tagesziel erreicht!',
    sub: 'Ausgezeichnet! You finished all 4 steps of today’s plan.',
    emoji: '🎆',
    colors: ['#F2C14E', '#4F7FA8', '#FFFFFF', '#D9A93A', '#7FB3D5'],
    shapes: ['spark', 'ribbon', 'confetti'],
    button: 'Weiter so!'
  },
  fr: {
    title: 'Journée réussie !',
    sub: 'Bravo ! You finished all 4 steps of today’s plan.',
    emoji: '✨',
    colors: ['#2456C4', '#FFFFFF', '#E23B4E', '#E8C36A', '#F4D58D'],
    shapes: ['spark', 'confetti', 'star'],
    button: 'Merci !'
  },
  zh: {
    title: '今日目标完成！',
    sub: '太棒了！You finished all 4 steps of today’s plan.',
    emoji: '🏮',
    colors: ['#E23B2E', '#F2C14E', '#FFD97A', '#C8202F', '#FFF1C9'],
    shapes: ['spark', 'petal', 'confetti'],
    button: '谢谢！'
  }
};

interface P {
  x: number; y: number; vx: number; vy: number; rot: number; vr: number;
  w: number; h: number; color: string; shape: ParticleShape; life: number; sway: number; gravity: number; drag: number;
}

function star(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 === 0 ? r : r * 0.45;
    ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
}

const CelebrationCanvas: React.FC<{ lang: string }> = ({ lang }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const theme = THEMES[lang] || THEMES.es;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 0, H = 0;
    const resize = () => {
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const parts: P[] = [];
    const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
    const fireworks = lang === 'de' || lang === 'fr';
    const lanterns = lang === 'zh';

    const burst = (cx: number, cy: number, n: number, speed: number) => {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = speed * (0.35 + Math.random() * 0.65);
        parts.push({
          x: cx, y: cy,
          vx: Math.cos(a) * s, vy: Math.sin(a) * s - speed * 0.35,
          rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
          w: 5 + Math.random() * 7, h: 9 + Math.random() * 14,
          color: pick(theme.colors), shape: pick(theme.shapes),
          life: 1, sway: Math.random() * Math.PI * 2,
          gravity: fireworks ? 0.05 : 0.11,
          drag: fireworks ? 0.975 : 0.985
        });
      }
    };
    const rain = (n: number) => {
      for (let i = 0; i < n; i++) {
        parts.push({
          x: Math.random() * W, y: -20 - Math.random() * H * 0.5,
          vx: (Math.random() - 0.5) * 0.6, vy: lanterns ? -(0.3 + Math.random() * 0.6) : 0.8 + Math.random() * 1.4,
          rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.12,
          w: 4 + Math.random() * 5, h: 8 + Math.random() * 10,
          color: pick(theme.colors), shape: pick(theme.shapes),
          life: 1, sway: Math.random() * Math.PI * 2, gravity: lanterns ? 0 : 0.012, drag: 0.999
        });
      }
    };

    const timers: number[] = [];
    const cx = W / 2, cy = H * 0.36;
    if (fireworks) {
      burst(cx, cy, 70, 7);
      timers.push(window.setTimeout(() => burst(W * 0.22, H * 0.28, 55, 6), 450));
      timers.push(window.setTimeout(() => burst(W * 0.78, H * 0.24, 55, 6), 850));
      timers.push(window.setTimeout(() => burst(W * 0.5, H * 0.18, 60, 6.5), 1300));
    } else {
      // Piñata / carnival / lantern burst from the centerpiece
      burst(cx, cy, lang === 'es' ? 130 : 100, 8.5);
      timers.push(window.setTimeout(() => rain(lanterns ? 40 : 50), 350));
    }

    let raf = 0;
    const start = performance.now();
    const DURATION = 5200;
    const frame = (now: number) => {
      const t = now - start;
      ctx.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.sway += 0.05;
        p.vx *= p.drag; p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx + Math.sin(p.sway) * 0.6;
        p.y += p.vy;
        p.rot += p.vr;
        if (t > DURATION - 1200) p.life = Math.max(0, (DURATION - t) / 1200);
        if (p.y > H + 40 || p.y < -80) continue;
        ctx.save();
        ctx.globalAlpha = p.life * (p.shape === 'spark' ? 0.7 + 0.3 * Math.sin(p.sway * 3) : 1);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === 'ribbon') {
          ctx.beginPath();
          ctx.moveTo(-p.w / 2, -p.h / 2);
          ctx.quadraticCurveTo(p.w, -p.h / 6, -p.w / 2, p.h / 6);
          ctx.quadraticCurveTo(p.w, p.h / 2, p.w / 2, p.h / 2);
          ctx.lineTo(p.w / 2, -p.h / 2);
          ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'star') {
          star(ctx, p.w * 0.8);
        } else if (p.shape === 'candy') {
          ctx.beginPath();
          ctx.arc(0, 0, p.w * 0.55, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.moveTo(-p.w * 0.5, 0); ctx.lineTo(-p.w * 1.1, -p.w * 0.45); ctx.lineTo(-p.w * 1.1, p.w * 0.45); ctx.closePath();
          ctx.moveTo(p.w * 0.5, 0); ctx.lineTo(p.w * 1.1, -p.w * 0.45); ctx.lineTo(p.w * 1.1, p.w * 0.45); ctx.closePath();
          ctx.fill();
        } else if (p.shape === 'feather') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.w * 0.45, p.h * 0.7, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.55)';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(0, -p.h * 0.7); ctx.lineTo(0, p.h * 0.95); ctx.stroke();
        } else if (p.shape === 'spark') {
          ctx.shadowColor = p.color; ctx.shadowBlur = 8;
          ctx.beginPath(); ctx.arc(0, 0, p.w * 0.28, 0, Math.PI * 2); ctx.fill();
          ctx.fillRect(-p.w * 0.08, -p.w * 0.9, p.w * 0.16, p.w * 1.8);
          ctx.fillRect(-p.w * 0.9, -p.w * 0.08, p.w * 1.8, p.w * 0.16);
        } else if (p.shape === 'petal') {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.w * 0.4, p.w * 0.75, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.scale(1, Math.cos(p.sway) * 0.8 + 0.2);
          ctx.fillRect(-p.w / 2, -p.h / 4, p.w, p.h / 2);
        }
        ctx.restore();
      }
      if (t < DURATION) raf = requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, W, H);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach((id) => window.clearTimeout(id));
      window.removeEventListener('resize', resize);
    };
  }, [lang]);
  return <canvas ref={ref} className="celebration-canvas" aria-hidden="true" data-testid="celebration-canvas" />;
};

const Pinata: React.FC = () => (
  <svg className="cel-figure cel-pinata" viewBox="0 0 200 200" width="170" height="170" aria-hidden="true">
    <line x1="100" y1="0" x2="100" y2="44" stroke="#8a6a3b" strokeWidth="2.5" />
    <g className="pinata-body">
      {/* star points */}
      {[0, 51.4, 102.8, 154.2, 205.6, 257, 308.4].map((deg, i) => (
        <g key={deg} transform={'rotate(' + deg + ' 100 112)'}>
          <path d="M100 112 L86 62 L100 40 L114 62 Z" fill={['#F72585', '#FFD60A', '#3A86FF', '#06D6A0', '#FF7B00', '#9B5DE5', '#EF476F'][i]} />
          <path d="M86 62 L100 40 L114 62 L100 56 Z" fill="rgba(255,255,255,0.35)" />
        </g>
      ))}
      <circle cx="100" cy="112" r="40" fill="#FF4F9A" />
      <circle cx="100" cy="112" r="31" fill="#FFD60A" />
      <circle cx="100" cy="112" r="22" fill="#3A86FF" />
      <circle cx="100" cy="112" r="12" fill="#06D6A0" />
      {/* fringe lines */}
      <circle cx="100" cy="112" r="36" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeDasharray="2 4" />
    </g>
    <g className="pinata-crack" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none">
      <path d="M100 84 L94 104 L106 116 L98 140" />
    </g>
  </svg>
);

const CarnivalMask: React.FC = () => (
  <svg className="cel-figure cel-mask" viewBox="0 0 220 180" width="190" height="156" aria-hidden="true">
    {/* feathers */}
    <g className="mask-feathers">
      <ellipse cx="70" cy="50" rx="13" ry="46" transform="rotate(-28 70 50)" fill="#1FA35B" />
      <ellipse cx="110" cy="40" rx="14" ry="52" fill="#FFD23F" />
      <ellipse cx="150" cy="50" rx="13" ry="46" transform="rotate(28 150 50)" fill="#E5177B" />
      <ellipse cx="90" cy="50" rx="9" ry="40" transform="rotate(-14 90 50)" fill="#2BB3A8" />
      <ellipse cx="130" cy="50" rx="9" ry="40" transform="rotate(14 130 50)" fill="#8E44AD" />
    </g>
    <path d="M22 104 C22 80 60 70 110 72 C160 70 198 80 198 104 C198 132 160 146 136 132 C124 124 118 118 110 118 C102 118 96 124 84 132 C60 146 22 132 22 104 Z" fill="#7B2CBF" stroke="#FFD23F" strokeWidth="4" />
    <ellipse cx="70" cy="106" rx="24" ry="14" fill="#14071F" />
    <ellipse cx="150" cy="106" rx="24" ry="14" fill="#14071F" />
    <path d="M40 96 C60 84 84 84 98 94" stroke="#1FA35B" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M180 96 C160 84 136 84 122 94" stroke="#E5177B" strokeWidth="4" fill="none" strokeLinecap="round" />
    {[[36, 112], [184, 112], [110, 84], [60, 126], [160, 126]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="3.2" fill="#FFD23F" />
    ))}
  </svg>
);

const Fireworks: React.FC<{ palette: string[] }> = ({ palette }) => (
  <svg className="cel-figure cel-fireworks" viewBox="0 0 220 180" width="190" height="156" aria-hidden="true">
    {[[110, 80, 1], [50, 120, 0.62], [172, 112, 0.7]].map(([cx, cy, s], k) => (
      <g key={k} className="fw-burst" style={{ animationDelay: k * 0.25 + 's', transformOrigin: cx + 'px ' + cy + 'px' }}>
        {Array.from({ length: 14 }, (_, i) => {
          const a = (Math.PI * 2 * i) / 14;
          const r1 = 12 * s, r2 = (i % 2 ? 44 : 56) * s;
          return <line key={i} x1={cx + Math.cos(a) * r1} y1={cy + Math.sin(a) * r1} x2={cx + Math.cos(a) * r2} y2={cy + Math.sin(a) * r2} stroke={palette[(i + k) % palette.length]} strokeWidth={3 * s + 0.5} strokeLinecap="round" />;
        })}
        <circle cx={cx} cy={cy} r={5 * s} fill={palette[0]} />
      </g>
    ))}
  </svg>
);

const Lanterns: React.FC = () => (
  <svg className="cel-figure cel-lanterns" viewBox="0 0 220 190" width="190" height="164" aria-hidden="true">
    {[[60, 0, 0.8], [112, 0, 1], [164, 0, 0.75]].map(([x, , s], i) => (
      <g key={i} className="lantern" style={{ animationDelay: i * 0.3 + 's', transformOrigin: x + 'px 0px' }}>
        <line x1={x} y1="0" x2={x} y2={34} stroke="#C8202F" strokeWidth="2" />
        <rect x={x - 10 * s} y={32} width={20 * s} height={6} rx="2" fill="#F2C14E" />
        <ellipse cx={x} cy={40 + 34 * s} rx={32 * s} ry={34 * s} fill="#E23B2E" />
        <ellipse cx={x} cy={40 + 34 * s} rx={20 * s} ry={34 * s} fill="none" stroke="#F2C14E" strokeWidth="1.5" opacity="0.8" />
        <ellipse cx={x} cy={40 + 34 * s} rx={32 * s} ry={34 * s} fill="url(#lanternGlow)" opacity="0.35" />
        <rect x={x - 10 * s} y={38 + 68 * s} width={20 * s} height={6} rx="2" fill="#F2C14E" />
        <line x1={x} y1={44 + 68 * s} x2={x} y2={66 + 68 * s} stroke="#F2C14E" strokeWidth="2.5" />
      </g>
    ))}
    <defs>
      <radialGradient id="lanternGlow"><stop offset="0%" stopColor="#FFD97A" /><stop offset="100%" stopColor="#E23B2E" stopOpacity="0" /></radialGradient>
    </defs>
  </svg>
);

export const DailyCelebration: React.FC<{ language: LanguageId | string; onClose: () => void }> = ({ language, onClose }) => {
  const theme = THEMES[language] || THEMES.es;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const figure =
    language === 'pt' ? <CarnivalMask /> :
    language === 'de' ? <Fireworks palette={['#F2C14E', '#4F7FA8', '#FFFFFF', '#D9A93A']} /> :
    language === 'fr' ? <Fireworks palette={['#2456C4', '#FFFFFF', '#E23B4E', '#E8C36A']} /> :
    language === 'zh' ? <Lanterns /> :
    <Pinata />;

  return (
    <div className={'celebration-overlay cel-' + language} role="dialog" aria-modal="true" aria-labelledby="celebration-title" data-testid="daily-celebration" data-theme-lang={language} onClick={onClose}>
      <CelebrationCanvas lang={language} />
      <div className="celebration-card" onClick={(e) => e.stopPropagation()}>
        <div className="celebration-figure">{figure}</div>
        <div className="celebration-badge">4 of 4 done · Today’s Plan</div>
        <h2 id="celebration-title" className="celebration-title">{theme.title}</h2>
        <p className="celebration-sub">{theme.sub}</p>
        <button className="btn btn-primary btn-full" onClick={onClose} data-testid="celebration-close" autoFocus>
          {theme.button}
        </button>
      </div>
    </div>
  );
};

export const CELEBRATION_STORAGE_PREFIX = 'verba_celebrated_';

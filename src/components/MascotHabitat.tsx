import React from 'react';
import { MascotMood } from './LanguageMascot';

type Pal = {
  skyTop: string; skyBot: string; sun: string; sunGlow: string; cloud: string;
  far: string; mid: string; near: string; ground: string; path: string; accent: string; detail: string; star: number;
};

const PALS: Record<string, { light: Pal; dark: Pal; lonely: Partial<Pal>; sad: Partial<Pal>; darkSad: Partial<Pal> }> = {
  es: {
    light: { skyTop: '#8FCBF0', skyBot: '#FCE7BE', sun: '#FFD766', sunGlow: '#FFE9A8', cloud: '#FFFFFF', far: '#B9A3C9', mid: '#8E7BA8', near: '#7FA85A', ground: '#C9A46A', path: '#E2C28C', accent: '#5E8C45', detail: '#D98B4A', star: 0 },
    dark: { skyTop: '#141E3A', skyBot: '#3A3458', sun: '#F3E9C8', sunGlow: '#F3E9C8', cloud: '#4A4A6A', far: '#3A3358', mid: '#2E2948', near: '#2F4A36', ground: '#4A3A2A', path: '#6A543A', accent: '#3E6444', detail: '#A06A3A', star: 1 },
    lonely: { skyTop: '#A9B8C6', skyBot: '#DDE1E3', sun: '#E8E4D0', cloud: '#EEF1F3', near: '#7C9570', far: '#9A97A8' },
    sad: { skyTop: '#7E8B99', skyBot: '#B4BCC2', sun: '#C9CDD0', cloud: '#8E99A4', near: '#667A62', far: '#7C7E8C', ground: '#9A8262', path: '#B39A74' },
    darkSad: { skyTop: '#1A2230', skyBot: '#2E3642', cloud: '#3C4654' }
  },
  pt: {
    light: { skyTop: '#7CC8EE', skyBot: '#FFF0C9', sun: '#FFD35C', sunGlow: '#FFE7A0', cloud: '#FFFFFF', far: '#6FB08A', mid: '#3E8E6A', near: '#4E9A55', ground: '#E8D39A', path: '#F2E2B4', accent: '#2E7D4F', detail: '#E8557A', star: 0 },
    dark: { skyTop: '#10243A', skyBot: '#2A3E52', sun: '#F3E9C8', sunGlow: '#F3E9C8', cloud: '#3C5068', far: '#244A44', mid: '#1C3C38', near: '#234A34', ground: '#5A4C34', path: '#75643F', accent: '#2E6644', detail: '#B04868', star: 1 },
    lonely: { skyTop: '#A4BAC8', skyBot: '#DCE3E4', cloud: '#EEF1F3', far: '#7AA08C' },
    sad: { skyTop: '#7A8C99', skyBot: '#B2BEC2', cloud: '#8C99A4', far: '#5E8474', mid: '#3A6E5A', ground: '#B5A57C' },
    darkSad: { skyTop: '#172230', skyBot: '#2A3642', cloud: '#3A4654' }
  },
  de: {
    light: { skyTop: '#9AD0F2', skyBot: '#EAF5FA', sun: '#FFE08A', sunGlow: '#FFF0BC', cloud: '#FFFFFF', far: '#8FA9C4', mid: '#6E8AA8', near: '#6FA35A', ground: '#8DB86A', path: '#C9C2B4', accent: '#2F5E3A', detail: '#8A4A32', star: 0 },
    dark: { skyTop: '#121C33', skyBot: '#2C3A55', sun: '#F3E9C8', sunGlow: '#F3E9C8', cloud: '#3E4C68', far: '#2E3E58', mid: '#26344C', near: '#27452F', ground: '#2F4A34', path: '#5A5A58', accent: '#1E3E2A', detail: '#6A3A2A', star: 1 },
    lonely: { skyTop: '#AEBCCC', skyBot: '#E0E5E8', cloud: '#F0F2F4' },
    sad: { skyTop: '#7F8D9C', skyBot: '#B6BFC6', cloud: '#8F9AA6', near: '#5C7E50', ground: '#6E8E58' },
    darkSad: { skyTop: '#18202E', skyBot: '#2C3544', cloud: '#3A4454' }
  },
  fr: {
    light: { skyTop: '#B9CDEF', skyBot: '#FBE3EA', sun: '#FFE1A0', sunGlow: '#FFF0CC', cloud: '#FFFFFF', far: '#A7A3C4', mid: '#8C88AE', near: '#C9B7A4', ground: '#D8C6B0', path: '#E6D8C6', accent: '#7C6BB0', detail: '#5A5E72', star: 0 },
    dark: { skyTop: '#171A36', skyBot: '#3A3150', sun: '#F3E9C8', sunGlow: '#F3E9C8', cloud: '#46436A', far: '#34304E', mid: '#2C2944', near: '#4A3E3A', ground: '#4E423C', path: '#62544C', accent: '#5A4E88', detail: '#3A3E52', star: 1 },
    lonely: { skyTop: '#B4BDCF', skyBot: '#E2E0E4', cloud: '#F0F0F2' },
    sad: { skyTop: '#838C9E', skyBot: '#B8B8C0', cloud: '#929AA8', far: '#7C7A92', mid: '#6A6882' },
    darkSad: { skyTop: '#1B1E30', skyBot: '#2E3040', cloud: '#3C4050' }
  },
  zh: {
    light: { skyTop: '#BFE0D6', skyBot: '#F1F6E4', sun: '#FFF1B0', sunGlow: '#FFF8D6', cloud: '#FFFFFF', far: '#9CC4B4', mid: '#6FA890', near: '#4E8C5A', ground: '#7FA86A', path: '#B9B4A0', accent: '#3E7A3A', detail: '#8C3A2E', star: 0 },
    dark: { skyTop: '#10242A', skyBot: '#233C3C', sun: '#F3E9C8', sunGlow: '#F3E9C8', cloud: '#36504E', far: '#234440', mid: '#1C3834', near: '#1E3E2C', ground: '#2A4432', path: '#4E5044', accent: '#2C5A30', detail: '#6A2E26', star: 1 },
    lonely: { skyTop: '#B4C6C4', skyBot: '#E0E6E0', cloud: '#EEF2F0' },
    sad: { skyTop: '#7E9090', skyBot: '#B2BEBA', cloud: '#8E9E9C', far: '#6A8C80', mid: '#527A68', near: '#3E6A48' },
    darkSad: { skyTop: '#142226', skyBot: '#263634', cloud: '#364644' }
  }
};

function palette(lang: string, mood: MascotMood, dark: boolean): Pal {
  const set = PALS[lang] || PALS.es;
  const base = { ...(dark ? set.dark : set.light) };
  if (mood === 'lonely') Object.assign(base, set.lonely, dark ? { skyTop: '#1E2836', skyBot: '#36404E' } : {});
  if (mood === 'sad') Object.assign(base, set.sad, dark ? set.darkSad : {});
  if (mood === 'lonely' || mood === 'sad') base.star = 0;
  return base;
}

const Pine: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => (
  <g transform={'translate(' + x + ' ' + y + ') scale(' + s + ')'}>
    <rect x="-1.2" y="-4" width="2.4" height="5" fill="#5A3A22" />
    <path d="M0 -22 L6 -12 L3 -12 L8 -3 L-8 -3 L-3 -12 L-6 -12 Z" fill={c} />
  </g>
);

const Bamboo: React.FC<{ x: number; h: number; c: string; lean?: number }> = ({ x, h, c, lean = 0 }) => (
  <g transform={'translate(' + x + ' 0) rotate(' + lean + ' 0 100)'}>
    <rect x="-2" y={100 - h} width="4" height={h} rx="1.5" fill={c} />
    <rect x="-1.2" y={100 - h + 2} width="0.9" height={h - 4} fill="#E4FAD2" opacity="0.28" />
    {[0.25, 0.45, 0.65, 0.85].map((t) => <rect key={t} x="-2.6" y={100 - h * t} width="5.2" height="1.2" fill="#000" opacity="0.2" />)}
    <path d={'M1 ' + (100 - h * 0.7) + ' q10 -8 18 -6 q-8 6 -18 8 Z'} fill={c} />
    <path d={'M-1 ' + (100 - h * 0.85) + ' q-10 -8 -18 -5 q8 5 18 7 Z'} fill={c} />
    <path d={'M1 ' + (100 - h * 0.5) + ' q12 -4 18 0 q-8 4 -18 2 Z'} fill={c} opacity="0.88" />
  </g>
);

export const MascotHabitat: React.FC<{ lang: string; mood: MascotMood }> = ({ lang, mood }) => {
  const u = React.useId().replace(/:/g, '');
  const [dark, setDark] = React.useState(() => typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') !== 'light');
  React.useEffect(() => {
    const root = document.documentElement;
    const obs = new MutationObserver(() => setDark(root.getAttribute('data-theme') !== 'light'));
    obs.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    setDark(root.getAttribute('data-theme') !== 'light');
    return () => obs.disconnect();
  }, []);
  const p = palette(lang, mood, dark);
  const rainy = mood === 'sad';
  const W = 360, H = 112;
  const horizon = 70;

  const scene = () => {
    switch (lang) {
      case 'pt':
        return (
          <>
            {/* distant hills + Sugarloaf */}
            <path d={'M0 ' + horizon + ' Q40 50 80 ' + horizon + ' Z'} fill={p.far} />
            <path d={'M250 ' + horizon + ' Q262 34 276 40 Q290 46 296 ' + horizon + ' Z'} fill={p.mid} />
            <path d={'M290 ' + horizon + ' Q330 52 360 ' + horizon + ' Z'} fill={p.far} />
            {/* river */}
            <rect x="0" y={horizon - 2} width={W} height="18" fill={dark ? '#1E4E5E' : '#4FC3D9'} />
            <rect x="0" y={horizon - 2} width={W} height="18" fill={'url(#' + u + 'water)'} />
            {[10, 60, 120, 190, 250, 320].map((x, i) => <path key={x} d={'M' + x + ' ' + (horizon + 4 + (i % 3) * 4) + ' h' + (14 + (i % 2) * 8)} stroke="#fff" strokeWidth="1.2" opacity="0.55" strokeLinecap="round" />)}
            {/* bank */}
            <path d={'M0 84 Q90 80 180 84 T360 83 V' + H + ' H0 Z'} fill={p.near} />
            <path d={'M0 96 Q180 90 360 96 V' + H + ' H0 Z'} fill={p.ground} />
            {/* palms */}
            {[[22, 1], [338, -1]].map(([x, dir]) => (
              <g key={x}>
                <path d={'M' + x + ' 92 Q' + (x + dir * 4) + ' 60 ' + (x + dir * 10) + ' 36'} stroke="#8A6238" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                {[0, 60, 120, 180, 240, 300].map((a) => (
                  <path key={a} d="M0 0 Q10 -6 20 0 Q10 3 0 0 Z" fill={p.accent} transform={'translate(' + (x + dir * 10) + ' 36) rotate(' + (a + (dir < 0 ? 180 : 0)) + ')'} />
                ))}
              </g>
            ))}
            {/* tropical blooms */}
            {[[52, 90], [310, 92], [70, 94]].map(([x, y], i) => (
              <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
                {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} rx="2.2" ry="3.6" fill={p.detail} transform={'rotate(' + a + ') translate(0 -2.6)'} />)}
                <circle r="1.4" fill="#FFD35C" />
              </g>
            ))}
          </>
        );
      case 'de':
        return (
          <>
            <path d={'M0 ' + horizon + ' L50 30 L80 52 L120 22 L170 60 L200 ' + horizon + ' Z'} fill={p.far} />
            <path d={'M170 ' + horizon + ' L230 26 L270 54 L310 34 L360 62 V' + horizon + ' Z'} fill={p.mid} />
            {/* snow caps */}
            <path d="M120 22 L131 36 L124 34 L118 38 L110 34 Z" fill="#FFFFFF" opacity={dark ? 0.75 : 0.95} />
            <path d="M230 26 L240 38 L233 36 L228 40 L221 36 Z" fill="#FFFFFF" opacity={dark ? 0.75 : 0.95} />
            <path d={'M0 66 Q90 52 180 64 T360 60 V' + H + ' H0 Z'} fill={p.near} />
            {/* cottages */}
            {[[236, 70], [258, 72]].map(([x, y], i) => (
              <g key={i}>
                <rect x={x} y={y - 10} width="16" height="11" fill={dark ? '#CDBFA6' : '#F6EBD6'} />
                <path d={'M' + (x - 2) + ' ' + (y - 10) + ' L' + (x + 8) + ' ' + (y - 19) + ' L' + (x + 18) + ' ' + (y - 10) + ' Z'} fill={p.detail} />
                <path d={'M' + (x + 3) + ' ' + (y - 10) + ' V' + y + ' M' + (x + 12) + ' ' + (y - 10) + ' V' + y} stroke="#6A4A32" strokeWidth="0.8" />
                <rect x={x + 6.5} y={y - 6} width="3" height="3" fill="#7FB3D5" />
              </g>
            ))}
            <Pine x={30} y={80} s={1.3} c={p.accent} />
            <Pine x={48} y={84} s={1} c={p.accent} />
            <Pine x={320} y={82} s={1.4} c={p.accent} />
            <Pine x={300} y={86} s={0.9} c={p.accent} />
            {/* cobblestone lane */}
            <path d={'M0 98 Q180 92 360 98 V' + H + ' H0 Z'} fill={p.path} />
            {[20, 50, 80, 110, 140, 170, 200, 230, 260, 290, 320, 350].map((x, i) => <ellipse key={x} cx={x} cy={103 + (i % 2) * 4} rx="5" ry="1.8" fill="#000" opacity="0.08" />)}
          </>
        );
      case 'fr':
        return (
          <>
            {/* Eiffel silhouette */}
            <g fill={p.mid} opacity="0.85" transform="translate(262 0)">
              <path d={'M0 ' + horizon + ' Q10 40 13 14 L15 6 L17 14 Q20 40 30 ' + horizon + ' L25 ' + horizon + ' Q20 52 15 50 Q10 52 5 ' + horizon + ' Z'} />
              <rect x="6" y="44" width="18" height="2" />
              <rect x="10" y="28" width="10" height="1.6" />
            </g>
            {/* mansard rooftops */}
            {[[0, 40, 56], [36, 34, 50], [84, 44, 60], [124, 36, 52], [170, 42, 58], [214, 38, 54], [300, 40, 60], [334, 34, 50]].map(([x, w, top], i) => (
              <g key={i}>
                <rect x={x} y={top} width={w} height={horizon - top + 6} fill={i % 2 ? p.far : p.mid} opacity="0.9" />
                <path d={'M' + x + ' ' + top + ' L' + (x + 5) + ' ' + (top - 8) + ' H' + (x + w - 5) + ' L' + (x + w) + ' ' + top + ' Z'} fill={p.detail} opacity="0.85" />
                <rect x={x + w / 2 - 2} y={top - 13} width="4" height="6" fill={p.detail} />
                {[0.25, 0.6].map((t) => <rect key={t} x={x + w * t - 2} y={top + 6} width="4" height="6" fill="#FFE6A6" opacity={dark ? 0.8 : 0.55} />)}
              </g>
            ))}
            {/* terrace floor */}
            <rect x="0" y="76" width={W} height={H - 76} fill={p.near} />
            <path d={'M0 94 H' + W + ' V' + H + ' H0 Z'} fill={p.path} />
            {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((x) => <path key={x} d={'M' + x + ' 94 L' + (x - 6) + ' ' + H} stroke="#000" strokeWidth="0.6" opacity="0.08" />)}
            {/* wrought iron railing */}
            <g stroke={p.detail} strokeWidth="1.2" fill="none" opacity="0.9">
              <path d="M0 70 H360 M0 76 H360" />
              {Array.from({ length: 37 }, (_, i) => <path key={i} d={'M' + i * 10 + ' 70 V80'} />)}
              {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={i * 20 + 10} cy={73} r="2" />)}
            </g>
            {/* potted lavender */}
            {[[28], [326]].map(([x]) => (
              <g key={x}>
                <path d={'M' + (x - 7) + ' 86 H' + (x + 7) + ' L' + (x + 5) + ' 98 H' + (x - 5) + ' Z'} fill="#B56A45" />
                {[-4, 0, 4].map((dx) => (
                  <g key={dx}>
                    <path d={'M' + (x + dx) + ' 86 Q' + (x + dx * 1.4) + ' 76 ' + (x + dx * 1.6) + ' 70'} stroke={p.accent} strokeWidth="1" fill="none" />
                    <ellipse cx={x + dx * 1.6} cy={69} rx="1.8" ry="4" fill={p.accent} />
                  </g>
                ))}
              </g>
            ))}
          </>
        );
      case 'zh':
        return (
          <>
            <path d={'M0 ' + horizon + ' Q28 32 58 50 Q82 26 112 ' + horizon + ' Z'} fill={p.far} opacity="0.82" />
            <path d={'M90 ' + horizon + ' Q132 24 162 48 Q194 30 224 ' + horizon + ' Z'} fill={p.mid} opacity="0.78" />
            <path d={'M228 ' + horizon + ' Q272 36 302 52 Q332 34 360 ' + horizon + ' Z'} fill={p.far} opacity="0.82" />
            <rect x="0" y="56" width={W} height="22" fill={'url(#' + u + 'mist)'} />
            <g fill={p.detail} opacity="0.88" transform="translate(238 2) scale(1.1)">
              <rect x="8" y="44" width="14" height="26" />
              <path d="M2 46 Q15 40 28 46 Q22 42 15 42 Q8 42 2 46 Z" />
              <path d="M4 38 Q15 32 26 38 Q21 34 15 34 Q9 34 4 38 Z" />
              <path d="M6 30 Q15 25 24 30 Q20 27 15 27 Q10 27 6 30 Z" />
              <rect x="14" y="20" width="2" height="6" />
              <circle cx="4.5" cy="48.5" r="1.7" fill="#F4C55A" opacity="0.92" />
              <circle cx="25.5" cy="48.5" r="1.7" fill="#F4C55A" opacity="0.92" />
            </g>
            <path d={'M0 80 Q180 74 360 80 V' + H + ' H0 Z'} fill={p.near} />
            <path d={'M0 96 Q180 90 360 96 V' + H + ' H0 Z'} fill={p.path} />
            {[40, 120, 230, 320].map((x, i) => <ellipse key={x} cx={x} cy={100 + (i % 2) * 5} rx="9" ry="3" fill={p.near} opacity="0.7" />)}
            <Bamboo x={14} h={92} c={p.accent} lean={-3} />
            <Bamboo x={34} h={76} c={p.accent} lean={2} />
            <Bamboo x={346} h={94} c={p.accent} lean={3} />
            <Bamboo x={326} h={72} c={p.accent} lean={-2} />
          </>
        );
      default:
        // Spanish — Andean mountain meadow
        return (
          <>
            <path d={'M0 ' + horizon + ' L40 28 L70 50 L110 18 L150 52 L185 ' + horizon + ' Z'} fill={p.far} />
            <path d={'M160 ' + horizon + ' L215 26 L250 50 L290 22 L340 56 L360 48 V' + horizon + ' Z'} fill={p.mid} />
            <path d="M110 18 L119 31 L113 29 L108 33 L101 29 Z M290 22 L298 33 L293 31 L289 35 L283 31 Z" fill="#FFFFFF" opacity={dark ? 0.55 : 0.85} />
            {/* terraced hillside */}
            <path d={'M0 64 Q80 54 170 64 T360 60 V' + H + ' H0 Z'} fill={p.near} />
            <path d={'M0 74 Q100 68 200 75 T360 72'} stroke={p.detail} strokeWidth="3" fill="none" opacity="0.55" />
            <path d={'M0 84 Q120 78 230 85 T360 82'} stroke={p.detail} strokeWidth="3" fill="none" opacity="0.45" />
            {/* path */}
            <path d={'M0 97 Q180 91 360 97 V' + H + ' H0 Z'} fill={p.path} />
            <path d={'M0 92 Q180 86 360 92 V98 Q180 92 0 98 Z'} fill={p.ground} opacity="0.8" />
            {/* cacti / agave */}
            {[[24, 84], [334, 86]].map(([x, y]) => (
              <g key={x} fill={p.accent}>
                <rect x={x - 2.5} y={y - 20} width="5" height="22" rx="2.5" />
                <path d={'M' + (x - 2) + ' ' + (y - 10) + ' h-6 v-7 a2.5 2.5 0 0 1 5 0 Z'} />
                <path d={'M' + (x + 2) + ' ' + (y - 13) + ' h6 v-6 a2.5 2.5 0 0 0 -5 0 Z'} />
              </g>
            ))}
            <g fill={p.accent} transform="translate(52 88)">
              {[-60, -30, 0, 30, 60].map((a) => <path key={a} d="M0 0 Q-3 -10 0 -16 Q3 -10 0 0 Z" transform={'rotate(' + a + ')'} />)}
            </g>
            <g fill={p.accent} transform="translate(306 90)">
              {[-50, -20, 10, 40].map((a) => <path key={a} d="M0 0 Q-3 -9 0 -14 Q3 -9 0 0 Z" transform={'rotate(' + a + ')'} />)}
            </g>
          </>
        );
    }
  };

  return (
    <svg className={'mascot-habitat habitat-' + lang + ' mood-' + mood} viewBox={'0 0 ' + W + ' ' + H} preserveAspectRatio="xMidYMax slice" aria-hidden="true" data-testid="mascot-habitat">
      <defs>
        <linearGradient id={u + 'sky'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.skyTop} />
          <stop offset="1" stopColor={p.skyBot} />
        </linearGradient>
        <radialGradient id={u + 'sun'} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor={p.sunGlow} stopOpacity="0.9" />
          <stop offset="1" stopColor={p.sunGlow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={u + 'water'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.25" />
          <stop offset="1" stopColor="#0A4A5A" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id={u + 'mist'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.cloud} stopOpacity="0" />
          <stop offset="0.5" stopColor={p.cloud} stopOpacity="0.55" />
          <stop offset="1" stopColor={p.cloud} stopOpacity="0" />
        </linearGradient>
        <clipPath id={u + 'clip'}>
          <rect x="0" y="0" width={W} height={H} rx="0" />
        </clipPath>
      </defs>
      <g clipPath={'url(#' + u + 'clip)'}>
        <rect x="0" y="0" width={W} height={H} fill={'url(#' + u + 'sky)'} />
        {p.star === 1 && [[30, 12], [70, 24], [120, 10], [160, 20], [210, 8], [250, 22], [300, 12], [340, 26], [95, 6], [185, 30]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 1.1 : 0.7} fill="#FFF6D8" opacity="0.85" />
        ))}
        {/* sun or moon */}
        {mood !== 'sad' && (
          <g opacity={mood === 'lonely' ? 0.45 : 1}>
            <circle cx="312" cy="22" r="20" fill={'url(#' + u + 'sun)'} />
            <circle cx="312" cy="22" r={p.star ? 8 : 9} fill={p.sun} />
            {p.star === 1 && <circle cx="315" cy="19" r="6.5" fill={p.skyTop} opacity="0.55" />}
          </g>
        )}
        {/* clouds */}
        {[[60, 20, 1], [180, 14, 0.8], [250, 26, 0.7]].map(([x, y, s], i) => (
          <g key={i} transform={'translate(' + x + ' ' + y + ') scale(' + s + ')'} fill={p.cloud} opacity={rainy ? 0.9 : 0.85}>
            <ellipse cx="0" cy="0" rx="14" ry="6" />
            <ellipse cx="10" cy="-4" rx="9" ry="6" />
            <ellipse cx="-10" cy="-2" rx="8" ry="5" />
          </g>
        ))}
        {scene()}
        {/* rainy atmosphere */}
        {rainy && (
          <g className="habitat-rain">
            <rect x="0" y="0" width={W} height={H} fill={dark ? '#0A1420' : '#4A5A6A'} opacity="0.18" />
            {Array.from({ length: 34 }, (_, i) => {
              const x = (i * 37) % W;
              const y = (i * 23) % H;
              return <line key={i} className="habitat-rain-drop" style={{ animationDelay: (i % 7) * -0.13 + 's' }} x1={x} y1={y} x2={x - 3} y2={y + 9} stroke={dark ? '#9FC3E0' : '#E6F1FA'} strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />;
            })}
          </g>
        )}
      </g>
    </svg>
  );
};

import React, { useMemo, useState } from 'react';
import { LanguagePack, LanguageProgress } from '../types';
import { Landmark, StampShape, StampStatus, bannerUnlockDate, formatStampDate, passportStamps, passportStats, stampUnlockDate } from '../engine/passport';

/* ---------------- Landmark silhouettes (drawn in a 64x40 box, filled with currentColor) ---------------- */
const LANDMARKS: Record<Landmark, React.ReactNode> = {
  angel: <><rect x="29" y="20" width="6" height="18" /><rect x="25" y="36" width="14" height="3" /><circle cx="32" cy="17" r="3" /><path d="M32 12 L20 6 L30 16 Z M32 12 L44 6 L34 16 Z" /></>,
  alcala: <><path d="M8 38 V16 H56 V38 H50 V22 H44 V38 H38 V22 H26 V38 H20 V22 H14 V38 Z" /><rect x="6" y="12" width="52" height="4" /><path d="M24 12 L32 6 L40 12 Z" /></>,
  machu: <><path d="M2 38 L16 14 L24 26 L34 8 L46 24 L54 16 L62 38 Z" /><rect x="26" y="30" width="12" height="8" /><rect x="28" y="27" width="3" height="3" /><rect x="33" y="27" width="3" height="3" /></>,
  obelisco: <><path d="M29 38 L30 8 L32 3 L34 8 L35 38 Z" /><rect x="24" y="36" width="16" height="3" /></>,
  sagrada: <><path d="M14 38 V18 L17 6 L20 18 V38 Z M24 38 V12 L27 2 L30 12 V38 Z M34 38 V12 L37 2 L40 12 V38 Z M44 38 V18 L47 6 L50 18 V38 Z" /><rect x="10" y="34" width="44" height="4" /><circle cx="17" cy="5" r="1.3" /><circle cx="47" cy="5" r="1.3" /></>,
  plazaespana: <><path d="M6 38 V22 A26 26 0 0 1 58 22 V38 H52 V24 A20 20 0 0 0 12 24 V38 Z" /><rect x="4" y="18" width="8" height="20" /><rect x="52" y="18" width="8" height="20" /><path d="M4 18 L8 12 L12 18 Z M52 18 L56 12 L60 18 Z" /></>,
  walls: <><path d="M4 38 V20 H8 V16 H12 V20 H18 V16 H22 V20 H28 V16 H32 V20 H38 V16 H42 V20 H48 V16 H52 V20 H60 V38 Z" /><path d="M26 38 V30 A6 6 0 0 1 38 30 V38 Z" fill="#000" opacity="0.25" /></>,
  pyramid: <><path d="M6 38 L14 30 H50 L58 38 Z M12 30 L19 22 H45 L52 30 Z M18 22 L24 14 H40 L46 22 Z M24 14 L28 8 H36 L40 14 Z" /></>,
  cristo: <><path d="M22 38 L28 22 H36 L42 38 Z" /><rect x="30" y="8" width="4" height="15" /><rect x="18" y="11" width="28" height="3.5" /><circle cx="32" cy="5.5" r="2.6" /></>,
  belem: <><rect x="14" y="20" width="30" height="18" /><path d="M14 20 V16 H18 V20 M24 20 V16 H28 V20 M34 20 V16 H38 V20 M42 20 V16 H44 V20" /><rect x="44" y="14" width="10" height="24" /><path d="M44 14 L49 8 L54 14 Z" /><rect x="10" y="36" width="46" height="3" /></>,
  bridge: <><path d="M2 30 H62 V34 H2 Z" /><path d="M4 30 Q32 4 60 30" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M14 30 V20 M24 30 V14 M32 30 V12 M40 30 V14 M50 30 V20" stroke="currentColor" strokeWidth="2" /><path d="M2 38 Q10 35 18 38 T34 38 T50 38 T66 38" fill="none" stroke="currentColor" strokeWidth="1.5" /></>,
  pelourinho: <><path d="M8 38 V20 L16 12 L24 20 V38 Z M24 38 V16 L33 8 L42 16 V38 Z M42 38 V22 L50 15 L58 22 V38 Z" /><rect x="14" y="28" width="4" height="10" fill="#000" opacity="0.25" /><rect x="31" y="26" width="4" height="12" fill="#000" opacity="0.25" /></>,
  skyline: <><rect x="6" y="18" width="10" height="20" /><rect x="18" y="8" width="9" height="30" /><rect x="29" y="14" width="12" height="24" /><rect x="43" y="4" width="7" height="34" /><rect x="52" y="20" width="7" height="18" /></>,
  coast: <><path d="M2 30 Q12 26 22 30 T42 30 T62 30 V38 H2 Z" /><path d="M8 30 V18 Q8 12 16 12 H26 V30 Z M36 30 V20 Q44 14 52 22 V30 Z" /><circle cx="50" cy="8" r="4" /></>,
  sintra: <><path d="M6 38 V24 H58 V38 Z" /><path d="M12 24 V14 L17 7 L22 14 V24 Z M26 24 V12 Q32 4 38 12 V24 Z M42 24 V15 L47 9 L52 15 V24 Z" /><rect x="29" y="29" width="6" height="9" fill="#000" opacity="0.25" /></>,
  amazon: <><path d="M4 32 Q16 26 32 32 T60 32 V38 H4 Z" /><path d="M6 28 Q14 14 24 22 Q32 10 42 20 Q50 12 58 28 Z" /><path d="M8 35 Q20 33 32 35 T56 35" fill="none" stroke="#fff" strokeWidth="1.3" opacity="0.6" /></>,
  brandenburg: <><path d="M8 38 V16 H56 V38 H51 V20 H46 V38 H41 V20 H36 V38 H28 V20 H23 V38 H18 V20 H13 V38 Z" /><rect x="6" y="12" width="52" height="4" /><path d="M22 12 L32 5 L42 12 Z" /><rect x="28" y="2" width="8" height="3" /></>,
  frauenkirche: <><rect x="16" y="14" width="10" height="24" /><rect x="38" y="14" width="10" height="24" /><path d="M15 14 Q21 2 27 14 Z M37 14 Q43 2 49 14 Z" /><rect x="26" y="22" width="12" height="16" /><rect x="12" y="36" width="40" height="3" /></>,
  stephansdom: <><path d="M26 38 V18 L34 2 L42 18 V38 Z" /><rect x="12" y="22" width="14" height="16" /><rect x="42" y="24" width="10" height="14" /><path d="M12 22 L19 14 L26 22 Z" /></>,
  alps: <><path d="M2 38 L18 10 L28 26 L40 6 L62 38 Z" /><path d="M14 17 L18 10 L23 18 L19 16 Z M35 14 L40 6 L46 15 L41 12 Z" fill="#fff" opacity="0.55" /></>,
  castle: <><rect x="16" y="20" width="32" height="18" /><rect x="10" y="14" width="8" height="24" /><rect x="46" y="14" width="8" height="24" /><path d="M10 14 L14 4 L18 14 Z M46 14 L50 4 L54 14 Z M26 20 L32 8 L38 20 Z" /></>,
  harbour: <><rect x="8" y="14" width="12" height="22" /><rect x="22" y="10" width="12" height="26" /><rect x="36" y="16" width="12" height="20" /><path d="M8 14 L14 8 L20 14 Z M22 10 L28 4 L34 10 Z M36 16 L42 10 L48 16 Z" /><path d="M50 34 L62 34 L59 38 L52 38 Z" /><rect x="55" y="24" width="1.5" height="10" /></>,
  dom: <><path d="M16 38 V16 L22 2 L28 16 V38 Z M36 38 V16 L42 2 L48 16 V38 Z" /><rect x="26" y="24" width="12" height="14" /><rect x="12" y="36" width="40" height="3" /></>,
  dresden: <><path d="M14 38 V24 Q14 10 32 8 Q50 10 50 24 V38 Z" /><rect x="29" y="3" width="6" height="6" /><path d="M32 1 V4" stroke="currentColor" strokeWidth="1.5" /><rect x="10" y="36" width="44" height="3" /></>,
  eiffel: <><path d="M32 2 L35 14 Q36 24 44 36 L40 38 Q36 28 32 26 Q28 28 24 38 L20 36 Q28 24 29 14 Z" /><rect x="24" y="20" width="16" height="2.5" /><rect x="27" y="12" width="10" height="2" /></>,
  oldport: <><path d="M6 34 H58 L54 38 H10 Z" /><path d="M32 6 V32" stroke="currentColor" strokeWidth="2" /><path d="M33 8 L48 28 H33 Z M31 10 L18 28 H31 Z" /><rect x="8" y="18" width="8" height="14" /><rect x="50" y="20" width="8" height="12" /></>,
  lyon: <><rect x="18" y="16" width="28" height="22" /><path d="M18 16 L32 6 L46 16 Z" /><rect x="28" y="4" width="8" height="6" /><path d="M2 38 Q16 34 32 38 T62 38" fill="none" stroke="currentColor" strokeWidth="1.5" /></>,
  lavender: <><path d="M12 38 Q14 26 12 18 M22 38 Q22 24 24 14 M32 38 V12 M42 38 Q42 24 40 14 M52 38 Q50 26 52 18" fill="none" stroke="currentColor" strokeWidth="1.6" /><circle cx="12" cy="16" r="2.5" /><circle cx="24" cy="12" r="2.5" /><circle cx="32" cy="10" r="2.8" /><circle cx="40" cy="12" r="2.5" /><circle cx="52" cy="16" r="2.5" /></>,
  promenade: <><path d="M2 32 Q16 28 32 32 T62 32 V38 H2 Z" /><path d="M14 32 V16" stroke="currentColor" strokeWidth="2" /><path d="M14 16 Q6 14 4 20 Q10 16 14 18 Q18 16 24 20 Q22 14 14 16 Z" /><circle cx="50" cy="12" r="5" /></>,
  chateau: <><rect x="12" y="18" width="40" height="20" /><path d="M8 18 L16 6 L24 18 Z M40 18 L48 6 L56 18 Z" /><rect x="27" y="10" width="10" height="28" /><path d="M27 10 L32 3 L37 10 Z" /></>,
  montsaintmichel: <><path d="M8 38 L22 22 H42 L56 38 Z" /><rect x="24" y="14" width="16" height="10" /><path d="M28 14 L32 2 L36 14 Z" /><path d="M4 38 Q18 35 32 38 T60 38" fill="none" stroke="currentColor" strokeWidth="1.5" /></>,
  bordeaux: <><rect x="10" y="16" width="44" height="16" /><path d="M10 16 L32 8 L54 16 Z" /><rect x="18" y="22" width="5" height="10" fill="#fff" opacity="0.55" /><rect x="30" y="22" width="5" height="10" fill="#fff" opacity="0.55" /><rect x="42" y="22" width="5" height="10" fill="#fff" opacity="0.55" /><path d="M6 36 H58" stroke="currentColor" strokeWidth="2" /></>,
  greatwall: <><path d="M2 38 L10 26 L22 30 L32 16 L44 24 L54 12 L62 20 V38 Z" /><path d="M4 30 H12 V26 H16 V30 H24 V27 H28 V24 H36 V27 H42 V22 H48 V18 H54 V16" fill="none" stroke="#fff" strokeWidth="1.2" opacity="0.6" /><rect x="28" y="14" width="8" height="10" /></>,
  pearl: <><rect x="30" y="2" width="3" height="36" /><circle cx="31.5" cy="16" r="9" /><circle cx="31.5" cy="30" r="6" /><path d="M22 38 H42" stroke="currentColor" strokeWidth="2" /><rect x="10" y="24" width="8" height="14" /><rect x="46" y="20" width="8" height="18" /></>,
  pagoda: <><path d="M22 38 V32 H42 V38 Z M20 32 L32 27 L44 32 Z M23 27 V22 H41 V27 Z M19 22 L32 17 L45 22 Z M24 17 V12 H40 V17 Z M20 12 L32 7 L44 12 Z M31 7 V2 H33 V7 Z" /></>,
  karst: <><path d="M4 38 Q8 18 14 16 Q20 18 22 38 Z M22 38 Q26 10 34 8 Q42 12 44 38 Z M42 38 Q46 20 52 18 Q58 22 60 38 Z" /><path d="M2 36 Q16 33 32 36 T62 36" fill="none" stroke="currentColor" strokeWidth="1.4" /></>,
  panda: <><circle cx="32" cy="22" r="13" /><circle cx="21" cy="11" r="5" /><circle cx="43" cy="11" r="5" /><ellipse cx="27" cy="21" rx="3.5" ry="4.5" fill="#fff" opacity="0.8" /><ellipse cx="37" cy="21" rx="3.5" ry="4.5" fill="#fff" opacity="0.8" /><path d="M8 38 Q14 30 22 34 M56 38 Q50 30 42 34" fill="none" stroke="currentColor" strokeWidth="2" /></>,
  westlake: <><path d="M4 34 Q18 26 32 30 Q46 26 60 34 V38 H4 Z" /><path d="M18 32 Q32 14 46 32" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M12 10 Q14 18 10 26 M16 10 Q18 16 15 24" fill="none" stroke="currentColor" strokeWidth="1.4" /><circle cx="48" cy="12" r="4" opacity="0.8" /></>,
  victoria: <><path d="M2 34 Q18 31 32 34 T62 34 V38 H2 Z" /><rect x="10" y="18" width="7" height="16" /><rect x="20" y="10" width="8" height="24" /><rect x="44" y="15" width="7" height="19" /><rect x="53" y="21" width="6" height="13" /><path d="M30 33 L42 33 L40 36 L32 36 Z M35 33 V20 L43 27 Z" /></>,
  templeheaven: <><rect x="14" y="34" width="36" height="4" /><rect x="19" y="28" width="26" height="6" /><path d="M12 28 Q32 21 52 28 Z" /><rect x="22" y="20" width="20" height="5" /><path d="M16 20 Q32 13 48 20 Z" /><path d="M20 13 Q32 6 44 13 Z" /><rect x="31" y="3" width="2" height="5" /></>
};

function borderFor(shape: StampShape, ink: string) {
  const common = { fill: 'none', stroke: ink, strokeWidth: 2.2 };
  switch (shape) {
    case 'octagon':
      return <><polygon points="30,4 90,4 116,30 116,90 90,116 30,116 4,90 4,30" {...common} /><polygon points="30,11 86,11 109,34 109,86 86,109 34,109 11,86 11,34" {...common} strokeWidth={1} strokeDasharray="3 2" /></>;
    case 'rounded':
      return <><rect x="5" y="5" width="110" height="110" rx="18" {...common} /><rect x="11" y="11" width="98" height="98" rx="13" {...common} strokeWidth={1} /></>;
    case 'shield':
      return <><path d="M60 4 L114 16 V62 Q114 98 60 116 Q6 98 6 62 V16 Z" {...common} /><path d="M60 11 L107 21 V62 Q107 93 60 108 Q13 93 13 62 V21 Z" {...common} strokeWidth={1} strokeDasharray="3 2" /></>;
    case 'scallop': {
      const pts: string[] = [];
      for (let i = 0; i < 28; i++) {
        const a = (Math.PI * 2 * i) / 28;
        const r = i % 2 === 0 ? 56 : 51;
        pts.push((60 + Math.cos(a) * r).toFixed(1) + ',' + (60 + Math.sin(a) * r).toFixed(1));
      }
      return <><polygon points={pts.join(' ')} {...common} /><circle cx="60" cy="60" r="45" {...common} strokeWidth={1} /></>;
    }
    default:
      return <><circle cx="60" cy="60" r="55" {...common} strokeDasharray="1.5 3.2" strokeLinecap="round" strokeWidth={3} /><circle cx="60" cy="60" r="49" {...common} /><circle cx="60" cy="60" r="44" {...common} strokeWidth={0.9} /></>;
  }
}

const Stamp: React.FC<{ s: StampStatus; date: string | null; onClick: () => void }> = ({ s, date, onClick }) => (
  <button
    type="button"
    className={'pp-stamp' + (s.unlocked ? ' unlocked' : ' locked')}
    style={{ ['--ink' as string]: s.ink, transform: 'rotate(' + s.angle + 'deg)' } as React.CSSProperties}
    onClick={onClick}
    data-testid={'stamp-' + s.id}
    data-unlocked={s.unlocked ? 'true' : 'false'}
    aria-label={s.city + ' stamp: ' + (s.unlocked ? 'unlocked' : 'locked, ' + s.progressLabel)}
  >
    <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden="true">
      <g style={{ color: s.ink }} fill="currentColor">
        {borderFor(s.shape, s.ink)}
        <path id={'arc-top-' + s.id} d="M22 62 A38 38 0 0 1 98 62" fill="none" />
        <text fontSize="9.5" fontWeight="800" letterSpacing="1.2" fill={s.ink} textAnchor="middle">
          <textPath href={'#arc-top-' + s.id} startOffset="50%">{s.city.toUpperCase()}</textPath>
        </text>
        <g transform="translate(28 40) scale(1)">{LANDMARKS[s.landmark]}</g>
        <text x="60" y="90" fontSize="6.2" fontWeight="700" fill={s.ink} textAnchor="middle" letterSpacing="0.6">{s.landmarkName.toUpperCase().slice(0, 26)}</text>
        <text x="60" y="101" fontSize="6.4" fontWeight="800" fill={s.ink} textAnchor="middle" letterSpacing="0.8">
          {s.unlocked ? (date ? formatStampDate(date) : 'VISITED') : s.progressLabel.toUpperCase()}
        </text>
        <text x="30" y="66" fontSize="6" fill={s.ink} textAnchor="middle">★</text>
        <text x="90" y="66" fontSize="6" fill={s.ink} textAnchor="middle">★</text>
      </g>
    </svg>
    {!s.unlocked && <span className="pp-stamp-lock" aria-hidden="true">🔒</span>}
  </button>
);

/* ---------------- Ornate Mastery Banner ---------------- */
const BANNER_PALETTES: Record<string, { a: string; b: string; c: string; gold: string; gold2: string; motif: string }> = {
  es: { a: '#7A0F1E', b: '#B3212F', c: '#4A0712', gold: '#E9C46A', gold2: '#FFF1C1', motif: 'alhambra' },
  pt: { a: '#0E3A6B', b: '#1E5AA0', c: '#0B5D45', gold: '#E8BE55', gold2: '#FFF0B8', motif: 'azulejo' },
  de: { a: '#0F1E3D', b: '#1E3466', c: '#091226', gold: '#DDB85A', gold2: '#FCEFC0', motif: 'oak' },
  fr: { a: '#142A63', b: '#23408F', c: '#0C1A40', gold: '#E6C77A', gold2: '#FFF3CC', motif: 'fleur' },
  zh: { a: '#8E1410', b: '#C8271E', c: '#5A0B08', gold: '#F0C75E', gold2: '#FFF1B8', motif: 'cloud' }
};

const Motif: React.FC<{ kind: string; gold: string; id: string }> = ({ kind, gold, id }) => {
  if (kind === 'alhambra') {
    return (
      <pattern id={id} width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M14 1 L19 8 L27 8 L21 14 L27 20 L19 20 L14 27 L9 20 L1 20 L7 14 L1 8 L9 8 Z" fill="none" stroke={gold} strokeWidth="0.8" opacity="0.55" />
        <circle cx="14" cy="14" r="2.2" fill="none" stroke={gold} strokeWidth="0.6" opacity="0.5" />
      </pattern>
    );
  }
  if (kind === 'azulejo') {
    return (
      <pattern id={id} width="26" height="26" patternUnits="userSpaceOnUse">
        <rect x="1" y="1" width="24" height="24" fill="none" stroke={gold} strokeWidth="0.6" opacity="0.4" />
        <path d="M13 3 Q23 13 13 23 Q3 13 13 3 Z" fill="none" stroke={gold} strokeWidth="0.7" opacity="0.5" />
        <circle cx="13" cy="13" r="3" fill={gold} opacity="0.25" />
      </pattern>
    );
  }
  if (kind === 'oak') {
    return (
      <pattern id={id} width="30" height="22" patternUnits="userSpaceOnUse">
        <path d="M2 11 Q8 2 15 11 Q22 20 28 11" fill="none" stroke={gold} strokeWidth="0.8" opacity="0.5" />
        <ellipse cx="9" cy="6" rx="3" ry="1.6" fill={gold} opacity="0.3" transform="rotate(-25 9 6)" />
        <ellipse cx="21" cy="16" rx="3" ry="1.6" fill={gold} opacity="0.3" transform="rotate(-25 21 16)" />
      </pattern>
    );
  }
  if (kind === 'fleur') {
    return (
      <pattern id={id} width="26" height="26" patternUnits="userSpaceOnUse">
        <path d="M13 4 C10 9 10 13 13 16 C16 13 16 9 13 4 Z M13 16 C8 12 4 14 6 18 C8 20 11 18 13 16 Z M13 16 C18 12 22 14 20 18 C18 20 15 18 13 16 Z M10 18 H16 L15 22 H11 Z" fill={gold} opacity="0.38" />
      </pattern>
    );
  }
  return (
    <pattern id={id} width="34" height="20" patternUnits="userSpaceOnUse">
      <path d="M3 14 Q6 6 12 10 Q14 4 20 8 Q26 4 30 12 Q24 16 16 14 Q10 17 3 14 Z" fill="none" stroke={gold} strokeWidth="0.8" opacity="0.55" />
    </pattern>
  );
};

const CornerFiligree: React.FC<{ x: number; y: number; sx: number; sy: number; gold: string }> = ({ x, y, sx, sy, gold }) => (
  <g transform={'translate(' + x + ' ' + y + ') scale(' + sx + ' ' + sy + ')'} fill="none" stroke={gold} strokeWidth="1.4" strokeLinecap="round">
    <path d="M4 30 C4 12 12 4 30 4" />
    <path d="M9 30 C9 16 16 9 30 9" strokeWidth="0.8" />
    <path d="M14 26 C18 22 18 16 14 14 C10 16 10 22 14 26 Z" />
    <path d="M26 14 C22 18 16 18 14 14 C16 10 22 10 26 14 Z" />
    <circle cx="30" cy="4" r="1.8" fill={gold} />
    <circle cx="4" cy="30" r="1.8" fill={gold} />
  </g>
);

export const MasteryBanner: React.FC<{
  pack: LanguagePack;
  lessonsTotal: number;
  words: number;
  date: string | null;
  preview?: boolean;
}> = ({ pack, lessonsTotal, words, date, preview }) => {
  const lang = pack.meta.id;
  const pal = BANNER_PALETTES[lang] || BANNER_PALETTES.es;
  const uid = 'bn-' + lang;
  const native = (pack.meta.nativeName || pack.meta.name).toUpperCase();
  const levels = Array.from(new Set(pack.curriculum.map((l) => l.level)));
  const range = levels.length > 1 ? levels[0] + '–' + levels[levels.length - 1] : levels[0] || '';
  return (
    <div className={'mastery-banner' + (preview ? ' preview' : '')} data-testid="mastery-banner">
      <svg viewBox="0 0 360 470" width="100%" role="img" aria-label={'Master of ' + pack.meta.nativeName + ' banner'}>
        <defs>
          <linearGradient id={uid + '-bg'} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={pal.b} />
            <stop offset="50%" stopColor={pal.a} />
            <stop offset="100%" stopColor={pal.c} />
          </linearGradient>
          <linearGradient id={uid + '-gold'} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={pal.gold2} />
            <stop offset="45%" stopColor={pal.gold} />
            <stop offset="70%" stopColor="#A87B22" />
            <stop offset="100%" stopColor={pal.gold2} />
          </linearGradient>
          <linearGradient id={uid + '-sheen'} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
            <stop offset="50%" stopColor="#fff" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={uid + '-medal'} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor={pal.gold2} />
            <stop offset="60%" stopColor={pal.gold} />
            <stop offset="100%" stopColor="#8A6418" />
          </radialGradient>
          <Motif kind={pal.motif} gold={pal.gold} id={uid + '-motif'} />
          <clipPath id={uid + '-clip'}>
            <path d="M40 30 H320 V380 L300 360 L280 380 L260 360 L240 380 L220 360 L200 380 L180 440 L160 380 L140 360 L120 380 L100 360 L80 380 L60 360 L40 380 Z" />
          </clipPath>
        </defs>

        {/* ribbon tails behind */}
        <path d="M52 360 L30 462 L70 444 L92 470 L104 372 Z" fill={pal.c} stroke={pal.gold} strokeWidth="2" />
        <path d="M308 360 L330 462 L290 444 L268 470 L256 372 Z" fill={pal.c} stroke={pal.gold} strokeWidth="2" />

        {/* main swallowtail banner */}
        <path d="M40 30 H320 V380 L300 360 L280 380 L260 360 L240 380 L220 360 L200 380 L180 440 L160 380 L140 360 L120 380 L100 360 L80 380 L60 360 L40 380 Z" fill={'url(#' + uid + '-bg)'} />
        <g clipPath={'url(#' + uid + '-clip)'}>
          <rect x="40" y="30" width="280" height="420" fill={'url(#' + uid + '-motif)'} />
          <rect className="banner-sheen" x="-120" y="0" width="90" height="480" fill={'url(#' + uid + '-sheen)'} transform="skewX(-18)" />
        </g>

        {/* gold braid trim */}
        <path d="M40 30 H320 V380 L300 360 L280 380 L260 360 L240 380 L220 360 L200 380 L180 440 L160 380 L140 360 L120 380 L100 360 L80 380 L60 360 L40 380 Z" fill="none" stroke={'url(#' + uid + '-gold)'} strokeWidth="6" strokeLinejoin="round" />
        <path d="M52 42 H308 V366" fill="none" stroke={pal.gold} strokeWidth="1.2" strokeDasharray="2 4" opacity="0.9" />
        <path d="M52 42 V366" fill="none" stroke={pal.gold} strokeWidth="1.2" strokeDasharray="2 4" opacity="0.9" />

        {/* hanging rod */}
        <rect x="22" y="18" width="316" height="10" rx="5" fill={'url(#' + uid + '-gold)'} />
        <circle cx="20" cy="23" r="8" fill={'url(#' + uid + '-gold)'} />
        <circle cx="340" cy="23" r="8" fill={'url(#' + uid + '-gold)'} />

        <CornerFiligree x={54} y={44} sx={1} sy={1} gold={pal.gold} />
        <CornerFiligree x={306} y={44} sx={-1} sy={1} gold={pal.gold} />
        <CornerFiligree x={54} y={350} sx={1} sy={-1} gold={pal.gold} />
        <CornerFiligree x={306} y={350} sx={-1} sy={-1} gold={pal.gold} />

        {/* sun / medallion */}
        <g transform="translate(180 128)">
          {Array.from({ length: 24 }, (_, i) => {
            const a = (Math.PI * 2 * i) / 24;
            const r2 = i % 2 ? 52 : 60;
            return <line key={i} x1={Math.cos(a) * 42} y1={Math.sin(a) * 42} x2={Math.cos(a) * r2} y2={Math.sin(a) * r2} stroke={pal.gold} strokeWidth={i % 2 ? 1.4 : 2.4} strokeLinecap="round" />;
          })}
          <circle r="40" fill={'url(#' + uid + '-medal)'} stroke="#7A5A14" strokeWidth="1.5" />
          <circle r="33" fill="none" stroke="#7A5A14" strokeWidth="0.8" strokeDasharray="1.5 2.5" />
          <text y="12" textAnchor="middle" fontSize="40" fontWeight="700" fontFamily="Georgia, 'Iowan Old Style', serif" fill={pal.c}>
            {lang === 'zh' ? '師' : native.charAt(0)}
          </text>
        </g>

        {/* laurel branches */}
        <g fill={pal.gold} opacity="0.95">
          {[-1, 1].map((side) => (
            <g key={side} transform={'translate(180 250) scale(' + side + ' 1)'}>
              <path d="M60 0 Q100 10 118 50" fill="none" stroke={pal.gold} strokeWidth="1.6" />
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const t = i / 5;
                const x = 64 + t * 50;
                const y = 2 + t * t * 46;
                return <ellipse key={i} cx={x} cy={y} rx="9" ry="3.6" transform={'rotate(' + (30 + t * 50) + ' ' + x + ' ' + y + ')'} />;
              })}
            </g>
          ))}
        </g>

        <text x="180" y="222" textAnchor="middle" fontSize="13" letterSpacing="5" fontWeight="700" fill={pal.gold2}>LANGUAGE MASTERY</text>
        <text x="180" y="262" textAnchor="middle" fontSize="25" fontWeight="800" letterSpacing="1.5" fontFamily="Georgia, 'Iowan Old Style', serif" fill={'url(#' + uid + '-gold)'}>
          MASTER OF
        </text>
        <text x="180" y="294" textAnchor="middle" fontSize={native.length > 9 ? 26 : 32} fontWeight="800" letterSpacing="2" fontFamily="Georgia, 'Iowan Old Style', serif" fill={'url(#' + uid + '-gold)'}>
          {native}
        </text>
        <text x="180" y="318" textAnchor="middle" fontSize="15" letterSpacing="4" fontWeight="700" fill={pal.gold2}>{range}</text>

        <line x1="110" y1="330" x2="250" y2="330" stroke={pal.gold} strokeWidth="0.8" opacity="0.8" />
        <text x="180" y="350" textAnchor="middle" fontSize="12" fontWeight="600" fill="#FFF8E6">
          {lessonsTotal} lessons completed · {words} words mastered
        </text>
        <text x="180" y="368" textAnchor="middle" fontSize="10.5" letterSpacing="2" fill={pal.gold2}>
          {preview ? 'PREVIEW' : date ? 'COMPLETED ' + formatStampDate(date) : 'COMPLETED'}
        </text>
      </svg>
    </div>
  );
};

/* ---------------- Travel Passport ---------------- */
export const TravelPassport: React.FC<{ pack: LanguagePack; progress: LanguageProgress }> = ({ pack, progress }) => {
  const stamps = useMemo(() => passportStamps(pack, progress), [pack, progress]);
  const stats = useMemo(() => passportStats(pack, progress), [pack, progress]);
  const [selected, setSelected] = useState<string | null>(null);
  const [preview, setPreview] = useState(false);
  const lang = pack.meta.id;
  const unlockedCount = stamps.filter((s) => s.unlocked).length;
  const courseComplete = stats.lessonsTotal > 0 && stats.lessonsDone >= stats.lessonsTotal;
  const bannerDate = bannerUnlockDate(lang, courseComplete);
  const sel = stamps.find((s) => s.id === selected) || null;
  const selDate = sel ? stampUnlockDate(lang, sel.id, sel.unlocked) : null;

  return (
    <section className="passport" data-testid="travel-passport" aria-labelledby="passport-title">
      <div className="passport-head">
        <div>
          <p className="passport-eyebrow">PASAPORTE · PASSPORT · 护照</p>
          <h2 id="passport-title" className="passport-title">Travel Passport</h2>
          <p className="passport-sub">{pack.meta.name} · stamps earned through real milestones</p>
        </div>
        <div className="passport-count" data-testid="passport-count">
          <strong>{unlockedCount}</strong>/{stamps.length}
          <span>stamps</span>
        </div>
      </div>

      {(() => {
        const next = stamps.find((s) => !s.unlocked);
        return next ? (
          <div className="passport-next" data-testid="passport-next-stamp">
            <span className="passport-next-label">Next stamp</span>
            <span className="passport-next-city">{next.city}</span>
            <span className="passport-next-prog">{next.progressLabel}</span>
            <span className="passport-next-track" aria-hidden="true">
              <span style={{ width: Math.round((next.current / Math.max(1, next.goal)) * 100) + '%' }} />
            </span>
          </div>
        ) : (
          <div className="passport-next" data-testid="passport-next-stamp">
            <span className="passport-next-label">All stamps earned</span>
          </div>
        );
      })()}

      <div className="passport-page">
        <div className="passport-grid">
          {stamps.map((s) => (
            <Stamp key={s.id} s={s} date={s.unlocked ? stampUnlockDate(lang, s.id, true) : null} onClick={() => setSelected(s.id)} />
          ))}
        </div>
        <div className="passport-mrz" aria-hidden="true">
          {'P<' + lang.toUpperCase() + '<' + (lang === 'zh' ? 'ZHONGWEN' : (pack.meta.nativeName || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, '')) + '<<VERBA<TRAVELLER<<<<<<<<<<<<<<<<<<<'}
        </div>
      </div>

      {sel && (
        <div className="pp-pop-backdrop" onClick={() => setSelected(null)} data-testid="stamp-popover">
          <div className="pp-pop" role="dialog" aria-modal="true" aria-label={sel.city} onClick={(e) => e.stopPropagation()} style={{ ['--ink' as string]: sel.ink } as React.CSSProperties}>
            <div className="pp-pop-stamp">
              <Stamp s={sel} date={selDate} onClick={() => {}} />
            </div>
            <div className="pp-pop-city">{sel.city}</div>
            <div className="pp-pop-landmark">{sel.landmarkName}</div>
            {sel.unlocked ? (
              <div className="pp-pop-status ok" data-testid="stamp-status">✓ Earned · {sel.requirement}{selDate ? ' · ' + formatStampDate(selDate) : ''}</div>
            ) : (
              <div className="pp-pop-status" data-testid="stamp-status">🔒 {sel.requirement} · {sel.progressLabel}</div>
            )}
            {!sel.unlocked && (
              <div className="pp-pop-track" aria-hidden="true">
                <div style={{ width: (sel.goal ? (sel.current / sel.goal) * 100 : 0) + '%' }} />
              </div>
            )}
            <p className="pp-pop-note">{sel.note}</p>
            <button className="btn btn-secondary btn-full" onClick={() => setSelected(null)} data-testid="stamp-close">Close</button>
          </div>
        </div>
      )}

      {/* Mastery banner */}
      <div className="banner-section" data-testid="banner-section">
        {courseComplete || preview ? (
          <>
            <div className="banner-heading">
              <strong>{courseComplete ? '🏆 Language Mastery Banner' : 'Preview · Mastery Banner'}</strong>
              {!courseComplete && (
                <button className="btn btn-ghost btn-sm" onClick={() => setPreview(false)} data-testid="banner-hide-preview">Hide preview</button>
              )}
            </div>
            <MasteryBanner pack={pack} lessonsTotal={stats.lessonsTotal} words={stats.words} date={bannerDate} preview={!courseComplete} />
          </>
        ) : (
          <div className="banner-locked" data-testid="banner-locked">
            <svg viewBox="0 0 360 200" width="100%" aria-hidden="true" className="banner-locked-art">
              <path d="M60 16 H300 V150 L285 138 L270 150 L255 138 L240 150 L225 138 L210 150 L180 190 L150 150 L135 138 L120 150 L105 138 L90 150 L75 138 L60 150 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
              <circle cx="180" cy="70" r="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x="180" y="80" textAnchor="middle" fontSize="26" fill="currentColor" opacity="0.7">?</text>
              <text x="180" y="124" textAnchor="middle" fontSize="14" letterSpacing="3" fill="currentColor" opacity="0.8">MASTERY BANNER</text>
            </svg>
            <div className="banner-locked-text">
              Complete all {stats.lessonsTotal} lessons to claim your {pack.meta.name} Mastery Banner
            </div>
            <div className="banner-locked-progress">{stats.lessonsDone}/{stats.lessonsTotal} lessons</div>
            <button className="btn btn-secondary btn-sm" onClick={() => setPreview(true)} data-testid="banner-preview-btn">Preview Mastery Banner</button>
          </div>
        )}
      </div>
    </section>
  );
};

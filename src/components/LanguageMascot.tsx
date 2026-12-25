import React, { useEffect, useRef, useState } from 'react';
import { LanguagePack } from '../types';
import { todayKey } from '../engine/text';
import { playCorrect } from '../engine/sfx';
import { MascotHabitat } from './MascotHabitat';

export type MascotMood = 'thriving' | 'happy' | 'lonely' | 'sad';

interface MascotInfo {
  name: string;
  animal: string;
  greet: string[];
  thriving: string[];
  lonely: string[];
  sad: string[];
}

export const MASCOTS: Record<string, MascotInfo> = {
  es: { name: 'Luma', animal: 'Llama', greet: ['¡Hola! ¿Listo para hoy?', '¡Vamos a practicar!', '¡Qué alegría verte!'], thriving: ['¡Qué buena racha!', '¡Día completo! ¡Olé!'], lonely: ['¿Dónde estabas?', 'Te eché de menos...'], sad: ['Te extrañé... ¡estudia un poco!', '¿Volvemos a practicar?'] },
  pt: { name: 'Capi', animal: 'Capybara', greet: ['Olá! Pronto para hoje?', 'Vamos praticar!'], thriving: ['Dia completo! Parabéns!', 'Que boa sequência!'], lonely: ['Onde você estava?', 'Senti sua falta...'], sad: ['Senti sua falta... vamos estudar um pouco!'] },
  de: { name: 'Bretzel', animal: 'Dachshund', greet: ['Hallo! Bereit für heute?', 'Lass uns üben!'], thriving: ['Tagesziel erreicht! Super!', 'Was für eine Serie!'], lonely: ['Wo warst du?', 'Ich habe dich vermisst...'], sad: ['Ich habe dich vermisst... lass uns ein bisschen lernen!'] },
  fr: { name: 'Mimi', animal: 'Cat', greet: ["Salut ! Prêt pour aujourd'hui ?", 'On pratique ?'], thriving: ['Journée réussie ! Bravo !', 'Quelle belle série !'], lonely: ['Où étais-tu ?', 'Tu m\'as manqué...'], sad: ['Tu m\'as manqué... étudions un peu !'] },
  zh: { name: 'Bao', animal: 'Panda', greet: ['你好！准备好学习了吗？', '我们一起练习吧！'], thriving: ['今日目标完成！太棒了！', '坚持得真好！'], lonely: ['你去哪儿了？', '我想你了……'], sad: ['我想你了……来学习一会儿吧！'] }
};

function daysBetween(a: string, b: string): number {
  const ta = new Date(a + 'T00:00:00').getTime();
  const tb = new Date(b + 'T00:00:00').getTime();
  return Math.round((tb - ta) / 86400000);
}

/**
 * Mood from real visits & study. Reads the previous visit date BEFORE recording today's visit,
 * so returning after days away shows the mascot missing you.
 */
export function computeMascotMood(lang: string, studiedToday: boolean, allDoneToday: boolean, streak: number): { mood: MascotMood; absentDays: number } {
  const today = todayKey();
  const visitKey = 'verba_mascot_visit_' + lang;
  const prevKey = 'verba_mascot_prevvisit_' + lang;
  let prev: string | null = null;
  try {
    const last = localStorage.getItem(visitKey);
    if (last === today) {
      prev = localStorage.getItem(prevKey);
    } else {
      prev = last;
      if (last) localStorage.setItem(prevKey, last);
      else localStorage.removeItem(prevKey);
      localStorage.setItem(visitKey, today);
    }
  } catch {
    /* ignore */
  }
  if (allDoneToday) return { mood: 'thriving', absentDays: 0 };
  if (studiedToday) return { mood: 'happy', absentDays: 0 };
  const absent = prev ? Math.max(0, daysBetween(prev, today)) : 0;
  if (absent >= 3) return { mood: 'sad', absentDays: absent };
  if (absent === 2) return { mood: 'lonely', absentDays: absent };
  if (streak > 0 || absent <= 1) return { mood: 'happy', absentDays: absent };
  return { mood: 'happy', absentDays: absent };
}

/* ---------------- SVG art (3D plush / vinyl-toy style) ---------------- */
type ArtProps = { mood: MascotMood };

const Radial: React.FC<{ id: string; stops: [number, string, number?][]; cx?: string; cy?: string; r?: string }> = ({ id, stops, cx = '35%', cy = '28%', r = '75%' }) => (
  <radialGradient id={id} cx={cx} cy={cy} r={r}>
    {stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}
  </radialGradient>
);
const Linear: React.FC<{ id: string; stops: [number, string, number?][]; x2?: string; y2?: string }> = ({ id, stops, x2 = '0', y2 = '1' }) => (
  <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
    {stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}
  </linearGradient>
);
const AO: React.FC<{ id: string }> = ({ id }) => (
  <radialGradient id={id} cx="50%" cy="50%" r="50%">
    <stop offset="0" stopColor="#2A1608" stopOpacity="0.42" />
    <stop offset="0.6" stopColor="#2A1608" stopOpacity="0.18" />
    <stop offset="1" stopColor="#2A1608" stopOpacity="0" />
  </radialGradient>
);

/** Glossy multi-layer eye with iris gradient, pupil and two catchlights. */
const Eye: React.FC<{ x: number; y: number; mood: MascotMood; id: string; iris?: [string, string, string]; r?: number; white?: boolean }> = ({ x, y, mood, id, iris = ['#6B4A2E', '#3A2616', '#1A100A'], r = 3.6, white }) => {
  if (mood === 'thriving') {
    return (
      <g>
        <path d={'M' + (x - r - 0.6) + ' ' + (y + 1.2) + ' Q' + x + ' ' + (y - r - 1.2) + ' ' + (x + r + 0.6) + ' ' + (y + 1.2)} stroke={white ? '#3A3028' : iris[2]} strokeWidth="2.1" fill="none" strokeLinecap="round" />
        <path d={'M' + (x - r + 0.6) + ' ' + (y - 0.2) + ' Q' + x + ' ' + (y - r + 0.2) + ' ' + (x + r - 0.6) + ' ' + (y - 0.2)} stroke="#fff" strokeWidth="0.7" fill="none" strokeLinecap="round" opacity="0.55" />
      </g>
    );
  }
  const dy = mood === 'sad' ? 1.2 : mood === 'lonely' ? 0.6 : 0;
  const lid = mood === 'sad' ? 0.42 : mood === 'lonely' ? 0.22 : 0; // fraction covered by upper lid
  const ry = r * 1.12;
  return (
    <g className="mascot-eyes">
      <defs>
        <clipPath id={id + '-clip-' + Math.round(x * 10)}>
          <ellipse cx={x} cy={y + dy} rx={r} ry={ry} />
        </clipPath>
      </defs>
      {white && <ellipse cx={x} cy={y + dy} rx={r + 0.6} ry={ry + 0.6} fill="#FFFFFF" opacity="0.95" />}
      <ellipse cx={x} cy={y + dy} rx={r} ry={ry} fill={'url(#' + id + ')'} />
      <g clipPath={'url(#' + id + '-clip-' + Math.round(x * 10) + ')'}>
        <ellipse cx={x + 0.2} cy={y + dy + 0.6} rx={r * 0.55} ry={ry * 0.62} fill={iris[2]} />
        <ellipse cx={x} cy={y + dy + ry * 0.55} rx={r * 0.9} ry={ry * 0.35} fill={iris[0]} opacity="0.55" />
        {lid > 0 && <rect x={x - r - 1} y={y + dy - ry - 0.5} width={r * 2 + 2} height={ry * 2 * lid + 0.5} fill={white ? '#2B2B2B' : iris[2]} opacity="0.0" />}
        {lid > 0 && <path d={'M' + (x - r - 1) + ' ' + (y + dy - ry - 0.2) + ' h' + (r * 2 + 2) + ' v' + (ry * 2 * lid + 0.2) + ' q' + (-r) + ' ' + (ry * 0.35) + ' ' + (-r * 2 - 2) + ' 0 Z'} fill="#1B120C" opacity="0.55" />}
      </g>
      <ellipse cx={x} cy={y + dy} rx={r} ry={ry} fill="none" stroke="#140C07" strokeWidth="0.45" opacity="0.6" />
      {/* catchlights */}
      <circle cx={x - r * 0.35} cy={y + dy - ry * 0.42} r={r * 0.36} fill="#fff" />
      <circle cx={x + r * 0.38} cy={y + dy + ry * 0.38} r={r * 0.17} fill="#fff" opacity="0.85" />
      {(mood === 'sad' || mood === 'lonely') && (
        <path d={'M' + (x - r - 1) + ' ' + (y - r - 1.6) + ' Q' + x + ' ' + (y - r - (mood === 'sad' ? 3.4 : 2.8)) + ' ' + (x + r + 1) + ' ' + (y - r - 0.6)} stroke="#3A2A1E" strokeWidth="1" fill="none" strokeLinecap="round" opacity="0.55" />
      )}
      {mood === 'sad' && (
        <g>
          <path d={'M' + (x + r * 0.2) + ' ' + (y + ry + 0.6) + ' q-1.6 3.2 -0.2 4.6 q1.8 -1.2 0.2 -4.6 Z'} fill="url(#mascot-tear)" />
          <circle cx={x + r * 0.05} cy={y + ry + 3.6} r="0.45" fill="#fff" opacity="0.9" />
        </g>
      )}
    </g>
  );
};
const TearDef = () => (
  <defs>
    <linearGradient id="mascot-tear" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#BFE6FF" />
      <stop offset="1" stopColor="#4F9BD9" />
    </linearGradient>
  </defs>
);

const Mouth: React.FC<{ mood: MascotMood; x: number; y: number; color?: string; w?: number }> = ({ mood, x, y, color = '#3A2618', w = 4 }) => {
  const d =
    mood === 'thriving' ? 'M' + (x - w - 1) + ' ' + y + ' Q' + x + ' ' + (y + 6.5) + ' ' + (x + w + 1) + ' ' + y :
    mood === 'happy' ? 'M' + (x - w) + ' ' + y + ' Q' + x + ' ' + (y + 4) + ' ' + (x + w) + ' ' + y :
    mood === 'lonely' ? 'M' + (x - w + 0.5) + ' ' + (y + 1.4) + ' Q' + x + ' ' + y + ' ' + (x + w - 0.5) + ' ' + (y + 1.4) :
    'M' + (x - w) + ' ' + (y + 2.8) + ' Q' + x + ' ' + (y - 1) + ' ' + (x + w) + ' ' + (y + 2.8);
  return (
    <g>
      <path d={d} stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {mood === 'thriving' && <path d={'M' + (x - w + 0.6) + ' ' + (y + 1.6) + ' Q' + x + ' ' + (y + 5.4) + ' ' + (x + w - 0.6) + ' ' + (y + 1.6) + ' Z'} fill="#E8747C" opacity="0.85" />}
    </g>
  );
};

const Cheeks: React.FC<{ mood: MascotMood; lx: number; rx: number; y: number; rx2?: number }> = ({ mood, lx, rx, y, rx2 = 4 }) => {
  const op = mood === 'thriving' ? 0.8 : mood === 'happy' ? 0.5 : mood === 'lonely' ? 0.32 : 0.22;
  return (
    <g opacity={op}>
      {[lx, rx].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={y} rx={rx2} ry={rx2 * 0.6} fill="#F27D7A" />
          {mood === 'thriving' && <ellipse cx={x - 1} cy={y - 0.6} rx={rx2 * 0.4} ry={rx2 * 0.2} fill="#FFD1CC" opacity="0.9" />}
        </g>
      ))}
    </g>
  );
};

/** Cool-blue gel fever patch with specular shine (sad/unwell). */
const FeverPatch: React.FC<{ x: number; y: number; rot?: number; id: string }> = ({ x, y, rot = -14, id }) => (
  <g transform={'translate(' + x + ' ' + y + ') rotate(' + rot + ')'}>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#CFEAFF" />
        <stop offset="0.5" stopColor="#8CC6F0" />
        <stop offset="1" stopColor="#5A9ED4" />
      </linearGradient>
    </defs>
    <rect x="-6.5" y="-3" width="13" height="6" rx="2.6" fill={'url(#' + id + ')'} stroke="#4A86B8" strokeWidth="0.5" />
    <rect x="-4.8" y="-2.1" width="5" height="1.5" rx="0.75" fill="#fff" opacity="0.75" />
    <path d="M-2 -3 V3 M2 -3 V3" stroke="#4A86B8" strokeWidth="0.35" opacity="0.45" />
  </g>
);

const GroundShadow: React.FC<{ cx: number; rx: number; id: string }> = ({ cx, rx, id }) => (
  <>
    <defs>
      <radialGradient id={id} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#1A0E06" stopOpacity="0.38" />
        <stop offset="0.7" stopColor="#1A0E06" stopOpacity="0.14" />
        <stop offset="1" stopColor="#1A0E06" stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse className="mascot-ground-shadow" cx={cx} cy="92" rx={rx} ry="3.6" fill={'url(#' + id + ')'} />
  </>
);

/* ======================= Luma — Andean llama ======================= */
const Llama: React.FC<ArtProps> = ({ mood }) => {
  const u = React.useId().replace(/:/g, '');
  const droop = mood === 'sad' ? 12 : mood === 'lonely' ? 6 : 0;
  const wool = 'M22 50 Q18 44 24 41 Q24 34 31 36 Q35 30 41 35 Q47 30 52 36 Q58 35 59 42 Q64 46 59 52 Q62 60 55 63 Q50 69 43 65 Q36 69 31 63 Q23 62 24 55 Q18 55 22 50 Z';
  return (
    <svg viewBox="0 0 100 96" width="86" height="83" aria-hidden="true">
      <defs>
        <Radial id={u + 'wool'} stops={[[0, '#FFF8EA'], [0.45, '#F3E2C4'], [0.8, '#DDBF95'], [1, '#C29E72']]} />
        <Radial id={u + 'neck'} stops={[[0, '#FBF0DC'], [0.55, '#EBD5B1'], [1, '#C9A678']]} cx="30%" cy="20%" />
        <Radial id={u + 'head'} stops={[[0, '#FFF9EC'], [0.5, '#F1DFC0'], [1, '#CDAA7C']]} cx="35%" cy="25%" />
        <Linear id={u + 'legF'} stops={[[0, '#E9D3AF'], [0.7, '#D2B48A'], [1, '#B08E64']]} />
        <Linear id={u + 'legB'} stops={[[0, '#BFA07A'], [1, '#8E7150']]} />
        <Linear id={u + 'hoof'} stops={[[0, '#8A6A4A'], [1, '#4E3926']]} />
        <Linear id={u + 'blanket'} stops={[[0, '#E8544A'], [0.5, '#C8372F'], [1, '#8E1F1C']]} x2="1" />
        <Radial id={u + 'iris'} stops={[[0.2, '#7A5434'], [0.7, '#3E2918'], [1, '#1A100A']]} cx="50%" cy="40%" r="60%" />
        <Radial id={u + 'muz'} stops={[[0, '#FFFDF6'], [0.7, '#F6EBD6'], [1, '#DCC4A0']]} />
        <AO id={u + 'ao'} />
        <clipPath id={u + 'wc'}><path d={wool} /></clipPath>
      </defs>
      <TearDef />
      <GroundShadow cx={43} rx={26} id={u + 'gs'} />
      {/* back legs (darker, behind) */}
      <g>
        <rect className="mascot-leg leg-1" x="27" y="60" width="6" height="30" rx="3" fill={'url(#' + u + 'legB)'} />
        <rect className="mascot-leg leg-0" x="49" y="60" width="6" height="30" rx="3" fill={'url(#' + u + 'legB)'} />
        <rect x="27" y="85" width="6" height="5" rx="1.8" fill={'url(#' + u + 'hoof)'} opacity="0.85" />
        <rect x="49" y="85" width="6" height="5" rx="1.8" fill={'url(#' + u + 'hoof)'} opacity="0.85" />
      </g>
      {/* tail puff */}
      <circle cx="22" cy="46" r="6.5" fill={'url(#' + u + 'wool)'} />
      <circle cx="20" cy="44" r="2.5" fill="#FFF8EA" opacity="0.7" />
      {/* wool body */}
      <path d={wool} fill={'url(#' + u + 'wool)'} />
      <g clipPath={'url(#' + u + 'wc)'}>
        {/* layered tuft curls */}
        {[[28, 44], [36, 39], [45, 38], [53, 42], [26, 53], [55, 52], [31, 60], [41, 62], [50, 60], [37, 50], [47, 49]].map(([x, y], i) => (
          <g key={i}>
            <path d={'M' + (x - 4) + ' ' + y + ' a4 3.4 0 0 1 8 0'} fill="none" stroke="#C8A377" strokeWidth="0.9" opacity="0.55" />
            <path d={'M' + (x - 3) + ' ' + (y - 0.8) + ' a3 2.6 0 0 1 6 0'} fill="none" stroke="#FFF9EC" strokeWidth="0.9" opacity="0.8" />
          </g>
        ))}
        <ellipse cx="56" cy="58" rx="9" ry="12" fill="#8A6640" opacity="0.16" />
        <ellipse cx="30" cy="40" rx="10" ry="6" fill="#fff" opacity="0.35" />
      </g>
      {/* AO under body on legs */}
      <ellipse cx="43" cy="64" rx="17" ry="3.5" fill={'url(#' + u + 'ao)'} />
      {/* front legs */}
      <g>
        <rect className="mascot-leg leg-0" x="34" y="61" width="6.5" height="30" rx="3.2" fill={'url(#' + u + 'legF)'} />
        <rect className="mascot-leg leg-1" x="43" y="61" width="6.5" height="30" rx="3.2" fill={'url(#' + u + 'legF)'} />
        <rect x="35" y="64" width="1.4" height="20" rx="0.7" fill="#FFF6E4" opacity="0.55" />
        <rect x="34" y="86" width="6.5" height="5" rx="1.8" fill={'url(#' + u + 'hoof)'} />
        <rect x="43" y="86" width="6.5" height="5" rx="1.8" fill={'url(#' + u + 'hoof)'} />
        <path d="M37.2 86.5 V90.5 M46.2 86.5 V90.5" stroke="#2E2014" strokeWidth="0.5" opacity="0.6" />
      </g>
      {/* neck + head */}
      <g transform={'rotate(' + droop + ' 62 46)'}>
        <path d="M54 50 Q52 30 57 18 Q60 12 68 14 Q74 18 72 28 Q70 40 69 52 Q62 57 54 50 Z" fill={'url(#' + u + 'neck)'} />
        <path d="M56 46 Q55 32 58 22" stroke="#FFF8EA" strokeWidth="1.6" fill="none" opacity="0.6" strokeLinecap="round" />
        {/* Andean woven blanket on the back */}
        <path d="M26 44 Q40 38 54 44 L55 56 Q40 62 25 56 Z" fill={'url(#' + u + 'blanket)'} />
        <path d="M25.5 50 Q40 45 54.5 50" stroke="#F4C542" strokeWidth="2" fill="none" />
        {[29, 34, 39, 44, 49].map((x, i) => (
          <path key={x} d={'M' + x + ' 50 l2 -2 l2 2 l-2 2 Z'} fill={i % 2 ? '#1F7A8C' : '#FFF3D0'} />
        ))}
        <path d="M26 55.5 Q40 60.5 54.5 55.5" stroke="#1F7A8C" strokeWidth="1.4" fill="none" />
        <path d="M27 45.5 Q40 40.5 53 45.5" stroke="#FF8A7A" strokeWidth="0.8" fill="none" opacity="0.7" />
        {/* fringe */}
        {[28, 32, 36, 40, 44, 48, 52].map((x) => <path key={x} d={'M' + x + ' ' + (57 + Math.sin(x) * 0.6) + ' v3.2'} stroke={x % 8 === 0 ? '#F4C542' : '#FBE7B2'} strokeWidth="1" strokeLinecap="round" />)}
        {/* ears */}
        <path d="M56 16 Q53 2 59 5 Q62 9 61 16 Z" fill={'url(#' + u + 'head)'} />
        <path d="M57.5 14 Q56 6 58.5 7.5 Q60 10 59.5 14.5 Z" fill="#E8A9A0" opacity="0.8" />
        <path d="M67 15 Q71 2 75 7 Q74 12 71 17 Z" fill={'url(#' + u + 'head)'} />
        <path d="M69 14 Q71.5 6 73.5 8.5 Q73 12 70.5 15.5 Z" fill="#E8A9A0" opacity="0.8" />
        <circle cx="57" cy="15" r="2.6" fill="#FFF6E6" opacity="0.9" />
        <circle cx="70" cy="15" r="2.6" fill="#FFF6E6" opacity="0.9" />
        {/* head */}
        <ellipse cx="65" cy="21" rx="11" ry="9.5" fill={'url(#' + u + 'head)'} />
        <path d="M75 20 Q74 12 68 12" stroke="#FFFDF5" strokeWidth="1.2" fill="none" opacity="0.0" />
        {/* fluffy forelock */}
        <circle cx="59" cy="13" r="4" fill="#FFF7E8" />
        <circle cx="64" cy="11.5" r="4.4" fill="#FFF9EE" />
        <circle cx="69" cy="13" r="3.6" fill="#FFF7E8" />
        {/* muzzle */}
        <ellipse cx="75.5" cy="25" rx="7" ry="5.4" fill={'url(#' + u + 'muz)'} />
        <ellipse cx="80.5" cy="23.6" rx="1.1" ry="0.8" fill="#7A5A40" transform="rotate(-20 80.5 23.6)" />
        <ellipse cx="79.4" cy="26" rx="0.9" ry="0.7" fill="#7A5A40" opacity="0.7" />
        <Eye x={61.5} y={20.5} mood={mood} id={u + 'iris'} r={3.5} />
        <Eye x={69.5} y={20.5} mood={mood} id={u + 'iris'} r={3.5} />
        <path d="M74 28.5 Q76 30 78.5 28.2" stroke="#6B4A30" strokeWidth="1.1" fill="none" strokeLinecap="round" opacity={mood === 'sad' || mood === 'lonely' ? 0 : 1} />
        {(mood === 'sad' || mood === 'lonely') && <Mouth mood={mood} x={76} y={28} w={2.6} />}
        <Cheeks mood={mood} lx={58} rx={72.5} y={25} rx2={3.4} />
        {/* woven collar */}
        <path d="M53 36 Q62 42 72 36 L72.5 41.5 Q62 47.5 52.5 41.5 Z" fill={'url(#' + u + 'blanket)'} />
        <path d="M53.5 39 Q62 44 72 39" stroke="#F4C542" strokeWidth="1.3" fill="none" />
        {[56, 60, 64, 68].map((x) => <circle key={x} cx={x} cy={41.2 - Math.abs(x - 62) * 0.25} r="0.8" fill="#1F7A8C" />)}
        <ellipse cx="62" cy="42" rx="10" ry="2.5" fill={'url(#' + u + 'ao)'} opacity="0.6" />
        {/* hanging tassel */}
        <path d="M67 43 L69.5 54 L64.5 53.5 Z" fill="#1F7A8C" />
        <path d="M66.2 46.5 L68.8 47" stroke="#F4C542" strokeWidth="1" />
        <path d="M64.8 53.5 L69.3 54 L69.6 56 L64.5 55.6 Z" fill="#E8544A" />
        {mood === 'sad' && <FeverPatch x={64} y={15.5} id={u + 'fp'} />}
      </g>
    </svg>
  );
};

/* ======================= Capi — capybara ======================= */
const Capybara: React.FC<ArtProps> = ({ mood }) => {
  const u = React.useId().replace(/:/g, '');
  const droop = mood === 'sad' ? 5 : mood === 'lonely' ? 2.5 : 0;
  return (
    <svg viewBox="0 0 100 96" width="88" height="84" aria-hidden="true">
      <defs>
        <Radial id={u + 'body'} stops={[[0, '#D9A56E'], [0.45, '#B9824F'], [0.8, '#94613A'], [1, '#6E4527']]} cx="32%" cy="25%" />
        <Radial id={u + 'head'} stops={[[0, '#E0AE78'], [0.5, '#BE8654'], [1, '#82532F']]} cx="35%" cy="25%" />
        <Radial id={u + 'snout'} stops={[[0, '#C9945F'], [0.6, '#A46F42'], [1, '#704626']]} cx="40%" cy="25%" />
        <Radial id={u + 'belly'} stops={[[0, '#E8BE8C'], [1, '#C08E5C']]} />
        <Linear id={u + 'legF'} stops={[[0, '#A9744A'], [1, '#6E4628']]} />
        <Linear id={u + 'legB'} stops={[[0, '#7A5232'], [1, '#4E311B']]} />
        <Radial id={u + 'orange'} stops={[[0, '#FFD08A'], [0.35, '#FFA23A'], [0.75, '#F07A12'], [1, '#B84E05']]} cx="35%" cy="28%" />
        <Radial id={u + 'iris'} stops={[[0.2, '#6A4528'], [0.7, '#34200F'], [1, '#150C06']]} cx="50%" cy="40%" r="60%" />
        <Linear id={u + 'leaf'} stops={[[0, '#8ED36A'], [1, '#3C8334']]} />
        <AO id={u + 'ao'} />
      </defs>
      <TearDef />
      <GroundShadow cx={48} rx={34} id={u + 'gs'} />
      {/* back legs */}
      <rect className="mascot-leg leg-1" x="20" y="66" width="8" height="24" rx="3.5" fill={'url(#' + u + 'legB)'} />
      <rect className="mascot-leg leg-0" x="62" y="66" width="8" height="24" rx="3.5" fill={'url(#' + u + 'legB)'} />
      {/* body */}
      <path d="M12 60 Q10 42 28 38 Q46 33 62 40 Q80 46 80 62 Q80 76 62 78 L28 78 Q12 76 12 60 Z" fill={'url(#' + u + 'body)'} />
      <ellipse cx="42" cy="70" rx="22" ry="7" fill={'url(#' + u + 'belly)'} opacity="0.8" />
      <path d="M22 46 Q34 40 50 42" stroke="#F2C998" strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round" />
      {/* fur strokes */}
      {[[24, 52], [32, 48], [40, 50], [50, 48], [28, 60], [56, 56], [20, 64], [66, 64]].map(([x, y], i) => (
        <path key={i} d={'M' + x + ' ' + y + ' q2 2 4 0.5'} stroke="#6E4527" strokeWidth="0.6" fill="none" opacity="0.35" />
      ))}
      <ellipse cx="46" cy="77" rx="26" ry="3.5" fill={'url(#' + u + 'ao)'} />
      {/* front legs */}
      <rect className="mascot-leg leg-0" x="30" y="68" width="8.5" height="23" rx="3.8" fill={'url(#' + u + 'legF)'} />
      <rect className="mascot-leg leg-1" x="52" y="68" width="8.5" height="23" rx="3.8" fill={'url(#' + u + 'legF)'} />
      {[30, 52].map((x) => <path key={x} d={'M' + (x + 2.8) + ' 87 v3 M' + (x + 5.6) + ' 87 v3'} stroke="#3E2614" strokeWidth="0.6" opacity="0.6" />)}
      <rect x="31.5" y="70" width="1.6" height="14" rx="0.8" fill="#D9A56E" opacity="0.45" />
      {/* head */}
      <g transform={'translate(0 ' + droop + ')'}>
        <ellipse cx="50" cy="42" rx="4.2" ry="3.6" fill="#7A4E2C" />
        <ellipse cx="50" cy="42" rx="2.2" ry="1.8" fill="#C99084" opacity="0.7" />
        <path d="M48 26 Q60 18 76 24 Q88 30 88 44 Q88 58 74 60 L58 60 Q46 58 46 44 Q46 32 48 26 Z" fill={'url(#' + u + 'head)'} />
        {/* snout */}
        <path d="M70 34 Q86 32 91 42 Q93 52 84 56 Q74 58 68 52 Q64 44 70 34 Z" fill={'url(#' + u + 'snout)'} />
        <ellipse cx="88" cy="41" rx="3.6" ry="3" fill="#3A2416" />
        <ellipse cx="87" cy="40" rx="1.2" ry="0.8" fill="#8A6A50" opacity="0.8" />
        <ellipse cx="88.6" cy="44.6" rx="1.2" ry="0.8" fill="#2A180C" />
        <ellipse cx="85.4" cy="44.8" rx="1.1" ry="0.8" fill="#2A180C" />
        <Mouth mood={mood} x={82} y={50} w={3.6} color="#3A2416" />
        {/* whiskers */}
        <path d="M84 47 L94 45 M84 49 L94 50 M78 48 L70 47" stroke="#F3D7B0" strokeWidth="0.5" opacity="0.7" />
        <Eye x={60} y={38} mood={mood} id={u + 'iris'} r={3.4} />
        <Eye x={71} y={37.5} mood={mood} id={u + 'iris'} r={3.4} />
        <Cheeks mood={mood} lx={57} rx={76} y={45} rx2={3.6} />
        {/* orange */}
        <ellipse cx="62" cy="25" rx="7" ry="2" fill={'url(#' + u + 'ao)'} />
        <circle cx="62" cy="18" r="7.2" fill={'url(#' + u + 'orange)'} />
        <circle cx="62" cy="18" r="7.2" fill="none" stroke="#9A4206" strokeWidth="0.5" opacity="0.6" />
        <ellipse cx="59.4" cy="15" rx="2.4" ry="1.5" fill="#fff" opacity="0.75" transform="rotate(-30 59.4 15)" />
        {[[64, 20], [66, 17], [61, 22], [65, 22]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="0.35" fill="#B8540A" opacity="0.6" />)}
        <path d="M62 11 Q66 6 72 8 Q68 12 62 11.5 Z" fill={'url(#' + u + 'leaf)'} />
        <path d="M63 11 Q67 9 71 8.5" stroke="#D9F2C4" strokeWidth="0.5" fill="none" />
        <path d="M62 11.2 V9.5" stroke="#6B4A22" strokeWidth="0.9" />
        {mood === 'sad' && <FeverPatch x={54} y={27} id={u + 'fp'} rot={-8} />}
      </g>
    </svg>
  );
};

/* ======================= Bretzel — dachshund ======================= */
const Dachshund: React.FC<ArtProps> = ({ mood }) => {
  const u = React.useId().replace(/:/g, '');
  const droop = mood === 'sad' ? 6 : mood === 'lonely' ? 3 : 0;
  return (
    <svg viewBox="0 0 110 96" width="96" height="84" aria-hidden="true">
      <defs>
        <Radial id={u + 'coat'} stops={[[0, '#D98A4E'], [0.4, '#B5652F'], [0.78, '#8A451E'], [1, '#5E2C10']]} cx="35%" cy="22%" />
        <Radial id={u + 'head'} stops={[[0, '#DE9156'], [0.5, '#B5662F'], [1, '#743A18']]} cx="35%" cy="25%" />
        <Radial id={u + 'tan'} stops={[[0, '#F6CB96'], [0.6, '#E2A96C'], [1, '#B87A42']]} cx="40%" cy="30%" />
        <Linear id={u + 'ear'} stops={[[0, '#8E4A22'], [0.6, '#6E3616'], [1, '#4A220C']]} />
        <Linear id={u + 'legF'} stops={[[0, '#B86A34'], [1, '#7A3E1A']]} />
        <Linear id={u + 'legB'} stops={[[0, '#7E431D'], [1, '#4E2810']]} />
        <Linear id={u + 'collar'} stops={[[0, '#3E8E62'], [0.5, '#256B45'], [1, '#14422A']]} x2="1" />
        <Radial id={u + 'brass'} stops={[[0, '#FFF1B8'], [0.45, '#E6BE55'], [1, '#8E6716']]} cx="35%" cy="30%" />
        <Radial id={u + 'iris'} stops={[[0.2, '#8A5A2E'], [0.7, '#3E2612'], [1, '#160C06']]} cx="50%" cy="40%" r="60%" />
        <AO id={u + 'ao'} />
      </defs>
      <TearDef />
      <GroundShadow cx={52} rx={38} id={u + 'gs'} />
      {/* tail */}
      <path className="mascot-tail" d="M16 54 Q4 50 6 38 Q7 33 11 35" stroke={'url(#' + u + 'legF)'} strokeWidth="4.5" fill="none" strokeLinecap="round" />
      {/* back legs */}
      <rect className="mascot-leg leg-1" x="22" y="66" width="6" height="24" rx="3" fill={'url(#' + u + 'legB)'} />
      <rect className="mascot-leg leg-0" x="66" y="66" width="6" height="24" rx="3" fill={'url(#' + u + 'legB)'} />
      {/* body */}
      <path d="M14 58 Q14 46 28 44 L70 44 Q82 45 82 57 Q82 70 68 71 L28 71 Q14 70 14 58 Z" fill={'url(#' + u + 'coat)'} />
      <path d="M24 48 Q46 45.5 70 48" stroke="#F2B47A" strokeWidth="2.2" fill="none" opacity="0.55" strokeLinecap="round" />
      <ellipse cx="46" cy="67" rx="26" ry="4.5" fill={'url(#' + u + 'tan)'} opacity="0.75" />
      <ellipse cx="48" cy="70" rx="28" ry="3.5" fill={'url(#' + u + 'ao)'} />
      {/* front legs */}
      <rect className="mascot-leg leg-0" x="30" y="67" width="6.5" height="24" rx="3.2" fill={'url(#' + u + 'legF)'} />
      <rect className="mascot-leg leg-1" x="58" y="67" width="6.5" height="24" rx="3.2" fill={'url(#' + u + 'legF)'} />
      <ellipse cx="33.5" cy="90" rx="4.2" ry="2" fill={'url(#' + u + 'tan)'} />
      <ellipse cx="61.5" cy="90" rx="4.2" ry="2" fill={'url(#' + u + 'tan)'} />
      {/* head */}
      <g transform={'translate(0 ' + droop + ')'}>
        <circle cx="82" cy="42" r="14" fill={'url(#' + u + 'head)'} />
        <path d="M90 40 Q104 40 106 47 Q106 53 98 53 L90 52 Z" fill={'url(#' + u + 'tan)'} />
        <ellipse cx="104" cy="45.5" rx="3.2" ry="2.6" fill="#241710" />
        <ellipse cx="103" cy="44.6" rx="1.1" ry="0.7" fill="#fff" opacity="0.7" />
        <Mouth mood={mood} x={97} y={50} w={3.2} color="#3A2010" />
        {/* brows */}
        <ellipse cx="80" cy="34.5" rx="2.6" ry="1.3" fill="#E2A96C" opacity="0.9" />
        <ellipse cx="89" cy="34" rx="2.6" ry="1.3" fill="#E2A96C" opacity="0.9" />
        <Eye x={80.5} y={40} mood={mood} id={u + 'iris'} r={3.5} />
        <Eye x={89} y={39.6} mood={mood} id={u + 'iris'} r={3.5} />
        <Cheeks mood={mood} lx={77} rx={93} y={46} rx2={3.2} />
        {/* floppy ear */}
        <path className="mascot-ear" d="M74 32 Q60 36 62 58 Q64 66 72 62 Q78 56 78 42 Z" fill={'url(#' + u + 'ear)'} />
        <path d="M71 38 Q66 44 67 56" stroke="#B8703E" strokeWidth="1" fill="none" opacity="0.45" />
        <ellipse cx="77" cy="44" rx="3" ry="9" fill={'url(#' + u + 'ao)'} />
        {/* collar */}
        <path d="M69 48 Q74 58 70 66" stroke={'url(#' + u + 'collar)'} strokeWidth="4.2" fill="none" strokeLinecap="round" />
        <path d="M69.5 50 Q73 57 70.5 64" stroke="#E6BE55" strokeWidth="0.7" fill="none" strokeDasharray="1.2 1.4" />
        <circle cx="71" cy="66" r="1.4" fill={'url(#' + u + 'brass)'} />
        {/* heart charm */}
        <path d="M71 69.2 C69 67 66.5 68.6 68 71 L71 74 L74 71 C75.5 68.6 73 67 71 69.2 Z" fill={'url(#' + u + 'brass)'} stroke="#7A5810" strokeWidth="0.4" />
        <circle cx="69.6" cy="69.8" r="0.6" fill="#fff" opacity="0.85" />
        {mood === 'sad' && <FeverPatch x={83} y={30} id={u + 'fp'} />}
      </g>
    </svg>
  );
};

/* ======================= Mimi — beret cat ======================= */
const BeretCat: React.FC<ArtProps> = ({ mood }) => {
  const u = React.useId().replace(/:/g, '');
  const droop = mood === 'sad' ? 9 : mood === 'lonely' ? 4 : 0;
  return (
    <svg viewBox="0 0 100 96" width="86" height="83" aria-hidden="true">
      <defs>
        <Radial id={u + 'fur'} stops={[[0, '#FBF3E4'], [0.45, '#EADCC6'], [0.8, '#CBB79C'], [1, '#A48E74']]} cx="35%" cy="25%" />
        <Radial id={u + 'head'} stops={[[0, '#FDF6EA'], [0.5, '#EBDEC9'], [1, '#B6A188']]} cx="35%" cy="25%" />
        <Linear id={u + 'taupe'} stops={[[0, '#B9A48C'], [1, '#84705A']]} />
        <Linear id={u + 'legF'} stops={[[0, '#E8D9C2'], [1, '#B7A186']]} />
        <Linear id={u + 'legB'} stops={[[0, '#B29E86'], [1, '#7E6A54']]} />
        <Radial id={u + 'beret'} stops={[[0, '#F0656E'], [0.45, '#C9303E'], [0.85, '#8E1726'], [1, '#64101B']]} cx="35%" cy="25%" />
        <Linear id={u + 'scarf'} stops={[[0, '#3C5DB5'], [1, '#1E3272']]} />
        <Radial id={u + 'iris'} stops={[[0.15, '#A9D98A'], [0.55, '#4E9A5A'], [1, '#1E4A2A']]} cx="50%" cy="40%" r="60%" />
        <AO id={u + 'ao'} />
      </defs>
      <TearDef />
      <GroundShadow cx={48} rx={26} id={u + 'gs'} />
      {/* tail */}
      <g className="mascot-tail">
        <path d="M28 70 Q8 70 9 50 Q10 38 20 40 Q25 42 22 47" stroke={'url(#' + u + 'taupe)'} strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M11 60 Q9 54 12 50 M14 44 Q18 41 21 43" stroke="#7A6652" strokeWidth="2" fill="none" opacity="0.55" />
      </g>
      {/* back legs */}
      <rect className="mascot-leg leg-1" x="34" y="70" width="6" height="21" rx="3" fill={'url(#' + u + 'legB)'} />
      <rect className="mascot-leg leg-0" x="56" y="70" width="6" height="21" rx="3" fill={'url(#' + u + 'legB)'} />
      {/* body */}
      <ellipse cx="48" cy="62" rx="21" ry="17" fill={'url(#' + u + 'fur)'} />
      <ellipse cx="49" cy="66" rx="12" ry="10" fill="#FFF9EF" opacity="0.85" />
      <ellipse cx="48" cy="76" rx="18" ry="3.5" fill={'url(#' + u + 'ao)'} />
      {/* front legs */}
      <rect className="mascot-leg leg-0" x="41" y="71" width="6.5" height="20" rx="3.2" fill={'url(#' + u + 'legF)'} />
      <rect className="mascot-leg leg-1" x="50" y="71" width="6.5" height="20" rx="3.2" fill={'url(#' + u + 'legF)'} />
      <path d="M43 88 v2.5 M45.5 88 v2.5 M52 88 v2.5 M54.5 88 v2.5" stroke="#8A765E" strokeWidth="0.5" opacity="0.6" />
      {/* head */}
      <g transform={'rotate(' + droop + ' 54 44)'}>
        {/* ears */}
        <path d="M39 30 L35 10 L52 22 Z" fill={'url(#' + u + 'head)'} stroke="#A48E74" strokeWidth="0.5" />
        <path d="M41 27 L38.5 15.5 L49 23 Z" fill="#F4B6BE" />
        <path d="M69 30 L74 10 L57 22 Z" fill={'url(#' + u + 'head)'} stroke="#A48E74" strokeWidth="0.5" />
        <path d="M67.5 27 L70.5 15.5 L60 23 Z" fill="#F4B6BE" />
        <ellipse cx="40" cy="30" rx="4" ry="2.5" fill={'url(#' + u + 'ao)'} />
        <circle cx="55" cy="37" r="18" fill={'url(#' + u + 'head)'} />
        {/* tabby stripes */}
        <path d="M52 21 Q53 26 52 29 M56 20.5 Q56 26 56 29.5 M60 21.5 Q59 26 59.5 29" stroke="#A48E74" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.7" />
        <path d="M38 36 Q42 37 44 36 M72 36 Q68 37 66 36" stroke="#A48E74" strokeWidth="1.2" fill="none" opacity="0.55" />
        <Eye x={48.5} y={37} mood={mood} id={u + 'iris'} r={4} />
        <Eye x={61.5} y={37} mood={mood} id={u + 'iris'} r={4} />
        {/* nose */}
        <path d="M53 43.5 L57 43.5 L55 46 Z" fill="#F09AA6" stroke="#C9697A" strokeWidth="0.4" />
        <circle cx="54.3" cy="44.1" r="0.45" fill="#fff" opacity="0.8" />
        <Mouth mood={mood} x={55} y={47} w={3.2} color="#5A4434" />
        <Cheeks mood={mood} lx={43} rx={67} y={43} rx2={3.8} />
        {/* whiskers */}
        <path d="M40 44 L28 42 M40 47 L28 49 M41 45.5 L30 45.5 M70 44 L82 42 M70 47 L82 49 M69 45.5 L80 45.5" stroke="#8A765E" strokeWidth="0.6" opacity="0.75" />
        {/* beret */}
        <ellipse cx="55" cy="52" rx="15" ry="2" fill={'url(#' + u + 'ao)'} opacity="0" />
        <path d="M38 22 Q40 12 54 11 Q70 10 73 18 Q70 23 56 24 Q42 25 38 22 Z" fill={'url(#' + u + 'beret)'} transform="rotate(-9 55 18)" />
        <path d="M40 21.5 Q55 25 71.5 19" stroke="#6E1220" strokeWidth="1.2" fill="none" opacity="0.7" transform="rotate(-9 55 18)" />
        <path d="M44 16 Q52 12.5 62 13.5" stroke="#FFB3B0" strokeWidth="1.4" fill="none" opacity="0.55" strokeLinecap="round" transform="rotate(-9 55 18)" />
        <path d="M54 11.5 Q55 7 57.5 8.5" stroke="#8E1726" strokeWidth="2" fill="none" strokeLinecap="round" />
        {mood === 'sad' && <FeverPatch x={47} y={27} id={u + 'fp'} rot={-10} />}
      </g>
      {/* neckerchief */}
      <path d="M40 51 Q49 56 60 51 L58 60 L49 57 L42 61 Z" fill={'url(#' + u + 'scarf)'} />
      <path d="M41.5 53.5 Q49 57.5 58.5 53.5 M43 57 Q49 59 56 57" stroke="#fff" strokeWidth="1" fill="none" opacity="0.85" />
      <ellipse cx="50" cy="52" rx="10" ry="2" fill={'url(#' + u + 'ao)'} opacity="0.7" />
    </svg>
  );
};

/* ======================= Bao — giant panda ======================= */
const Panda: React.FC<ArtProps> = ({ mood }) => {
  const u = React.useId().replace(/:/g, '');
  const droop = mood === 'sad' ? 7 : mood === 'lonely' ? 3.5 : 0;
  return (
    <svg viewBox="0 0 100 96" width="86" height="83" aria-hidden="true">
      <defs>
        <Radial id={u + 'white'} stops={[[0, '#FFFFFF'], [0.5, '#F6F1E6'], [0.82, '#E2DACA'], [1, '#C4BAA8']]} cx="35%" cy="25%" />
        <Radial id={u + 'black'} stops={[[0, '#5A5A60'], [0.45, '#3A3A40'], [0.85, '#24242A'], [1, '#16161A']]} cx="35%" cy="25%" />
        <Radial id={u + 'patch'} stops={[[0, '#4A4A52'], [0.6, '#2C2C32'], [1, '#18181C']]} cx="40%" cy="30%" />
        <Linear id={u + 'bamboo'} stops={[[0, '#9BD67A'], [0.5, '#5FAE4A'], [1, '#2F7530']]} x2="1" />
        <Radial id={u + 'iris'} stops={[[0.2, '#6A4A30'], [0.7, '#34220F'], [1, '#140C06']]} cx="50%" cy="40%" r="60%" />
        <AO id={u + 'ao'} />
              <Radial id={u + 'nose'} stops={[[0, '#4A4E55'], [0.5, '#1D2025'], [1, '#0A0B0E']]} cx="35%" cy="25%" />
      </defs>
      <TearDef />
      <GroundShadow cx={50} rx={28} id={u + 'gs'} />
      {/* back legs */}
      <ellipse cx="33" cy="84" rx="7" ry="7" fill={'url(#' + u + 'black)'} opacity="0.85" />
      <ellipse cx="67" cy="84" rx="7" ry="7" fill={'url(#' + u + 'black)'} opacity="0.85" />
      {/* body */}
      <ellipse cx="50" cy="62" rx="25" ry="21" fill={'url(#' + u + 'white)'} />
      {/* shoulders / arms */}
      <path d="M26 52 Q20 66 28 80 Q36 84 40 76 Q36 64 38 54 Z" fill={'url(#' + u + 'black)'} />
      <path d="M74 52 Q80 66 72 80 Q64 84 60 76 Q64 64 62 54 Z" fill={'url(#' + u + 'black)'} />
      <ellipse cx="50" cy="66" rx="13" ry="12" fill="#FFFDF8" opacity="0.7" />
      <ellipse cx="50" cy="82" rx="22" ry="3.5" fill={'url(#' + u + 'ao)'} />
      {/* front feet */}
      <ellipse className="mascot-leg leg-0" cx="40" cy="85" rx="7.5" ry="6" fill={'url(#' + u + 'black)'} />
      <ellipse className="mascot-leg leg-1" cx="60" cy="85" rx="7.5" ry="6" fill={'url(#' + u + 'black)'} />
      <ellipse cx="38" cy="83" rx="2.5" ry="1.4" fill="#6A6A72" opacity="0.5" />
      {/* head */}
      <g transform={'translate(0 ' + droop + ')'}>
        <circle cx="33" cy="17" r="8" fill={'url(#' + u + 'black)'} />
        <circle cx="67" cy="17" r="8" fill={'url(#' + u + 'black)'} />
        <circle cx="33" cy="17" r="4" fill="#4A4A52" opacity="0.6" />
        <circle cx="67" cy="17" r="4" fill="#4A4A52" opacity="0.6" />
        <ellipse cx="50" cy="34" rx="23" ry="20" fill={'url(#' + u + 'white)'} />
        <ellipse cx="41" cy="35" rx="6.5" ry="8.5" fill={'url(#' + u + 'patch)'} transform="rotate(-20 41 35)" />
        <ellipse cx="59" cy="35" rx="6.5" ry="8.5" fill={'url(#' + u + 'patch)'} transform="rotate(20 59 35)" />
        <Eye x={41.5} y={35} mood={mood} id={u + 'iris'} r={3.3} white />
        <Eye x={58.5} y={35} mood={mood} id={u + 'iris'} r={3.3} white />
        <ellipse cx="50" cy="44" rx="3.4" ry="2.4" fill="#1E1E22" />
        <ellipse cx="49" cy="43.3" rx="1.1" ry="0.6" fill="#8A8A92" opacity="0.8" />
        <Mouth mood={mood} x={50} y={48} w={4} color="#2A2A2E" />
        <Cheeks mood={mood} lx={35} rx={65} y={44} rx2={4.2} />
        {/* bamboo sprig */}
        <g transform="rotate(-18 72 58)">
          <rect x="70" y="42" width="4" height="30" rx="2" fill={'url(#' + u + 'bamboo)'} />
          <path d="M70 50 H74 M70 60 H74 M70 68 H74" stroke="#245C26" strokeWidth="1" />
          <path d="M70.8 44 V70" stroke="#D6F2C0" strokeWidth="0.7" opacity="0.6" />
          <path d="M74 48 Q84 40 90 44 Q83 50 74 51 Z" fill={'url(#' + u + 'bamboo)'} />
          <path d="M74 56 Q66 50 60 54 Q66 59 74 59 Z" fill={'url(#' + u + 'bamboo)'} />
          <path d="M76 47 Q83 44 88 44.5" stroke="#E2F7CF" strokeWidth="0.6" fill="none" opacity="0.8" />
        </g>
        {mood === 'sad' && <FeverPatch x={50} y={20} id={u + 'fp'} rot={-6} />}
      </g>
    </svg>
  );
};

const ART: Record<string, React.FC<ArtProps>> = { es: Llama, pt: Capybara, de: Dachshund, fr: BeretCat, zh: Panda };



const SIZE = 92;

export const LanguageMascot: React.FC<{
  pack: LanguagePack;
  studiedToday: boolean;
  allDoneToday: boolean;
  streak: number;
}> = ({ pack, studiedToday, allDoneToday, streak }) => {
  const lang = pack.meta.id;
  const info = MASCOTS[lang] || MASCOTS.es;
  const Art = ART[lang] || Llama;
  const [{ mood, absentDays }, setMood] = useState(() => computeMascotMood(lang, studiedToday, allDoneToday, streak));
  const laneRef = useRef<HTMLDivElement | null>(null);
  const [x, setX] = useState(24);
  const [facing, setFacing] = useState<1 | -1>(1);
  const [walking, setWalking] = useState(false);
  const [dur, setDur] = useState(0);
  const [bubble, setBubble] = useState<string | null>(null);
  const [bounce, setBounce] = useState(false);
  const bubbleTimer = useRef<number | null>(null);

  // Recompute mood when language or today's activity changes (recovers as soon as the user studies).
  useEffect(() => {
    setMood(computeMascotMood(lang, studiedToday, allDoneToday, streak));
  }, [lang, studiedToday, allDoneToday, streak]);

  const reduced = typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Wandering AI
  useEffect(() => {
    if (reduced) return;
    let timer = 0;
    let cancelled = false;
    const speed = mood === 'sad' ? 22 : mood === 'lonely' ? 38 : mood === 'thriving' ? 80 : 62; // px/s
    const step = () => {
      if (cancelled) return;
      const lane = laneRef.current;
      const maxX = Math.max(0, (lane ? lane.clientWidth : 320) - SIZE - 4);
      setX((cur) => {
        const target = Math.random() * maxX;
        const dist = Math.abs(target - cur);
        if (dist < 12) {
          timer = window.setTimeout(step, 1500 + Math.random() * 2500);
          return cur;
        }
        setFacing(target < cur ? -1 : 1);
        const t = dist / speed;
        setDur(t);
        setWalking(true);
        timer = window.setTimeout(() => {
          setWalking(false);
          const pause = (mood === 'sad' ? 3000 : 1500) + Math.random() * 2500;
          timer = window.setTimeout(step, pause);
        }, t * 1000 + 60);
        return target;
      });
    };
    timer = window.setTimeout(step, 1200);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [mood, reduced, lang]);

  const say = (lines: string[]) => lines[Math.floor(Math.random() * lines.length)];
  const onTap = () => {
    playCorrect();
    setBounce(true);
    window.setTimeout(() => setBounce(false), 650);
    const text = mood === 'sad' ? say(info.sad) : mood === 'lonely' ? say(info.lonely) : mood === 'thriving' ? say(info.thriving) : say(info.greet);
    setBubble(text);
    if (bubbleTimer.current) window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setBubble(null), 3200);
  };

  const moodLabel = mood === 'thriving' ? 'thriving' : mood === 'happy' ? 'happy' : mood === 'lonely' ? 'missing you' : 'feeling unwell';

  return (
    <div className={'mascot-lane mood-' + mood} ref={laneRef} data-testid="mascot-lane" data-mood={mood} data-mascot={info.name} data-absent={absentDays}>
      <MascotHabitat lang={lang} mood={mood} />
      <div
        className="mascot-mover"
        style={{ transform: 'translateX(' + x + 'px)', transition: walking ? 'transform ' + dur.toFixed(2) + 's linear' : 'none' }}
        data-testid="mascot-mover"
      >
        {bubble && (
          <div className="mascot-bubble" role="status" data-testid="mascot-bubble" style={x > 170 ? { right: '78%' } : { left: '78%' }}>
            {bubble}
          </div>
        )}
        {!bubble && mood === 'lonely' && <div className="mascot-bubble small" aria-hidden="true">...</div>}
        {mood === 'sad' && (
          <svg className="mascot-cloud" viewBox="0 0 40 28" width="40" height="28" aria-hidden="true">
            <defs>
              <radialGradient id="mascot-cloud-g" cx="35%" cy="25%" r="80%">
                <stop offset="0" stopColor="#D5DCE3" />
                <stop offset="0.55" stopColor="#9AA5B1" />
                <stop offset="1" stopColor="#626D79" />
              </radialGradient>
              <linearGradient id="mascot-drop-g" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#BFE3FA" />
                <stop offset="1" stopColor="#4F8FC4" />
              </linearGradient>
            </defs>
            <path d="M10 20 A7 7 0 0 1 11 7 A9 9 0 0 1 28 6 A6.5 6.5 0 0 1 31 20 Z" fill="url(#mascot-cloud-g)" />
            <ellipse cx="17" cy="9" rx="5" ry="2.2" fill="#fff" opacity="0.45" />
            <path d="M13 22 q-1.2 2.4 0 3.4 q1.2 -1 0 -3.4 Z M20 22 q-1.2 2.4 0 3.4 q1.2 -1 0 -3.4 Z M27 22 q-1.2 2.4 0 3.4 q1.2 -1 0 -3.4 Z" fill="url(#mascot-drop-g)" />
          </svg>
        )}
        {mood === 'thriving' && (
          <div className="mascot-sparkles" aria-hidden="true">
            <span>✦</span><span>♥</span><span>✦</span>
          </div>
        )}
        <button
          type="button"
          className={'mascot-btn' + (walking ? ' walking' : ' idle') + (bounce ? ' bounce' : '')}
          onClick={onTap}
          aria-label={info.name + ' the ' + info.animal + ', ' + moodLabel + '. Tap to say hello.'}
          data-testid="language-mascot"
        >
          <span className="mascot-flip" style={{ transform: 'scaleX(' + facing + ')' }}>
            <span className={'mascot-body' + (mood === 'sad' ? ' slumped' : '')}>
              <Art mood={mood} />
            </span>
          </span>
        </button>
        <span className="mascot-name" aria-hidden="true">{info.name}</span>
      </div>
    </div>
  );
};

/** Small static mascot portrait + cheerful line, used on completion screens. */
export const MascotCheer: React.FC<{ language: string; message: string }> = ({ language, message }) => {
  const info = MASCOTS[language] || MASCOTS.es;
  const Art = ART[language] || Llama;
  return (
    <div className="mascot-cheer" data-testid="mascot-cheer">
      <span className="mascot-cheer-art" aria-hidden="true">
        <Art mood="thriving" />
      </span>
      <span className="mascot-cheer-text">
        <strong>{info.name}:</strong> {message}
      </span>
    </div>
  );
};

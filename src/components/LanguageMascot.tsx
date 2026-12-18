import React, { useEffect, useRef, useState } from 'react';
import { LanguagePack } from '../types';
import { todayKey } from '../engine/text';
import { playCorrect } from '../engine/sfx';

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
  zh: { name: 'Bao', animal: 'Panda', greet: ['你好！准备好学习了吗？', '我们一起练习吧！'], thriving: ['今日目标完成！太棒了！'], lonely: ['你去哪儿了？', '我想你了……'], sad: ['我想你了……来学习一会儿吧！'] }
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

/* ---------------- SVG art ---------------- */
const Eyes: React.FC<{ mood: MascotMood; lx: number; rx: number; y: number; color?: string }> = ({ mood, lx, rx, y, color = '#2A2118' }) => {
  if (mood === 'thriving') {
    return (
      <g stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round">
        <path d={'M' + (lx - 4) + ' ' + (y + 1) + ' Q' + lx + ' ' + (y - 4) + ' ' + (lx + 4) + ' ' + (y + 1)} />
        <path d={'M' + (rx - 4) + ' ' + (y + 1) + ' Q' + rx + ' ' + (y - 4) + ' ' + (rx + 4) + ' ' + (y + 1)} />
      </g>
    );
  }
  const droop = mood === 'sad' ? 1.5 : mood === 'lonely' ? 0.8 : 0;
  return (
    <g className="mascot-eyes">
      {[lx, rx].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={y + droop} rx="3.1" ry={mood === 'sad' ? 3.2 : 3.8} fill={color} />
          <circle cx={x + 1.1} cy={y - 1.3 + droop} r="1.1" fill="#fff" />
          {(mood === 'sad' || mood === 'lonely') && (
            <path d={'M' + (x - 4.5) + ' ' + (y - 5 + droop) + ' Q' + x + ' ' + (y - 7.5) + ' ' + (x + 4.5) + ' ' + (y - 4 + droop)} stroke={color} strokeWidth="1.3" fill="none" strokeLinecap="round" opacity="0.7" />
          )}
        </g>
      ))}
      {mood === 'sad' && <path d={'M' + (lx - 1) + ' ' + (y + 4) + ' q-1.5 4 0 5.5 q1.5 -1.5 0 -5.5 Z'} fill="#6FB7E8" />}
    </g>
  );
};

const Mouth: React.FC<{ mood: MascotMood; x: number; y: number; color?: string }> = ({ mood, x, y, color = '#2A2118' }) => {
  const d =
    mood === 'thriving' ? 'M' + (x - 5) + ' ' + y + ' Q' + x + ' ' + (y + 6) + ' ' + (x + 5) + ' ' + y :
    mood === 'happy' ? 'M' + (x - 4) + ' ' + y + ' Q' + x + ' ' + (y + 4) + ' ' + (x + 4) + ' ' + y :
    mood === 'lonely' ? 'M' + (x - 3.5) + ' ' + (y + 1.5) + ' Q' + x + ' ' + y + ' ' + (x + 3.5) + ' ' + (y + 1.5) :
    'M' + (x - 4) + ' ' + (y + 3) + ' Q' + x + ' ' + (y - 1) + ' ' + (x + 4) + ' ' + (y + 3);
  return <path d={d} stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" />;
};

const Cheeks: React.FC<{ mood: MascotMood; lx: number; rx: number; y: number }> = ({ mood, lx, rx, y }) => (
  <g opacity={mood === 'thriving' ? 0.85 : mood === 'happy' ? 0.5 : 0.2}>
    <ellipse cx={lx} cy={y} rx="4" ry="2.4" fill="#F28B82" />
    <ellipse cx={rx} cy={y} rx="4" ry="2.4" fill="#F28B82" />
  </g>
);

const Legs: React.FC<{ xs: number[]; y: number; h: number; color: string; w?: number }> = ({ xs, y, h, color, w = 5 }) => (
  <g>
    {xs.map((x, i) => (
      <rect key={x} className={'mascot-leg leg-' + (i % 2)} x={x} y={y} width={w} height={h} rx={w / 2} fill={color} />
    ))}
  </g>
);

const Llama: React.FC<{ mood: MascotMood }> = ({ mood }) => {
  const droop = mood === 'sad' ? 14 : mood === 'lonely' ? 7 : 0;
  return (
    <svg viewBox="0 0 90 90" width="78" height="78" aria-hidden="true">
      <Legs xs={[30, 39, 50, 58]} y={62} h={20} color="#C4A67E" />
      <ellipse cx="45" cy="54" rx="22" ry="15" fill="#E6CFA9" stroke="#B08F66" strokeWidth="1" />
      <ellipse cx="45" cy="58" rx="16" ry="9" fill="#FBF4E6" />
      <circle cx="27" cy="46" r="7" fill="#D9BE97" stroke="#B08F66" strokeWidth="1" />
      <g transform={'rotate(' + droop + ' 58 44)'}>
        <rect x="52" y="18" width="15" height="32" rx="7" fill="#E6CFA9" stroke="#B08F66" strokeWidth="1" />
        <ellipse cx="60" cy="20" rx="10" ry="8.5" fill="#EEDCBC" stroke="#B08F66" strokeWidth="1" />
        <path d="M52 14 Q54 4 58 12 Z M64 12 Q68 4 69 14 Z" fill="#E6D2B4" />
        <ellipse cx="70" cy="23" rx="6" ry="4.5" fill="#FBF4E6" />
        <circle cx="75" cy="22.5" r="1.2" fill="#6B5642" />
        <Eyes mood={mood} lx={57} rx={65} y={19} />
        <Mouth mood={mood} x={71} y={25.5} />
        <Cheeks mood={mood} lx={54} rx={68} y={24} />
        <circle cx="60" cy="12" r="5" fill="#FBF4E6" />
      </g>
      {/* woven scarf */}
      <path d="M50 38 Q59 43 68 38 L68 43 Q59 48 50 43 Z" fill="#D6453D" />
      <path d="M52 40.5 Q59 44.5 66 40.5" stroke="#F2C14E" strokeWidth="1.4" fill="none" />
      <path d="M62 44 L66 56 L60 55 Z" fill="#2B7A78" />
      <path d="M62.5 49 L65 49.5" stroke="#F2C14E" strokeWidth="1.2" />
    </svg>
  );
};

const Capybara: React.FC<{ mood: MascotMood }> = ({ mood }) => (
  <svg viewBox="0 0 90 90" width="80" height="80" aria-hidden="true">
    <Legs xs={[24, 36, 52, 64]} y={64} h={16} color="#7A5536" w={6} />
    <ellipse cx="44" cy="54" rx="28" ry="17" fill="#9C7048" />
    <ellipse cx="42" cy="60" rx="20" ry="9" fill="#B98A5C" />
    <g>
      <rect x="46" y="26" width="34" height="28" rx="12" fill="#A87A4E" />
      <rect x="66" y="36" width="16" height="16" rx="7" fill="#8C623E" />
      <circle cx="78" cy="42" r="1.3" fill="#3A2818" />
      <circle cx="78" cy="46" r="1.3" fill="#3A2818" />
      <circle cx="52" cy="27" r="3.5" fill="#8C623E" />
      <Eyes mood={mood} lx={58} rx={68} y={37} />
      <Mouth mood={mood} x={74} y={49} />
      <Cheeks mood={mood} lx={55} rx={71} y={44} />
    </g>
    {/* orange on head */}
    <circle cx="60" cy="21" r="6.5" fill="#F28C28" />
    <circle cx="58" cy="19" r="1.8" fill="#FFC27A" opacity="0.8" />
    <path d="M60 15 Q63 11 67 13 Q64 16 60 15 Z" fill="#4E9A51" />
  </svg>
);

const Dachshund: React.FC<{ mood: MascotMood }> = ({ mood }) => {
  const droop = mood === 'sad' ? 6 : mood === 'lonely' ? 3 : 0;
  return (
    <svg viewBox="0 0 100 90" width="86" height="78" aria-hidden="true">
      <Legs xs={[24, 34, 62, 72]} y={62} h={18} color="#8A4B22" w={5} />
      <path d="M16 52 Q6 46 8 38" stroke="#A35A2A" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="16" y="44" width="62" height="22" rx="11" fill="#B5652F" />
      <ellipse cx="46" cy="60" rx="24" ry="5" fill="#C97A42" />
      <g transform={'translate(0 ' + droop + ')'}>
        <circle cx="78" cy="42" r="13" fill="#B5652F" />
        <ellipse cx="90" cy="47" rx="8" ry="5.5" fill="#C97A42" />
        <ellipse cx="96" cy="45.5" rx="2.6" ry="2.2" fill="#2A2118" />
        <path className="mascot-ear" d="M70 34 Q60 40 64 58 Q74 58 76 44 Z" fill="#7A431E" />
        <Eyes mood={mood} lx={78} rx={86} y={39} />
        <Mouth mood={mood} x={90} y={50} />
        <Cheeks mood={mood} lx={75} rx={88} y={46} />
      </g>
      {/* collar */}
      <path d="M66 40 Q70 52 66 60" stroke="#C0392B" strokeWidth="3.5" fill="none" />
      <circle cx="68" cy="56" r="2.2" fill="#F2C14E" />
    </svg>
  );
};

const BeretCat: React.FC<{ mood: MascotMood }> = ({ mood }) => {
  const droop = mood === 'sad' ? 10 : mood === 'lonely' ? 5 : 0;
  return (
    <svg viewBox="0 0 90 90" width="78" height="78" aria-hidden="true">
      <path className="mascot-tail" d="M24 64 Q8 62 10 46 Q11 38 18 40" stroke="#8C8F99" strokeWidth="5" fill="none" strokeLinecap="round" />
      <Legs xs={[32, 41, 50, 58]} y={64} h={16} color="#7E828C" w={5} />
      <ellipse cx="45" cy="56" rx="20" ry="15" fill="#9A9EA8" />
      <ellipse cx="46" cy="60" rx="12" ry="9" fill="#D8DAE0" />
      <g transform={'rotate(' + droop + ' 50 40)'}>
        <circle cx="52" cy="36" r="16" fill="#9A9EA8" />
        <path d="M38 28 L36 14 L48 23 Z M66 28 L68 14 L56 23 Z" fill="#9A9EA8" />
        <path d="M40 25 L39 18 L45 23 Z M64 25 L65 18 L59 23 Z" fill="#F2B8C0" />
        <Eyes mood={mood} lx={46} rx={58} y={36} color="#2E5E3A" />
        <path d="M51 41 L53 41 L52 42.5 Z" fill="#E58A96" />
        <Mouth mood={mood} x={52} y={44} />
        <Cheeks mood={mood} lx={42} rx={62} y={41} />
        <path d="M36 42 L28 40 M36 45 L28 46 M68 42 L76 40 M68 45 L76 46" stroke="#5A5E68" strokeWidth="0.9" />
        {/* beret */}
        <ellipse cx="52" cy="21" rx="15" ry="5.5" fill="#B3263A" transform="rotate(-10 52 21)" />
        <path d="M50 16 Q52 12 54 16" stroke="#B3263A" strokeWidth="2.5" fill="none" />
      </g>
      {/* neckerchief */}
      <path d="M40 48 Q46 52 54 48 L52 55 L46 53 L42 56 Z" fill="#2B4C9B" />
    </svg>
  );
};

const Panda: React.FC<{ mood: MascotMood }> = ({ mood }) => {
  const droop = mood === 'sad' ? 8 : mood === 'lonely' ? 4 : 0;
  return (
    <svg viewBox="0 0 90 90" width="78" height="78" aria-hidden="true">
      <Legs xs={[28, 40, 52, 62]} y={66} h={14} color="#2B2B2B" w={7} />
      <ellipse cx="45" cy="56" rx="23" ry="18" fill="#FAFAF7" stroke="#D9D9D4" strokeWidth="1" />
      <ellipse cx="27" cy="56" rx="6" ry="10" fill="#2B2B2B" transform="rotate(15 27 56)" />
      <g transform={'translate(0 ' + droop + ')'}>
        <circle cx="50" cy="34" r="19" fill="#FAFAF7" stroke="#D9D9D4" strokeWidth="1" />
        <circle cx="35" cy="19" r="6.5" fill="#2B2B2B" />
        <circle cx="65" cy="19" r="6.5" fill="#2B2B2B" />
        <ellipse cx="43" cy="35" rx="5.5" ry="7" fill="#2B2B2B" transform="rotate(-18 43 35)" />
        <ellipse cx="57" cy="35" rx="5.5" ry="7" fill="#2B2B2B" transform="rotate(18 57 35)" />
        <Eyes mood={mood} lx={43} rx={57} y={35} color="#fff" />
        <ellipse cx="50" cy="43" rx="3" ry="2.2" fill="#2B2B2B" />
        <Mouth mood={mood} x={50} y={47} />
        <Cheeks mood={mood} lx={37} rx={63} y={43} />
      </g>
      {/* bamboo */}
      <g transform="rotate(-20 66 58)">
        <rect x="64" y="44" width="3.5" height="26" rx="1.5" fill="#6AA84F" />
        <path d="M64 50 H67.5 M64 58 H67.5 M64 66 H67.5" stroke="#3E7A33" strokeWidth="1" />
        <path d="M67 48 Q76 42 80 46 Q74 50 67 50 Z" fill="#7CB860" />
      </g>
    </svg>
  );
};

const ART: Record<string, React.FC<{ mood: MascotMood }>> = { es: Llama, pt: Capybara, de: Dachshund, fr: BeretCat, zh: Panda };

const SIZE = 84;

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
      <div className="mascot-ground" aria-hidden="true" />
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
          <svg className="mascot-cloud" viewBox="0 0 40 26" width="38" height="24" aria-hidden="true">
            <path d="M10 20 A7 7 0 0 1 11 7 A9 9 0 0 1 28 6 A6.5 6.5 0 0 1 31 20 Z" fill="#9AA3AD" />
            <path d="M13 22 L11 26 M20 22 L18 26 M27 22 L25 26" stroke="#7FA6C9" strokeWidth="1.6" strokeLinecap="round" />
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
              {mood === 'sad' && <span className="mascot-patch" aria-hidden="true" />}
            </span>
          </span>
        </button>
        <span className="mascot-name" aria-hidden="true">{info.name}</span>
      </div>
    </div>
  );
};

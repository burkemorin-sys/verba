import { CEFRLevel, LanguagePack, LanguageProgress } from '../types';
import { isMastered } from './fsrs';

export type Landmark =
  | 'angel' | 'alcala' | 'machu' | 'obelisco' | 'sagrada' | 'plazaespana' | 'walls' | 'pyramid'
  | 'cristo' | 'belem' | 'bridge' | 'pelourinho' | 'skyline' | 'coast' | 'sintra' | 'amazon'
  | 'brandenburg' | 'frauenkirche' | 'stephansdom' | 'alps' | 'castle' | 'harbour' | 'dom' | 'dresden'
  | 'eiffel' | 'oldport' | 'lyon' | 'lavender' | 'promenade' | 'chateau'
  | 'greatwall' | 'pearl' | 'pagoda' | 'karst' | 'taipei101' | 'panda';

export type StampShape = 'circle' | 'octagon' | 'rounded' | 'shield' | 'scallop';

export interface StampDef {
  id: string;
  city: string;
  landmarkName: string;
  landmark: Landmark;
  ink: string;
  shape: StampShape;
  angle: number; // organic rotation in degrees
  note: string; // cultural note
  /** Requirement */
  kind: 'level' | 'lessons' | 'words' | 'stories' | 'streak';
  level?: CEFRLevel;
  target?: number;
}

export interface StampStatus extends StampDef {
  unlocked: boolean;
  current: number;
  goal: number;
  requirement: string;
  progressLabel: string;
}

const ES: StampDef[] = [
  { id: 'es-cdmx', city: 'Mexico City', landmarkName: 'Ángel de la Independencia', landmark: 'angel', ink: '#B5342B', shape: 'circle', angle: -6, note: 'The golden Ángel watches over Paseo de la Reforma, steps from the vast Zócalo.', kind: 'level', level: 'A1' },
  { id: 'es-madrid', city: 'Madrid', landmarkName: 'Puerta de Alcalá', landmark: 'alcala', ink: '#8E2A3C', shape: 'octagon', angle: 4, note: 'The neoclassical gate of 1778 greets travelers at the edge of Retiro Park.', kind: 'level', level: 'A2' },
  { id: 'es-machu', city: 'Machu Picchu', landmarkName: 'Andes Peaks', landmark: 'machu', ink: '#2F6B4F', shape: 'shield', angle: -3, note: 'The 15th-century Inca citadel sits high in the Peruvian Andes above the Urubamba valley.', kind: 'level', level: 'B1' },
  { id: 'es-baires', city: 'Buenos Aires', landmarkName: 'El Obelisco', landmark: 'obelisco', ink: '#2B5EA7', shape: 'rounded', angle: 7, note: 'The Obelisco anchors Avenida 9 de Julio, one of the widest avenues in the world.', kind: 'level', level: 'B2' },
  { id: 'es-bcn', city: 'Barcelona', landmarkName: 'Sagrada Família', landmark: 'sagrada', ink: '#B8860B', shape: 'scallop', angle: -5, note: 'Gaudí\'s basilica has been under construction since 1882, its towers glowing at dusk.', kind: 'level', level: 'C1' },
  { id: 'es-sevilla', city: 'Seville', landmarkName: 'Plaza de España', landmark: 'plazaespana', ink: '#C0562A', shape: 'circle', angle: 5, note: 'The semicircular plaza, built for the 1929 Ibero-American Exposition, is lined with tiled alcoves.', kind: 'level', level: 'C2' },
  { id: 'es-cartagena', city: 'Cartagena', landmarkName: 'Walled City', landmark: 'walls', ink: '#1F7A8C', shape: 'octagon', angle: -8, note: 'Cartagena de Indias guards its Caribbean harbor behind centuries-old stone ramparts.', kind: 'words', target: 100 },
  { id: 'es-oaxaca', city: 'Oaxaca', landmarkName: 'Monte Albán', landmark: 'pyramid', ink: '#6B3FA0', shape: 'rounded', angle: 3, note: 'Monte Albán, the ancient Zapotec capital, crowns a flattened hilltop above the Oaxaca valley.', kind: 'streak', target: 7 }
];

const PT: StampDef[] = [
  { id: 'pt-rio', city: 'Rio de Janeiro', landmarkName: 'Cristo Redentor', landmark: 'cristo', ink: '#1F7A4D', shape: 'circle', angle: -5, note: 'Christ the Redeemer stands atop Corcovado with arms open over Guanabara Bay.', kind: 'level', level: 'A1' },
  { id: 'pt-lisboa', city: 'Lisbon', landmarkName: 'Torre de Belém', landmark: 'belem', ink: '#1F4E8C', shape: 'octagon', angle: 6, note: 'The Belém Tower guarded the Tagus and welcomed ships of the Age of Discovery.', kind: 'level', level: 'A2' },
  { id: 'pt-sp', city: 'São Paulo', landmarkName: 'Avenida Paulista', landmark: 'skyline', ink: '#4A4E69', shape: 'rounded', angle: -7, note: 'Avenida Paulista is the financial and cultural spine of South America\'s largest city.', kind: 'level', level: 'B1' },
  { id: 'pt-porto', city: 'Porto', landmarkName: 'Ponte Dom Luís I', landmark: 'bridge', ink: '#8E2A3C', shape: 'shield', angle: -3, note: 'The double-deck iron bridge links Porto to the port-wine lodges of Vila Nova de Gaia.', kind: 'level', level: 'B2' },
  { id: 'pt-salvador', city: 'Salvador', landmarkName: 'Pelourinho', landmark: 'pelourinho', ink: '#C98A12', shape: 'scallop', angle: 4, note: 'Pelourinho\'s pastel colonial houses and drumbeats make it the heart of Afro-Brazilian culture.', kind: 'level', level: 'C1' },
  { id: 'pt-sintra', city: 'Sintra', landmarkName: 'Palácio da Pena', landmark: 'sintra', ink: '#B5342B', shape: 'circle', angle: 5, note: 'Crowning the misty Sintra hills, Pena Palace blends Romanticist domes, arches, and vivid tiles.', kind: 'level', level: 'C2' },
  { id: 'pt-floripa', city: 'Florianópolis', landmarkName: 'Ilha da Magia', landmark: 'coast', ink: '#1F7A8C', shape: 'octagon', angle: -6, note: 'Known as the Magic Island, Florianópolis pairs Atlantic surf beaches with tranquil lagoons.', kind: 'words', target: 100 },
  { id: 'pt-manaus', city: 'Manaus', landmarkName: 'Encontro das Águas', landmark: 'amazon', ink: '#2F6B4F', shape: 'rounded', angle: 3, note: 'At Manaus, the dark Rio Negro and sandy Solimões flow side by side for kilometers before merging.', kind: 'streak', target: 7 }
];
const DE: StampDef[] = [
  { id: 'de-berlin', city: 'Berlin', landmarkName: 'Brandenburger Tor', landmark: 'brandenburg', ink: '#2C3E66', shape: 'octagon', angle: -5, note: 'The Brandenburg Gate, crowned by the Quadriga, is Germany\'s enduring symbol of unity.', kind: 'level', level: 'A1' },
  { id: 'de-munich', city: 'Munich', landmarkName: 'Frauenkirche', landmark: 'frauenkirche', ink: '#1F6F8B', shape: 'circle', angle: 5, note: 'The twin onion-domed towers of the Frauenkirche define Munich\'s Bavarian skyline.', kind: 'level', level: 'A2' },
  { id: 'de-hamburg', city: 'Hamburg', landmarkName: 'Speicherstadt Harbour', landmark: 'harbour', ink: '#B5651D', shape: 'shield', angle: -4, note: 'Hamburg\'s Speicherstadt is the world\'s largest historic warehouse district, laced with canals.', kind: 'level', level: 'B1' },
  { id: 'de-vienna', city: 'Vienna', landmarkName: 'Stephansdom', landmark: 'stephansdom', ink: '#8E2A3C', shape: 'rounded', angle: 6, note: 'St. Stephen\'s Cathedral\'s patterned tiled roof rises over Vienna\'s historic old town.', kind: 'level', level: 'B2' },
  { id: 'de-zurich', city: 'Zurich', landmarkName: 'Swiss Alps', landmark: 'alps', ink: '#2F6B4F', shape: 'scallop', angle: -6, note: 'Zurich sits where the Limmat meets the lake, with snow-dusted Alpine peaks on the horizon.', kind: 'level', level: 'C1' },
  { id: 'de-dresden', city: 'Dresden', landmarkName: 'Frauenkirche Dresden', landmark: 'dresden', ink: '#C0562A', shape: 'circle', angle: 4, note: 'Dresden\'s baroque sandstone dome rises gracefully above the Elbe as a monument of renewal.', kind: 'level', level: 'C2' },
  { id: 'de-cologne', city: 'Cologne', landmarkName: 'Kölner Dom', landmark: 'dom', ink: '#6B3FA0', shape: 'octagon', angle: -7, note: 'Cologne Cathedral\'s twin Gothic spires have watched over the Rhine for centuries.', kind: 'words', target: 100 },
  { id: 'de-heidelberg', city: 'Heidelberg', landmarkName: 'Heidelberg Castle', landmark: 'castle', ink: '#1F7A8C', shape: 'rounded', angle: 3, note: 'Red sandstone castle ruins overlook the Neckar and Germany\'s oldest university town.', kind: 'streak', target: 7 }
];

const FR: StampDef[] = [
  { id: 'fr-paris', city: 'Paris', landmarkName: 'Tour Eiffel', landmark: 'eiffel', ink: '#1F3F8C', shape: 'circle', angle: -5, note: 'Built for the 1889 Exposition Universelle, the Eiffel Tower is Paris\'s iron icon.', kind: 'lessons', target: 1 },
  { id: 'fr-montreal', city: 'Montreal', landmarkName: 'Vieux-Port', landmark: 'oldport', ink: '#2B6CB0', shape: 'octagon', angle: 6, note: 'Montreal\'s Old Port lines the St. Lawrence with cobbled quays and lively terraces.', kind: 'level', level: 'A1' },
  { id: 'fr-lyon', city: 'Lyon', landmarkName: 'Fourvière', landmark: 'lyon', ink: '#8E2A3C', shape: 'shield', angle: -3, note: 'Lyon, France\'s gastronomic capital, is watched over by the basilica of Fourvière.', kind: 'words', target: 10 },
  { id: 'fr-provence', city: 'Provence', landmarkName: 'Lavender Fields', landmark: 'lavender', ink: '#6B3FA0', shape: 'scallop', angle: 4, note: 'Summer turns the Valensole plateau into waves of violet lavender.', kind: 'stories', target: 1 },
  { id: 'fr-nice', city: 'Nice', landmarkName: 'Promenade des Anglais', landmark: 'promenade', ink: '#1F7A8C', shape: 'rounded', angle: -7, note: 'Nice\'s seafront promenade curves along the Baie des Anges on the Côte d\'Azur.', kind: 'lessons', target: 2 },
  { id: 'fr-quebec', city: 'Quebec City', landmarkName: 'Château Frontenac', landmark: 'chateau', ink: '#2F6B4F', shape: 'circle', angle: 5, note: 'The turreted Château Frontenac towers over Old Quebec and the St. Lawrence.', kind: 'streak', target: 7 }
];

const ZH: StampDef[] = [
  { id: 'zh-beijing', city: 'Beijing', landmarkName: 'Great Wall · Temple of Heaven', landmark: 'greatwall', ink: '#B3241C', shape: 'rounded', angle: -4, note: 'The Great Wall winds across the mountains north of Beijing, near the round Temple of Heaven.', kind: 'lessons', target: 1 },
  { id: 'zh-shanghai', city: 'Shanghai', landmarkName: 'Oriental Pearl Tower', landmark: 'pearl', ink: '#C0392B', shape: 'circle', angle: 6, note: 'The Oriental Pearl\'s pink spheres sparkle on the Pudong skyline across the Huangpu.', kind: 'level', level: 'A1' },
  { id: 'zh-xian', city: "Xi'an", landmarkName: 'Giant Wild Goose Pagoda', landmark: 'pagoda', ink: '#8C5A1E', shape: 'shield', angle: -6, note: "Xi'an, ancient capital of thirteen dynasties, guards the Terracotta Army and the Big Wild Goose Pagoda.", kind: 'words', target: 10 },
  { id: 'zh-guilin', city: 'Guilin', landmarkName: 'Karst Peaks', landmark: 'karst', ink: '#2F6B4F', shape: 'scallop', angle: 3, note: 'Guilin\'s limestone karst peaks rise like brushstrokes above the Li River.', kind: 'stories', target: 1 },
  { id: 'zh-taipei', city: 'Taipei', landmarkName: 'Taipei 101', landmark: 'taipei101', ink: '#1F5F8B', shape: 'octagon', angle: -7, note: 'Taipei 101\'s tiered bamboo-inspired tower dominates the Taipei skyline.', kind: 'lessons', target: 2 },
  { id: 'zh-chengdu', city: 'Chengdu', landmarkName: 'Giant Pandas', landmark: 'panda', ink: '#3B3B3B', shape: 'circle', angle: 5, note: 'Chengdu, capital of Sichuan and its famous spicy cuisine, is the home of the giant panda.', kind: 'streak', target: 7 }
];

export const PASSPORT_STAMPS: Record<string, StampDef[]> = { es: ES, pt: PT, de: DE, fr: FR, zh: ZH };

/** Longest run of consecutive active days in the daily log (stamps, once earned, stay earned). */
export function longestStreak(progress: LanguageProgress): number {
  const days = Array.from(new Set(progress.dailyLog.filter((d) => d.items > 0).map((d) => d.date))).sort();
  let best = 0, run = 0, prev: number | null = null;
  for (const d of days) {
    const t = new Date(d + 'T00:00:00').getTime();
    run = prev !== null && Math.round((t - prev) / 86400000) === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = t;
  }
  return best;
}

export function passportStats(pack: LanguagePack, progress: LanguageProgress) {
  const ids = new Set(pack.curriculum.map((l) => l.id));
  const lessonsDone = new Set(progress.completedLessons.filter((id) => ids.has(id))).size;
  const allCards = [...progress.customCards, ...pack.deck];
  const words = allCards.filter((c) => isMastered(progress.fsrs[c.id])).length;
  const storyIds = new Set(pack.stories.map((s) => s.id));
  const stories = new Set(progress.readStories.filter((id) => storyIds.has(id))).size;
  return { lessonsDone, lessonsTotal: pack.curriculum.length, words, stories, storiesTotal: pack.stories.length, streak: longestStreak(progress) };
}

export function passportStamps(pack: LanguagePack, progress: LanguageProgress): StampStatus[] {
  const defs = PASSPORT_STAMPS[pack.meta.id] || ES;
  const st = passportStats(pack, progress);
  const done = new Set(progress.completedLessons);
  return defs.map((d) => {
    let current = 0, goal = 1, requirement = '';
    let unit = '';
    if (d.kind === 'level') {
      const lv = pack.curriculum.filter((l) => l.level === d.level);
      if (lv.length > 0) {
        goal = lv.length;
        current = lv.filter((l) => done.has(l.id)).length;
        requirement = 'Complete ' + d.level;
        unit = d.level + ' lessons';
      } else {
        // Level not in this course: fall back to completing the whole course.
        goal = Math.max(1, st.lessonsTotal);
        current = st.lessonsDone;
        requirement = 'Complete the course';
        unit = 'lessons';
      }
    } else if (d.kind === 'lessons') {
      goal = Math.min(d.target || 1, Math.max(1, st.lessonsTotal));
      current = st.lessonsDone;
      requirement = goal === 1 ? 'Complete 1 lesson' : 'Complete ' + goal + ' lessons';
      unit = goal === 1 ? 'lesson' : 'lessons';
    } else if (d.kind === 'words') {
      goal = d.target || 100;
      current = st.words;
      requirement = 'Master ' + goal + ' words';
      unit = 'words mastered';
    } else if (d.kind === 'stories') {
      goal = Math.min(d.target || 1, Math.max(1, st.storiesTotal));
      current = st.stories;
      requirement = goal === 1 ? 'Read 1 story' : 'Read ' + goal + ' stories';
      unit = goal === 1 ? 'story read' : 'stories read';
    } else {
      goal = d.target || 7;
      current = st.streak;
      requirement = goal + '-day streak';
      unit = 'day streak';
    }
    current = Math.min(current, goal);
    return {
      ...d,
      unlocked: current >= goal,
      current,
      goal,
      requirement,
      progressLabel: current + '/' + goal + ' ' + unit
    };
  });
}

/** Records the date each stamp was first seen unlocked (local only). */
export function stampUnlockDate(lang: string, stampId: string, unlocked: boolean): string | null {
  const key = 'verba_stamp_' + lang + '_' + stampId;
  try {
    const existing = localStorage.getItem(key);
    if (existing) return existing;
    if (!unlocked) return null;
    const d = new Date();
    const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    localStorage.setItem(key, iso);
    return iso;
  } catch {
    return null;
  }
}

export function bannerUnlockDate(lang: string, unlocked: boolean): string | null {
  return stampUnlockDate(lang, 'mastery-banner', unlocked);
}

export function formatStampDate(iso: string | null): string {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
}

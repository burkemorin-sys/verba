import { ZH_DAYS } from './zhFoundations';
import { LanguageId } from '../types';

export interface FoundationsWord {
  target: string;
  targetByDialect?: Record<string, string>;
  english: string;
  note?: string;
  noteByDialect?: Record<string, string>;
  onlyDialects?: string[];
  audio?: string;
  audioByDialect?: Record<string, string>;
}

export interface FoundationsChartForm {
  stem: string;
  end: string;
  speak?: string;
}

export interface FoundationsChartRow {
  person: string;
  personNote?: string;
  forms: FoundationsChartForm[];
  formsByDialect?: Record<string, FoundationsChartForm[]>;
  onlyDialects?: string[];
  highlightDialects?: string[];
}

export interface FoundationsVerbChart {
  title: string;
  subtitle: string;
  dialectNote?: Record<string, string>;
  columns: { label: string; model?: string }[];
  rows: FoundationsChartRow[];
}

export interface FoundationsCheckItem {
  prompt: string;
  promptByDialect?: Record<string, string>;
  options: string[];
  optionsByDialect?: Record<string, string[]>;
  correctIndex: number;
  correctIndexByDialect?: Record<string, number>;
  explanation: string;
}

export interface FoundationsDay {
  day: number;
  shortTitle: string;
  title: string;
  subtitle: string;
  words: FoundationsWord[];
  extraStrip?: {
    label: string;
    items: { target: string; english: string; targetByDialect?: Record<string, string> }[];
  };
  chart: FoundationsVerbChart;
  verbCheck: FoundationsCheckItem[];
}

export function resolveWordTarget(w: FoundationsWord, dialectId: string): string {
  return w.targetByDialect?.[dialectId] ?? w.target;
}

export function resolveWordAudio(w: FoundationsWord, dialectId: string): string {
  if (w.audioByDialect?.[dialectId]) return w.audioByDialect[dialectId];
  if (w.audio) return w.audio;
  const t = resolveWordTarget(w, dialectId);
  return t.includes(' / ') ? t.split(' / ')[0].trim() : t;
}

export function resolveWordNote(w: FoundationsWord, dialectId: string): string | undefined {
  return w.noteByDialect?.[dialectId] ?? w.note;
}

export function wordsForDialect(day: FoundationsDay, dialectId: string): FoundationsWord[] {
  return day.words.filter((w) => !w.onlyDialects || w.onlyDialects.includes(dialectId));
}

export function totalFoundationsWords(langId: LanguageId, dialectId: string): number {
  const days = FOUNDATIONS_CURRICULUM[langId];
  if (!days) return 0;
  return days.reduce((sum, d) => sum + wordsForDialect(d, dialectId).length, 0);
}

const f = (stem: string, end: string, speak?: string): FoundationsChartForm => ({ stem, end, speak });

/* ============================================================================
 * SPANISH (es-419 & es-ES) — 7 Days · ~143 core words + present-tense charts
 * ============================================================================ */
const ES_DAYS: FoundationsDay[] = [
  {
    day: 1,
    shortTitle: 'Greetings',
    title: 'Greetings, Pronouns & "To Be"',
    subtitle: 'Essential politeness, subject pronouns, and ser vs. estar.',
    words: [
      { target: 'hola', english: 'hello' },
      { target: 'adiós', english: 'goodbye' },
      { target: 'buenos días', english: 'good morning' },
      { target: 'buenas noches', english: 'good night' },
      { target: 'por favor', english: 'please' },
      { target: 'gracias', english: 'thank you' },
      { target: 'sí', english: 'yes' },
      { target: 'no', english: 'no' },
      { target: 'perdón', english: 'excuse me' },
      { target: 'lo siento', english: 'sorry' },
      { target: 'yo', english: 'I', note: 'pronoun' },
      { target: 'tú', english: 'you (informal)', note: 'singular' },
      { target: 'usted', english: 'you (formal)', note: 'singular' },
      { target: 'él', english: 'he', note: 'pronoun' },
      { target: 'ella', english: 'she', note: 'pronoun' },
      { target: 'nosotros', english: 'we', note: 'pronoun' },
      { target: 'vosotros', english: 'you all (informal)', note: 'Spain', onlyDialects: ['es-ES'] },
      { target: 'ustedes', english: 'you all', noteByDialect: { 'es-419': 'all plural "you"', 'es-ES': 'formal plural' } },
      { target: 'ellos', english: 'they', note: 'pronoun' }
    ],
    chart: {
      title: 'To Be — ser & estar (Present)',
      subtitle: 'Use ser for identity & origin; use estar for location & feelings.',
      dialectNote: {
        'es-419': 'Latin America uses ustedes for all plural "you" (no vosotros).',
        'es-ES': 'Spain uses vosotros (sois / estáis) with friends and family.'
      },
      columns: [
        { label: 'ser', model: 'identity' },
        { label: 'estar', model: 'state / place' }
      ],
      rows: [
        { person: 'yo', forms: [f('', 'soy'), f('est', 'oy')] },
        { person: 'tú', forms: [f('', 'eres'), f('est', 'ás')] },
        { person: 'él / ella / ud.', forms: [f('', 'es'), f('est', 'á')] },
        { person: 'nosotros', forms: [f('s', 'omos'), f('est', 'amos')] },
        { person: 'vosotros', onlyDialects: ['es-ES'], highlightDialects: ['es-ES'], forms: [f('s', 'ois'), f('est', 'áis')] },
        { person: 'ellos / uds.', highlightDialects: ['es-419'], forms: [f('', 'son'), f('est', 'án')] }
      ]
    },
    verbCheck: [
      {
        prompt: 'yo ___ (ser — identity)',
        options: ['soy', 'eres', 'es', 'son'],
        correctIndex: 0,
        explanation: 'yo soy = I am (identity/origin).'
      },
      {
        prompt: 'tú ___ en casa (estar — location)',
        options: ['estoy', 'estás', 'está', 'están'],
        correctIndex: 1,
        explanation: 'tú estás = you are (location/feeling).'
      },
      {
        prompt: 'nosotros ___ amigos (ser)',
        options: ['son', 'estamos', 'somos', 'eres'],
        correctIndex: 2,
        explanation: 'nosotros somos = we are.'
      },
      {
        prompt: 'ellos ___ cansados (estar)',
        promptByDialect: { 'es-ES': 'vosotros ___ cansados (estar)' },
        options: ['estoy', 'está', 'estamos', 'están'],
        optionsByDialect: { 'es-ES': ['estoy', 'estáis', 'estamos', 'están'] },
        correctIndex: 3,
        correctIndexByDialect: { 'es-ES': 1 },
        explanation: 'estar takes -án for ellos/ustedes and -áis for vosotros in Spain.'
      }
    ]
  },
  {
    day: 2,
    shortTitle: 'Numbers',
    title: 'Numbers & Core Connectors',
    subtitle: 'Counting 0–100 plus the glue words that connect every sentence.',
    words: [
      { target: 'cero', english: '0 (zero)' },
      { target: 'uno', english: '1 (one)' },
      { target: 'dos', english: '2 (two)' },
      { target: 'tres', english: '3 (three)' },
      { target: 'cuatro', english: '4 (four)' },
      { target: 'cinco', english: '5 (five)' },
      { target: 'seis', english: '6 (six)' },
      { target: 'siete', english: '7 (seven)' },
      { target: 'ocho', english: '8 (eight)' },
      { target: 'nueve', english: '9 (nine)' },
      { target: 'diez', english: '10 (ten)' },
      { target: 'veinte', english: '20 (twenty)' },
      { target: 'cien', english: '100 (one hundred)' },
      { target: 'y', english: 'and' },
      { target: 'o', english: 'or' },
      { target: 'pero', english: 'but' },
      { target: 'porque', english: 'because' },
      { target: 'con', english: 'with' },
      { target: 'sin', english: 'without' },
      { target: 'aquí', english: 'here' },
      { target: 'allí', english: 'there' },
      { target: 'ahora', english: 'now' },
      { target: 'hoy', english: 'today' },
      { target: 'mañana', english: 'tomorrow' },
      { target: 'ayer', english: 'yesterday' }
    ],
    extraStrip: {
      label: 'More numbers (11–90) — tap to hear',
      items: [
        { target: 'once', english: '11' },
        { target: 'doce', english: '12' },
        { target: 'trece', english: '13' },
        { target: 'catorce', english: '14' },
        { target: 'quince', english: '15' },
        { target: 'dieciséis', english: '16' },
        { target: 'diecisiete', english: '17' },
        { target: 'dieciocho', english: '18' },
        { target: 'diecinueve', english: '19' },
        { target: 'treinta', english: '30' },
        { target: 'cuarenta', english: '40' },
        { target: 'cincuenta', english: '50' },
        { target: 'sesenta', english: '60' },
        { target: 'setenta', english: '70' },
        { target: 'ochenta', english: '80' },
        { target: 'noventa', english: '90' }
      ]
    },
    chart: {
      title: 'To Have — tener (Present)',
      subtitle: 'Used for possession, age (tengo 30 años), and obligation (tengo que).',
      columns: [{ label: 'tener', model: 'to have' }],
      rows: [
        { person: 'yo', forms: [f('teng', 'o')] },
        { person: 'tú', forms: [f('tien', 'es')] },
        { person: 'él / ella / ud.', forms: [f('tien', 'e')] },
        { person: 'nosotros', forms: [f('ten', 'emos')] },
        { person: 'vosotros', onlyDialects: ['es-ES'], highlightDialects: ['es-ES'], forms: [f('ten', 'éis')] },
        { person: 'ellos / uds.', highlightDialects: ['es-419'], forms: [f('tien', 'en')] }
      ]
    },
    verbCheck: [
      { prompt: 'yo ___ dos libros (tener)', options: ['tengo', 'tienes', 'tiene', 'tienen'], correctIndex: 0, explanation: 'yo tengo = I have (yo-go verb).' },
      { prompt: 'ella ___ tiempo hoy (tener)', options: ['tengo', 'tienes', 'tiene', 'tenemos'], correctIndex: 2, explanation: 'él/ella tiene = he/she has.' },
      { prompt: 'nosotros ___ café (tener)', options: ['tienen', 'tenemos', 'tengo', 'tienes'], correctIndex: 1, explanation: 'nosotros tenemos = we have (no stem change).' },
      { prompt: 'ustedes ___ razón (tener)', options: ['tiene', 'tenemos', 'tengo', 'tienen'], correctIndex: 3, explanation: 'ellos/ustedes tienen = they/you all have.' }
    ]
  },
  {
    day: 3,
    shortTitle: 'Days & Time',
    title: 'Days, Time & Question Words',
    subtitle: 'Talk about your week and ask clear questions right away.',
    words: [
      { target: 'lunes', english: 'Monday' },
      { target: 'martes', english: 'Tuesday' },
      { target: 'miércoles', english: 'Wednesday' },
      { target: 'jueves', english: 'Thursday' },
      { target: 'viernes', english: 'Friday' },
      { target: 'sábado', english: 'Saturday' },
      { target: 'domingo', english: 'Sunday' },
      { target: 'la mañana', english: 'morning' },
      { target: 'la tarde', english: 'afternoon' },
      { target: 'la noche', english: 'night' },
      { target: 'la semana', english: 'week' },
      { target: 'el mes', english: 'month' },
      { target: 'el año', english: 'year' },
      { target: 'quién', english: 'who' },
      { target: 'qué', english: 'what' },
      { target: 'dónde', english: 'where' },
      { target: 'cuándo', english: 'when' },
      { target: 'por qué', english: 'why' },
      { target: 'cómo', english: 'how' },
      { target: 'cuánto', english: 'how much' },
      { target: 'cuál', english: 'which' },
      { target: 'cuántos', english: 'how many' }
    ],
    chart: {
      title: 'To Go — ir (Present)',
      subtitle: 'Pair ir + a + infinitive to talk about the near future (voy a estudiar).',
      columns: [{ label: 'ir', model: 'to go' }],
      rows: [
        { person: 'yo', forms: [f('v', 'oy')] },
        { person: 'tú', forms: [f('v', 'as')] },
        { person: 'él / ella / ud.', forms: [f('v', 'a')] },
        { person: 'nosotros', forms: [f('v', 'amos')] },
        { person: 'vosotros', onlyDialects: ['es-ES'], highlightDialects: ['es-ES'], forms: [f('v', 'ais')] },
        { person: 'ellos / uds.', highlightDialects: ['es-419'], forms: [f('v', 'an')] }
      ]
    },
    verbCheck: [
      { prompt: 'yo ___ a la tienda (ir)', options: ['voy', 'vas', 'va', 'van'], correctIndex: 0, explanation: 'yo voy = I go / I am going.' },
      { prompt: '¿dónde ___ tú hoy? (ir)', options: ['voy', 'vas', 'vamos', 'van'], correctIndex: 1, explanation: 'tú vas = you go.' },
      { prompt: 'nosotros ___ el lunes (ir)', options: ['va', 'van', 'vamos', 'voy'], correctIndex: 2, explanation: 'nosotros vamos = we go.' },
      { prompt: 'ellos ___ a trabajar (ir)', options: ['vas', 'va', 'vamos', 'van'], correctIndex: 3, explanation: 'ellos van = they go.' }
    ]
  },
  {
    day: 4,
    shortTitle: 'Top Verbs',
    title: 'Top 20 Verbs & Regular Endings',
    subtitle: 'The 20 highest-frequency action verbs plus the regular present-tense pattern.',
    words: [
      { target: 'tener', english: 'to have' },
      { target: 'hacer', english: 'to do / make' },
      { target: 'ir', english: 'to go' },
      { target: 'querer', english: 'to want' },
      { target: 'poder', english: 'can / to be able' },
      { target: 'necesitar', english: 'to need' },
      { target: 'saber', english: 'to know (facts)' },
      { target: 'hablar', english: 'to speak' },
      { target: 'comer', english: 'to eat' },
      { target: 'beber', english: 'to drink' },
      { target: 'vivir', english: 'to live' },
      { target: 'trabajar', english: 'to work' },
      { target: 'ver', english: 'to see' },
      { target: 'oír', english: 'to hear' },
      { target: 'dar', english: 'to give' },
      { target: 'tomar', english: 'to take' },
      { target: 'venir', english: 'to come' },
      { target: 'pensar', english: 'to think' },
      { target: 'gustar', english: 'to like' },
      { target: 'entender', english: 'to understand' }
    ],
    chart: {
      title: 'Regular Present-Tense Endings',
      subtitle: 'Drop -ar, -er, or -ir and add the highlighted ending.',
      columns: [
        { label: '-ar', model: 'hablar' },
        { label: '-er', model: 'comer' },
        { label: '-ir', model: 'vivir' }
      ],
      rows: [
        { person: 'yo', forms: [f('habl', 'o'), f('com', 'o'), f('viv', 'o')] },
        { person: 'tú', forms: [f('habl', 'as'), f('com', 'es'), f('viv', 'es')] },
        { person: 'él / ella / ud.', forms: [f('habl', 'a'), f('com', 'e'), f('viv', 'e')] },
        { person: 'nosotros', forms: [f('habl', 'amos'), f('com', 'emos'), f('viv', 'imos')] },
        { person: 'vosotros', onlyDialects: ['es-ES'], highlightDialects: ['es-ES'], forms: [f('habl', 'áis'), f('com', 'éis'), f('viv', 'ís')] },
        { person: 'ellos / uds.', highlightDialects: ['es-419'], forms: [f('habl', 'an'), f('com', 'en'), f('viv', 'en')] }
      ]
    },
    verbCheck: [
      { prompt: 'yo ___ español (hablar)', options: ['hablo', 'hablas', 'habla', 'hablan'], correctIndex: 0, explanation: 'All regular verbs end in -o for yo.' },
      { prompt: 'tú ___ pan (comer)', options: ['como', 'comes', 'come', 'comen'], correctIndex: 1, explanation: 'Regular -er verbs end in -es for tú.' },
      { prompt: 'nosotros ___ aquí (vivir)', options: ['vivimos', 'vivemos', 'viven', 'vivo'], correctIndex: 0, explanation: 'Regular -ir verbs take -imos for nosotros.' },
      { prompt: 'ellos ___ mucho (trabajar)', options: ['trabajo', 'trabajas', 'trabaja', 'trabajan'], correctIndex: 3, explanation: 'Regular -ar verbs end in -an for ellos/ustedes.' }
    ]
  },
  {
    day: 5,
    shortTitle: 'People & Places',
    title: 'People, Family & Places',
    subtitle: 'Talk about the people in your life and the places you go every day.',
    words: [
      { target: 'la persona', english: 'person' },
      { target: 'el hombre', english: 'man' },
      { target: 'la mujer', english: 'woman' },
      { target: 'el niño', english: 'child' },
      { target: 'el amigo', english: 'friend' },
      { target: 'la familia', english: 'family' },
      { target: 'la madre', english: 'mother' },
      { target: 'el padre', english: 'father' },
      { target: 'el hermano', english: 'brother' },
      { target: 'la hermana', english: 'sister' },
      { target: 'la casa', english: 'house / home' },
      { target: 'el trabajo', english: 'work' },
      { target: 'la tienda', english: 'store' },
      { target: 'el restaurante', english: 'restaurant' },
      { target: 'la calle', english: 'street' },
      { target: 'la ciudad', english: 'city' },
      { target: 'el baño', english: 'bathroom' },
      { target: 'el cuarto', targetByDialect: { 'es-ES': 'la habitación', 'es-419': 'el cuarto' }, english: 'room' },
      { target: 'el hospital', english: 'hospital' },
      { target: 'el aeropuerto', english: 'airport' }
    ],
    chart: {
      title: 'Want & Can — querer & poder (Present)',
      subtitle: 'Pair with any infinitive: quiero comer (I want to eat), puedo ir (I can go).',
      columns: [
        { label: 'querer', model: 'want (e→ie)' },
        { label: 'poder', model: 'can (o→ue)' }
      ],
      rows: [
        { person: 'yo', forms: [f('quier', 'o'), f('pued', 'o')] },
        { person: 'tú', forms: [f('quier', 'es'), f('pued', 'es')] },
        { person: 'él / ella / ud.', forms: [f('quier', 'e'), f('pued', 'e')] },
        { person: 'nosotros', forms: [f('quer', 'emos'), f('pod', 'emos')] },
        { person: 'vosotros', onlyDialects: ['es-ES'], highlightDialects: ['es-ES'], forms: [f('quer', 'éis'), f('pod', 'éis')] },
        { person: 'ellos / uds.', highlightDialects: ['es-419'], forms: [f('quier', 'en'), f('pued', 'en')] }
      ]
    },
    verbCheck: [
      { prompt: 'yo ___ café, por favor (querer)', options: ['quiero', 'quieres', 'quiere', 'queremos'], correctIndex: 0, explanation: 'yo quiero = I want.' },
      { prompt: '¿___ tú ayudarme? (poder)', options: ['puedo', 'puedes', 'puede', 'pueden'], correctIndex: 1, explanation: 'tú puedes = can you.' },
      { prompt: 'nosotros ___ ir mañana (poder)', options: ['pueden', 'puedo', 'podemos', 'puede'], correctIndex: 2, explanation: 'nosotros podemos has no stem change.' },
      { prompt: 'ellos ___ hablar contigo (querer)', options: ['quiere', 'queremos', 'quiero', 'quieren'], correctIndex: 3, explanation: 'ellos quieren = they want.' }
    ]
  },
  {
    day: 6,
    shortTitle: 'Everyday Nouns',
    title: 'Everyday Nouns',
    subtitle: '20 practical objects and concepts you will use from your very first conversation.',
    words: [
      { target: 'el agua', english: 'water', note: 'fem. noun' },
      { target: 'el café', english: 'coffee' },
      { target: 'el pan', english: 'bread' },
      { target: 'la comida', english: 'food' },
      { target: 'el dinero', english: 'money' },
      { target: 'el celular', targetByDialect: { 'es-ES': 'el móvil', 'es-419': 'el celular' }, english: 'phone' },
      { target: 'el libro', english: 'book' },
      { target: 'el carro', targetByDialect: { 'es-ES': 'el coche', 'es-419': 'el carro' }, english: 'car' },
      { target: 'la puerta', english: 'door' },
      { target: 'la mesa', english: 'table' },
      { target: 'la silla', english: 'chair' },
      { target: 'la cama', english: 'bed' },
      { target: 'la ropa', english: 'clothes' },
      { target: 'la llave', english: 'key' },
      { target: 'la bolsa', english: 'bag' },
      { target: 'la hora', english: 'hour / time' },
      { target: 'el nombre', english: 'name' },
      { target: 'el idioma', english: 'language' },
      { target: 'el problema', english: 'problem' },
      { target: 'la ayuda', english: 'help' }
    ],
    chart: {
      title: 'To Do / Make — hacer (Present)',
      subtitle: 'Only yo (hago) is irregular — all other forms follow regular -er endings.',
      columns: [{ label: 'hacer', model: 'to do / make' }],
      rows: [
        { person: 'yo', forms: [f('hag', 'o')] },
        { person: 'tú', forms: [f('hac', 'es')] },
        { person: 'él / ella / ud.', forms: [f('hac', 'e')] },
        { person: 'nosotros', forms: [f('hac', 'emos')] },
        { person: 'vosotros', onlyDialects: ['es-ES'], highlightDialects: ['es-ES'], forms: [f('hac', 'éis')] },
        { person: 'ellos / uds.', highlightDialects: ['es-419'], forms: [f('hac', 'en')] }
      ]
    },
    verbCheck: [
      { prompt: 'yo ___ la comida (hacer)', options: ['hago', 'haces', 'hace', 'hacen'], correctIndex: 0, explanation: 'yo hago = I make / I do.' },
      { prompt: '¿qué ___ tú hoy? (hacer)', options: ['hago', 'haces', 'hacemos', 'hacen'], correctIndex: 1, explanation: 'tú haces = you do.' },
      { prompt: 'nosotros ___ café (hacer)', options: ['hace', 'hacen', 'hacemos', 'hago'], correctIndex: 2, explanation: 'nosotros hacemos = we make.' },
      { prompt: 'ella ___ mucho trabajo (hacer)', options: ['hago', 'haces', 'hacemos', 'hace'], correctIndex: 3, explanation: 'él/ella hace = he/she does.' }
    ]
  },
  {
    day: 7,
    shortTitle: 'Adjectives',
    title: 'Essential Adjectives & Wrap-Up',
    subtitle: 'Describe everything around you, then lock in Days 1–7 to unlock your 4 daily tasks.',
    words: [
      { target: 'bueno', english: 'good' },
      { target: 'malo', english: 'bad' },
      { target: 'grande', english: 'big' },
      { target: 'pequeño', english: 'small' },
      { target: 'caliente', english: 'hot' },
      { target: 'frío', english: 'cold' },
      { target: 'nuevo', english: 'new' },
      { target: 'viejo', english: 'old' },
      { target: 'fácil', english: 'easy' },
      { target: 'difícil', english: 'hard / difficult' },
      { target: 'rápido', english: 'fast' },
      { target: 'lento', english: 'slow' },
      { target: 'feliz', english: 'happy' },
      { target: 'cansado', english: 'tired' },
      { target: 'abierto', english: 'open' },
      { target: 'cerrado', english: 'closed' },
      { target: 'mucho', english: 'much / a lot' },
      { target: 'poco', english: 'little / a few' }
    ],
    chart: {
      title: 'Core Present-Tense Recap',
      subtitle: 'Your four powerhouse verbs side by side — tap any form to hear it.',
      columns: [
        { label: 'ser' },
        { label: 'tener' },
        { label: 'ir' },
        { label: 'hacer' }
      ],
      rows: [
        { person: 'yo', forms: [f('', 'soy'), f('teng', 'o'), f('v', 'oy'), f('hag', 'o')] },
        { person: 'tú', forms: [f('', 'eres'), f('tien', 'es'), f('v', 'as'), f('hac', 'es')] },
        { person: 'él / ella', forms: [f('', 'es'), f('tien', 'e'), f('v', 'a'), f('hac', 'e')] },
        { person: 'nosotros', forms: [f('s', 'omos'), f('ten', 'emos'), f('v', 'amos'), f('hac', 'emos')] },
        { person: 'ellos / uds.', forms: [f('', 'son'), f('tien', 'en'), f('v', 'an'), f('hac', 'en')] }
      ]
    },
    verbCheck: [
      { prompt: 'Day 1 recap — yo ___ estudiante (ser)', options: ['soy', 'estoy', 'tengo', 'voy'], correctIndex: 0, explanation: 'Use ser (yo soy) for identity and profession.' },
      { prompt: 'Day 2 recap — nosotros ___ diez minutos (tener)', options: ['somos', 'vamos', 'tenemos', 'hacemos'], correctIndex: 2, explanation: 'nosotros tenemos = we have.' },
      { prompt: 'Day 3 recap — ¿___ está el baño? ("Where")', options: ['cuándo', 'dónde', 'quién', 'cómo'], correctIndex: 1, explanation: 'dónde = where.' },
      { prompt: 'Day 4 recap — ella ___ español (hablar)', options: ['hablo', 'hablas', 'habla', 'hablan'], correctIndex: 2, explanation: 'Regular -ar third-person singular ends in -a.' },
      { prompt: 'Day 5 recap — yo ___ agua, por favor (querer)', options: ['quiero', 'puedo', 'hago', 'voy'], correctIndex: 0, explanation: 'yo quiero = I want.' },
      { prompt: 'Day 6–7 recap — el café está ___ ("hot")', options: ['frío', 'lento', 'cerrado', 'caliente'], correctIndex: 3, explanation: 'caliente = hot.' }
    ]
  }
];

/* ============================================================================
 * PORTUGUESE (pt-BR & pt-PT) — 7 Days · ~143 core words + present-tense charts
 * ============================================================================ */
const PT_DAYS: FoundationsDay[] = [
  {
    day: 1,
    shortTitle: 'Greetings',
    title: 'Greetings, Pronouns & "To Be"',
    subtitle: 'Essential greetings, subject pronouns, and ser vs. estar.',
    words: [
      { target: 'olá', english: 'hello' },
      { target: 'tchau', targetByDialect: { 'pt-PT': 'adeus', 'pt-BR': 'tchau' }, english: 'goodbye' },
      { target: 'bom dia', english: 'good morning' },
      { target: 'boa noite', english: 'good night' },
      { target: 'por favor', english: 'please' },
      { target: 'obrigado', english: 'thank you', note: 'obrigada (fem.)' },
      { target: 'sim', english: 'yes' },
      { target: 'não', english: 'no' },
      { target: 'com licença', english: 'excuse me' },
      { target: 'desculpe', english: 'sorry' },
      { target: 'eu', english: 'I', note: 'pronoun' },
      { target: 'você', english: 'you', noteByDialect: { 'pt-BR': 'everyday "you"', 'pt-PT': 'formal / neutral' } },
      { target: 'tu', english: 'you (informal)', noteByDialect: { 'pt-PT': 'everyday in Portugal', 'pt-BR': 'regional' } },
      { target: 'ele', english: 'he', note: 'pronoun' },
      { target: 'ela', english: 'she', note: 'pronoun' },
      { target: 'nós', english: 'we', note: 'pronoun' },
      { target: 'vocês', english: 'you all', note: 'plural' },
      { target: 'eles', english: 'they', note: 'pronoun' }
    ],
    chart: {
      title: 'To Be — ser & estar (Present)',
      subtitle: 'Use ser for identity & origin; use estar for location & feelings.',
      dialectNote: {
        'pt-BR': 'Brazil uses você (é / está) as the standard everyday "you".',
        'pt-PT': 'Portugal uses tu (és / estás) with friends and family.'
      },
      columns: [
        { label: 'ser', model: 'identity' },
        { label: 'estar', model: 'state / place' }
      ],
      rows: [
        { person: 'eu', forms: [f('', 'sou'), f('est', 'ou')] },
        { person: 'tu', highlightDialects: ['pt-PT'], forms: [f('', 'és'), f('est', 'ás')] },
        { person: 'você / ele / ela', highlightDialects: ['pt-BR'], forms: [f('', 'é'), f('est', 'á')] },
        { person: 'nós', forms: [f('s', 'omos'), f('est', 'amos')] },
        { person: 'vocês / eles', forms: [f('', 'são'), f('est', 'ão')] }
      ]
    },
    verbCheck: [
      { prompt: 'eu ___ brasileiro (ser)', promptByDialect: { 'pt-PT': 'eu ___ português (ser)' }, options: ['sou', 'és', 'é', 'são'], correctIndex: 0, explanation: 'eu sou = I am (identity/origin).' },
      { prompt: 'você ___ em casa? (estar)', promptByDialect: { 'pt-PT': 'tu ___ em casa? (estar)' }, options: ['estou', 'está', 'estamos', 'estão'], optionsByDialect: { 'pt-PT': ['estou', 'estás', 'estamos', 'estão'] }, correctIndex: 1, explanation: 'você está (BR) / tu estás (PT) = you are.' },
      { prompt: 'nós ___ amigos (ser)', options: ['são', 'estamos', 'somos', 'sou'], correctIndex: 2, explanation: 'nós somos = we are.' },
      { prompt: 'eles ___ cansados (estar)', options: ['estou', 'está', 'estamos', 'estão'], correctIndex: 3, explanation: 'vocês / eles estão = you all / they are.' }
    ]
  },
  {
    day: 2,
    shortTitle: 'Numbers',
    title: 'Numbers & Core Connectors',
    subtitle: 'Counting 0–100 plus the essential connectors for everyday speech.',
    words: [
      { target: 'zero', english: '0 (zero)' },
      { target: 'um', english: '1 (one)' },
      { target: 'dois', english: '2 (two)' },
      { target: 'três', english: '3 (three)' },
      { target: 'quatro', english: '4 (four)' },
      { target: 'cinco', english: '5 (five)' },
      { target: 'seis', english: '6 (six)' },
      { target: 'sete', english: '7 (seven)' },
      { target: 'oito', english: '8 (eight)' },
      { target: 'nove', english: '9 (nine)' },
      { target: 'dez', english: '10 (ten)' },
      { target: 'vinte', english: '20 (twenty)' },
      { target: 'cem', english: '100 (one hundred)' },
      { target: 'e', english: 'and' },
      { target: 'ou', english: 'or' },
      { target: 'mas', english: 'but' },
      { target: 'porque', english: 'because' },
      { target: 'com', english: 'with' },
      { target: 'sem', english: 'without' },
      { target: 'aqui', english: 'here' },
      { target: 'lá', english: 'there' },
      { target: 'agora', english: 'now' },
      { target: 'hoje', english: 'today' },
      { target: 'amanhã', english: 'tomorrow' },
      { target: 'ontem', english: 'yesterday' }
    ],
    extraStrip: {
      label: 'More numbers (11–90) — tap to hear',
      items: [
        { target: 'onze', english: '11' },
        { target: 'doze', english: '12' },
        { target: 'treze', english: '13' },
        { target: 'quatorze', targetByDialect: { 'pt-PT': 'catorze', 'pt-BR': 'quatorze' }, english: '14' },
        { target: 'quinze', english: '15' },
        { target: 'dezesseis', targetByDialect: { 'pt-PT': 'dezasseis', 'pt-BR': 'dezesseis' }, english: '16' },
        { target: 'dezessete', targetByDialect: { 'pt-PT': 'dezassete', 'pt-BR': 'dezessete' }, english: '17' },
        { target: 'dezoito', english: '18' },
        { target: 'dezenove', targetByDialect: { 'pt-PT': 'dezanove', 'pt-BR': 'dezenove' }, english: '19' },
        { target: 'trinta', english: '30' },
        { target: 'quarenta', english: '40' },
        { target: 'cinquenta', english: '50' },
        { target: 'sessenta', english: '60' },
        { target: 'setenta', english: '70' },
        { target: 'oitenta', english: '80' },
        { target: 'noventa', english: '90' }
      ]
    },
    chart: {
      title: 'To Have — ter (Present)',
      subtitle: 'Used for possession, age, and "have to" (tenho que / tenho de).',
      columns: [{ label: 'ter', model: 'to have' }],
      rows: [
        { person: 'eu', forms: [f('tenh', 'o')] },
        { person: 'tu', highlightDialects: ['pt-PT'], forms: [f('t', 'ens')] },
        { person: 'você / ele / ela', highlightDialects: ['pt-BR'], forms: [f('t', 'em')] },
        { person: 'nós', forms: [f('t', 'emos')] },
        { person: 'vocês / eles', forms: [f('t', 'êm')] }
      ]
    },
    verbCheck: [
      { prompt: 'eu ___ dois livros (ter)', options: ['tenho', 'tens', 'tem', 'têm'], correctIndex: 0, explanation: 'eu tenho = I have.' },
      { prompt: 'ela ___ tempo hoje (ter)', options: ['tenho', 'tem', 'temos', 'têm'], correctIndex: 1, explanation: 'você/ele/ela tem = has.' },
      { prompt: 'nós ___ café (ter)', options: ['têm', 'tem', 'temos', 'tenho'], correctIndex: 2, explanation: 'nós temos = we have.' },
      { prompt: 'eles ___ razão (ter)', options: ['tenho', 'tem', 'temos', 'têm'], correctIndex: 3, explanation: 'vocês/eles têm takes the circumflex accent.' }
    ]
  },
  {
    day: 3,
    shortTitle: 'Days & Time',
    title: 'Days, Time & Question Words',
    subtitle: 'Days of the week, time expressions, and essential question words.',
    words: [
      { target: 'segunda-feira', english: 'Monday' },
      { target: 'terça-feira', english: 'Tuesday' },
      { target: 'quarta-feira', english: 'Wednesday' },
      { target: 'quinta-feira', english: 'Thursday' },
      { target: 'sexta-feira', english: 'Friday' },
      { target: 'sábado', english: 'Saturday' },
      { target: 'domingo', english: 'Sunday' },
      { target: 'a manhã', english: 'morning' },
      { target: 'a tarde', english: 'afternoon' },
      { target: 'a noite', english: 'night' },
      { target: 'a semana', english: 'week' },
      { target: 'o mês', english: 'month' },
      { target: 'o ano', english: 'year' },
      { target: 'quem', english: 'who' },
      { target: 'o que', english: 'what' },
      { target: 'onde', english: 'where' },
      { target: 'quando', english: 'when' },
      { target: 'por que', targetByDialect: { 'pt-PT': 'porquê', 'pt-BR': 'por que' }, english: 'why' },
      { target: 'como', english: 'how' },
      { target: 'quanto', english: 'how much' },
      { target: 'qual', english: 'which' },
      { target: 'quantos', english: 'how many' }
    ],
    chart: {
      title: 'To Go — ir (Present)',
      subtitle: 'Pair ir + infinitive for the near future: vou estudar (I am going to study).',
      columns: [{ label: 'ir', model: 'to go' }],
      rows: [
        { person: 'eu', forms: [f('v', 'ou')] },
        { person: 'tu', highlightDialects: ['pt-PT'], forms: [f('v', 'ais')] },
        { person: 'você / ele / ela', highlightDialects: ['pt-BR'], forms: [f('v', 'ai')] },
        { person: 'nós', forms: [f('v', 'amos')] },
        { person: 'vocês / eles', forms: [f('v', 'ão')] }
      ]
    },
    verbCheck: [
      { prompt: 'eu ___ à loja (ir)', options: ['vou', 'vais', 'vai', 'vão'], correctIndex: 0, explanation: 'eu vou = I go / I am going.' },
      { prompt: 'onde ___ você hoje? (ir)', promptByDialect: { 'pt-PT': 'onde ___ tu hoje? (ir)' }, options: ['vou', 'vai', 'vamos', 'vão'], optionsByDialect: { 'pt-PT': ['vou', 'vais', 'vamos', 'vão'] }, correctIndex: 1, explanation: 'você vai (BR) / tu vais (PT).' },
      { prompt: 'nós ___ na segunda (ir)', options: ['vai', 'vão', 'vamos', 'vou'], correctIndex: 2, explanation: 'nós vamos = we go.' },
      { prompt: 'eles ___ trabalhar (ir)', options: ['vou', 'vai', 'vamos', 'vão'], correctIndex: 3, explanation: 'eles vão = they go.' }
    ]
  },
  {
    day: 4,
    shortTitle: 'Top Verbs',
    title: 'Top 20 Verbs & Regular Endings',
    subtitle: '20 core Portuguese verbs plus the regular -ar / -er / -ir present endings.',
    words: [
      { target: 'ter', english: 'to have' },
      { target: 'fazer', english: 'to do / make' },
      { target: 'ir', english: 'to go' },
      { target: 'querer', english: 'to want' },
      { target: 'poder', english: 'can / to be able' },
      { target: 'precisar', english: 'to need' },
      { target: 'saber', english: 'to know (facts)' },
      { target: 'falar', english: 'to speak' },
      { target: 'comer', english: 'to eat' },
      { target: 'beber', english: 'to drink' },
      { target: 'morar', targetByDialect: { 'pt-PT': 'viver', 'pt-BR': 'morar' }, english: 'to live' },
      { target: 'trabalhar', english: 'to work' },
      { target: 'ver', english: 'to see' },
      { target: 'ouvir', english: 'to hear' },
      { target: 'dar', english: 'to give' },
      { target: 'pegar', targetByDialect: { 'pt-PT': 'levar', 'pt-BR': 'pegar' }, english: 'to take' },
      { target: 'vir', english: 'to come' },
      { target: 'pensar', english: 'to think' },
      { target: 'gostar', english: 'to like' },
      { target: 'entender', english: 'to understand' }
    ],
    chart: {
      title: 'Regular Present-Tense Endings',
      subtitle: 'Drop -ar, -er, or -ir and add the highlighted ending.',
      columns: [
        { label: '-ar', model: 'falar' },
        { label: '-er', model: 'comer' },
        { label: '-ir', model: 'abrir' }
      ],
      rows: [
        { person: 'eu', forms: [f('fal', 'o'), f('com', 'o'), f('abr', 'o')] },
        { person: 'tu', highlightDialects: ['pt-PT'], forms: [f('fal', 'as'), f('com', 'es'), f('abr', 'es')] },
        { person: 'você / ele', highlightDialects: ['pt-BR'], forms: [f('fal', 'a'), f('com', 'e'), f('abr', 'e')] },
        { person: 'nós', forms: [f('fal', 'amos'), f('com', 'emos'), f('abr', 'imos')] },
        { person: 'vocês / eles', forms: [f('fal', 'am'), f('com', 'em'), f('abr', 'em')] }
      ]
    },
    verbCheck: [
      { prompt: 'eu ___ português (falar)', options: ['falo', 'fala', 'falamos', 'falam'], correctIndex: 0, explanation: 'All regular verbs end in -o for eu.' },
      { prompt: 'você ___ pão (comer)', promptByDialect: { 'pt-PT': 'tu ___ pão (comer)' }, options: ['como', 'come', 'comemos', 'comem'], optionsByDialect: { 'pt-PT': ['como', 'comes', 'comemos', 'comem'] }, correctIndex: 1, explanation: 'Regular -er takes -e for você and -es for tu.' },
      { prompt: 'nós ___ a porta (abrir)', options: ['abrimos', 'abremos', 'abrem', 'abro'], correctIndex: 0, explanation: 'Regular -ir takes -imos for nós.' },
      { prompt: 'eles ___ muito (trabalhar)', options: ['trabalho', 'trabalha', 'trabalhamos', 'trabalham'], correctIndex: 3, explanation: 'Regular -ar ends in -am for vocês/eles.' }
    ]
  },
  {
    day: 5,
    shortTitle: 'People & Places',
    title: 'People, Family & Places',
    subtitle: 'Essential words for family, friends, and everyday destinations.',
    words: [
      { target: 'a pessoa', english: 'person' },
      { target: 'o homem', english: 'man' },
      { target: 'a mulher', english: 'woman' },
      { target: 'a criança', english: 'child' },
      { target: 'o amigo', english: 'friend' },
      { target: 'a família', english: 'family' },
      { target: 'a mãe', english: 'mother' },
      { target: 'o pai', english: 'father' },
      { target: 'o irmão', english: 'brother' },
      { target: 'a irmã', english: 'sister' },
      { target: 'a casa', english: 'house / home' },
      { target: 'o trabalho', english: 'work' },
      { target: 'a loja', english: 'store' },
      { target: 'o restaurante', english: 'restaurant' },
      { target: 'a rua', english: 'street' },
      { target: 'a cidade', english: 'city' },
      { target: 'o banheiro', targetByDialect: { 'pt-PT': 'a casa de banho', 'pt-BR': 'o banheiro' }, english: 'bathroom' },
      { target: 'o quarto', english: 'room' },
      { target: 'o hospital', english: 'hospital' },
      { target: 'o aeroporto', english: 'airport' }
    ],
    chart: {
      title: 'Want & Can — querer & poder (Present)',
      subtitle: 'Pair with any infinitive: quero comer (I want to eat), posso ir (I can go).',
      columns: [
        { label: 'querer', model: 'to want' },
        { label: 'poder', model: 'can' }
      ],
      rows: [
        { person: 'eu', forms: [f('quer', 'o'), f('poss', 'o')] },
        { person: 'tu', highlightDialects: ['pt-PT'], forms: [f('quer', 'es'), f('pod', 'es')] },
        { person: 'você / ele', highlightDialects: ['pt-BR'], forms: [f('qu', 'er'), f('pod', 'e')] },
        { person: 'nós', forms: [f('quer', 'emos'), f('pod', 'emos')] },
        { person: 'vocês / eles', forms: [f('quer', 'em'), f('pod', 'em')] }
      ]
    },
    verbCheck: [
      { prompt: 'eu ___ café, por favor (querer)', options: ['quero', 'quer', 'queremos', 'querem'], correctIndex: 0, explanation: 'eu quero = I want.' },
      { prompt: 'eu ___ ajudar (poder)', options: ['pode', 'posso', 'podemos', 'podem'], correctIndex: 1, explanation: 'eu posso = I can.' },
      { prompt: 'nós ___ ir amanhã (poder)', options: ['podem', 'posso', 'podemos', 'pode'], correctIndex: 2, explanation: 'nós podemos = we can.' },
      { prompt: 'eles ___ falar (querer)', options: ['quer', 'queremos', 'quero', 'querem'], correctIndex: 3, explanation: 'eles querem = they want.' }
    ]
  },
  {
    day: 6,
    shortTitle: 'Everyday Nouns',
    title: 'Everyday Nouns',
    subtitle: '20 everyday things you will see, order, and ask for.',
    words: [
      { target: 'a água', english: 'water' },
      { target: 'o café', english: 'coffee' },
      { target: 'o pão', english: 'bread' },
      { target: 'a comida', english: 'food' },
      { target: 'o dinheiro', english: 'money' },
      { target: 'o celular', targetByDialect: { 'pt-PT': 'o telemóvel', 'pt-BR': 'o celular' }, english: 'phone' },
      { target: 'o livro', english: 'book' },
      { target: 'o carro', english: 'car' },
      { target: 'a porta', english: 'door' },
      { target: 'a mesa', english: 'table' },
      { target: 'a cadeira', english: 'chair' },
      { target: 'a cama', english: 'bed' },
      { target: 'a roupa', english: 'clothes' },
      { target: 'a chave', english: 'key' },
      { target: 'a bolsa', targetByDialect: { 'pt-PT': 'o saco', 'pt-BR': 'a bolsa' }, english: 'bag' },
      { target: 'a hora', english: 'hour / time' },
      { target: 'o nome', english: 'name' },
      { target: 'o idioma', english: 'language' },
      { target: 'o problema', english: 'problem' },
      { target: 'a ajuda', english: 'help' }
    ],
    chart: {
      title: 'To Do / Make — fazer (Present)',
      subtitle: 'Watch eu faço and você/ele faz — the rest are regular.',
      columns: [{ label: 'fazer', model: 'to do / make' }],
      rows: [
        { person: 'eu', forms: [f('faç', 'o')] },
        { person: 'tu', highlightDialects: ['pt-PT'], forms: [f('faz', 'es')] },
        { person: 'você / ele', highlightDialects: ['pt-BR'], forms: [f('f', 'az')] },
        { person: 'nós', forms: [f('faz', 'emos')] },
        { person: 'vocês / eles', forms: [f('faz', 'em')] }
      ]
    },
    verbCheck: [
      { prompt: 'eu ___ o café (fazer)', options: ['faço', 'fazes', 'faz', 'fazem'], correctIndex: 0, explanation: 'eu faço = I make / I do.' },
      { prompt: 'o que você ___ hoje? (fazer)', promptByDialect: { 'pt-PT': 'o que tu ___ hoje? (fazer)' }, options: ['faço', 'faz', 'fazemos', 'fazem'], optionsByDialect: { 'pt-PT': ['faço', 'fazes', 'fazemos', 'fazem'] }, correctIndex: 1, explanation: 'você faz (BR) / tu fazes (PT).' },
      { prompt: 'nós ___ comida (fazer)', options: ['faz', 'fazem', 'fazemos', 'faço'], correctIndex: 2, explanation: 'nós fazemos = we make.' },
      { prompt: 'eles ___ muito trabalho (fazer)', options: ['faço', 'faz', 'fazemos', 'fazem'], correctIndex: 3, explanation: 'eles fazem = they do.' }
    ]
  },
  {
    day: 7,
    shortTitle: 'Adjectives',
    title: 'Essential Adjectives & Wrap-Up',
    subtitle: 'Core opposite adjectives plus a quick Days 1–7 check to unlock your 4 daily tasks.',
    words: [
      { target: 'bom', english: 'good' },
      { target: 'ruim', targetByDialect: { 'pt-PT': 'mau', 'pt-BR': 'ruim' }, english: 'bad' },
      { target: 'grande', english: 'big' },
      { target: 'pequeno', english: 'small' },
      { target: 'quente', english: 'hot' },
      { target: 'frio', english: 'cold' },
      { target: 'novo', english: 'new' },
      { target: 'velho', english: 'old' },
      { target: 'fácil', english: 'easy' },
      { target: 'difícil', english: 'hard / difficult' },
      { target: 'rápido', english: 'fast' },
      { target: 'lento', english: 'slow' },
      { target: 'feliz', english: 'happy' },
      { target: 'cansado', english: 'tired' },
      { target: 'aberto', english: 'open' },
      { target: 'fechado', english: 'closed' },
      { target: 'muito', english: 'much / a lot' },
      { target: 'pouco', english: 'little / a few' }
    ],
    chart: {
      title: 'Core Present-Tense Recap',
      subtitle: 'Your four powerhouse verbs side by side — tap any form to hear it.',
      columns: [
        { label: 'ser' },
        { label: 'ter' },
        { label: 'ir' },
        { label: 'fazer' }
      ],
      rows: [
        { person: 'eu', forms: [f('', 'sou'), f('tenh', 'o'), f('v', 'ou'), f('faç', 'o')] },
        { person: 'tu', highlightDialects: ['pt-PT'], forms: [f('', 'és'), f('t', 'ens'), f('v', 'ais'), f('faz', 'es')] },
        { person: 'você / ele', highlightDialects: ['pt-BR'], forms: [f('', 'é'), f('t', 'em'), f('v', 'ai'), f('f', 'az')] },
        { person: 'nós', forms: [f('s', 'omos'), f('t', 'emos'), f('v', 'amos'), f('faz', 'emos')] },
        { person: 'vocês / eles', forms: [f('', 'são'), f('t', 'êm'), f('v', 'ão'), f('faz', 'em')] }
      ]
    },
    verbCheck: [
      { prompt: 'Day 1 recap — eu ___ estudante (ser)', options: ['sou', 'estou', 'tenho', 'vou'], correctIndex: 0, explanation: 'Use ser (eu sou) for identity.' },
      { prompt: 'Day 2 recap — nós ___ dez minutos (ter)', options: ['somos', 'vamos', 'temos', 'fazemos'], correctIndex: 2, explanation: 'nós temos = we have.' },
      { prompt: 'Day 3 recap — ___ fica o restaurante? ("Where")', options: ['quando', 'onde', 'quem', 'como'], correctIndex: 1, explanation: 'onde = where.' },
      { prompt: 'Day 4 recap — ela ___ português (falar)', options: ['falo', 'falamos', 'fala', 'falam'], correctIndex: 2, explanation: 'Regular -ar takes -a for você/ele/ela.' },
      { prompt: 'Day 5 recap — eu ___ água, por favor (querer)', options: ['quero', 'posso', 'faço', 'vou'], correctIndex: 0, explanation: 'eu quero = I want.' },
      { prompt: 'Day 6–7 recap — o café está ___ ("hot")', options: ['frio', 'lento', 'fechado', 'quente'], correctIndex: 3, explanation: 'quente = hot.' }
    ]
  }
];

/* ============================================================================
 * GERMAN (de-DE) — 7 Days · ~143 core words (with der/die/das) + present charts
 * ============================================================================ */
const DE_DAYS: FoundationsDay[] = [
  {
    day: 1,
    shortTitle: 'Greetings',
    title: 'Greetings, Pronouns & "To Be"',
    subtitle: 'Polite essentials, German pronouns, and sein (to be).',
    words: [
      { target: 'hallo', english: 'hello' },
      { target: 'tschüss', english: 'goodbye' },
      { target: 'guten Morgen', english: 'good morning' },
      { target: 'gute Nacht', english: 'good night' },
      { target: 'bitte', english: 'please' },
      { target: 'danke', english: 'thank you' },
      { target: 'ja', english: 'yes' },
      { target: 'nein', english: 'no' },
      { target: 'Entschuldigung', english: 'excuse me' },
      { target: 'es tut mir leid', english: 'sorry' },
      { target: 'ich', english: 'I', note: 'pronoun' },
      { target: 'du', english: 'you (informal)', note: 'singular' },
      { target: 'Sie', english: 'you (formal)', note: 'capitalized' },
      { target: 'er', english: 'he', note: 'pronoun' },
      { target: 'sie', english: 'she / they', note: 'pronoun' },
      { target: 'es', english: 'it', note: 'pronoun' },
      { target: 'wir', english: 'we', note: 'pronoun' },
      { target: 'ihr', english: 'you all (informal)', note: 'plural' }
    ],
    chart: {
      title: 'To Be — sein (Präsens)',
      subtitle: 'German uses a single verb, sein, for both identity and location/feelings.',
      columns: [{ label: 'sein', model: 'to be' }],
      rows: [
        { person: 'ich', forms: [f('', 'bin')] },
        { person: 'du', forms: [f('b', 'ist')] },
        { person: 'er / sie / es', forms: [f('', 'ist')] },
        { person: 'wir', forms: [f('', 'sind')] },
        { person: 'ihr', forms: [f('s', 'eid')] },
        { person: 'sie / Sie', forms: [f('', 'sind')] }
      ]
    },
    verbCheck: [
      { prompt: 'ich ___ hier (sein)', options: ['bin', 'bist', 'ist', 'sind'], correctIndex: 0, explanation: 'ich bin = I am.' },
      { prompt: 'du ___ müde (sein)', options: ['bin', 'bist', 'ist', 'seid'], correctIndex: 1, explanation: 'du bist = you are.' },
      { prompt: 'wir ___ Freunde (sein)', options: ['ist', 'seid', 'sind', 'bin'], correctIndex: 2, explanation: 'wir sind = we are.' },
      { prompt: 'ihr ___ schnell (sein)', options: ['bin', 'bist', 'sind', 'seid'], correctIndex: 3, explanation: 'ihr seid = you all are.' }
    ]
  },
  {
    day: 2,
    shortTitle: 'Numbers',
    title: 'Numbers & Core Connectors',
    subtitle: 'Counting 0–100 plus the connectors that build real German sentences.',
    words: [
      { target: 'null', english: '0 (zero)' },
      { target: 'eins', english: '1 (one)' },
      { target: 'zwei', english: '2 (two)' },
      { target: 'drei', english: '3 (three)' },
      { target: 'vier', english: '4 (four)' },
      { target: 'fünf', english: '5 (five)' },
      { target: 'sechs', english: '6 (six)' },
      { target: 'sieben', english: '7 (seven)' },
      { target: 'acht', english: '8 (eight)' },
      { target: 'neun', english: '9 (nine)' },
      { target: 'zehn', english: '10 (ten)' },
      { target: 'zwanzig', english: '20 (twenty)' },
      { target: 'hundert', english: '100 (one hundred)' },
      { target: 'und', english: 'and' },
      { target: 'oder', english: 'or' },
      { target: 'aber', english: 'but' },
      { target: 'weil', english: 'because' },
      { target: 'mit', english: 'with' },
      { target: 'ohne', english: 'without' },
      { target: 'hier', english: 'here' },
      { target: 'dort', english: 'there' },
      { target: 'jetzt', english: 'now' },
      { target: 'heute', english: 'today' },
      { target: 'morgen', english: 'tomorrow' },
      { target: 'gestern', english: 'yesterday' }
    ],
    extraStrip: {
      label: 'More numbers (11–90) — tap to hear',
      items: [
        { target: 'elf', english: '11' },
        { target: 'zwölf', english: '12' },
        { target: 'dreizehn', english: '13' },
        { target: 'vierzehn', english: '14' },
        { target: 'fünfzehn', english: '15' },
        { target: 'sechzehn', english: '16' },
        { target: 'siebzehn', english: '17' },
        { target: 'achtzehn', english: '18' },
        { target: 'neunzehn', english: '19' },
        { target: 'dreißig', english: '30' },
        { target: 'vierzig', english: '40' },
        { target: 'fünfzig', english: '50' },
        { target: 'sechzig', english: '60' },
        { target: 'siebzig', english: '70' },
        { target: 'achtzig', english: '80' },
        { target: 'neunzig', english: '90' }
      ]
    },
    chart: {
      title: 'To Have — haben (Präsens)',
      subtitle: 'Notice du hast and er/sie/es hat drop the "b" — all other forms keep it.',
      columns: [{ label: 'haben', model: 'to have' }],
      rows: [
        { person: 'ich', forms: [f('hab', 'e')] },
        { person: 'du', forms: [f('ha', 'st')] },
        { person: 'er / sie / es', forms: [f('ha', 't')] },
        { person: 'wir', forms: [f('hab', 'en')] },
        { person: 'ihr', forms: [f('hab', 't')] },
        { person: 'sie / Sie', forms: [f('hab', 'en')] }
      ]
    },
    verbCheck: [
      { prompt: 'ich ___ Zeit (haben)', options: ['habe', 'hast', 'hat', 'haben'], correctIndex: 0, explanation: 'ich habe = I have.' },
      { prompt: 'du ___ ein Buch (haben)', options: ['habe', 'hast', 'hat', 'habt'], correctIndex: 1, explanation: 'du hast drops the b.' },
      { prompt: 'er ___ Kaffee (haben)', options: ['habe', 'hast', 'hat', 'haben'], correctIndex: 2, explanation: 'er/sie/es hat = has.' },
      { prompt: 'wir ___ ein Auto (haben)', options: ['habe', 'hast', 'habt', 'haben'], correctIndex: 3, explanation: 'wir haben = we have.' }
    ]
  },
  {
    day: 3,
    shortTitle: 'Days & Time',
    title: 'Days, Time & Question Words',
    subtitle: 'Days of the week, time nouns with articles, and German W-questions.',
    words: [
      { target: 'Montag', english: 'Monday' },
      { target: 'Dienstag', english: 'Tuesday' },
      { target: 'Mittwoch', english: 'Wednesday' },
      { target: 'Donnerstag', english: 'Thursday' },
      { target: 'Freitag', english: 'Friday' },
      { target: 'Samstag', english: 'Saturday' },
      { target: 'Sonntag', english: 'Sunday' },
      { target: 'der Morgen', english: 'morning' },
      { target: 'der Nachmittag', english: 'afternoon' },
      { target: 'die Nacht', english: 'night' },
      { target: 'die Woche', english: 'week' },
      { target: 'der Monat', english: 'month' },
      { target: 'das Jahr', english: 'year' },
      { target: 'wer', english: 'who' },
      { target: 'was', english: 'what' },
      { target: 'wo', english: 'where' },
      { target: 'wann', english: 'when' },
      { target: 'warum', english: 'why' },
      { target: 'wie', english: 'how' },
      { target: 'wie viel', english: 'how much' },
      { target: 'welcher', english: 'which' },
      { target: 'wie viele', english: 'how many' }
    ],
    chart: {
      title: 'To Go — gehen (Präsens)',
      subtitle: 'gehen is 100% regular — a great preview of standard German endings.',
      columns: [{ label: 'gehen', model: 'to go' }],
      rows: [
        { person: 'ich', forms: [f('geh', 'e')] },
        { person: 'du', forms: [f('geh', 'st')] },
        { person: 'er / sie / es', forms: [f('geh', 't')] },
        { person: 'wir', forms: [f('geh', 'en')] },
        { person: 'ihr', forms: [f('geh', 't')] },
        { person: 'sie / Sie', forms: [f('geh', 'en')] }
      ]
    },
    verbCheck: [
      { prompt: 'ich ___ nach Hause (gehen)', options: ['gehe', 'gehst', 'geht', 'gehen'], correctIndex: 0, explanation: 'ich gehe = I go.' },
      { prompt: 'wohin ___ du heute? (gehen)', options: ['gehe', 'gehst', 'geht', 'gehen'], correctIndex: 1, explanation: 'du gehst = you go.' },
      { prompt: 'er ___ am Montag (gehen)', options: ['gehe', 'gehst', 'geht', 'gehen'], correctIndex: 2, explanation: 'er/sie/es geht = goes.' },
      { prompt: 'wir ___ ins Restaurant (gehen)', options: ['gehe', 'gehst', 'geht', 'gehen'], correctIndex: 3, explanation: 'wir gehen = we go.' }
    ]
  },
  {
    day: 4,
    shortTitle: 'Top Verbs',
    title: 'Top 20 Verbs & Regular Endings',
    subtitle: '20 essential German verbs and the universal -e / -st / -t / -en endings.',
    words: [
      { target: 'haben', english: 'to have' },
      { target: 'machen', english: 'to do / make' },
      { target: 'gehen', english: 'to go' },
      { target: 'wollen', english: 'to want' },
      { target: 'können', english: 'can / to be able' },
      { target: 'brauchen', english: 'to need' },
      { target: 'wissen', english: 'to know (facts)' },
      { target: 'sprechen', english: 'to speak' },
      { target: 'essen', english: 'to eat' },
      { target: 'trinken', english: 'to drink' },
      { target: 'wohnen', english: 'to live' },
      { target: 'arbeiten', english: 'to work' },
      { target: 'sehen', english: 'to see' },
      { target: 'hören', english: 'to hear' },
      { target: 'geben', english: 'to give' },
      { target: 'nehmen', english: 'to take' },
      { target: 'kommen', english: 'to come' },
      { target: 'denken', english: 'to think' },
      { target: 'mögen', english: 'to like' },
      { target: 'verstehen', english: 'to understand' }
    ],
    chart: {
      title: 'Regular Present-Tense Endings (-en)',
      subtitle: 'Drop -en and add -e, -st, -t, -en, -t, -en.',
      columns: [
        { label: 'wohnen', model: 'to live' },
        { label: 'trinken', model: 'to drink' }
      ],
      rows: [
        { person: 'ich', forms: [f('wohn', 'e'), f('trink', 'e')] },
        { person: 'du', forms: [f('wohn', 'st'), f('trink', 'st')] },
        { person: 'er / sie / es', forms: [f('wohn', 't'), f('trink', 't')] },
        { person: 'wir', forms: [f('wohn', 'en'), f('trink', 'en')] },
        { person: 'ihr', forms: [f('wohn', 't'), f('trink', 't')] },
        { person: 'sie / Sie', forms: [f('wohn', 'en'), f('trink', 'en')] }
      ]
    },
    verbCheck: [
      { prompt: 'ich ___ hier (wohnen)', options: ['wohne', 'wohnst', 'wohnt', 'wohnen'], correctIndex: 0, explanation: 'Regular ich always ends in -e.' },
      { prompt: 'du ___ Wasser (trinken)', options: ['trinke', 'trinkst', 'trinkt', 'trinken'], correctIndex: 1, explanation: 'Regular du always ends in -st.' },
      { prompt: 'sie ___ gut (verstehen)', options: ['verstehe', 'verstehst', 'versteht', 'verstehen'], correctIndex: 2, explanation: 'er/sie/es ends in -t.' },
      { prompt: 'wir ___ morgen (kommen)', options: ['komme', 'kommst', 'kommt', 'kommen'], correctIndex: 3, explanation: 'wir matches the infinitive (-en).' }
    ]
  },
  {
    day: 5,
    shortTitle: 'People & Places',
    title: 'People, Family & Places',
    subtitle: 'Learn every noun with its article (der / die / das) from Day 1.',
    words: [
      { target: 'die Person', english: 'person' },
      { target: 'der Mann', english: 'man' },
      { target: 'die Frau', english: 'woman' },
      { target: 'das Kind', english: 'child' },
      { target: 'der Freund', english: 'friend' },
      { target: 'die Familie', english: 'family' },
      { target: 'die Mutter', english: 'mother' },
      { target: 'der Vater', english: 'father' },
      { target: 'der Bruder', english: 'brother' },
      { target: 'die Schwester', english: 'sister' },
      { target: 'das Haus', english: 'house / home' },
      { target: 'die Arbeit', english: 'work' },
      { target: 'das Geschäft', english: 'store' },
      { target: 'das Restaurant', english: 'restaurant' },
      { target: 'die Straße', english: 'street' },
      { target: 'die Stadt', english: 'city' },
      { target: 'das Badezimmer', english: 'bathroom' },
      { target: 'das Zimmer', english: 'room' },
      { target: 'das Krankenhaus', english: 'hospital' },
      { target: 'der Flughafen', english: 'airport' }
    ],
    chart: {
      title: 'Want & Can — wollen & können (Präsens)',
      subtitle: 'Modal verbs put the second verb at the end: Ich kann Deutsch sprechen.',
      columns: [
        { label: 'wollen', model: 'to want' },
        { label: 'können', model: 'can' }
      ],
      rows: [
        { person: 'ich', forms: [f('', 'will'), f('', 'kann')] },
        { person: 'du', forms: [f('will', 'st'), f('kann', 'st')] },
        { person: 'er / sie / es', forms: [f('', 'will'), f('', 'kann')] },
        { person: 'wir', forms: [f('woll', 'en'), f('könn', 'en')] },
        { person: 'ihr', forms: [f('woll', 't'), f('könn', 't')] },
        { person: 'sie / Sie', forms: [f('woll', 'en'), f('könn', 'en')] }
      ]
    },
    verbCheck: [
      { prompt: 'ich ___ Kaffee trinken (wollen)', options: ['will', 'willst', 'wollt', 'wollen'], correctIndex: 0, explanation: 'Modal ich and er/sie/es share the same stem with no ending (will).' },
      { prompt: '___ du mir helfen? (können)', options: ['kann', 'kannst', 'könnt', 'können'], correctIndex: 1, explanation: 'du kannst = can you.' },
      { prompt: 'er ___ gut sprechen (können)', options: ['kannst', 'könnt', 'kann', 'können'], correctIndex: 2, explanation: 'er/sie/es kann = he/she can.' },
      { prompt: 'wir ___ nach Hause gehen (wollen)', options: ['will', 'willst', 'wollt', 'wollen'], correctIndex: 3, explanation: 'wir wollen = we want.' }
    ]
  },
  {
    day: 6,
    shortTitle: 'Everyday Nouns',
    title: 'Everyday Nouns',
    subtitle: '20 everyday nouns with der / die / das articles baked in.',
    words: [
      { target: 'das Wasser', english: 'water' },
      { target: 'der Kaffee', english: 'coffee' },
      { target: 'das Brot', english: 'bread' },
      { target: 'das Essen', english: 'food' },
      { target: 'das Geld', english: 'money' },
      { target: 'das Handy', english: 'phone' },
      { target: 'das Buch', english: 'book' },
      { target: 'das Auto', english: 'car' },
      { target: 'die Tür', english: 'door' },
      { target: 'der Tisch', english: 'table' },
      { target: 'der Stuhl', english: 'chair' },
      { target: 'das Bett', english: 'bed' },
      { target: 'die Kleidung', english: 'clothes' },
      { target: 'der Schlüssel', english: 'key' },
      { target: 'die Tasche', english: 'bag' },
      { target: 'die Stunde', english: 'hour / time' },
      { target: 'der Name', english: 'name' },
      { target: 'die Sprache', english: 'language' },
      { target: 'das Problem', english: 'problem' },
      { target: 'die Hilfe', english: 'help' }
    ],
    chart: {
      title: 'To Do / Make — machen (Präsens)',
      subtitle: 'machen is completely regular — a workhorse verb for everyday German.',
      columns: [{ label: 'machen', model: 'to do / make' }],
      rows: [
        { person: 'ich', forms: [f('mach', 'e')] },
        { person: 'du', forms: [f('mach', 'st')] },
        { person: 'er / sie / es', forms: [f('mach', 't')] },
        { person: 'wir', forms: [f('mach', 'en')] },
        { person: 'ihr', forms: [f('mach', 't')] },
        { person: 'sie / Sie', forms: [f('mach', 'en')] }
      ]
    },
    verbCheck: [
      { prompt: 'ich ___ Kaffee (machen)', options: ['mache', 'machst', 'macht', 'machen'], correctIndex: 0, explanation: 'ich mache = I make.' },
      { prompt: 'was ___ du heute? (machen)', options: ['mache', 'machst', 'macht', 'machen'], correctIndex: 1, explanation: 'du machst = you do.' },
      { prompt: 'sie ___ das Essen (machen)', options: ['mache', 'machst', 'macht', 'machen'], correctIndex: 2, explanation: 'er/sie/es macht = makes.' },
      { prompt: 'wir ___ eine Pause (machen)', options: ['mache', 'machst', 'macht', 'machen'], correctIndex: 3, explanation: 'wir machen = we make/take.' }
    ]
  },
  {
    day: 7,
    shortTitle: 'Adjectives',
    title: 'Essential Adjectives & Wrap-Up',
    subtitle: 'Core opposite adjectives plus a quick Days 1–7 recap to unlock your 4 daily tasks.',
    words: [
      { target: 'gut', english: 'good' },
      { target: 'schlecht', english: 'bad' },
      { target: 'groß', english: 'big' },
      { target: 'klein', english: 'small' },
      { target: 'heiß', english: 'hot' },
      { target: 'kalt', english: 'cold' },
      { target: 'neu', english: 'new' },
      { target: 'alt', english: 'old' },
      { target: 'einfach', english: 'easy' },
      { target: 'schwierig', english: 'hard / difficult' },
      { target: 'schnell', english: 'fast' },
      { target: 'langsam', english: 'slow' },
      { target: 'glücklich', english: 'happy' },
      { target: 'müde', english: 'tired' },
      { target: 'offen', english: 'open' },
      { target: 'geschlossen', english: 'closed' },
      { target: 'viel', english: 'much / a lot' },
      { target: 'wenig', english: 'little / a few' }
    ],
    chart: {
      title: 'Core Present-Tense Recap',
      subtitle: 'Your four powerhouse verbs side by side — tap any form to hear it.',
      columns: [
        { label: 'sein' },
        { label: 'haben' },
        { label: 'gehen' },
        { label: 'machen' }
      ],
      rows: [
        { person: 'ich', forms: [f('', 'bin'), f('hab', 'e'), f('geh', 'e'), f('mach', 'e')] },
        { person: 'du', forms: [f('b', 'ist'), f('ha', 'st'), f('geh', 'st'), f('mach', 'st')] },
        { person: 'er / sie', forms: [f('', 'ist'), f('ha', 't'), f('geh', 't'), f('mach', 't')] },
        { person: 'wir', forms: [f('', 'sind'), f('hab', 'en'), f('geh', 'en'), f('mach', 'en')] },
        { person: 'ihr', forms: [f('s', 'eid'), f('hab', 't'), f('geh', 't'), f('mach', 't')] }
      ]
    },
    verbCheck: [
      { prompt: 'Day 1 recap — ich ___ hier (sein)', options: ['bin', 'habe', 'gehe', 'mache'], correctIndex: 0, explanation: 'ich bin = I am.' },
      { prompt: 'Day 2 recap — du ___ zehn Minuten (haben)', options: ['bist', 'gehst', 'hast', 'machst'], correctIndex: 2, explanation: 'du hast = you have.' },
      { prompt: 'Day 3 recap — ___ ist das Restaurant? ("Where")', options: ['wann', 'wo', 'wer', 'wie'], correctIndex: 1, explanation: 'wo = where.' },
      { prompt: 'Day 4 recap — er ___ hier (wohnen)', options: ['wohne', 'wohnst', 'wohnt', 'wohnen'], correctIndex: 2, explanation: 'er/sie/es ends in -t.' },
      { prompt: 'Day 5 recap — ich ___ Wasser trinken (wollen)', options: ['will', 'kann', 'mache', 'gehe'], correctIndex: 0, explanation: 'ich will = I want.' },
      { prompt: 'Day 6–7 recap — der Kaffee ist ___ ("hot")', options: ['kalt', 'langsam', 'geschlossen', 'heiß'], correctIndex: 3, explanation: 'heiß = hot.' }
    ]
  }
];


/* ============================================================================
 * FRENCH (fr-FR & fr-CA) — 7 Days · 142 core words + present-tense charts
 * ============================================================================ */
const FR_DAYS: FoundationsDay[] = [
  {
    day: 1,
    shortTitle: 'Greetings',
    title: 'Greetings, Pronouns & "To Be"',
    subtitle: 'Essential French politeness, subject pronouns, and être (to be).',
    words: [
      { target: 'bonjour', english: 'hello / good day' },
      { target: 'salut', english: 'hi / bye (informal)' },
      { target: 'au revoir', english: 'goodbye' },
      { target: 'bonsoir', english: 'good evening' },
      { target: 'bonne nuit', english: 'good night' },
      { target: "s'il vous plaît", english: 'please (formal)' },
      { target: 'merci', english: 'thank you' },
      { target: 'de rien', english: "you're welcome", targetByDialect: { 'fr-CA': 'bienvenue' }, noteByDialect: { 'fr-FR': 'standard in France', 'fr-CA': 'very common in Québec' } },
      { target: 'oui', english: 'yes' },
      { target: 'non', english: 'no' },
      { target: 'excusez-moi', english: 'excuse me' },
      { target: 'pardon', english: 'sorry / pardon me' },
      { target: 'je', english: 'I', note: 'j’ before a vowel' },
      { target: 'tu', english: 'you (informal)', note: 'singular' },
      { target: 'il', english: 'he / it (masc.)', note: 'pronoun' },
      { target: 'elle', english: 'she / it (fem.)', note: 'pronoun' },
      { target: 'on', english: 'we / one (everyday)', note: 'very common for "we"' },
      { target: 'nous', english: 'we', note: 'pronoun' },
      { target: 'vous', english: 'you (formal / plural)', note: 'polite or plural' },
      { target: 'ils / elles', english: 'they (m. / f.)', audio: 'ils' }
    ],
    chart: {
      title: 'To Be — être (Present)',
      subtitle: 'The #1 French verb: identity, professions, nationalities, and feelings.',
      dialectNote: {
        'fr-FR': 'In everyday speech, "on est" is used constantly instead of "nous sommes".',
        'fr-CA': 'In Québec, "on est" is almost universal in casual conversation.'
      },
      columns: [{ label: 'être', model: 'to be' }],
      rows: [
        { person: 'je', forms: [f('', 'suis', 'je suis')] },
        { person: 'tu', forms: [f('', 'es', 'tu es')] },
        { person: 'il / elle / on', forms: [f('', 'est', 'il est')] },
        { person: 'nous', forms: [f('', 'sommes', 'nous sommes')] },
        { person: 'vous', forms: [f('', 'êtes', 'vous êtes')] },
        { person: 'ils / elles', forms: [f('', 'sont', 'ils sont')] }
      ]
    },
    verbCheck: [
      {
        prompt: 'je ___ prêt ("I am ready")',
        options: ['suis', 'es', 'est', 'sommes'],
        correctIndex: 0,
        explanation: 'je suis = I am.'
      },
      {
        prompt: 'vous ___ à Paris ? ("Are you in Paris?")',
        options: ['es', 'est', 'êtes', 'sont'],
        correctIndex: 2,
        explanation: 'vous êtes = you are (formal or plural).'
      },
      {
        prompt: 'nous ___ amis ("we are friends")',
        options: ['sont', 'sommes', 'êtes', 'suis'],
        correctIndex: 1,
        explanation: 'nous sommes = we are (or casually: on est).'
      },
      {
        prompt: 'ils ___ contents ("they are happy")',
        options: ['est', 'sommes', 'êtes', 'sont'],
        correctIndex: 3,
        explanation: 'ils sont = they are.'
      }
    ]
  },
  {
    day: 2,
    shortTitle: 'Numbers',
    title: 'Numbers & Core Connectors',
    subtitle: 'Counting 0–100 (including 70, 80, 90) plus essential glue words.',
    words: [
      { target: 'zéro', english: '0 (zero)' },
      { target: 'un', english: '1 (one)' },
      { target: 'deux', english: '2 (two)' },
      { target: 'trois', english: '3 (three)' },
      { target: 'quatre', english: '4 (four)' },
      { target: 'cinq', english: '5 (five)' },
      { target: 'six', english: '6 (six)' },
      { target: 'sept', english: '7 (seven)' },
      { target: 'huit', english: '8 (eight)' },
      { target: 'neuf', english: '9 (nine)' },
      { target: 'dix', english: '10 (ten)' },
      { target: 'vingt', english: '20 (twenty)' },
      { target: 'cent', english: '100 (one hundred)' },
      { target: 'et', english: 'and' },
      { target: 'ou', english: 'or' },
      { target: 'mais', english: 'but' },
      { target: 'parce que', english: 'because' },
      { target: 'avec', english: 'with' },
      { target: 'sans', english: 'without' },
      { target: 'ici', english: 'here' },
      { target: 'là-bas', english: 'over there' },
      { target: 'maintenant', english: 'now' },
      { target: "aujourd'hui", english: 'today' },
      { target: 'demain', english: 'tomorrow' },
      { target: 'hier', english: 'yesterday' }
    ],
    extraStrip: {
      label: 'More numbers (11–90) — tap to hear',
      items: [
        { target: 'onze', english: '11' },
        { target: 'douze', english: '12' },
        { target: 'treize', english: '13' },
        { target: 'quatorze', english: '14' },
        { target: 'quinze', english: '15' },
        { target: 'seize', english: '16' },
        { target: 'dix-sept', english: '17' },
        { target: 'dix-huit', english: '18' },
        { target: 'dix-neuf', english: '19' },
        { target: 'trente', english: '30' },
        { target: 'quarante', english: '40' },
        { target: 'cinquante', english: '50' },
        { target: 'soixante', english: '60' },
        { target: 'soixante-dix', english: '70 (60+10)' },
        { target: 'quatre-vingts', english: '80 (4×20)' },
        { target: 'quatre-vingt-dix', english: '90 (4×20+10)' }
      ]
    },
    chart: {
      title: 'To Have — avoir (Present)',
      subtitle: 'Used for possession, age (j’ai 30 ans), hunger (j’ai faim), and past tense.',
      columns: [{ label: 'avoir', model: 'to have' }],
      rows: [
        { person: "j'", forms: [f('', 'ai', "j'ai")] },
        { person: 'tu', forms: [f('', 'as', 'tu as')] },
        { person: 'il / elle / on', forms: [f('', 'a', 'il a')] },
        { person: 'nous', forms: [f('av', 'ons', 'nous avons')] },
        { person: 'vous', forms: [f('av', 'ez', 'vous avez')] },
        { person: 'ils / elles', forms: [f('', 'ont', 'ils ont')] }
      ]
    },
    verbCheck: [
      {
        prompt: "j'___ deux billets (avoir)",
        options: ['ai', 'as', 'a', 'avons'],
        correctIndex: 0,
        explanation: "j'ai = I have."
      },
      {
        prompt: 'tu ___ faim ? ("Are you hungry?")',
        options: ['ai', 'as', 'avez', 'ont'],
        correctIndex: 1,
        explanation: 'French uses avoir for hunger: tu as faim.'
      },
      {
        prompt: 'nous ___ le temps (avoir)',
        options: ['avez', 'ont', 'avons', 'as'],
        correctIndex: 2,
        explanation: 'nous avons = we have.'
      },
      {
        prompt: 'How do you say 80 in standard French?',
        options: ['soixante-dix', 'quatre-vingts', 'quatre-vingt-dix', 'cinquante'],
        correctIndex: 1,
        explanation: 'quatre-vingts literally means "four twenties" (80).'
      }
    ]
  },
  {
    day: 3,
    shortTitle: 'Time',
    title: 'Days, Time & Question Words',
    subtitle: 'Talk about when things happen and ask clear questions right away.',
    words: [
      { target: 'lundi', english: 'Monday' },
      { target: 'mardi', english: 'Tuesday' },
      { target: 'mercredi', english: 'Wednesday' },
      { target: 'jeudi', english: 'Thursday' },
      { target: 'vendredi', english: 'Friday' },
      { target: 'samedi', english: 'Saturday' },
      { target: 'dimanche', english: 'Sunday' },
      { target: 'le matin', english: 'morning' },
      { target: "l'après-midi", english: 'afternoon' },
      { target: 'le soir', english: 'evening' },
      { target: 'la nuit', english: 'night' },
      { target: "l'heure", english: 'hour / time' },
      { target: 'la semaine', english: 'week' },
      { target: 'le mois', english: 'month' },
      { target: 'qui', english: 'who' },
      { target: 'que / quoi', english: 'what', audio: 'quoi' },
      { target: 'où', english: 'where' },
      { target: 'quand', english: 'when' },
      { target: 'pourquoi', english: 'why' },
      { target: 'comment', english: 'how' },
      { target: 'combien', english: 'how much / how many' }
    ],
    chart: {
      title: 'To Go & To Do — aller & faire',
      subtitle: 'aller + infinitive makes the near future (je vais manger). faire covers weather and activities.',
      columns: [
        { label: 'aller', model: 'to go' },
        { label: 'faire', model: 'to do / make' }
      ],
      rows: [
        { person: 'je', forms: [f('', 'vais', 'je vais'), f('fai', 's', 'je fais')] },
        { person: 'tu', forms: [f('', 'vas', 'tu vas'), f('fai', 's', 'tu fais')] },
        { person: 'il / elle / on', forms: [f('', 'va', 'il va'), f('fai', 't', 'il fait')] },
        { person: 'nous', forms: [f('all', 'ons', 'nous allons'), f('fais', 'ons', 'nous faisons')] },
        { person: 'vous', forms: [f('all', 'ez', 'vous allez'), f('fai', 'tes', 'vous faites')] },
        { person: 'ils / elles', forms: [f('', 'vont', 'ils vont'), f('', 'font', 'ils font')] }
      ]
    },
    verbCheck: [
      {
        prompt: 'je ___ à la boulangerie (aller)',
        options: ['vais', 'vas', 'va', 'allons'],
        correctIndex: 0,
        explanation: 'je vais = I go / I am going.'
      },
      {
        prompt: 'vous ___ du sport ? (faire)',
        options: ['fais', 'fait', 'faites', 'font'],
        correctIndex: 2,
        explanation: 'faire is irregular for vous: vous faites.'
      },
      {
        prompt: '___ est la gare ? ("Where is the train station?")',
        options: ['quand', 'où', 'qui', 'combien'],
        correctIndex: 1,
        explanation: 'où = where.'
      },
      {
        prompt: 'ils ___ voyager demain (aller)',
        options: ['va', 'allons', 'allez', 'vont'],
        correctIndex: 3,
        explanation: 'ils vont = they are going.'
      }
    ]
  },
  {
    day: 4,
    shortTitle: 'Verbs',
    title: '20 Essential Action Verbs',
    subtitle: 'The highest-frequency verbs plus the regular -er, -ir, and -re present pattern.',
    words: [
      { target: 'parler', english: 'to speak' },
      { target: 'manger', english: 'to eat' },
      { target: 'boire', english: 'to drink' },
      { target: 'travailler', english: 'to work' },
      { target: 'habiter', english: 'to live (reside)' },
      { target: 'aimer', english: 'to like / love' },
      { target: 'regarder', english: 'to watch / look at' },
      { target: 'écouter', english: 'to listen' },
      { target: 'acheter', english: 'to buy' },
      { target: 'trouver', english: 'to find' },
      { target: 'donner', english: 'to give' },
      { target: 'finir', english: 'to finish' },
      { target: 'choisir', english: 'to choose' },
      { target: 'attendre', english: 'to wait' },
      { target: 'vendre', english: 'to sell' },
      { target: 'lire', english: 'to read' },
      { target: 'écrire', english: 'to write' },
      { target: 'voir', english: 'to see' },
      { target: 'dormir', english: 'to sleep' },
      { target: 'partir', english: 'to leave' }
    ],
    chart: {
      title: 'Regular Present Tense (-er, -ir, -re)',
      subtitle: 'Over 80% of French verbs follow the -er pattern (parler). Note that -e, -es, -e, -ent are all silent!',
      columns: [
        { label: '-er', model: 'parler' },
        { label: '-ir', model: 'finir' },
        { label: '-re', model: 'vendre' }
      ],
      rows: [
        { person: 'je', forms: [f('parl', 'e', 'je parle'), f('fin', 'is', 'je finis'), f('vend', 's', 'je vends')] },
        { person: 'tu', forms: [f('parl', 'es', 'tu parles'), f('fin', 'is', 'tu finis'), f('vend', 's', 'tu vends')] },
        { person: 'il / elle / on', forms: [f('parl', 'e', 'il parle'), f('fin', 'it', 'il finit'), f('vend', '', 'il vend')] },
        { person: 'nous', forms: [f('parl', 'ons', 'nous parlons'), f('fin', 'issons', 'nous finissons'), f('vend', 'ons', 'nous vendons')] },
        { person: 'vous', forms: [f('parl', 'ez', 'vous parlez'), f('fin', 'issez', 'vous finissez'), f('vend', 'ez', 'vous vendez')] },
        { person: 'ils / elles', forms: [f('parl', 'ent', 'ils parlent'), f('fin', 'issent', 'ils finissent'), f('vend', 'ent', 'ils vendent')] }
      ]
    },
    verbCheck: [
      {
        prompt: 'nous ___ français (parler)',
        options: ['parle', 'parles', 'parlons', 'parlez'],
        correctIndex: 2,
        explanation: 'nous always takes -ons in regular present verbs.'
      },
      {
        prompt: 'elle ___ son travail (finir)',
        options: ['finis', 'finit', 'finissons', 'finissent'],
        correctIndex: 1,
        explanation: 'Regular -ir verbs take -it for il/elle/on.'
      },
      {
        prompt: 'vous ___ le train ? (attendre)',
        options: ['attends', 'attend', 'attendons', 'attendez'],
        correctIndex: 3,
        explanation: 'vous takes -ez: vous attendez.'
      },
      {
        prompt: 'ils ___ à Montréal (habiter)',
        options: ['habite', 'habites', 'habitons', 'habitent'],
        correctIndex: 3,
        explanation: 'ils/elles takes silent -ent: ils habitent.'
      }
    ]
  },
  {
    day: 5,
    shortTitle: 'People',
    title: 'People, Family & Places',
    subtitle: 'Learn every French noun with its article (le, la, or l’) from Day 1.',
    words: [
      { target: "l'ami", english: 'friend (m.)', note: 'l’amie (f.)' },
      { target: 'la famille', english: 'family' },
      { target: 'la mère', english: 'mother' },
      { target: 'le père', english: 'father' },
      { target: 'le frère', english: 'brother' },
      { target: 'la sœur', english: 'sister' },
      { target: "l'enfant", english: 'child' },
      { target: 'la femme', english: 'woman / wife' },
      { target: "l'homme", english: 'man' },
      { target: 'la maison', english: 'house / home' },
      { target: 'la rue', english: 'street' },
      { target: 'la ville', english: 'city' },
      { target: 'le restaurant', english: 'restaurant' },
      { target: 'la boulangerie', english: 'bakery' },
      { target: 'le magasin', english: 'store / shop' },
      { target: 'la gare', english: 'train station' },
      { target: "l'aéroport", english: 'airport' },
      { target: "l'hôtel", english: 'hotel' },
      { target: 'le bureau', english: 'office' },
      { target: "l'école", english: 'school' }
    ],
    chart: {
      title: 'Want & Can — vouloir & pouvoir',
      subtitle: 'Pair with any infinitive to order, ask permission, or express plans.',
      columns: [
        { label: 'vouloir', model: 'to want' },
        { label: 'pouvoir', model: 'can / to be able' }
      ],
      rows: [
        { person: 'je', forms: [f('veu', 'x', 'je veux'), f('peu', 'x', 'je peux')] },
        { person: 'tu', forms: [f('veu', 'x', 'tu veux'), f('peu', 'x', 'tu peux')] },
        { person: 'il / elle / on', forms: [f('veu', 't', 'il veut'), f('peu', 't', 'il peut')] },
        { person: 'nous', forms: [f('voul', 'ons', 'nous voulons'), f('pouv', 'ons', 'nous pouvons')] },
        { person: 'vous', forms: [f('voul', 'ez', 'vous voulez'), f('pouv', 'ez', 'vous pouvez')] },
        { person: 'ils / elles', forms: [f('veul', 'ent', 'ils veulent'), f('peuv', 'ent', 'ils peuvent')] }
      ]
    },
    verbCheck: [
      {
        prompt: 'je ___ apprendre le français (vouloir)',
        options: ['veux', 'veut', 'voulons', 'voulez'],
        correctIndex: 0,
        explanation: 'je veux = I want (polite: je voudrais).'
      },
      {
        prompt: '___-vous parler plus lentement ? (pouvoir)',
        options: ['peux', 'peut', 'pouvons', 'pouvez'],
        correctIndex: 3,
        explanation: 'Pouvez-vous... ? = Can you... ?'
      },
      {
        prompt: 'elle ___ venir ce soir (pouvoir)',
        options: ['peux', 'peut', 'pouvons', 'peuvent'],
        correctIndex: 1,
        explanation: 'il/elle peut = he/she can.'
      },
      {
        prompt: 'Which article goes before "hôtel" (silent h)?',
        options: ['le', 'la', "l'", 'des'],
        correctIndex: 2,
        explanation: "Before a vowel or silent h, le and la shorten to l': l'hôtel."
      }
    ]
  },
  {
    day: 6,
    shortTitle: 'Things',
    title: 'Everyday Objects, Food & Essentials',
    subtitle: '20 practical nouns you will use in cafés, transit, and daily life.',
    words: [
      { target: "l'eau", english: 'water' },
      { target: 'le café', english: 'coffee / café' },
      { target: 'le thé', english: 'tea' },
      { target: 'le pain', english: 'bread' },
      { target: 'le fromage', english: 'cheese' },
      { target: 'la nourriture', english: 'food' },
      { target: 'la table', english: 'table' },
      { target: "l'addition", english: 'the bill / check', targetByDialect: { 'fr-CA': 'la facture' }, noteByDialect: { 'fr-FR': 'used in restaurants in France', 'fr-CA': 'common in Québec' } },
      { target: "l'argent", english: 'money' },
      { target: 'la carte', english: 'card / menu' },
      { target: 'le billet', english: 'ticket' },
      { target: 'le passeport', english: 'passport' },
      { target: 'le téléphone', english: 'phone', targetByDialect: { 'fr-CA': 'le cellulaire' }, noteByDialect: { 'fr-FR': 'or le portable', 'fr-CA': 'Québec everyday word' } },
      { target: 'le livre', english: 'book' },
      { target: 'la clé', english: 'key' },
      { target: 'le sac', english: 'bag' },
      { target: 'la voiture', english: 'car', targetByDialect: { 'fr-CA': 'le char' }, noteByDialect: { 'fr-FR': 'standard French', 'fr-CA': 'informal Québec French' } },
      { target: 'le train', english: 'train' },
      { target: 'le temps', english: 'time / weather' },
      { target: 'le travail', english: 'work / job' }
    ],
    chart: {
      title: 'Come & Take — venir & prendre',
      subtitle: 'prendre is also used for ordering food/drinks (je prends un café) and taking transit.',
      columns: [
        { label: 'venir', model: 'to come' },
        { label: 'prendre', model: 'to take / order' }
      ],
      rows: [
        { person: 'je', forms: [f('vien', 's', 'je viens'), f('prend', 's', 'je prends')] },
        { person: 'tu', forms: [f('vien', 's', 'tu viens'), f('prend', 's', 'tu prends')] },
        { person: 'il / elle / on', forms: [f('vien', 't', 'il vient'), f('prend', '', 'il prend')] },
        { person: 'nous', forms: [f('ven', 'ons', 'nous venons'), f('pren', 'ons', 'nous prenons')] },
        { person: 'vous', forms: [f('ven', 'ez', 'vous venez'), f('pren', 'ez', 'vous prenez')] },
        { person: 'ils / elles', forms: [f('vienn', 'ent', 'ils viennent'), f('prenn', 'ent', 'ils prennent')] }
      ]
    },
    verbCheck: [
      {
        prompt: 'je ___ un croissant et un café (prendre)',
        options: ['prends', 'prend', 'prenons', 'prenez'],
        correctIndex: 0,
        explanation: 'je prends = I take / I will have.'
      },
      {
        prompt: 'ils ___ de Lyon (venir)',
        options: ['vient', 'venons', 'venez', 'viennent'],
        correctIndex: 3,
        explanation: 'venir doubles the n for ils/elles: ils viennent.'
      },
      {
        prompt: 'nous ___ le métro (prendre)',
        options: ['prends', 'prend', 'prenons', 'prennent'],
        correctIndex: 2,
        explanation: 'nous prenons = we take.'
      },
      {
        prompt: 'tu ___ avec nous ? (venir)',
        options: ['viens', 'vient', 'venons', 'viennent'],
        correctIndex: 0,
        explanation: 'tu viens = you come.'
      }
    ]
  },
  {
    day: 7,
    shortTitle: 'Describe',
    title: 'Core Adjectives & Week 1 Graduation',
    subtitle: 'Describe people, places, and things — then review all four anchor verbs.',
    words: [
      { target: 'bon / bonne', english: 'good', audio: 'bon' },
      { target: 'mauvais / mauvaise', english: 'bad', audio: 'mauvais' },
      { target: 'grand / grande', english: 'big / tall', audio: 'grand' },
      { target: 'petit / petite', english: 'small', audio: 'petit' },
      { target: 'nouveau / nouvelle', english: 'new', audio: 'nouveau' },
      { target: 'vieux / vieille', english: 'old', audio: 'vieux' },
      { target: 'chaud / chaude', english: 'hot / warm', audio: 'chaud' },
      { target: 'froid / froide', english: 'cold', audio: 'froid' },
      { target: 'rapide', english: 'fast' },
      { target: 'lent / lente', english: 'slow', audio: 'lent' },
      { target: 'facile', english: 'easy' },
      { target: 'difficile', english: 'difficult' },
      { target: 'ouvert / ouverte', english: 'open', audio: 'ouvert' },
      { target: 'fermé / fermée', english: 'closed', audio: 'fermé' },
      { target: 'cher / chère', english: 'expensive / dear', audio: 'cher' },
      { target: 'pas cher', english: 'inexpensive / cheap' },
      { target: 'très', english: 'very' },
      { target: 'beaucoup', english: 'a lot / much' },
      { target: 'un peu', english: 'a little' },
      { target: 'toujours', english: 'always / still' }
    ],
    chart: {
      title: 'Week 1 Anchor Verbs — Recap',
      subtitle: 'être, avoir, aller, and faire power the vast majority of French sentences.',
      columns: [
        { label: 'être', model: 'be' },
        { label: 'avoir', model: 'have' },
        { label: 'aller', model: 'go' },
        { label: 'faire', model: 'do' }
      ],
      rows: [
        { person: 'je / j’', forms: [f('', 'suis', 'je suis'), f('', 'ai', "j'ai"), f('', 'vais', 'je vais'), f('fai', 's', 'je fais')] },
        { person: 'tu', forms: [f('', 'es', 'tu es'), f('', 'as', 'tu as'), f('', 'vas', 'tu vas'), f('fai', 's', 'tu fais')] },
        { person: 'il / elle / on', forms: [f('', 'est', 'il est'), f('', 'a', 'il a'), f('', 'va', 'il va'), f('fai', 't', 'il fait')] },
        { person: 'nous', forms: [f('', 'sommes', 'nous sommes'), f('av', 'ons', 'nous avons'), f('all', 'ons', 'nous allons'), f('fais', 'ons', 'nous faisons')] },
        { person: 'vous', forms: [f('', 'êtes', 'vous êtes'), f('av', 'ez', 'vous avez'), f('all', 'ez', 'vous allez'), f('fai', 'tes', 'vous faites')] }
      ]
    },
    verbCheck: [
      { prompt: 'Day 1 recap — je ___ ici (être)', options: ['suis', 'ai', 'vais', 'fais'], correctIndex: 0, explanation: 'je suis = I am.' },
      { prompt: 'Day 2 recap — tu ___ dix minutes (avoir)', options: ['es', 'vas', 'as', 'fais'], correctIndex: 2, explanation: 'tu as = you have.' },
      { prompt: 'Day 3 recap — ___ est le restaurant ? ("Where")', options: ['quand', 'où', 'qui', 'comment'], correctIndex: 1, explanation: 'où = where.' },
      { prompt: 'Day 4 recap — il ___ ici (habiter)', options: ['habite', 'habites', 'habitons', 'habitez'], correctIndex: 0, explanation: 'il/elle ends in silent -e.' },
      { prompt: 'Day 5 recap — je ___ un café (vouloir)', options: ['veux', 'peux', 'fais', 'vais'], correctIndex: 0, explanation: 'je veux = I want.' },
      { prompt: 'Day 6–7 recap — le café est ___ ("hot")', options: ['froid', 'lent', 'fermé', 'chaud'], correctIndex: 3, explanation: 'chaud = hot.' }
    ]
  }
];

export const FOUNDATIONS_CURRICULUM: Partial<Record<LanguageId, FoundationsDay[]>> = {
  es: ES_DAYS,
  pt: PT_DAYS,
  de: DE_DAYS,
  fr: FR_DAYS,
  zh: ZH_DAYS
};

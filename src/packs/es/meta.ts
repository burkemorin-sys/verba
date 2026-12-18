import { LanguageMeta, PlacementQuestion } from '../../types';

export const spanishMeta: LanguageMeta = {
  id: 'es',
  name: 'Spanish',
  nativeName: 'Español',
  flag: '🇪🇸',
  accentColor: '#D96B38',
  accentSoftDark: 'rgba(217, 107, 56, 0.16)',
  accentSoftLight: 'rgba(217, 107, 56, 0.11)',
  scriptType: 'latin',
  defaultDialect: 'es-419',
  dialects: [
    {
      id: 'es-419',
      label: 'Latin America',
      shortLabel: 'LatAm',
      bcp47: 'es-MX',
      voicePrefs: ['es-MX', 'es-US', 'es-CO', 'es-AR', 'es-419'],
      note: 'Uses ustedes for plural "you", seseo (c/z pronounced like s), and Latin American vocabulary (carro, computadora, celular, jugo).'
    },
    {
      id: 'es-ES',
      label: 'Spain (Castilian)',
      shortLabel: 'Spain',
      bcp47: 'es-ES',
      voicePrefs: ['es-ES'],
      note: 'Includes vosotros for informal plural "you", distinción (c/z pronounced like th in think), and Spain vocabulary (coche, ordenador, móvil, zumo).'
    }
  ],
  specialChars: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'],
  phonetics: [
    {
      symbol: 'a · e · i · o · u',
      name: 'Pure, Crisp Vowels',
      guide: 'Spanish has 5 unchanging vowels—never glide them into English diphthongs. Keep them short, crisp, and clean.',
      examples: [
        { word: 'casa', meaning: 'house', note: 'ah (as in father)' },
        { word: 'mesa', meaning: 'table', note: 'eh (no "ay" glide)' },
        { word: 'vino', meaning: 'wine', note: 'ee (as in machine)' },
        { word: 'solo', meaning: 'alone', note: 'oh (no "ow" glide)' },
        { word: 'luna', meaning: 'moon', note: 'oo (as in flute)' }
      ]
    },
    {
      symbol: 'r vs. rr',
      name: 'Single Tap vs. Rolled Trill',
      guide: 'A single r between vowels is one quick tongue tap (like the "tt" in American "butter"). Double rr—or r at the start of a word—is a full trill.',
      examples: [
        { word: 'pero / perro', meaning: 'but / dog', note: 'tap vs. trill changes meaning' },
        { word: 'caro / carro', meaning: 'expensive / car', note: 'tap vs. trill' },
        { word: 'rojo', meaning: 'red', note: 'word-initial r is trilled' }
      ]
    },
    {
      symbol: 'ñ',
      name: 'Eñe (ny sound)',
      guide: 'Pronounced like the "ny" in "canyon" or "onion". Always distinct from plain n.',
      examples: [
        { word: 'mañana', meaning: 'tomorrow / morning' },
        { word: 'año', meaning: 'year', note: 'distinct from ano' },
        { word: 'español', meaning: 'Spanish' }
      ]
    },
    {
      symbol: 'j / ge / gi',
      name: 'Jota (breathy h / raspy kh)',
      guide: 'Like a strong English "h" in Latin America, and slightly raspier in the back of the throat in central/northern Spain.',
      examples: [
        { word: 'jugo', meaning: 'juice (LatAm)' },
        { word: 'gente', meaning: 'people' },
        { word: 'trabajo', meaning: 'work' }
      ]
    },
    {
      symbol: 'c (e/i) · z',
      name: 'Seseo (LatAm) vs. Distinción (Spain)',
      guide: 'Before e or i, c and z sound like "s" across Latin America (seseo), and like "th" in "think" in most of Spain (distinción).',
      examples: [
        { word: 'gracias', meaning: 'thank you', note: 'GRAH-syahs (LatAm) / GRAH-thyahs (Spain)' },
        { word: 'zapato', meaning: 'shoe' },
        { word: 'ciudad', meaning: 'city' }
      ]
    },
    {
      symbol: 'á é í ó ú',
      name: 'Stress & Written Accents',
      guide: 'Words ending in a vowel, n, or s stress the second-to-last syllable. Words ending in other consonants stress the last syllable. Any exception wears a written accent.',
      examples: [
        { word: 'hablo / habló', meaning: 'I speak / he spoke', note: 'stress shifts tense!' },
        { word: 'médico', meaning: 'doctor', note: 'accent marks third-from-last stress' },
        { word: 'café', meaning: 'coffee', note: 'breaks the vowel-ending rule' }
      ]
    }
  ]
};

export const spanishPlacement: PlacementQuestion[] = [
  {
    id: 'es-pl-1',
    level: 'A1',
    prompt: 'Choose the right verb: "María ___ médica y hoy ___ cansada."',
    options: ['es / está', 'está / es', 'es / es', 'está / está'],
    correctIndex: 0,
    explanation: 'Use ser (es) for professions/identity and estar (está) for temporary states like being tired.'
  },
  {
    id: 'es-pl-2',
    level: 'A1',
    prompt: 'How do you say "I like coffee" naturally in Spanish?',
    options: ['Yo gusto café.', 'Me gusta el café.', 'Me gustan café.', 'Soy gustando café.'],
    correctIndex: 1,
    explanation: 'Gustar literally means "to please": "el café" is the subject, so use "Me gusta el café."'
  },
  {
    id: 'es-pl-3',
    level: 'A2',
    prompt: 'Complete the past sentence: "Ayer ___ al médico, pero mientras ___ allí, empezó a llover."',
    options: ['fui / esperaba', 'iba / esperé', 'fui / esperé', 'iba / esperaba'],
    correctIndex: 0,
    explanation: 'Preterite (fui) marks the completed trip; imperfect (esperaba) sets the ongoing background action.'
  },
  {
    id: 'es-pl-4',
    level: 'A2',
    prompt: 'Pick por or para: "Estudio español ___ viajar a España, y practico ___ veinte minutos cada día."',
    options: ['para / por', 'por / para', 'para / para', 'por / por'],
    correctIndex: 0,
    explanation: 'Para expresses purpose/goal (in order to travel); por expresses duration of time (for 20 minutes).'
  },
  {
    id: 'es-pl-5',
    level: 'A2',
    prompt: 'Replace the objects: "Le di el libro a Ana" → "___ ___ di."',
    options: ['Se lo', 'Le lo', 'La le', 'Lo le'],
    correctIndex: 0,
    explanation: 'When le/les comes before lo/la/los/las, le changes to se: "Se lo di."'
  },
  {
    id: 'es-pl-6',
    level: 'B1',
    prompt: 'Complete with the right mood: "Espero que tú ___ tiempo mañana."',
    options: ['tienes', 'tengas', 'tendrás', 'tenías'],
    correctIndex: 1,
    explanation: '"Espero que" expresses a wish/hope about another person, triggering the present subjunctive (tengas).'
  },
  {
    id: 'es-pl-7',
    level: 'B1',
    prompt: 'Choose the best fit: "Si tuviera más vacaciones, ___ a Patagonia."',
    options: ['voy', 'iré', 'iría', 'fui'],
    correctIndex: 2,
    explanation: 'Hypothetical "si + imperfect subjunctive" pairs with the conditional (iría — would go).'
  },
  {
    id: 'es-pl-8',
    level: 'B1',
    prompt: 'Which sentence expresses "I just arrived" idiomatically?',
    options: ['Acabo de llegar.', 'Termino llegar.', 'Justo llegué ahora.', 'Estoy acabado llegar.'],
    correctIndex: 0,
    explanation: '"Acabar de + infinitive" is the everyday idiom for "to have just done something."'
  }
];

import { LanguageMeta, PlacementQuestion } from '../../types';

export const portugueseMeta: LanguageMeta = {
  id: 'pt',
  name: 'Portuguese',
  nativeName: 'Português',
  flag: '🇧🇷',
  accentColor: '#2B9E6F',
  accentSoftDark: 'rgba(43, 158, 111, 0.16)',
  accentSoftLight: 'rgba(43, 158, 111, 0.11)',
  scriptType: 'latin',
  defaultDialect: 'pt-BR',
  dialects: [
    {
      id: 'pt-BR',
      label: 'Brazilian',
      shortLabel: 'Brazil',
      bcp47: 'pt-BR',
      voicePrefs: ['pt-BR'],
      note: 'Warm, open vowels; você is universal for "you"; gerund progressive (estou falando); ônibus, trem, celular, cafezinho.'
    },
    {
      id: 'pt-PT',
      label: 'European (Portugal)',
      shortLabel: 'Portugal',
      bcp47: 'pt-PT',
      voicePrefs: ['pt-PT'],
      note: 'Reduced unstressed vowels and soft sh-like final -s; tu for informal "you"; estar a + infinitive (estou a falar); autocarro, comboio, telemóvel, bica.'
    }
  ],
  specialChars: ['á', 'â', 'ã', 'à', 'ç', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú'],
  phonetics: [
    {
      symbol: 'ão · ã · õ',
      name: 'Nasal Vowels & Diphthongs',
      guide: 'The tilde (~) signals that air flows through both nose and mouth at once. Never pronounce a hard English "n" at the end of ão.',
      examples: [
        { word: 'pão', meaning: 'bread', note: 'nasal "ow" (not "pown")' },
        { word: 'não', meaning: 'no / not', note: 'essential everyday nasal' },
        { word: 'coração', meaning: 'heart', note: 'plural: corações (nasal "oynsh")' },
        { word: 'manhã', meaning: 'morning', note: 'nasal "ah" + palatal nh' }
      ]
    },
    {
      symbol: 'r vs. rr',
      name: 'Tap vs. Guttural/H-like R',
      guide: 'A single r between vowels is a light tongue tap (caro). Word-initial r or double rr sounds like a breathy English "h" in most of Brazil (carro, Rio) or a uvular French-like r in Portugal.',
      examples: [
        { word: 'caro / carro', meaning: 'expensive / car', note: 'tap vs. breathy h/uvular' },
        { word: 'Rio de Janeiro', meaning: 'Rio de Janeiro', note: 'initial R sounds like "Hio" in BR' },
        { word: 'falar', meaning: 'to speak', note: 'final -r is soft or dropped in casual BR' }
      ]
    },
    {
      symbol: 'lh · nh',
      name: 'Palatal Consonants',
      guide: 'lh sounds like the "lli" in "million"; nh sounds like the "ny" in "canyon" (or Spanish ñ) and slightly nasalizes the preceding vowel.',
      examples: [
        { word: 'trabalho', meaning: 'work', note: 'trah-BAH-lyoo' },
        { word: 'filho', meaning: 'son', note: 'FEE-lyoo' },
        { word: 'vinho', meaning: 'wine', note: 'VEE-nyoo' },
        { word: 'banheiro', meaning: 'bathroom (BR)', note: 'bah-NYAY-roo' }
      ]
    },
    {
      symbol: 's · z · ç · x',
      name: 'Sibilants & Regional Sh-Sounds',
      guide: 'A single s between vowels sounds like "z" (casa). Ç always sounds like "s" (coração). Final -s sounds like "s" in São Paulo, but like "sh" in Rio de Janeiro and all of Portugal.',
      examples: [
        { word: 'casa', meaning: 'house', note: 'KAH-zah (s between vowels = z)' },
        { word: 'almoço', meaning: 'lunch', note: 'ç is always a crisp "s"' },
        { word: 'três livros', meaning: 'three books', note: 'final s = "sh" in Rio & Lisbon' },
        { word: 'táxi / exame / baixo', meaning: 'taxi / exam / low', note: 'x can be ks, z, sh, or s' }
      ]
    },
    {
      symbol: 'é/ê · ó/ô',
      name: 'Open vs. Closed Vowels & Stress',
      guide: 'Acute accents (é, ó) mark open vowels; circumflex accents (ê, ô) mark closed vowels. Unstressed final -e often sounds like "ee" and final -o like "oo" in Brazil, while Portugal reduces unstressed vowels strongly.',
      examples: [
        { word: 'avó / avô', meaning: 'grandmother / grandfather', note: 'open ó vs. closed ô changes meaning' },
        { word: 'café / você', meaning: 'coffee / you', note: 'open é vs. closed ê' },
        { word: 'leite / tudo', meaning: 'milk / everything', note: 'final -e → "ee", final -o → "oo" in BR' }
      ]
    },
    {
      symbol: 'di · ti · de · te',
      name: 'Brazilian Palatalization vs. European Crisp Stops',
      guide: 'In most of Brazil, d and t before an "ee" sound (i or unstressed final e) soften into "j" and "ch" (dia → "jee-ah", noite → "noy-chee"). In Portugal, d and t stay crisp.',
      examples: [
        { word: 'bom dia', meaning: 'good morning', note: '"bohm JEE-ah" in most of BR' },
        { word: 'boa noite', meaning: 'good evening', note: '"BOH-ah NOY-chee" in BR' },
        { word: 'cidade', meaning: 'city', note: 'final -de → "jee" in BR, crisp in PT' }
      ]
    }
  ]
};

export const portuguesePlacement: PlacementQuestion[] = [
  {
    id: 'pt-p1',
    level: 'A1',
    prompt: 'How do you say "in the house" using the mandatory contraction em + a?',
    options: ['em a casa', 'na casa', 'da casa', 'no casa'],
    correctIndex: 1,
    explanation: 'em + a ALWAYS contracts to na in Portuguese.'
  },
  {
    id: 'pt-p2',
    level: 'A1',
    prompt: 'Which sentence correctly says "I am Brazilian"?',
    options: ['Eu estou brasileiro.', 'Eu sou brasileiro.', 'Eu tenho brasileiro.', 'Eu fico brasileiro.'],
    correctIndex: 1,
    explanation: 'Use ser (sou) for nationality and identity.'
  },
  {
    id: 'pt-p3',
    level: 'A2',
    prompt: 'Choose the correct past tense: "Yesterday I went to the beach."',
    options: ['Ontem eu ia à praia.', 'Ontem eu fui à praia.', 'Ontem eu vou à praia.', 'Ontem eu fui na praia comendo.'],
    correctIndex: 1,
    explanation: 'Fui is the completed past (pretérito perfeito) of ir.'
  },
  {
    id: 'pt-p4',
    level: 'A2',
    prompt: 'How do you say "I like music" in Portuguese?',
    options: ['Eu gosto música.', 'Eu gosto de música.', 'Me gosta música.', 'Eu gusto de música.'],
    correctIndex: 1,
    explanation: 'Gostar always takes the preposition de: gostar de + noun/infinitive.'
  },
  {
    id: 'pt-p5',
    level: 'B1',
    prompt: 'Complete with the future subjunctive: "Quando você ___ ao Rio, me avise."',
    options: ['vem', 'vir', 'vier', 'vinha'],
    correctIndex: 2,
    explanation: 'Portuguese actively uses the future subjunctive (futuro do subjuntivo) after quando/se for future conditions: vier (from vir).'
  },
  {
    id: 'pt-p6',
    level: 'B2',
    prompt: 'Which sentence uses the personal infinitive (infinitivo pessoal) correctly?',
    options: [
      'É importante nós estudarmos todos os dias.',
      'É importante nós estudar todos os dias.',
      'É importante nós estudamos todos os dias.',
      'É importante para nós estudemos todos os dias.'
    ],
    correctIndex: 0,
    explanation: 'Portuguese has a unique personal infinitive that conjugates for subject: nós estudarmos.'
  },
  {
    id: 'pt-p7',
    level: 'B1',
    prompt: 'What does "Tenho estudado português ultimamente" mean?',
    options: [
      'I studied Portuguese once last year.',
      'I have been studying Portuguese lately.',
      'I had studied Portuguese before moving.',
      'I will have studied Portuguese by June.'
    ],
    correctIndex: 1,
    explanation: 'In Portuguese, the pretérito perfeito composto (ter + particípio) expresses a repeated or ongoing action continuing into the present.'
  },
  {
    id: 'pt-p8',
    level: 'B2',
    prompt: 'Choose the sentence with the correct use of crase (à):',
    options: [
      'Chegamos à Lisboa ontem à noite.',
      'Vamos à praia à pé.',
      'Entreguei o relatório à diretora às três horas.',
      'Ele se dedicou à estudar medicina.'
    ],
    correctIndex: 2,
    explanation: 'Crase (a + a = à) is required before feminine nouns taking the article (à diretora) and exact hours (às três horas), never before verbs or masculine nouns (a pé).'
  },
  {
    id: 'pt-p9',
    level: 'C1',
    prompt: 'Complete the formal sentence: "Não há quem ___ a gravidade do problema."',
    options: ['nega', 'negue', 'negou', 'negará'],
    correctIndex: 1,
    explanation: 'After a negated antecedent ("não há quem"), the present subjunctive (negue) is mandatory.'
  },
  {
    id: 'pt-p10',
    level: 'C1',
    prompt: 'In formal standard Portuguese, which clitic placement is correct when a sentence begins with a future verb?',
    options: [
      'Lhe direi toda a verdade amanhã.',
      'Dir-lhe-ei toda a verdade amanhã.',
      'Direi-lhe toda a verdade amanhã.',
      'Se dirá-lhe toda a verdade amanhã.'
    ],
    correctIndex: 1,
    explanation: 'Standard formal Portuguese forbids starting a clause with an unstressed clitic and uses mesóclise (dir-lhe-ei) with future/conditional forms when no proclitic trigger precedes the verb.'
  },
  {
    id: 'pt-p11',
    level: 'C2',
    prompt: 'Distinguish the paronyms: "O conselho decidiu ___ o acordo assinado em maio." (to formally confirm)',
    options: ['retificar', 'ratificar', 'reivindicar', 'redimir'],
    correctIndex: 1,
    explanation: 'Ratificar means to confirm/ratify; retificar means to correct/rectify.'
  },
  {
    id: 'pt-p12',
    level: 'C2',
    prompt: 'Choose the erudite concessive conjunction equivalent to "apesar de / embora": "___ os obstáculos iniciais, a reforma prosperou."',
    options: ['Outrossim', 'Porquanto', 'Malgrado', 'Destarte'],
    correctIndex: 2,
    explanation: 'Malgrado means "in spite of / despite"; outrossim = furthermore, porquanto = inasmuch as, destarte = consequently.'
  }
];

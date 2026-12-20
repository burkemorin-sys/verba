import { LanguageMeta, PlacementQuestion } from '../../types';

export const frenchMeta: LanguageMeta = {
  id: 'fr',
  name: 'French',
  nativeName: 'Français',
  flag: '🇫🇷',
  accentColor: '#3B82F6',
  accentSoftDark: 'rgba(59, 130, 246, 0.16)',
  accentSoftLight: 'rgba(37, 99, 235, 0.12)',
  scriptType: 'latin',
  defaultDialect: 'fr-FR',
  dialects: [
    {
      id: 'fr-FR',
      label: 'France',
      shortLabel: 'France',
      bcp47: 'fr-FR',
      voicePrefs: ['fr-FR', 'fr-BE', 'fr-CH', 'fr'],
      note: 'Standard Metropolitan French: week-end, petit-déjeuner, portable, voiture.'
    },
    {
      id: 'fr-CA',
      label: 'Québec',
      shortLabel: 'Québec',
      bcp47: 'fr-CA',
      voicePrefs: ['fr-CA', 'fr-FR', 'fr'],
      note: 'Québec French: fin de semaine, déjeuner (breakfast), cellulaire, bienvenue (you’re welcome).'
    }
  ],
  specialChars: ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'ô', 'ù', 'û', 'î', 'ï', 'œ'],
  phonetics: [
    {
      symbol: 'u / ou',
      name: 'Rounded front u vs. back ou',
      guide: 'For "u", say "ee" while rounding your lips tightly (tu, rue). For "ou", say English "oo" (tout, roue).',
      examples: [
        { word: 'tu / tout', meaning: 'you / all', note: 'classic minimal pair' },
        { word: 'rue / roue', meaning: 'street / wheel' }
      ]
    },
    {
      symbol: 'on · an · in',
      name: 'French nasal vowels',
      guide: 'Let air resonate through your nose and mouth together without pronouncing the written n or m at the end.',
      examples: [
        { word: 'bon / pain / temps', meaning: 'good / bread / time', note: '3 distinct nasal vowels' },
        { word: 'vin / blanc / rond', meaning: 'wine / white / round' }
      ]
    },
    {
      symbol: 'r',
      name: 'Uvular French R',
      guide: 'Keep the tongue tip behind your bottom teeth and gently brush air at the soft palate — lighter than a harsh gargle.',
      examples: [
        { word: 'Paris / merci / rue', meaning: 'Paris / thanks / street' }
      ]
    },
    {
      symbol: 'Liaison',
      name: 'Linking final consonants',
      guide: 'Normally silent final -s, -t, -x, or -n wake up before a vowel: les amis (lay-za-mee), nous avons (noo-za-von).',
      examples: [
        { word: 'les amis', meaning: 'the friends', note: 's sounds like z' },
        { word: 'un grand hôtel', meaning: 'a big hotel', note: 'd sounds like t' }
      ]
    },
    {
      symbol: 'é · è · ê',
      name: 'Accent marks change vowel sound',
      guide: 'é (acute) is crisp and closed like "ay" without glide (café). è / ê are open like "eh" in "bet" (mère, fête).',
      examples: [
        { word: 'café / mère / forêt', meaning: 'coffee / mother / forest' }
      ]
    },
    {
      symbol: 'ç · gn · ill',
      name: 'Soft cedilla & palatal glides',
      guide: 'ç always sounds like soft "s" (français, garçon). gn sounds like "ny" in canyon (montagne).',
      examples: [
        { word: 'français / montagne / famille', meaning: 'French / mountain / family' }
      ]
    }
  ]
};

export const frenchPlacement: PlacementQuestion[] = [
  // A1 (2)
  {
    id: 'fr-p1',
    level: 'A1',
    prompt: 'Bonjour, je ___ un café crème, s’il vous plaît.',
    options: ['voudrais', 'suis', 'ai', 'vais'],
    correctIndex: 0,
    explanation: 'Je voudrais ("I would like") is the polite way to order in French.'
  },
  {
    id: 'fr-p2',
    level: 'A1',
    prompt: 'Choose the correct article for "hôtel" (silent h):',
    options: ['le hôtel', 'la hôtel', "l'hôtel", 'les hôtel'],
    correctIndex: 2,
    explanation: "Before a vowel or silent h, le and la elide to l': l'hôtel."
  },
  // A2 (2)
  {
    id: 'fr-p3',
    level: 'A2',
    prompt: 'Hier soir, Marie ___ arrivée à l’aéroport à vingt heures.',
    options: ['a', 'est', 'était', 'va'],
    correctIndex: 1,
    explanation: 'Arriver uses être in the passé composé, with feminine agreement: elle est arrivée.'
  },
  {
    id: 'fr-p4',
    level: 'A2',
    prompt: 'Tu veux du fromage ? — Oui, j’___ prends un peu.',
    options: ['le', 'y', 'en', 'lui'],
    correctIndex: 2,
    explanation: 'The pronoun en replaces de + noun / partitive phrases (du fromage → en).'
  },
  // B1 (2)
  {
    id: 'fr-p5',
    level: 'B1',
    prompt: 'Quand j’étais enfant, nous ___ tous les étés en Bretagne.',
    options: ['sommes allés', 'allions', 'irons', 'allons'],
    correctIndex: 1,
    explanation: 'Habitual repeated actions in the past take the imparfait (nous allions).'
  },
  {
    id: 'fr-p6',
    level: 'B1',
    prompt: 'Voici le roman ___ je t’ai parlé la semaine dernière.',
    options: ['qui', 'que', 'où', 'dont'],
    correctIndex: 3,
    explanation: 'Parler de takes the relative pronoun dont (le roman dont je t’ai parlé).'
  },
  // B2 (2)
  {
    id: 'fr-p7',
    level: 'B2',
    prompt: 'Il faut que nous ___ une décision avant vendredi.',
    options: ['prenons', 'prendrons', 'prenions', 'avons pris'],
    correctIndex: 2,
    explanation: 'Il faut que triggers the subjonctif présent: que nous prenions.'
  },
  {
    id: 'fr-p8',
    level: 'B2',
    prompt: 'Si j’avais su plus tôt, je ne ___ pas venu.',
    options: ['serais', 'suis', 'serai', 'étais'],
    correctIndex: 0,
    explanation: 'Third conditional: si + plus-que-parfait → conditionnel passé (je ne serais pas venu).'
  },
  // C1 (2)
  {
    id: 'fr-p9',
    level: 'C1',
    prompt: 'Bien qu’il ___ plusieurs heures, le débat n’a abouti à aucun compromis.',
    options: ['a duré', 'ait duré', 'durait', 'durerait'],
    correctIndex: 1,
    explanation: 'Bien que requires the subjunctive; for a completed prior action, use the subjonctif passé (ait duré).'
  },
  {
    id: 'fr-p10',
    level: 'C1',
    prompt: '___ soit votre décision, l’équipe vous soutiendra.',
    options: ['Quoi que', 'Quelle que', 'Quel que', 'Quoique'],
    correctIndex: 1,
    explanation: 'Quel(le) que + être agrees with the feminine noun décision → Quelle que soit votre décision.'
  },
  // C2 (2)
  {
    id: 'fr-p11',
    level: 'C2',
    prompt: 'In formal French, which sentence uses the "ne explétif" idiomatically?',
    options: [
      'Je crains qu’il ne pleuve avant notre retour.',
      'Je sais qu’il ne viendra jamais.',
      'Il ne parle plus français depuis dix ans.',
      'Personne ne l’a reconnu dans la foule.'
    ],
    correctIndex: 0,
    explanation: 'After verbs of fear (craindre que), formal French may insert a non-negative "ne explétif" before the subjunctive.'
  },
  {
    id: 'fr-p12',
    level: 'C2',
    prompt: 'À peine ___ -il franchi le seuil que l’orage éclata.',
    options: ['avait', 'a', 'eut', 'aurait'],
    correctIndex: 2,
    explanation: 'In literary style paired with the passé simple (éclata), à peine triggers inverted passé antérieur (eut-il franchi).'
  }
];

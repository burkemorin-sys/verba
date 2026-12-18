import { LanguagePack, StoryToken } from '../../types';

const FR_LEX: Record<string, { lemma: string; pos: string; en: string; note?: string }> = {
  'bonjour': { lemma: 'bonjour', pos: 'interj.', en: 'hello / good day' },
  'je': { lemma: 'je', pos: 'pron.', en: 'I' },
  'suis': { lemma: 'être', pos: 'v.', en: 'am' },
  'à': { lemma: 'à', pos: 'prep.', en: 'at / in / to' },
  'paris': { lemma: 'Paris', pos: 'prop. n.', en: 'Paris' },
  'ce': { lemma: 'ce', pos: 'dem.', en: 'this (masc.)' },
  'matin': { lemma: 'matin', pos: 'n. (m.)', en: 'morning' },
  'et': { lemma: 'et', pos: 'conj.', en: 'and' },
  'il': { lemma: 'il', pos: 'pron.', en: 'he / it' },
  'fait': { lemma: 'faire', pos: 'v.', en: 'makes / is (weather)' },
  'très': { lemma: 'très', pos: 'adv.', en: 'very' },
  'beau': { lemma: 'beau', pos: 'adj.', en: 'beautiful / nice (weather)' },
  'vais': { lemma: 'aller', pos: 'v.', en: 'I go' },
  'dans': { lemma: 'dans', pos: 'prep.', en: 'in / into' },
  'une': { lemma: 'un', pos: 'art.', en: 'a / an (fem.)' },
  'petite': { lemma: 'petit', pos: 'adj.', en: 'small (fem.)' },
  'boulangerie': { lemma: 'boulangerie', pos: 'n. (f.)', en: 'bakery' },
  'près': { lemma: 'près', pos: 'adv.', en: 'near' },
  'de': { lemma: 'de', pos: 'prep.', en: 'of / from' },
  'la': { lemma: 'la', pos: 'art.', en: 'the (fem.)' },
  'seine': { lemma: 'Seine', pos: 'prop. n.', en: 'Seine river' },
  'voudrais': { lemma: 'vouloir', pos: 'v. (cond.)', en: 'would like (polite)' },
  'un': { lemma: 'un', pos: 'art.', en: 'a / an (masc.)' },
  'croissant': { lemma: 'croissant', pos: 'n. (m.)', en: 'croissant' },
  'café': { lemma: 'café', pos: 'n. (m.)', en: 'coffee / café' },
  'crème': { lemma: 'crème', pos: 'n. (f.)', en: 'cream / café crème' },
  'sil': { lemma: "s'il", pos: 'expr.', en: 'if it' },
  'vous': { lemma: 'vous', pos: 'pron.', en: 'you (formal/pl.)' },
  'plaît': { lemma: 'plaire', pos: 'v.', en: 'pleases (in "please")' },
  'le': { lemma: 'le', pos: 'art.', en: 'the (masc.)' },
  'boulanger': { lemma: 'boulanger', pos: 'n. (m.)', en: 'baker' },
  'sourit': { lemma: 'sourire', pos: 'v.', en: 'smiles' },
  'me': { lemma: 'me', pos: 'pron.', en: 'to me / me' },
  'donne': { lemma: 'donner', pos: 'v.', en: 'gives' },
  'pain': { lemma: 'pain', pos: 'n. (m.)', en: 'bread' },
  'encore': { lemma: 'encore', pos: 'adv.', en: 'still / yet' },
  'chaud': { lemma: 'chaud', pos: 'adj.', en: 'warm / hot' },
  'ensuite': { lemma: 'ensuite', pos: 'adv.', en: 'then / next' },
  'marche': { lemma: 'marcher', pos: 'v.', en: 'I walk' },
  'lentement': { lemma: 'lentement', pos: 'adv.', en: 'slowly' },
  'en': { lemma: 'en', pos: 'prep.', en: 'while / in' },
  'écoutant': { lemma: 'écouter', pos: 'v. (part.)', en: 'listening' },
  'ville': { lemma: 'ville', pos: 'n. (f.)', en: 'city' },
  'qui': { lemma: 'qui', pos: 'pron.', en: 'who / that' },
  'se': { lemma: 'se', pos: 'pron.', en: 'itself / oneself' },
  'réveille': { lemma: 'réveiller', pos: 'v.', en: 'wakes up' }
};

function tokFr(text: string): StoryToken[] {
  const parts = text.match(/[A-Za-zÀÂÆÇÉÈÊËÎÏÔŒÙÛÜàâæçéèêëîïôœùûü]+|[^A-Za-zÀÂÆÇÉÈÊËÎÏÔŒÙÛÜàâæçéèêëîïôœùûü\s]+/g) || [];
  return parts.map((p) => {
    if (!/^[A-Za-zÀÂÆÇÉÈÊËÎÏÔŒÙÛÜàâæçéèêëîïôœùûü]+$/.test(p)) return { text: p, punct: true };
    const e = FR_LEX[p.toLowerCase()];
    return e ? { text: p, ...e } : { text: p, lemma: p.toLowerCase(), pos: 'word', en: p };
  });
}

export const frenchPack: LanguagePack = {
  meta: {
    id: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    accentColor: '#4B7BE5',
    accentSoftDark: 'rgba(75, 123, 229, 0.16)',
    accentSoftLight: 'rgba(75, 123, 229, 0.11)',
    scriptType: 'latin',
    defaultDialect: 'fr-FR',
    dialects: [
      { id: 'fr-FR', label: 'France', shortLabel: 'France', bcp47: 'fr-FR', voicePrefs: ['fr-FR'], note: 'Standard Metropolitan French (déjeuner = lunch, week-end, portable).' },
      { id: 'fr-CA', label: 'Québec', shortLabel: 'Québec', bcp47: 'fr-CA', voicePrefs: ['fr-CA'], note: 'Québécois French (déjeuner = breakfast, fin de semaine, cellulaire).' }
    ],
    specialChars: ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'ü', 'œ'],
    phonetics: [
      {
        symbol: 'on · an · in',
        name: 'Nasal Vowels',
        guide: 'When a vowel precedes n or m at the end of a syllable, the n/m disappears and the vowel resonates through the nose.',
        examples: [
          { word: 'bon / pain', meaning: 'good / bread' },
          { word: 'français', meaning: 'French' }
        ]
      },
      {
        symbol: 'Silent Endings & Liaison',
        name: 'Silent Final Consonants',
        guide: 'Most final consonants (s, t, d, x, p) are silent—EXCEPT when the next word starts with a vowel, creating a smooth bridge called liaison ("les amis" → lay-zah-MEE).',
        examples: [
          { word: 'les amis', meaning: 'the friends', note: 's links as "z"' },
          { word: 'vous avez', meaning: 'you have', note: 'voo-zah-VAY' }
        ]
      },
      {
        symbol: 'u vs. ou',
        name: 'Front Rounded u',
        guide: '"ou" is English "oo" (vous); plain "u" (tu) rounds your lips tightly while your tongue says "ee".',
        examples: [
          { word: 'tu / tout', meaning: 'you / everything', note: 'distinct vowels!' }
        ]
      }
    ]
  },
  placement: [
    { id: 'fr-p1', level: 'A1', prompt: 'Choose the polite order: "___ un café crème, s’il vous plaît."', options: ['Je veux', 'Je voudrais', 'Je suis', 'J’ai'], correctIndex: 1, explanation: '"Je voudrais" (I would like) is the golden rule of French politeness.' },
    { id: 'fr-p2', level: 'A1', prompt: 'Pick the right article: "J’habite près de ___ boulangerie."', options: ['le', 'la', 'les', 'un'], correctIndex: 1, explanation: 'Boulangerie is feminine: la boulangerie.' },
    { id: 'fr-p3', level: 'A1', prompt: 'Complete: "Nous ___ français chaque jour." (parler)', options: ['parle', 'parles', 'parlons', 'parlez'], correctIndex: 2, explanation: 'Nous always takes -ons in the present: parlons.' },
    { id: 'fr-p4', level: 'A2', prompt: 'Form the passé composé: "Hier, j’___ vu un film magnifique."', options: ['suis', 'ai', 'vais', 'fais'], correctIndex: 1, explanation: 'Voir takes avoir in the passé composé: j’ai vu.' },
    { id: 'fr-p5', level: 'A2', prompt: 'Form the passé composé with être: "Elle ___ allée à Lyon."', options: ['a', 'est', 'fait', 'va'], correctIndex: 1, explanation: 'Motion verbs like aller take être in the passé composé (with agreement: allée).' }
  ],
  curriculum: [
    {
      id: 'fr-l1', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Polite French & Essential Verbs (être, avoir)',
      subtitle: 'Bonjour, je voudrais, and the two verbs behind everything',
      durationMin: 6,
      concepts: [
        {
          heading: 'Always Open with Bonjour!',
          body: 'In France and Québec, starting any shop or café interaction with "Bonjour" before your request is essential etiquette. Pair it with "Je voudrais..." (I would like...) and "s’il vous plaît".',
          examples: [
            { target: 'Bonjour, je voudrais un croissant et un café, s’il vous plaît.', english: 'Hello, I would like a croissant and a coffee, please.' },
            { target: { 'fr-FR': 'Bon week-end !', 'fr-CA': 'Bonne fin de semaine !' }, english: 'Have a great weekend!' }
          ]
        }
      ],
      exercises: [
        { type: 'cloze', sentence: 'Bonjour, je ___ un café, s’il vous plaît.', translation: 'Hello, I would like a coffee, please.', answer: 'voudrais', explanation: 'Je voudrais is the polite conditional of vouloir.' },
        { type: 'choice', prompt: 'How do you say "I am 30 years old" in French?', options: ['Je suis trente ans.', 'J’ai trente ans.', 'Je fais trente ans.', 'Je vais trente ans.'], correctIndex: 1, explanation: 'French uses avoir (to have) for age: J’ai trente ans.' }
      ]
    },
    {
      id: 'fr-l2', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Gender & Articles (le, la, l’, un, une)',
      subtitle: 'Navigating French nouns and elision before vowels',
      durationMin: 6,
      concepts: [
        {
          heading: 'Masculine, Feminine & l’ Before Vowels',
          body: 'Every noun is masculine (le / un) or feminine (la / une). Before a vowel or silent h, both le and la shorten to l’ (l’hôtel, l’eau). Plurals are les / des.',
          examples: [
            { target: 'le café · la boulangerie · l’eau', english: 'the coffee · the bakery · the water' },
            { target: 'un livre · une table · des amis', english: 'a book · a table · some friends' }
          ]
        }
      ],
      exercises: [
        { type: 'choice', prompt: 'Pick the article for "eau" (water):', options: ['le eau', 'la eau', "l'eau", 'les eau'], correctIndex: 2, explanation: 'Elision before a vowel: l’eau.' }
      ]
    },
    {
      id: 'fr-l3', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Passé Composé — Talking About Yesterday',
      subtitle: 'Avoir or être + past participle',
      durationMin: 8,
      concepts: [
        {
          heading: 'The Everyday Spoken Past',
          body: 'Most verbs form the past with avoir + past participle (j’ai parlé, j’ai mangé, j’ai fini). A small group of motion/change verbs (aller, venir, arriver, partir, rester) take être (je suis allé).',
          examples: [
            { target: 'Hier, j’ai visité le musée du Louvre.', english: 'Yesterday I visited the Louvre museum.' },
            { target: 'Nous sommes arrivés à huit heures.', english: 'We arrived at eight o’clock.' }
          ]
        }
      ],
      exercises: [
        { type: 'cloze', sentence: 'Hier, nous ___ mangé dans un petit bistrot.', translation: 'Yesterday we ate in a small bistro.', answer: 'avons', explanation: 'Manger takes avoir: nous avons mangé.' }
      ]
    }
  ],
  deck: [
    ['fr-1', 'A1', 'top-500', 'Bonjour, je voudrais un café crème, s’il vous plaît.', 'je voudrais', 'Hello, I would like a café crème, please.', 'Polite conditional of vouloir.', 'Café'],
    ['fr-2', 'A1', 'top-500', 'Excusez-moi, où est la gare la plus proche ?', 'la gare', 'Excuse me, where is the nearest train station?', 'La gare = train station.', 'Travel'],
    ['fr-3', 'A1', 'top-500', 'Pouvez-vous parler un peu plus lentement ?', 'lentement', 'Can you speak a little more slowly?', 'Lentement = slowly.', 'Everyday'],
    ['fr-4', 'A1', 'top-500', 'Je suis médecin et j’habite aux États-Unis.', 'suis', 'I am a doctor and I live in the United States.', 'Professions after être drop un/une.', 'Identity'],
    ['fr-5', 'A1', 'top-500', 'Il fait très beau aujourd’hui à Paris.', 'fait', 'The weather is very nice today in Paris.', 'Weather uses "il fait + adjective".', 'Weather'],
    ['fr-6', 'A1', 'top-500', 'L’addition, s’il vous plaît. Puis-je payer par carte ?', 'L’addition', 'The check, please. May I pay by card?', 'L’addition = the bill.', 'Restaurant'],
    ['fr-7', 'A1', 'top-500', { 'fr-FR': 'Bon week-end à vous !', 'fr-CA': 'Bonne fin de semaine à vous !' }, { 'fr-FR': 'week-end', 'fr-CA': 'fin de semaine' }, 'Have a nice weekend!', 'France: week-end · Québec: fin de semaine.', 'Dialect'],
    ['fr-8', 'A1', 'top-500', 'J’ai faim et j’ai très soif après la promenade.', 'J’ai faim', 'I am hungry and very thirsty after the walk.', 'Avoir expresses hunger, thirst, cold, heat, and age.', 'Avoir Idioms'],
    ['fr-9', 'A1', 'top-500', 'Nous allons voyager en France cet été.', 'allons', 'We are going to travel to France this summer.', 'Aller + infinitive = near future.', 'Near Future'],
    ['fr-10', 'A1', 'top-500', 'Hier, j’ai acheté du pain frais à la boulangerie.', 'j’ai acheté', 'Yesterday I bought fresh bread at the bakery.', 'Passé composé with avoir.', 'Passé Composé'],
    ['fr-11', 'A1', 'top-500', 'Elle est arrivée tôt ce matin.', 'est arrivée', 'She arrived early this morning.', 'Arriver takes être + feminine agreement (-e).', 'Passé Composé'],
    ['fr-12', 'A1', 'top-500', 'Je ne comprends pas encore ce mot.', 'ne comprends pas', 'I do not understand this word yet.', 'Negation wraps the verb: ne ... pas.', 'Negation'],
    ['fr-13', 'A1', 'top-500', 'C’est délicieux, merci beaucoup !', 'C’est', 'It is delicious, thank you very much!', 'C’est + masculine singular adjective for general impressions.', 'Everyday'],
    ['fr-14', 'A1', 'top-500', 'J’aime beaucoup lire avant de dormir.', 'J’aime', 'I really like reading before sleeping.', 'Aimer + infinitive.', 'Daily Routine'],
    ['fr-15', 'A1', 'top-500', 'Combien coûte ce livre, s’il vous plaît ?', 'Combien', 'How much does this book cost, please?', 'Combien = how much / how many.', 'Shopping'],
    ['fr-16', 'A1', 'top-500', 'Nous avons deux chiens très gentils.', 'avons', 'We have two very sweet dogs.', 'Avoir for nous: avons.', 'Family'],
    ['fr-17', 'A1', 'top-500', 'Il y a un petit parc juste derrière l’hôtel.', 'Il y a', 'There is a small park right behind the hotel.', 'Il y a = there is / there are.', 'Essentials'],
    ['fr-18', 'A1', 'top-500', 'Je pars demain matin à sept heures.', 'pars', 'I am leaving tomorrow morning at seven o’clock.', 'Partir = to leave / depart.', 'Travel'],
    ['fr-19', 'A1', 'top-500', 'Qu’est-ce que tu fais ce soir ?', 'fais', 'What are you doing tonight?', 'Faire = to do / make.', 'Conversation'],
    ['fr-20', 'A1', 'top-500', 'J’espère que vous passerez un excellent séjour.', 'J’espère', 'I hope you have an excellent stay.', 'Espérer que takes indicative/future in French!', 'Politeness']
  ].map(([id, level, freqBand, sentence, clozeTarget, translation, literalNote, grammarTag]) => ({
    id: id as string, level: level as 'A1', freqBand: freqBand as 'top-500', sentence, clozeTarget, translation: translation as string, literalNote, grammarTag: grammarTag as string
  })),
  stories: [
    {
      id: 'fr-st-1', level: 'A1', title: 'Un matin près de la Seine', subtitle: 'Warm croissants and a waking Paris street', category: 'Everyday Life', readingMin: 2,
      sentences: [
        { id: 'f1', text: 'Bonjour ! Je suis à Paris ce matin et il fait très beau.', english: 'Hello! I am in Paris this morning and the weather is very nice.', tokens: tokFr('Bonjour ! Je suis à Paris ce matin et il fait très beau.') },
        { id: 'f2', text: 'Je vais dans une petite boulangerie près de la Seine.', english: 'I go into a small bakery near the Seine.', tokens: tokFr('Je vais dans une petite boulangerie près de la Seine.') },
        { id: 'f3', text: '—Bonjour, je voudrais un croissant et un café crème, s’il vous plaît.', english: '“Hello, I would like a croissant and a café crème, please.”', speaker: 'Client', tokens: tokFr('—Bonjour, je voudrais un croissant et un café crème, s’il vous plaît.') },
        { id: 'f4', text: 'Le boulanger sourit et me donne un pain encore chaud.', english: 'The baker smiles and gives me bread that is still warm.', tokens: tokFr('Le boulanger sourit et me donne un pain encore chaud.') },
        { id: 'f5', text: 'Ensuite je marche lentement en écoutant la ville qui se réveille.', english: 'Then I walk slowly while listening to the city waking up.', tokens: tokFr('Ensuite je marche lentement en écoutant la ville qui se réveille.') }
      ]
    }
  ],
  conjugation: {
    supported: true,
    tenseLabels: { present: 'Present (Présent)' },
    pronounsByDialect: {
      'fr-FR': ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'],
      'fr-CA': ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles']
    },
    verbs: [
      { id: 'fr-etre', infinitive: 'être', english: 'to be', regular: false, tenses: { present: { forms: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'] } } },
      { id: 'fr-avoir', infinitive: 'avoir', english: 'to have', regular: false, tenses: { present: { forms: ['ai', 'as', 'a', 'avons', 'avez', 'ont'] } } },
      { id: 'fr-aller', infinitive: 'aller', english: 'to go', regular: false, tenses: { present: { forms: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'] } } },
      { id: 'fr-faire', infinitive: 'faire', english: 'to do / make', regular: false, tenses: { present: { forms: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'] } } },
      { id: 'fr-parler', infinitive: 'parler', english: 'to speak', regular: true, tenses: { present: { forms: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'] } } }
    ]
  },
  grammarDrills: [
    {
      id: 'fr-gd-articles', title: 'Articles & Passé Composé', subtitle: 'le/la/l’ gender & avoir vs. être in the past', level: 'A1',
      cheatSheet: {
        title: 'French Essentials',
        points: [
          'le (m), la (f), l’ (before vowel/h), les (pl) · un (m), une (f), des (pl).',
          'Passé composé: most verbs use avoir (j’ai parlé); motion verbs (aller, venir, arriver, partir, rester) use être (je suis allé).'
        ]
      },
      questions: [
        { id: 'fc1', prompt: 'Pick the article:', sentence: 'J’aime ___ café français.', options: ['le', 'la', "l'", 'les'], correctIndex: 0, explanation: 'Café is masculine: le café.' },
        { id: 'fc2', prompt: 'Pick the article:', sentence: 'Je bois de ___ eau fraîche.', options: ['le', 'la', "l'", 'les'], correctIndex: 2, explanation: 'Eau starts with a vowel → l’eau.' },
        { id: 'fc3', prompt: 'Passé composé auxiliary:', sentence: 'Hier, nous ___ visité un musée.', options: ['sommes', 'avons', 'allons', 'faisons'], correctIndex: 1, explanation: 'Visiter takes avoir: nous avons visité.' },
        { id: 'fc4', prompt: 'Passé composé auxiliary:', sentence: 'Marie ___ partie tôt ce matin.', options: ['a', 'est', 'va', 'fait'], correctIndex: 1, explanation: 'Partir is a motion verb taking être: est partie.' },
        { id: 'fc5', prompt: 'Pick the polite phrase:', sentence: '___ un croissant, s’il vous plaît.', options: ['Je voudrais', 'Je suis', 'J’ai', 'Je fais'], correctIndex: 0, explanation: 'Je voudrais = I would like.' }
      ]
    }
  ],
  shadowing: [
    { id: 'fr-sh-1', level: 'A1', text: 'Bonjour, je voudrais un café crème et un croissant, s’il vous plaît.', english: 'Hello, I would like a café crème and a croissant, please.', focus: 'Nasal "an" & polite French melody' },
    { id: 'fr-sh-2', level: 'A1', text: 'Excusez-moi, pouvez-vous parler un peu plus lentement ?', english: 'Excuse me, could you speak a little more slowly?', focus: 'Liaison & silent final consonants' },
    { id: 'fr-sh-3', level: 'A1', text: 'C’est délicieux, merci beaucoup et bonne journée !', english: 'It is delicious, thank you very much and have a great day!', focus: 'Rounded "ou" & soft r' }
  ],
  roleplays: [
    {
      id: 'fr-rp-1', level: 'A1', title: 'At a Paris Boulangerie', setting: 'Ordering morning pastries and coffee.', partnerRole: 'Baker',
      turns: [
        {
          id: 't1', partnerLine: 'Bonjour monsieur ! Qu’est-ce que je vous sers aujourd’hui ?', partnerEnglish: 'Good morning sir! What can I get for you today?',
          userPrompt: 'Greet them with Bonjour and politely order a croissant and a coffee.',
          hints: ['Bonjour ! Je voudrais...', 'un croissant et un café, s’il vous plaît.'],
          quickReplies: ['Bonjour ! Je voudrais un croissant et un café crème, s’il vous plaît.'],
          modelAnswer: 'Bonjour ! Je voudrais un croissant bien chaud et un café crème, s’il vous plaît.',
          modelEnglish: 'Hello! I would like a nice warm croissant and a café crème, please.'
        }
      ]
    }
  ]
};

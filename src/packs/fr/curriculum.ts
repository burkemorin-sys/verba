import { Lesson } from '../../types';
import { frCurriculumA1Extra, frCurriculumA2 } from './curriculumA1A2Extra';
import { frCurriculumB1, frCurriculumB2 } from './curriculumB1B2Extra';
import { frCurriculumC1, frCurriculumC2 } from './curriculumC1C2Extra';

const frCurriculumCoreA1: Lesson[] = [
  {
    id: 'fr-l1',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Greetings, Politeness & Nasal Vowels',
    subtitle: 'Builds on your Foundations words — sound warm and natural from your first bonjour',
    durationMin: 6,
    concepts: [
      {
        heading: 'The Golden Rule of French Politeness',
        body: 'In France and Québec, almost every interaction — entering a bakery, asking directions, or greeting a clerk — opens with "Bonjour !" before anything else.',
        tip: 'Use "vous" with strangers and elders; "tu" with friends, peers, and family. In Québec, "tu" is used more readily in casual settings.',
        examples: [
          { target: 'Bonjour ! Comment allez-vous ?', english: 'Hello! How are you? (formal)' },
          { target: 'Salut ! Ça va bien ?', english: 'Hi! Are you doing well? (informal)' },
          { target: 'Je voudrais un café crème, s’il vous plaît.', english: 'I would like a café crème, please.' },
          { target: { 'fr-FR': 'Merci beaucoup ! — De rien.', 'fr-CA': 'Merci beaucoup ! — Bienvenue.' }, english: 'Thank you very much! — You’re welcome.' }
        ]
      },
      {
        heading: 'Silent Endings & Liaison',
        body: 'Final consonants like -s, -t, -d, and -x are usually silent (Paris, salut, français), unless linked to a following vowel in liaison (les amis, vous êtes).',
        examples: [
          { target: 'Nous sommes à Paris.', english: 'We are in Paris.' },
          { target: 'Enchanté de faire votre connaissance.', english: 'Pleased to meet you.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What should you say first when walking into a French bakery?',
        options: ['Excusez-moi !', 'Bonjour !', 'Au revoir !', 'De rien !'],
        correctIndex: 1,
        explanation: 'Always open with "Bonjour !" before asking your question.'
      },
      {
        type: 'cloze',
        sentence: 'Bonjour, je ___ un croissant, s’il vous plaît.',
        translation: 'Hello, I would like a croissant, please.',
        answer: 'voudrais',
        hint: 'polite "would like"',
        explanation: 'Je voudrais is the polite conditional of vouloir.'
      },
      {
        type: 'build',
        english: 'Thank you very much, goodbye!',
        tokens: ['Merci', 'beaucoup,', 'au', 'revoir !'],
        answer: 'Merci beaucoup, au revoir !',
        explanation: 'Merci beaucoup = thank you very much; au revoir = goodbye.'
      },
      {
        type: 'listen',
        audioText: 'Bonjour ! Comment allez-vous ?',
        translation: 'Hello! How are you?',
        options: ['Hello! How are you?', 'Good evening! Where are you?', 'Goodbye! See you soon!', 'Hi! What is your name?'],
        correctIndex: 0,
        explanation: 'Comment allez-vous ? is the formal way to ask "How are you?".'
      },
      {
        type: 'speak',
        target: 'Bonjour, je voudrais un café crème, s’il vous plaît.',
        english: 'Hello, I would like a café crème, please.',
        explanation: 'Keep the final -s in voudrais silent and link vous + plaît smoothly.'
      }
    ]
  },
  {
    id: 'fr-l2',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Articles, Gender & Elision (le, la, l’, les)',
    subtitle: 'Learn every noun with its article and master l’ before vowels',
    durationMin: 7,
    concepts: [
      {
        heading: 'Masculine, Feminine & l’',
        body: 'Every French noun is masculine (le / un) or feminine (la / une). Before a vowel or silent h, both le and la shorten to l’ (l’eau, l’hôtel). Plurals use les (the) and des (some).',
        tip: 'Nouns ending in -tion, -té, -ie, or -ette are almost always feminine (la station, la boulangerie, la baguette).',
        examples: [
          { target: 'le café · la boulangerie · l’eau', english: 'the coffee · the bakery · the water' },
          { target: 'un livre · une table · des amis', english: 'a book · a table · some friends' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Choose the right definite article for "hôtel" (silent h):',
        options: ['le hôtel', 'la hôtel', "l'hôtel", 'les hôtel'],
        correctIndex: 2,
        explanation: "Before a vowel or silent h, le/la elides to l': l'hôtel."
      },
      {
        type: 'cloze',
        sentence: 'Nous allons dans ___ petite boulangerie près de la Seine.',
        translation: 'We are going into a small bakery near the Seine.',
        answer: 'une',
        hint: 'a / an (feminine)',
        explanation: 'Boulangerie is feminine → une petite boulangerie.'
      },
      {
        type: 'build',
        english: 'The water is very cold.',
        tokens: ["L'eau", 'est', 'très', 'froide.'],
        answer: "L'eau est très froide.",
        explanation: 'Eau is feminine, so the adjective takes -e: froide.'
      },
      {
        type: 'translate',
        english: 'a book and a table',
        answer: 'un livre et une table',
        explanation: 'Livre is masculine (un livre) and table is feminine (une table).'
      }
    ]
  },
  {
    id: 'fr-l3',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Être & Avoir — Identity, Age & Feelings',
    subtitle: 'Introduce yourself and use avoir for age, hunger, thirst, and heat',
    durationMin: 7,
    concepts: [
      {
        heading: 'Être for Identity & Professions',
        body: 'Use être for nationality, profession, and location. Drop un/une before unmodified professions: "Je suis médecin" (not "un médecin").',
        examples: [
          { target: 'Je suis médecin et j’habite aux États-Unis.', english: 'I am a doctor and I live in the United States.' },
          { target: 'Vous êtes français ou canadien ?', english: 'Are you French or Canadian?' }
        ]
      },
      {
        heading: 'Avoir Idioms (Not Être!)',
        body: 'French uses avoir (to have) for age, hunger, thirst, cold, heat, and being right/wrong.',
        examples: [
          { target: 'J’ai faim et j’ai très soif.', english: 'I am hungry and very thirsty.' },
          { target: 'Elle a trente ans.', english: 'She is thirty years old.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'How do you say "I am hungry" in French?',
        options: ['Je suis faim', "J'ai faim", 'Je fais faim', 'Je vais faim'],
        correctIndex: 1,
        explanation: 'Hunger uses avoir: J’ai faim (literally "I have hunger").'
      },
      {
        type: 'cloze',
        sentence: 'Mon frère ___ architecte à Lyon.',
        translation: 'My brother is an architect in Lyon.',
        answer: 'est',
        hint: 'être (il/elle)',
        explanation: 'Il est + profession without an article.'
      },
      {
        type: 'build',
        english: 'She is thirty years old.',
        tokens: ['Elle', 'a', 'trente', 'ans.'],
        answer: 'Elle a trente ans.',
        explanation: 'Age always uses avoir + number + ans.'
      },
      {
        type: 'translate',
        english: 'We are thirsty.',
        answer: 'Nous avons soif.',
        acceptedAnswers: ['On a soif.', 'Nous avons soif'],
        explanation: 'Avoir soif = to be thirsty.'
      }
    ]
  },
  {
    id: 'fr-l4',
    unit: 'Unit 1 · First Steps',
    level: 'A1',
    title: 'Regular -er Verbs & Negation (ne ... pas)',
    subtitle: 'Unlock 80% of French verbs and wrap them neatly in ne ... pas',
    durationMin: 7,
    concepts: [
      {
        heading: 'Present Tense of -er Verbs',
        body: 'Drop -er and add -e, -es, -e, -ons, -ez, -ent. Only nous (-ons) and vous (-ez) have audible endings; the other four sound identical!',
        examples: [
          { target: 'Je parle français et nous parlons anglais.', english: 'I speak French and we speak English.' },
          { target: 'Ils habitent à Montréal.', english: 'They live in Montreal.' }
        ]
      },
      {
        heading: 'Negation: ne ... pas',
        body: 'Sandwich the conjugated verb between ne (n’ before a vowel) and pas: "Je ne parle pas vite", "Il n’habite pas ici".',
        examples: [
          { target: 'Je ne comprends pas ce mot.', english: 'I do not understand this word.' },
          { target: 'Elle n’aime pas le café froid.', english: 'She does not like cold coffee.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Nous ___ français tous les jours.',
        translation: 'We speak French every day.',
        answer: 'parlons',
        hint: 'parler (nous)',
        explanation: 'nous always takes -ons: nous parlons.'
      },
      {
        type: 'choice',
        prompt: 'Which sentence correctly says "He does not live in Paris"?',
        options: ['Il ne habite pas à Paris.', 'Il n’habite pas à Paris.', 'Il habite ne pas à Paris.', 'Il pas habite à Paris.'],
        correctIndex: 1,
        explanation: "ne elides to n' before silent h: Il n'habite pas à Paris."
      },
      {
        type: 'build',
        english: 'I do not work on Sunday.',
        tokens: ['Je', 'ne', 'travaille', 'pas', 'le', 'dimanche.'],
        answer: 'Je ne travaille pas le dimanche.',
        explanation: 'ne ... pas wraps around travaille.'
      },
      {
        type: 'speak',
        target: 'Je parle un peu français.',
        english: 'I speak a little French.',
        explanation: 'Keep the final -e in parle silent.'
      }
    ]
  }
];

export const frenchCurriculum: Lesson[] = [
  ...frCurriculumCoreA1,
  ...frCurriculumA1Extra,
  ...frCurriculumA2,
  ...frCurriculumB1,
  ...frCurriculumB2,
  ...frCurriculumC1,
  ...frCurriculumC2
];

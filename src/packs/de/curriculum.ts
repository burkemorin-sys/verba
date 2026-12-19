import { Lesson } from '../../types';
import { germanA1ExtraLessons, germanA2ExtraLessons } from './curriculumA1A2Extra';
import { germanB1ExtraLessons, germanB2ExtraLessons } from './curriculumB1B2Extra';
import { germanC1ExtraLessons, germanC2ExtraLessons } from './curriculumC1C2Extra';

const coreA1Lessons: Lesson[] = [
  {
    id: 'de-l1',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'First Greetings & Introductions',
    subtitle: 'Say hello, introduce yourself, and feel at home on Day 1',
    durationMin: 5,
    concepts: [
      {
        heading: 'Warm Greetings & Simple Introductions',
        body: 'Start with effortless, friendly phrases you can use immediately: Hallo (hello), Guten Morgen (good morning), Guten Tag (good day), Danke (thank you), Bitte (please / you’re welcome), and Tschüss (bye). Introduce yourself with "Ich heiße..." (My name is...) or "Ich bin..." (I am...).',
        tip: 'In Bavaria and Austria you will also hear "Grüß Gott!", and in Switzerland "Grüezi!" — everywhere "Hallo" and "Guten Tag" work naturally.',
        examples: [
          { target: 'Hallo! Ich heiße Anna.', english: 'Hello! My name is Anna.' },
          { target: 'Guten Morgen! Ich bin Lukas.', english: 'Good morning! I am Lukas.' },
          { target: 'Wie geht es dir? — Danke, sehr gut!', english: 'How are you? — Thanks, very good!', note: 'Informal "dir" with friends; formal "Ihnen" with strangers.' },
          { target: 'Danke schön! Tschüss und bis morgen!', english: 'Thank you very much! Bye and see you tomorrow!' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'How do you say "My name is Lukas" in German?',
        options: ['Ich bin danke Lukas.', 'Ich heiße Lukas.', 'Guten Morgen Lukas.', 'Wie geht Lukas?'],
        correctIndex: 1,
        explanation: 'Use "Ich heiße..." (literally "I am called...") or "Ich bin..." to introduce yourself.'
      },
      {
        type: 'cloze',
        sentence: 'Guten Morgen! Wie ___ es dir?',
        translation: 'Good morning! How are you?',
        answer: 'geht',
        hint: 'Literally "How goes it to you?"',
        explanation: '"Wie geht es dir?" is the everyday informal way to ask how someone is doing.'
      },
      {
        type: 'build',
        english: 'Hello! I am Anna.',
        tokens: ['Hallo!', 'Ich', 'bin', 'Anna.'],
        answer: 'Hallo! Ich bin Anna.',
        explanation: '"Ich bin..." (I am...) is one of the simplest and most useful German frames.'
      }
    ]
  },
  {
    id: 'de-l2',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'Everyday Verbs & First Nouns',
    subtitle: 'Build clear everyday sentences and meet der, die, and das gently',
    durationMin: 6,
    concepts: [
      {
        heading: 'Simple Present Sentences + First Articles',
        body: 'Regular German verbs follow a clean pattern: ich wohne (I live), du wohnst (you live), er/sie wohnt (he/she lives), wir wohnen (we live). Every German noun is capitalized and paired with der (m.), die (f.), or das (n.) — learn each new word together with its short article.',
        tip: 'Start by memorizing just three everyday anchors: der Kaffee (m.), die Tasse (f.), das Wasser (n.).',
        examples: [
          { target: 'Ich wohne in München und lerne Deutsch.', english: 'I live in Munich and am learning German.' },
          { target: 'Woher kommst du? — Ich komme aus Utah.', english: 'Where are you from? — I come from Utah.' },
          { target: 'Der Kaffee ist heiß und das Wasser ist kalt.', english: 'The coffee is hot and the water is cold.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Ich ___ in München. (wohnen)',
        translation: 'I live in Munich.',
        answer: 'wohne',
        hint: 'ich + -e',
        explanation: 'Regular verbs take -e for ich: ich wohne.'
      },
      {
        type: 'choice',
        prompt: 'Which sentence means "Where do you come from?" (informal)?',
        options: ['Woher komme du?', 'Woher kommst du?', 'Woher wohnt du?', 'Woher bin du?'],
        correctIndex: 1,
        explanation: 'Du always takes the -st ending: Woher kommst du?'
      },
      {
        type: 'build',
        english: 'I am learning German.',
        tokens: ['Ich', 'lerne', 'Deutsch.'],
        answer: 'Ich lerne Deutsch.',
        explanation: 'Subject (Ich) + verb (lerne) + object (Deutsch).'
      }
    ]
  },
  {
    id: 'de-l3',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'Der, Die, Das & The V2 Word Order Rule',
    subtitle: 'Spot reliable noun gender endings and lock the conjugated verb in slot 2',
    durationMin: 7,
    concepts: [
      {
        heading: 'Reliable Gender Endings + Golden V2 Rule',
        body: 'Now that you can build simple sentences, two German superpowers unlock everything: (1) noun suffixes reveal gender — -ung, -heit, -keit, -ei are ALWAYS feminine (die), and -chen/-lein are ALWAYS neuter (das); (2) in a main statement, the conjugated verb ALWAYS sits in position 2, so if a time word starts the sentence, the subject simply steps behind the verb.',
        tip: 'Topic (1) + Verb (2) + Subject (3): "Heute lerne ich Deutsch."',
        examples: [
          { target: 'die Wohnung, die Zeitung, die Bäckerei', english: 'the apartment, the newspaper, the bakery (fem.)' },
          { target: 'das Brötchen, das Mädchen, das Haus', english: 'the bread roll, the girl, the house (neut.)' },
          { target: 'Heute lerne ich Deutsch.', english: 'Today I am learning German.', note: 'Heute (1) + lerne (2) + ich (3)' },
          { target: 'Morgen fahre ich nach Wien.', english: 'Tomorrow I am traveling to Vienna.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which article goes with "Wohnung" (apartment)?',
        options: ['der', 'die', 'das', 'den'],
        correctIndex: 1,
        explanation: 'Every noun ending in -ung is feminine → die Wohnung.'
      },
      {
        type: 'choice',
        prompt: 'Which sentence obeys the German V2 rule?',
        options: ['Morgen ich fahre nach Wien.', 'Morgen fahre ich nach Wien.', 'Morgen nach Wien ich fahre.', 'Fahre morgen ich nach Wien.'],
        correctIndex: 1,
        explanation: 'Position 1 is Morgen, so the verb fahre MUST sit in Position 2.'
      },
      {
        type: 'cloze',
        sentence: '___ Bäckerei ist um die Ecke.',
        translation: 'The bakery is around the corner.',
        answer: 'Die',
        hint: '-ei nouns are feminine',
        explanation: 'Nouns ending in -ei (Bäckerei, Polizei) are feminine → Die Bäckerei.'
      }
    ]
  },
  {
    id: 'de-l4',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'The Accusative Case & Stem-Changing Verbs',
    subtitle: 'Spot masculine direct objects (der → den) and high-frequency vowel shifts',
    durationMin: 7,
    concepts: [
      {
        heading: 'Only Masculine Changes in the Accusative!',
        body: 'The accusative case marks the direct object — the thing you have, buy, need, or see. Great news: feminine (die/eine), neuter (das/ein), and plural (die) never change! Only masculine shifts: der → den, ein → einen. Meanwhile, a handful of frequent verbs shift their vowel in du and er/sie/es: fahren → fährst/fährt, sprechen → sprichst/spricht, lesen → liest.',
        tip: 'Ask "Whom or what?" after haben, kaufen, brauchen, sehen, trinken: Ich kaufe einen Kaffee.',
        examples: [
          { target: 'Ich kaufe einen Kaffee.', english: 'I am buying a coffee.', note: 'der Kaffee → einen Kaffee (masc. acc.)' },
          { target: 'Er liest das Buch.', english: 'He is reading the book.', note: 'lesen: e → ie; neuter das stays das' },
          { target: 'Du sprichst sehr gut Deutsch.', english: 'You speak German very well.', note: 'sprechen: e → i' },
          { target: 'Wir haben eine Frage.', english: 'We have a question.', note: 'feminine eine stays eine' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Complete: "Ich sehe ___ Zug." (der Zug)',
        options: ['der', 'den', 'das', 'dem'],
        correctIndex: 1,
        explanation: 'Zug is masculine and the direct object of sehen → den Zug.'
      },
      {
        type: 'cloze',
        sentence: 'Sie sucht ___ Schlüssel. (ein Schlüssel, m.)',
        translation: 'She is looking for a key.',
        answer: 'einen',
        hint: 'masculine accusative',
        explanation: 'suchen takes the accusative; masculine ein → einen.'
      },
      {
        type: 'build',
        english: 'I need a new chair.',
        tokens: ['Ich', 'brauche', 'einen', 'neuen', 'Stuhl.'],
        answer: 'Ich brauche einen neuen Stuhl.',
        explanation: 'Stuhl is masculine → accusative einen neuen Stuhl.'
      }
    ]
  }
];

export const germanCurriculum: Lesson[] = [
  ...coreA1Lessons,
  ...germanA1ExtraLessons,
  ...germanA2ExtraLessons,
  ...germanB1ExtraLessons,
  ...germanB2ExtraLessons,
  ...germanC1ExtraLessons,
  ...germanC2ExtraLessons
];

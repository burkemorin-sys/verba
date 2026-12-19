import { Lesson } from '../../types';
import { germanA1ExtraLessons, germanA2ExtraLessons } from './curriculumA1A2Extra';
import { germanB1ExtraLessons, germanB2ExtraLessons } from './curriculumB1B2Extra';
import { germanC1ExtraLessons, germanC2ExtraLessons } from './curriculumC1C2Extra';

const coreA1Lessons: Lesson[] = [
  {
    id: 'de-l1',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'Greetings & V2 Word Order',
    subtitle: 'Say hello across Germany, Austria, and Switzerland — and lock the verb in slot 2',
    durationMin: 6,
    concepts: [
      {
        heading: 'The Golden V2 Rule',
        body: 'In a German main statement, the conjugated verb ALWAYS sits in position 2—even when a time word or place comes first. If you start with "Heute" or "Morgen", the subject simply slides behind the verb.',
        tip: 'Think "Topic + Verb + Subject + Rest": Heute gehe ich ins Café.',
        examples: [
          { target: 'Ich wohne in München.', english: 'I live in Munich.' },
          { target: 'Heute lerne ich Deutsch.', english: 'Today I am learning German.', note: 'Heute (1) + lerne (2) + ich (3)' },
          { target: 'Guten Morgen, wie geht es Ihnen?', english: 'Good morning, how are you? (formal)' },
          { target: 'Grüß Gott! Ich heiße Lukas.', english: 'Hello! My name is Lukas.', note: 'Warm greeting in Bavaria & Austria' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which sentence obeys the German V2 rule?',
        options: ['Morgen ich fahre nach Wien.', 'Morgen fahre ich nach Wien.', 'Morgen nach Wien ich fahre.', 'Fahre morgen ich nach Wien.'],
        correctIndex: 1,
        explanation: 'Position 1 is Morgen, so the verb fahre MUST come in Position 2.'
      },
      {
        type: 'cloze',
        sentence: 'Heute ___ ich einen Kaffee.',
        translation: 'Today I am drinking a coffee.',
        answer: 'trinke',
        hint: 'trinken (ich)',
        explanation: 'After Heute (pos. 1), the conjugated verb trinke takes position 2.'
      },
      {
        type: 'build',
        english: 'Tomorrow I am going to Berlin.',
        tokens: ['Morgen', 'fahre', 'ich', 'nach', 'Berlin.'],
        answer: 'Morgen fahre ich nach Berlin.',
        explanation: 'Time word first → verb in position 2 → subject third.'
      }
    ]
  },
  {
    id: 'de-l2',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'Der, Die, Das & Grammatical Gender',
    subtitle: 'Learn every noun with its article and recognize reliable gender endings',
    durationMin: 6,
    concepts: [
      {
        heading: 'Three Genders + Reliable Endings',
        body: 'German nouns are always capitalized and carry one of three genders: masculine (der), feminine (die), or neuter (das). All plurals take die. Suffixes give away the gender of thousands of words.',
        tip: '-ung, -heit, -keit, -schaft, -tät are ALWAYS feminine (die); -chen and -lein are ALWAYS neuter (das).',
        examples: [
          { target: 'der Kaffee, der Zug, der Lehrer', english: 'the coffee, the train, the teacher (masc.)' },
          { target: 'die Zeitung, die Freiheit, die Bäckerei', english: 'the newspaper, freedom, the bakery (fem.)' },
          { target: 'das Brötchen, das Haus, das Wasser', english: 'the bread roll, the house, the water (neut.)' }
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
        prompt: 'Which article goes with "Brötchen" (bread roll)?',
        options: ['der', 'die', 'das', 'dem'],
        correctIndex: 2,
        explanation: 'Diminutives ending in -chen are always neuter → das Brötchen.'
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
    id: 'de-l3',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'The Accusative Case: Direct Objects',
    subtitle: 'Spot masculine direct objects where der → den and ein → einen',
    durationMin: 7,
    concepts: [
      {
        heading: 'Only Masculine Changes!',
        body: 'The accusative case marks the direct object—the thing being bought, seen, eaten, or had. The best news in A1 German: feminine (die/eine), neuter (das/ein), and plural (die) do not change at all. Only masculine shifts: der → den, ein → einen, kein → keinen.',
        tip: 'Ask "Whom or what?" after verbs like haben, kaufen, brauchen, sehen, trinken.',
        examples: [
          { target: 'Ich kaufe einen Kaffee.', english: 'I am buying a coffee.', note: 'der Kaffee → einen Kaffee' },
          { target: 'Er liest das Buch.', english: 'He is reading the book.', note: 'neuter das stays das' },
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
  },
  {
    id: 'de-l4',
    unit: 'Unit 1 · Foundations',
    level: 'A1',
    title: 'Everyday Verbs & Stem-Changers',
    subtitle: 'Conjugate regular verbs plus a→ä and e→i/ie shifts in du & er/sie/es',
    durationMin: 7,
    concepts: [
      {
        heading: 'Present Tense Pattern + Stem Shifts',
        body: 'Regular verbs add -e, -st, -t, -en, -t, -en to the stem. A small group of high-frequency strong verbs shift their stem vowel ONLY in du and er/sie/es: fahren → fährst/fährt, sprechen → sprichst/spricht, lesen → liest.',
        tip: 'Wir, ihr, and sie/Sie NEVER change their stem vowel in the present tense.',
        examples: [
          { target: 'Du sprichst sehr gut Deutsch.', english: 'You speak German very well.', note: 'sprechen: e → i' },
          { target: 'Er fährt mit dem Zug zur Arbeit.', english: 'He takes the train to work.', note: 'fahren: a → ä' },
          { target: 'Sie liest gern historische Romane.', english: 'She likes reading historical novels.', note: 'lesen: e → ie' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Mein Bruder ___ morgen nach Hamburg. (fahren)',
        translation: 'My brother is driving to Hamburg tomorrow.',
        answer: 'fährt',
        hint: 'a → ä in er/sie/es',
        explanation: 'fahren shifts a → ä in 3rd-person singular: er fährt.'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Was ___ du gern zum Frühstück?" (essen)',
        options: ['esst', 'isst', 'essest', 'esse'],
        correctIndex: 1,
        explanation: 'essen shifts e → i in du: du isst.'
      },
      {
        type: 'cloze',
        sentence: 'Er ___ seine Jacke mit. (nehmen)',
        translation: 'He is taking his jacket along.',
        answer: 'nimmt',
        hint: 'nehmen → er ...',
        explanation: 'nehmen shifts e → i and doubles m: er nimmt.'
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

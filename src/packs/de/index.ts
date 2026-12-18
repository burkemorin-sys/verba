import { LanguagePack, StoryToken } from '../../types';

const DE_LEX: Record<string, { lemma: string; pos: string; en: string; note?: string }> = {
  'guten': { lemma: 'gut', pos: 'adj.', en: 'good (acc.)' },
  'morgen': { lemma: 'Morgen', pos: 'n. (m.)', en: 'morning / tomorrow' },
  'ich': { lemma: 'ich', pos: 'pron.', en: 'I' },
  'bin': { lemma: 'sein', pos: 'v.', en: 'am' },
  'heißt': { lemma: 'heißen', pos: 'v.', en: 'is called' },
  'heiße': { lemma: 'heißen', pos: 'v.', en: 'am called' },
  'und': { lemma: 'und', pos: 'conj.', en: 'and' },
  'wohne': { lemma: 'wohnen', pos: 'v.', en: 'I live' },
  'in': { lemma: 'in', pos: 'prep.', en: 'in / into' },
  'münchen': { lemma: 'München', pos: 'prop. n.', en: 'Munich' },
  'jeden': { lemma: 'jeder', pos: 'adj.', en: 'every (masc. acc.)' },
  'tag': { lemma: 'Tag', pos: 'n. (m.)', en: 'day' },
  'gehe': { lemma: 'gehen', pos: 'v.', en: 'I go / walk' },
  'zur': { lemma: 'zu + der', pos: 'contr.', en: 'to the (fem. dat.)' },
  'bäckerei': { lemma: 'Bäckerei', pos: 'n. (f.)', en: 'bakery' },
  'um': { lemma: 'um', pos: 'prep.', en: 'around / at' },
  'die': { lemma: 'die', pos: 'art.', en: 'the (fem. / pl.)' },
  'ecke': { lemma: 'Ecke', pos: 'n. (f.)', en: 'corner' },
  'dort': { lemma: 'dort', pos: 'adv.', en: 'there' },
  'kaufe': { lemma: 'kaufen', pos: 'v.', en: 'I buy' },
  'ein': { lemma: 'ein', pos: 'art.', en: 'a / an (masc./neut.)' },
  'frisches': { lemma: 'frisch', pos: 'adj.', en: 'fresh (neut.)' },
  'brötchen': { lemma: 'Brötchen', pos: 'n. (n.)', en: 'bread roll' },
  'einen': { lemma: 'ein', pos: 'art.', en: 'a / an (masc. acc.)', note: 'Accusative masculine: der → den, ein → einen.' },
  'kaffee': { lemma: 'Kaffee', pos: 'n. (m.)', en: 'coffee' },
  'mit': { lemma: 'mit', pos: 'prep.', en: 'with (always dative!)' },
  'milch': { lemma: 'Milch', pos: 'n. (f.)', en: 'milk' },
  'der': { lemma: 'der', pos: 'art.', en: 'the (masc. nom. / fem. dat.)' },
  'bäcker': { lemma: 'Bäcker', pos: 'n. (m.)', en: 'baker' },
  'ist': { lemma: 'sein', pos: 'v.', en: 'is' },
  'immer': { lemma: 'immer', pos: 'adv.', en: 'always' },
  'sehr': { lemma: 'sehr', pos: 'adv.', en: 'very' },
  'freundlich': { lemma: 'freundlich', pos: 'adj.', en: 'friendly' },
  'danach': { lemma: 'danach', pos: 'adv.', en: 'afterward' },
  'fahre': { lemma: 'fahren', pos: 'v.', en: 'I ride / drive' },
  'dem': { lemma: 'der/das', pos: 'art.', en: 'the (masc./neut. dat.)' },
  'zug': { lemma: 'Zug', pos: 'n. (m.)', en: 'train' },
  'arbeit': { lemma: 'Arbeit', pos: 'n. (f.)', en: 'work' },
  'am': { lemma: 'an + dem', pos: 'contr.', en: 'on the / at the' },
  'wochenende': { lemma: 'Wochenende', pos: 'n. (n.)', en: 'weekend' },
  'fahren': { lemma: 'fahren', pos: 'v.', en: 'we drive / travel' },
  'wir': { lemma: 'wir', pos: 'pron.', en: 'we' },
  'oft': { lemma: 'oft', pos: 'adv.', en: 'often' },
  'berge': { lemma: 'Berg', pos: 'n. (m.)', en: 'mountains' },
  'das': { lemma: 'das', pos: 'art.', en: 'the (neut.)' },
  'wetter': { lemma: 'Wetter', pos: 'n. (n.)', en: 'weather' },
  'heute': { lemma: 'heute', pos: 'adv.', en: 'today' },
  'klar': { lemma: 'klar', pos: 'adj.', en: 'clear' },
  'kühl': { lemma: 'kühl', pos: 'adj.', en: 'cool' },
  'meine': { lemma: 'mein', pos: 'poss.', en: 'my (fem./pl.)' },
  'schwester': { lemma: 'Schwester', pos: 'n. (f.)', en: 'sister' },
  'nimmt': { lemma: 'nehmen', pos: 'v.', en: 'takes', note: 'Stem-changing verb: nehmen → nimmt.' },
  'eine': { lemma: 'ein', pos: 'art.', en: 'a / an (fem.)' },
  'warme': { lemma: 'warm', pos: 'adj.', en: 'warm' },
  'jacke': { lemma: 'Jacke', pos: 'n. (f.)', en: 'jacket' },
  'wandern': { lemma: 'wandern', pos: 'v.', en: 'we hike' },
  'zwei': { lemma: 'zwei', pos: 'num.', en: 'two' },
  'stunden': { lemma: 'Stunde', pos: 'n. (f.)', en: 'hours' },
  'essen': { lemma: 'essen', pos: 'v.', en: 'we eat' },
  'später': { lemma: 'spät', pos: 'adv.', en: 'later' },
  'einer': { lemma: 'ein', pos: 'art.', en: 'a (fem. dat.)' },
  'hütte': { lemma: 'Hütte', pos: 'n. (f.)', en: 'mountain hut' }
};

function tokDe(text: string): StoryToken[] {
  const parts = text.match(/[A-Za-zÄÖÜäöüß]+|[^A-Za-zÄÖÜäöüß\s]+/g) || [];
  return parts.map((p) => {
    if (!/^[A-Za-zÄÖÜäöüß]+$/.test(p)) return { text: p, punct: true };
    const e = DE_LEX[p.toLowerCase()];
    return e ? { text: p, ...e } : { text: p, lemma: p, pos: 'word', en: p };
  });
}

export const germanPack: LanguagePack = {
  meta: {
    id: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    accentColor: '#C49A3A',
    accentSoftDark: 'rgba(196, 154, 58, 0.16)',
    accentSoftLight: 'rgba(196, 154, 58, 0.12)',
    scriptType: 'latin',
    defaultDialect: 'de-DE',
    dialects: [
      {
        id: 'de-DE',
        label: 'Standard German',
        shortLabel: 'Standard',
        bcp47: 'de-DE',
        voicePrefs: ['de-DE', 'de-AT', 'de-CH'],
        note: 'Hochdeutsch—understood across Germany, Austria, and Switzerland.'
      }
    ],
    specialChars: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
    phonetics: [
      {
        symbol: 'ä · ö · ü',
        name: 'Umlauts',
        guide: 'Round your lips as if saying "o/u" while your tongue says "e/i". Never ignore the two dots—they change meaning and grammar.',
        examples: [
          { word: 'schön', meaning: 'beautiful', note: 'ö = rounded "eh"' },
          { word: 'München', meaning: 'Munich', note: 'ü = rounded "ee"' },
          { word: 'Bäckerei', meaning: 'bakery', note: 'ä = open "eh"' }
        ]
      },
      {
        symbol: 'ch',
        name: 'Soft vs. Hard ch',
        guide: 'After e, i, ä, ö, ü it is a soft breathy hiss (ich); after a, o, u it is raspy in the back of the throat (Buch).',
        examples: [
          { word: 'ich / nicht', meaning: 'I / not', note: 'soft front ch' },
          { word: 'Buch / Nacht', meaning: 'book / night', note: 'hard back ch' }
        ]
      },
      {
        symbol: 'ß · ei · ie',
        name: 'Eszett & Vowel Pairs',
        guide: 'ß is always a sharp "ss" after long vowels. Pronounce the SECOND letter of ei ("eye") and ie ("ee")!',
        examples: [
          { word: 'Straße', meaning: 'street', note: 'sharp ss' },
          { word: 'Wein / Wien', meaning: 'wine / Vienna', note: 'ei = eye, ie = ee' }
        ]
      }
    ]
  },
  placement: [
    { id: 'de-p1', level: 'A1', prompt: 'Choose the right article: "Ich trinke ___ Kaffee." (der Kaffee)', options: ['der', 'den', 'dem', 'das'], correctIndex: 1, explanation: 'Masculine direct object (accusative) changes der → den.' },
    { id: 'de-p2', level: 'A1', prompt: 'Complete: "Wir ___ aus den USA."', options: ['komme', 'kommst', 'kommen', 'kommt'], correctIndex: 2, explanation: 'Wir takes the -en verb ending: kommen.' },
    { id: 'de-p3', level: 'A1', prompt: 'Pick the right word order: "Heute ___ ich nach Berlin."', options: ['fahre', 'ich fahre', 'gefahren', 'fährst'], correctIndex: 0, explanation: 'In German main clauses, the conjugated verb is ALWAYS in position 2 (V2 rule).' },
    { id: 'de-p4', level: 'A2', prompt: 'Choose the dative article: "Ich fahre mit ___ Zug." (der Zug)', options: ['der', 'den', 'dem', 'das'], correctIndex: 2, explanation: '"Mit" always triggers the dative case: der → dem.' },
    { id: 'de-p5', level: 'A2', prompt: 'Complete the Perfekt past: "Gestern ___ ich ein Buch gelesen."', options: ['bin', 'habe', 'war', 'werde'], correctIndex: 1, explanation: 'Most verbs form the spoken past (Perfekt) with haben + past participle.' },
    { id: 'de-p6', level: 'B1', prompt: 'Pick the subordinate clause word order: "Ich lerne Deutsch, weil ich in Wien ___."', options: ['arbeiten möchte', 'möchte arbeiten', 'arbeite möchte', 'will arbeiten'], correctIndex: 0, explanation: 'After "weil", the conjugated verb moves to the very end: "...arbeiten möchte."' }
  ],
  curriculum: [
    {
      id: 'de-l1', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Greetings, Capitalized Nouns & V2 Order',
      subtitle: 'How German sentences lock the verb in position 2',
      durationMin: 6,
      concepts: [
        {
          heading: 'Every Noun Is Capitalized & Verb Sits in Slot 2',
          body: 'In German, every noun starts with a capital letter (der Kaffee, das Haus). In statements, the conjugated verb ALWAYS occupies the second slot—even when a time word like "Heute" comes first.',
          examples: [
            { target: 'Ich wohne in München.', english: 'I live in Munich.' },
            { target: 'Heute lerne ich Deutsch.', english: 'Today I am learning German.', note: 'Heute (1) + lerne (2) + ich (3).' }
          ]
        }
      ],
      exercises: [
        { type: 'choice', prompt: 'Which sentence obeys the V2 rule?', options: ['Morgen ich gehe arbeiten.', 'Morgen gehe ich arbeiten.', 'Gehe morgen ich arbeiten.', 'Ich morgen gehe arbeiten.'], correctIndex: 1, explanation: 'Time word first → verb stays in slot 2 → subject moves right after: "Morgen gehe ich arbeiten."' },
        { type: 'cloze', sentence: 'Guten Tag, ich ___ Anna.', translation: 'Good day, my name is Anna.', answer: 'heiße', explanation: 'Heißen (to be called) takes -e for ich: ich heiße.' }
      ]
    },
    {
      id: 'de-l2', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Noun Genders: der, die, das',
      subtitle: 'Learning every noun together with its article',
      durationMin: 7,
      concepts: [
        {
          heading: 'Three Genders + Universal Plural "die"',
          body: 'German nouns are masculine (der), feminine (die), or neuter (das). All plurals take die. Helpful clues: -ung/-heit/-keit/-ei are always feminine (die Bäckerei); -chen/-lein are always neuter (das Brötchen).',
          examples: [
            { target: 'der Kaffee · die Milch · das Wasser', english: 'the coffee · the milk · the water' },
            { target: 'ein Kaffee · eine Milch · ein Wasser', english: 'a coffee · a milk · a water' }
          ]
        }
      ],
      exercises: [
        { type: 'choice', prompt: 'What is the gender of "Brötchen" (bread roll)?', options: ['der', 'die', 'das'], correctIndex: 2, explanation: 'Nouns ending in -chen are ALWAYS neuter (das Brötchen).' },
        { type: 'choice', prompt: 'What is the gender of "Bäckerei" (bakery)?', options: ['der', 'die', 'das'], correctIndex: 1, explanation: 'Nouns ending in -ei are always feminine (die Bäckerei).' }
      ]
    },
    {
      id: 'de-l3', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Accusative Case (der → den)',
      subtitle: 'Only masculine changes for direct objects!',
      durationMin: 7,
      concepts: [
        {
          heading: 'The Direct Object Shift',
          body: 'When a noun is the direct object of a verb (I buy X, I see X, I have X), feminine (die), neuter (das), and plural (die) stay unchanged. ONLY masculine shifts: der → den, ein → einen, mein → meinen.',
          examples: [
            { target: 'Ich kaufe einen Kaffee und ein Brötchen.', english: 'I buy a coffee (m. acc.) and a bread roll (n. acc.).' },
            { target: 'Ich sehe den Zug.', english: 'I see the train.' }
          ]
        }
      ],
      exercises: [
        { type: 'cloze', sentence: 'Ich habe ___ Bruder. (der Bruder)', translation: 'I have a brother.', answer: 'einen', explanation: 'Haben takes the accusative; masculine ein → einen.' },
        { type: 'choice', prompt: 'Complete: "Wir trinken ___ Tee." (der Tee)', options: ['der', 'den', 'das', 'dem'], correctIndex: 1, explanation: 'Direct object masculine der → den.' }
      ]
    },
    {
      id: 'de-l4', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Dative Case with Prepositions (mit, zu, in)',
      subtitle: 'Expressing "with", "to", and static location',
      durationMin: 8,
      concepts: [
        {
          heading: 'Dative Articles: dem · der · dem · den (+n)',
          body: 'Prepositions like mit (with), zu (to), von (from), and aus (out of) ALWAYS take the dative: masculine & neuter become dem (einem), feminine becomes der (einer).',
          examples: [
            { target: 'Ich fahre mit dem Zug.', english: 'I travel by train (der Zug → dem Zug).' },
            { target: 'Ich gehe zur (= zu der) Bäckerei.', english: 'I walk to the bakery (die Bäckerei → der Bäckerei).' }
          ]
        }
      ],
      exercises: [
        { type: 'cloze', sentence: 'Er kommt mit ___ Auto. (das Auto)', translation: 'He is coming by car.', answer: 'dem', explanation: 'Mit + neuter das → dem Auto.' },
        { type: 'choice', prompt: 'What does "zur" contract?', options: ['zu + der', 'zu + dem', 'zu + das', 'zu + den'], correctIndex: 0, explanation: 'zur = zu + der (feminine dative).' }
      ]
    }
  ],
  deck: [
    ['de-1', 'A1', 'top-500', 'Guten Morgen, wie geht es Ihnen?', 'wie geht', 'Good morning, how are you? (formal)', 'Literally: "how goes it to you?" (dative).', 'Greetings'],
    ['de-2', 'A1', 'top-500', 'Ich heiße Lukas und wohne in Utah.', 'heiße', 'My name is Lukas and I live in Utah.', 'Heißen = to be called.', 'Introductions'],
    ['de-3', 'A1', 'top-500', 'Ich hätte gern einen Kaffee mit Milch.', 'einen Kaffee', 'I would like a coffee with milk.', 'Masculine accusative: ein → einen.', 'Café'],
    ['de-4', 'A1', 'top-500', 'Wo ist der Bahnhof, bitte?', 'Bahnhof', 'Where is the train station, please?', 'Der Bahnhof (masculine).', 'Travel'],
    ['de-5', 'A1', 'top-500', 'Heute lerne ich zwanzig Minuten Deutsch.', 'lerne ich', 'Today I am studying German for twenty minutes.', 'V2 rule: verb stays in position 2.', 'Word Order'],
    ['de-6', 'A1', 'top-500', 'Ich fahre jeden Morgen mit dem Zug.', 'mit dem', 'I take the train every morning.', 'Mit always requires dative: der → dem.', 'Dative'],
    ['de-7', 'A1', 'top-500', 'Wir haben zwei freundliche Hunde.', 'haben', 'We have two friendly dogs.', 'Plural of der Hund is die Hunde.', 'Family'],
    ['de-8', 'A1', 'top-500', 'Kannst du bitte etwas langsamer sprechen?', 'langsamer', 'Can you please speak a bit more slowly?', 'Modal verb (kannst) sends infinitive (sprechen) to the end!', 'Modals'],
    ['de-9', 'A1', 'top-500', 'Ich verstehe dieses Wort noch nicht.', 'verstehe', 'I do not understand this word yet.', 'Noch nicht = not yet.', 'Everyday'],
    ['de-10', 'A1', 'top-500', 'Das Wetter ist heute sonnig und kühl.', 'Das Wetter', 'The weather is sunny and cool today.', 'Neuter noun: das Wetter.', 'Weather'],
    ['de-11', 'A1', 'top-500', 'Die Rechnung, bitte. Kann ich mit Karte zahlen?', 'mit Karte', 'The check, please. Can I pay by card?', 'Zahlen = to pay.', 'Restaurant'],
    ['de-12', 'A1', 'top-500', 'Mein Bruder arbeitet als Arzt in Berlin.', 'arbeitet', 'My brother works as a doctor in Berlin.', 'Professions after als drop the article.', 'Work'],
    ['de-13', 'A1', 'top-500', 'Ich möchte ein Zimmer für drei Nächte buchen.', 'möchte', 'I would like to book a room for three nights.', 'Möchten + infinitive at the end.', 'Travel'],
    ['de-14', 'A1', 'top-500', 'Es tut mir leid, ich bin zu spät.', 'tut mir leid', 'I am sorry, I am too late.', 'Idiom: es tut mir leid.', 'Politeness'],
    ['de-15', 'A1', 'top-500', 'Ich gehe am Samstag auf den Markt.', 'auf den Markt', 'I go to the market on Saturday.', 'Motion toward takes accusative (den Markt).', 'Daily Life'],
    ['de-16', 'A1', 'top-500', 'Das Brötchen aus der Bäckerei ist warm.', 'Das Brötchen', 'The bread roll from the bakery is warm.', '-chen nouns are always neuter (das).', 'Gender'],
    ['de-17', 'A1', 'top-500', 'Wir wandern oft in den Bergen.', 'in den Bergen', 'We often hike in the mountains.', 'Static location uses dative plural (den + -n).', 'Dative'],
    ['de-18', 'A1', 'top-500', 'Ich trinke lieber Wasser ohne Kohlensäure.', 'ohne', 'I prefer drinking still water (without carbonation).', 'Lieber = preferably.', 'Restaurant'],
    ['de-19', 'A1', 'top-500', 'Wann fährt der nächste Zug nach Wien ab?', 'fährt', 'When does the next train to Vienna depart?', 'Separable verb abfahren splits: fährt ... ab.', 'Separable Verbs'],
    ['de-20', 'A1', 'top-500', 'Ich mache jeden Tag einen kurzen Spaziergang.', 'einen', 'I take a short walk every day.', 'Der Spaziergang → accusative einen.', 'Daily Life'],
    ['de-21', 'A1', 'top-500', 'Hast du morgen Abend Zeit?', 'Hast du', 'Do you have time tomorrow evening?', 'Yes/no questions put the verb in slot 1.', 'Questions'],
    ['de-22', 'A1', 'top-500', 'Das Buch liegt auf dem Tisch.', 'auf dem', 'The book is lying on the table.', 'Static position → dative (dem Tisch).', 'Dative'],
    ['de-23', 'A1', 'top-500', 'Ich lege das Buch auf den Tisch.', 'auf den', 'I put the book onto the table.', 'Movement onto → accusative (den Tisch).', 'Accusative'],
    ['de-24', 'A1', 'top-500', 'Vielen Dank für deine schnelle Hilfe.', 'für deine', 'Many thanks for your quick help.', 'Für always takes accusative.', 'Politeness'],
    ['de-25', 'A1', 'top-500', 'Ich brauche eine warme Jacke für den Winter.', 'eine warme', 'I need a warm jacket for winter.', 'Die Jacke (feminine).', 'Clothing'],
    ['de-26', 'A1', 'top-500', 'Wie viel kostet eine Fahrkarte?', 'Wie viel', 'How much does a transit ticket cost?', 'Die Fahrkarte = ticket.', 'Travel'],
    ['de-27', 'A1', 'top-500', 'Gestern habe ich meine Eltern angerufen.', 'habe', 'Yesterday I called my parents.', 'Perfekt past: haben + past participle at end.', 'Perfekt'],
    ['de-28', 'A1', 'top-500', 'Letztes Jahr sind wir nach Österreich gereist.', 'sind', 'Last year we traveled to Austria.', 'Motion verbs form Perfekt with sein (sind gereist).', 'Perfekt'],
    ['de-29', 'A1', 'top-500', 'Es gibt hier einen schönen Park.', 'Es gibt', 'There is a beautiful park here.', 'Es gibt always takes the accusative (einen Park)!', 'Accusative'],
    ['de-30', 'A1', 'top-500', 'Ich freue mich sehr auf das Wochenende.', 'freue mich', 'I am really looking forward to the weekend.', 'Sich freuen auf = to look forward to.', 'Reflexives']
  ].map(([id, level, freqBand, sentence, clozeTarget, translation, literalNote, grammarTag]) => ({
    id, level: level as 'A1', freqBand: freqBand as 'top-500', sentence, clozeTarget, translation, literalNote, grammarTag
  })),
  stories: [
    {
      id: 'de-st-1', level: 'A1', title: 'Morgens in München', subtitle: 'A morning walk to the corner bakery', category: 'Everyday Life', readingMin: 2,
      sentences: [
        { id: 'd1', text: 'Guten Morgen! Ich heiße Lukas und wohne in München.', english: 'Good morning! My name is Lukas and I live in Munich.', tokens: tokDe('Guten Morgen! Ich heiße Lukas und wohne in München.') },
        { id: 'd2', text: 'Jeden Tag gehe ich zur Bäckerei um die Ecke.', english: 'Every day I walk to the bakery around the corner.', tokens: tokDe('Jeden Tag gehe ich zur Bäckerei um die Ecke.') },
        { id: 'd3', text: 'Dort kaufe ich ein frisches Brötchen und einen Kaffee mit Milch.', english: 'There I buy a fresh bread roll and a coffee with milk.', tokens: tokDe('Dort kaufe ich ein frisches Brötchen und einen Kaffee mit Milch.') },
        { id: 'd4', text: 'Der Bäcker ist immer sehr freundlich.', english: 'The baker is always very friendly.', tokens: tokDe('Der Bäcker ist immer sehr freundlich.') },
        { id: 'd5', text: 'Danach fahre ich mit dem Zug zur Arbeit.', english: 'Afterward I take the train to work.', tokens: tokDe('Danach fahre ich mit dem Zug zur Arbeit.') }
      ]
    },
    {
      id: 'de-st-2', level: 'A1', title: 'Wochenende in den Bergen', subtitle: 'Hiking in crisp mountain air', category: 'Nature', readingMin: 2,
      sentences: [
        { id: 'dw1', text: 'Am Wochenende fahren wir oft in die Berge.', english: 'On the weekend we often drive to the mountains.', tokens: tokDe('Am Wochenende fahren wir oft in die Berge.') },
        { id: 'dw2', text: 'Das Wetter ist heute klar und kühl.', english: 'The weather is clear and cool today.', tokens: tokDe('Das Wetter ist heute klar und kühl.') },
        { id: 'dw3', text: 'Meine Schwester nimmt immer eine warme Jacke mit.', english: 'My sister always brings a warm jacket along.', tokens: tokDe('Meine Schwester nimmt immer eine warme Jacke mit.') },
        { id: 'dw4', text: 'Wir wandern zwei Stunden und essen später in einer Hütte.', english: 'We hike for two hours and eat later in a mountain hut.', tokens: tokDe('Wir wandern zwei Stunden und essen später in einer Hütte.') }
      ]
    }
  ],
  conjugation: {
    supported: true,
    tenseLabels: { present: 'Present (Präsens)' },
    pronounsByDialect: { 'de-DE': ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'] },
    verbs: [
      { id: 'de-sein', infinitive: 'sein', english: 'to be', regular: false, tenses: { present: { forms: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'] } } },
      { id: 'de-haben', infinitive: 'haben', english: 'to have', regular: false, tenses: { present: { forms: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'] } } },
      { id: 'de-gehen', infinitive: 'gehen', english: 'to go', regular: true, tenses: { present: { forms: ['gehe', 'gehst', 'geht', 'gehen', 'geht', 'gehen'] } } },
      { id: 'de-fahren', infinitive: 'fahren', english: 'to drive / travel', regular: false, tenses: { present: { forms: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'] } } },
      { id: 'de-sprechen', infinitive: 'sprechen', english: 'to speak', regular: false, tenses: { present: { forms: ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'] } } },
      { id: 'de-koennen', infinitive: 'können', english: 'can / to be able', regular: false, tenses: { present: { forms: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'] } } }
    ]
  },
  grammarDrills: [
    {
      id: 'de-gd-cases', title: 'Gender & Cases (der / die / das / den / dem)', subtitle: 'Master Nominative, Accusative, and Dative articles', level: 'A1',
      cheatSheet: {
        title: 'German Article Map',
        points: [
          'Nominative (subject): der (m), die (f), das (n), die (pl).',
          'Accusative (direct object, für, ohne, durch): ONLY masculine changes → den / einen.',
          'Dative (mit, zu, aus, von, static location): dem (m), der (f), dem (n), den + -n (pl).'
        ]
      },
      questions: [
        { id: 'dc1', prompt: 'Direct object (der Kaffee):', sentence: 'Ich trinke ___ Kaffee.', options: ['der', 'den', 'dem', 'das'], correctIndex: 1, explanation: 'Masculine accusative: der → den.' },
        { id: 'dc2', prompt: 'After "mit" (der Zug):', sentence: 'Wir fahren mit ___ Zug.', options: ['der', 'den', 'dem', 'das'], correctIndex: 2, explanation: 'Mit always takes dative: der → dem.' },
        { id: 'dc3', prompt: 'Direct object (das Buch):', sentence: 'Sie liest ___ Buch.', options: ['der', 'den', 'dem', 'das'], correctIndex: 3, explanation: 'Neuter das stays das in the accusative.' },
        { id: 'dc4', prompt: 'After "mit" (die Familie):', sentence: 'Er reist mit ___ Familie.', options: ['die', 'der', 'dem', 'den'], correctIndex: 1, explanation: 'Feminine dative: die → der.' },
        { id: 'dc5', prompt: 'After "es gibt" (der Park):', sentence: 'Hier gibt es ___ schönen Park.', options: ['ein', 'einen', 'einem', 'einer'], correctIndex: 1, explanation: '"Es gibt" always takes the accusative: einen.' },
        { id: 'dc6', prompt: 'Static location (der Tisch):', sentence: 'Die Tasse steht auf ___ Tisch.', options: ['der', 'den', 'dem', 'das'], correctIndex: 2, explanation: 'Static position ("where?") takes dative: dem Tisch.' }
      ]
    }
  ],
  shadowing: [
    { id: 'de-sh-1', level: 'A1', text: 'Guten Morgen, ich hätte gern einen Kaffee mit Milch, bitte.', english: 'Good morning, I would like a coffee with milk, please.', focus: 'Umlaut ä & polite cadence' },
    { id: 'de-sh-2', level: 'A1', text: 'Entschuldigung, wie komme ich zum Hauptbahnhof?', english: 'Excuse me, how do I get to the main train station?', focus: 'Soft ch (ich) & compound noun stress' },
    { id: 'de-sh-3', level: 'A1', text: 'Ich wohne in Utah und lerne jeden Tag ein bisschen Deutsch.', english: 'I live in Utah and learn a little German every day.', focus: 'V2 flow & crisp consonants' },
    { id: 'de-sh-4', level: 'A1', text: 'Können Sie das bitte noch einmal langsamer sagen?', english: 'Could you please say that one more time more slowly?', focus: 'Ö sound (können) & polite Sie' }
  ],
  roleplays: [
    {
      id: 'de-rp-1', level: 'A1', title: 'At a Munich Bakery', setting: 'Ordering breakfast at a local Bäckerei.', partnerRole: 'Baker',
      turns: [
        {
          id: 't1', partnerLine: 'Guten Morgen! Was darf es heute sein?', partnerEnglish: 'Good morning! What can I get for you today?',
          userPrompt: 'Ask for two bread rolls and a coffee with milk.',
          hints: ['Ich hätte gern...', 'zwei Brötchen und einen Kaffee mit Milch.'],
          quickReplies: ['Guten Morgen! Ich hätte gern zwei Brötchen und einen Kaffee mit Milch, bitte.'],
          modelAnswer: 'Guten Morgen! Ich hätte gern zwei frische Brötchen und einen Kaffee mit Milch, bitte.',
          modelEnglish: 'Good morning! I would like two fresh rolls and a coffee with milk, please.'
        },
        {
          id: 't2', partnerLine: 'Gern! Sonst noch etwas? Das macht zusammen fünf Euro zwanzig.', partnerEnglish: 'Gladly! Anything else? That comes to 5.20 euros.',
          userPrompt: 'Say that is all and ask if you can pay by card.',
          hints: ['Das ist alles, danke.', 'Kann ich mit Karte zahlen?'],
          quickReplies: ['Das ist alles, danke. Kann ich mit Karte zahlen?'],
          modelAnswer: 'Nein danke, das ist alles. Kann ich bitte mit Karte zahlen?',
          modelEnglish: 'No thanks, that is all. Can I pay by card, please?'
        }
      ]
    }
  ]
};

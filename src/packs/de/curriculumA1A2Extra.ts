import { Lesson } from '../../types';

export const germanA1ExtraLessons: Lesson[] = [
  {
    id: 'de-l5',
    unit: 'Unit 2 · Everyday Essentials',
    level: 'A1',
    title: 'Negation: Nicht vs. Kein',
    subtitle: 'Negate nouns with kein and verbs, adjectives, or specific items with nicht',
    durationMin: 6,
    concepts: [
      {
        heading: 'When to Use Kein vs. Nicht',
        body: 'Use kein- (declined like ein: kein, keine, keinen) to negate nouns with ein or no article. Use nicht to negate verbs, adjectives, adverbs, and nouns with definite articles or possessives.',
        tip: 'Ich habe keinen Hunger (noun) vs. Ich bin nicht müde (adjective).',
        examples: [
          { target: 'Ich habe leider keine Zeit.', english: 'Unfortunately I have no time.' },
          { target: 'Er trinkt keinen Kaffee.', english: 'He does not drink coffee.', note: 'masculine accusative keinen' },
          { target: 'Das Wetter ist heute nicht kalt.', english: 'The weather is not cold today.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Complete: "Ich habe ___ Auto." (das Auto)', options: ['nicht', 'kein', 'keine', 'keinen'], correctIndex: 1, explanation: 'Negating an indefinite neuter noun uses kein.' },
      { type: 'cloze', sentence: 'Wir verstehen das Wort ___.', translation: 'We do not understand the word.', answer: 'nicht', hint: 'negating a verb + definite noun', explanation: 'With a definite article (das Wort), negate the verb with nicht at the end.' },
      { type: 'build', english: 'She has no siblings.', tokens: ['Sie', 'hat', 'keine', 'Geschwister.'], answer: 'Sie hat keine Geschwister.', explanation: 'Plural nouns take keine.' },
      { type: 'cloze', sentence: 'Er hat leider ___ Zeit für einen Kaffee.', translation: 'Unfortunately he has no time for a coffee.', answer: 'keine', hint: 'negating feminine die Zeit', explanation: 'Negating an indefinite feminine noun uses keine.' }
    ]
  },
  {
    id: 'de-l6',
    unit: 'Unit 2 · Everyday Essentials',
    level: 'A1',
    title: 'Modal Verbs: Können, Müssen, Wollen',
    subtitle: 'Build the German Satzklammer (sentence bracket) with an infinitive at the end',
    durationMin: 7,
    concepts: [
      {
        heading: 'The Sentence Bracket (Satzklammer)',
        body: 'Modal verbs (können, müssen, wollen, dürfen, sollen, mögen) stand conjugated in position 2, while the main verb moves to the very end in its infinitive form. Note that ich and er/sie/es share the exact same form (ich kann / er kann).',
        tip: 'Everything else—time, place, objects—sits comfortably inside the bracket.',
        examples: [
          { target: 'Ich kann schon ein bisschen Deutsch sprechen.', english: 'I can already speak a little German.' },
          { target: 'Wir müssen morgen früh aufstehen.', english: 'We have to get up early tomorrow.' },
          { target: 'Willst du heute Abend ins Kino gehen?', english: 'Do you want to go to the cinema tonight?' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Er ___ heute leider nicht kommen. (können)', translation: 'Unfortunately he cannot come today.', answer: 'kann', hint: '3sg of können', explanation: 'können in 3sg is kann (no -t ending).' },
      { type: 'build', english: 'I have to buy bread today.', tokens: ['Ich', 'muss', 'heute', 'Brot', 'kaufen.'], answer: 'Ich muss heute Brot kaufen.', explanation: 'Modal muss in pos. 2, infinitive kaufen at the end.' },
      { type: 'choice', prompt: 'Which form is correct for "ihr" with müssen?', options: ['mussen', 'müsst', 'muss', 'musst'], correctIndex: 1, explanation: 'Plural forms keep the umlaut: wir müssen, ihr müsst.' },
      { type: 'cloze', sentence: '___ du mir bitte kurz helfen? (können)', translation: 'Can you please help me briefly?', answer: 'Kannst', hint: 'du form of können', explanation: 'können → du kannst.' }
    ]
  },
  {
    id: 'de-l7',
    unit: 'Unit 2 · Everyday Essentials',
    level: 'A1',
    title: 'Time, Days & Daily Routine',
    subtitle: 'Tell time in 12h and 24h German and use am / um / im effortlessly',
    durationMin: 6,
    concepts: [
      {
        heading: 'Am, Um, Im & Halb',
        body: 'Use um for clock times (um acht Uhr), am for days and parts of the day (am Montag, am Abend), and im for months and seasons (im Juli, im Winter). Watch out for "halb": halb acht means 7:30 (halfway TO eight)!',
        tip: 'halb + next hour: halb neun = 8:30, Viertel vor neun = 8:45, Viertel nach acht = 8:15.',
        examples: [
          { target: 'Der Zug fährt um halb acht ab.', english: 'The train departs at 7:30.' },
          { target: 'Am Samstag gehe ich auf den Markt.', english: 'On Saturday I go to the market.' },
          { target: 'Im Winter schneit es oft in den Alpen.', english: 'In winter it often snows in the Alps.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'What time is "halb zehn"?', options: ['10:30', '9:30', '9:15', '10:15'], correctIndex: 1, explanation: 'halb zehn means halfway to ten → 9:30.' },
      { type: 'cloze', sentence: 'Der Kurs beginnt ___ Montag ___ 18 Uhr.', translation: 'The course starts on Monday at 6 PM.', answer: 'am', hint: 'day preposition', explanation: 'Days take am (am Montag); clock times take um.' },
      { type: 'build', english: 'In July we travel to Austria.', tokens: ['Im', 'Juli', 'reisen', 'wir', 'nach', 'Österreich.'], answer: 'Im Juli reisen wir nach Österreich.', explanation: 'Months take im, followed by V2 verb reisen.' }
    ]
  },
  {
    id: 'de-l8',
    unit: 'Unit 2 · Everyday Essentials',
    level: 'A1',
    title: 'Ordering Food & Polite Requests',
    subtitle: 'Navigate cafés, bakeries, and restaurants with ich hätte gern & möchten',
    durationMin: 6,
    concepts: [
      {
        heading: 'Polite Ordering in German',
        body: 'Instead of a blunt "Ich will", native speakers use "Ich hätte gern..." (I would like to have...) or "Ich möchte..." (I would like...). To pay, ask "Zahlen, bitte!" or "Die Rechnung, bitte!"',
        tip: 'When splitting or paying together, the server asks: "Zusammen oder getrennt?"',
        examples: [
          { target: 'Ich hätte gern eine Brezel und einen Apfelsaft.', english: 'I would like a pretzel and an apple juice.' },
          { target: 'Möchten Sie noch etwas trinken?', english: 'Would you like anything else to drink?' },
          { target: 'Können wir bitte getrennt zahlen?', english: 'Can we please pay separately?' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Ich ___ gern eine Suppe und ein stilles Wasser.', translation: 'I would like a soup and a still water.', answer: 'hätte', hint: 'polite form of haben', explanation: 'Ich hätte gern... is the most natural polite ordering phrase.' },
      { type: 'choice', prompt: 'The server asks "Zusammen oder getrennt?" What are they asking?', options: ['Hot or cold?', 'For here or to go?', 'Together or separate (check)?', 'Cash or card?'], correctIndex: 2, explanation: 'Zusammen oder getrennt asks whether you are paying together or separately.' },
      { type: 'build', english: 'Could we please have the check?', tokens: ['Könnten', 'wir', 'bitte', 'die', 'Rechnung', 'haben?'], answer: 'Könnten wir bitte die Rechnung haben?', explanation: 'Polite question with modal Könnten + haben at the end.' }
    ]
  },
  {
    id: 'de-l9',
    unit: 'Unit 3 · Getting Around',
    level: 'A1',
    title: 'Separable Verbs (Trennbare Verben)',
    subtitle: 'Split prefixes like auf-, ein-, ab-, an-, and mit- to the end of the clause',
    durationMin: 7,
    concepts: [
      {
        heading: 'The Split-Prefix Bracket',
        body: 'Many everyday German verbs carry a stressed prefix (aufstehen, einkaufen, anrufen, mitkommen, abfahren). In a main clause, the stem conjugates in position 2 and the prefix flies to the very end.',
        tip: 'With a modal verb, the separable verb stays glued together at the end: Ich muss früh aufstehen.',
        examples: [
          { target: 'Ich stehe jeden Morgen um sieben Uhr auf.', english: 'I get up every morning at seven.' },
          { target: 'Wann kommt der Zug in Köln an?', english: 'When does the train arrive in Cologne?' },
          { target: 'Rufst du mich heute Abend an?', english: 'Will you call me tonight?' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Wir kaufen am Samstag auf dem Markt ___. (einkaufen)', translation: 'We shop at the market on Saturday.', answer: 'ein', hint: 'prefix of einkaufen', explanation: 'einkaufen splits: kaufen in pos. 2, ein at the end.' },
      { type: 'build', english: 'The bus departs at eight.', tokens: ['Der', 'Bus', 'fährt', 'um', 'acht', 'ab.'], answer: 'Der Bus fährt um acht ab.', explanation: 'abfahren splits into fährt ... ab.' },
      { type: 'choice', prompt: 'Complete with a modal: "Ich möchte heute nicht ___." (fernsehen)', options: ['sehe fern', 'fernsehen', 'sehen fern', 'fernsiehst'], correctIndex: 1, explanation: 'After a modal verb, separable verbs stay together as one infinitive at the end.' },
      { type: 'cloze', sentence: 'Ich stehe am Sonntag erst um neun Uhr ___. (aufstehen)', translation: 'On Sunday I don’t get up until nine o’clock.', answer: 'auf', hint: 'prefix of aufstehen', explanation: 'aufstehen splits: stehe ... auf.' }
    ]
  },
  {
    id: 'de-l10',
    unit: 'Unit 3 · Getting Around',
    level: 'A1',
    title: 'Directions & The Imperative',
    subtitle: 'Ask your way through a city and give friendly or formal instructions',
    durationMin: 6,
    concepts: [
      {
        heading: 'Giving Directions & Imperatives',
        body: 'German has three imperatives: du (drop -st: Geh! Nimm!), ihr (same as present: Geht! Nehmt!), and formal Sie (Verb + Sie: Gehen Sie! Nehmen Sie!). Key direction words: geradeaus (straight), links (left), rechts (right), an der Ampel (at the traffic light).',
        tip: 'Always add "bitte" or "mal" to keep imperatives warm and polite.',
        examples: [
          { target: 'Gehen Sie zuerst geradeaus und dann links.', english: 'Go straight first and then left. (formal)' },
          { target: 'Nimm bitte die U-Bahn bis zum Marienplatz.', english: 'Please take the subway to Marienplatz. (du)' },
          { target: 'Entschuldigung, wo ist die nächste Apotheke?', english: 'Excuse me, where is the nearest pharmacy?' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Formal imperative of "fahren": "___ bitte bis zur nächsten Kreuzung."', options: ['Fahren Sie', 'Fahrst du', 'Fährt ihr', 'Sie fahren'], correctIndex: 0, explanation: 'Formal imperative puts the verb first followed by Sie: Fahren Sie.' },
      { type: 'cloze', sentence: '___ bitte ein bisschen langsamer! (sprechen, du)', translation: 'Please speak a little more slowly!', answer: 'Sprich', hint: 'e→i stem change in du imperative', explanation: 'e→i verbs keep their stem change in the du imperative: Sprich!' },
      { type: 'build', english: 'Turn right at the corner.', tokens: ['Biegen', 'Sie', 'an', 'der', 'Ecke', 'rechts', 'ab.'], answer: 'Biegen Sie an der Ecke rechts ab.', explanation: 'Separable abbiegen puts ab at the end of the imperative.' }
    ]
  },
  {
    id: 'de-l11',
    unit: 'Unit 3 · Getting Around',
    level: 'A1',
    title: 'Possessive Determiners & Family',
    subtitle: 'Talk about people and belongings with mein, dein, sein, ihr, unser, Ihr',
    durationMin: 6,
    concepts: [
      {
        heading: 'Possessives Follow the Ein-Pattern',
        body: 'Possessive words (mein, dein, sein, ihr, unser, euer, ihr, Ihr) take the exact same endings as ein: no ending for masc./neut. nominative, -e for feminine and plural, and -en for masculine accusative.',
        tip: 'sein = his/its, ihr = her/their, Ihr (capitalized) = your (formal).',
        examples: [
          { target: 'Meine Schwester wohnt in Freiburg.', english: 'My sister lives in Freiburg.' },
          { target: 'Ich besuche morgen meinen Großvater.', english: 'I am visiting my grandfather tomorrow.', note: 'masc. acc. meinen' },
          { target: 'Wo arbeiten Ihre Eltern?', english: 'Where do your parents work? (formal)' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Wir treffen heute ___ Lehrer. (unser, m. acc.)', translation: 'We are meeting our teacher today.', answer: 'unseren', hint: 'masculine accusative', explanation: 'Lehrer is masculine direct object → unseren Lehrer.' },
      { type: 'choice', prompt: 'Choose the right form for "her brother" (der Bruder, nom.):', options: ['ihre Bruder', 'ihr Bruder', 'sein Bruder', 'ihren Bruder'], correctIndex: 1, explanation: 'her = ihr; masculine nominative takes no ending → ihr Bruder.' },
      { type: 'build', english: 'My parents live in Zurich.', tokens: ['Meine', 'Eltern', 'wohnen', 'in', 'Zürich.'], answer: 'Meine Eltern wohnen in Zürich.', explanation: 'Plural Eltern takes Meine.' }
    ]
  },
  {
    id: 'de-l12',
    unit: 'Unit 3 · Getting Around',
    level: 'A1',
    title: 'Home, Rooms & Es Gibt',
    subtitle: 'Describe apartments, neighborhoods, and what exists with es gibt + accusative',
    durationMin: 6,
    concepts: [
      {
        heading: 'Es Gibt Always Takes Accusative',
        body: '"Es gibt" means both "there is" and "there are"—it never changes to plural! The noun after "es gibt" is always in the accusative case, so masculine nouns take einen/den/keinen.',
        tip: 'In questions, invert it: Gibt es hier einen Park?',
        examples: [
          { target: 'In meiner Straße gibt es einen schönen Park.', english: 'In my street there is a nice park.', note: 'masculine acc. einen' },
          { target: 'Unsere Wohnung hat drei Zimmer und einen Balkon.', english: 'Our apartment has three rooms and a balcony.' },
          { target: 'Gibt es hier in der Nähe eine Buchhandlung?', english: 'Is there a bookstore nearby?' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'In diesem Viertel gibt es ___ tollen Markt. (ein)', translation: 'In this neighborhood there is a great market.', answer: 'einen', hint: 'es gibt + accusative', explanation: 'es gibt always governs the accusative; der Markt → einen.' },
      { type: 'choice', prompt: 'How do you say "There are many cafés here"?', options: ['Es geben viele Cafés hier.', 'Hier gibt es viele Cafés.', 'Hier sind es viele Cafés.', 'Es gibt viele Café.'], correctIndex: 1, explanation: 'es gibt stays singular even with plural nouns.' },
      { type: 'build', english: 'Is there a bakery near here?', tokens: ['Gibt', 'es', 'hier', 'eine', 'Bäckerei?'], answer: 'Gibt es hier eine Bäckerei?', explanation: 'Yes/no questions invert Gibt es.' }
    ]
  }
];

export const germanA2ExtraLessons: Lesson[] = [
  {
    id: 'de-l13',
    unit: 'Unit 4 · Past & Stories (A2)',
    level: 'A2',
    title: 'Perfekt with Haben',
    subtitle: 'Talk about what you did yesterday using haben + Partizip II',
    durationMin: 7,
    concepts: [
      {
        heading: 'Conversational Past with Haben',
        body: 'In spoken German, the Perfekt is the default past tense. Conjugated haben sits in position 2 and the past participle (Partizip II) sits at the end. Regular verbs form ge- + stem + -t (gemacht, gekauft); separable verbs tuck -ge- inside (eingekauft); -ieren and inseparable verbs (be-, ver-, er-) skip ge- (studiert, besucht).',
        tip: 'No ge- on be-, emp-, ent-, er-, ge-, miss-, ver-, zer- or -ieren!',
        examples: [
          { target: 'Gestern habe ich eine Suppe gekocht.', english: 'Yesterday I cooked a soup.' },
          { target: 'Wir haben unsere Freunde in Köln besucht.', english: 'We visited our friends in Cologne.', note: 'besuchen → besucht (no ge-)' },
          { target: 'Hast du am Wochenende eingekauft?', english: 'Did you go shopping on the weekend?', note: 'ein + ge + kauft' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Sie hat in Heidelberg Jura ___. (studieren)', translation: 'She studied law in Heidelberg.', answer: 'studiert', hint: '-ieren verbs skip ge-', explanation: 'Verbs ending in -ieren never take ge- → studiert.' },
      { type: 'choice', prompt: 'What is the Partizip II of "anrufen" (to call)?', options: ['geanrufen', 'angerufen', 'anruft', 'angeruft'], correctIndex: 1, explanation: 'Separable an- + ge + rufen (strong) → angerufen.' },
      { type: 'build', english: 'I bought a new book yesterday.', tokens: ['Ich', 'habe', 'gestern', 'ein', 'neues', 'Buch', 'gekauft.'], answer: 'Ich habe gestern ein neues Buch gekauft.', explanation: 'haben in pos. 2, participle gekauft at the end.' },
      { type: 'cloze', sentence: 'Wir haben gestern einen langen Brief ___. (schreiben)', translation: 'Yesterday we wrote a long letter.', answer: 'geschrieben', hint: 'strong Partizip II of schreiben', explanation: 'schreiben → geschrieben.' }
    ]
  },
  {
    id: 'de-l14',
    unit: 'Unit 4 · Past & Stories (A2)',
    level: 'A2',
    title: 'Perfekt with Sein & Irregular Participles',
    subtitle: 'Master verbs of motion, change of state, and strong -en participles',
    durationMin: 7,
    concepts: [
      {
        heading: 'When Sein Replaces Haben',
        body: 'Use sein as the auxiliary for verbs showing movement from A to B (gehen, fahren, fliegen, kommen, laufen), a change of state (aufwachen, einschlafen, werden), plus sein (gewesen) and bleiben (geblieben). Strong verbs end in -en instead of -t.',
        tip: 'Think "A → B or State A → State B = sein".',
        examples: [
          { target: 'Letzten Sommer sind wir nach Wien geflogen.', english: 'Last summer we flew to Vienna.' },
          { target: 'Er ist drei Tage in Basel geblieben.', english: 'He stayed in Basel for three days.' },
          { target: 'Ich bin heute schon um sechs aufgewacht.', english: 'I already woke up at six today.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Wir ___ am Sonntag lange durch den Wald gegangen.', translation: 'On Sunday we walked through the forest for a long time.', answer: 'sind', hint: 'auxiliary for gehen', explanation: 'gehen (motion) uses sein → wir sind gegangen.' },
      { type: 'choice', prompt: 'Pick the correct Perfekt of "bleiben": "Sie ___ zu Hause ___."', options: ['hat / gebleibt', 'ist / geblieben', 'hat / geblieben', 'ist / gebleibt'], correctIndex: 1, explanation: 'bleiben takes sein and strong participle geblieben.' },
      { type: 'build', english: 'The train arrived on time.', tokens: ['Der', 'Zug', 'ist', 'pünktlich', 'angekommen.'], answer: 'Der Zug ist pünktlich angekommen.', explanation: 'ankommen takes sein → ist angekommen.' }
    ]
  },
  {
    id: 'de-l15',
    unit: 'Unit 4 · Past & Stories (A2)',
    level: 'A2',
    title: 'The Dative Case: Indirect Objects',
    subtitle: 'Master dem / der / dem / den (+ -n) for recipients and dative prepositions',
    durationMin: 8,
    concepts: [
      {
        heading: 'Dative Articles & Core Prepositions',
        body: 'The dative marks the recipient ("to/for whom") and follows the 8 classic dative prepositions: aus, außer, bei, mit, nach, seit, von, zu. Articles shift to: masc. dem (einem), fem. der (einer), neut. dem (einem), plural den (+ -n on the noun).',
        tip: 'Memorize "m-r-m-n" (dem, der, dem, den) and the song "aus, außer, bei, mit, nach, seit, von, zu".',
        examples: [
          { target: 'Ich schenke meiner Mutter ein Buch.', english: 'I am giving my mother a book.', note: 'fem. dat. meiner' },
          { target: 'Er fährt mit dem Fahrrad zur Arbeit.', english: 'He rides his bike to work.', note: 'mit dem, zu der → zur' },
          { target: 'Sie spielt mit den Kindern im Garten.', english: 'She is playing with the children in the garden.', note: 'plural den Kindern' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Wir wohnen seit ___ Jahr in Leipzig. (ein Jahr, n.)', translation: 'We have lived in Leipzig for a year.', answer: 'einem', hint: 'seit + dative neuter', explanation: 'seit always takes dative; neuter ein → einem.' },
      { type: 'choice', prompt: 'Complete: "Ich schreibe ___ Freunden eine Karte." (die Freunde, pl.)', options: ['meine', 'meiner', 'meinen', 'meinem'], correctIndex: 2, explanation: 'Dative plural uses -en on the determiner and -n on the noun.' },
      { type: 'build', english: 'He is coming from the train station.', tokens: ['Er', 'kommt', 'vom', 'Bahnhof.'], answer: 'Er kommt vom Bahnhof.', explanation: 'von + dem contracts to vom.' },
      { type: 'cloze', sentence: 'Sie fährt jeden Morgen mit ___ Bus zur Uni. (der Bus)', translation: 'She takes the bus to university every morning.', answer: 'dem', hint: 'mit + dative masculine', explanation: 'mit always takes dative; der → dem.' }
    ]
  },
  {
    id: 'de-l16',
    unit: 'Unit 4 · Past & Stories (A2)',
    level: 'A2',
    title: 'Dative Verbs: Helfen, Gefallen, Gehören',
    subtitle: 'Use high-frequency verbs that govern a dative object directly',
    durationMin: 7,
    concepts: [
      {
        heading: 'Verbs That Love the Dative',
        body: 'Several essential German verbs take a dative object even when English uses a direct object: helfen (help), danken (thank), gefallen (please / like), gehören (belong to), schmecken (taste good to), passen (fit). Pronouns: mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen.',
        tip: 'To say "I like the city", flip it: Die Stadt gefällt mir (The city pleases me).',
        examples: [
          { target: 'Kannst du mir bitte kurz helfen?', english: 'Can you please help me briefly?' },
          { target: 'Diese Jacke gefällt mir sehr gut.', english: 'I really like this jacket.' },
          { target: 'Wem gehört der rote Rucksack?', english: 'Whose red backpack is this? (To whom does it belong?)' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Der Apfelstrudel schmeckt ___ fantastisch! (ich)', translation: 'The apple strudel tastes fantastic to me!', answer: 'mir', hint: 'dative of ich', explanation: 'schmecken takes dative → mir.' },
      { type: 'choice', prompt: 'Complete: "Ich danke ___ für die Einladung." (formal Sie)', options: ['Sie', 'Ihnen', 'Ihr', 'Euch'], correctIndex: 1, explanation: 'danken takes dative; formal Sie → Ihnen.' },
      { type: 'build', english: 'Do you like Munich?', tokens: ['Gefällt', 'dir', 'München?'], answer: 'Gefällt dir München?', explanation: 'München is the subject, dir is dative.' }
    ]
  },
  {
    id: 'de-l17',
    unit: 'Unit 5 · Space, Clauses & Past (A2)',
    level: 'A2',
    title: 'Two-Way Prepositions (Wechselpräpositionen)',
    subtitle: 'Decide between dative (Wo? location) and accusative (Wohin? motion)',
    durationMin: 8,
    concepts: [
      {
        heading: 'Wo? (Dative) vs. Wohin? (Accusative)',
        body: 'Nine prepositions—an, auf, hinter, in, neben, über, unter, vor, zwischen—switch case based on meaning. Static location (Wo? stehen, liegen, sitzen) takes dative; movement toward a destination (Wohin? stellen, legen, setzen, gehen) takes accusative.',
        tip: 'Note the verb pairs: stellen/stehen, legen/liegen, setzen/sitzen!',
        examples: [
          { target: 'Ich lege das Buch auf den Tisch.', english: 'I put the book onto the table. (Wohin? → Acc.)' },
          { target: 'Das Buch liegt auf dem Tisch.', english: 'The book is lying on the table. (Wo? → Dat.)' },
          { target: 'Wir gehen ins Theater und sitzen in der dritten Reihe.', english: 'We go into the theater (Acc.) and sit in the third row (Dat.).' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Complete: "Die Lampe hängt über ___ Tisch." (der Tisch, static)', options: ['den', 'dem', 'der', 'des'], correctIndex: 1, explanation: 'Static location (Wo?) takes dative → dem Tisch.' },
      { type: 'cloze', sentence: 'Er hängt das Bild an ___ Wand. (die Wand, motion)', translation: 'He hangs the picture on the wall.', answer: 'die', hint: 'Wohin? → accusative feminine', explanation: 'Motion/placement takes accusative; feminine stays die.' },
      { type: 'build', english: 'The keys are lying next to the laptop.', tokens: ['Die', 'Schlüssel', 'liegen', 'neben', 'dem', 'Laptop.'], answer: 'Die Schlüssel liegen neben dem Laptop.', explanation: 'liegen = static location → dative dem Laptop.' },
      { type: 'cloze', sentence: 'Ich stelle die Flasche in ___ Kühlschrank. (der Kühlschrank)', translation: 'I put the bottle into the refrigerator.', answer: 'den', hint: 'Wohin? → accusative masculine', explanation: 'stellen = motion/placement → accusative den.' }
    ]
  },
  {
    id: 'de-l18',
    unit: 'Unit 5 · Space, Clauses & Past (A2)',
    level: 'A2',
    title: 'Subordinate Clauses: Weil, Dass & Wenn',
    subtitle: 'Kick the conjugated verb to the end after subordinating conjunctions',
    durationMin: 7,
    concepts: [
      {
        heading: 'Nebensatz Word Order',
        body: 'Subordinating conjunctions like weil (because), dass (that), wenn (if/when), and obwohl (although) introduce a dependent clause preceded by a comma and send the conjugated verb to the very end. If the Nebensatz comes first, the main clause starts immediately with its verb ("Verb-Komma-Verb").',
        tip: 'Weil ich müde bin, gehe ich früh ins Bett. (bin, gehe = Verb, Verb!)',
        examples: [
          { target: 'Ich lerne Deutsch, weil ich bald nach Berlin ziehe.', english: 'I am learning German because I am moving to Berlin soon.' },
          { target: 'Ich glaube, dass das Konzert um acht beginnt.', english: 'I believe that the concert begins at eight.' },
          { target: 'Wenn es morgen sonnig ist, wandern wir am See.', english: 'If it is sunny tomorrow, we will hike by the lake.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Er kommt heute später, weil sein Zug Verspätung ___. (haben)', translation: 'He is arriving later today because his train is delayed.', answer: 'hat', hint: 'conjugated verb at the end', explanation: 'weil kicks hat to the end of the clause.' },
      { type: 'build', english: 'I know that she lives in Vienna.', tokens: ['Ich', 'weiß,', 'dass', 'sie', 'in', 'Wien', 'wohnt.'], answer: 'Ich weiß, dass sie in Wien wohnt.', explanation: 'dass sends wohnt to the final position.' },
      { type: 'choice', prompt: 'Complete: "Wenn ich Zeit habe, ___ ich dich an."', options: ['ich rufe', 'rufe', 'anrufe', 'gerufen'], correctIndex: 1, explanation: 'The whole wenn-clause is Position 1, so the main verb rufe comes immediately after the comma.' }
    ]
  },
  {
    id: 'de-l19',
    unit: 'Unit 5 · Space, Clauses & Past (A2)',
    level: 'A2',
    title: 'Präteritum of Sein, Haben & Modals',
    subtitle: 'Use war, hatte, konnte, musste, and wollte naturally in speech',
    durationMin: 6,
    concepts: [
      {
        heading: 'The Verbs You Always Tell in Präteritum',
        body: 'Even in casual conversation where Perfekt dominates, native speakers almost always use Präteritum for sein (war), haben (hatte), and the modal verbs (konnte, musste, wollte, durfte, sollte). Note that modal verbs drop their umlaut in the Präteritum!',
        tip: 'ich war / er war, ich hatte / er hatte, ich konnte / er konnte — 1sg and 3sg are identical.',
        examples: [
          { target: 'Gestern war das Wetter herrlich.', english: 'Yesterday the weather was wonderful.' },
          { target: 'Wir hatten leider keine Zeit für das Museum.', english: 'Unfortunately we had no time for the museum.' },
          { target: 'Ich musste bis sieben Uhr im Büro bleiben.', english: 'I had to stay in the office until seven.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Als Kind ___ ich jeden Tag Fahrrad fahren. (wollen)', translation: 'As a child I wanted to ride a bike every day.', answer: 'wollte', hint: 'Präteritum of wollen', explanation: 'ich wollte is the natural conversational past of wollen.' },
      { type: 'choice', prompt: 'Complete: "Letztes Jahr ___ wir in der Schweiz."', options: ['sind gewesen', 'waren', 'wart', 'hatten'], correctIndex: 1, explanation: 'wir waren is the idiomatic spoken past of sein.' },
      { type: 'build', english: 'She could not find the key.', tokens: ['Sie', 'konnte', 'den', 'Schlüssel', 'nicht', 'finden.'], answer: 'Sie konnte den Schlüssel nicht finden.', explanation: 'konnte drops the umlaut from können.' }
    ]
  },
  {
    id: 'de-l20',
    unit: 'Unit 5 · Space, Clauses & Past (A2)',
    level: 'A2',
    title: 'Reflexive Verbs in Daily Life',
    subtitle: 'Use sich freuen, sich beeilen, sich interessieren, and accusative vs. dative reflexives',
    durationMin: 7,
    concepts: [
      {
        heading: 'Accusative vs. Dative Reflexive Pronouns',
        body: 'Many everyday verbs are reflexive in German: sich freuen (be happy), sich beeilen (hurry), sich treffen (meet up), sich erinnern (remember). The pronouns mich/dich shift to mir/dir ONLY when there is another direct object (like a body part).',
        tip: 'Ich wasche mich (no other object) vs. Ich wasche mir die Hände (die Hände = direct object).',
        examples: [
          { target: 'Ich freue mich sehr auf unseren Urlaub!', english: 'I am really looking forward to our vacation!' },
          { target: 'Wir müssen uns beeilen, der Zug fährt gleich.', english: 'We have to hurry, the train is leaving right away.' },
          { target: 'Ich putze mir morgens die Zähne.', english: 'I brush my teeth in the morning.', note: 'dative mir + acc. die Zähne' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Er interessiert ___ sehr für Architektur.', translation: 'He is very interested in architecture.', answer: 'sich', hint: '3sg reflexive pronoun', explanation: '3rd-person singular and plural reflexive is always sich.' },
      { type: 'choice', prompt: 'Complete: "Ich kämme ___ die Haare."', options: ['mich', 'mir', 'mein', 'sich'], correctIndex: 1, explanation: 'die Haare is the direct object, so the reflexive pronoun takes dative mir.' },
      { type: 'build', english: 'I am looking forward to the weekend.', tokens: ['Ich', 'freue', 'mich', 'auf', 'das', 'Wochenende.'], answer: 'Ich freue mich auf das Wochenende.', explanation: 'sich freuen auf + accusative = look forward to.' }
    ]
  },
  {
    id: 'de-l21',
    unit: 'Unit 6 · Descriptions & Nuance (A2)',
    level: 'A2',
    title: 'Adjective Endings Made Intuitive',
    subtitle: 'Decode weak (-e/-en) and mixed (-er/-e/-es/-en) endings before nouns',
    durationMin: 8,
    concepts: [
      {
        heading: 'The "Signal Once" Rule',
        body: 'German wants the gender and case of a noun signaled clearly. After der/die/das (which already carry the signal), adjectives take easy weak endings: -e in nominative singular (and fem./neut. acc.), and -en everywhere else! After ein/kein/mein (which lack a signal in masc./neut. nom.), the adjective steps in: ein alter Freund, ein kleines Haus.',
        tip: 'In dative and plural after any article, the adjective ending is ALWAYS -en!',
        examples: [
          { target: 'Der alte Turm steht mitten in der Stadt.', english: 'The old tower stands in the middle of the city.' },
          { target: 'Wir trinken einen heißen Tee.', english: 'We are drinking a hot tea.', note: 'masc. acc. -en' },
          { target: 'Sie wohnt in einem ruhigen Viertel.', english: 'She lives in a quiet neighborhood.', note: 'dative → always -en' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Ich habe ein ___ Fahrrad gekauft. (neu, n. acc.)', translation: 'I bought a new bicycle.', answer: 'neues', hint: 'neuter mixed ending', explanation: 'ein gives no gender signal, so the adjective adds -es (neues).' },
      { type: 'choice', prompt: 'Complete: "Wir essen mit den ___ Freunden." (alt, dat. pl.)', options: ['alte', 'alter', 'alten', 'altes'], correctIndex: 2, explanation: 'Dative plural after an article ALWAYS takes -en.' },
      { type: 'build', english: 'She is wearing a warm jacket.', tokens: ['Sie', 'trägt', 'eine', 'warme', 'Jacke.'], answer: 'Sie trägt eine warme Jacke.', explanation: 'Feminine accusative after eine takes -e.' },
      { type: 'cloze', sentence: 'Wir wohnen in einer ___ Straße. (ruhig, f. dat.)', translation: 'We live on a quiet street.', answer: 'ruhigen', hint: 'dative after einer', explanation: 'Dative after any article always takes -en.' }
    ]
  },
  {
    id: 'de-l22',
    unit: 'Unit 6 · Descriptions & Nuance (A2)',
    level: 'A2',
    title: 'Comparative & Superlative',
    subtitle: 'Compare with -er + als, so ... wie, and am ...-sten',
    durationMin: 7,
    concepts: [
      {
        heading: 'Comparing People, Places & Habits',
        body: 'Add -er for comparatives (schneller, schöner) and compare with als (than). Equal comparisons use so ... wie (as ... as). Short one-syllable adjectives with a/o/u often add an umlaut (alt → älter, groß → größer). Key irregulars: gut → besser → am besten; gern → lieber → am liebsten; viel → mehr → am meisten.',
        tip: 'Use "lieber" to say "prefer to": Ich trinke lieber Tee als Kaffee.',
        examples: [
          { target: 'Der ICE ist schneller als der Regionalzug.', english: 'The ICE is faster than the regional train.' },
          { target: 'Im Sommer ist es hier genauso warm wie in Italien.', english: 'In summer it is just as warm here as in Italy.' },
          { target: 'Am liebsten wandere ich in den Bergen.', english: 'Most of all I love hiking in the mountains.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Complete: "Mein Bruder ist zwei Jahre ___ als ich." (alt)', options: ['alter', 'älter', 'am ältesten', 'mehr alt'], correctIndex: 1, explanation: 'alt takes an umlaut in the comparative: älter.' },
      { type: 'cloze', sentence: 'Dieses Restaurant ist viel ___ als das andere. (gut)', translation: 'This restaurant is much better than the other one.', answer: 'besser', hint: 'irregular comparative of gut', explanation: 'gut → besser → am besten.' },
      { type: 'build', english: 'I prefer drinking tea to coffee.', tokens: ['Ich', 'trinke', 'lieber', 'Tee', 'als', 'Kaffee.'], answer: 'Ich trinke lieber Tee als Kaffee.', explanation: 'lieber + als expresses preference.' }
    ]
  },
  {
    id: 'de-l23',
    unit: 'Unit 6 · Descriptions & Nuance (A2)',
    level: 'A2',
    title: 'Travel, Health & Everyday Problem-Solving',
    subtitle: 'Handle hotel check-ins, train delays, and doctor visits with confidence',
    durationMin: 7,
    concepts: [
      {
        heading: 'Practical A2 Survival Phrases',
        body: 'In real life across Germany, Austria, and Switzerland, combining modal verbs, dative pronouns ("Mir ist kalt / Mir tut der Kopf weh"), and polite questions solves almost any travel or health snag smoothly.',
        tip: 'Body pain uses dative + wehtun: Mein Rücken tut mir weh / Mir tun die Füße weh.',
        examples: [
          { target: 'Mein Koffer ist leider nicht angekommen.', english: 'Unfortunately my suitcase did not arrive.' },
          { target: 'Seit gestern tut mir der Hals weh.', english: 'Since yesterday my throat has been hurting.' },
          { target: 'Haben Sie noch ein ruhiges Zimmer mit Frühstück frei?', english: 'Do you still have a quiet room with breakfast available?' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Seit heute Morgen tut ___ der Kopf weh. (ich)', translation: 'Since this morning my head has been hurting.', answer: 'mir', hint: 'dative pronoun', explanation: 'wehtun uses the dative for the person feeling pain → mir.' },
      { type: 'choice', prompt: 'You want to ask if your train is delayed. Which is natural?', options: ['Hat der Zug Verspätung?', 'Ist der Zug Verspätung?', 'Macht der Zug Verspätung?', 'Geht der Zug Verspätung?'], correctIndex: 0, explanation: 'In German, a train "has" delay: Verspätung haben.' },
      { type: 'build', english: 'We have booked a room for two nights.', tokens: ['Wir', 'haben', 'ein', 'Zimmer', 'für', 'zwei', 'Nächte', 'gebucht.'], answer: 'Wir haben ein Zimmer für zwei Nächte gebucht.', explanation: 'für takes accusative; Perfekt gebucht sits at the end.' }
    ]
  },
  {
    id: 'de-l24',
    unit: 'Unit 6 · Descriptions & Nuance (A2)',
    level: 'A2',
    title: 'Linking Ideas: Deshalb, Trotzdem & Indefinites',
    subtitle: 'Connect cause and contrast with V2 adverbs and use jemand, niemand, etwas, nichts',
    durationMin: 7,
    concepts: [
      {
        heading: 'Adverbial Connectors Trigger Inversion',
        body: 'Unlike weil/obwohl (which send the verb to the end), deshalb (therefore) and trotzdem (nevertheless) sit in Position 1 and pull the verb directly into Position 2. Indefinite pronouns jemand (someone), niemand (no one), etwas (something), and nichts (nothing) make everyday speech flexible.',
        tip: 'Es regnet, trotzdem gehen wir los. (trotzdem = pos. 1, gehen = pos. 2).',
        examples: [
          { target: 'Ich war erkältet, deshalb bin ich zu Hause geblieben.', english: 'I had a cold, therefore I stayed home.' },
          { target: 'Die Aufgabe war schwer, trotzdem hat sie sie gelöst.', english: 'The task was hard; nevertheless she solved it.' },
          { target: 'Hat jemand meinen Regenschirm gesehen?', english: 'Has anyone seen my umbrella?' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Der Bus kam zu spät, ___ habe ich den Zug verpasst.', translation: 'The bus came too late, therefore I missed the train.', answer: 'deshalb', hint: 'therefore (V2 adverb)', explanation: 'deshalb connects cause to result with verb inversion.' },
      { type: 'choice', prompt: 'Complete: "Es war sehr kalt, ___ gingen wir spazieren."', options: ['obwohl', 'weil', 'trotzdem', 'dass'], correctIndex: 2, explanation: 'Verb-first "gingen wir" requires the V2 adverb trotzdem.' },
      { type: 'build', english: 'Nobody knows the answer.', tokens: ['Niemand', 'weiß', 'die', 'Antwort.'], answer: 'Niemand weiß die Antwort.', explanation: 'Niemand is singular (weiß).' }
    ]
  }
];

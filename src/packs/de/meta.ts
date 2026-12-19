import { LanguageMeta, PlacementQuestion } from '../../types';

export const germanMeta: LanguageMeta = {
  id: 'de',
  name: 'German',
  nativeName: 'Deutsch',
  flag: '🇩🇪',
  accentColor: '#E59500',
  accentSoftDark: 'rgba(229, 149, 0, 0.16)',
  accentSoftLight: 'rgba(229, 149, 0, 0.12)',
  scriptType: 'latin',
  defaultDialect: 'de-DE',
  specialChars: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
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
  phonetics: [
    {
      symbol: 'ch',
      name: 'Ich-Laut vs. Ach-Laut',
      guide: 'After e, i, ä, ö, ü, or a consonant, "ch" is a soft breathy sound near the front palate (ich). After a, o, u, au, it moves back into the throat (Buch).',
      examples: [
        { word: 'ich', meaning: 'I', note: 'soft front ch' },
        { word: 'sprechen', meaning: 'to speak', note: 'soft front ch' },
        { word: 'Buch', meaning: 'book', note: 'throaty back ch' },
        { word: 'auch', meaning: 'also', note: 'throaty back ch' }
      ]
    },
    {
      symbol: 'ä / ö / ü',
      name: 'Umlauts',
      guide: 'Round your lips as if saying o or u, then try to say e or i without unrounding your lips.',
      examples: [
        { word: 'spät', meaning: 'late', note: 'open "eh" sound' },
        { word: 'schön', meaning: 'beautiful', note: 'rounded "e" (ö)' },
        { word: 'München', meaning: 'Munich', note: 'rounded "i" (ü)' },
        { word: 'Brötchen', meaning: 'bread roll', note: 'long ö + soft ch' }
      ]
    },
    {
      symbol: 'ei / ie',
      name: 'Twin Diphthongs',
      guide: 'Pronounce the SECOND vowel as its English name: "ei" sounds like English "eye", while "ie" sounds like a long English "ee".',
      examples: [
        { word: 'mein', meaning: 'my', note: 'sounds like "mine"' },
        { word: 'Wien', meaning: 'Vienna', note: 'long "ee" (Veen)' },
        { word: 'reisen', meaning: 'to travel', note: 'ei = eye' },
        { word: 'lieben', meaning: 'to love', note: 'ie = ee' }
      ]
    },
    {
      symbol: 'eu / äu',
      name: 'Oy Diphthong',
      guide: 'Both "eu" and "äu" are pronounced identically, like "oy" in English "boy".',
      examples: [
        { word: 'heute', meaning: 'today', note: 'HOY-teh' },
        { word: 'Freund', meaning: 'friend', note: 'froynt' },
        { word: 'Häuser', meaning: 'houses', note: 'HOY-zer' }
      ]
    },
    {
      symbol: 'ß',
      name: 'Eszett (Sharp S)',
      guide: 'Always a crisp, voiceless "s" (never "z"), used after long vowels and diphthongs in Germany and Austria (Switzerland writes "ss").',
      examples: [
        { word: 'Straße', meaning: 'street', note: 'long a + sharp s' },
        { word: 'heißen', meaning: 'to be called', note: 'ei + sharp s' },
        { word: 'groß', meaning: 'big / tall', note: 'long o + sharp s' }
      ]
    },
    {
      symbol: 'w / v / z',
      name: 'Consonant Shifts',
      guide: 'German "w" sounds like English "v"; "v" usually sounds like "f" (except in loanwords like Vase); "z" is always a sharp "ts".',
      examples: [
        { word: 'Wasser', meaning: 'water', note: 'w = v' },
        { word: 'Vater', meaning: 'father', note: 'v = f' },
        { word: 'Zug', meaning: 'train', note: 'z = ts (tsook)' },
        { word: 'Zeit', meaning: 'time', note: 'z = ts (tsite)' }
      ]
    },
    {
      symbol: 'sp / st',
      name: 'Initial Shp & Sht',
      guide: 'At the start of a word or stem, "sp" and "st" are pronounced "shp" and "sht".',
      examples: [
        { word: 'sprechen', meaning: 'to speak', note: 'SHPREH-chen' },
        { word: 'Stadt', meaning: 'city', note: 'SHTAHT' },
        { word: 'verstehen', meaning: 'to understand', note: 'fer-SHTEH-en' }
      ]
    },
    {
      symbol: '-b / -d / -g',
      name: 'Auslautverhärtung (Final Devoicing)',
      guide: 'At the end of a syllable or word, b/d/g sharpen into p/t/k.',
      examples: [
        { word: 'Tag', meaning: 'day', note: 'sounds like "Tahk"' },
        { word: 'Hund', meaning: 'dog', note: 'sounds like "Hoont"' },
        { word: 'ab', meaning: 'off / from', note: 'sounds like "ahp"' }
      ]
    }
  ]
};

export const germanPlacement: PlacementQuestion[] = [
  {
    id: 'de-p1',
    level: 'A1',
    prompt: 'Complete: "Ich kaufe ___ Kaffee." (der Kaffee)',
    options: ['ein', 'eine', 'einen', 'einem'],
    correctIndex: 2,
    explanation: 'Kaffee is masculine (der) and is the direct object (accusative), so ein → einen.'
  },
  {
    id: 'de-p2',
    level: 'A1',
    prompt: 'Which word order is correct in German?',
    options: ['Morgen ich fahre nach Berlin.', 'Morgen fahre ich nach Berlin.', 'Morgen nach Berlin fahre ich.', 'Fahre morgen ich nach Berlin.'],
    correctIndex: 1,
    explanation: 'German main clauses follow the V2 rule: the conjugated verb always sits in position 2.'
  },
  {
    id: 'de-p3',
    level: 'A2',
    prompt: 'Complete the Perfekt: "Gestern ___ wir ins Kino gegangen."',
    options: ['haben', 'sind', 'waren', 'werden'],
    correctIndex: 1,
    explanation: 'Verbs of motion from A to B (gehen, fahren, fliegen) take sein in the Perfekt.'
  },
  {
    id: 'de-p4',
    level: 'A2',
    prompt: 'Choose the right dative form: "Ich helfe ___ (der Kollege)."',
    options: ['der Kollege', 'den Kollegen', 'dem Kollegen', 'des Kollegen'],
    correctIndex: 2,
    explanation: 'helfen takes the dative case, and Kollege is a weak masculine noun (dem Kollegen).'
  },
  {
    id: 'de-p5',
    level: 'A2',
    prompt: 'Complete the subordinate clause: "Ich bleibe zu Hause, weil ich müde ___."',
    options: ['bin', 'bist', 'ist', 'sein'],
    correctIndex: 0,
    explanation: 'Subordinating conjunctions like weil send the conjugated verb to the very end.'
  },
  {
    id: 'de-p6',
    level: 'B1',
    prompt: 'Pick the polite Konjunktiv II request: "___ Sie mir bitte helfen?"',
    options: ['Können', 'Konnten', 'Könnten', 'Würden können'],
    correctIndex: 2,
    explanation: 'Könnten Sie...? is the natural, polite Konjunktiv II way to ask for help.'
  },
  {
    id: 'de-p7',
    level: 'B2',
    prompt: 'Complete with the correct genitive preposition: "___ des starken Regens fand das Konzert statt."',
    options: ['Wegen', 'Trotz', 'Mit', 'Seit'],
    correctIndex: 1,
    explanation: 'Trotz (+ genitive) means "despite": despite the heavy rain, the concert took place.'
  },
  {
    id: 'de-p8',
    level: 'B2',
    prompt: 'Choose the idiomatic modal particle for gentle reassurance: "Mach dir keine Sorgen, das klappt ___!"',
    options: ['schon', 'denn', 'etwa', 'bloß'],
    correctIndex: 0,
    explanation: 'Unstressed "schon" in statements reassures the listener ("it will work out, don’t worry").'
  },
  {
    id: 'de-p9',
    level: 'C1',
    prompt: 'Select the standard news Konjunktiv I indirect speech: "Die Ministerin erklärte, das Gesetz ___ bald in Kraft."',
    options: ['tritt', 'trete', 'trat', 'getreten'],
    correctIndex: 1,
    explanation: 'Konjunktiv I (trete) marks neutral journalistic reporting of someone else’s statement.'
  },
  {
    id: 'de-p10',
    level: 'C1',
    prompt: 'Choose the correct Funktionsverbgefüge: "Wir müssen alle Risiken ___."',
    options: ['in Betracht ziehen', 'in Betracht machen', 'zum Betracht stellen', 'auf Betracht bringen'],
    correctIndex: 0,
    explanation: '"etwas in Betracht ziehen" is the fixed formal expression for "to take something into consideration".'
  },
  {
    id: 'de-p11',
    level: 'C2',
    prompt: 'Identify the accurate extended participial attribute: "Die ___ Studie löste eine breite Debatte aus."',
    options: [
      'gestern vom Institut veröffentlichte',
      'gestern vom Institut veröffentlichende',
      'veröffentlichte gestern vom Institut',
      'vom Institut gestern zu veröffentlichende'
    ],
    correctIndex: 0,
    explanation: 'A completed passive action uses Partizip II (veröffentlichte) placed directly before the noun, with modifiers tucked between article and participle.'
  },
  {
    id: 'de-p12',
    level: 'C2',
    prompt: 'Which sentence uses the elevated Konjunktiv II fallback correctly when Konjunktiv I matches the indicative?',
    options: [
      'Sie berichteten, sie hätten den Vertrag bereits geprüft.',
      'Sie berichteten, sie haben den Vertrag bereits geprüft.',
      'Sie berichteten, sie hatten den Vertrag bereits geprüft.',
      'Sie berichteten, sie würden den Vertrag bereits geprüft haben.'
    ],
    correctIndex: 0,
    explanation: 'In 3rd-person plural, Konjunktiv I "haben" equals the indicative, so formal German shifts to Konjunktiv II "hätten".'
  }
];

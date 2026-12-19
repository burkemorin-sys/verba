/**
 * Verb Rules & Charts reference data for Spanish, Portuguese and German.
 * Forms are written as "stem|ending" so the ending can be highlighted in the accent color.
 * A form may contain several "|" pieces; odd-numbered pieces are highlighted.
 */

export interface ChartForm {
  /** alternating plain / highlighted pieces, starting with plain */
  parts: string[];
  /** text spoken when tapped */
  say: string;
}

export interface ChartRow {
  person: string;
  personNote?: string;
  forms: ChartForm[];
  onlyDialects?: string[];
  highlightDialects?: string[];
  formsByDialect?: Record<string, ChartForm[]>;
}

export interface NoteText {
  all?: string;
  byDialect?: Record<string, string>;
}

export interface TenseChart {
  id: string;
  label: string;
  pill: string;
  columns: { label: string; model: string }[];
  rows: ChartRow[];
  intro?: NoteText;
  notes?: NoteText[];
  extra?: { title: string; columns: string[]; rows: ChartRow[] };
}

export interface RuleExample {
  text: string;
  note?: string;
}

export interface RuleCard {
  title: string;
  body: string[];
  table?: { headers: string[]; rows: string[][] };
  examples?: RuleExample[];
}

export interface VerbRulesPack {
  lang: 'es' | 'pt' | 'de';
  title: string;
  tenses: TenseChart[];
  rules: RuleCard[];
  dialectSummary?: Record<string, string>;
}

/** "stem|ending|stem|ending" -> form; optional spoken override */
export function f(spec: string, say?: string): ChartForm {
  const parts = spec.split('|');
  return { parts, say: say ?? parts.join('') };
}
const F = (...specs: string[]) => specs.map((s) => f(s));

/* ------------------------------------------------------------------ */
/* Spanish                                                             */
/* ------------------------------------------------------------------ */

const ES_COLS = [
  { label: '-ar', model: 'hablar' },
  { label: '-er', model: 'comer' },
  { label: '-ir', model: 'vivir' }
];

const es: VerbRulesPack = {
  lang: 'es',
  title: 'Spanish Verb Rules & Charts',
  dialectSummary: {
    'es-419': 'Latin American Spanish: plural “you” is always ustedes.',
    'es-ES': 'Spain Spanish: vosotros/as is the informal plural “you”.'
  },
  tenses: [
    {
      id: 'present',
      label: 'Present',
      pill: 'Present',
      columns: ES_COLS,
      intro: { all: 'Drop the -ar / -er / -ir ending, then add the highlighted ending.' },
      rows: [
        { person: 'yo', forms: F('habl|o', 'com|o', 'viv|o') },
        { person: 'tú', forms: F('habl|as', 'com|es', 'viv|es') },
        { person: 'él / ella / usted', forms: F('habl|a', 'com|e', 'viv|e') },
        { person: 'nosotros/as', forms: F('habl|amos', 'com|emos', 'viv|imos') },
        { person: 'vosotros/as', forms: F('habl|áis', 'com|éis', 'viv|ís'), onlyDialects: ['es-ES'] },
        { person: 'ellos / ellas / ustedes', forms: F('habl|an', 'com|en', 'viv|en') }
      ],
      notes: [
        {
          byDialect: {
            'es-419': 'In Latin America, ustedes covers every plural “you” (ustedes hablan).',
            'es-ES': 'In Spain, vosotros/as is informal plural “you”; ustedes is formal.'
          }
        }
      ]
    },
    {
      id: 'preterite',
      label: 'Preterite (completed past)',
      pill: 'Preterite',
      columns: ES_COLS,
      intro: { all: 'A finished action at a specific time: Ayer hablé con Ana.' },
      rows: [
        { person: 'yo', forms: F('habl|é', 'com|í', 'viv|í') },
        { person: 'tú', forms: F('habl|aste', 'com|iste', 'viv|iste') },
        { person: 'él / ella / usted', forms: F('habl|ó', 'com|ió', 'viv|ió') },
        { person: 'nosotros/as', forms: F('habl|amos', 'com|imos', 'viv|imos') },
        { person: 'vosotros/as', forms: F('habl|asteis', 'com|isteis', 'viv|isteis'), onlyDialects: ['es-ES'] },
        { person: 'ellos / ellas / ustedes', forms: F('habl|aron', 'com|ieron', 'viv|ieron') }
      ],
      notes: [{ all: 'Spelling changes keep the sound: buscar → busqué, llegar → llegué, empezar → empecé.' }]
    },
    {
      id: 'imperfect',
      label: 'Imperfect (ongoing / habitual past)',
      pill: 'Imperfect',
      columns: ES_COLS,
      intro: { all: 'Ongoing, repeated or background past: Cuando era niño, vivía aquí.' },
      rows: [
        { person: 'yo', forms: F('habl|aba', 'com|ía', 'viv|ía') },
        { person: 'tú', forms: F('habl|abas', 'com|ías', 'viv|ías') },
        { person: 'él / ella / usted', forms: F('habl|aba', 'com|ía', 'viv|ía') },
        { person: 'nosotros/as', forms: F('habl|ábamos', 'com|íamos', 'viv|íamos') },
        { person: 'vosotros/as', forms: F('habl|abais', 'com|íais', 'viv|íais'), onlyDialects: ['es-ES'] },
        { person: 'ellos / ellas / ustedes', forms: F('habl|aban', 'com|ían', 'viv|ían') }
      ],
      notes: [{ all: 'Only three irregulars: ser (era), ir (iba), ver (veía).' }]
    },
    {
      id: 'future',
      label: 'Future',
      pill: 'Future',
      columns: ES_COLS,
      intro: { all: 'Add the endings to the whole infinitive. Same endings for every verb.' },
      rows: [
        { person: 'yo', forms: F('hablar|é', 'comer|é', 'vivir|é') },
        { person: 'tú', forms: F('hablar|ás', 'comer|ás', 'vivir|ás') },
        { person: 'él / ella / usted', forms: F('hablar|á', 'comer|á', 'vivir|á') },
        { person: 'nosotros/as', forms: F('hablar|emos', 'comer|emos', 'vivir|emos') },
        { person: 'vosotros/as', forms: F('hablar|éis', 'comer|éis', 'vivir|éis'), onlyDialects: ['es-ES'] },
        { person: 'ellos / ellas / ustedes', forms: F('hablar|án', 'comer|án', 'vivir|án') }
      ],
      notes: [{ all: 'Irregular stems: tendr-, har-, podr-, sabr-, dir-, pondr-, saldr-, vendr-, querr-, habr- (tendré, haré…).' }]
    },
    {
      id: 'conditional',
      label: 'Conditional',
      pill: 'Conditional',
      columns: ES_COLS,
      intro: { all: '“Would…”: add -ía endings to the infinitive (same irregular stems as the future).' },
      rows: [
        { person: 'yo', forms: F('hablar|ía', 'comer|ía', 'vivir|ía') },
        { person: 'tú', forms: F('hablar|ías', 'comer|ías', 'vivir|ías') },
        { person: 'él / ella / usted', forms: F('hablar|ía', 'comer|ía', 'vivir|ía') },
        { person: 'nosotros/as', forms: F('hablar|íamos', 'comer|íamos', 'vivir|íamos') },
        { person: 'vosotros/as', forms: F('hablar|íais', 'comer|íais', 'vivir|íais'), onlyDialects: ['es-ES'] },
        { person: 'ellos / ellas / ustedes', forms: F('hablar|ían', 'comer|ían', 'vivir|ían') }
      ]
    },
    {
      id: 'presSubj',
      label: 'Present Subjunctive',
      pill: 'Pres. Subj.',
      columns: ES_COLS,
      intro: { all: 'Opposite-vowel trick: -ar verbs take -e endings; -er/-ir verbs take -a endings.' },
      rows: [
        { person: 'yo', forms: F('habl|e', 'com|a', 'viv|a') },
        { person: 'tú', forms: F('habl|es', 'com|as', 'viv|as') },
        { person: 'él / ella / usted', forms: F('habl|e', 'com|a', 'viv|a') },
        { person: 'nosotros/as', forms: F('habl|emos', 'com|amos', 'viv|amos') },
        { person: 'vosotros/as', forms: F('habl|éis', 'com|áis', 'viv|áis'), onlyDialects: ['es-ES'] },
        { person: 'ellos / ellas / ustedes', forms: F('habl|en', 'com|an', 'viv|an') }
      ],
      notes: [{ all: 'Build it from the yo present: tengo → tenga, hago → haga, conozco → conozca.' }]
    },
    {
      id: 'impSubj',
      label: 'Imperfect Subjunctive',
      pill: 'Imp. Subj.',
      columns: ES_COLS,
      intro: { all: 'Take the ellos preterite, drop -ron, add -ra endings (hablaron → hablara).' },
      rows: [
        { person: 'yo', forms: F('habl|ara', 'com|iera', 'viv|iera') },
        { person: 'tú', forms: F('habl|aras', 'com|ieras', 'viv|ieras') },
        { person: 'él / ella / usted', forms: F('habl|ara', 'com|iera', 'viv|iera') },
        { person: 'nosotros/as', forms: F('habl|áramos', 'com|iéramos', 'viv|iéramos') },
        { person: 'vosotros/as', forms: F('habl|arais', 'com|ierais', 'viv|ierais'), onlyDialects: ['es-ES'] },
        { person: 'ellos / ellas / ustedes', forms: F('habl|aran', 'com|ieran', 'viv|ieran') }
      ],
      notes: [{ all: 'Used after si for hypotheticals: Si tuviera tiempo, viajaría. The -se forms (hablase) mean the same.' }]
    },
    {
      id: 'imperative',
      label: 'Imperative (Commands)',
      pill: 'Commands',
      columns: ES_COLS,
      intro: {
        all: 'Affirmative commands.',
        byDialect: {
          'es-ES': 'Affirmative commands. Vosotros drops the -r and adds -d (hablar → hablad).',
          'es-419': 'Affirmative commands. Plural commands use ustedes.'
        }
      },
      rows: [
        { person: 'tú', personNote: 'informal', forms: F('habl|a', 'com|e', 'viv|e') },
        { person: 'usted', personNote: 'formal', forms: F('habl|e', 'com|a', 'viv|a') },
        { person: 'nosotros/as', personNote: 'let’s…', forms: F('habl|emos', 'com|amos', 'viv|amos') },
        { person: 'vosotros/as', forms: F('habl|ad', 'com|ed', 'viv|id'), onlyDialects: ['es-ES'] },
        { person: 'ustedes', forms: F('habl|en', 'com|an', 'viv|an') }
      ],
      notes: [{ all: 'Irregular tú commands: di, haz, ve, pon, sal, sé, ten, ven.' }],
      extra: {
        title: 'Negative commands: no + present subjunctive',
        columns: ['-ar', '-er', '-ir'],
        rows: [
          { person: 'tú', forms: F('no habl|es', 'no com|as', 'no viv|as') },
          { person: 'usted', forms: F('no habl|e', 'no com|a', 'no viv|a') },
          { person: 'vosotros/as', forms: F('no habl|éis', 'no com|áis', 'no viv|áis'), onlyDialects: ['es-ES'] },
          { person: 'ustedes', forms: F('no habl|en', 'no com|an', 'no viv|an') }
        ]
      }
    }
  ],
  rules: [
    {
      title: 'Stem-changing “boot” verbs',
      body: ['The stem vowel changes in every present form except nosotros and vosotros, which trace a boot shape around the chart.'],
      table: {
        headers: ['Change', 'yo', 'tú', 'él', 'ellos'],
        rows: [
          ['e → ie · pensar', 'pienso', 'piensas', 'piensa', 'piensan'],
          ['e → ie · querer', 'quiero', 'quieres', 'quiere', 'quieren'],
          ['o → ue · poder', 'puedo', 'puedes', 'puede', 'pueden'],
          ['o → ue · dormir', 'duermo', 'duermes', 'duerme', 'duermen'],
          ['e → i · pedir', 'pido', 'pides', 'pide', 'piden']
        ]
      },
      examples: [{ text: 'Quiero dormir.', note: 'I want to sleep.' }]
    },
    {
      title: 'Yo-go verbs (-go in the yo form)',
      body: ['These verbs add a -g- only in the yo present; the other forms follow their usual pattern.'],
      table: {
        headers: ['Verb', 'yo', 'tú'],
        rows: [
          ['tener', 'tengo', 'tienes'],
          ['hacer', 'hago', 'haces'],
          ['salir', 'salgo', 'sales'],
          ['poner', 'pongo', 'pones'],
          ['venir', 'vengo', 'vienes'],
          ['decir', 'digo', 'dices']
        ]
      }
    },
    {
      title: 'Preterite vs. Imperfect',
      body: [
        'Preterite = a completed event with a clear beginning or end (ayer, anoche, una vez).',
        'Imperfect = ongoing, habitual, descriptive or background past (siempre, todos los días, cuando era…).'
      ],
      examples: [
        { text: 'Ayer comí paella.', note: 'completed → preterite' },
        { text: 'Cuando era niño, comía paella los domingos.', note: 'habit → imperfect' }
      ],
      table: {
        headers: ['Verb', 'yo', 'él / ella', 'ellos'],
        rows: [
          ['ser / ir', 'fui', 'fue', 'fueron'],
          ['estar', 'estuve', 'estuvo', 'estuvieron'],
          ['tener', 'tuve', 'tuvo', 'tuvieron'],
          ['hacer', 'hice', 'hizo', 'hicieron'],
          ['poder', 'pude', 'pudo', 'pudieron'],
          ['saber', 'supe', 'supo', 'supieron'],
          ['decir', 'dije', 'dijo', 'dijeron']
        ]
      }
    },
    {
      title: 'Subjunctive triggers: WEIRDO',
      body: [
        'Use the subjunctive after que when the main clause expresses Wishes, Emotions, Impersonal expressions, Recommendations, Doubt/Denial, or Ojalá.',
        'Opposite-vowel endings: -ar → -e (hable), -er / -ir → -a (coma, viva).'
      ],
      examples: [
        { text: 'Quiero que vengas.', note: 'wish' },
        { text: 'Es importante que estudies.', note: 'impersonal' },
        { text: 'Dudo que llueva.', note: 'doubt' },
        { text: 'Ojalá haga buen tiempo.', note: 'ojalá' }
      ]
    }
  ]
};

/* ------------------------------------------------------------------ */
/* Portuguese                                                          */
/* ------------------------------------------------------------------ */

const PT_COLS = [
  { label: '-ar', model: 'falar' },
  { label: '-er', model: 'comer' },
  { label: '-ir', model: 'partir' }
];

const PT_PERSONS = ['eu', 'tu', 'você / ele / ela', 'nós', 'vocês / eles / elas'];
const ptRows = (specs: string[][]): ChartRow[] =>
  specs.map((s, i) => {
    const row: ChartRow = { person: PT_PERSONS[i], forms: F(...s) };
    if (i === 1) {
      row.personNote = 'mostly PT';
      row.highlightDialects = ['pt-PT'];
    }
    if (i === 2) row.highlightDialects = ['pt-BR'];
    return row;
  });

const pt: VerbRulesPack = {
  lang: 'pt',
  title: 'Portuguese Verb Rules & Charts',
  dialectSummary: {
    'pt-BR': 'Brazilian: você / a gente are the everyday “you” / “we”. Ongoing action: estar + gerúndio (estou falando).',
    'pt-PT': 'European: tu is the everyday informal “you”. Ongoing action: estar a + infinitivo (estou a falar).'
  },
  tenses: [
    {
      id: 'present',
      label: 'Presente (Present)',
      pill: 'Presente',
      columns: PT_COLS,
      intro: { all: 'Drop -ar / -er / -ir and add the highlighted ending.' },
      rows: ptRows([
        ['fal|o', 'com|o', 'part|o'],
        ['fal|as', 'com|es', 'part|es'],
        ['fal|a', 'com|e', 'part|e'],
        ['fal|amos', 'com|emos', 'part|imos'],
        ['fal|am', 'com|em', 'part|em']
      ]),
      notes: [
        {
          byDialect: {
            'pt-BR': 'Brazil: você fala / a gente fala (= nós falamos). Ongoing: estou falando.',
            'pt-PT': 'Portugal: tu falas is the everyday informal form. Ongoing: estou a falar.'
          }
        }
      ]
    },
    {
      id: 'preterite',
      label: 'Pretérito Perfeito (Simple Past)',
      pill: 'Perfeito',
      columns: PT_COLS,
      intro: { all: 'A completed past action: Ontem falei com ela.' },
      rows: ptRows([
        ['fal|ei', 'com|i', 'part|i'],
        ['fal|aste', 'com|este', 'part|iste'],
        ['fal|ou', 'com|eu', 'part|iu'],
        ['fal|amos', 'com|emos', 'part|imos'],
        ['fal|aram', 'com|eram', 'part|iram']
      ]),
      notes: [
        {
          byDialect: {
            'pt-BR': 'Brazil writes nós falamos for both present and past; context tells them apart.',
            'pt-PT': 'Portugal marks the past with an accent: nós falámos (vs. falamos = present).'
          }
        }
      ]
    },
    {
      id: 'imperfect',
      label: 'Pretérito Imperfeito (Imperfect)',
      pill: 'Imperfeito',
      columns: PT_COLS,
      intro: { all: 'Habitual or ongoing past: Quando era criança, falava muito.' },
      rows: ptRows([
        ['fal|ava', 'com|ia', 'part|ia'],
        ['fal|avas', 'com|ias', 'part|ias'],
        ['fal|ava', 'com|ia', 'part|ia'],
        ['fal|ávamos', 'com|íamos', 'part|íamos'],
        ['fal|avam', 'com|iam', 'part|iam']
      ]),
      notes: [{ all: 'Only four irregulars: ser (era), ter (tinha), vir (vinha), pôr (punha).' }]
    },
    {
      id: 'future',
      label: 'Futuro do Presente (Future)',
      pill: 'Futuro',
      columns: PT_COLS,
      intro: { all: 'Add endings to the infinitive. In speech, ir + infinitive is more common: vou falar.' },
      rows: ptRows([
        ['falar|ei', 'comer|ei', 'partir|ei'],
        ['falar|ás', 'comer|ás', 'partir|ás'],
        ['falar|á', 'comer|á', 'partir|á'],
        ['falar|emos', 'comer|emos', 'partir|emos'],
        ['falar|ão', 'comer|ão', 'partir|ão']
      ])
    },
    {
      id: 'conditional',
      label: 'Futuro do Pretérito (Conditional)',
      pill: 'Condicional',
      columns: PT_COLS,
      intro: { all: '“Would…”: add -ia endings to the infinitive.' },
      rows: ptRows([
        ['falar|ia', 'comer|ia', 'partir|ia'],
        ['falar|ias', 'comer|ias', 'partir|ias'],
        ['falar|ia', 'comer|ia', 'partir|ia'],
        ['falar|íamos', 'comer|íamos', 'partir|íamos'],
        ['falar|iam', 'comer|iam', 'partir|iam']
      ])
    },
    {
      id: 'presSubj',
      label: 'Presente do Subjuntivo',
      pill: 'Pres. Subj.',
      columns: PT_COLS,
      intro: { all: 'After que for wishes, doubt, emotion: Espero que você fale.' },
      rows: ptRows([
        ['fal|e', 'com|a', 'part|a'],
        ['fal|es', 'com|as', 'part|as'],
        ['fal|e', 'com|a', 'part|a'],
        ['fal|emos', 'com|amos', 'part|amos'],
        ['fal|em', 'com|am', 'part|am']
      ])
    },
    {
      id: 'futSubj',
      label: 'Futuro do Subjuntivo (Future Subjunctive)',
      pill: 'Fut. Subj.',
      columns: PT_COLS,
      intro: { all: 'After quando, se, assim que, enquanto for future events: Quando eu falar…' },
      rows: ptRows([
        ['falar', 'comer', 'partir'],
        ['falar|es', 'comer|es', 'partir|es'],
        ['falar', 'comer', 'partir'],
        ['falar|mos', 'comer|mos', 'partir|mos'],
        ['falar|em', 'comer|em', 'partir|em']
      ]),
      notes: [{ all: 'Regular verbs look like the infinitive; irregulars use the preterite stem (see rules below).' }]
    },
    {
      id: 'persInf',
      label: 'Infinitivo Pessoal (Personal Infinitive)',
      pill: 'Inf. Pessoal',
      columns: PT_COLS,
      intro: { all: 'An infinitive with its own subject, often after para, antes de, até: para nós falarmos.' },
      rows: ptRows([
        ['falar', 'comer', 'partir'],
        ['falar|es', 'comer|es', 'partir|es'],
        ['falar', 'comer', 'partir'],
        ['falar|mos', 'comer|mos', 'partir|mos'],
        ['falar|em', 'comer|em', 'partir|em']
      ])
    },
    {
      id: 'imperative',
      label: 'Imperativo (Commands)',
      pill: 'Imperativo',
      columns: PT_COLS,
      intro: { all: 'Affirmative commands. Tu drops the -s of the present; você / vocês use subjunctive forms.' },
      rows: [
        { person: 'tu', personNote: 'informal', highlightDialects: ['pt-PT'], forms: F('fal|a', 'com|e', 'part|e') },
        { person: 'você', highlightDialects: ['pt-BR'], forms: F('fal|e', 'com|a', 'part|a') },
        { person: 'nós', personNote: 'let’s…', forms: F('fal|emos', 'com|amos', 'part|amos') },
        { person: 'vocês', forms: F('fal|em', 'com|am', 'part|am') }
      ],
      notes: [
        {
          byDialect: {
            'pt-BR': 'Brazil mostly uses the você form (Fale!), though Fala! is common in casual speech.',
            'pt-PT': 'Portugal: Fala! (tu) with friends, Fale! (você) formally.'
          }
        }
      ],
      extra: {
        title: 'Negative commands: não + present subjunctive',
        columns: ['-ar', '-er', '-ir'],
        rows: [
          { person: 'tu', forms: F('não fal|es', 'não com|as', 'não part|as') },
          { person: 'você', forms: F('não fal|e', 'não com|a', 'não part|a') },
          { person: 'vocês', forms: F('não fal|em', 'não com|am', 'não part|am') }
        ]
      }
    }
  ],
  rules: [
    {
      title: 'Spelling changes & nasal endings',
      body: [
        'Before -e, keep the sound by changing the spelling: -car → -quei, -gar → -guei, -çar → -cei (eu, pretérito).',
        'Nasal endings: eles falam / comem / partem end in a nasal -m; the future eles falarão ends in nasal -ão.'
      ],
      table: {
        headers: ['Verb', 'eu (pretérito)', 'eu (pres. subj.)'],
        rows: [
          ['ficar', 'fiquei', 'fique'],
          ['chegar', 'cheguei', 'chegue'],
          ['começar', 'comecei', 'comece']
        ]
      }
    },
    {
      title: 'Future Subjunctive formula',
      body: [
        'Take the eles pretérito, drop -ram, add: —, -es, —, -mos, -em.',
        'Works for irregulars too: fizeram → fizer; puderam → puder; foram → for; tiveram → tiver.'
      ],
      examples: [
        { text: 'Quando eu fizer isso, te aviso.', note: 'When I do that, I’ll let you know.' },
        { text: 'Se você puder, venha amanhã.', note: 'If you can, come tomorrow.' }
      ]
    },
    {
      title: 'Personal Infinitive',
      body: [
        'Use it when the infinitive has its own subject, different from the main verb, or to make the subject explicit.',
        'Endings on the infinitive: —, -es, —, -mos, -em (same look as the future subjunctive for regular verbs).'
      ],
      examples: [
        { text: 'Trouxe comida para nós comermos.', note: 'I brought food for us to eat.' },
        { text: 'Antes de vocês saírem, fechem a porta.', note: 'Before you leave, close the door.' }
      ]
    },
    {
      title: 'Core irregulars (Presente)',
      body: ['Memorize these high-frequency verbs; they drive many compound tenses.'],
      table: {
        headers: ['Verb', 'eu', 'tu', 'você', 'nós', 'eles'],
        rows: [
          ['ser', 'sou', 'és', 'é', 'somos', 'são'],
          ['estar', 'estou', 'estás', 'está', 'estamos', 'estão'],
          ['ter', 'tenho', 'tens', 'tem', 'temos', 'têm'],
          ['ir', 'vou', 'vais', 'vai', 'vamos', 'vão'],
          ['fazer', 'faço', 'fazes', 'faz', 'fazemos', 'fazem'],
          ['poder', 'posso', 'podes', 'pode', 'podemos', 'podem'],
          ['dizer', 'digo', 'dizes', 'diz', 'dizemos', 'dizem'],
          ['vir', 'venho', 'vens', 'vem', 'vimos', 'vêm']
        ]
      }
    }
  ]
};

// Portugal preterite nós: falámos
{
  const pret = pt.tenses.find((t) => t.id === 'preterite')!;
  const nos = pret.rows.find((r) => r.person === 'nós')!;
  nos.formsByDialect = { 'pt-PT': F('fal|ámos', 'com|emos', 'part|imos') };
}

/* ------------------------------------------------------------------ */
/* German                                                              */
/* ------------------------------------------------------------------ */

const DE_PRON = ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie / Sie'];
const deRows = (specs: string[][]): ChartRow[] => specs.map((s, i) => ({ person: DE_PRON[i], forms: F(...s) }));

const HABEN = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'];
const SEIN = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'];

const de: VerbRulesPack = {
  lang: 'de',
  title: 'German Verb Rules & Charts',
  tenses: [
    {
      id: 'present',
      label: 'Präsens (Present)',
      pill: 'Präsens',
      columns: [
        { label: 'regular', model: 'lernen' },
        { label: '-t / -d', model: 'arbeiten' },
        { label: '-s/-ß/-z', model: 'heißen' }
      ],
      intro: { all: 'Regular endings: -e · -st · -t · -en · -t · -en.' },
      rows: deRows([
        ['lern|e', 'arbeit|e', 'heiß|e'],
        ['lern|st', 'arbeit|est', 'heiß|t'],
        ['lern|t', 'arbeit|et', 'heiß|t'],
        ['lern|en', 'arbeit|en', 'heiß|en'],
        ['lern|t', 'arbeit|et', 'heiß|t'],
        ['lern|en', 'arbeit|en', 'heiß|en']
      ]),
      notes: [
        { all: 'Stems ending in -t/-d add an -e- (arbeitest, findet). Stems ending in -s/-ß/-z/-x drop the -s- of -st (du heißt, du reist).' }
      ]
    },
    {
      id: 'perfekt',
      label: 'Perfekt (Spoken Past)',
      pill: 'Perfekt',
      columns: [
        { label: 'haben + …', model: 'machen' },
        { label: 'sein + …', model: 'gehen' }
      ],
      intro: { all: 'haben/sein in position 2 + past participle at the end: Ich habe gestern gearbeitet.' },
      rows: DE_PRON.map((p, i) => {
        const who = p.split(' / ')[0];
        return {
          person: p,
          forms: [
            f(HABEN[i] + ' |ge|mach|t', who + ' ' + HABEN[i] + ' gemacht'),
            f(SEIN[i] + ' |ge|gang|en', who + ' ' + SEIN[i] + ' gegangen')
          ]
        };
      }),
      notes: [
        {
          all: 'Participles: ge- + stem + -t (regular: gemacht, gelernt); strong verbs: ge- + (often changed) stem + -en (gegangen, gesprochen). Highlighted: ge- and the participle ending.'
        }
      ]
    },
    {
      id: 'praeteritum',
      label: 'Präteritum (Written / Modal Past)',
      pill: 'Präteritum',
      columns: [
        { label: 'regular', model: 'lernen' },
        { label: 'modal', model: 'können' }
      ],
      intro: { all: 'Used in writing and narration; in speech mostly for sein, haben and modals (war, hatte, konnte).' },
      rows: deRows([
        ['lern|te', 'konn|te'],
        ['lern|test', 'konn|test'],
        ['lern|te', 'konn|te'],
        ['lern|ten', 'konn|ten'],
        ['lern|tet', 'konn|tet'],
        ['lern|ten', 'konn|ten']
      ]),
      notes: [{ all: 'Strong verbs change the stem with no -te: gehen → ging, sprechen → sprach, fahren → fuhr.' }]
    },
    {
      id: 'futur',
      label: 'Futur I (werden + infinitive)',
      pill: 'Futur I',
      columns: [{ label: 'werden + Infinitiv', model: 'lernen' }],
      intro: { all: 'werden conjugated + infinitive at the end. Present + a time word is also common: Morgen lerne ich.' },
      rows: deRows([['|werde| lernen'], ['|wirst| lernen'], ['|wird| lernen'], ['|werden| lernen'], ['|werdet| lernen'], ['|werden| lernen']])
    },
    {
      id: 'konj2',
      label: 'Konjunktiv II (würde + infinitive)',
      pill: 'Konj. II',
      columns: [
        { label: 'würde + Inf.', model: 'machen' },
        { label: 'key forms', model: 'sein / haben' }
      ],
      intro: { all: 'Polite requests, wishes and hypotheticals: Ich würde gern kommen. Das wäre schön.' },
      rows: deRows([
        ['|würde| machen', '|wäre| / |hätte|'],
        ['|würdest| machen', '|wärst| / |hättest|'],
        ['|würde| machen', '|wäre| / |hätte|'],
        ['|würden| machen', '|wären| / |hätten|'],
        ['|würdet| machen', '|wäret| / |hättet|'],
        ['|würden| machen', '|wären| / |hätten|']
      ]),
      notes: [{ all: 'Also: könnte (could), müsste (would have to), sollte (should), möchte (would like).' }]
    },
    {
      id: 'imperativ',
      label: 'Imperativ (Commands)',
      pill: 'Imperativ',
      columns: [
        { label: 'regular', model: 'lernen' },
        { label: 'e → i verb', model: 'sprechen' }
      ],
      intro: { all: 'du: stem (optional -e). ihr: like the ihr present form. Sie: infinitive + Sie.' },
      rows: [
        { person: 'du', personNote: 'informal', forms: [f('lern!'), f('sprich!')] },
        { person: 'ihr', personNote: 'informal plural', forms: [f('lern|t|!', 'lernt'), f('sprech|t|!', 'sprecht')] },
        { person: 'Sie', personNote: 'formal', forms: [f('lern|en| Sie!', 'lernen Sie'), f('sprech|en| Sie!', 'sprechen Sie')] }
      ],
      notes: [{ all: 'e → i verbs keep the change in the du command (Sprich!); a → ä verbs do not (Fahr!). Separable: Steh auf!' }]
    }
  ],
  rules: [
    {
      title: 'Strong verbs: vowel change in du / er·sie·es',
      body: ['Many strong verbs change their stem vowel only in the du and er/sie/es present forms.'],
      table: {
        headers: ['Change', 'ich', 'du', 'er/sie/es'],
        rows: [
          ['a → ä · fahren', 'fahre', 'fährst', 'fährt'],
          ['a → ä · schlafen', 'schlafe', 'schläfst', 'schläft'],
          ['e → i · sprechen', 'spreche', 'sprichst', 'spricht'],
          ['e → i · geben', 'gebe', 'gibst', 'gibt'],
          ['e → ie · lesen', 'lese', 'liest', 'liest'],
          ['e → ie · sehen', 'sehe', 'siehst', 'sieht']
        ]
      }
    },
    {
      title: 'haben vs. sein in the Perfekt',
      body: [
        'sein: movement from A to B (gehen, fahren, kommen, fliegen), change of state (aufstehen, einschlafen, werden), plus sein and bleiben.',
        'haben: almost everything else, including all transitive verbs and reflexives (ich habe mich gefreut).'
      ],
      examples: [
        { text: 'Ich bin nach Berlin gefahren.', note: 'movement → sein' },
        { text: 'Ich habe ein Buch gelesen.', note: 'transitive → haben' },
        { text: 'Wir sind zu Hause geblieben.', note: 'bleiben → sein' }
      ]
    },
    {
      title: 'Separable vs. inseparable prefixes',
      body: [
        'Separable prefixes (ab-, an-, auf-, aus-, ein-, mit-, zu-, zurück-…) split off and go to the end: aufstehen → Ich stehe um 7 Uhr auf.',
        'Inseparable prefixes be-, emp-, ent-, er-, ge-, miss-, ver-, zer- never split and take NO ge- in the Perfekt: verstehen → ich habe verstanden.'
      ],
      table: {
        headers: ['Verb', 'Präsens', 'Perfekt'],
        rows: [
          ['aufstehen', 'ich stehe auf', 'bin aufgestanden'],
          ['einkaufen', 'ich kaufe ein', 'habe eingekauft'],
          ['besuchen', 'ich besuche', 'habe besucht'],
          ['verstehen', 'ich verstehe', 'habe verstanden']
        ]
      }
    },
    {
      title: 'Modal verbs & core irregulars',
      body: [
        'Modals: ich and er/sie/es share the same form with no ending, often with a vowel change. The second verb goes to the end as an infinitive (Ich kann schwimmen).'
      ],
      table: {
        headers: ['Verb', 'ich', 'du', 'er/sie/es', 'wir'],
        rows: [
          ['können', 'kann', 'kannst', 'kann', 'können'],
          ['müssen', 'muss', 'musst', 'muss', 'müssen'],
          ['dürfen', 'darf', 'darfst', 'darf', 'dürfen'],
          ['sollen', 'soll', 'sollst', 'soll', 'sollen'],
          ['wollen', 'will', 'willst', 'will', 'wollen'],
          ['mögen', 'mag', 'magst', 'mag', 'mögen'],
          ['sein', 'bin', 'bist', 'ist', 'sind'],
          ['haben', 'habe', 'hast', 'hat', 'haben'],
          ['werden', 'werde', 'wirst', 'wird', 'werden'],
          ['wissen', 'weiß', 'weißt', 'weiß', 'wissen']
        ]
      }
    }
  ]
};

export const VERB_RULES: Record<string, VerbRulesPack> = { es, pt, de };

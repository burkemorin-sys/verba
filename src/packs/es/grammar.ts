import { ConjugationConfig, GrammarDrillModule, VerbEntry } from '../../types';

const VERBS: VerbEntry[] = [
  {
    id: 'ser', infinitive: 'ser', english: 'to be (essence)', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['soy', 'eres', 'es', 'somos', 'sois', 'son'] },
      preterite: { forms: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'] },
      imperfect: { forms: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'] },
      future: { forms: ['seré', 'serás', 'será', 'seremos', 'seréis', 'serán'] },
      conditional: { forms: ['sería', 'serías', 'sería', 'seríamos', 'seríais', 'serían'] },
      subjunctive: { forms: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'] }
    }
  },
  {
    id: 'estar', infinitive: 'estar', english: 'to be (state/location)', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'] },
      preterite: { forms: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'] },
      imperfect: { forms: ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban'] },
      future: { forms: ['estaré', 'estarás', 'estará', 'estaremos', 'estaréis', 'estarán'] },
      conditional: { forms: ['estaría', 'estarías', 'estaría', 'estaríamos', 'estaríais', 'estarían'] },
      subjunctive: { forms: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'] }
    }
  },
  {
    id: 'tener', infinitive: 'tener', english: 'to have', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'] },
      preterite: { forms: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'] },
      imperfect: { forms: ['tenía', 'tenías', 'tenía', 'teníamos', 'teníais', 'tenían'] },
      future: { forms: ['tendré', 'tendrás', 'tendrá', 'tendremos', 'tendréis', 'tendrán'] },
      conditional: { forms: ['tendría', 'tendrías', 'tendría', 'tendríamos', 'tendríais', 'tendrían'] },
      subjunctive: { forms: ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan'] }
    }
  },
  {
    id: 'hacer', infinitive: 'hacer', english: 'to do / make', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'] },
      preterite: { forms: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'] },
      imperfect: { forms: ['hacía', 'hacías', 'hacía', 'hacíamos', 'hacíais', 'hacían'] },
      future: { forms: ['haré', 'harás', 'hará', 'haremos', 'haréis', 'harán'] },
      conditional: { forms: ['haría', 'harías', 'haría', 'haríamos', 'haríais', 'harían'] },
      subjunctive: { forms: ['haga', 'hagas', 'haga', 'hagamos', 'hagáis', 'hagan'] }
    }
  },
  {
    id: 'ir', infinitive: 'ir', english: 'to go', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'] },
      preterite: { forms: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'] },
      imperfect: { forms: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'] },
      future: { forms: ['iré', 'irás', 'irá', 'iremos', 'iréis', 'irán'] },
      conditional: { forms: ['iría', 'irías', 'iría', 'iríamos', 'iríais', 'irían'] },
      subjunctive: { forms: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'] }
    }
  },
  {
    id: 'poder', infinitive: 'poder', english: 'to be able to / can', regular: false, group: 'stem-change',
    tenses: {
      present: { forms: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'] },
      preterite: { forms: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'] },
      imperfect: { forms: ['podía', 'podías', 'podía', 'podíamos', 'podíais', 'podían'] },
      future: { forms: ['podré', 'podrás', 'podrá', 'podremos', 'podréis', 'podrán'] },
      conditional: { forms: ['podría', 'podrías', 'podría', 'podríamos', 'podríais', 'podrían'] },
      subjunctive: { forms: ['pueda', 'puedas', 'pueda', 'podamos', 'podáis', 'puedan'] }
    }
  },
  {
    id: 'querer', infinitive: 'querer', english: 'to want / love', regular: false, group: 'stem-change',
    tenses: {
      present: { forms: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'] },
      preterite: { forms: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'] },
      imperfect: { forms: ['quería', 'querías', 'quería', 'queríamos', 'queríais', 'querían'] },
      future: { forms: ['querré', 'querrás', 'querrá', 'querremos', 'querréis', 'querrán'] },
      conditional: { forms: ['querría', 'querrías', 'querría', 'querríamos', 'querríais', 'querrían'] },
      subjunctive: { forms: ['quiera', 'quieras', 'quiera', 'queramos', 'queráis', 'quieran'] }
    }
  },
  {
    id: 'decir', infinitive: 'decir', english: 'to say / tell', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'] },
      preterite: { forms: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'] },
      imperfect: { forms: ['decía', 'decías', 'decía', 'decíamos', 'decíais', 'decían'] },
      future: { forms: ['diré', 'dirás', 'dirá', 'diremos', 'diréis', 'dirán'] },
      conditional: { forms: ['diría', 'dirías', 'diría', 'diríamos', 'diríais', 'dirían'] },
      subjunctive: { forms: ['diga', 'digas', 'diga', 'digamos', 'digáis', 'digan'] }
    }
  },
  {
    id: 'venir', infinitive: 'venir', english: 'to come', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'] },
      preterite: { forms: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'] },
      imperfect: { forms: ['venía', 'venías', 'venía', 'veníamos', 'veníais', 'venían'] },
      future: { forms: ['vendré', 'vendrás', 'vendrá', 'vendremos', 'vendréis', 'vendrán'] },
      conditional: { forms: ['vendría', 'vendrías', 'vendría', 'vendríamos', 'vendríais', 'vendrían'] },
      subjunctive: { forms: ['venga', 'vengas', 'venga', 'vengamos', 'vengáis', 'vengan'] }
    }
  },
  {
    id: 'saber', infinitive: 'saber', english: 'to know (fact/skill)', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'] },
      preterite: { forms: ['supe', 'supiste', 'supo', 'supimos', 'supisteis', 'supieron'] },
      imperfect: { forms: ['sabía', 'sabías', 'sabía', 'sabíamos', 'sabíais', 'sabían'] },
      future: { forms: ['sabré', 'sabrás', 'sabrá', 'sabremos', 'sabréis', 'sabrán'] },
      conditional: { forms: ['sabría', 'sabrías', 'sabría', 'sabríamos', 'sabríais', 'sabrían'] },
      subjunctive: { forms: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'] }
    }
  },
  {
    id: 'conocer', infinitive: 'conocer', english: 'to know / meet', regular: false, group: 'irregular-yo',
    tenses: {
      present: { forms: ['conozco', 'conoces', 'conoce', 'conocemos', 'conocéis', 'conocen'] },
      preterite: { forms: ['conocí', 'conociste', 'conoció', 'conocimos', 'conocisteis', 'conocieron'] },
      imperfect: { forms: ['conocía', 'conocías', 'conocía', 'conocíamos', 'conocíais', 'conocían'] },
      future: { forms: ['conoceré', 'conocerás', 'conocerá', 'conoceremos', 'conoceréis', 'conocerán'] },
      conditional: { forms: ['conocería', 'conocerías', 'conocería', 'conoceríamos', 'conoceríais', 'conocerían'] },
      subjunctive: { forms: ['conozca', 'conozcas', 'conozca', 'conozcamos', 'conozcáis', 'conozcan'] }
    }
  },
  {
    id: 'dar', infinitive: 'dar', english: 'to give', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['doy', 'das', 'da', 'damos', 'dais', 'dan'] },
      preterite: { forms: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'] },
      imperfect: { forms: ['daba', 'dabas', 'daba', 'dábamos', 'dabais', 'daban'] },
      future: { forms: ['daré', 'darás', 'dará', 'daremos', 'daréis', 'darán'] },
      conditional: { forms: ['daría', 'darías', 'daría', 'daríamos', 'daríais', 'darían'] },
      subjunctive: { forms: ['dé', 'des', 'dé', 'demos', 'deis', 'den'] }
    }
  },
  {
    id: 'ver', infinitive: 'ver', english: 'to see / watch', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'] },
      preterite: { forms: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'] },
      imperfect: { forms: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'] },
      future: { forms: ['veré', 'verás', 'verá', 'veremos', 'veréis', 'verán'] },
      conditional: { forms: ['vería', 'verías', 'vería', 'veríamos', 'veríais', 'verían'] },
      subjunctive: { forms: ['vea', 'veas', 'vea', 'veamos', 'veáis', 'vean'] }
    }
  },
  {
    id: 'hablar', infinitive: 'hablar', english: 'to speak', regular: true, group: '-ar',
    tenses: {
      present: { forms: ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'] },
      preterite: { forms: ['hablé', 'hablaste', 'habló', 'hablamos', 'hablasteis', 'hablaron'] },
      imperfect: { forms: ['hablaba', 'hablabas', 'hablaba', 'hablábamos', 'hablabais', 'hablaban'] },
      future: { forms: ['hablaré', 'hablarás', 'hablará', 'hablaremos', 'hablaréis', 'hablarán'] },
      conditional: { forms: ['hablaría', 'hablarías', 'hablaría', 'hablaríamos', 'hablaríais', 'hablarían'] },
      subjunctive: { forms: ['hable', 'hables', 'hable', 'hablemos', 'habléis', 'hablen'] }
    }
  },
  {
    id: 'comer', infinitive: 'comer', english: 'to eat', regular: true, group: '-er',
    tenses: {
      present: { forms: ['como', 'comes', 'come', 'comemos', 'coméis', 'comen'] },
      preterite: { forms: ['comí', 'comiste', 'comió', 'comimos', 'comisteis', 'comieron'] },
      imperfect: { forms: ['comía', 'comías', 'comía', 'comíamos', 'comíais', 'comían'] },
      future: { forms: ['comeré', 'comerás', 'comerá', 'comeremos', 'comeréis', 'comerán'] },
      conditional: { forms: ['comería', 'comerías', 'comería', 'comeríamos', 'comeríais', 'comerían'] },
      subjunctive: { forms: ['coma', 'comas', 'coma', 'comamos', 'comáis', 'coman'] }
    }
  },
  {
    id: 'vivir', infinitive: 'vivir', english: 'to live', regular: true, group: '-ir',
    tenses: {
      present: { forms: ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'] },
      preterite: { forms: ['viví', 'viviste', 'vivió', 'vivimos', 'vivisteis', 'vivieron'] },
      imperfect: { forms: ['vivía', 'vivías', 'vivía', 'vivíamos', 'vivíais', 'vivían'] },
      future: { forms: ['viviré', 'vivirás', 'vivirá', 'viviremos', 'viviréis', 'vivirán'] },
      conditional: { forms: ['viviría', 'vivirías', 'viviría', 'viviríamos', 'viviríais', 'vivirían'] },
      subjunctive: { forms: ['viva', 'vivas', 'viva', 'vivamos', 'viváis', 'vivan'] }
    }
  },
  {
    id: 'poner', infinitive: 'poner', english: 'to put / place', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'] },
      preterite: { forms: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'] },
      imperfect: { forms: ['ponía', 'ponías', 'ponía', 'poníamos', 'poníais', 'ponían'] },
      future: { forms: ['pondré', 'pondrás', 'pondrá', 'pondremos', 'pondréis', 'pondrán'] },
      conditional: { forms: ['pondría', 'pondrías', 'pondría', 'pondríamos', 'pondríais', 'pondrían'] },
      subjunctive: { forms: ['ponga', 'pongas', 'ponga', 'pongamos', 'pongáis', 'pongan'] }
    }
  },
  {
    id: 'salir', infinitive: 'salir', english: 'to leave / go out', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['salgo', 'sales', 'sale', 'salimos', 'salís', 'salen'] },
      preterite: { forms: ['salí', 'saliste', 'salió', 'salimos', 'salisteis', 'salieron'] },
      imperfect: { forms: ['salía', 'salías', 'salía', 'salíamos', 'salíais', 'salían'] },
      future: { forms: ['saldré', 'saldrás', 'saldrá', 'saldremos', 'saldréis', 'saldrán'] },
      conditional: { forms: ['saldría', 'saldrías', 'saldría', 'saldríamos', 'saldríais', 'saldrían'] },
      subjunctive: { forms: ['salga', 'salgas', 'salga', 'salgamos', 'salgáis', 'salgan'] }
    }
  },
  {
    id: 'traer', infinitive: 'traer', english: 'to bring', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['traigo', 'traes', 'trae', 'traemos', 'traéis', 'traen'] },
      preterite: { forms: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajisteis', 'trajeron'] },
      imperfect: { forms: ['traía', 'traías', 'traía', 'traíamos', 'traíais', 'traían'] },
      future: { forms: ['traeré', 'traerás', 'traerá', 'traeremos', 'traeréis', 'traerán'] },
      conditional: { forms: ['traería', 'traerías', 'traería', 'traeríamos', 'traeríais', 'traerían'] },
      subjunctive: { forms: ['traiga', 'traigas', 'traiga', 'traigamos', 'traigáis', 'traigan'] }
    }
  },
  {
    id: 'dormir', infinitive: 'dormir', english: 'to sleep', regular: false, group: 'stem-change',
    tenses: {
      present: { forms: ['duermo', 'duermes', 'duerme', 'dormimos', 'dormís', 'duermen'] },
      preterite: { forms: ['dormí', 'dormiste', 'durmió', 'dormimos', 'dormisteis', 'durmieron'] },
      imperfect: { forms: ['dormía', 'dormías', 'dormía', 'dormíamos', 'dormíais', 'dormían'] },
      future: { forms: ['dormiré', 'dormirás', 'dormirá', 'dormiremos', 'dormiréis', 'dormirán'] },
      conditional: { forms: ['dormiría', 'dormirías', 'dormiría', 'dormiríamos', 'dormiríais', 'dormirían'] },
      subjunctive: { forms: ['duerma', 'duermas', 'duerma', 'durmamos', 'durmáis', 'duerman'] }
    }
  },
  {
    id: 'pedir', infinitive: 'pedir', english: 'to ask for / order', regular: false, group: 'stem-change',
    tenses: {
      present: { forms: ['pido', 'pides', 'pide', 'pedimos', 'pedís', 'piden'] },
      preterite: { forms: ['pedí', 'pediste', 'pidió', 'pedimos', 'pedisteis', 'pidieron'] },
      imperfect: { forms: ['pedía', 'pedías', 'pedía', 'pedíamos', 'pedíais', 'pedían'] },
      future: { forms: ['pediré', 'pedirás', 'pedirá', 'pediremos', 'pediréis', 'pedirán'] },
      conditional: { forms: ['pediría', 'pedirías', 'pediría', 'pediríamos', 'pediríais', 'pedirían'] },
      subjunctive: { forms: ['pida', 'pidas', 'pida', 'pidamos', 'pidáis', 'pidan'] }
    }
  },
  {
    id: 'sentir', infinitive: 'sentir', english: 'to feel / regret', regular: false, group: 'stem-change',
    tenses: {
      present: { forms: ['siento', 'sientes', 'siente', 'sentimos', 'sentís', 'sienten'] },
      preterite: { forms: ['sentí', 'sentiste', 'sintió', 'sentimos', 'sentisteis', 'sintieron'] },
      imperfect: { forms: ['sentía', 'sentías', 'sentía', 'sentíamos', 'sentíais', 'sentían'] },
      future: { forms: ['sentiré', 'sentirás', 'sentirá', 'sentiremos', 'sentiréis', 'sentirán'] },
      conditional: { forms: ['sentiría', 'sentirías', 'sentiría', 'sentiríamos', 'sentiríais', 'sentirían'] },
      subjunctive: { forms: ['sienta', 'sientas', 'sienta', 'sintamos', 'sintáis', 'sientan'] }
    }
  },
  {
    id: 'empezar', infinitive: 'empezar', english: 'to begin / start', regular: false, group: 'stem-change',
    tenses: {
      present: { forms: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empezáis', 'empiezan'] },
      preterite: { forms: ['empecé', 'empezaste', 'empezó', 'empezamos', 'empezasteis', 'empezaron'] },
      imperfect: { forms: ['empezaba', 'empezabas', 'empezaba', 'empezábamos', 'empezabais', 'empezaban'] },
      future: { forms: ['empezaré', 'empezarás', 'empezará', 'empezaremos', 'empezaréis', 'empezarán'] },
      conditional: { forms: ['empezaría', 'empezarías', 'empezaría', 'empezaríamos', 'empezaríais', 'empezarían'] },
      subjunctive: { forms: ['empiece', 'empieces', 'empiece', 'empecemos', 'empecéis', 'empiecen'] }
    }
  },
  {
    id: 'volver', infinitive: 'volver', english: 'to return', regular: false, group: 'stem-change',
    tenses: {
      present: { forms: ['vuelvo', 'vuelves', 'vuelve', 'volvemos', 'volvéis', 'vuelven'] },
      preterite: { forms: ['volví', 'volviste', 'volvió', 'volvimos', 'volvisteis', 'volvieron'] },
      imperfect: { forms: ['volvía', 'volvías', 'volvía', 'volvíamos', 'volvíais', 'volvían'] },
      future: { forms: ['volveré', 'volverás', 'volverá', 'volveremos', 'volveréis', 'volverán'] },
      conditional: { forms: ['volvería', 'volverías', 'volvería', 'volveríamos', 'volveríais', 'volverían'] },
      subjunctive: { forms: ['vuelva', 'vuelvas', 'vuelva', 'volvamos', 'volváis', 'vuelvan'] }
    }
  },
  {
    id: 'llegar', infinitive: 'llegar', english: 'to arrive', regular: false, group: '-gar',
    tenses: {
      present: { forms: ['llego', 'llegas', 'llega', 'llegamos', 'llegáis', 'llegan'] },
      preterite: { forms: ['llegué', 'llegaste', 'llegó', 'llegamos', 'llegasteis', 'llegaron'] },
      imperfect: { forms: ['llegaba', 'llegabas', 'llegaba', 'llegábamos', 'llegabais', 'llegaban'] },
      future: { forms: ['llegaré', 'llegarás', 'llegará', 'llegaremos', 'llegaréis', 'llegarán'] },
      conditional: { forms: ['llegaría', 'llegarías', 'llegaría', 'llegaríamos', 'llegaríais', 'llegarían'] },
      subjunctive: { forms: ['llegue', 'llegues', 'llegue', 'lleguemos', 'lleguéis', 'lleguen'] }
    }
  }
];

export const spanishConjugation: ConjugationConfig = {
  supported: true,
  tenseLabels: {
    present: 'Present',
    preterite: 'Preterite',
    imperfect: 'Imperfect',
    future: 'Future',
    conditional: 'Conditional',
    subjunctive: 'Present Subjunctive'
  },
  pronounsByDialect: {
    'es-419': ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros (Spain)', 'ellos / ustedes'],
    'es-ES': ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ustedes']
  },
  skipPersonIndicesByDialect: {
    'es-419': [4],
    'es-ES': []
  },
  verbs: VERBS
};

export const spanishGrammarDrills: GrammarDrillModule[] = [
  {
    id: 'es-gd-ser-estar',
    title: 'Ser vs. Estar',
    subtitle: 'Identity, origin & time vs. location, mood & temporary state',
    level: 'A1',
    cheatSheet: {
      title: 'Quick Mental Model',
      points: [
        'SER (DOCTOR): Description, Occupation, Characteristic, Time/Date, Origin, Relationship — plus where an EVENT takes place.',
        'ESTAR (PLACE): Position, Location (people, cities, buildings!), Action (-ando/-iendo), Condition, Emotion.',
        'Meaning changers: ser listo (clever) vs. estar listo (ready); ser aburrido (boring) vs. estar aburrido (bored); ser rico (wealthy) vs. estar rico (delicious).'
      ]
    },
    questions: [
      { id: 'se1', prompt: 'Choose the right form:', sentence: 'El Museo del Prado ___ en el centro de Madrid.', options: ['es', 'está'], correctIndex: 1, explanation: 'Physical location of buildings and places ALWAYS takes estar.' },
      { id: 'se2', prompt: 'Choose the right form:', sentence: 'La conferencia ___ en el auditorio principal a las nueve.', options: ['es', 'está'], correctIndex: 0, explanation: 'Where an EVENT takes place uses ser ("takes place at").' },
      { id: 'se3', prompt: 'Choose the right form:', sentence: 'Esta sopa ___ riquísima, ¿la hiciste tú?', options: ['es', 'está'], correctIndex: 1, explanation: 'Estar rico = tastes delicious right now (ser rico = wealthy).' },
      { id: 'se4', prompt: 'Choose the right form:', sentence: 'Mi padre ___ ingeniero, pero ahora ___ jubilado.', options: ['es / está', 'está / es', 'es / es', 'está / está'], correctIndex: 0, explanation: 'Profession takes ser (es ingeniero); current status/condition (jubilado) commonly takes estar.' },
      { id: 'se5', prompt: 'Choose the right form:', sentence: '¿Ya ___ listo para salir al aeropuerto?', options: ['eres', 'estás'], correctIndex: 1, explanation: 'Estar listo = to be ready (ser listo = to be clever).' },
      { id: 'se6', prompt: 'Choose the right form:', sentence: 'Hoy ___ jueves y ___ nublado.', options: ['es / está', 'está / es', 'es / es', 'está / está'], correctIndex: 0, explanation: 'Days of the week use ser (es jueves); weather conditions with adjectives use estar (está nublado).' },
      { id: 'se7', prompt: 'Choose the right form:', sentence: 'La puerta ___ abierta cuando llegamos.', options: ['era', 'estaba'], correctIndex: 1, explanation: 'Resulting state of an action (open/closed/broken) always uses estar.' },
      { id: 'se8', prompt: 'Choose the right form:', sentence: 'Estas manzanas todavía ___ verdes; espera dos días.', options: ['son', 'están'], correctIndex: 1, explanation: 'Estar verde = unripe (temporary state), whereas ser verde = green in color.' },
      { id: 'se9', prompt: 'Choose the right form:', sentence: 'La mesa ___ de madera de roble.', options: ['es', 'está'], correctIndex: 0, explanation: 'Material something is made of uses ser + de.' },
      { id: 'se10', prompt: 'Choose the right form:', sentence: 'Nosotros ___ estudiando español cada mañana.', options: ['somos', 'estamos'], correctIndex: 1, explanation: 'Present progressive (estar + gerund) always uses estar.' },
      { id: 'se11', prompt: 'Choose the right form:', sentence: 'Esa película ___ muy aburrida; me quedé dormido.', options: ['es', 'está'], correctIndex: 0, explanation: 'Ser aburrido = boring (a quality of the movie); estar aburrido = feeling bored.' },
      { id: 'se12', prompt: 'Choose the right form:', sentence: '¿De dónde ___ tus abuelos?', options: ['son', 'están'], correctIndex: 0, explanation: 'Origin (de dónde) always uses ser.' }
    ]
  },
  {
    id: 'es-gd-por-para',
    title: 'Por vs. Para',
    subtitle: 'Cause, route & exchange vs. destination, deadline & goal',
    level: 'A2',
    cheatSheet: {
      title: 'Quick Mental Model',
      points: [
        'PARA points FORWARD: goal/purpose (para aprender), destination (para Sevilla), recipient (para ti), deadline (para el lunes), opinion (para mí).',
        'POR looks at CAUSE & PATH: reason/thanks (gracias por), duration (por dos horas), exchange/price (por diez euros), movement through/along (por el parque), means (por teléfono).'
      ]
    },
    questions: [
      { id: 'pp1', prompt: 'Pick por or para:', sentence: 'Hago ejercicio todos los días ___ mantenerme sano.', options: ['por', 'para'], correctIndex: 1, explanation: 'Purpose ("in order to stay healthy") takes para + infinitive.' },
      { id: 'pp2', prompt: 'Pick por or para:', sentence: 'El vuelo se canceló ___ la tormenta.', options: ['por', 'para'], correctIndex: 0, explanation: 'Cause or reason ("because of the storm") takes por.' },
      { id: 'pp3', prompt: 'Pick por or para:', sentence: 'Necesito los resultados ___ el jueves sin falta.', options: ['por', 'para'], correctIndex: 1, explanation: 'A deadline ("by Thursday") always uses para.' },
      { id: 'pp4', prompt: 'Pick por or para:', sentence: 'Paseamos ___ las calles estrechas de Córdoba.', options: ['por', 'para'], correctIndex: 0, explanation: 'Wandering through or along a space takes por.' },
      { id: 'pp5', prompt: 'Pick por or para:', sentence: 'Este paquete es ___ la doctora Herrera.', options: ['por', 'para'], correctIndex: 1, explanation: 'The intended recipient takes para.' },
      { id: 'pp6', prompt: 'Pick por or para:', sentence: 'Pagué cincuenta euros ___ el billete de tren.', options: ['por', 'para'], correctIndex: 0, explanation: 'Prices and exchanges always use por.' },
      { id: 'pp7', prompt: 'Pick por or para:', sentence: 'Te envío el documento ___ correo electrónico.', options: ['por', 'para'], correctIndex: 0, explanation: 'Means of communication or transport uses por.' },
      { id: 'pp8', prompt: 'Pick por or para:', sentence: 'Mañana salimos temprano ___ México.', options: ['por', 'para'], correctIndex: 1, explanation: 'Destination takes para.' },
      { id: 'pp9', prompt: 'Pick por or para:', sentence: '___ mí, la mejor época para viajar es el otoño.', options: ['Por', 'Para'], correctIndex: 1, explanation: 'Expressing personal opinion ("in my view") uses Para mí.' },
      { id: 'pp10', prompt: 'Pick por or para:', sentence: 'Estuvimos hablando ___ casi dos horas.', options: ['por', 'para'], correctIndex: 0, explanation: 'Duration of time takes por.' },
      { id: 'pp11', prompt: 'Pick por or para:', sentence: 'Gracias ___ invitarme a cenar.', options: ['por', 'para'], correctIndex: 0, explanation: 'Gracias is always paired with por.' },
      { id: 'pp12', prompt: 'Pick por or para:', sentence: '___ ser invierno, hace bastante sol hoy.', options: ['Por', 'Para'], correctIndex: 1, explanation: 'Comparison against an expected standard ("for winter") uses para.' }
    ]
  },
  {
    id: 'es-gd-pret-imp',
    title: 'Preterite vs. Imperfect',
    subtitle: 'Completed snapshots vs. ongoing scenes & past habits',
    level: 'A2',
    cheatSheet: {
      title: 'Quick Mental Model',
      points: [
        'PRETERITE = completed action, specific moment, chain of events, or sudden interruption (ayer, anoche, de repente, una vez).',
        'IMPERFECT = ongoing background ("was -ing"), habitual past ("used to"), age, clock time, weather, and mental/physical descriptions (siempre, mientras, todos los veranos).'
      ]
    },
    questions: [
      { id: 'pi1', prompt: 'Choose the right past form:', sentence: 'Cuando ___ (ser) niño, me encantaba dibujar mapas.', options: ['fui', 'era'], correctIndex: 1, explanation: 'Childhood background/description takes the imperfect (era).' },
      { id: 'pi2', prompt: 'Choose the right past form:', sentence: 'Anoche ___ (llegar) a casa después de medianoche.', options: ['llegué', 'llegaba'], correctIndex: 0, explanation: 'A specific completed event (anoche) takes the preterite (llegué).' },
      { id: 'pi3', prompt: 'Choose the right past forms:', sentence: 'Mientras ___ (leer) en el sofá, ___ (sonar) el timbre.', options: ['leí / sonaba', 'leía / sonó', 'leía / sonaba', 'leí / sonó'], correctIndex: 1, explanation: 'Ongoing background (leía) interrupted by a sudden event (sonó).' },
      { id: 'pi4', prompt: 'Choose the right past form:', sentence: 'Eran las ocho y ___ (hacer) mucho viento.', options: ['hizo', 'hacía'], correctIndex: 1, explanation: 'Setting the weather scene in the past uses imperfect (hacía).' },
      { id: 'pi5', prompt: 'Choose the right past form:', sentence: 'El verano pasado ___ (visitar) tres ciudades en Italia.', options: ['visitamos', 'visitábamos'], correctIndex: 0, explanation: 'A bounded, completed trip ("last summer") takes preterite (visitamos).' },
      { id: 'pi6', prompt: 'Choose the right past form:', sentence: 'Todos los domingos mi abuela ___ (preparar) paella.', options: ['preparó', 'preparaba'], correctIndex: 1, explanation: 'Repeated habit ("every Sunday") uses imperfect (preparaba).' },
      { id: 'pi7', prompt: 'Choose the right past form:', sentence: 'En ese momento ___ (saber) que algo andaba mal. (I found out)', options: ['supe', 'sabía'], correctIndex: 0, explanation: 'Preterite supe = "I found out / realized at that moment."' },
      { id: 'pi8', prompt: 'Choose the right past form:', sentence: 'Ella ___ (tener) veinticinco años cuando abrió su clínica.', options: ['tuvo', 'tenía'], correctIndex: 1, explanation: 'Age in the past always uses imperfect (tenía).' },
      { id: 'pi9', prompt: 'Choose the right past form:', sentence: 'Primero pedimos café, luego ___ (hablar) del proyecto y al final pagamos.', options: ['hablamos', 'hablábamos'], correctIndex: 0, explanation: 'A sequence of completed actions in order takes the preterite.' },
      { id: 'pi10', prompt: 'Choose the right past form:', sentence: 'El hotel ___ (estar) frente al mar y tenía una terraza enorme.', options: ['estuvo', 'estaba'], correctIndex: 1, explanation: 'Describing a place in the past uses imperfect (estaba).' },
      { id: 'pi11', prompt: 'Choose the right past form:', sentence: 'Ayer ___ (conocer) al nuevo director del departamento. (I met)', options: ['conocí', 'conocía'], correctIndex: 0, explanation: 'Preterite conocer = met for the first time.' },
      { id: 'pi12', prompt: 'Choose the right past form:', sentence: 'De repente, las luces se ___ (apagar).', options: ['apagaron', 'apagaban'], correctIndex: 0, explanation: '"De repente" (suddenly) signals a crisp preterite event.' }
    ]
  },
  {
    id: 'es-gd-pronouns',
    title: 'Object Pronouns (lo / la / le / se)',
    subtitle: 'Natural pronoun placement and the "se lo" transformation',
    level: 'B1',
    cheatSheet: {
      title: 'Quick Mental Model',
      points: [
        'Direct object (what/whom): lo (m.sg), la (f.sg), los (m.pl), las (f.pl).',
        'Indirect object (to/for whom): me, te, le, nos, os, les.',
        'Order: Indirect BEFORE Direct (me lo, te la, nos los). Whenever le/les meets lo/la/los/las, le/les becomes SE ("Se lo di").'
      ]
    },
    questions: [
      { id: 'op1', prompt: 'Replace the direct object:', sentence: '¿Viste la película nueva? Sí, ___ vi anoche.', options: ['lo', 'la', 'le', 'se'], correctIndex: 1, explanation: '"La película" is feminine singular direct object → la.' },
      { id: 'op2', prompt: 'Replace both objects:', sentence: 'Voy a dar el libro a Marta → Voy a dár___ ___ / ___ ___ voy a dar.', options: ['le lo', 'se lo', 'lo le', 'se la'], correctIndex: 1, explanation: 'Le (to Marta) + lo (el libro) becomes se lo.' },
      { id: 'op3', prompt: 'Pick the indirect pronoun:', sentence: 'A mis padres siempre ___ llamo los domingos.', options: ['los', 'les', 'las', 'se'], correctIndex: 1, explanation: 'Indirect object plural ("to my parents") takes les (or los in direct usage; les is standard indirect).' },
      { id: 'op4', prompt: 'Choose the right pair:', sentence: '¿Me prestas tus notas? Claro, ___ ___ presto ahora.', options: ['te las', 'las te', 'se las', 'te los'], correctIndex: 0, explanation: 'Indirect (te) before direct feminine plural (las): te las.' },
      { id: 'op5', prompt: 'Choose the right pronoun:', sentence: '¿Dónde pusiste los documentos? ___ dejé en tu escritorio.', options: ['Les', 'Los', 'Las', 'Lo'], correctIndex: 1, explanation: '"Los documentos" is masculine plural direct object → Los.' },
      { id: 'op6', prompt: 'Replace both objects:', sentence: 'El médico explicó el tratamiento a los pacientes → ___ ___ explicó.', options: ['Les lo', 'Se lo', 'Lo les', 'Se los'], correctIndex: 1, explanation: 'Les (to the patients) + lo (el tratamiento) → Se lo.' },
      { id: 'op7', prompt: 'Choose the natural sentence:', sentence: 'I need to tell you something important:', options: ['Necesito decirte algo importante.', 'Necesito te decir algo importante.', 'Te necesito decirte algo.', 'Necesito decir algo te.'], correctIndex: 0, explanation: 'Pronouns attach to the end of an infinitive (decirte) OR go before the conjugated verb (Te necesito decir).' },
      { id: 'op8', prompt: 'Choose the right pair:', sentence: '¿Compraste las entradas para nosotros? Sí, ___ ___ compré.', options: ['nos las', 'las nos', 'nos los', 'se las'], correctIndex: 0, explanation: 'Indirect (nos) before feminine plural direct (las): nos las.' },
      { id: 'op9', prompt: 'Choose the right pronoun:', sentence: 'A Lucía ___ encanta el chocolate amargo.', options: ['la', 'le', 'lo', 'se'], correctIndex: 1, explanation: 'Encantar/gustar always take an indirect object pronoun (le).' },
      { id: 'op10', prompt: 'Replace both objects:', sentence: 'Envié las fotos a mi hermana → ___ ___ envié.', options: ['Le las', 'Se las', 'La les', 'Se los'], correctIndex: 1, explanation: 'Le + las (las fotos) → Se las.' },
      { id: 'op11', prompt: 'Choose the right pronoun:', sentence: '¿Conoces a Javier? Sí, ___ conozco desde la universidad.', options: ['lo', 'la', 'nos', 'se'], correctIndex: 0, explanation: 'Direct object for masculine person (Javier) → lo.' },
      { id: 'op12', prompt: 'Choose the right pair:', sentence: '¿Puedes enviarme el archivo? Sí, puedo enviár___ ___.', options: ['telo', 'lote', 'selo', 'melo'], correctIndex: 0, explanation: 'Sending it to you (te + lo) attached to the infinitive: enviártelo.' }
    ]
  },
  {
    id: 'es-gd-subjunctive',
    title: 'Subjunctive vs. Indicative',
    subtitle: 'Wishes, doubts, emotions, and future time clauses',
    level: 'B1',
    cheatSheet: {
      title: 'Quick Mental Model',
      points: [
        'INDICATIVE = declaring facts, beliefs, and certainty (Creo que viene; Sé que es verdad; Es cierto que...).',
        'SUBJUNCTIVE = WEIRDO (Wishes, Emotions, Impersonal judgments, Recommendations, Doubt/Denial, Ojalá) + future time clauses (cuando llegues, en cuanto puedas).',
        'Remember: same subject = infinitive ("Quiero viajar"), different subjects = que + subjunctive ("Quiero que viajes").'
      ]
    },
    questions: [
      { id: 'sj1', prompt: 'Choose the right mood:', sentence: 'Espero que ___ (tener, tú) un viaje maravilloso.', options: ['tienes', 'tengas'], correctIndex: 1, explanation: 'Esperar que (wish/hope) triggers the subjunctive: tengas.' },
      { id: 'sj2', prompt: 'Choose the right mood:', sentence: 'Creo que el tren ___ (llegar) puntual hoy.', options: ['llega', 'llegue'], correctIndex: 0, explanation: 'Affirmative "Creo que" declares belief/fact → indicative (llega).' },
      { id: 'sj3', prompt: 'Choose the right mood:', sentence: 'No creo que ___ (ser) necesario cambiar la cita.', options: ['es', 'sea'], correctIndex: 1, explanation: 'Negated "No creo que" expresses doubt → subjunctive (sea).' },
      { id: 'sj4', prompt: 'Choose the right mood:', sentence: 'Es importante que todos ___ (escuchar) con atención.', options: ['escuchan', 'escuchen'], correctIndex: 1, explanation: 'Impersonal value judgment (Es importante que) → subjunctive (escuchen).' },
      { id: 'sj5', prompt: 'Choose the right mood:', sentence: 'Avísame cuando ___ (llegar, tú) al aeropuerto.', options: ['llegas', 'llegues'], correctIndex: 1, explanation: '"Cuando" referring to a future uncompleted event takes the subjunctive (llegues).' },
      { id: 'sj6', prompt: 'Choose the right mood:', sentence: 'Siempre escucho música cuando ___ (correr, yo) por la mañana.', options: ['corro', 'corra'], correctIndex: 0, explanation: '"Cuando" for a habitual routine takes the indicative (corro).' },
      { id: 'sj7', prompt: 'Choose the right mood:', sentence: 'Ojalá que no ___ (llover) durante el concierto.', options: ['llueve', 'llueva'], correctIndex: 1, explanation: 'Ojalá ALWAYS triggers the subjunctive (llueva).' },
      { id: 'sj8', prompt: 'Choose the right mood:', sentence: 'Me alegra mucho que tú ___ (estar) aquí hoy.', options: ['estás', 'estés'], correctIndex: 1, explanation: 'Emotion about another person (Me alegra que) → subjunctive (estés).' },
      { id: 'sj9', prompt: 'Choose the right mood:', sentence: 'Es evidente que ella ___ (hablar) francés con fluidez.', options: ['habla', 'hable'], correctIndex: 0, explanation: '"Es evidente que" states certainty → indicative (habla).' },
      { id: 'sj10', prompt: 'Choose the right mood:', sentence: 'Te recomiendo que ___ (ir) al museo temprano.', options: ['vas', 'vayas'], correctIndex: 1, explanation: 'Recommendations (recomendar que) trigger the subjunctive (vayas).' },
      { id: 'sj11', prompt: 'Choose the right form:', sentence: 'Quiero ___ (aprender) portugués el año que viene.', options: ['aprender', 'aprenda'], correctIndex: 0, explanation: 'Same subject ("I want to learn") → use the infinitive (aprender), no "que".' },
      { id: 'sj12', prompt: 'Choose the right mood:', sentence: 'Buscamos un apartamento que ___ (tener) mucha luz natural.', options: ['tiene', 'tenga'], correctIndex: 1, explanation: 'Searching for an indefinite/hypothetical thing takes the subjunctive (tenga).' }
    ]
  }
];

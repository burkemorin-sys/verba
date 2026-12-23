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


const PARTICIPLES: Record<string, string> = {
  ser: 'sido', estar: 'estado', tener: 'tenido', hacer: 'hecho', ir: 'ido',
  poder: 'podido', querer: 'querido', decir: 'dicho', venir: 'venido', saber: 'sabido',
  conocer: 'conocido', dar: 'dado', ver: 'visto', hablar: 'hablado', comer: 'comido',
  vivir: 'vivido', poner: 'puesto', salir: 'salido', traer: 'traído', dormir: 'dormido',
  pedir: 'pedido', sentir: 'sentido', empezar: 'empezado', volver: 'vuelto', llegar: 'llegado'
};

function addNosotrosAccent(stem: string): string {
  // Replace final vowel of imperfect subjunctive stem (a/e) with accented á/é for nosotros (-ramos)
  if (stem.endsWith('a')) return stem.slice(0, -1) + 'á';
  if (stem.endsWith('e')) return stem.slice(0, -1) + 'é';
  return stem;
}

const VERBS_EXPANDED: VerbEntry[] = VERBS.map((v) => {
  const part = PARTICIPLES[v.id] || v.infinitive.replace(/ar$/, 'ado').replace(/(er|ir)$/, 'ido');
  const ellosPret = v.tenses.preterite?.forms[5] || '';
  const impStem = ellosPret.replace(/ron$/, '');
  const nosStem = addNosotrosAccent(impStem);
  return {
    ...v,
    tenses: {
      ...v.tenses,
      presentPerfect: { forms: [`he ${part}`, `has ${part}`, `ha ${part}`, `hemos ${part}`, `habéis ${part}`, `han ${part}`] },
      pluperfect: { forms: [`había ${part}`, `habías ${part}`, `había ${part}`, `habíamos ${part}`, `habíais ${part}`, `habían ${part}`] },
      imperfectSubjunctive: { forms: [`${impStem}ra`, `${impStem}ras`, `${impStem}ra`, `${nosStem}ramos`, `${impStem}rais`, `${impStem}ran`] },
      pluperfectSubjunctive: { forms: [`hubiera ${part}`, `hubieras ${part}`, `hubiera ${part}`, `hubiéramos ${part}`, `hubierais ${part}`, `hubieran ${part}`] }
    }
  };
});

export const spanishConjugation: ConjugationConfig = {
  supported: true,
  tenseLabels: {
    present: 'Present',
    preterite: 'Preterite',
    imperfect: 'Imperfect',
    presentPerfect: 'Present Perfect',
    pluperfect: 'Pluperfect',
    future: 'Future',
    conditional: 'Conditional',
    subjunctive: 'Pres. Subjunctive',
    imperfectSubjunctive: 'Imp. Subjunctive',
    pluperfectSubjunctive: 'Plup. Subjunctive'
  },
  pronounsByDialect: {
    'es-419': ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros (Spain)', 'ellos / ustedes'],
    'es-ES': ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ustedes']
  },
  skipPersonIndicesByDialect: {
    'es-419': [4],
    'es-ES': []
  },
  verbs: VERBS_EXPANDED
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
  },
  {
    id: 'es-gd-si-clauses',
    title: 'Hypothetical Si Clauses & Conditionals',
    subtitle: 'Present/future hypotheticals, past counterfactuals & mixed conditionals',
    level: 'B2',
    cheatSheet: {
      title: 'The Three Si-Clause Frames',
      points: [
        'Likely/Real: Si + Present → Present / Future / Command ("Si llueve, llevo paraguas").',
        'Hypothetical Now/Future: Si + Imperfect Subjunctive → Conditional ("Si tuviera tiempo, iría"). NEVER put conditional after "si"!',
        'Past Counterfactual: Si + Pluperfect Subjunctive → Conditional Perfect ("Si hubiera sabido, habría ido") — or plain Conditional for a present result.'
      ]
    },
    questions: [
      { id: 'si1', prompt: 'Hypothetical present:', sentence: 'Si ___ (tener, yo) más tiempo, aprendería japonés.', options: ['tengo', 'tuviera', 'tendría', 'tuve'], correctIndex: 1, explanation: 'Hypothetical si-clause always takes imperfect subjunctive (tuviera).' },
      { id: 'si2', prompt: 'Past counterfactual:', sentence: 'Si me lo ___ (decir, tú) ayer, habría venido contigo.', options: ['dijiste', 'hubieras dicho', 'habrías dicho', 'digas'], correctIndex: 1, explanation: 'Past contrary-to-fact si-clause requires pluperfect subjunctive (hubieras dicho).' },
      { id: 'si3', prompt: 'Mixed conditional (past → present):', sentence: 'Si hubiéramos salido a tiempo, ahora ya ___ (estar) en casa.', options: ['estaríamos', 'estuvimos', 'estemos', 'estábamos'], correctIndex: 0, explanation: 'Present result of a past counterfactual uses plain conditional (estaríamos).' },
      { id: 'si4', prompt: 'Real/likely condition:', sentence: 'Si ___ (terminar, tú) temprano hoy, avísame.', options: ['termines', 'terminas', 'terminaras', 'terminarías'], correctIndex: 1, explanation: 'Never use present subjunctive after "si": real future conditions use present indicative (terminas).' },
      { id: 'si5', prompt: 'Hypothetical:', sentence: '¿Qué ___ (hacer, tú) si ganaras una beca en Madrid?', options: ['harías', 'hicieras', 'haces', 'hagas'], correctIndex: 0, explanation: 'Result clause of a hypothetical pairs with conditional (harías).' },
      { id: 'si6', prompt: 'Past counterfactual:', sentence: 'No ___ (perder, nosotros) el tren si hubiéramos pedido un taxi.', options: ['perdimos', 'habríamos perdido', 'hubiéramos perdido', 'perdamos'], correctIndex: 1, explanation: 'Result clause of a past counterfactual uses conditional perfect (habríamos perdido).' },
      { id: 'si7', prompt: 'Sleek "De + infinitive" conditional:', sentence: 'De ___ (saber) que venías, habría preparado cena.', options: ['saber', 'haber sabido', 'habiendo sabido', 'supiera'], correctIndex: 1, explanation: '"De + haber + participle" concisely replaces "Si hubiera sabido".' },
      { id: 'si8', prompt: 'Choose the only grammatical option:', sentence: 'If I were you, I would accept:', options: ['Si sería tú, aceptaría.', 'Si fuera tú, aceptaría.', 'Si soy tú, aceptaría.', 'Si sea tú, aceptaría.'], correctIndex: 1, explanation: '"Si fuera tú" / "Yo en tu lugar" — never conditional after si.' },
      { id: 'si9', prompt: 'Past counterfactual:', sentence: 'Si ella hubiera revisado los datos, se ___ (dar) cuenta del error.', options: ['dio', 'habría dado', 'hubiera dado', 'dará'], correctIndex: 1, explanation: 'Conditional perfect: se habría dado cuenta.' },
      { id: 'si10', prompt: 'Hypothetical:', sentence: 'Si ___ (poder, nosotros) elegir cualquier destino, iríamos a Lisboa.', options: ['podemos', 'pudiéramos', 'podríamos', 'podamos'], correctIndex: 1, explanation: 'Imperfect subjunctive of poder: pudiéramos.' },
      { id: 'si11', prompt: '"Como si" clause:', sentence: 'Me habló como si no me ___ (conocer).', options: ['conoce', 'conociera', 'conozca', 'conocerá'], correctIndex: 1, explanation: '"Como si" ALWAYS takes imperfect or pluperfect subjunctive (conociera).' },
      { id: 'si12', prompt: 'Real condition:', sentence: 'Si hace sol mañana, ___ (ir, nosotros) a caminar por la sierra.', options: ['iremos', 'iríamos', 'fuéramos', 'vayamos'], correctIndex: 0, explanation: 'Likely condition (si + present) pairs naturally with future (iremos) or present.' }
    ]
  },
  {
    id: 'es-gd-se',
    title: 'Accidental Se & Passive Se',
    subtitle: 'Natural agreement with passive se, impersonal se & unintentional mishaps',
    level: 'B2',
    cheatSheet: {
      title: 'Mastering "Se" Constructions',
      points: [
        'Passive se: verb agrees in number with the noun ("Se alquila piso" vs. "Se alquilan pisos").',
        'Impersonal se: always 3rd-person singular for general "one/people" ("Aquí se trabaja bien").',
        'Accidental se: se + indirect object (me/te/le/nos/os/les) + verb agreeing with the thing ("Se me cayeron las llaves").'
      ]
    },
    questions: [
      { id: 'as1', prompt: 'Accidental se (plural object):', sentence: '¡Ups! Se me ___ (caer) los anteojos.', options: ['cayó', 'cayeron', 'caí', 'caen'], correctIndex: 1, explanation: 'Los anteojos (plural) is the subject → se me cayeron.' },
      { id: 'as2', prompt: 'Accidental se (singular object):', sentence: 'Se nos ___ (acabar) el café esta mañana.', options: ['acabó', 'acabaron', 'acabamos', 'acabe'], correctIndex: 0, explanation: 'El café (singular) → se nos acabó.' },
      { id: 'as3', prompt: 'Passive se agreement:', sentence: 'En este museo se ___ (exponer) obras del siglo XVII.', options: ['expone', 'exponen', 'exponemos', 'exponiendo'], correctIndex: 1, explanation: 'Plural subject (obras) requires plural verb: se exponen.' },
      { id: 'as4', prompt: 'Impersonal se:', sentence: 'En Oaxaca se ___ (comer) extraordinariamente bien.', options: ['come', 'comen', 'comemos', 'comieron'], correctIndex: 0, explanation: 'Impersonal se (no direct noun subject) is ALWAYS singular: se come.' },
      { id: 'as5', prompt: 'Accidental se:', sentence: 'Perdón, se me ___ (olvidar) llamarte ayer.', options: ['olvidó', 'olvidaron', 'olvidé', 'olvida'], correctIndex: 0, explanation: 'An infinitive subject ("llamarte") always takes singular: se me olvidó.' },
      { id: 'as6', prompt: 'Accidental se:', sentence: 'A Laura se le ___ (romper) dos copas al lavar.', options: ['rompió', 'rompieron', 'rompiste', 'rompe'], correctIndex: 1, explanation: 'Dos copas (plural) → se le rompieron.' },
      { id: 'as7', prompt: 'Clinical passive se:', sentence: 'No se ___ (observar) alteraciones en el parénquima pulmonar.', options: ['observa', 'observan', 'observó', 'observamos'], correctIndex: 1, explanation: 'Alteraciones (plural) → no se observan.' },
      { id: 'as8', prompt: 'Impersonal se with people (a):', sentence: 'Se ___ (buscar) a dos especialistas con experiencia.', options: ['busca', 'buscan', 'buscamos', 'buscaron'], correctIndex: 0, explanation: 'With personal "a" before people, Spanish uses singular impersonal se: se busca a dos especialistas.' },
      { id: 'as9', prompt: 'Accidental se:', sentence: '¿Se te ___ (quedar) las llaves dentro del coche?', options: ['quedó', 'quedaron', 'quedaste', 'quede'], correctIndex: 1, explanation: 'Las llaves (plural) → se te quedaron.' },
      { id: 'as10', prompt: 'Accidental se:', sentence: 'A ellos se les ___ (perder) el pasaporte en el aeropuerto.', options: ['perdió', 'perdieron', 'perdieron a', 'pierde'], correctIndex: 0, explanation: 'El pasaporte (singular) → se les perdió.' },
      { id: 'as11', prompt: 'Passive se:', sentence: 'Se ___ (necesitar) más tiempo para confirmar el resultado.', options: ['necesita', 'necesitan', 'necesitamos', 'necesite'], correctIndex: 0, explanation: 'Tiempo (singular) → se necesita.' },
      { id: 'as12', prompt: 'Accidental se:', sentence: 'Se me ___ (quemar) las tostadas por mirar el teléfono.', options: ['quemó', 'quemaron', 'quemé', 'quema'], correctIndex: 1, explanation: 'Las tostadas (plural) → se me quemaron.' }
    ]
  },
  {
    id: 'es-gd-periphrases',
    title: 'Verbal Periphrases & Subtle Aspect',
    subtitle: 'Gradual change, sudden onset, repetition & outcomes at C1',
    level: 'C1',
    cheatSheet: {
      title: 'High-Impact Verbal Periphrases',
      points: [
        'llevar + gerundio (duration up to now) · ir + gerundio (gradual progression) · seguir + gerundio (still doing).',
        'ponerse a (sudden start) · dejar de (stop/quit) · volver a (do again) · quedar en (agree to) · llegar a / acabar por (culminate in).'
      ]
    },
    questions: [
      { id: 'vp1', prompt: 'Gradual progression:', sentence: 'Poco a poco ___ entendiendo el verdadero alcance del proyecto.', options: ['fuimos', 'pusimos', 'dejamos', 'volvimos'], correctIndex: 0, explanation: 'Ir + gerundio (fuimos entendiendo) conveys gradual, step-by-step progress.' },
      { id: 'vp2', prompt: 'Agree on a plan:', sentence: '___ en revisar el borrador antes del lunes.', options: ['Quedamos', 'Pusimos', 'Llevamos', 'Dejamos'], correctIndex: 0, explanation: 'Quedar en + infinitive = to agree to do something.' },
      { id: 'vp3', prompt: 'Do again naturally:', sentence: 'No ___ a cometer el mismo error.', options: ['volvió', 'dejó', 'llevó', 'quedó'], correctIndex: 0, explanation: 'Volver a + infinitive = to do again.' },
      { id: 'vp4', prompt: 'Stop / quit a habit:', sentence: 'Hace tres años ___ de tomar refrescos.', options: ['dejó', 'llegó', 'quedó', 'siguió'], correctIndex: 0, explanation: 'Dejar de + infinitive = to stop/quit.' },
      { id: 'vp5', prompt: 'Sudden onset:', sentence: 'Al escuchar la canción, se ___ a llorar de alegría.', options: ['puso', 'quedó', 'llevó', 'acabó'], correctIndex: 0, explanation: 'Ponerse a + infinitive = to burst into / start doing suddenly.' },
      { id: 'vp6', prompt: 'Culminating outcome:', sentence: 'Tras una larga negociación, ___ por aceptar nuestras condiciones.', options: ['acabaron', 'dejaron', 'volvieron', 'llevaron'], correctIndex: 0, explanation: 'Acabar por + infinitive = to wind up / end up doing.' },
      { id: 'vp7', prompt: 'Ongoing duration:', sentence: '___ seis meses preparándome para el examen DELE C1.', options: ['Llevo', 'Quedo', 'Vuelvo', 'Pongo'], correctIndex: 0, explanation: 'Llevar + time + gerund = have been doing for [time].' },
      { id: 'vp8', prompt: 'Reach a milestone:', sentence: 'Con disciplina, ___ a publicar en las mejores revistas.', options: ['llegó', 'dejó', 'quedó', 'puso'], correctIndex: 0, explanation: 'Llegar a + infinitive = to manage to / eventually reach.' },
      { id: 'vp9', prompt: 'Still ongoing:', sentence: 'Aunque cambió de ciudad, ___ colaborando con el mismo hospital.', options: ['sigue', 'deja', 'vuelve', 'queda'], correctIndex: 0, explanation: 'Seguir + gerundio = to keep on / still be doing.' },
      { id: 'vp10', prompt: 'Accumulated result:', sentence: 'Ya ___ leídos cuatro capítulos esta semana.', options: ['llevo', 'voy', 'pongo', 'quedo'], correctIndex: 0, explanation: 'Llevar + past participle (agreeing with noun: leídos) tracks progress done so far!' },
      { id: 'vp11', prompt: 'Probability / approximation:', sentence: '___ de ser las once cuando aterrizó el avión.', options: ['Debían', 'Quedaban', 'Dejaban', 'Volvían'], correctIndex: 0, explanation: 'Deber de + infinitive expresses supposition/probability ("must have been").' },
      { id: 'vp12', prompt: 'About to happen:', sentence: 'Estábamos ___ salir cuando empezó el aguacero.', options: ['a punto de', 'a raíz de', 'en vías de', 'al tanto de'], correctIndex: 0, explanation: 'Estar a punto de + infinitive = to be just about to.' }
    ]
  },
  {
    id: 'es-gd-c2',
    title: 'C2 Subjunctive, Discourse & Calque Avoidance',
    subtitle: 'Reduplicative subjunctive, formal markers & eliminating English calques',
    level: 'C2',
    cheatSheet: {
      title: 'C2 Precision Checklist',
      points: [
        'Reduplicative subjunctive: diga lo que diga, cueste lo que cueste, vaya adonde vaya, por muy difícil que sea.',
        'Discourse markers: ahora bien (that said), no obstante (nevertheless), es más (what is more), dado que (given that), si bien es cierto que (while true).',
        'Kill English calques: tener sentido (NOT hacer sentido), respaldar (NOT soportar), darse cuenta (NOT realizar), postularse (NOT aplicar).'
      ]
    },
    questions: [
      { id: 'c2q1', prompt: 'Reduplicative subjunctive:', sentence: '___ lo que ___, mantendremos la calma.', options: ['Pasa / pasa', 'Pase / pase', 'Pasará / pasará', 'Pasó / pasó'], correctIndex: 1, explanation: '"Pase lo que pase" (come what may) uses identical subjunctive verbs.' },
      { id: 'c2q2', prompt: 'Avoid the English calque:', sentence: 'Tu explicación ___ mucho sentido.', options: ['hace', 'tiene', 'da', 'pone'], correctIndex: 1, explanation: 'Always "tener sentido" — never "hacer sentido".' },
      { id: 'c2q3', prompt: 'Avoid the false friend:', sentence: 'Los datos ___ firmemente nuestra conclusión.', options: ['soportan', 'respaldan', 'asisten', 'realizan'], correctIndex: 1, explanation: 'Respaldar = support; soportar = endure/tolerate.' },
      { id: 'c2q4', prompt: 'Pick the escalating discourse marker ("what is more"):', sentence: 'El informe es claro; ___, propone soluciones inmediatas.', options: ['es más', 'por lo demás', 'a decir verdad', 'no obstante'], correctIndex: 0, explanation: '"Es más" amplifies the previous statement.' },
      { id: 'c2q5', prompt: 'Pick the balanced caveat ("that said"):', sentence: 'La idea promete; ___, requerirá más pruebas.', options: ['ahora bien', 'es más', 'dado que', 'por añadidura'], correctIndex: 0, explanation: '"Ahora bien" introduces a poised, analytical caveat.' },
      { id: 'c2q6', prompt: 'Indefinite relative + subjunctive:', sentence: 'Quienquiera que ___ escrito esto conoce bien el tema.', options: ['ha', 'haya', 'había', 'habrá'], correctIndex: 1, explanation: 'Quienquiera que triggers the subjunctive (haya escrito).' },
      { id: 'c2q7', prompt: 'Concessive degree:', sentence: 'Por muy sencillo que ___ el procedimiento, exige concentración.', options: ['es', 'parezca', 'parece', 'será'], correctIndex: 1, explanation: '"Por (muy) + adjective + que" triggers subjunctive (parezca).' },
      { id: 'c2q8', prompt: 'Topicalized direct object:', sentence: 'Esas radiografías, ya ___ revisó el jefe de servicio.', options: ['las', 'les', 'los', 'se'], correctIndex: 0, explanation: 'A fronted direct object requires a matching resumptive pronoun (las).' },
      { id: 'c2q9', prompt: 'Avoid the English calque for "apply for a position":', sentence: 'Decidió ___ a la plaza de radiólogo titular.', options: ['aplicar', 'postularse', 'realizarse', 'soportarse'], correctIndex: 1, explanation: 'Use postularse / presentar su candidatura / solicitar.' },
      { id: 'c2q10', prompt: 'Meaning of the idiom "no tener pelos en la lengua":', sentence: 'Mi colega no tiene pelos en la lengua.', options: ['Speaks bluntly without mincing words', 'Is shy in public', 'Forgets names easily', 'Exaggerates stories'], correctIndex: 0, explanation: 'Means to speak candidly and directly.' },
      { id: 'c2q11', prompt: 'Literary negation ("none whatsoever"):', sentence: 'No mostró duda ___ ante la junta médica.', options: ['alguna', 'ninguna', 'alguno', 'cualquier'], correctIndex: 0, explanation: 'Post-posed "alguno/alguna" after a noun in a negative sentence means "none whatsoever".' },
      { id: 'c2q12', prompt: 'Precision verb ("to underlie"):', sentence: '___ a este debate una cuestión ética profunda.', options: ['Subyace', 'Suscita', 'Matiza', 'Descarta'], correctIndex: 0, explanation: 'Subyacer a = to underlie.' }
    ]
  },
  {
    id: 'es-gd-imperatives',
    title: 'Imperatives (Commands — tú / usted / vosotros)',
    subtitle: 'Give clear directions, friendly advice, and polite instructions',
    level: 'B1',
    cheatSheet: {
      title: 'Spanish Command Forms at a Glance',
      points: [
        'Affirmative tú: usually the 3rd-person singular present (habla, come, vive). 8 irregulars: ven, di, sal, haz, ten, ve, pon, sé.',
        'Negative tú: no + present subjunctive tú (no hables, no comas, no vayas).',
        'Usted / Ustedes (formal & LatAm plural): present subjunctive (hable / hablen, coma / coman).',
        'Affirmative vosotros (Spain): replace final -r of infinitive with -d (hablad, comed, vivid); negative vosotros uses subjunctive (no habléis).',
        'Pronouns attach to affirmative commands (dime, siéntate) and precede negative commands (no me digas, no te sientes).'
      ]
    },
    questions: [
      { id: 'imp1', prompt: 'Affirmative tú command of hablar ("Speak slowly!"):', sentence: '___ más despacio, por favor.', options: ['Hables', 'Habla', 'Hable', 'Hablad'], correctIndex: 1, explanation: 'Regular affirmative tú commands match the él/ella present form: habla.' },
      { id: 'imp2', prompt: 'Irregular affirmative tú command of hacer ("Do your homework!"):', sentence: '___ la tarea antes de cenar.', options: ['Hace', 'Hagas', 'Haz', 'Haga'], correctIndex: 2, explanation: 'Hacer has the short irregular tú command: haz (remember: ven, di, sal, haz, ten, ve, pon, sé).' },
      { id: 'imp3', prompt: 'Negative tú command ("Don’t forget the keys!"):', sentence: 'No ___ las llaves en casa.', options: ['olvida', 'olvides', 'olvidas', 'olvidar'], correctIndex: 1, explanation: 'All negative commands use the present subjunctive: no olvides.' },
      { id: 'imp4', prompt: 'Irregular affirmative tú command of poner ("Put the plate on the table!"):', sentence: '___ el plato sobre la mesa.', options: ['Pone', 'Ponga', 'Pon', 'Pongas'], correctIndex: 2, explanation: 'Poner has the irregular affirmative tú command: pon.' },
      { id: 'imp5', prompt: 'Formal usted command ("Wait here a moment, please"):', sentence: '___ aquí un momento, por favor.', options: ['Espera', 'Espere', 'Esperas', 'Esperad'], correctIndex: 1, explanation: 'Formal usted commands always use the present subjunctive: espere.' },
      { id: 'imp6', prompt: 'Pronoun placement with an affirmative tú command ("Tell me the truth"):', sentence: '___ la verdad ahora mismo.', options: ['Me di', 'Dime', 'Dígame', 'No dime'], correctIndex: 1, explanation: 'Object pronouns attach directly to the end of affirmative commands: di + me → dime.' },
      { id: 'imp7', prompt: 'Pronoun placement with a negative tú command ("Don’t tell me that!"):', sentence: '¡No ___ eso!', options: ['dime', 'me di', 'me digas', 'digasme'], correctIndex: 2, explanation: 'In negative commands, pronouns go before the subjunctive verb: no me digas.' },
      { id: 'imp8', prompt: { 'es-419': 'Plural command to friends in Latin America ("Come in and sit down!"):', 'es-ES': 'Plural command to friends in Spain ("Come in and sit down!"):' }, sentence: { 'es-419': '___ y siéntense, por favor.', 'es-ES': '___ y sentaos, por favor.' }, options: ['Entren / Entrad', 'Entra / Entras', 'Entró / Entraste', 'Entrando / Entrados'], correctIndex: 0, explanation: { 'es-419': 'Latin America uses ustedes (entren, siéntense) for all plural commands.', 'es-ES': 'Spain uses vosotros (entrad, sentaos) for informal plural commands.' } },
      { id: 'imp9', prompt: 'Irregular affirmative tú command of venir ("Come here!"):', sentence: '___ acá un segundo.', options: ['Viene', 'Venga', 'Ven', 'Vengas'], correctIndex: 2, explanation: 'Venir has the short irregular affirmative tú command: ven.' },
      { id: 'imp10', prompt: 'Negative tú command of ir ("Don’t go yet!"):', sentence: 'No te ___ todavía.', options: ['ve', 'vas', 'vayas', 'vaya'], correctIndex: 2, explanation: 'Negative tú of irse uses the subjunctive: no te vayas.' },
      { id: 'imp11', prompt: 'Formal usted command of tener ("Be careful with the step!"):', sentence: '___ cuidado con el escalón.', options: ['Ten', 'Tiene', 'Tenga', 'Tengas'], correctIndex: 2, explanation: 'Formal usted command of tener is tenga (present subjunctive).' },
      { id: 'imp12', prompt: 'Nosotros command ("Let’s go to the beach!"):', sentence: '¡___ a la playa este sábado!', options: ['Vamos', 'Vayamos', 'Id', 'Ve'], correctIndex: 0, explanation: 'For ir, affirmative "let’s go" uses ¡Vamos! (while negative is ¡No vayamos!).' }
    ]
  }
];

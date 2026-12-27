import { ConjugationConfig, ConjugationForms, GrammarDrillModule, VerbEntry } from '../../types';

const f = (a: string, b: string, c: string, d: string, e: string, g: string): ConjugationForms => ({
  forms: [a, b, c, d, e, g]
});

const compound = (aux: [string, string, string, string, string, string], pp: string, etre = false): ConjugationForms => ({
  forms: etre
    ? [
        `${aux[0]} ${pp}`,
        `${aux[1]} ${pp}`,
        `${aux[2]} ${pp}`,
        `${aux[3]} ${pp}s`,
        `${aux[4]} ${pp}s`,
        `${aux[5]} ${pp}s`
      ]
    : [
        `${aux[0]} ${pp}`,
        `${aux[1]} ${pp}`,
        `${aux[2]} ${pp}`,
        `${aux[3]} ${pp}`,
        `${aux[4]} ${pp}`,
        `${aux[5]} ${pp}`
      ]
});

const AVOIR_PRES: [string, string, string, string, string, string] = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
const AVOIR_IMP: [string, string, string, string, string, string] = ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'];
const ETRE_PRES: [string, string, string, string, string, string] = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
const ETRE_IMP: [string, string, string, string, string, string] = ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'];

function makeVerb(
  id: string,
  infinitive: string,
  english: string,
  regular: boolean,
  group: string,
  pp: string,
  etre: boolean,
  t: {
    present: [string, string, string, string, string, string];
    imparfait: [string, string, string, string, string, string];
    futur: [string, string, string, string, string, string];
    conditionnel: [string, string, string, string, string, string];
    subjonctif: [string, string, string, string, string, string];
  }
): VerbEntry {
  return {
    id,
    infinitive,
    english,
    regular,
    group,
    tenses: {
      present: f(...t.present),
      presentPerfect: compound(etre ? ETRE_PRES : AVOIR_PRES, pp, etre),
      imperfect: f(...t.imparfait),
      pluperfect: compound(etre ? ETRE_IMP : AVOIR_IMP, pp, etre),
      future: f(...t.futur),
      conditional: f(...t.conditionnel),
      subjunctive: f(...t.subjonctif)
    }
  };
}

export const frenchConjugation: ConjugationConfig = {
  supported: true,
  tenseLabels: {
    present: 'Présent',
    presentPerfect: 'Passé composé',
    imperfect: 'Imparfait',
    future: 'Futur simple',
    conditional: 'Conditionnel',
    pluperfect: 'Plus-que-parfait',
    subjunctive: 'Subjonctif présent'
  },
  pronounsByDialect: {
    'fr-FR': ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'],
    'fr-CA': ['je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles']
  },
  verbs: [
    makeVerb('parler', 'parler', 'to speak', true, '-er', 'parlé', false, {
      present: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'],
      imparfait: ['parlais', 'parlais', 'parlait', 'parlions', 'parliez', 'parlaient'],
      futur: ['parlerai', 'parleras', 'parlera', 'parlerons', 'parlerez', 'parleront'],
      conditionnel: ['parlerais', 'parlerais', 'parlerait', 'parlerions', 'parleriez', 'parleraient'],
      subjonctif: ['parle', 'parles', 'parle', 'parlions', 'parliez', 'parlent']
    }),
    makeVerb('manger', 'manger', 'to eat', true, '-er (-ger)', 'mangé', false, {
      present: ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'],
      imparfait: ['mangeais', 'mangeais', 'mangeait', 'mangions', 'mangiez', 'mangeaient'],
      futur: ['mangerai', 'mangeras', 'mangera', 'mangerons', 'mangerez', 'mangeront'],
      conditionnel: ['mangerais', 'mangerais', 'mangerait', 'mangerions', 'mangeriez', 'mangeraient'],
      subjonctif: ['mange', 'manges', 'mange', 'mangions', 'mangiez', 'mangent']
    }),
    makeVerb('finir', 'finir', 'to finish', true, '-ir', 'fini', false, {
      present: ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'],
      imparfait: ['finissais', 'finissais', 'finissait', 'finissions', 'finissiez', 'finissaient'],
      futur: ['finirai', 'finiras', 'finira', 'finirons', 'finirez', 'finiront'],
      conditionnel: ['finirais', 'finirais', 'finirait', 'finirions', 'finiriez', 'finiraient'],
      subjonctif: ['finisse', 'finisses', 'finisse', 'finissions', 'finissiez', 'finissent']
    }),
    makeVerb('choisir', 'choisir', 'to choose', true, '-ir', 'choisi', false, {
      present: ['choisis', 'choisis', 'choisit', 'choisissons', 'choisissez', 'choisissent'],
      imparfait: ['choisissais', 'choisissais', 'choisissait', 'choisissions', 'choisissiez', 'choisissaient'],
      futur: ['choisirai', 'choisiras', 'choisira', 'choisirons', 'choisirez', 'choisiront'],
      conditionnel: ['choisirais', 'choisirais', 'choisirait', 'choisirions', 'choisiriez', 'choisiraient'],
      subjonctif: ['choisisse', 'choisisses', 'choisisse', 'choisissions', 'choisissiez', 'choisissent']
    }),
    makeVerb('vendre', 'vendre', 'to sell', true, '-re', 'vendu', false, {
      present: ['vends', 'vends', 'vend', 'vendons', 'vendez', 'vendent'],
      imparfait: ['vendais', 'vendais', 'vendait', 'vendions', 'vendiez', 'vendaient'],
      futur: ['vendrai', 'vendras', 'vendra', 'vendrons', 'vendrez', 'vendront'],
      conditionnel: ['vendrais', 'vendrais', 'vendrait', 'vendrions', 'vendriez', 'vendraient'],
      subjonctif: ['vende', 'vendes', 'vende', 'vendions', 'vendiez', 'vendent']
    }),
    makeVerb('attendre', 'attendre', 'to wait', true, '-re', 'attendu', false, {
      present: ['attends', 'attends', 'attend', 'attendons', 'attendez', 'attendent'],
      imparfait: ['attendais', 'attendais', 'attendait', 'attendions', 'attendiez', 'attendaient'],
      futur: ['attendrai', 'attendras', 'attendra', 'attendrons', 'attendrez', 'attendront'],
      conditionnel: ['attendrais', 'attendrais', 'attendrait', 'attendrions', 'attendriez', 'attendraient'],
      subjonctif: ['attende', 'attendes', 'attende', 'attendions', 'attendiez', 'attendent']
    }),
    makeVerb('etre', 'être', 'to be', false, 'irregular', 'été', false, {
      present: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
      imparfait: ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'],
      futur: ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'],
      conditionnel: ['serais', 'serais', 'serait', 'serions', 'seriez', 'seraient'],
      subjonctif: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient']
    }),
    makeVerb('avoir', 'avoir', 'to have', false, 'irregular', 'eu', false, {
      present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
      imparfait: ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'],
      futur: ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'],
      conditionnel: ['aurais', 'aurais', 'aurait', 'aurions', 'auriez', 'auraient'],
      subjonctif: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient']
    }),
    makeVerb('aller', 'aller', 'to go', false, 'irregular (être)', 'allé', true, {
      present: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
      imparfait: ['allais', 'allais', 'allait', 'allions', 'alliez', 'allaient'],
      futur: ['irai', 'iras', 'ira', 'irons', 'irez', 'iront'],
      conditionnel: ['irais', 'irais', 'irait', 'irions', 'iriez', 'iraient'],
      subjonctif: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent']
    }),
    makeVerb('faire', 'faire', 'to do / make', false, 'irregular', 'fait', false, {
      present: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
      imparfait: ['faisais', 'faisais', 'faisait', 'faisions', 'faisiez', 'faisaient'],
      futur: ['ferai', 'feras', 'fera', 'ferons', 'ferez', 'feront'],
      conditionnel: ['ferais', 'ferais', 'ferait', 'ferions', 'feriez', 'feraient'],
      subjonctif: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent']
    }),
    makeVerb('pouvoir', 'pouvoir', 'to be able / can', false, 'irregular', 'pu', false, {
      present: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
      imparfait: ['pouvais', 'pouvais', 'pouvait', 'pouvions', 'pouviez', 'pouvaient'],
      futur: ['pourrai', 'pourras', 'pourra', 'pourrons', 'pourrez', 'pourront'],
      conditionnel: ['pourrais', 'pourrais', 'pourrait', 'pourrions', 'pourriez', 'pourraient'],
      subjonctif: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent']
    }),
    makeVerb('vouloir', 'vouloir', 'to want', false, 'irregular', 'voulu', false, {
      present: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'],
      imparfait: ['voulais', 'voulais', 'voulait', 'voulions', 'vouliez', 'voulaient'],
      futur: ['voudrai', 'voudras', 'voudra', 'voudrons', 'voudrez', 'voudront'],
      conditionnel: ['voudrais', 'voudrais', 'voudrait', 'voudrions', 'voudriez', 'voudraient'],
      subjonctif: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent']
    }),
    makeVerb('devoir', 'devoir', 'must / to owe', false, 'irregular', 'dû', false, {
      present: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'],
      imparfait: ['devais', 'devais', 'devait', 'devions', 'deviez', 'devaient'],
      futur: ['devrai', 'devras', 'devra', 'devrons', 'devrez', 'devront'],
      conditionnel: ['devrais', 'devrais', 'devrait', 'devrions', 'devriez', 'devraient'],
      subjonctif: ['doive', 'doives', 'doive', 'devions', 'deviez', 'doivent']
    }),
    makeVerb('venir', 'venir', 'to come', false, 'irregular (être)', 'venu', true, {
      present: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
      imparfait: ['venais', 'venais', 'venait', 'venions', 'veniez', 'venaient'],
      futur: ['viendrai', 'viendras', 'viendra', 'viendrons', 'viendrez', 'viendront'],
      conditionnel: ['viendrais', 'viendrais', 'viendrait', 'viendrions', 'viendriez', 'viendraient'],
      subjonctif: ['vienne', 'viennes', 'vienne', 'venions', 'veniez', 'viennent']
    }),
    makeVerb('prendre', 'prendre', 'to take', false, 'irregular', 'pris', false, {
      present: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
      imparfait: ['prenais', 'prenais', 'prenait', 'prenions', 'preniez', 'prenaient'],
      futur: ['prendrai', 'prendras', 'prendra', 'prendrons', 'prendrez', 'prendront'],
      conditionnel: ['prendrais', 'prendrais', 'prendrait', 'prendrions', 'prendriez', 'prendraient'],
      subjonctif: ['prenne', 'prennes', 'prenne', 'prenions', 'preniez', 'prennent']
    }),
    makeVerb('savoir', 'savoir', 'to know (facts)', false, 'irregular', 'su', false, {
      present: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'],
      imparfait: ['savais', 'savais', 'savait', 'savions', 'saviez', 'savaient'],
      futur: ['saurai', 'sauras', 'saura', 'saurons', 'saurez', 'sauront'],
      conditionnel: ['saurais', 'saurais', 'saurait', 'saurions', 'sauriez', 'sauraient'],
      subjonctif: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent']
    }),
    makeVerb('connaitre', 'connaître', 'to know (people/places)', false, 'irregular', 'connu', false, {
      present: ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'],
      imparfait: ['connaissais', 'connaissais', 'connaissait', 'connaissions', 'connaissiez', 'connaissaient'],
      futur: ['connaîtrai', 'connaîtras', 'connaîtra', 'connaîtrons', 'connaîtrez', 'connaîtront'],
      conditionnel: ['connaîtrais', 'connaîtrais', 'connaîtrait', 'connaîtrions', 'connaîtriez', 'connaîtraient'],
      subjonctif: ['connaisse', 'connaisses', 'connaisse', 'connaissions', 'connaissiez', 'connaissent']
    }),
    makeVerb('dire', 'dire', 'to say / tell', false, 'irregular', 'dit', false, {
      present: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'],
      imparfait: ['disais', 'disais', 'disait', 'disions', 'disiez', 'disaient'],
      futur: ['dirai', 'diras', 'dira', 'dirons', 'direz', 'diront'],
      conditionnel: ['dirais', 'dirais', 'dirait', 'dirions', 'diriez', 'diraient'],
      subjonctif: ['dise', 'dises', 'dise', 'disions', 'disiez', 'disent']
    }),
    makeVerb('lire', 'lire', 'to read', false, 'irregular', 'lu', false, {
      present: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'],
      imparfait: ['lisais', 'lisais', 'lisait', 'lisions', 'lisiez', 'lisaient'],
      futur: ['lirai', 'liras', 'lira', 'lirons', 'lirez', 'liront'],
      conditionnel: ['lirais', 'lirais', 'lirait', 'lirions', 'liriez', 'liraient'],
      subjonctif: ['lise', 'lises', 'lise', 'lisions', 'lisiez', 'lisent']
    }),
    makeVerb('ecrire', 'écrire', 'to write', false, 'irregular', 'écrit', false, {
      present: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'],
      imparfait: ['écrivais', 'écrivais', 'écrivait', 'écrivions', 'écriviez', 'écrivaient'],
      futur: ['écrirai', 'écriras', 'écrira', 'écrirons', 'écrirez', 'écriront'],
      conditionnel: ['écrirais', 'écrirais', 'écrirait', 'écririons', 'écririez', 'écriraient'],
      subjonctif: ['écrive', 'écrives', 'écrive', 'écrivions', 'écriviez', 'écrivent']
    }),
    makeVerb('voir', 'voir', 'to see', false, 'irregular', 'vu', false, {
      present: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'],
      imparfait: ['voyais', 'voyais', 'voyait', 'voyions', 'voyiez', 'voyaient'],
      futur: ['verrai', 'verras', 'verra', 'verrons', 'verrez', 'verront'],
      conditionnel: ['verrais', 'verrais', 'verrait', 'verrions', 'verriez', 'verraient'],
      subjonctif: ['voie', 'voies', 'voie', 'voyions', 'voyiez', 'voient']
    }),
    makeVerb('partir', 'partir', 'to leave', false, 'irregular (être)', 'parti', true, {
      present: ['pars', 'pars', 'part', 'partons', 'partez', 'partent'],
      imparfait: ['partais', 'partais', 'partait', 'partions', 'partiez', 'partaient'],
      futur: ['partirai', 'partiras', 'partira', 'partirons', 'partirez', 'partiront'],
      conditionnel: ['partirais', 'partirais', 'partirait', 'partirions', 'partiriez', 'partiraient'],
      subjonctif: ['parte', 'partes', 'parte', 'partions', 'partiez', 'partent']
    })
  ]
};

interface SimpleDrill { id: string; title: string; level: GrammarDrillModule['level']; summary: string; questions: { prompt: string; options: string[]; correctIndex: number; explanation: string }[]; }
function mkDrill(d: SimpleDrill): GrammarDrillModule {
  return {
    id: d.id,
    title: d.title,
    subtitle: d.summary,
    level: d.level,
    cheatSheet: { title: d.title, points: [d.summary, ...d.questions.slice(0, 3).map((q) => q.explanation)] },
    questions: d.questions.map((q, i) => ({ id: `${d.id}-q${i + 1}`, ...q }))
  };
}
const RAW_FR_DRILLS: SimpleDrill[] = [
  // A1 (2)
  {
    id: 'fr-gd-articles',
    title: 'Articles, Gender & Contractions',
    level: 'A1',
    summary: 'Master le/la/l’/les, un/une/des, and contractions au/aux/du/des.',
    questions: [
      {
        prompt: 'Je vais ___ musée du Louvre cet après-midi.',
        options: ['à le', 'au', 'à la', 'aux'],
        correctIndex: 1,
        explanation: 'à + le always contracts to au (au musée).'
      },
      {
        prompt: 'Nous habitons près ___ gare centrale.',
        options: ['du', 'de la', 'de le', 'des'],
        correctIndex: 1,
        explanation: 'Gare is feminine: près de la gare.'
      },
      {
        prompt: '___ eau minérale est très fraîche.',
        options: ['Le', 'La', "L'", 'Des'],
        correctIndex: 2,
        explanation: "Before a vowel sound, la shortens to l': L'eau."
      },
      {
        prompt: 'Il revient ___ États-Unis demain matin.',
        options: ['du', 'de la', 'de les', 'des'],
        correctIndex: 3,
        explanation: 'de + les always contracts to des (des États-Unis).'
      },
      {
        prompt: 'Elle parle ___ enfants avec beaucoup de patience.',
        options: ['au', 'à les', 'aux', 'des'],
        correctIndex: 2,
        explanation: 'à + les contracts to aux (aux enfants).'
      },
      {
        prompt: 'Tu as ___ excellente idée !',
        options: ['un', 'une', 'des', 'le'],
        correctIndex: 1,
        explanation: 'Idée is feminine: une excellente idée.'
      },
      {
        prompt: 'Nous allons ___ cinéma ce soir.',
        options: ['au', 'à le', 'à la', 'aux'],
        correctIndex: 0,
        explanation: 'à + le contracts to au: aller au cinéma.'
      },
      {
        prompt: 'Le chat dort sur ___ canapé du salon.',
        options: ['le', 'la', 'les', 'un'],
        correctIndex: 0,
        explanation: 'Canapé is masculine: sur le canapé.'
      },
      {
        prompt: 'Elle vient ___ Canada pour ses études.',
        options: ['du', 'de la', 'de le', 'des'],
        correctIndex: 0,
        explanation: 'de + le contracts to du: venir du Canada.'
      },
      {
        prompt: 'J’ai acheté ___ pommes au marché.',
        options: ['des', 'du', 'de la', 'un'],
        correctIndex: 0,
        explanation: 'Plural indefinite article: des pommes.'
      },
    ]
  },
  {
    id: 'fr-gd-partitive',
    title: 'Partitive Articles (du, de la, de l’, de)',
    level: 'A1',
    summary: 'Express “some” for uncountable food, drinks, and abstract nouns — plus negation.',
    questions: [
      {
        prompt: 'Le matin, je bois ___ café et je mange ___ pain.',
        options: ['le / le', 'du / du', 'de / de', 'un / la'],
        correctIndex: 1,
        explanation: 'Uncountable masculine nouns take the partitive du (du café, du pain).'
      },
      {
        prompt: 'Elle prend ___ confiture sur sa tartine.',
        options: ['du', 'de la', "de l'", 'des'],
        correctIndex: 1,
        explanation: 'Confiture is feminine singular → de la confiture.'
      },
      {
        prompt: 'Non merci, je ne bois pas ___ vin ce soir.',
        options: ['du', 'de la', 'de', 'des'],
        correctIndex: 2,
        explanation: 'After ne ... pas, partitive articles du/de la/des reduce to simple de.'
      },
      {
        prompt: 'Il reste encore ___ eau dans la carafe.',
        options: ['du', 'de la', "de l'", 'de'],
        correctIndex: 2,
        explanation: "Before a vowel, use de l': de l'eau."
      },
      {
        prompt: 'Nous avons acheté beaucoup ___ fruits au marché.',
        options: ['des', 'du', 'de', 'les'],
        correctIndex: 2,
        explanation: 'Expressions of quantity (beaucoup, un peu, trop) take bare de.'
      },
      {
        prompt: 'Tu as ___ patience pour expliquer tout cela !',
        options: ['du', 'de la', 'de', 'à la'],
        correctIndex: 1,
        explanation: 'Abstract uncountable feminine nouns take de la (de la patience).'
      },
      {
        prompt: 'Au petit-déjeuner, elle boit ___ thé.',
        options: ['du', 'de la', 'de l\'', 'des'],
        correctIndex: 0,
        explanation: 'Thé is masculine: boire du thé.'
      },
      {
        prompt: 'Je voudrais ___ eau, s’il vous plaît.',
        options: ['du', 'de la', 'de l\'', 'des'],
        correctIndex: 2,
        explanation: 'Before a vowel sound, de l’ is used: de l’eau.'
      },
      {
        prompt: 'Il n’y a plus ___ lait dans le frigo.',
        options: ['du', 'de la', 'de', 'des'],
        correctIndex: 2,
        explanation: 'After a negation, the partitive becomes de: plus de lait.'
      },
      {
        prompt: 'Vous prenez ___ sucre dans votre café ?',
        options: ['du', 'de la', 'de', 'des'],
        correctIndex: 0,
        explanation: 'Sucre is masculine and uncountable here: du sucre.'
      },
    ]
  },
  // A2 (2)
  {
    id: 'fr-gd-pc',
    title: 'Passé Composé: Avoir vs. Être',
    level: 'A2',
    summary: 'Choose the right auxiliary and apply subject agreement with être verbs.',
    questions: [
      {
        prompt: 'Hier, nous ___ visité le vieux quartier de Lyon.',
        options: ['sommes', 'avons', 'étions', 'allons'],
        correctIndex: 1,
        explanation: 'Visiter is a transitive verb and takes avoir: nous avons visité.'
      },
      {
        prompt: 'Claire ___ partie à sept heures du matin.',
        options: ['a', 'est', 'était', 'va'],
        correctIndex: 1,
        explanation: 'Partir takes être and agrees with Claire (+e): elle est partie.'
      },
      {
        prompt: 'Ils se ___ rencontrés pendant un congrès à Montréal.',
        options: ['ont', 'sont', 'avaient', 'étaient'],
        correctIndex: 1,
        explanation: 'All reflexive/reciprocal verbs take être in compound tenses.'
      },
      {
        prompt: 'Mes parents ___ venus nous voir ce week-end.',
        options: ['ont', 'sont', 'avaient', 'vont'],
        correctIndex: 1,
        explanation: 'Venir is an être verb: mes parents sont venus.'
      },
      {
        prompt: 'J’___ pris le train de neuf heures pour Bordeaux.',
        options: ['suis', 'ai', 'avais', 'étais'],
        correctIndex: 1,
        explanation: 'Prendre takes avoir with irregular past participle pris: j’ai pris.'
      },
      {
        prompt: 'Elles sont ___ à l’hôtel vers minuit.',
        options: ['rentré', 'rentrés', 'rentrée', 'rentrées'],
        correctIndex: 3,
        explanation: 'Feminine plural subject elles + être → rentrées (+es).'
      },
      {
        prompt: 'Hier soir, elle ___ regardé un documentaire.',
        options: ['a', 'est', 'était', 'va'],
        correctIndex: 0,
        explanation: 'Regarder takes avoir: elle a regardé.'
      },
      {
        prompt: 'Nous ___ arrivés en retard à la réunion.',
        options: ['avons', 'sommes', 'étions', 'allons'],
        correctIndex: 1,
        explanation: 'Arriver takes être, and the participle agrees: nous sommes arrivés.'
      },
      {
        prompt: 'Tu ___ descendu les valises tout seul ?',
        options: ['as', 'es', 'étais', 'vas'],
        correctIndex: 0,
        explanation: 'Descendre with a direct object (les valises) takes avoir: tu as descendu.'
      },
      {
        prompt: 'Ils ___ restés à la maison toute la journée.',
        options: ['ont', 'sont', 'avaient', 'vont'],
        correctIndex: 1,
        explanation: 'Rester takes être: ils sont restés.'
      },
    ]
  },
  {
    id: 'fr-gd-reflexive',
    title: 'Reflexive Verbs & Daily Routines',
    level: 'A2',
    summary: 'Place me/te/se/nous/vous accurately in present, negative, and past sentences.',
    questions: [
      {
        prompt: 'En semaine, je ___ lève à six heures et demie.',
        options: ['me', 'se', 'le', 'moi'],
        correctIndex: 0,
        explanation: 'Je pairs with the reflexive pronoun me: je me lève.'
      },
      {
        prompt: 'Nous ___ promenons souvent le long du fleuve.',
        options: ['se', 'nous', 'vous', 'les'],
        correctIndex: 1,
        explanation: 'Nous takes nous: nous nous promenons.'
      },
      {
        prompt: 'Elle ne ___ pas souvenue de son mot de passe.',
        options: ['s’a', 's’est', 'se', 'l’est'],
        correctIndex: 1,
        explanation: 'Se souvenir takes être; ne goes before se, pas after the auxiliary: ne s’est pas souvenue.'
      },
      {
        prompt: 'Dépêche-___, le train part dans cinq minutes !',
        options: ['te', 'toi', 'se', 'vous'],
        correctIndex: 1,
        explanation: 'In affirmative tu imperatives, te becomes stressed toi after the hyphen.'
      },
      {
        prompt: 'Ne ___ inquiète pas, tout va bien se passer.',
        options: ['toi', 't’', 's’', 'vous'],
        correctIndex: 1,
        explanation: 'In negative imperatives, the pronoun stays before the verb: Ne t’inquiète pas.'
      },
      {
        prompt: 'Vous ___ êtes bien amusés à Québec ?',
        options: ['vous', 'se', 'nous', 'les'],
        correctIndex: 0,
        explanation: 'Vous pairs with vous: Vous vous êtes bien amusés ?'
      },
      {
        prompt: 'Vous ___ couchez tard le samedi soir ?',
        options: ['vous', 'se', 'nous', 'te'],
        correctIndex: 0,
        explanation: 'The reflexive pronoun for vous is vous: vous vous couchez.'
      },
      {
        prompt: 'Ils ___ sont levés très tôt ce matin.',
        options: ['se', 'leur', 'les', 'lui'],
        correctIndex: 0,
        explanation: 'Reflexive passé composé: ils se sont levés.'
      },
      {
        prompt: 'Tu ___ es trompé de rue, je crois.',
        options: ['t’', 'te', 's’', 'toi'],
        correctIndex: 0,
        explanation: 'Before a vowel, te becomes t’: tu t’es trompé.'
      },
      {
        prompt: 'Je ___ suis reposée après le voyage.',
        options: ['me', 'm’', 'se', 'moi'],
        correctIndex: 0,
        explanation: 'Suis begins with a consonant, so me stays me: je me suis reposée.'
      },
    ]
  },
  // B1 (3)
  {
    id: 'fr-gd-imp-pc',
    title: 'Imparfait vs. Passé Composé',
    level: 'B1',
    summary: 'Distinguish background scenes and habits from completed foreground events.',
    questions: [
      {
        prompt: 'Il ___ beau quand nous sommes sortis de la maison.',
        options: ['a fait', 'faisait', 'fait', 'fera'],
        correctIndex: 1,
        explanation: 'Weather as background description takes the imparfait (Il faisait beau).'
      },
      {
        prompt: 'Je lisais tranquillement quand le téléphone ___ .',
        options: ['sonnait', 'a sonné', 'sonne', 'avait sonné'],
        correctIndex: 1,
        explanation: 'A sudden interrupting event uses the passé composé (a sonné).'
      },
      {
        prompt: 'Autrefois, nous ___ tous les dimanches chez ma grand-mère.',
        options: ['avons déjeuné', 'déjeunions', 'déjeunons', 'déjeunerons'],
        correctIndex: 1,
        explanation: 'Autrefois + tous les dimanches signals a past habit → imparfait.'
      },
      {
        prompt: 'Soudain, la porte ___ et le directeur est entré.',
        options: ['s’ouvrait', 's’est ouverte', 's’ouvre', 's’était ouverte'],
        correctIndex: 1,
        explanation: 'Soudain marks a single completed action → passé composé.'
      },
      {
        prompt: 'Quand j’___ vingt ans, je voulais devenir architecte.',
        options: ['ai eu', 'avais', 'aurai', 'ai'],
        correctIndex: 1,
        explanation: 'Age and states of mind in the past take the imparfait (j’avais vingt ans).'
      },
      {
        prompt: 'L’année dernière, ils ___ en Suisse pour un mois.',
        options: ['partaient', 'sont partis', 'partent', 'étaient partis'],
        correctIndex: 1,
        explanation: 'A bounded, completed trip last year takes the passé composé.'
      },
      {
        prompt: 'Quand nous étions enfants, nous ___ souvent au parc.',
        options: ['allions', 'sommes allés', 'allons', 'irons'],
        correctIndex: 0,
        explanation: 'A repeated childhood habit takes the imparfait: nous allions.'
      },
      {
        prompt: 'Hier, pendant que je ___ , le facteur a sonné.',
        options: ['dormais', 'ai dormi', 'dors', 'dormirai'],
        correctIndex: 0,
        explanation: 'The ongoing background action takes the imparfait: je dormais.'
      },
      {
        prompt: 'Tout à coup, elle ___ et a quitté la pièce.',
        options: ['se levait', 's’est levée', 'se lève', 's’était levée'],
        correctIndex: 1,
        explanation: 'Tout à coup introduces a sudden completed event: passé composé.'
      },
      {
        prompt: 'En 2010, ils ___ à Paris pendant deux ans.',
        options: ['habitaient', 'ont habité', 'habitent', 'avaient habité'],
        correctIndex: 1,
        explanation: 'A finished period in the past (pendant deux ans) takes the passé composé.'
      },
    ]
  },
  {
    id: 'fr-gd-pronouns',
    title: 'Object Pronouns, Y & En',
    level: 'B1',
    summary: 'Replace nouns smoothly with le/la/les, lui/leur, y, and en.',
    questions: [
      {
        prompt: 'Tu vas souvent à Montréal ? — Oui, j’___ vais deux fois par an.',
        options: ['en', 'y', 'lui', 'la'],
        correctIndex: 1,
        explanation: 'y replaces à + place (à Montréal → y).'
      },
      {
        prompt: 'Tu as parlé à tes collègues ? — Oui, je ___ ai envoyé un message.',
        options: ['les', 'leur', 'lui', 'en'],
        correctIndex: 1,
        explanation: 'Envoyer quelque chose à quelqu’un (plural) → indirect object leur.'
      },
      {
        prompt: 'Avez-vous besoin de ce dossier ? — Oui, j’___ ai besoin tout de suite.',
        options: ['y', 'le', 'en', 'lui'],
        correctIndex: 2,
        explanation: 'Avoir besoin de + noun is replaced by en.'
      },
      {
        prompt: 'Tu penses encore à ce voyage ? — Bien sûr, j’___ pense souvent.',
        options: ['en', 'y', 'le', 'lui'],
        correctIndex: 1,
        explanation: 'Penser à + thing/idea is replaced by y.'
      },
      {
        prompt: 'Où sont mes lunettes ? — Je ___ ai posées sur la table.',
        options: ['leur', 'les', 'en', 'y'],
        correctIndex: 1,
        explanation: 'Direct object plural (mes lunettes) → les (with agreement: posées).'
      },
      {
        prompt: 'Il me prête sa voiture ? — Oui, il ___ la prête volontiers.',
        options: ['te', 'lui', 'en', 'y'],
        correctIndex: 0,
        explanation: 'me/te/nous/vous come before le/la/les: il te la prête.'
      },
      {
        prompt: 'Tu veux du fromage ? — Oui, j’___ veux un peu.',
        options: ['en', 'y', 'le', 'lui'],
        correctIndex: 0,
        explanation: 'En replaces du/de la/des + noun: j’en veux un peu.'
      },
      {
        prompt: 'Tu vas à la bibliothèque ? — Oui, j’___ vais maintenant.',
        options: ['y', 'en', 'la', 'lui'],
        correctIndex: 0,
        explanation: 'Y replaces à + place: j’y vais.'
      },
      {
        prompt: 'Tu connais Marie ? — Oui, je ___ connais depuis longtemps.',
        options: ['la', 'lui', 'leur', 'en'],
        correctIndex: 0,
        explanation: 'Marie is a direct object, feminine: je la connais.'
      },
      {
        prompt: 'Tu téléphones à ton frère ? — Oui, je ___ téléphone ce soir.',
        options: ['lui', 'le', 'la', 'les'],
        correctIndex: 0,
        explanation: 'Téléphoner à quelqu’un takes the indirect pronoun lui.'
      },
    ]
  },
  {
    id: 'fr-gd-relatives',
    title: 'Relative Pronouns (qui, que, dont, où)',
    level: 'B1',
    summary: 'Link clauses cleanly without repeating nouns.',
    questions: [
      {
        prompt: 'Le train ___ arrive sur la voie 4 vient de Marseille.',
        options: ['que', 'qui', 'dont', 'où'],
        correctIndex: 1,
        explanation: 'qui acts as the subject of the following verb (arrive).'
      },
      {
        prompt: 'C’est le film ___ nous avons vu hier soir.',
        options: ['qui', 'que', 'dont', 'où'],
        correctIndex: 1,
        explanation: 'que acts as the direct object (nous avons vu ce film).'
      },
      {
        prompt: 'Voici l’amie ___ je t’ai parlé.',
        options: ['qui', 'que', 'dont', 'où'],
        correctIndex: 2,
        explanation: 'parler de → dont.'
      },
      {
        prompt: 'Je me souviens très bien du jour ___ nous sommes arrivés.',
        options: ['que', 'qui', 'dont', 'où'],
        correctIndex: 3,
        explanation: 'où is used for both places and expressions of time (le jour où).'
      },
      {
        prompt: 'C’est un projet ___ je suis particulièrement fier.',
        options: ['que', 'qui', 'dont', 'où'],
        correctIndex: 2,
        explanation: 'être fier de → dont.'
      },
      {
        prompt: 'Dis-moi ce ___ te ferait plaisir.',
        options: ['que', 'qui', 'dont', 'où'],
        correctIndex: 1,
        explanation: 'ce qui = "what / that which" as the subject of ferait.'
      },
      {
        prompt: 'La femme ___ parle avec le directeur est notre professeure.',
        options: ['qui', 'que', 'dont', 'où'],
        correctIndex: 0,
        explanation: 'Qui is the subject of the relative clause: la femme qui parle.'
      },
      {
        prompt: 'Le livre ___ tu m’as prêté est passionnant.',
        options: ['que', 'qui', 'dont', 'où'],
        correctIndex: 0,
        explanation: 'Que is the direct object: le livre que tu m’as prêté.'
      },
      {
        prompt: 'C’est la ville ___ je suis né.',
        options: ['où', 'que', 'qui', 'dont'],
        correctIndex: 0,
        explanation: 'Où refers to a place: la ville où je suis né.'
      },
      {
        prompt: 'Voici le collègue ___ la fille étudie à Lyon.',
        options: ['dont', 'que', 'qui', 'où'],
        correctIndex: 0,
        explanation: 'Dont expresses possession (la fille de ce collègue).'
      },
    ]
  },
  // B2 (2)
  {
    id: 'fr-gd-subjunctive',
    title: 'Subjonctif Présent Triggers',
    level: 'B2',
    summary: 'Use the subjunctive naturally after necessity, emotion, doubt, and conjunctions.',
    questions: [
      {
        prompt: 'Il faut que tu ___ ton passeport avant le départ.',
        options: ['prends', 'prennes', 'prendras', 'as pris'],
        correctIndex: 1,
        explanation: 'Il faut que + subjonctif: que tu prennes.'
      },
      {
        prompt: 'Je suis ravi que vous ___ venir à notre dîner.',
        options: ['pouvez', 'pourrez', 'puissiez', 'pouviez'],
        correctIndex: 2,
        explanation: 'Expressions of emotion (ravi que) trigger the subjunctive: que vous puissiez.'
      },
      {
        prompt: 'Nous partirons tôt afin qu’il n’y ___ pas de bouchons.',
        options: ['a', 'ait', 'aura', 'avait'],
        correctIndex: 1,
        explanation: 'afin que always takes the subjunctive: qu’il n’y ait.'
      },
      {
        prompt: 'Je ne pense pas qu’elle ___ raison sur ce point.',
        options: ['a', 'ait', 'aura', 'avait'],
        correctIndex: 1,
        explanation: 'Negated penser que expresses doubt and takes the subjunctive (ait).'
      },
      {
        prompt: 'Bien que ce projet ___ ambitieux, il reste réalisable.',
        options: ['est', 'soit', 'sera', 'était'],
        correctIndex: 1,
        explanation: 'Bien que always requires the subjunctive: bien qu’il soit.'
      },
      {
        prompt: 'J’espère qu’il ___ beau demain pour la randonnée.',
        options: ['fasse', 'fera', 'fait', 'ferait'],
        correctIndex: 1,
        explanation: 'Watch out! Espérer que takes the indicative (futur: fera), not the subjunctive.'
      },
      {
        prompt: 'Il est important que nous ___ à l’heure.',
        options: ['sommes', 'soyons', 'serons', 'étions'],
        correctIndex: 1,
        explanation: 'Il est important que takes the subjunctive: que nous soyons.'
      },
      {
        prompt: 'Je veux que tu ___ la vérité.',
        options: ['dis', 'dises', 'diras', 'disais'],
        correctIndex: 1,
        explanation: 'Vouloir que takes the subjunctive: que tu dises.'
      },
      {
        prompt: 'Avant que vous ___ , vérifiez vos billets.',
        options: ['partez', 'partiez', 'partirez', 'êtes partis'],
        correctIndex: 1,
        explanation: 'Avant que always takes the subjunctive: avant que vous partiez.'
      },
      {
        prompt: 'Pourvu qu’il ___ beau ce week-end !',
        options: ['fait', 'fasse', 'fera', 'faisait'],
        correctIndex: 1,
        explanation: 'Pourvu que expresses a wish and takes the subjunctive: fasse.'
      },
    ]
  },
  {
    id: 'fr-gd-si',
    title: 'Si-Clauses & Hypotheticals',
    level: 'B2',
    summary: 'Build accurate 1st, 2nd, and 3rd conditional sentences in French.',
    questions: [
      {
        prompt: 'S’il pleut demain, nous ___ au musée.',
        options: ['irons', 'irions', 'allions', 'serions allés'],
        correctIndex: 0,
        explanation: 'Si + présent → futur simple (nous irons).'
      },
      {
        prompt: 'Si j’avais plus de vacances, je ___ au Québec cet hiver.',
        options: ['vais', 'irai', 'irais', 'serais allé'],
        correctIndex: 2,
        explanation: 'Si + imparfait → conditionnel présent (j’irais).'
      },
      {
        prompt: 'Si nous ___ partis plus tôt, nous aurions attrapé le train.',
        options: ['sommes', 'étions', 'serions', 'avons'],
        correctIndex: 1,
        explanation: 'Si + plus-que-parfait (étions partis) → conditionnel passé. Never put conditional right after si!'
      },
      {
        prompt: 'Si tu ___ cette méthode, tu progresserais vite.',
        options: ['essaies', 'essaieras', 'essayais', 'essaierais'],
        correctIndex: 2,
        explanation: 'Matched with conditionnel présent (progresserais), the si-clause takes the imparfait (essayais).'
      },
      {
        prompt: 'Si elle avait accepté le poste, elle ___ à Genève aujourd’hui.',
        options: ['vivrait', 'vivra', 'vit', 'a vécu'],
        correctIndex: 0,
        explanation: 'Mixed conditional: past condition (avait accepté) + present result (vivrait aujourd’hui).'
      },
      {
        prompt: 'Au cas où vous ___ besoin d’aide, appelez-moi.',
        options: ['avez', 'aurez', 'auriez', 'aviez'],
        correctIndex: 2,
        explanation: 'Au cas où takes the conditionnel: au cas où vous auriez.'
      },
      {
        prompt: 'Si tu viens demain, nous ___ ensemble.',
        options: ['déjeunerons', 'déjeunerions', 'déjeunions', 'aurions déjeuné'],
        correctIndex: 0,
        explanation: 'Si + present → future: nous déjeunerons.'
      },
      {
        prompt: 'Si j’étais toi, je ___ ce cours.',
        options: ['suis', 'suivrai', 'suivrais', 'aurais suivi'],
        correctIndex: 2,
        explanation: 'Si + imparfait → conditional: je suivrais.'
      },
      {
        prompt: 'Si elle ___ su la réponse, elle aurait répondu.',
        options: ['a', 'avait', 'aurait', 'est'],
        correctIndex: 1,
        explanation: 'Si + plus-que-parfait → past conditional: si elle avait su.'
      },
      {
        prompt: 'Si nous avions réservé plus tôt, nous ___ une meilleure place.',
        options: ['aurons', 'aurions eu', 'avions', 'avons eu'],
        correctIndex: 1,
        explanation: 'Past unreal condition: nous aurions eu.'
      },
    ]
  },
  // C1 (2)
  {
    id: 'fr-gd-discourse',
    title: 'C1 Connectors & Concession',
    level: 'C1',
    summary: 'Wield pourtant, néanmoins, quoique, malgré, and faute de with precision.',
    questions: [
      {
        prompt: '___ ses efforts considérables, la négociation a échoué.',
        options: ['Bien que', 'Malgré', 'Quoique', 'Pourtant'],
        correctIndex: 1,
        explanation: 'Malgré is followed directly by a noun phrase (Malgré ses efforts), never by que.'
      },
      {
        prompt: 'Le rapport est complet ; ___, deux chiffres méritent vérification.',
        options: ['malgré', 'néanmoins', 'faute de', 'afin de'],
        correctIndex: 1,
        explanation: 'Néanmoins ("nevertheless") smoothly introduces a nuanced counterpoint.'
      },
      {
        prompt: 'La réunion a été reportée ___ participants disponibles.',
        options: ['malgré', 'faute de', 'grâce à', 'en dépit de'],
        correctIndex: 1,
        explanation: 'Faute de means "for lack of" (faute de participants).'
      },
      {
        prompt: '___ il ait beaucoup voyagé, il préfère toujours sa région natale.',
        options: ['Quoiqu’', 'Malgré qu’', 'Pourtant', 'Tandis que'],
        correctIndex: 0,
        explanation: 'Quoique + subjunctive = "although"; avoid "malgré que" in formal French.'
      },
      {
        prompt: 'Il travaille sans relâche, ___ son associé prend des décisions hâtives.',
        options: ['tandis que', 'malgré', 'faute de', 'quitte à'],
        correctIndex: 0,
        explanation: 'Tandis que ("whereas") contrasts two simultaneous facts.'
      },
      {
        prompt: 'Nous devons réduire nos coûts, ___ repenser toute la logistique.',
        options: ['quitte à', 'faute de', 'en dépit de', 'à moins que'],
        correctIndex: 0,
        explanation: 'Quitte à + infinitive = "even if it means...".'
      },
      {
        prompt: '___ la pluie, le match a quand même eu lieu.',
        options: ['Malgré', 'Bien que', 'Pourtant', 'Afin que'],
        correctIndex: 0,
        explanation: 'Malgré + noun = despite: malgré la pluie.'
      },
      {
        prompt: 'Il a réussi, ___ il ait eu peu de temps.',
        options: ['bien qu’', 'malgré', 'pourtant', 'tandis que'],
        correctIndex: 0,
        explanation: 'Bien que + subjunctive = although: bien qu’il ait eu.'
      },
      {
        prompt: 'Nous partirons tôt ___ éviter les embouteillages.',
        options: ['afin d’', 'malgré', 'faute de', 'quoique'],
        correctIndex: 0,
        explanation: 'Afin de + infinitive expresses purpose.'
      },
      {
        prompt: 'Elle est fatiguée ; ___ , elle continue à travailler.',
        options: ['pourtant', 'malgré', 'afin de', 'faute de'],
        correctIndex: 0,
        explanation: 'Pourtant (however) links two contrasting clauses.'
      },
    ]
  },
  {
    id: 'fr-gd-participle',
    title: 'Past Participle Agreement & Gérondif',
    level: 'C1',
    summary: 'Master preceding direct objects, pronominal subtleties, and en + présent participle.',
    questions: [
      {
        prompt: 'Les lettres qu’il a ___ ce matin sont déjà parties.',
        options: ['écrit', 'écrits', 'écrite', 'écrites'],
        correctIndex: 3,
        explanation: 'Direct object que (= les lettres, fem. pl.) precedes avoir → écrites.'
      },
      {
        prompt: 'Elle s’est ___ les mains avant de cuisiner.',
        options: ['lavé', 'lavée', 'lavés', 'lavées'],
        correctIndex: 0,
        explanation: 'Les mains is the direct object AFTER the verb (se is indirect), so no agreement: s’est lavé.'
      },
      {
        prompt: 'C’est en ___ régulièrement que l’on acquiert une vraie aisance.',
        options: ['pratiquer', 'pratiqué', 'pratiquant', 'pratiquait'],
        correctIndex: 2,
        explanation: 'The gérondif is en + present participle (-ant): en pratiquant.'
      },
      {
        prompt: 'Les décisions que la direction a ___ ont surpris tout le monde.',
        options: ['pris', 'prise', 'prises', 'prendre'],
        correctIndex: 2,
        explanation: 'Preceding direct object que (= les décisions, fem. pl.) → prises.'
      },
      {
        prompt: 'Combien de kilomètres avez-vous ___ aujourd’hui ?',
        options: ['couru', 'courus', 'courue', 'courues'],
        correctIndex: 0,
        explanation: 'With courir/peser/coûter expressing measure (not a true direct object), the participle stays invariable: couru.'
      },
      {
        prompt: 'Ils se sont ___ pendant plus d’une heure sans rien résoudre.',
        options: ['parlé', 'parlés', 'parlée', 'parlées'],
        correctIndex: 0,
        explanation: 'On parle À quelqu’un (indirect object), so se is indirect and parlé stays invariable.'
      },
      {
        prompt: 'La chanson que nous avons ___ était magnifique.',
        options: ['entendu', 'entendus', 'entendue', 'entendues'],
        correctIndex: 2,
        explanation: 'The preceding direct object la chanson (feminine singular) triggers agreement: entendue.'
      },
      {
        prompt: 'Elles se sont ___ au téléphone hier soir.',
        options: ['parlé', 'parlées', 'parlée', 'parlés'],
        correctIndex: 0,
        explanation: 'Se parler: se is indirect, so the participle stays invariable.'
      },
      {
        prompt: 'En ___ la porte, il a vu ses amis.',
        options: ['ouvrir', 'ouvert', 'ouvrant', 'ouvrait'],
        correctIndex: 2,
        explanation: 'En + present participle (ouvrant) = while opening.'
      },
      {
        prompt: 'Les fleurs que j’ai ___ sentent très bon.',
        options: ['acheté', 'achetée', 'achetés', 'achetées'],
        correctIndex: 3,
        explanation: 'Les fleurs (feminine plural) precedes the verb: achetées.'
      },
    ]
  },
  // C2 (1)
  {
    id: 'fr-gd-c2-style',
    title: 'C2 Register, Inversion & Literary Precision',
    level: 'C2',
    summary: 'Command stylistic inversion, ne explétif, concordances, and high-register idioms.',
    questions: [
      {
        prompt: 'Peut-être ___ -t-il finalement renoncé à ce projet risqué.',
        options: ['a', 'est', 'eut', 'ait'],
        correctIndex: 0,
        explanation: 'Sentence-initial peut-être in formal French triggers subject-verb inversion: Peut-être a-t-il renoncé.'
      },
      {
        prompt: 'Agissons vite avant qu’il ne ___ trop tard.',
        options: ['est', 'soit', 'sera', 'fût'],
        correctIndex: 1,
        explanation: 'Avant que takes the subjunctive (soit) and often carries the formal ne explétif.'
      },
      {
        prompt: 'Encore ___ -il vérifier la fiabilité de ces sources.',
        options: ['faut', 'faudra', 'fallait', 'faille'],
        correctIndex: 0,
        explanation: 'Encore faut-il + infinitive ("Still, one must...") is a classic C2 argumentative turn.'
      },
      {
        prompt: 'Non seulement il maîtrise le dossier, mais ___ il anticipe chaque objection.',
        options: ['encore', 'malgré', 'pourtant', 'néanmoins'],
        correctIndex: 0,
        explanation: 'Non seulement ..., mais encore ... is the polished high-register correlative.'
      },
      {
        prompt: 'Aussi complexe ___ ce problème, une solution existe.',
        options: ['est', 'soit', 'sera', 'était'],
        correctIndex: 1,
        explanation: 'Aussi + adjective + subjunctive (Aussi complexe soit ce problème) means "However complex...".'
      },
      {
        prompt: 'Quoi qu’il en ___, l’accord entrera en vigueur lundi.',
        options: ['est', 'soit', 'sera', 'était'],
        correctIndex: 1,
        explanation: 'Quoi qu’il en soit ("Be that as it may") is a fixed C2 subjunctive idiom.'
      },
      {
        prompt: 'À peine ___-il ouvert la porte que le téléphone sonna.',
        options: ['eut', 'a', 'avait', 'ait'],
        correctIndex: 0,
        explanation: 'À peine + passé antérieur (eut ouvert) is the literary way to say “hardly had he…”.'
      },
      {
        prompt: 'Il est rare que l’on ___ une telle occasion deux fois.',
        options: ['a', 'ait', 'aura', 'avait'],
        correctIndex: 1,
        explanation: 'Il est rare que takes the subjunctive: que l’on ait.'
      },
      {
        prompt: 'Si tant est que l’on ___ lui faire confiance, il faudra des preuves.',
        options: ['peut', 'puisse', 'pourra', 'pouvait'],
        correctIndex: 1,
        explanation: 'Si tant est que (“if indeed”) takes the subjunctive: puisse.'
      },
      {
        prompt: 'Toujours est-___ que la décision a été prise.',
        options: ['il', 'elle', 'on', 'ce'],
        correctIndex: 0,
        explanation: 'Toujours est-il que (“the fact remains that”) is a fixed inverted expression.'
      },
    ]
  }
];

export const frenchGrammarDrills: GrammarDrillModule[] = RAW_FR_DRILLS.map(mkDrill);

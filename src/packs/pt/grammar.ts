import { ConjugationConfig, ConjugationForms, GrammarDrillModule, VerbEntry } from '../../types';

const f = (a: string, b: string, c: string, d: string, e: string, g: string): ConjugationForms => ({
  forms: [a, b, c, d, e, g]
});

const compound = (aux: [string, string, string, string, string, string], pp: string): ConjugationForms => ({
  forms: [
    `${aux[0]} ${pp}`,
    `${aux[1]} ${pp}`,
    `${aux[2]} ${pp}`,
    `${aux[3]} ${pp}`,
    `${aux[4]} ${pp}`,
    `${aux[5]} ${pp}`
  ]
});

const TER_PRES: [string, string, string, string, string, string] = ['tenho', 'tens', 'tem', 'temos', 'tendes', 'têm'];
const TER_IMP: [string, string, string, string, string, string] = ['tinha', 'tinhas', 'tinha', 'tínhamos', 'tínheis', 'tinham'];
const TER_IMPSUB: [string, string, string, string, string, string] = ['tivesse', 'tivesses', 'tivesse', 'tivéssemos', 'tivésseis', 'tivessem'];

function makeVerb(
  id: string,
  infinitive: string,
  english: string,
  regular: boolean,
  group: string,
  pp: string,
  t: {
    present: [string, string, string, string, string, string];
    preterite: [string, string, string, string, string, string];
    imperfect: [string, string, string, string, string, string];
    future: [string, string, string, string, string, string];
    conditional: [string, string, string, string, string, string];
    subjunctive: [string, string, string, string, string, string];
    imperfectSubjunctive: [string, string, string, string, string, string];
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
      preterite: f(...t.preterite),
      imperfect: f(...t.imperfect),
      presentPerfect: compound(TER_PRES, pp),
      pluperfect: compound(TER_IMP, pp),
      future: f(...t.future),
      conditional: f(...t.conditional),
      subjunctive: f(...t.subjunctive),
      imperfectSubjunctive: f(...t.imperfectSubjunctive),
      pluperfectSubjunctive: compound(TER_IMPSUB, pp)
    }
  };
}

export const portugueseConjugation: ConjugationConfig = {
  supported: true,
  tenseLabels: {
    present: 'Presente',
    preterite: 'Pretérito Perfeito',
    imperfect: 'Pretérito Imperfeito',
    presentPerfect: 'Pret. Perfeito Composto',
    pluperfect: 'Mais-que-perfeito',
    future: 'Futuro do Presente',
    conditional: 'Futuro do Pretérito',
    subjunctive: 'Presente do Subjuntivo',
    imperfectSubjunctive: 'Imperfeito do Subjuntivo',
    pluperfectSubjunctive: 'Mais-que-perf. Subjuntivo'
  },
  pronounsByDialect: {
    'pt-BR': ['eu', 'tu', 'você / ele / ela', 'nós', 'vós', 'vocês / eles / elas'],
    'pt-PT': ['eu', 'tu', 'você / ele / ela', 'nós', 'vós', 'vocês / eles / elas']
  },
  skipPersonIndicesByDialect: {
    'pt-BR': [1, 4],
    'pt-PT': [4]
  },
  verbs: [
    makeVerb('pt-ser', 'ser', 'to be (essence)', false, 'Irregular', 'sido', {
      present: ['sou', 'és', 'é', 'somos', 'sois', 'são'],
      preterite: ['fui', 'foste', 'foi', 'fomos', 'fostes', 'foram'],
      imperfect: ['era', 'eras', 'era', 'éramos', 'éreis', 'eram'],
      future: ['serei', 'serás', 'será', 'seremos', 'sereis', 'serão'],
      conditional: ['seria', 'serias', 'seria', 'seríamos', 'seríeis', 'seriam'],
      subjunctive: ['seja', 'sejas', 'seja', 'sejamos', 'sejais', 'sejam'],
      imperfectSubjunctive: ['fosse', 'fosses', 'fosse', 'fôssemos', 'fôsseis', 'fossem']
    }),
    makeVerb('pt-estar', 'estar', 'to be (state/location)', false, 'Irregular', 'estado', {
      present: ['estou', 'estás', 'está', 'estamos', 'estais', 'estão'],
      preterite: ['estive', 'estiveste', 'esteve', 'estivemos', 'estivestes', 'estiveram'],
      imperfect: ['estava', 'estavas', 'estava', 'estávamos', 'estáveis', 'estavam'],
      future: ['estarei', 'estarás', 'estará', 'estaremos', 'estareis', 'estarão'],
      conditional: ['estaria', 'estarias', 'estaria', 'estaríamos', 'estaríeis', 'estariam'],
      subjunctive: ['esteja', 'estejas', 'esteja', 'estejamos', 'estejais', 'estejam'],
      imperfectSubjunctive: ['estivesse', 'estivesses', 'estivesse', 'estivéssemos', 'estivésseis', 'estivessem']
    }),
    makeVerb('pt-ter', 'ter', 'to have', false, 'Irregular', 'tido', {
      present: ['tenho', 'tens', 'tem', 'temos', 'tendes', 'têm'],
      preterite: ['tive', 'tiveste', 'teve', 'tivemos', 'tivestes', 'tiveram'],
      imperfect: ['tinha', 'tinhas', 'tinha', 'tínhamos', 'tínheis', 'tinham'],
      future: ['terei', 'terás', 'terá', 'teremos', 'tereis', 'terão'],
      conditional: ['teria', 'terias', 'teria', 'teríamos', 'teríeis', 'teriam'],
      subjunctive: ['tenha', 'tenhas', 'tenha', 'tenhamos', 'tenhais', 'tenham'],
      imperfectSubjunctive: ['tivesse', 'tivesses', 'tivesse', 'tivéssemos', 'tivésseis', 'tivessem']
    }),
    makeVerb('pt-ir', 'ir', 'to go', false, 'Irregular', 'ido', {
      present: ['vou', 'vais', 'vai', 'vamos', 'ides', 'vão'],
      preterite: ['fui', 'foste', 'foi', 'fomos', 'fostes', 'foram'],
      imperfect: ['ia', 'ias', 'ia', 'íamos', 'íeis', 'iam'],
      future: ['irei', 'irás', 'irá', 'iremos', 'ireis', 'irão'],
      conditional: ['iria', 'irias', 'iria', 'iríamos', 'iríeis', 'iriam'],
      subjunctive: ['vá', 'vás', 'vá', 'vamos', 'vades', 'vão'],
      imperfectSubjunctive: ['fosse', 'fosses', 'fosse', 'fôssemos', 'fôsseis', 'fossem']
    }),
    makeVerb('pt-falar', 'falar', 'to speak', true, '-ar regular', 'falado', {
      present: ['falo', 'falas', 'fala', 'falamos', 'falais', 'falam'],
      preterite: ['falei', 'falaste', 'falou', 'falamos', 'falastes', 'falaram'],
      imperfect: ['falava', 'falavas', 'falava', 'falávamos', 'faláveis', 'falavam'],
      future: ['falarei', 'falarás', 'falará', 'falaremos', 'falareis', 'falarão'],
      conditional: ['falaria', 'falarias', 'falaria', 'falaríamos', 'falaríeis', 'falariam'],
      subjunctive: ['fale', 'fales', 'fale', 'falemos', 'faleis', 'falem'],
      imperfectSubjunctive: ['falasse', 'falasses', 'falasse', 'falássemos', 'falásseis', 'falassem']
    }),
    makeVerb('pt-fazer', 'fazer', 'to do / make', false, 'Irregular', 'feito', {
      present: ['faço', 'fazes', 'faz', 'fazemos', 'fazeis', 'fazem'],
      preterite: ['fiz', 'fizeste', 'fez', 'fizemos', 'fizestes', 'fizeram'],
      imperfect: ['fazia', 'fazias', 'fazia', 'fazíamos', 'fazíeis', 'faziam'],
      future: ['farei', 'farás', 'fará', 'faremos', 'fareis', 'farão'],
      conditional: ['faria', 'farias', 'faria', 'faríamos', 'faríeis', 'fariam'],
      subjunctive: ['faça', 'faças', 'faça', 'façamos', 'façais', 'façam'],
      imperfectSubjunctive: ['fizesse', 'fizesses', 'fizesse', 'fizéssemos', 'fizésseis', 'fizessem']
    }),
    makeVerb('pt-dizer', 'dizer', 'to say / tell', false, 'Irregular', 'dito', {
      present: ['digo', 'dizes', 'diz', 'dizemos', 'dizeis', 'dizem'],
      preterite: ['disse', 'disseste', 'disse', 'dissemos', 'dissestes', 'disseram'],
      imperfect: ['dizia', 'dizias', 'dizia', 'dizíamos', 'dizíeis', 'diziam'],
      future: ['direi', 'dirás', 'dirá', 'diremos', 'direis', 'dirão'],
      conditional: ['diria', 'dirias', 'diria', 'diríamos', 'diríeis', 'diriam'],
      subjunctive: ['diga', 'digas', 'diga', 'digamos', 'digais', 'digam'],
      imperfectSubjunctive: ['dissesse', 'dissesses', 'dissesse', 'disséssemos', 'dissésseis', 'dissessem']
    }),
    makeVerb('pt-poder', 'poder', 'to be able / can', false, 'Irregular', 'podido', {
      present: ['posso', 'podes', 'pode', 'podemos', 'podeis', 'podem'],
      preterite: ['pude', 'pudeste', 'pôde', 'pudemos', 'pudestes', 'puderam'],
      imperfect: ['podia', 'podias', 'podia', 'podíamos', 'podíeis', 'podiam'],
      future: ['poderei', 'poderás', 'poderá', 'poderemos', 'podereis', 'poderão'],
      conditional: ['poderia', 'poderias', 'poderia', 'poderíamos', 'poderíeis', 'poderiam'],
      subjunctive: ['possa', 'possas', 'possa', 'possamos', 'possais', 'possam'],
      imperfectSubjunctive: ['pudesse', 'pudesses', 'pudesse', 'pudéssemos', 'pudésseis', 'pudessem']
    }),
    makeVerb('pt-querer', 'querer', 'to want', false, 'Irregular', 'querido', {
      present: ['quero', 'queres', 'quer', 'queremos', 'quereis', 'querem'],
      preterite: ['quis', 'quiseste', 'quis', 'quisemos', 'quisestes', 'quiseram'],
      imperfect: ['queria', 'querias', 'queria', 'queríamos', 'queríeis', 'queriam'],
      future: ['quererei', 'quererás', 'quererá', 'quereremos', 'querereis', 'quererão'],
      conditional: ['quereria', 'quererias', 'quereria', 'quereríamos', 'quereríeis', 'quereriam'],
      subjunctive: ['queira', 'queiras', 'queira', 'queiramos', 'queirais', 'queiram'],
      imperfectSubjunctive: ['quisesse', 'quisesses', 'quisesse', 'quiséssemos', 'quisésseis', 'quisessem']
    }),
    makeVerb('pt-saber', 'saber', 'to know (facts/how)', false, 'Irregular', 'sabido', {
      present: ['sei', 'sabes', 'sabe', 'sabemos', 'sabeis', 'sabem'],
      preterite: ['soube', 'soubeste', 'soube', 'soubemos', 'soubestes', 'souberam'],
      imperfect: ['sabia', 'sabias', 'sabia', 'sabíamos', 'sabíeis', 'sabiam'],
      future: ['saberei', 'saberás', 'saberá', 'saberemos', 'sabereis', 'saberão'],
      conditional: ['saberia', 'saberias', 'saberia', 'saberíamos', 'saberíeis', 'saberiam'],
      subjunctive: ['saiba', 'saibas', 'saiba', 'saibamos', 'saibais', 'saibam'],
      imperfectSubjunctive: ['soubesse', 'soubesses', 'soubesse', 'soubéssemos', 'soubésseis', 'soubessem']
    }),
    makeVerb('pt-vir', 'vir', 'to come', false, 'Irregular', 'vindo', {
      present: ['venho', 'vens', 'vem', 'vimos', 'vindes', 'vêm'],
      preterite: ['vim', 'vieste', 'veio', 'viemos', 'viestes', 'vieram'],
      imperfect: ['vinha', 'vinhas', 'vinha', 'vínhamos', 'vínheis', 'vinham'],
      future: ['virei', 'virás', 'virá', 'viremos', 'vireis', 'virão'],
      conditional: ['viria', 'virias', 'viria', 'viríamos', 'viríeis', 'viriam'],
      subjunctive: ['venha', 'venhas', 'venha', 'venhamos', 'venhais', 'venham'],
      imperfectSubjunctive: ['viesse', 'viesses', 'viesse', 'viéssemos', 'viésseis', 'viessem']
    }),
    makeVerb('pt-ver', 'ver', 'to see', false, 'Irregular', 'visto', {
      present: ['vejo', 'vês', 'vê', 'vemos', 'vedes', 'veem'],
      preterite: ['vi', 'viste', 'viu', 'vimos', 'vistes', 'viram'],
      imperfect: ['via', 'vias', 'via', 'víamos', 'víeis', 'viam'],
      future: ['verei', 'verás', 'verá', 'veremos', 'vereis', 'verão'],
      conditional: ['veria', 'verias', 'veria', 'veríamos', 'veríeis', 'veriam'],
      subjunctive: ['veja', 'vejas', 'veja', 'vejamos', 'vejais', 'vejam'],
      imperfectSubjunctive: ['visse', 'visses', 'visse', 'víssemos', 'vísseis', 'vissem']
    }),
    makeVerb('pt-dar', 'dar', 'to give', false, 'Irregular', 'dado', {
      present: ['dou', 'dás', 'dá', 'damos', 'dais', 'dão'],
      preterite: ['dei', 'deste', 'deu', 'demos', 'destes', 'deram'],
      imperfect: ['dava', 'davas', 'dava', 'dávamos', 'dáveis', 'davam'],
      future: ['darei', 'darás', 'dará', 'daremos', 'dareis', 'darão'],
      conditional: ['daria', 'darias', 'daria', 'daríamos', 'daríeis', 'dariam'],
      subjunctive: ['dê', 'dês', 'dê', 'demos', 'deis', 'deem'],
      imperfectSubjunctive: ['desse', 'desses', 'desse', 'déssemos', 'désseis', 'dessem']
    }),
    makeVerb('pt-por', 'pôr', 'to put / place', false, '-or irregular', 'posto', {
      present: ['ponho', 'pões', 'põe', 'pomos', 'pondes', 'põem'],
      preterite: ['pus', 'puseste', 'pôs', 'pusemos', 'pusestes', 'puseram'],
      imperfect: ['punha', 'punhas', 'punha', 'púnhamos', 'púnheis', 'punham'],
      future: ['porei', 'porás', 'porá', 'poremos', 'poreis', 'porão'],
      conditional: ['poria', 'porias', 'poria', 'poríamos', 'poríeis', 'poriam'],
      subjunctive: ['ponha', 'ponhas', 'ponha', 'ponhamos', 'ponhais', 'ponham'],
      imperfectSubjunctive: ['pusesse', 'pusesses', 'pusesse', 'puséssemos', 'pusésseis', 'pusessem']
    }),
    makeVerb('pt-ficar', 'ficar', 'to stay / become / be located', true, '-car spelling', 'ficado', {
      present: ['fico', 'ficas', 'fica', 'ficamos', 'ficais', 'ficam'],
      preterite: ['fiquei', 'ficaste', 'ficou', 'ficamos', 'ficastes', 'ficaram'],
      imperfect: ['ficava', 'ficavas', 'ficava', 'ficávamos', 'ficáveis', 'ficavam'],
      future: ['ficarei', 'ficarás', 'ficará', 'ficaremos', 'ficareis', 'ficarão'],
      conditional: ['ficaria', 'ficarias', 'ficaria', 'ficaríamos', 'ficaríeis', 'ficariam'],
      subjunctive: ['fique', 'fiques', 'fique', 'fiquemos', 'fiqueis', 'fiquem'],
      imperfectSubjunctive: ['ficasse', 'ficasses', 'ficasse', 'ficássemos', 'ficásseis', 'ficassem']
    }),
    makeVerb('pt-trazer', 'trazer', 'to bring', false, 'Irregular', 'trazido', {
      present: ['trago', 'trazes', 'traz', 'trazemos', 'trazeis', 'trazem'],
      preterite: ['trouxe', 'trouxeste', 'trouxe', 'trouxemos', 'trouxestes', 'trouxeram'],
      imperfect: ['trazia', 'trazias', 'trazia', 'trazíamos', 'trazíeis', 'traziam'],
      future: ['trarei', 'trarás', 'trará', 'traremos', 'trareis', 'trarão'],
      conditional: ['traria', 'trarias', 'traria', 'traríamos', 'traríeis', 'trariam'],
      subjunctive: ['traga', 'tragas', 'traga', 'tragamos', 'tragais', 'tragam'],
      imperfectSubjunctive: ['trouxesse', 'trouxesses', 'trouxesse', 'trouxéssemos', 'trouxésseis', 'trouxessem']
    }),
    makeVerb('pt-sair', 'sair', 'to leave / go out', false, '-air irregular', 'saído', {
      present: ['saio', 'sais', 'sai', 'saímos', 'saís', 'saem'],
      preterite: ['saí', 'saíste', 'saiu', 'saímos', 'saístes', 'saíram'],
      imperfect: ['saía', 'saías', 'saía', 'saíamos', 'saíeis', 'saíam'],
      future: ['sairei', 'sairás', 'sairá', 'sairemos', 'saireis', 'sairão'],
      conditional: ['sairia', 'sairias', 'sairia', 'sairíamos', 'sairíeis', 'sairiam'],
      subjunctive: ['saia', 'saias', 'saia', 'saiamos', 'saiais', 'saiam'],
      imperfectSubjunctive: ['saísse', 'saísses', 'saísse', 'saíssemos', 'saísseis', 'saíssem']
    }),
    makeVerb('pt-comer', 'comer', 'to eat', true, '-er regular', 'comido', {
      present: ['como', 'comes', 'come', 'comemos', 'comeis', 'comem'],
      preterite: ['comi', 'comeste', 'comeu', 'comemos', 'comestes', 'comeram'],
      imperfect: ['comia', 'comias', 'comia', 'comíamos', 'comíeis', 'comiam'],
      future: ['comerei', 'comerás', 'comerá', 'comeremos', 'comereis', 'comerão'],
      conditional: ['comeria', 'comerias', 'comeria', 'comeríamos', 'comeríeis', 'comeriam'],
      subjunctive: ['coma', 'comas', 'coma', 'comamos', 'comais', 'comam'],
      imperfectSubjunctive: ['comesse', 'comesses', 'comesse', 'comêssemos', 'comêsseis', 'comessem']
    }),
    makeVerb('pt-partir', 'partir', 'to depart / leave', true, '-ir regular', 'partido', {
      present: ['parto', 'partes', 'parte', 'partimos', 'partis', 'partem'],
      preterite: ['parti', 'partiste', 'partiu', 'partimos', 'partistes', 'partiram'],
      imperfect: ['partia', 'partias', 'partia', 'partíamos', 'partíeis', 'partiam'],
      future: ['partirei', 'partirás', 'partirá', 'partiremos', 'partireis', 'partirão'],
      conditional: ['partiria', 'partirias', 'partiria', 'partiríamos', 'partiríeis', 'partiriam'],
      subjunctive: ['parta', 'partas', 'parta', 'partamos', 'partais', 'partam'],
      imperfectSubjunctive: ['partisse', 'partisses', 'partisse', 'partíssemos', 'partísseis', 'partissem']
    }),
    makeVerb('pt-haver', 'haver', 'there to be / auxiliary', false, 'Irregular', 'havido', {
      present: ['hei', 'hás', 'há', 'havemos', 'haveis', 'hão'],
      preterite: ['houve', 'houveste', 'houve', 'houvemos', 'houvestes', 'houveram'],
      imperfect: ['havia', 'havias', 'havia', 'havíamos', 'havíeis', 'haviam'],
      future: ['haverei', 'haverás', 'haverá', 'haveremos', 'havereis', 'haverão'],
      conditional: ['haveria', 'haverias', 'haveria', 'haveríamos', 'haveríeis', 'haveriam'],
      subjunctive: ['haja', 'hajas', 'haja', 'hajamos', 'hajais', 'hajam'],
      imperfectSubjunctive: ['houvesse', 'houvesses', 'houvesse', 'houvéssemos', 'houvésseis', 'houvessem']
    }),
    makeVerb('pt-conseguir', 'conseguir', 'to manage / achieve', false, 'e→i stem', 'conseguido', {
      present: ['consigo', 'consegues', 'consegue', 'conseguimos', 'conseguis', 'conseguem'],
      preterite: ['consegui', 'conseguiste', 'conseguiu', 'conseguimos', 'conseguistes', 'conseguiram'],
      imperfect: ['conseguia', 'conseguias', 'conseguia', 'conseguíamos', 'conseguíeis', 'conseguiam'],
      future: ['conseguirei', 'conseguirás', 'conseguirá', 'conseguiremos', 'conseguireis', 'conseguirão'],
      conditional: ['conseguiria', 'conseguirias', 'conseguiria', 'conseguiríamos', 'conseguiríeis', 'conseguiriam'],
      subjunctive: ['consiga', 'consigas', 'consiga', 'consigamos', 'consigais', 'consigam'],
      imperfectSubjunctive: ['conseguisse', 'conseguisses', 'conseguisse', 'conseguíssemos', 'conseguísseis', 'conseguissem']
    }),
    makeVerb('pt-pedir', 'pedir', 'to ask for / order', false, 'Irregular 1sg', 'pedido', {
      present: ['peço', 'pedes', 'pede', 'pedimos', 'pedis', 'pedem'],
      preterite: ['pedi', 'pediste', 'pediu', 'pedimos', 'pedistes', 'pediram'],
      imperfect: ['pedia', 'pedias', 'pedia', 'pedíamos', 'pedíeis', 'pediam'],
      future: ['pedirei', 'pedirás', 'pedirá', 'pediremos', 'pedireis', 'pedirão'],
      conditional: ['pediria', 'pedirias', 'pediria', 'pediríamos', 'pediríeis', 'pediriam'],
      subjunctive: ['peça', 'peças', 'peça', 'peçamos', 'peçais', 'peçam'],
      imperfectSubjunctive: ['pedisse', 'pedisses', 'pedisse', 'pedíssemos', 'pedísseis', 'pedissem']
    }),
    makeVerb('pt-ouvir', 'ouvir', 'to hear / listen', false, 'Irregular 1sg', 'ouvido', {
      present: ['ouço', 'ouves', 'ouve', 'ouvimos', 'ouvis', 'ouvem'],
      preterite: ['ouvi', 'ouviste', 'ouviu', 'ouvimos', 'ouvistes', 'ouviram'],
      imperfect: ['ouvia', 'ouvias', 'ouvia', 'ouvíamos', 'ouvíeis', 'ouviam'],
      future: ['ouvirei', 'ouvirás', 'ouvirá', 'ouviremos', 'ouvireis', 'ouvirão'],
      conditional: ['ouviria', 'ouvirias', 'ouviria', 'ouviríamos', 'ouviríeis', 'ouviriam'],
      subjunctive: ['ouça', 'ouças', 'ouça', 'ouçamos', 'ouçais', 'ouçam'],
      imperfectSubjunctive: ['ouvisse', 'ouvisses', 'ouvisse', 'ouvíssemos', 'ouvísseis', 'ouvissem']
    }),
    makeVerb('pt-sentir', 'sentir', 'to feel', false, 'e→i stem', 'sentido', {
      present: ['sinto', 'sentes', 'sente', 'sentimos', 'sentis', 'sentem'],
      preterite: ['senti', 'sentiste', 'sentiu', 'sentimos', 'sentistes', 'sentiram'],
      imperfect: ['sentia', 'sentias', 'sentia', 'sentíamos', 'sentíeis', 'sentiam'],
      future: ['sentirei', 'sentirás', 'sentirá', 'sentiremos', 'sentireis', 'sentirão'],
      conditional: ['sentiria', 'sentirias', 'sentiria', 'sentiríamos', 'sentiríeis', 'sentiriam'],
      subjunctive: ['sinta', 'sintas', 'sinta', 'sintamos', 'sintais', 'sintam'],
      imperfectSubjunctive: ['sentisse', 'sentisses', 'sentisse', 'sentíssemos', 'sentísseis', 'sentissem']
    }),
    makeVerb('pt-escrever', 'escrever', 'to write', false, 'Irregular pp', 'escrito', {
      present: ['escrevo', 'escreves', 'escreve', 'escrevemos', 'escreveis', 'escrevem'],
      preterite: ['escrevi', 'escreveste', 'escreveu', 'escrevemos', 'escrevestes', 'escreveram'],
      imperfect: ['escrevia', 'escrevias', 'escrevia', 'escrevíamos', 'escrevíeis', 'escreviam'],
      future: ['escreverei', 'escreverás', 'escreverá', 'escreveremos', 'escrevereis', 'escreverão'],
      conditional: ['escreveria', 'escreverias', 'escreveria', 'escreveríamos', 'escreveríeis', 'escreveriam'],
      subjunctive: ['escreva', 'escrevas', 'escreva', 'escrevamos', 'escrevais', 'escrevam'],
      imperfectSubjunctive: ['escrevesse', 'escrevesses', 'escrevesse', 'escrevêssemos', 'escrevêsseis', 'escrevessem']
    })
  ]
};

export const portugueseGrammarDrills: GrammarDrillModule[] = [
  {
    id: 'pt-gd-contractions',
    title: 'Mandatory Contractions',
    subtitle: 'no, na, do, da, ao, à, pelo, pela',
    level: 'A1',
    cheatSheet: {
      title: 'Portuguese Contraction Grid',
      points: [
        'em + o/a/os/as → no, na, nos, nas',
        'de + o/a/os/as → do, da, dos, das',
        'a + o/a/os/as → ao, à, aos, às',
        'por + o/a/os/as → pelo, pela, pelos, pelas',
        'em + um/uma → num, numa; de + esse/aquele → desse, daquele'
      ]
    },
    questions: [
      { id: 'pc1', prompt: 'Combine em + a:', sentence: 'Eu moro ___ cidade de Lisboa.', options: ['na', 'no', 'da', 'em a'], correctIndex: 0, explanation: 'em + a = na.' },
      { id: 'pc2', prompt: 'Combine de + o:', sentence: 'O sabor ___ café é incrível.', options: ['no', 'do', 'da', 'ao'], correctIndex: 1, explanation: 'de + o = do.' },
      { id: 'pc3', prompt: 'Combine a + o:', sentence: 'Nós vamos ___ cinema hoje.', options: ['no', 'do', 'ao', 'pelo'], correctIndex: 2, explanation: 'a + o = ao.' },
      { id: 'pc4', prompt: 'Combine por + a:', sentence: 'Obrigado ___ ajuda!', options: ['pelo', 'pela', 'na', 'da'], correctIndex: 1, explanation: 'por + a = pela.' },
      { id: 'pc5', prompt: 'Combine em + o:', sentence: 'Ele trabalha ___ hospital.', options: ['no', 'na', 'do', 'ao'], correctIndex: 0, explanation: 'em + o = no.' },
      { id: 'pc6', prompt: 'Combine de + as:', sentence: 'Gosto muito ___ praias do Nordeste.', options: ['nas', 'das', 'às', 'pelas'], correctIndex: 1, explanation: 'de + as = das (gostar de + as praias).' },
      { id: 'pc7', prompt: 'Combine por + o:', sentence: 'Caminhamos ___ parque depois do almoço.', options: ['pelo', 'pela', 'no', 'ao'], correctIndex: 0, explanation: 'por + o = pelo (through/along the park).' },
      { id: 'pc8', prompt: 'Combine a + a:', sentence: 'Ela vai ___ biblioteca estudar.', options: ['a', 'à', 'na', 'da'], correctIndex: 1, explanation: 'a + a contracts with crase to à.' },
      { id: 'pc9', prompt: 'Combine em + este:', sentence: '___ bairro há ótimas padarias.', options: ['Em este', 'Neste', 'Deste', 'Nesse'], correctIndex: 1, explanation: 'em + este = neste.' },
      { id: 'pc10', prompt: 'Combine de + aquele:', sentence: 'Nunca me esqueço ___ verão em Salvador.', options: ['naquele', 'daquele', 'àquele', 'pelo'], correctIndex: 1, explanation: 'de + aquele = daquele.' },
      { id: 'pc11', prompt: 'Combine em + uma:', sentence: 'Ficamos hospedados ___ pousada charmosa.', options: ['numa', 'duma', 'na', 'pela'], correctIndex: 0, explanation: 'em + uma = numa.' },
      { id: 'pc12', prompt: 'Combine a + os:', sentence: 'Entreguei os bilhetes ___ passageiros.', options: ['nos', 'dos', 'aos', 'pelos'], correctIndex: 2, explanation: 'a + os = aos.' }
    ]
  },
  {
    id: 'pt-gd-ser-estar-ficar',
    title: 'Ser vs. Estar vs. Ficar',
    subtitle: 'Identity, state, permanent location & change',
    level: 'A1',
    cheatSheet: {
      title: 'The Portuguese Trio',
      points: [
        'SER: identity, origin, profession, time, permanent traits (Sou médico. São três horas.)',
        'ESTAR: temporary states, emotions, weather, current position of movable things (Estou cansado. Está chovendo.)',
        'FICAR: fixed geographic location (O museu fica no centro), staying (Vou ficar aqui), and becoming/feeling as a result (Fiquei feliz!).'
      ]
    },
    questions: [
      { id: 'psf1', prompt: 'Fixed location of a building:', sentence: 'Onde ___ a estação de metrô?', options: ['é', 'está', 'fica', 'tem'], correctIndex: 2, explanation: 'Use ficar (or ser) for fixed geographic locations; ficar is the everyday default.' },
      { id: 'psf2', prompt: 'Nationality & identity:', sentence: 'Minha irmã ___ engenheira e brasileira.', options: ['é', 'está', 'fica', 'vai'], correctIndex: 0, explanation: 'Profession and nationality always use ser.' },
      { id: 'psf3', prompt: 'Temporary physical state:', sentence: 'Hoje eu ___ um pouco cansado.', options: ['sou', 'estou', 'fico', 'tenho'], correctIndex: 1, explanation: 'Temporary fatigue uses estar.' },
      { id: 'psf4', prompt: 'Emotional reaction (became happy):', sentence: 'Quando soube da notícia, ___ muito feliz.', options: ['fui', 'estive', 'fiquei', 'era'], correctIndex: 2, explanation: 'Ficar expresses a change of emotional state ("became happy").' },
      { id: 'psf5', prompt: 'Weather right now:', sentence: '___ muito quente no Rio hoje.', options: ['É', 'Está', 'Fica', 'Há'], correctIndex: 1, explanation: 'Current weather conditions use estar.' },
      { id: 'psf6', prompt: 'Telling time:', sentence: 'Já ___ nove horas da manhã.', options: ['estão', 'ficam', 'são', 'têm'], correctIndex: 2, explanation: 'Telling time always uses ser (é uma hora / são nove horas).' },
      { id: 'psf7', prompt: 'Staying at a hotel:', sentence: 'Nós vamos ___ três noites em Florianópolis.', options: ['ser', 'estar', 'ficar', 'ter'], correctIndex: 2, explanation: 'Ficar means "to stay" in a place.' },
      { id: 'psf8', prompt: 'Taste of a specific dish right now:', sentence: 'Essa moqueca ___ deliciosa!', options: ['é', 'está', 'fica', 'tem'], correctIndex: 1, explanation: 'Use estar to praise how a specific dish tastes right now.' },
      { id: 'psf9', prompt: 'Where your keys are right now:', sentence: 'Minhas chaves ___ em cima da mesa.', options: ['são', 'estão', 'ficam', 'vão'], correctIndex: 1, explanation: 'Movable objects take estar for their current spot.' },
      { id: 'psf10', prompt: 'Permanent location of a city:', sentence: 'Ouro Preto ___ em Minas Gerais.', options: ['está', 'fica', 'tem', 'anda'], correctIndex: 1, explanation: 'Cities and landmarks take ficar for location.' },
      { id: 'psf11', prompt: 'Material something is made of:', sentence: 'Esta mesa ___ de madeira maciça.', options: ['é', 'está', 'fica', 'dá'], correctIndex: 0, explanation: 'Material and composition use ser + de.' },
      { id: 'psf12', prompt: 'How clothing looks on someone:', sentence: 'Esse casaco ___ ótimo em você!', options: ['é', 'está', 'fica', 'vai'], correctIndex: 2, explanation: 'Ficar bem/ótimo em alguém means "to look great on someone".' }
    ]
  },
  {
    id: 'pt-gd-por-para',
    title: 'Por vs. Para',
    subtitle: 'Route, cause & exchange vs. destination & deadline',
    level: 'A2',
    cheatSheet: {
      title: 'Choosing Por or Para',
      points: [
        'PARA: destination (vou para o Porto), recipient (é para você), deadline (para sexta-feira), purpose (para aprender), opinion (para mim).',
        'POR: route/through (pelo parque), cause/reason (obrigado por tudo), exchange/price (por vinte reais), duration (por duas horas), passive agent (escrito por Machado).'
      ]
    },
    questions: [
      { id: 'ppp1', prompt: 'Destination:', sentence: 'Amanhã eu viajo ___ Salvador.', options: ['por', 'para', 'pelo', 'em'], correctIndex: 1, explanation: 'Destination takes para.' },
      { id: 'ppp2', prompt: 'Gratitude / cause:', sentence: 'Muito obrigado ___ sua paciência!', options: ['para', 'pela', 'na', 'da'], correctIndex: 1, explanation: 'Cause/gratitude uses por (+ a = pela).' },
      { id: 'ppp3', prompt: 'Deadline:', sentence: 'Preciso entregar o relatório ___ segunda-feira.', options: ['por', 'para', 'pelo', 'com'], correctIndex: 1, explanation: 'Deadlines take para.' },
      { id: 'ppp4', prompt: 'Exchange / price:', sentence: 'Comprei este livro usado ___ quinze reais.', options: ['para', 'por', 'em', 'a'], correctIndex: 1, explanation: 'Price/exchange uses por.' },
      { id: 'ppp5', prompt: 'Purpose (+ infinitive):', sentence: 'Estudo todos os dias ___ falar fluentemente.', options: ['por', 'para', 'de', 'pelo'], correctIndex: 1, explanation: 'Purpose ("in order to") uses para + infinitive.' },
      { id: 'ppp6', prompt: 'Passive agent:', sentence: 'Dom Casmurro foi escrito ___ Machado de Assis.', options: ['para', 'por', 'de', 'com'], correctIndex: 1, explanation: 'The agent of a passive verb takes por.' },
      { id: 'ppp7', prompt: 'Movement through a space:', sentence: 'O ônibus passou ___ túnel novo.', options: ['para o', 'pelo', 'no', 'ao'], correctIndex: 1, explanation: 'Movement through uses por (+ o = pelo).' },
      { id: 'ppp8', prompt: 'Personal opinion:', sentence: '___ mim, a culinária mineira é a melhor do país.', options: ['Por', 'Para', 'De', 'Em'], correctIndex: 1, explanation: 'Personal perspective ("to me") uses para mim.' },
      { id: 'ppp9', prompt: 'Duration:', sentence: 'Morei em Coimbra ___ dois anos.', options: ['para', 'por', 'a', 'em'], correctIndex: 1, explanation: 'Duration uses por (or durante).' },
      { id: 'ppp10', prompt: 'Means of communication:', sentence: 'Mandei os documentos ___ e-mail.', options: ['para', 'por', 'no', 'ao'], correctIndex: 1, explanation: 'Means/channel uses por.' },
      { id: 'ppp11', prompt: 'Recipient:', sentence: 'Trouxe estes pastéis de nata ___ vocês.', options: ['por', 'para', 'pelos', 'aos'], correctIndex: 1, explanation: 'Recipient uses para.' },
      { id: 'ppp12', prompt: 'Fixed expression ("at least"):', sentence: '___ menos não choveu durante o passeio.', options: ['Para', 'Pelo', 'Ao', 'No'], correctIndex: 1, explanation: 'Pelo menos = at least.' }
    ]
  },
  {
    id: 'pt-gd-pret-imp',
    title: 'Perfeito vs. Imperfeito',
    subtitle: 'Completed events vs. ongoing background & habits',
    level: 'A2',
    cheatSheet: {
      title: 'Two Pillars of Past Narrative',
      points: [
        'PRETÉRITO PERFEITO: completed, bounded actions or sequence of events (Ontem fui ao cinema e encontrei a Ana).',
        'PRETÉRITO IMPERFEITO: past habits (Eu jogava futebol), background descriptions (Fazia sol), age/time in the past (Eram oito horas), interrupted actions (Eu lia quando o telefone tocou).'
      ]
    },
    questions: [
      { id: 'ppi1', prompt: 'Childhood habit:', sentence: 'Quando eu ___ criança, morava perto do mar.', options: ['fui', 'era', 'estive', 'sou'], correctIndex: 1, explanation: 'Ongoing childhood state uses imperfeito (era).' },
      { id: 'ppi2', prompt: 'Completed action yesterday:', sentence: 'Ontem nós ___ um jantar maravilhoso.', options: ['fazíamos', 'fizemos', 'fazemos', 'fazeríamos'], correctIndex: 1, explanation: 'Completed event yesterday uses pretérito perfeito (fizemos).' },
      { id: 'ppi3', prompt: 'Interrupted background action:', sentence: 'Eu ___ café quando o telefone tocou.', options: ['tomei', 'tomava', 'tomo', 'tomaria'], correctIndex: 1, explanation: 'Background action in progress uses imperfeito (tomava).' },
      { id: 'ppi4', prompt: 'Interrupting event:', sentence: 'Estava chovendo forte quando o trem ___.', options: ['chegava', 'chegou', 'chega', 'chegaria'], correctIndex: 1, explanation: 'The sudden interrupting action uses perfeito (chegou).' },
      { id: 'ppi5', prompt: 'Past time of day:', sentence: '___ sete horas quando saímos de casa.', options: ['Foram', 'Eram', 'Estiveram', 'São'], correctIndex: 1, explanation: 'Telling time in the past always uses imperfeito (eram).' },
      { id: 'ppi6', prompt: 'Repeated past routine:', sentence: 'Todos os domingos minha avó ___ pão caseiro.', options: ['fez', 'fazia', 'fará', 'faria'], correctIndex: 1, explanation: 'Repeated past routine uses imperfeito (fazia).' },
      { id: 'ppi7', prompt: 'First-time event:', sentence: 'No ano passado eu ___ Portugal pela primeira vez.', options: ['visitava', 'visitei', 'visito', 'visitaria'], correctIndex: 1, explanation: 'A single bounded trip uses perfeito (visitei).' },
      { id: 'ppi8', prompt: 'Past weather backdrop:', sentence: 'O céu ___ azul e não havia nenhuma nuvem.', options: ['esteve', 'estava', 'foi', 'ficou'], correctIndex: 1, explanation: 'Scene-setting description uses imperfeito (estava).' },
      { id: 'ppi9', prompt: 'Polite request using imperfeito:', sentence: 'Com licença, eu ___ uma água com gás, por favor.', options: ['quis', 'queria', 'quero muito', 'quererei'], correctIndex: 1, explanation: 'Queria (imperfeito) is the standard polite softening for "I would like".' },
      { id: 'ppi10', prompt: 'Sequence of completed steps:', sentence: 'Ele abriu a porta, olhou a rua e ___ correndo.', options: ['saía', 'saiu', 'sairia', 'sai'], correctIndex: 1, explanation: 'Sequential plot events use perfeito (saiu).' },
      { id: 'ppi11', prompt: 'Past age:', sentence: 'Minha mãe ___ vinte anos quando se formou.', options: ['teve', 'tinha', 'tem', 'teria'], correctIndex: 1, explanation: 'Past age always uses imperfeito (tinha).' },
      { id: 'ppi12', prompt: 'Realizing something suddenly (saber in perfeito):', sentence: 'Naquele instante eu ___ a verdade.', options: ['sabia', 'soube', 'sei', 'saber'], correctIndex: 1, explanation: 'Soube (perfeito of saber) means "found out / learned".' }
    ]
  },
  {
    id: 'pt-gd-subjunctive',
    title: 'Presente & Futuro do Subjuntivo',
    subtitle: 'Wishes, doubts & Portuguese future clauses (quando/se)',
    level: 'B1',
    cheatSheet: {
      title: 'Portuguese Subjunctive Essentials',
      points: [
        'PRESENTE DO SUBJUNTIVO: triggered by wishes (espero que), doubt (duvido que), emotion (fico feliz que), necessity (é preciso que), embora, caso, para que.',
        'FUTURO DO SUBJUNTIVO (unique strength of Portuguese!): triggered by quando, se, assim que, logo que, enquanto referring to the future. Built from 3pl perfeito minus -am (fizeram → fizer; foram → for; vieram → vier).'
      ]
    },
    questions: [
      { id: 'psub1', prompt: 'Wish (espero que):', sentence: 'Espero que você ___ uma ótima viagem!', options: ['tem', 'tenha', 'terá', 'teve'], correctIndex: 1, explanation: 'Espero que triggers presente do subjuntivo (tenha).' },
      { id: 'psub2', prompt: 'Future clause with quando:', sentence: 'Quando você ___ tempo, vamos tomar um café.', options: ['tem', 'tenha', 'tiver', 'teve'], correctIndex: 2, explanation: 'Quando + future event requires futuro do subjuntivo (tiver).' },
      { id: 'psub3', prompt: 'Future condition with se:', sentence: 'Se eles ___ cedo, ainda pegamos o primeiro barco.', options: ['chegam', 'cheguem', 'chegarem', 'chegavam'], correctIndex: 2, explanation: 'Se + future condition requires futuro do subjuntivo (chegarem).' },
      { id: 'psub4', prompt: 'Irregular future subjunctive of ir:', sentence: 'Quando nós ___ ao Porto, visitaremos as caves.', options: ['vamos', 'formos', 'fomos', 'iremos'], correctIndex: 1, explanation: 'Futuro do subjuntivo of ir/ser is for, fores, for, formos, forem.' },
      { id: 'psub5', prompt: 'Concessive embora:', sentence: 'Embora ___ chovendo, decidimos caminhar pela orla.', options: ['está', 'esteja', 'estará', 'estiver'], correctIndex: 1, explanation: 'Embora always takes presente (or imperfeito) do subjuntivo: esteja.' },
      { id: 'psub6', prompt: 'Irregular future subjunctive of fazer:', sentence: 'Assim que eu ___ a reserva, envio o comprovante.', options: ['faço', 'faça', 'fizer', 'fiz'], correctIndex: 2, explanation: 'Assim que + future takes futuro do subjuntivo: fizer.' },
      { id: 'psub7', prompt: 'Doubt (duvido que):', sentence: 'Duvido que ele ___ a resposta sem consultar o livro.', options: ['sabe', 'saiba', 'souber', 'soube'], correctIndex: 1, explanation: 'Duvido que triggers presente do subjuntivo (saiba).' },
      { id: 'psub8', prompt: 'Purpose (para que):', sentence: 'Falei devagar para que todos ___ entender.', options: ['podem', 'possam', 'puderem', 'puderam'], correctIndex: 1, explanation: 'Para que triggers presente do subjuntivo (possam).' },
      { id: 'psub9', prompt: 'Irregular future subjunctive of vir:', sentence: 'Se você ___ a Brasília, me avise!', options: ['vem', 'venha', 'vier', 'veio'], correctIndex: 2, explanation: 'Futuro do subjuntivo of vir is vier.' },
      { id: 'psub10', prompt: 'Irregular future subjunctive of querer:', sentence: 'Você pode escolher o prato que ___.', options: ['quer', 'queira', 'quiser', 'quis'], correctIndex: 2, explanation: 'Indefinite future choice ("whichever you want") uses futuro do subjuntivo: quiser.' },
      { id: 'psub11', prompt: 'Impersonal necessity (é preciso que):', sentence: 'É preciso que nós ___ mais atenção aos detalhes.', options: ['damos', 'demos', 'dermos', 'daremos'], correctIndex: 1, explanation: 'É preciso que takes presente do subjuntivo: demos.' },
      { id: 'psub12', prompt: 'Condition with caso:', sentence: 'Caso ___ alguma dúvida, procure a recepção.', options: ['há', 'haja', 'houver', 'houve'], correctIndex: 1, explanation: 'Caso ALWAYS takes presente do subjuntivo (haja), whereas se takes futuro do subjuntivo (houver).' }
    ]
  },
  {
    id: 'pt-gd-infinitivo-pessoal',
    title: 'Infinitivo Pessoal & Regência',
    subtitle: 'Conjugated infinitives & verb-preposition pairings',
    level: 'B1',
    cheatSheet: {
      title: 'Signature Portuguese Personal Infinitive',
      points: [
        'Endings added to the infinitive: eu Ø, tu -es, ele/você Ø, nós -mos, eles/vocês -em (falar → falarmos, falarem).',
        'Use after prepositions (para, antes de, sem, apesar de, ao) whenever the infinitive has its own explicit or distinct subject: "Antes de eles saírem".',
        'Key regências: gostar DE, precisar DE, depender DE, assistir A (watch), obedecer A, lembrar-se DE.'
      ]
    },
    questions: [
      { id: 'pip1', prompt: 'Personal infinitive (nós):', sentence: 'É melhor ___ cedo para evitar a fila.', options: ['sair', 'sairmos', 'saímos', 'saiamos'], correctIndex: 1, explanation: 'With implicit subject nós, sairmos clarifies "for us to leave".' },
      { id: 'pip2', prompt: 'Personal infinitive (eles):', sentence: 'Antes de eles ___, vamos tirar uma foto.', options: ['partir', 'partirem', 'partem', 'partam'], correctIndex: 1, explanation: 'Preposition antes de + explicit subject eles requires infinitivo pessoal: partirem.' },
      { id: 'pip3', prompt: 'Personal infinitive after para:', sentence: 'Reservei a sala para vocês ___ com calma.', options: ['conversar', 'conversarem', 'conversam', 'conversem'], correctIndex: 1, explanation: 'Para + vocês + infinitivo pessoal: conversarem.' },
      { id: 'pip4', prompt: 'Personal infinitive after apesar de:', sentence: 'Apesar de nós ___ exaustos, terminamos a trilha.', options: ['estar', 'estarmos', 'estamos', 'estejamos'], correctIndex: 1, explanation: 'Apesar de + nós → estarmos.' },
      { id: 'pip5', prompt: 'Personal infinitive after sem:', sentence: 'Eles saíram sem ___ onde iam.', options: ['dizer', 'dizerem', 'dizem', 'digam'], correctIndex: 1, explanation: 'Sem + plural subject → dizerem.' },
      { id: 'pip6', prompt: 'Personal infinitive after ao ("upon"):', sentence: 'Ao ___ na praça, ouvimos o som dos tambores.', options: ['chegar', 'chegarmos', 'chegamos', 'cheguemos'], correctIndex: 1, explanation: 'Ao chegarmos = "upon our arriving".' },
      { id: 'pip7', prompt: 'Regência of assistir ("to watch"):', sentence: 'Ontem assistimos ___ um filme brasileiro premiado.', options: ['o', 'a', 'do', 'no'], correctIndex: 1, explanation: 'In standard Portuguese, assistir in the sense of "watch" takes the preposition a.' },
      { id: 'pip8', prompt: 'Regência of depender:', sentence: 'O passeio de barco depende ___ clima.', options: ['no', 'do', 'ao', 'pelo'], correctIndex: 1, explanation: 'Depender takes de (+ o = do).' },
      { id: 'pip9', prompt: 'Regência of precisar:', sentence: 'Precisamos ___ mais tempo para revisar os dados.', options: ['de', 'a', 'em', 'por'], correctIndex: 0, explanation: 'Precisar takes de before nouns.' },
      { id: 'pip10', prompt: 'Regência of lembrar-se:', sentence: 'Você se lembra ___ nome daquela rua em Alfama?', options: ['o', 'do', 'ao', 'no'], correctIndex: 1, explanation: 'Pronominal lembrar-se requires de (+ o = do).' },
      { id: 'pip11', prompt: 'Regência of obedecer:', sentence: 'Todos os motoristas devem obedecer ___ sinalização.', options: ['a', 'à', 'da', 'na'], correctIndex: 1, explanation: 'Obedecer takes preposition a; a + a sinalização = à sinalização.' },
      { id: 'pip12', prompt: 'Impersonal expression + explicit subject:', sentence: 'Foi fundamental os pesquisadores ___ os resultados.', options: ['publicar', 'publicarem', 'publicam', 'publiquem'], correctIndex: 1, explanation: 'With explicit subject "os pesquisadores", use infinitivo pessoal: publicarem.' }
    ]
  },
  {
    id: 'pt-gd-clitics-crase',
    title: 'Clitic Placement & Crase (à)',
    subtitle: 'Próclise, ênclise & mastering the grave accent',
    level: 'B2',
    cheatSheet: {
      title: 'Standard Clitic & Crase Rules',
      points: [
        'PRÓCLISE (before verb): required after negation (não me disse), adverbs (sempre se lembra), relative/subordinating words (que te mandei), indefinites (ninguém nos avisou).',
        'ÊNCLISE (after verb with hyphen): standard at the start of a clause (Entregou-me o livro) and default in European Portuguese when no trigger precedes.',
        'CRASE (à = a + a): before feminine nouns with article, exact clock hours (às oito), and feminine locutions (à noite, à direita, à medida que). Never before verbs, masculine nouns, or singular a + plural noun.'
      ]
    },
    questions: [
      { id: 'pcc1', prompt: 'Negation attracts the clitic (próclise):', sentence: 'Ele não ___ explicou o motivo da mudança.', options: ['lhe', 'me', 'se', 'nos'], correctIndex: 1, explanation: 'Negation (não) forces próclise: não me explicou.' },
      { id: 'pcc2', prompt: 'Clause-initial verb (standard formal):', sentence: '___ o relatório logo pela manhã.', options: ['Me enviaram', 'Enviaram-me', 'Me-enviaram', 'Lhe enviaram'], correctIndex: 1, explanation: 'Standard grammar avoids starting a sentence with an unstressed clitic: Enviaram-me.' },
      { id: 'pcc3', prompt: 'Exact clock time takes crase:', sentence: 'A reunião começa ___ nove horas em ponto.', options: ['as', 'às', 'a', 'nas'], correctIndex: 1, explanation: 'Exact hours take crase: às nove horas.' },
      { id: 'pcc4', prompt: 'No crase before verbs:', sentence: 'O projeto começou ___ ganhar destaque internacional.', options: ['à', 'a', 'ao', 'na'], correctIndex: 1, explanation: 'Never use crase before a verb infinitive.' },
      { id: 'pcc5', prompt: 'Feminine locution ("at night"):', sentence: 'Costumo estudar português ___ noite.', options: ['a', 'à', 'na', 'pela'], correctIndex: 1, explanation: 'Adverbial feminine time locution takes crase: à noite.' },
      { id: 'pcc6', prompt: 'Relative pronoun forces próclise:', sentence: 'Este é o livro que ___ recomendei ontem.', options: ['recomendei-te', 'te', 'lhe-te', 'se'], correctIndex: 1, explanation: 'Relative pronoun que triggers próclise: que te recomendei.' },
      { id: 'pcc7', prompt: 'Verb ending in -r + o/a → -lo/-la:', sentence: 'Vou comprar o ingresso e ___ para você.', options: ['enviar-o', 'enviá-lo', 'enviar-lo', 'enviá-o'], correctIndex: 1, explanation: 'Infinitive ending in -r drops r and turns o into -lo: enviá-lo.' },
      { id: 'pcc8', prompt: 'No crase before masculine nouns:', sentence: 'Fomos ___ pé até o mirante.', options: ['à', 'a', 'ao', 'pelo'], correctIndex: 1, explanation: 'Pé is masculine, so no crase: a pé.' },
      { id: 'pcc9', prompt: 'Crase with demonstrative aquele:', sentence: 'Refiro-me ___ artigo publicado em março.', options: ['aquele', 'àquele', 'naquele', 'daquele'], correctIndex: 1, explanation: 'Referir-se a + aquele = àquele.' },
      { id: 'pcc10', prompt: 'Singular "a" before plural feminine noun:', sentence: 'O documento faz referência ___ questões técnicas.', options: ['à', 'a', 'às', 'na'], correctIndex: 1, explanation: 'Singular a before a plural noun (no article) never takes crase: a questões.' },
      { id: 'pcc11', prompt: 'Proportional locution:', sentence: '___ medida que lemos, ampliamos o vocabulário.', options: ['A', 'À', 'Na', 'Da'], correctIndex: 1, explanation: 'À medida que always takes crase.' },
      { id: 'pcc12', prompt: 'Indefinite pronoun forces próclise:', sentence: 'Ninguém ___ informou sobre o novo horário.', options: ['informou-nos', 'nos', 'nos-informou', 'se'], correctIndex: 1, explanation: 'Indefinite pronouns (ninguém, tudo, alguém) attract the clitic: ninguém nos informou.' }
    ]
  },
  {
    id: 'pt-gd-c1-connectors',
    title: 'C1 Discourse, Compound Subjunctive & Periphrases',
    subtitle: 'Academic connectors, tenha/tivesse feito & aspect',
    level: 'C1',
    cheatSheet: {
      title: 'C1 Structural Precision',
      points: [
        'COMPOUND SUBJUNCTIVE: embora tenha feito (even though they have done), se tivesse sabido (if I had known), quando tiver terminado (once you have finished).',
        'VERBAL PERIPHRASES: acabar de (just did), deixar de (stop doing / fail to), vir a (come to / eventually), tornar a (do again), haver de (is bound to).',
        'CONCESSIVE & CAUSAL CONNECTORS: conquanto (+ subj.), visto que (+ ind.), uma vez que, não obstante, sob pena de.'
      ]
    },
    questions: [
      { id: 'pc1_1', prompt: 'Present perfect subjunctive after embora:', sentence: 'Embora o projeto ___ avançado, ainda faltam ajustes.', options: ['tem', 'tenha', 'tinha', 'tiver'], correctIndex: 1, explanation: 'Embora + completed recent action uses pretérito perfeito composto do subjuntivo: tenha avançado.' },
      { id: 'pc1_2', prompt: 'Counterfactual past condition:', sentence: 'Se nós ___ previsto o atraso, teríamos saído antes.', options: ['tínhamos', 'tivéssemos', 'teríamos', 'tivermos'], correctIndex: 1, explanation: 'Counterfactual past if-clause uses mais-que-perfeito do subjuntivo: tivéssemos previsto.' },
      { id: 'pc1_3', prompt: 'Future perfect subjunctive:', sentence: 'Assim que você ___ concluído a revisão, avise a equipe.', options: ['tenha', 'tiver', 'teve', 'teria'], correctIndex: 1, explanation: 'Assim que + future completion uses futuro composto do subjuntivo: tiver concluído.' },
      { id: 'pc1_4', prompt: 'Periphrasis meaning "eventually / come to":', sentence: 'Medidas desse tipo podem ___ alterar o equilíbrio fiscal.', options: ['acabar de', 'vir a', 'deixar de', 'tornar a'], correctIndex: 1, explanation: 'Vir a + infinitive expresses eventual future realization.' },
      { id: 'pc1_5', prompt: 'Concessive conjunction conquanto:', sentence: 'Conquanto a proposta ___ inovadora, carece de financiamento.', options: ['é', 'seja', 'foi', 'será'], correctIndex: 1, explanation: 'Conquanto (= embora) always governs the subjunctive: seja.' },
      { id: 'pc1_6', prompt: 'Negated relative antecedent:', sentence: 'Não existe solução que ___ todos os setores imediatamente.', options: ['satisfaz', 'satisfaça', 'satisfez', 'satisfará'], correctIndex: 1, explanation: 'A negated antecedent ("não existe... que") triggers subjunctive: satisfaça.' },
      { id: 'pc1_7', prompt: 'Periphrasis meaning "to stop / fail to":', sentence: 'Não ___ ler o prefácio antes de iniciar a obra.', options: ['acabe de', 'deixe de', 'venha a', 'torne a'], correctIndex: 1, explanation: 'Não deixe de + infinitive = "be sure not to miss / fail to".' },
      { id: 'pc1_8', prompt: 'Causal connector visto que:', sentence: 'A sessão foi adiada, ___ o quórum mínimo não foi atingido.', options: ['visto que', 'embora', 'caso', 'ainda que'], correctIndex: 0, explanation: 'Visto que ("given that / since") introduces a factual cause with the indicative.' },
      { id: 'pc1_9', prompt: 'Formal preposition "notwithstanding":', sentence: '___ as críticas iniciais, o programa manteve alta adesão.', options: ['Não obstante', 'Porquanto', 'Sob pena de', 'A fim de que'], correctIndex: 0, explanation: 'Não obstante = notwithstanding / despite.' },
      { id: 'pc1_10', prompt: 'Legal/formal warning "under penalty of":', sentence: 'Os dados devem ser enviados até sexta, ___ cancelamento.', options: ['a despeito de', 'sob pena de', 'em face de', 'por força de'], correctIndex: 1, explanation: 'Sob pena de = under penalty of / on pain of.' },
      { id: 'pc1_11', prompt: 'Simple literary pluperfect of fazer:', sentence: 'O cronista recordou a promessa que ___ anos antes.', options: ['fez', 'fizera', 'fazia', 'fizesse'], correctIndex: 1, explanation: 'Fizera is the synthetic pretérito mais-que-perfeito (= tinha feito).' },
      { id: 'pc1_12', prompt: 'Epistemic hedging with haver de:', sentence: 'Os arquivos históricos ___ esclarecer essa lacuna em breve.', options: ['hão de', 'acabam de', 'deixam de', 'estão a'], correctIndex: 0, explanation: 'Haver de + infinitive conveys confident projection ("are bound to").' }
    ]
  },
  {
    id: 'pt-gd-c2-nuance',
    title: 'C2 Register, Paronyms, Mesóclise & Literary Syntax',
    subtitle: 'Distinctions of mastery across Lusophone high prose',
    level: 'C2',
    cheatSheet: {
      title: 'C2 Mastery Markers',
      points: [
        'MESÓCLISE: clitic inside future/conditional verb when no proclitic word precedes (Dar-lhe-ei, Dir-se-ia, Far-se-á).',
        'PARONYMS: ratificar (confirm) vs. retificar (correct); iminente (imminent) vs. eminente (eminent); discriminar (distinguish/discriminate) vs. descriminar (decriminalize); infligir (inflict) vs. infringir (infringe).',
        'ERUDITE CONNECTORS: malgrado (despite), outrossim (furthermore), porquanto (inasmuch as), destarte (consequently).'
      ]
    },
    questions: [
      { id: 'pc2_1', prompt: 'Mesóclise with future of dizer + lhe:', sentence: '___ a decisão definitiva assim que a ata for assinada.', options: ['Direi-lhe', 'Dir-lhe-ei', 'Lhe direi', 'Dizer-lhe-ei'], correctIndex: 1, explanation: 'Mesóclise inserts the clitic between stem and ending: dir-lhe-ei.' },
      { id: 'pc2_2', prompt: 'Paronym: "to formally confirm":', sentence: 'O parlamento decidiu ___ o tratado bilateral.', options: ['retificar', 'ratificar', 'relegar', 'revogar'], correctIndex: 1, explanation: 'Ratificar = confirm/ratify; retificar = correct.' },
      { id: 'pc2_3', prompt: 'Paronym: "to violate a rule":', sentence: 'A empresa foi multada por ___ a norma ambiental.', options: ['infligir', 'infringir', 'imergir', 'emergir'], correctIndex: 1, explanation: 'Infringir = break/violate a law; infligir = inflict a punishment.' },
      { id: 'pc2_4', prompt: 'Paronym: "about to happen":', sentence: 'Os meteorologistas alertaram para o risco ___ de tempestade.', options: ['eminente', 'iminente', 'inerente', 'incipiente'], correctIndex: 1, explanation: 'Iminente = imminent; eminente = distinguished/eminent.' },
      { id: 'pc2_5', prompt: 'Erudite causal conjunction ("inasmuch as"):', sentence: 'Rejeitou-se o recurso, ___ carecia de fundamento jurídico.', options: ['malgrado', 'porquanto', 'destarte', 'outrossim'], correctIndex: 1, explanation: 'Porquanto introduces an explanatory/causal justification.' },
      { id: 'pc2_6', prompt: 'Erudite conclusive connector ("consequently"):', sentence: 'Os dados confirmam a hipótese; ___, convém ampliar o estudo.', options: ['destarte', 'malgrado', 'conquanto', 'porquanto'], correctIndex: 0, explanation: 'Destarte = thus / consequently.' },
      { id: 'pc2_7', prompt: 'Paronym: "length" vs. "greeting/fulfillment":', sentence: 'A comissão verificou o fiel ___ das cláusulas.', options: ['comprimento', 'cumprimento', 'complemento', 'comportamento'], correctIndex: 1, explanation: 'Cumprimento = fulfillment/greeting; comprimento = physical length.' },
      { id: 'pc2_8', prompt: 'Mesóclise with conditional ("one would say"):', sentence: '___ que a obra antecipa os dilemas do século XXI.', options: ['Diria-se', 'Dir-se-ia', 'Se diria', 'Dizer-se-ia'], correctIndex: 1, explanation: 'Dir-se-ia is the classic C2 mesoclisis of dizer + se in the conditional.' },
      { id: 'pc2_9', prompt: 'Erudite additive ("furthermore"):', sentence: 'A reforma reduz custos; ___, amplia a transparência.', options: ['malgrado', 'outrossim', 'conquanto', 'emboras'], correctIndex: 1, explanation: 'Outrossim = furthermore / likewise.' },
      { id: 'pc2_10', prompt: 'Relative pronoun cujo (no article after cujo!):', sentence: 'Trata-se de uma autora ___ romances marcaram gerações.', options: ['cujos os', 'cujos', 'dos quais os', 'cujo'], correctIndex: 1, explanation: 'Cujo/cuja/cujos/cujas agrees with the possessed noun and NEVER takes an article after it.' },
      { id: 'pc2_11', prompt: 'Paronym: "to grant / defer" vs. "to differ":', sentence: 'O juiz resolveu ___ o pedido liminar da defesa.', options: ['diferir', 'deferir', 'deteriorar', 'delatar'], correctIndex: 1, explanation: 'Deferir = grant/approve a request; diferir = differ or postpone.' },
      { id: 'pc2_12', prompt: 'Impersonal verb cumprir ("it falls to / one must"):', sentence: '___ aos gestores zelar pela integridade do acervo.', options: ['Cumpre', 'Cumprem', 'Cumpra-se', 'Cumprirá-se'], correctIndex: 0, explanation: 'Cumpre a alguém + infinitive is singular impersonal ("it is incumbent upon...").' }
    ]
  },
  {
    id: 'pt-gd-ter-haver',
    title: 'Ter vs. Haver (Existential & Auxiliary)',
    subtitle: 'Master "there is / there are", elapsed time, and compound tenses across Brazil & Portugal',
    level: 'B1',
    cheatSheet: {
      title: 'Ter vs. Haver — The Essential Rules',
      points: [
        'EXISTENTIAL ("there is / there are"): Always SINGULAR! Spoken Brazil uses "tem / tinha / teve" (Tem muita gente aqui). Formal writing & Portugal prefer "há / havia / houve" (Há muita gente aqui).',
        'ELAPSED TIME ("ago / for"): Use impersonal "há" (Moro aqui há três anos = I have lived here for 3 years; Cheguei há duas horas = I arrived 2 hours ago). Never pluralize "há"!',
        'COMPOUND TENSES (have + participle): Modern Portuguese uses TER as the main auxiliary (Eu tenho estudado, Ele tinha chegado), while HAVER (havia chegado) is elevated/literary.',
        'HAVER DE + infinitive: Expresses determination or future certainty (Hei de voltar a Lisboa = I shall return to Lisbon).'
      ]
    },
    questions: [
      { id: 'pth1', prompt: 'Formal/standard existential ("There are many museums in Lisbon"):', sentence: '___ muitos museus interessantes em Lisboa.', options: ['Há', 'Hão', 'Existem há', 'Temos'], correctIndex: 0, explanation: 'Existential haver is impersonal and ALWAYS singular: há (even before a plural noun!).' },
      { id: 'pth2', prompt: 'Elapsed time ("I have lived here for five years"):', sentence: 'Moro nesta cidade ___ cinco anos.', options: ['têm', 'há', 'hão', 'fazem'], correctIndex: 1, explanation: 'Impersonal "há + time" means "for / ago" and never takes a plural form.' },
      { id: 'pth3', prompt: { 'pt-BR': 'Everyday spoken Brazilian existential ("Is there coffee left?"):', 'pt-PT': 'Everyday European Portuguese existential ("Is there coffee left?"):' }, sentence: { 'pt-BR': 'Ainda ___ café na garrafa?', 'pt-PT': 'Ainda ___ café na garrafa?' }, options: ['há / tem', 'hão / têm', 'hajam / tenham', 'somos / são'], correctIndex: 0, explanation: { 'pt-BR': 'In everyday Brazil, singular "tem" is universal (and "há" is standard in writing).', 'pt-PT': 'In Portugal, singular "há" is used in both speech and writing.' } },
      { id: 'pth4', prompt: 'Past existential ("There was a big storm yesterday"):', sentence: 'Ontem ___ uma tempestade muito forte na costa.', options: ['houveram', 'houve', 'tinham', 'haviam'], correctIndex: 1, explanation: 'Preterite existential haver is always singular: houve.' },
      { id: 'pth5', prompt: 'Imperfect existential ("There used to be a bakery on this corner"):', sentence: 'Antigamente ___ uma padaria excelente nesta esquina.', options: ['haviam', 'havia', 'houveram', 'tiveram'], correctIndex: 1, explanation: 'Imperfect existential haver stays singular: havia (spoken BR also uses tinha).' },
      { id: 'pth6', prompt: 'Compound pluperfect auxiliary ("She had already left when I arrived"):', sentence: 'Ela já ___ saído quando eu cheguei.', options: ['tinha', 'há', 'houve', 'teve'], correctIndex: 0, explanation: 'Modern Portuguese uses ter (tinha / tinha + participle) as the standard compound-tense auxiliary.' },
      { id: 'pth7', prompt: 'Present perfect continuous ("I have been studying Portuguese every day"):', sentence: 'Eu ___ estudado português todos os dias.', options: ['hei', 'tenho', 'há', 'houve'], correctIndex: 1, explanation: 'Ter + past participle (tenho estudado) expresses ongoing repeated action up to the present.' },
      { id: 'pth8', prompt: 'Future existential ("There will be two concerts this weekend"):', sentence: '___ dois concertos no parque neste fim de semana.', options: ['Haverão', 'Haverá', 'Terão', 'Hão'], correctIndex: 1, explanation: 'Existential haver NEVER agrees with a plural noun: haverá dois concertos.' },
      { id: 'pth9', prompt: 'Distinguish "há" (ago) vs. "a" (distance/future):', sentence: 'Ele chegou ___ vinte minutos e sai daqui ___ duas horas.', options: ['a / há', 'há / a', 'há / há', 'a / a'], correctIndex: 1, explanation: 'Use "há" for past elapsed time (20 minutes ago) and "a" for future time/distance (2 hours from now).' },
      { id: 'pth10', prompt: 'Subjunctive existential ("I hope there are no delays"):', sentence: 'Espero que não ___ atrasos no voo de hoje.', options: ['hajam', 'haja', 'tenham', 'há'], correctIndex: 1, explanation: 'Even in the subjunctive, existential haver remains singular: que não haja atrasos.' },
      { id: 'pth11', prompt: 'Possession vs. existence ("They have three children"):', sentence: 'Os meus vizinhos ___ três filhos muito simpáticos.', options: ['há', 'têm', 'tem', 'hão'], correctIndex: 1, explanation: 'Personal possession uses ter conjugated for the subject: eles têm (with circumflex accent!).' },
      { id: 'pth12', prompt: 'Modal haver de ("We shall meet again soon"):', sentence: 'Nós ___ nos encontrar novamente em breve.', options: ['havemos de', 'há de', 'têm de', 'houve de'], correctIndex: 0, explanation: 'When haver de is an auxiliary (not existential), it conjugates normally: nós havemos de.' }
    ]
  }
];

import { expandGermanGrammarDrills } from './grammarExtra';
import { ConjugationConfig, GrammarDrillModule, VerbEntry } from '../../types';

const VERBS: VerbEntry[] = [
  {
    id: 'de-sein', infinitive: 'sein', english: 'to be', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'] },
      preterite: { forms: ['war', 'warst', 'war', 'waren', 'wart', 'waren'] },
      presentPerfect: { forms: ['bin gewesen', 'bist gewesen', 'ist gewesen', 'sind gewesen', 'seid gewesen', 'sind gewesen'] },
      pluperfect: { forms: ['war gewesen', 'warst gewesen', 'war gewesen', 'waren gewesen', 'wart gewesen', 'waren gewesen'] },
      future: { forms: ['werde sein', 'wirst sein', 'wird sein', 'werden sein', 'werdet sein', 'werden sein'] },
      subjunctive: { forms: ['wäre', 'wärst', 'wäre', 'wären', 'wärt', 'wären'] }
    }
  },
  {
    id: 'de-haben', infinitive: 'haben', english: 'to have', regular: false, group: 'irregular',
    tenses: {
      present: { forms: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'] },
      preterite: { forms: ['hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'] },
      presentPerfect: { forms: ['habe gehabt', 'hast gehabt', 'hat gehabt', 'haben gehabt', 'habt gehabt', 'haben gehabt'] },
      pluperfect: { forms: ['hatte gehabt', 'hattest gehabt', 'hatte gehabt', 'hatten gehabt', 'hattet gehabt', 'hatten gehabt'] },
      future: { forms: ['werde haben', 'wirst haben', 'wird haben', 'werden haben', 'werdet haben', 'werden haben'] },
      subjunctive: { forms: ['hätte', 'hättest', 'hätte', 'hätten', 'hättet', 'hätten'] }
    }
  },
  {
    id: 'de-gehen', infinitive: 'gehen', english: 'to go / walk', regular: false, group: 'strong (sein)',
    tenses: {
      present: { forms: ['gehe', 'gehst', 'geht', 'gehen', 'geht', 'gehen'] },
      preterite: { forms: ['ging', 'gingst', 'ging', 'gingen', 'gingt', 'gingen'] },
      presentPerfect: { forms: ['bin gegangen', 'bist gegangen', 'ist gegangen', 'sind gegangen', 'seid gegangen', 'sind gegangen'] },
      pluperfect: { forms: ['war gegangen', 'warst gegangen', 'war gegangen', 'waren gegangen', 'wart gegangen', 'waren gegangen'] },
      future: { forms: ['werde gehen', 'wirst gehen', 'wird gehen', 'werden gehen', 'werdet gehen', 'werden gehen'] },
      subjunctive: { forms: ['ginge', 'gingest', 'ginge', 'gingen', 'ginget', 'gingen'] }
    }
  },
  {
    id: 'de-fahren', infinitive: 'fahren', english: 'to drive / ride', regular: false, group: 'stem-change a→ä (sein)',
    tenses: {
      present: { forms: ['fahre', 'fährst', 'fährt', 'fahren', 'fahrt', 'fahren'] },
      preterite: { forms: ['fuhr', 'fuhrst', 'fuhr', 'fuhren', 'fuhrt', 'fuhren'] },
      presentPerfect: { forms: ['bin gefahren', 'bist gefahren', 'ist gefahren', 'sind gefahren', 'seid gefahren', 'sind gefahren'] },
      pluperfect: { forms: ['war gefahren', 'warst gefahren', 'war gefahren', 'waren gefahren', 'wart gefahren', 'waren gefahren'] },
      future: { forms: ['werde fahren', 'wirst fahren', 'wird fahren', 'werden fahren', 'werdet fahren', 'werden fahren'] },
      subjunctive: { forms: ['führe', 'führest', 'führe', 'führen', 'führet', 'führen'] }
    }
  },
  {
    id: 'de-sprechen', infinitive: 'sprechen', english: 'to speak', regular: false, group: 'stem-change e→i',
    tenses: {
      present: { forms: ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'] },
      preterite: { forms: ['sprach', 'sprachst', 'sprach', 'sprachen', 'spracht', 'sprachen'] },
      presentPerfect: { forms: ['habe gesprochen', 'hast gesprochen', 'hat gesprochen', 'haben gesprochen', 'habt gesprochen', 'haben gesprochen'] },
      pluperfect: { forms: ['hatte gesprochen', 'hattest gesprochen', 'hatte gesprochen', 'hatten gesprochen', 'hattet gesprochen', 'hatten gesprochen'] },
      future: { forms: ['werde sprechen', 'wirst sprechen', 'wird sprechen', 'werden sprechen', 'werdet sprechen', 'werden sprechen'] },
      subjunctive: { forms: ['spräche', 'sprächest', 'spräche', 'sprächen', 'sprächet', 'sprächen'] }
    }
  },
  {
    id: 'de-koennen', infinitive: 'können', english: 'can / to be able to', regular: false, group: 'modal',
    tenses: {
      present: { forms: ['kann', 'kannst', 'kann', 'können', 'könnt', 'können'] },
      preterite: { forms: ['konnte', 'konntest', 'konnte', 'konnten', 'konntet', 'konnten'] },
      presentPerfect: { forms: ['habe gekonnt', 'hast gekonnt', 'hat gekonnt', 'haben gekonnt', 'habt gekonnt', 'haben gekonnt'] },
      pluperfect: { forms: ['hatte gekonnt', 'hattest gekonnt', 'hatte gekonnt', 'hatten gekonnt', 'hattet gekonnt', 'hatten gekonnt'] },
      future: { forms: ['werde können', 'wirst können', 'wird können', 'werden können', 'werdet können', 'werden können'] },
      subjunctive: { forms: ['könnte', 'könntest', 'könnte', 'könnten', 'könntet', 'könnten'] }
    }
  },
  {
    id: 'de-werden', infinitive: 'werden', english: 'to become / auxiliary', regular: false, group: 'irregular (sein)',
    tenses: {
      present: { forms: ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'] },
      preterite: { forms: ['wurde', 'wurdest', 'wurde', 'wurden', 'wurdet', 'wurden'] },
      presentPerfect: { forms: ['bin geworden', 'bist geworden', 'ist geworden', 'sind geworden', 'seid geworden', 'sind geworden'] },
      pluperfect: { forms: ['war geworden', 'warst geworden', 'war geworden', 'waren geworden', 'wart geworden', 'waren geworden'] },
      future: { forms: ['werde werden', 'wirst werden', 'wird werden', 'werden werden', 'werdet werden', 'werden werden'] },
      subjunctive: { forms: ['würde', 'würdest', 'würde', 'würden', 'würdet', 'würden'] }
    }
  },
  {
    id: 'de-muessen', infinitive: 'müssen', english: 'must / to have to', regular: false, group: 'modal',
    tenses: {
      present: { forms: ['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'] },
      preterite: { forms: ['musste', 'musstest', 'musste', 'mussten', 'musstet', 'mussten'] },
      presentPerfect: { forms: ['habe gemusst', 'hast gemusst', 'hat gemusst', 'haben gemusst', 'habt gemusst', 'haben gemusst'] },
      pluperfect: { forms: ['hatte gemusst', 'hattest gemusst', 'hatte gemusst', 'hatten gemusst', 'hattet gemusst', 'hatten gemusst'] },
      future: { forms: ['werde müssen', 'wirst müssen', 'wird müssen', 'werden müssen', 'werdet müssen', 'werden müssen'] },
      subjunctive: { forms: ['müsste', 'müsstest', 'müsste', 'müssten', 'müsstet', 'müssten'] }
    }
  },
  {
    id: 'de-wollen', infinitive: 'wollen', english: 'to want to', regular: false, group: 'modal',
    tenses: {
      present: { forms: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'] },
      preterite: { forms: ['wollte', 'wolltest', 'wollte', 'wollten', 'wolltet', 'wollten'] },
      presentPerfect: { forms: ['habe gewollt', 'hast gewollt', 'hat gewollt', 'haben gewollt', 'habt gewollt', 'haben gewollt'] },
      pluperfect: { forms: ['hatte gewollt', 'hattest gewollt', 'hatte gewollt', 'hatten gewollt', 'hattet gewollt', 'hatten gewollt'] },
      future: { forms: ['werde wollen', 'wirst wollen', 'wird wollen', 'werden wollen', 'werdet wollen', 'werden wollen'] },
      subjunctive: { forms: ['wollte', 'wolltest', 'wollte', 'wollten', 'wolltet', 'wollten'] }
    }
  },
  {
    id: 'de-machen', infinitive: 'machen', english: 'to do / make', regular: true, group: 'regular (weak)',
    tenses: {
      present: { forms: ['mache', 'machst', 'macht', 'machen', 'macht', 'machen'] },
      preterite: { forms: ['machte', 'machtest', 'machte', 'machten', 'machtet', 'machten'] },
      presentPerfect: { forms: ['habe gemacht', 'hast gemacht', 'hat gemacht', 'haben gemacht', 'habt gemacht', 'haben gemacht'] },
      pluperfect: { forms: ['hatte gemacht', 'hattest gemacht', 'hatte gemacht', 'hatten gemacht', 'hattet gemacht', 'hatten gemacht'] },
      future: { forms: ['werde machen', 'wirst machen', 'wird machen', 'werden machen', 'werdet machen', 'werden machen'] },
      subjunctive: { forms: ['würde machen', 'würdest machen', 'würde machen', 'würden machen', 'würdet machen', 'würden machen'] }
    }
  },
  {
    id: 'de-kommen', infinitive: 'kommen', english: 'to come', regular: false, group: 'strong (sein)',
    tenses: {
      present: { forms: ['komme', 'kommst', 'kommt', 'kommen', 'kommt', 'kommen'] },
      preterite: { forms: ['kam', 'kamst', 'kam', 'kamen', 'kamt', 'kamen'] },
      presentPerfect: { forms: ['bin gekommen', 'bist gekommen', 'ist gekommen', 'sind gekommen', 'seid gekommen', 'sind gekommen'] },
      pluperfect: { forms: ['war gekommen', 'warst gekommen', 'war gekommen', 'waren gekommen', 'wart gekommen', 'waren gekommen'] },
      future: { forms: ['werde kommen', 'wirst kommen', 'wird kommen', 'werden kommen', 'werdet kommen', 'werden kommen'] },
      subjunctive: { forms: ['käme', 'kämst', 'käme', 'kämen', 'kämt', 'kämen'] }
    }
  },
  {
    id: 'de-sehen', infinitive: 'sehen', english: 'to see', regular: false, group: 'stem-change e→ie',
    tenses: {
      present: { forms: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'] },
      preterite: { forms: ['sah', 'sahst', 'sah', 'sahen', 'saht', 'sahen'] },
      presentPerfect: { forms: ['habe gesehen', 'hast gesehen', 'hat gesehen', 'haben gesehen', 'habt gesehen', 'haben gesehen'] },
      pluperfect: { forms: ['hatte gesehen', 'hattest gesehen', 'hatte gesehen', 'hatten gesehen', 'hattet gesehen', 'hatten gesehen'] },
      future: { forms: ['werde sehen', 'wirst sehen', 'wird sehen', 'werden sehen', 'werdet sehen', 'werden sehen'] },
      subjunctive: { forms: ['sähe', 'sähest', 'sähe', 'sähen', 'sähet', 'sähen'] }
    }
  },
  {
    id: 'de-geben', infinitive: 'geben', english: 'to give', regular: false, group: 'stem-change e→i',
    tenses: {
      present: { forms: ['gebe', 'gibst', 'gibt', 'geben', 'gebt', 'geben'] },
      preterite: { forms: ['gab', 'gabst', 'gab', 'gaben', 'gabt', 'gaben'] },
      presentPerfect: { forms: ['habe gegeben', 'hast gegeben', 'hat gegeben', 'haben gegeben', 'habt gegeben', 'haben gegeben'] },
      pluperfect: { forms: ['hatte gegeben', 'hattest gegeben', 'hatte gegeben', 'hatten gegeben', 'hattet gegeben', 'hatten gegeben'] },
      future: { forms: ['werde geben', 'wirst geben', 'wird geben', 'werden geben', 'werdet geben', 'werden geben'] },
      subjunctive: { forms: ['gäbe', 'gäbest', 'gäbe', 'gäben', 'gäbet', 'gäben'] }
    }
  },
  {
    id: 'de-nehmen', infinitive: 'nehmen', english: 'to take', regular: false, group: 'stem-change e→i',
    tenses: {
      present: { forms: ['nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen'] },
      preterite: { forms: ['nahm', 'nahmst', 'nahm', 'nahmen', 'nahmt', 'nahmen'] },
      presentPerfect: { forms: ['habe genommen', 'hast genommen', 'hat genommen', 'haben genommen', 'habt genommen', 'haben genommen'] },
      pluperfect: { forms: ['hatte genommen', 'hattest genommen', 'hatte genommen', 'hatten genommen', 'hattet genommen', 'hatten genommen'] },
      future: { forms: ['werde nehmen', 'wirst nehmen', 'wird nehmen', 'werden nehmen', 'werdet nehmen', 'werden nehmen'] },
      subjunctive: { forms: ['nähme', 'nähmest', 'nähme', 'nähmen', 'nähmet', 'nähmen'] }
    }
  },
  {
    id: 'de-essen', infinitive: 'essen', english: 'to eat', regular: false, group: 'stem-change e→i',
    tenses: {
      present: { forms: ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'] },
      preterite: { forms: ['aß', 'aßt', 'aß', 'aßen', 'aßt', 'aßen'] },
      presentPerfect: { forms: ['habe gegessen', 'hast gegessen', 'hat gegessen', 'haben gegessen', 'habt gegessen', 'haben gegessen'] },
      pluperfect: { forms: ['hatte gegessen', 'hattest gegessen', 'hatte gegessen', 'hatten gegessen', 'hattet gegessen', 'hatten gegessen'] },
      future: { forms: ['werde essen', 'wirst essen', 'wird essen', 'werden essen', 'werdet essen', 'werden essen'] },
      subjunctive: { forms: ['äße', 'äßest', 'äße', 'äßen', 'äßet', 'äßen'] }
    }
  },
  {
    id: 'de-lesen', infinitive: 'lesen', english: 'to read', regular: false, group: 'stem-change e→ie',
    tenses: {
      present: { forms: ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'] },
      preterite: { forms: ['las', 'last', 'las', 'lasen', 'last', 'lasen'] },
      presentPerfect: { forms: ['habe gelesen', 'hast gelesen', 'hat gelesen', 'haben gelesen', 'habt gelesen', 'haben gelesen'] },
      pluperfect: { forms: ['hatte gelesen', 'hattest gelesen', 'hatte gelesen', 'hatten gelesen', 'hattet gelesen', 'hatten gelesen'] },
      future: { forms: ['werde lesen', 'wirst lesen', 'wird lesen', 'werden lesen', 'werdet lesen', 'werden lesen'] },
      subjunctive: { forms: ['läse', 'läsest', 'läse', 'läsen', 'läset', 'läsen'] }
    }
  },
  {
    id: 'de-schreiben', infinitive: 'schreiben', english: 'to write', regular: false, group: 'strong',
    tenses: {
      present: { forms: ['schreibe', 'schreibst', 'schreibt', 'schreiben', 'schreibt', 'schreiben'] },
      preterite: { forms: ['schrieb', 'schriebst', 'schrieb', 'schrieben', 'schriebt', 'schrieben'] },
      presentPerfect: { forms: ['habe geschrieben', 'hast geschrieben', 'hat geschrieben', 'haben geschrieben', 'habt geschrieben', 'haben geschrieben'] },
      pluperfect: { forms: ['hatte geschrieben', 'hattest geschrieben', 'hatte geschrieben', 'hatten geschrieben', 'hattet geschrieben', 'hatten geschrieben'] },
      future: { forms: ['werde schreiben', 'wirst schreiben', 'wird schreiben', 'werden schreiben', 'werdet schreiben', 'werden schreiben'] },
      subjunctive: { forms: ['schriebe', 'schriebest', 'schriebe', 'schrieben', 'schriebet', 'schrieben'] }
    }
  },
  {
    id: 'de-arbeiten', infinitive: 'arbeiten', english: 'to work', regular: true, group: 'regular (-t stem)',
    tenses: {
      present: { forms: ['arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeitet', 'arbeiten'] },
      preterite: { forms: ['arbeitete', 'arbeitetest', 'arbeitete', 'arbeiteten', 'arbeitetet', 'arbeiteten'] },
      presentPerfect: { forms: ['habe gearbeitet', 'hast gearbeitet', 'hat gearbeitet', 'haben gearbeitet', 'habt gearbeitet', 'haben gearbeitet'] },
      pluperfect: { forms: ['hatte gearbeitet', 'hattest gearbeitet', 'hatte gearbeitet', 'hatten gearbeitet', 'hattet gearbeitet', 'hatten gearbeitet'] },
      future: { forms: ['werde arbeiten', 'wirst arbeiten', 'wird arbeiten', 'werden arbeiten', 'werdet arbeiten', 'werden arbeiten'] },
      subjunctive: { forms: ['würde arbeiten', 'würdest arbeiten', 'würde arbeiten', 'würden arbeiten', 'würdet arbeiten', 'würden arbeiten'] }
    }
  },
  {
    id: 'de-wissen', infinitive: 'wissen', english: 'to know (a fact)', regular: false, group: 'mixed irregular',
    tenses: {
      present: { forms: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'] },
      preterite: { forms: ['wusste', 'wusstest', 'wusste', 'wussten', 'wusstet', 'wussten'] },
      presentPerfect: { forms: ['habe gewusst', 'hast gewusst', 'hat gewusst', 'haben gewusst', 'habt gewusst', 'haben gewusst'] },
      pluperfect: { forms: ['hatte gewusst', 'hattest gewusst', 'hatte gewusst', 'hatten gewusst', 'hattet gewusst', 'hatten gewusst'] },
      future: { forms: ['werde wissen', 'wirst wissen', 'wird wissen', 'werden wissen', 'werdet wissen', 'werden wissen'] },
      subjunctive: { forms: ['wüsste', 'wüsstest', 'wüsste', 'wüssten', 'wüsstet', 'wüssten'] }
    }
  },
  {
    id: 'de-bleiben', infinitive: 'bleiben', english: 'to stay / remain', regular: false, group: 'strong (sein)',
    tenses: {
      present: { forms: ['bleibe', 'bleibst', 'bleibt', 'bleiben', 'bleibt', 'bleiben'] },
      preterite: { forms: ['blieb', 'bliebst', 'blieb', 'blieben', 'bliebt', 'blieben'] },
      presentPerfect: { forms: ['bin geblieben', 'bist geblieben', 'ist geblieben', 'sind geblieben', 'seid geblieben', 'sind geblieben'] },
      pluperfect: { forms: ['war geblieben', 'warst geblieben', 'war geblieben', 'waren geblieben', 'wart geblieben', 'waren geblieben'] },
      future: { forms: ['werde bleiben', 'wirst bleiben', 'wird bleiben', 'werden bleiben', 'werdet bleiben', 'werden bleiben'] },
      subjunctive: { forms: ['bliebe', 'bliebest', 'bliebe', 'blieben', 'bliebet', 'blieben'] }
    }
  },
  {
    id: 'de-finden', infinitive: 'finden', english: 'to find', regular: false, group: 'strong',
    tenses: {
      present: { forms: ['finde', 'findest', 'findet', 'finden', 'findet', 'finden'] },
      preterite: { forms: ['fand', 'fandst', 'fand', 'fanden', 'fandet', 'fanden'] },
      presentPerfect: { forms: ['habe gefunden', 'hast gefunden', 'hat gefunden', 'haben gefunden', 'habt gefunden', 'haben gefunden'] },
      pluperfect: { forms: ['hatte gefunden', 'hattest gefunden', 'hatte gefunden', 'hatten gefunden', 'hattet gefunden', 'hatten gefunden'] },
      future: { forms: ['werde finden', 'wirst finden', 'wird finden', 'werden finden', 'werdet finden', 'werden finden'] },
      subjunctive: { forms: ['fände', 'fändest', 'fände', 'fänden', 'fändet', 'fänden'] }
    }
  },
  {
    id: 'de-denken', infinitive: 'denken', english: 'to think', regular: false, group: 'mixed',
    tenses: {
      present: { forms: ['denke', 'denkst', 'denkt', 'denken', 'denkt', 'denken'] },
      preterite: { forms: ['dachte', 'dachtest', 'dachte', 'dachten', 'dachtet', 'dachten'] },
      presentPerfect: { forms: ['habe gedacht', 'hast gedacht', 'hat gedacht', 'haben gedacht', 'habt gedacht', 'haben gedacht'] },
      pluperfect: { forms: ['hatte gedacht', 'hattest gedacht', 'hatte gedacht', 'hatten gedacht', 'hattet gedacht', 'hatten gedacht'] },
      future: { forms: ['werde denken', 'wirst denken', 'wird denken', 'werden denken', 'werdet denken', 'werden denken'] },
      subjunctive: { forms: ['dächte', 'dächtest', 'dächte', 'dächten', 'dächtet', 'dächten'] }
    }
  },
  {
    id: 'de-stehen', infinitive: 'stehen', english: 'to stand', regular: false, group: 'strong',
    tenses: {
      present: { forms: ['stehe', 'stehst', 'steht', 'stehen', 'steht', 'stehen'] },
      preterite: { forms: ['stand', 'standst', 'stand', 'standen', 'standet', 'standen'] },
      presentPerfect: { forms: ['habe gestanden', 'hast gestanden', 'hat gestanden', 'haben gestanden', 'habt gestanden', 'haben gestanden'] },
      pluperfect: { forms: ['hatte gestanden', 'hattest gestanden', 'hatte gestanden', 'hatten gestanden', 'hattet gestanden', 'hatten gestanden'] },
      future: { forms: ['werde stehen', 'wirst stehen', 'wird stehen', 'werden stehen', 'werdet stehen', 'werden stehen'] },
      subjunctive: { forms: ['stände', 'ständest', 'stände', 'ständen', 'ständet', 'ständen'] }
    }
  },
  {
    id: 'de-helfen', infinitive: 'helfen', english: 'to help (+ dative)', regular: false, group: 'stem-change e→i',
    tenses: {
      present: { forms: ['helfe', 'hilfst', 'hilft', 'helfen', 'helft', 'helfen'] },
      preterite: { forms: ['half', 'halfst', 'half', 'halfen', 'halft', 'halfen'] },
      presentPerfect: { forms: ['habe geholfen', 'hast geholfen', 'hat geholfen', 'haben geholfen', 'habt geholfen', 'haben geholfen'] },
      pluperfect: { forms: ['hatte geholfen', 'hattest geholfen', 'hatte geholfen', 'hatten geholfen', 'hattet geholfen', 'hatten geholfen'] },
      future: { forms: ['werde helfen', 'wirst helfen', 'wird helfen', 'werden helfen', 'werdet helfen', 'werden helfen'] },
      subjunctive: { forms: ['hälfe', 'hälfest', 'hälfe', 'hälfen', 'hälfet', 'hälfen'] }
    }
  },
  {
    id: 'de-lassen', infinitive: 'lassen', english: 'to let / leave / have done', regular: false, group: 'stem-change a→ä',
    tenses: {
      present: { forms: ['lasse', 'lässt', 'lässt', 'lassen', 'lasst', 'lassen'] },
      preterite: { forms: ['ließ', 'ließt', 'ließ', 'ließen', 'ließt', 'ließen'] },
      presentPerfect: { forms: ['habe gelassen', 'hast gelassen', 'hat gelassen', 'haben gelassen', 'habt gelassen', 'haben gelassen'] },
      pluperfect: { forms: ['hatte gelassen', 'hattest gelassen', 'hatte gelassen', 'hatten gelassen', 'hattet gelassen', 'hatten gelassen'] },
      future: { forms: ['werde lassen', 'wirst lassen', 'wird lassen', 'werden lassen', 'werdet lassen', 'werden lassen'] },
      subjunctive: { forms: ['ließe', 'ließest', 'ließe', 'ließen', 'ließet', 'ließen'] }
    }
  }
];

export const germanConjugation: ConjugationConfig = {
  supported: true,
  tenseLabels: {
    present: 'Präsens (Present)',
    preterite: 'Präteritum (Simple Past)',
    presentPerfect: 'Perfekt (Conversational Past)',
    pluperfect: 'Plusquamperfekt (Past Perfect)',
    future: 'Futur I (Future)',
    subjunctive: 'Konjunktiv II (Subjunctive)'
  },
  pronounsByDialect: {
    'de-DE': ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie']
  },
  verbs: VERBS
};

export const germanGrammarDrills: GrammarDrillModule[] = expandGermanGrammarDrills([
  {
    id: 'de-gd-cases',
    title: 'Der, Die, Das & Accusative',
    subtitle: 'Spot masculine direct objects (der → den, ein → einen)',
    level: 'A1',
    cheatSheet: {
      title: 'Accusative Quick Rule',
      points: [
        'Only masculine changes in the accusative: der → den, ein → einen, kein → keinen.',
        'Feminine (die / eine), neuter (das / ein), and plural (die) stay unchanged.',
        'Use accusative for the direct object of action verbs like haben, kaufen, sehen, brauchen.'
      ]
    },
    questions: [
      { id: 'dq1', prompt: 'Ich habe ___ Hund. (der Hund)', options: ['ein', 'eine', 'einen', 'einem'], correctIndex: 2, explanation: 'Hund is masculine direct object → einen.' },
      { id: 'dq2', prompt: 'Wir trinken ___ Wasser. (das Wasser)', options: ['der', 'den', 'das', 'dem'], correctIndex: 2, explanation: 'Neuter das stays das in the accusative.' },
      { id: 'dq3', prompt: 'Sie liest ___ Buch. (das Buch)', options: ['ein', 'eine', 'einen', 'einem'], correctIndex: 0, explanation: 'Neuter ein stays ein in the accusative.' },
      { id: 'dq4', prompt: 'Er kauft ___ Mantel. (der Mantel)', options: ['der', 'den', 'dem', 'des'], correctIndex: 1, explanation: 'Masculine direct object der → den.' },
      { id: 'dq5', prompt: 'Ich sehe ___ Freundin im Café. (die Freundin)', options: ['meinen', 'meine', 'mein', 'meinem'], correctIndex: 1, explanation: 'Feminine meine stays meine in the accusative.' },
      { id: 'dq6', prompt: 'Brauchst du ___ Schlüssel? (der Schlüssel)', options: ['der', 'das', 'den', 'dem'], correctIndex: 2, explanation: 'brauchen takes accusative; masculine der → den.' }
    ]
  },
  {
    id: 'de-gd-perfekt',
    title: 'Perfekt: Haben vs. Sein',
    subtitle: 'Master conversational past auxiliaries and irregular participles',
    level: 'A2',
    cheatSheet: {
      title: 'When to Use Sein vs. Haben',
      points: [
        'Use sein for motion from A to B (gehen, fahren, fliegen, laufen) and change of state (aufwachen, einschlafen, sterben, werden), plus sein and bleiben.',
        'Use haben for transitive verbs (with a direct object), reflexive verbs, and most other verbs.',
        'Inseparable prefixes (be-, ver-, er-, ent-) and -ieren verbs never add ge-.'
      ]
    },
    questions: [
      { id: 'dq-p1', prompt: 'Gestern ___ ich mit dem ICE nach Hamburg gefahren.', options: ['habe', 'bin', 'war', 'werde'], correctIndex: 1, explanation: 'fahren (motion from A to B) uses sein → bin gefahren.' },
      { id: 'dq-p2', prompt: 'Wir ___ das ganze Wochenende zu Hause geblieben.', options: ['haben', 'sind', 'waren', 'hatten'], correctIndex: 1, explanation: 'bleiben is one of the classic sein verbs → sind geblieben.' },
      { id: 'dq-p3', prompt: 'Sie hat das Dokument sofort ___. (unterschreiben)', options: ['geunterschrieben', 'unterschrieben', 'unterschriebt', 'geunterschreibt'], correctIndex: 1, explanation: 'unter- here is inseparable, so no ge- prefix: unterschrieben.' },
      { id: 'dq-p4', prompt: 'Er hat in Wien Medizin ___. (studieren)', options: ['gestudiert', 'studiert', 'studierte', 'gestudieren'], correctIndex: 1, explanation: 'Verbs ending in -ieren never take ge-: studiert.' },
      { id: 'dq-p5', prompt: 'Um sechs Uhr ___ der Wecker geklingelt, und ich ___ sofort aufgewacht.', options: ['hat / bin', 'ist / habe', 'hat / habe', 'ist / bin'], correctIndex: 0, explanation: 'klingeln uses haben; aufwachen (change of state) uses sein.' },
      { id: 'dq-p6', prompt: 'Ich ___ mir heute Morgen die Zähne geputzt.', options: ['bin', 'habe', 'war', 'werde'], correctIndex: 1, explanation: 'All reflexive verbs take haben in the Perfekt.' }
    ]
  },
  {
    id: 'de-gd-wechsel',
    title: 'Two-Way Prepositions (Wechselpräpositionen)',
    subtitle: 'Wo? (Dative location) vs. Wohin? (Accusative direction)',
    level: 'A2',
    cheatSheet: {
      title: 'The 9 Two-Way Prepositions',
      points: [
        'an, auf, hinter, in, neben, über, unter, vor, zwischen.',
        'Static location (Wo? — stehen, liegen, sitzen, hängen) → Dative (dem/der/den + -n).',
        'Movement / placement (Wohin? — stellen, legen, setzen, hängen) → Accusative (den/die/das).'
      ]
    },
    questions: [
      { id: 'dq-w1', prompt: 'Ich stelle die Tasse auf ___ Tisch. (der Tisch)', options: ['dem', 'den', 'der', 'des'], correctIndex: 1, explanation: 'stellen = placement (Wohin?) → accusative masculine den.' },
      { id: 'dq-w2', prompt: 'Die Tasse steht schon auf ___ Tisch. (der Tisch)', options: ['dem', 'den', 'der', 'das'], correctIndex: 0, explanation: 'stehen = static location (Wo?) → dative masculine dem.' },
      { id: 'dq-w3', prompt: 'Wir gehen heute Abend in ___ Kino. (das Kino)', options: ['dem', 'das', 'den', 'der'], correctIndex: 1, explanation: 'gehen in = motion into (Wohin?) → accusative neuter das (often contracted to ins).' },
      { id: 'dq-w4', prompt: 'Das Bild hängt an ___ Wand. (die Wand)', options: ['die', 'der', 'dem', 'den'], correctIndex: 1, explanation: 'Static hanging (Wo?) → dative feminine der.' },
      { id: 'dq-w5', prompt: 'Die Katze springt unter ___ Sofa. (das Sofa)', options: ['dem', 'das', 'den', 'der'], correctIndex: 1, explanation: 'springen unter = direction (Wohin?) → accusative neuter das.' },
      { id: 'dq-w6', prompt: 'Zwischen ___ Häusern gibt es einen kleinen Garten. (die Häuser, pl.)', options: ['die', 'der', 'den', 'dem'], correctIndex: 2, explanation: 'Static location in dative plural → den (+ -n on noun: Häusern).' }
    ]
  },
  {
    id: 'de-gd-nebensatz',
    title: 'Word Order & Connectors',
    subtitle: 'Coordinating (0), Adverbial (V2), and Subordinating (Verb-Final)',
    level: 'B1',
    cheatSheet: {
      title: 'Three Connector Families',
      points: [
        'Position 0 (und, aber, oder, denn, sondern): normal V2 word order follows.',
        'Adverbial connectors (deshalb, trotzdem, dann, außerdem): occupy Position 1, so the verb comes immediately next (inversion).',
        'Subordinating conjunctions (weil, dass, obwohl, wenn, als, während): kick the conjugated verb to the end.'
      ]
    },
    questions: [
      { id: 'dq-n1', prompt: 'Es regnet stark, ___ gehen wir spazieren.', options: ['obwohl', 'trotzdem', 'aber', 'weil'], correctIndex: 1, explanation: 'The verb "gehen" is right after the connector (inversion) → adverbial "trotzdem".' },
      { id: 'dq-n2', prompt: 'Ich lerne Deutsch, ___ ich in Zürich arbeiten möchte.', options: ['denn', 'deshalb', 'weil', 'aber'], correctIndex: 2, explanation: 'The verb "möchte" is at the very end → subordinating conjunction "weil".' },
      { id: 'dq-n3', prompt: 'Er hat wenig Zeit, ___ er hilft uns immer.', options: ['obwohl', 'trotzdem', 'aber', 'weil'], correctIndex: 2, explanation: 'Normal subject-verb order ("er hilft") follows Position-0 "aber".' },
      { id: 'dq-n4', prompt: '___ ich ein Kind war, lebten wir in Salzburg.', options: ['Wenn', 'Als', 'Wann', 'Ob'], correctIndex: 1, explanation: 'Use "als" for a single completed era or event in the past.' },
      { id: 'dq-n5', prompt: 'Sie fragte, ___ der Zug pünktlich ankommt.', options: ['wenn', 'dass', 'ob', 'weil'], correctIndex: 2, explanation: 'Indirect yes/no questions always use "ob" (whether/if).' },
      { id: 'dq-n6', prompt: 'Wir fahren früh los, ___ wir nicht im Stau stehen.', options: ['damit', 'um', 'weil', 'trotzdem'], correctIndex: 0, explanation: '"damit" introduces a full purpose clause with a finite verb at the end.' }
    ]
  },
  {
    id: 'de-gd-passiv',
    title: 'Passive Voice (Vorgangspassiv & Zustandspassiv)',
    subtitle: 'Distinguish ongoing processes (werden) from resulting states (sein)',
    level: 'B1',
    cheatSheet: {
      title: 'Building the German Passive',
      points: [
        'Process passive (Vorgangspassiv): werden + Partizip II (Die Brücke wird gebaut).',
        'Past process passive: wurden + Partizip II, or sein + Partizip II + worden (ist gebaut worden).',
        'State passive (Zustandspassiv): sein + Partizip II (Das Geschäft ist geschlossen).',
        'Agent: von + dative (person/institution), durch + accusative (means/cause).'
      ]
    },
    questions: [
      { id: 'dq-pa1', prompt: 'Das historische Rathaus ___ gerade renoviert.', options: ['ist', 'wird', 'hat', 'wurde'], correctIndex: 1, explanation: '"gerade" signals an ongoing process → present Vorgangspassiv: wird renoviert.' },
      { id: 'dq-pa2', prompt: 'Die neue U-Bahn-Linie ist letztes Jahr eröffnet ___.', options: ['geworden', 'worden', 'werden', 'wurde'], correctIndex: 1, explanation: 'In the Perfekt passive, the participle of werden drops ge- → worden.' },
      { id: 'dq-pa3', prompt: 'Komm herein, die Tür ___ schon geöffnet!', options: ['wird', 'ist', 'hat', 'wurde'], correctIndex: 1, explanation: 'Describes the resulting state (already open) → Zustandspassiv: ist geöffnet.' },
      { id: 'dq-pa4', prompt: 'Das Gesetz wurde ___ Parlament verabschiedet.', options: ['vom', 'durch das', 'mit dem', 'bei dem'], correctIndex: 0, explanation: 'An institution acting as agent takes von + dative → vom Parlament.' },
      { id: 'dq-pa5', prompt: 'Hier ___ nicht geraucht werden.', options: ['darf', 'wird', 'ist', 'hat'], correctIndex: 0, explanation: 'Modal passive: modal verb in V2 + Partizip II + werden at the end.' },
      { id: 'dq-pa6', prompt: 'Der Stromausfall wurde ___ einen Blitzschlag verursacht.', options: ['von', 'durch', 'mit', 'aus'], correctIndex: 1, explanation: 'A natural cause or instrument takes durch + accusative.' }
    ]
  },
  {
    id: 'de-gd-konj2',
    title: 'Konjunktiv II: Wishes & Counterfactuals',
    subtitle: 'Present unreal (wäre/hätte/würde) and past regret (hätte gemacht)',
    level: 'B2',
    cheatSheet: {
      title: 'Konjunktiv II Essentials',
      points: [
        'Use direct forms for sein (wäre), haben (hätte), modals (könnte, müsste, dürfte, sollte), and a few high-frequency verbs (gäbe, wüsste, käme).',
        'Use würde + Infinitiv for regular and most other verbs.',
        'Past unreal: hätte/wäre + Partizip II (Wenn ich das gewusst hätte, wäre ich früher gekommen).'
      ]
    },
    questions: [
      { id: 'dq-k1', prompt: 'Wenn ich mehr Zeit ___, würde ich öfter in die Alpen fahren.', options: ['habe', 'hatte', 'hätte', 'haben würde'], correctIndex: 2, explanation: 'Unreal present wish with haben uses direct Konjunktiv II: hätte.' },
      { id: 'dq-k2', prompt: 'Wenn wir den Zug nicht verpasst hätten, ___ wir pünktlich angekommen.', options: ['hätten', 'wären', 'würden', 'waren'], correctIndex: 1, explanation: 'ankommen uses sein, so past Konjunktiv II takes wären + angekommen.' },
      { id: 'dq-k3', prompt: 'Er spricht so, als ___ er alles selbst erlebt.', options: ['hat', 'hätte', 'hatte', 'haben'], correctIndex: 1, explanation: 'als + inverted Konjunktiv II ("as if he had...") → als hätte er...' },
      { id: 'dq-k4', prompt: 'An deiner Stelle ___ ich das Angebot annehmen.', options: ['werde', 'würde', 'wäre', 'hätte'], correctIndex: 1, explanation: '"An deiner Stelle würde ich..." is the idiomatic advice frame.' },
      { id: 'dq-k5', prompt: 'Ich wünschte, es ___ nicht so kalt heute.', options: ['ist', 'war', 'wäre', 'würde'], correctIndex: 2, explanation: 'sein uses direct Konjunktiv II: wäre.' },
      { id: 'dq-k6', prompt: '___ ich nur früher losgegangen!', options: ['Hätte', 'Wäre', 'Würde', 'Bin'], correctIndex: 1, explanation: 'losgehen takes sein; verb-first exclamation expresses regret: Wäre ich nur...!' }
    ]
  },
  {
    id: 'de-gd-particles',
    title: 'Modal Particles (Modalpartikeln)',
    subtitle: 'Master doch, mal, ja, eben, halt, denn, and schon for natural tone',
    level: 'B2',
    cheatSheet: {
      title: 'Pragmatic Flavor in Spoken German',
      points: [
        'doch: reminds listener of shared knowledge or softens an imperative ("Komm doch rein!").',
        'mal: makes requests casual and low-effort ("Schau mal!").',
        'ja: marks surprise or shared obviousness ("Das ist ja fantastisch!").',
        'denn: makes questions warmer and more engaged ("Wo wohnst du denn?").',
        'halt / eben: resignation or matter-of-fact acceptance ("Das ist halt so.").'
      ]
    },
    questions: [
      { id: 'dq-m1', prompt: 'Warm, friendly question: "Wie heißt du ___ eigentlich?"', options: ['denn', 'doch', 'halt', 'schon'], correctIndex: 0, explanation: 'denn turns a blunt question into a warm, interested one.' },
      { id: 'dq-m2', prompt: 'Softening a quick favor: "Kannst du ___ kurz das Fenster öffnen?"', options: ['mal', 'denn', 'etwa', 'ja'], correctIndex: 0, explanation: 'mal signals "just for a moment / no big deal".' },
      { id: 'dq-m3', prompt: 'Expressing pleasant surprise: "Du sprichst ___ fließend Deutsch!"', options: ['denn', 'ja', 'etwa', 'bloß'], correctIndex: 1, explanation: 'Unstressed "ja" conveys genuine surprise or admiration.' },
      { id: 'dq-m4', prompt: 'Reminding someone of what they already know: "Ich habe es dir ___ gestern gesagt."', options: ['denn', 'doch', 'mal', 'etwa'], correctIndex: 1, explanation: 'doch appeals to shared knowledge ("I told you yesterday, remember!").' },
      { id: 'dq-m5', prompt: 'Accepting an unchangeable fact: "In Hamburg regnet es im November ___ oft."', options: ['etwa', 'denn', 'halt', 'bloß'], correctIndex: 2, explanation: 'halt (and eben) express pragmatic acceptance ("that’s just how it is").' },
      { id: 'dq-m6', prompt: 'Incredulous yes/no question: "Willst du ___ bei diesem Sturm radeln?"', options: ['etwa', 'schon', 'halt', 'mal'], correctIndex: 0, explanation: 'etwa in questions signals disbelief ("You’re not seriously planning to...").' }
    ]
  },
  {
    id: 'de-gd-konj1',
    title: 'Konjunktiv I: Indirect Speech',
    subtitle: 'Report news, statements, and academic claims with journalistic neutrality',
    level: 'C1',
    cheatSheet: {
      title: 'Konjunktiv I Formation & Fallback',
      points: [
        'Take the infinitive stem + -e, -est, -e, -en, -et, -en (er sage, sie habe, es gebe). Exception: sein → sei / seien.',
        'If Konjunktiv I is identical to Indicative (e.g. sie haben, ich gehe), fall back to Konjunktiv II (sie hätten, ich ginge).',
        'Past indirect speech uses sei/habe + Partizip II (er habe gesagt, sie sei gefahren).'
      ]
    },
    questions: [
      { id: 'dq-c1', prompt: 'Der Sprecher betonte, die Lage ___ unter Kontrolle. (sein)', options: ['ist', 'sei', 'war', 'wäre'], correctIndex: 1, explanation: '3rd-person singular Konjunktiv I of sein is sei.' },
      { id: 'dq-c2', prompt: 'Die Zeugin gab an, sie ___ den Mann nicht erkannt. (haben)', options: ['hat', 'habe', 'hatte', 'hatten'], correctIndex: 1, explanation: 'Konjunktiv I past uses habe + Partizip II: sie habe... erkannt.' },
      { id: 'dq-c3', prompt: 'Die Forscher erklärten, sie ___ weitere Daten auswerten müssen. (werden, 3pl fallback)', options: ['werden', 'würden', 'wurden', 'werde'], correctIndex: 1, explanation: '3pl Konjunktiv I "werden" equals Indicative, so formal German falls back to Konjunktiv II "würden".' },
      { id: 'dq-c4', prompt: 'Laut Bericht ___ es bislang keine Verletzten. (geben)', options: ['gibt', 'gebe', 'gab', 'gäbe'], correctIndex: 1, explanation: '3sg Konjunktiv I of geben is gebe (distinct from indicative gibt).' },
      { id: 'dq-c5', prompt: 'Er behauptete, er ___ nichts von dem Plan gewusst. (haben)', options: ['hat', 'habe', 'hatte', 'würde'], correctIndex: 1, explanation: 'Neutral reporting of a past claim: er habe... gewusst.' },
      { id: 'dq-c6', prompt: 'Die Kommission teilte mit, man ___ den Entwurf noch einmal prüfen. (wollen)', options: ['will', 'wolle', 'wollte', 'wollten'], correctIndex: 1, explanation: '3sg Konjunktiv I of wollen is wolle.' }
    ]
  },
  {
    id: 'de-gd-nominal',
    title: 'Nominalstil & Funktionsverbgefüge',
    subtitle: 'Elevate prose for executive, legal, and academic German',
    level: 'C2',
    cheatSheet: {
      title: 'Formal Register Architecture',
      points: [
        'Funktionsverbgefüge pair a bleached verb with a prepositional noun phrase: eine Entscheidung treffen, in Frage stellen, zur Verfügung stehen.',
        'Nominalization condenses subordinate clauses into genitive/prepositional phrases: "weil die Kosten steigen" → "infolge steigender Kosten".',
        'Extended participial attributes pack passive/active modifiers before the noun.'
      ]
    },
    questions: [
      { id: 'dq-f1', prompt: 'Die Behörde hat den Antrag bereits ___ genommen.', options: ['zur Kenntnis', 'in Kenntnis', 'auf Kenntnis', 'mit Kenntnis'], correctIndex: 0, explanation: '"etwas zur Kenntnis nehmen" = to take note of / acknowledge formally.' },
      { id: 'dq-f2', prompt: 'Der neue Tarifvertrag tritt am ersten Januar ___.', options: ['in Kraft', 'zur Kraft', 'unter Kraft', 'an Kraft'], correctIndex: 0, explanation: '"in Kraft treten" = to enter into force.' },
      { id: 'dq-f3', prompt: 'Nominalize "obwohl die Finanzierung unklar ist": "___ der unklaren Finanzierung..."', options: ['Infolge', 'Ungeachtet', 'Zwecks', 'Anhand'], correctIndex: 1, explanation: '"Ungeachtet + Genitiv" = regardless of / notwithstanding.' },
      { id: 'dq-f4', prompt: 'Diese Hypothese wurde von mehreren Fachleuten ___.', options: ['in Frage gestellt', 'zur Frage gemacht', 'auf Frage gebracht', 'in Frage genommen'], correctIndex: 0, explanation: '"etwas in Frage stellen" = to call something into question.' },
      { id: 'dq-f5', prompt: 'Das Archiv stellt der Forschung alle Akten ___.', options: ['zur Verfügung', 'in Verfügung', 'auf Verfügung', 'unter Verfügung'], correctIndex: 0, explanation: '"jemandem etwas zur Verfügung stellen" = to make available to someone.' },
      { id: 'dq-f6', prompt: 'Select the accurate participial phrase: "Die ___ Reformen zeigen erste Wirkung."', options: ['vor zwei Jahren eingeleiteten', 'vor zwei Jahren einleitenden', 'eingeleiteten vor zwei Jahren', 'vor zwei Jahren eingeleitet'], correctIndex: 0, explanation: 'Completed passive modifier: article + modifiers + Partizip II with weak plural ending -en.' }
    ]
  }
]);

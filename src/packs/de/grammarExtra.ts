import { GrammarDrillModule, GrammarQuestion } from '../../types';

/**
 * 6 additional questions for each of the 9 existing German grammar drill modules
 * (expanding each module from 6 -> 12 questions while preserving every existing ID).
 */
export const DE_EXTRA_QUESTIONS_BY_MODULE: Record<string, GrammarQuestion[]> = {
  'de-gd-cases': [
    { id: 'dq-c7', prompt: 'Ich trinke jeden Morgen ___ heißen Kaffee. (der Kaffee)', options: ['ein', 'einen', 'einem', 'einer'], correctIndex: 1, explanation: 'trinken takes the accusative; masculine ein → einen.' },
    { id: 'dq-c8', prompt: 'Welcher Artikel gehört zu "Freiheit"?', options: ['der', 'die', 'das', 'den'], correctIndex: 1, explanation: 'All nouns ending in -heit or -keit are feminine → die Freiheit.' },
    { id: 'dq-c9', prompt: 'Wir kaufen ___ neues Auto. (das Auto)', options: ['einen', 'eine', 'ein', 'einem'], correctIndex: 2, explanation: 'Neuter accusative stays ein: ein neues Auto.' },
    { id: 'dq-c10', prompt: 'Es gibt hier ___ großen Supermarkt. (kein Supermarkt, m.)', options: ['kein', 'keinen', 'keine', 'keinem'], correctIndex: 1, explanation: '"Es gibt" ALWAYS takes the accusative; masculine kein → keinen.' },
    { id: 'dq-c11', prompt: 'Hast du ___ neuen Film schon gesehen? (der Film)', options: ['der', 'den', 'dem', 'das'], correctIndex: 1, explanation: 'sehen takes a direct object (accusative); der Film → den Film.' },
    { id: 'dq-c12', prompt: 'Welcher Artikel gehört zu "Mädchen"?', options: ['der', 'die', 'das', 'den'], correctIndex: 2, explanation: 'All diminutives ending in -chen or -lein are neuter → das Mädchen.' }
  ],
  'de-gd-perfekt': [
    { id: 'dq-p7', prompt: 'Wann ___ der Zug aus Zürich angekommen?', options: ['hat', 'ist', 'war', 'wurde'], correctIndex: 1, explanation: 'ankommen (arrival / change of location) takes sein → ist angekommen.' },
    { id: 'dq-p8', prompt: 'Wir haben gestern Abend im Restaurant ___. (essen)', options: ['geesst', 'gegessen', 'geessen', 'aßen'], correctIndex: 1, explanation: 'essen has an irregular past participle with an extra g: gegessen.' },
    { id: 'dq-p9', prompt: 'Die Kinder ___ im Park sehr schnell gelaufen.', options: ['haben', 'sind', 'waren', 'hatten'], correctIndex: 1, explanation: 'laufen (motion from A to B) uses sein → sind gelaufen.' },
    { id: 'dq-p10', prompt: 'Hast du deine Eltern schon ___? (anrufen)', options: ['geanruft', 'angerufen', 'anrufen', 'angeruft'], correctIndex: 1, explanation: 'Separable verbs insert -ge- between prefix and stem: an + ge + rufen → angerufen.' },
    { id: 'dq-p11', prompt: 'Sie hat das Geschenk sofort ___. (bekommen)', options: ['gebekommen', 'bekommen', 'bekam', 'bekommt'], correctIndex: 1, explanation: 'Inseparable prefix be- never adds ge-: bekommen.' },
    { id: 'dq-p12', prompt: 'Letztes Jahr ___ wir nach Wien umgezogen.', options: ['haben', 'sind', 'wurden', 'hatten'], correctIndex: 1, explanation: 'umziehen (moving residence = change of location) takes sein → sind umgezogen.' }
  ],
  'de-gd-wechsel': [
    { id: 'dq-w7', prompt: 'Die Katze schläft unter ___ Sofa. (das Sofa, Wo?)', options: ['das', 'dem', 'den', 'der'], correctIndex: 1, explanation: 'schlafen describes static location (Wo?) → neuter dative dem Sofa.' },
    { id: 'dq-w8', prompt: 'Ich hänge das Bild an ___ Wand. (die Wand, Wohin?)', options: ['der', 'die', 'dem', 'den'], correctIndex: 1, explanation: 'Action of hanging onto a wall (Wohin?) → feminine accusative die Wand.' },
    { id: 'dq-w9', prompt: 'Das Bild hängt jetzt an ___ Wand. (die Wand, Wo?)', options: ['die', 'der', 'dem', 'den'], correctIndex: 1, explanation: 'Static position (Wo?) → feminine dative der Wand.' },
    { id: 'dq-w10', prompt: 'Er setzt sich neben ___ Bruder. (sein Bruder, Wohin?)', options: ['seinem', 'seinen', 'seiner', 'sein'], correctIndex: 1, explanation: 'sich setzen = movement into a seated position (Wohin?) → masculine accusative seinen Bruder.' },
    { id: 'dq-w11', prompt: 'Die Apotheke liegt zwischen ___ Bahnhof und ___ Post. (der / die, Wo?)', options: ['dem / der', 'den / die', 'dem / die', 'den / der'], correctIndex: 0, explanation: 'Static location (Wo?) → dative: dem Bahnhof (m.) und der Post (f.).' },
    { id: 'dq-w12', prompt: 'Wir gehen heute Abend in ___ neue Kino. (das Kino, Wohin?)', options: ['dem', 'das', 'der', 'den'], correctIndex: 1, explanation: 'Movement into a place (Wohin?) → neuter accusative in das (ins) neue Kino.' }
  ],
  'de-gd-nebensatz': [
    { id: 'dq-n7', prompt: 'Ich bleibe heute zu Hause, ___ ich leider erkältet bin.', options: ['denn', 'weil', 'aber', 'oder'], correctIndex: 1, explanation: 'The verb "bin" sits at the very end, which requires a subordinating conjunction like weil (not denn).' },
    { id: 'dq-n8', prompt: 'Ich bleibe zu Hause, ___ ich bin leider erkältet.', options: ['weil', 'dass', 'denn', 'obwohl'], correctIndex: 2, explanation: 'Normal V2 word order ("ich bin") follows coordinating conjunctions (ADUSO: aber, denn, und, sondern, oder).' },
    { id: 'dq-n9', prompt: 'Ich weiß nicht, ___ er morgen zur Besprechung kommt.', options: ['wenn', 'ob', 'dass', 'als'], correctIndex: 1, explanation: 'Use "ob" for indirect yes/no questions ("whether / if").' },
    { id: 'dq-n10', prompt: '___ ich ein Kind war, fuhren wir jeden Sommer an die Nordsee.', options: ['Wenn', 'Als', 'Ob', 'Wann'], correctIndex: 1, explanation: 'Use "als" for a single completed era or event in the past.' },
    { id: 'dq-n11', prompt: '___ es draußen regnet, gehen wir trotzdem spazieren.', options: ['Weil', 'Obwohl', 'Damit', 'Sondern'], correctIndex: 1, explanation: 'Obwohl = although (concessive subordinating conjunction).' },
    { id: 'dq-n12', prompt: 'Er lernt fleißig Deutsch, ___ er in München studieren kann.', options: ['um', 'damit', 'denn', 'aber'], correctIndex: 1, explanation: 'damit + conjugated verb at the end expresses purpose ("so that").' }
  ],
  'de-gd-passiv': [
    { id: 'dq-pa7', prompt: 'Präteritum Passiv ("The bridge was built in 1920"):', sentence: 'Die Brücke ___ im Jahr 1920 gebaut.', options: ['wird', 'wurde', 'ist', 'hat'], correctIndex: 1, explanation: 'Simple past Vorgangspassiv uses wurde + Partizip II.' },
    { id: 'dq-pa8', prompt: 'Perfekt Passiv ("The report has already been sent"):', sentence: 'Der Bericht ist bereits abgeschickt ___.', options: ['geworden', 'worden', 'wurde', 'werden'], correctIndex: 1, explanation: 'In Perfekt Passiv, the past participle of werden drops ge-: worden.' },
    { id: 'dq-pa9', prompt: 'Zustandspassiv (resulting state: "The window is closed"):', sentence: 'Das Fenster ___ fest geschlossen.', options: ['wird', 'ist', 'hat', 'wurde'], correctIndex: 1, explanation: 'Zustandspassiv (sein + Partizip II) describes a completed state.' },
    { id: 'dq-pa10', prompt: 'Passive with modal verb ("The form must be signed"):', sentence: 'Das Formular muss bis Freitag ___ werden.', options: ['unterschreiben', 'unterschrieben', 'unterschrieb', 'unterschreibt'], correctIndex: 1, explanation: 'Modal + Partizip II + werden: muss unterschrieben werden.' },
    { id: 'dq-pa11', prompt: 'Agent preposition in passive ("by the doctor"):', sentence: 'Der Patient wird ___ der Ärztin untersucht.', options: ['durch', 'von', 'mit', 'bei'], correctIndex: 1, explanation: 'Use "von + Dative" for a person or institution acting as the agent.' },
    { id: 'dq-pa12', prompt: 'Means/instrument preposition in passive ("through an error"):', sentence: 'Die Verzögerung wurde ___ einen technischen Fehler verursacht.', options: ['von', 'durch', 'bei', 'aus'], correctIndex: 1, explanation: 'Use "durch + Accusative" for an impersonal cause, means, or instrument.' }
  ],
  'de-gd-konj2': [
    { id: 'dq-k7', prompt: 'Polite request ("Could you please help me?"):', sentence: '___ Sie mir bitte kurz helfen?', options: ['Können', 'Könnten', 'Konnten', 'Kennen'], correctIndex: 1, explanation: 'Konjunktiv II of können (könnten) makes requests warm and polite.' },
    { id: 'dq-k8', prompt: 'Counterfactual wish ("If only I had more time!"):', sentence: 'Wenn ich doch nur mehr Zeit ___!', options: ['habe', 'hatte', 'hätte', 'haben'], correctIndex: 2, explanation: 'Konjunktiv II of haben is hätte.' },
    { id: 'dq-k9', prompt: 'Hypothetical state ("If I were you, I would accept"):', sentence: 'Wenn ich an deiner Stelle ___, würde ich das Angebot annehmen.', options: ['bin', 'war', 'wäre', 'sei'], correctIndex: 2, explanation: 'Konjunktiv II of sein is wäre.' },
    { id: 'dq-k10', prompt: 'Past counterfactual ("We would have arrived earlier"):', sentence: 'Ohne den Stau ___ wir früher angekommen.', options: ['hätten', 'wären', 'würden', 'waren'], correctIndex: 1, explanation: 'ankommen takes sein, so Past Konjunktiv II uses wären + Partizip II.' },
    { id: 'dq-k11', prompt: 'Past counterfactual with haben ("He would have known that"):', sentence: 'Er ___ das sicher sofort gewusst.', options: ['wäre', 'hätte', 'würde', 'hatte'], correctIndex: 1, explanation: 'wissen takes haben → hätte gewusst.' },
    { id: 'dq-k12', prompt: 'Polite advice ("You should rest today"):', sentence: 'Du ___ dich heute wirklich ausruhen.', options: ['sollst', 'solltest', 'wolltest', 'musstest'], correctIndex: 1, explanation: 'solltest (Konjunktiv II of sollen) softens advice to "should / ought to".' }
  ],
  'de-gd-particles': [
    { id: 'dq-m7', prompt: 'Friendly invitation ("Come on in!"):', sentence: 'Komm ___ herein!', options: ['doch', 'bloß', 'halt', 'etwa'], correctIndex: 0, explanation: 'doch turns a bare imperative into a warm, encouraging invitation.' },
    { id: 'dq-m8', prompt: 'Resigned acceptance ("That’s just the way it is"):', sentence: 'Das ist ___ nun einmal so.', options: ['etwa', 'halt', 'denn', 'ruhig'], correctIndex: 1, explanation: 'halt (or eben) signals calm acceptance of an unchangeable fact.' },
    { id: 'dq-m9', prompt: 'Shared knowledge ("As you know, Munich is expensive"):', sentence: 'München ist ___ bekanntlich nicht gerade billig.', options: ['ja', 'denn', 'etwa', 'bloß'], correctIndex: 0, explanation: 'ja in statements appeals to knowledge both speakers already share.' },
    { id: 'dq-m10', prompt: 'Reassuring permission ("Feel free to take another piece!"):', sentence: 'Nimm dir ___ noch ein Stück Kuchen!', options: ['ruhig', 'etwa', 'denn', 'wohl'], correctIndex: 0, explanation: 'ruhig in imperatives gives friendly reassurance ("go ahead, feel free").' },
    { id: 'dq-m11', prompt: 'Incredulous yes/no question ("Did you really forget your passport?"):', sentence: 'Hast du ___ deinen Reisepass vergessen?', options: ['etwa', 'ruhig', 'halt', 'ja'], correctIndex: 0, explanation: 'etwa in a question expresses disbelief ("surely you didn’t...").' },
    { id: 'dq-m12', prompt: 'Friendly curiosity in a W-question ("Where do you actually live?"):', sentence: 'Wo wohnst du ___ jetzt?', options: ['ja', 'denn', 'ruhig', 'eben'], correctIndex: 1, explanation: 'denn softens questions and makes them sound genuinely interested.' }
  ],
  'de-gd-konj1': [
    { id: 'dq-k1_7', prompt: 'Indirect speech — 3rd person singular of sein:', sentence: 'Die Sprecherin betonte, die Lage ___ stabil.', options: ['ist', 'sei', 'war', 'wird'], correctIndex: 1, explanation: 'Konjunktiv I of sein (3sg) is sei.' },
    { id: 'dq-k1_8', prompt: 'Indirect speech — 3rd person singular of haben:', sentence: 'Der Minister erklärte, das Land ___ genug Reserven.', options: ['hat', 'habe', 'hatte', 'hätte'], correctIndex: 1, explanation: 'Konjunktiv I of haben (3sg) is habe.' },
    { id: 'dq-k1_9', prompt: 'Indirect speech — 3rd person singular of können:', sentence: 'Er meinte, man ___ das Problem rasch lösen.', options: ['kann', 'könne', 'konnte', 'konnten'], correctIndex: 1, explanation: 'Konjunktiv I of können (3sg) is könne.' },
    { id: 'dq-k1_10', prompt: 'Fallback to Konjunktiv II when Konjunktiv I matches indicative (3pl):', sentence: 'Die Forscher gaben an, sie ___ weitere Daten.', options: ['brauchen', 'bräuchten', 'braucht', 'gebraucht'], correctIndex: 1, explanation: 'Because 3pl Konjunktiv I (brauchen) equals the indicative, news German shifts to Konjunktiv II (bräuchten / würden brauchen).' },
    { id: 'dq-k1_11', prompt: 'Indirect speech in the past ("she had read the report"):', sentence: 'Sie sagte, sie ___ den Bericht bereits gelesen.', options: ['hat', 'habe', 'ist', 'sei'], correctIndex: 1, explanation: 'Past indirect speech uses Konjunktiv I of haben/sein + Partizip II: habe gelesen.' },
    { id: 'dq-k1_12', prompt: 'Indirect speech with motion verb ("he had traveled to Vienna"):', sentence: 'Man berichtete, er ___ am Montag nach Wien gereist.', options: ['habe', 'sei', 'ist', 'war'], correctIndex: 1, explanation: 'reisen takes sein → Konjunktiv I past: sei gereist.' }
  ],
  'de-gd-nominal': [
    { id: 'dq-f7', prompt: 'Funktionsverbgefüge ("to make a decision"):', sentence: 'Der Vorstand muss heute eine Entscheidung ___.', options: ['machen', 'treffen', 'nehmen', 'stellen'], correctIndex: 1, explanation: '"eine Entscheidung treffen" is the standard formal collocation.' },
    { id: 'dq-f8', prompt: 'Funktionsverbgefüge ("to submit an application"):', sentence: 'Bitte ___ Sie den Antrag fristgerecht ___.', options: ['stellen / —', 'nehmen / ab', 'treffen / ein', 'bringen / zu'], correctIndex: 0, explanation: '"einen Antrag stellen" = to file/submit an application.' },
    { id: 'dq-f9', prompt: 'Nominalize "wegen + Genitiv" ("due to the high demand"):', sentence: '___ der hohen Nachfrage werden Zusatzkurse angeboten.', options: ['Infolge', 'Trotz', 'Zwecks', 'Mangels'], correctIndex: 0, explanation: 'Infolge + Genitiv = as a result of / due to.' },
    { id: 'dq-f10', prompt: 'Funktionsverbgefüge ("to come to an agreement"):', sentence: 'Beide Parteien konnten endlich zu einer Einigung ___.', options: ['kommen', 'stellen', 'treffen', 'nehmen'], correctIndex: 0, explanation: '"zu einer Einigung kommen" = to reach an agreement.' },
    { id: 'dq-f11', prompt: 'Formal preposition "for lack of" (+ Genitiv):', sentence: '___ ausreichender Beweise wurde das Verfahren eingestellt.', options: ['Mangels', 'Mittels', 'Anhand', 'Zwecks'], correctIndex: 0, explanation: 'Mangels + Genitiv = for lack of / due to a shortage of.' },
    { id: 'dq-f12', prompt: 'Funktionsverbgefüge ("to take into consideration"):', sentence: 'Bei der Planung ziehen wir alle Risiken ___.', options: ['in Betracht', 'zur Kenntnis', 'in Kraft', 'unter Druck'], correctIndex: 0, explanation: '"etwas in Betracht ziehen" = to take something into consideration.' }
  ]
};

/**
 * 4 new dedicated German Lab grammar drill modules (12 questions each = 48 new questions),
 * bringing German from 9 modules / 54 questions -> 13 modules / 156 questions.
 */
export const DE_NEW_GRAMMAR_MODULES: GrammarDrillModule[] = [
  {
    id: 'de-gd-dative-genitive',
    title: 'Dative & Genitive Cases',
    subtitle: 'Master indirect objects, dative verbs/prepositions, and genitive possession',
    level: 'A2',
    cheatSheet: {
      title: 'Dative & Genitive Quick Reference',
      points: [
        'DATIVE articles: dem (m.), der (f.), dem (n.), den + -n on plural nouns (mit den Freunden).',
        'ALWAYS DATIVE prepositions: aus, außer, bei, mit, nach, seit, von, zu (and gegenüber).',
        'KEY DATIVE VERBS: helfen, danken, gefallen, gehören, schmecken, passen, antworten, glauben.',
        'GENITIVE articles: des (+ -s/-es on m./n. nouns), der (f./pl.). Key prepositions: wegen, trotz, während, statt.'
      ]
    },
    questions: [
      { id: 'dg1', prompt: 'Dative preposition mit ("with my brother"):', sentence: 'Ich fahre morgen mit ___ Bruder nach Köln.', options: ['mein', 'meinen', 'meinem', 'meines'], correctIndex: 2, explanation: 'mit always takes dative; masculine mein → meinem.' },
      { id: 'dg2', prompt: 'Dative verb helfen ("Can you help the woman?"):', sentence: 'Kannst du ___ Frau mit dem Koffer helfen?', options: ['die', 'der', 'dem', 'den'], correctIndex: 1, explanation: 'helfen takes a dative object; feminine die → der.' },
      { id: 'dg3', prompt: 'Plural dative noun ending ("with the children"):', sentence: 'Die Großeltern spielen gern mit den ___.', options: ['Kinder', 'Kindern', 'Kindes', 'Kind'], correctIndex: 1, explanation: 'In the dative plural, add -n to the noun unless it already ends in -n or -s: den Kindern.' },
      { id: 'dg4', prompt: 'Dative verb gefallen ("I like the movie"):', sentence: 'Der neue Film gefällt ___ sehr gut.', options: ['mich', 'mir', 'ich', 'mein'], correctIndex: 1, explanation: 'gefallen takes a dative experiencer: mir (literally "pleases to me").' },
      { id: 'dg5', prompt: 'Dative preposition seit ("for two years"):', sentence: 'Wir wohnen seit ___ Jahren in dieser Stadt.', options: ['zwei', 'zweien', 'zwei dem', 'zwei den'], correctIndex: 0, explanation: 'Numbers like zwei stay uninflected, while the plural noun takes -n: seit zwei Jahren.' },
      { id: 'dg6', prompt: 'Indirect object + direct object ("I give my friend a book"):', sentence: 'Ich schenke ___ Freund ein spannendes Buch.', options: ['mein', 'meinen', 'meinem', 'meines'], correctIndex: 2, explanation: 'The recipient (indirect object) takes dative: meinem Freund.' },
      { id: 'dg7', prompt: 'Genitive possession ("the doctor’s office"):', sentence: 'Die Praxis ___ Arztes liegt im zweiten Stock.', options: ['der', 'den', 'dem', 'des'], correctIndex: 3, explanation: 'Masculine genitive takes des + -(e)s on the noun: des Arztes.' },
      { id: 'dg8', prompt: 'Genitive preposition trotz ("despite the rain"):', sentence: 'Trotz ___ starken Regens gingen wir wandern.', options: ['der', 'den', 'dem', 'des'], correctIndex: 3, explanation: 'trotz takes genitive: trotz des starken Regens.' },
      { id: 'dg9', prompt: 'Genitive preposition während ("during the meeting"):', sentence: 'Während ___ Besprechung bleiben alle Handys stumm.', options: ['die', 'der', 'dem', 'des'], correctIndex: 1, explanation: 'Feminine genitive article is der: während der Besprechung.' },
      { id: 'dg10', prompt: 'Genitive preposition wegen ("because of the weather"):', sentence: 'Wegen ___ schlechten Wetters fiel das Konzert aus.', options: ['das', 'dem', 'des', 'der'], correctIndex: 2, explanation: 'Neuter genitive takes des + -s: wegen des schlechten Wetters.' },
      { id: 'dg11', prompt: 'Dative verb gehören ("This umbrella belongs to my sister"):', sentence: 'Dieser Regenschirm gehört ___ Schwester.', options: ['meine', 'meiner', 'meinem', 'meinen'], correctIndex: 1, explanation: 'gehören takes dative; feminine meine → meiner.' },
      { id: 'dg12', prompt: 'Genitive preposition statt ("instead of a car"):', sentence: 'Statt ___ Autos kaufte sie ein hochwertiges Fahrrad.', options: ['ein', 'einem', 'einen', 'eines'], correctIndex: 3, explanation: 'Neuter genitive of ein is eines (+ -s on Auto): statt eines Autos.' }
    ]
  },
  {
    id: 'de-gd-adjectives',
    title: 'Adjective Endings (Strong, Weak & Mixed)',
    subtitle: 'Pick -e, -en, -er, -es cleanly after der/ein or with no article',
    level: 'B1',
    cheatSheet: {
      title: 'The 3-Rule Shortcut for German Adjective Endings',
      points: [
        'WEAK (after der/die/das/dieser/jeder): The article already shows gender/case! Use -e in the 5 "pistol" slots (Nom. m./f./n. and Acc. f./n.) and -en EVERYWHERE else.',
        'MIXED (after ein/kein/mein): Same as weak, EXCEPT where ein has no ending (Nom. m. → -er, Nom./Acc. n. → -es): ein alter Freund, ein kleines Haus.',
        'STRONG (no article at all): The adjective itself carries the der-article ending! (kaltes Wasser, frischer Kaffee, gute Musik, mit heißem Tee).'
      ]
    },
    questions: [
      { id: 'da1', prompt: 'Weak nominative masculine ("the old tree"):', sentence: 'Der alt___ Baum steht mitten im Hof.', options: ['-e', '-er', '-en', '-es'], correctIndex: 0, explanation: 'After der (which already shows masc. nom.), the adjective takes weak -e: der alte Baum.' },
      { id: 'da2', prompt: 'Mixed nominative masculine ("an old tree"):', sentence: 'Ein alt___ Baum spendet im Sommer Schatten.', options: ['-e', '-er', '-en', '-es'], correctIndex: 1, explanation: 'ein lacks a masculine marker, so the adjective supplies -er: ein alter Baum.' },
      { id: 'da3', prompt: 'Weak accusative masculine ("I see the new colleague"):', sentence: 'Ich sehe den neu___ Kollegen drüben.', options: ['-e', '-er', '-en', '-es'], correctIndex: 2, explanation: 'Accusative masculine ALWAYS ends in -en: den neuen Kollegen.' },
      { id: 'da4', prompt: 'Mixed nominative neuter ("a small café"):', sentence: 'Das ist ein klein___ Café mit gutem Kuchen.', options: ['-e', '-er', '-en', '-es'], correctIndex: 3, explanation: 'ein has no neuter marker, so the adjective takes -es: ein kleines Café.' },
      { id: 'da5', prompt: 'Strong neuter without article ("cold water"):', sentence: 'Nach dem Lauf trinke ich gern kalt___ Wasser.', options: ['-e', '-er', '-en', '-es'], correctIndex: 3, explanation: 'With no article, the adjective carries the neuter -es ending: kaltes Wasser.' },
      { id: 'da6', prompt: 'Strong masculine without article ("fresh coffee"):', sentence: 'Morgens duftet es hier nach frisch___ Kaffee. (Dative)', options: ['-er', '-en', '-em', '-es'], correctIndex: 2, explanation: 'No article + masculine dative (nach) → strong ending -em: nach frischem Kaffee.' },
      { id: 'da7', prompt: 'Weak plural nominative ("the friendly neighbors"):', sentence: 'Die freundlich___ Nachbarn haben uns eingeladen.', options: ['-e', '-er', '-en', '-es'], correctIndex: 2, explanation: 'Plural adjectives after der/die/meine/keine ALWAYS take -en: die freundlichen Nachbarn.' },
      { id: 'da8', prompt: 'Strong plural without article ("good friends"):', sentence: 'Gut___ Freunde helfen einander immer.', options: ['-e', '-en', '-er', '-es'], correctIndex: 0, explanation: 'Without an article, nominative plural takes strong -e (mirroring die): Gute Freunde.' },
      { id: 'da9', prompt: 'Weak dative feminine ("in the quiet street"):', sentence: 'Wir wohnen in der ruhig___ Straße hinter dem Park.', options: ['-e', '-er', '-en', '-es'], correctIndex: 2, explanation: 'All dative adjectives after der/die/das/ein/mein take -en: in der ruhigen Straße.' },
      { id: 'da10', prompt: 'Mixed accusative feminine ("a long journey"):', sentence: 'Sie planen eine lang___ Reise durch die Alpen.', options: ['-e', '-er', '-en', '-es'], correctIndex: 0, explanation: 'Accusative feminine after eine takes -e: eine lange Reise.' },
      { id: 'da11', prompt: 'Weak genitive masculine ("the price of the new book"):', sentence: 'Der Preis des neu___ Buches ist fair.', options: ['-e', '-er', '-en', '-es'], correctIndex: 2, explanation: 'After des/eines, genitive adjectives ALWAYS take -en: des neuen Buches.' },
      { id: 'da12', prompt: 'Strong feminine without article ("warm soup"):', sentence: 'Im Winter schmeckt warm___ Suppe besonders gut.', options: ['-e', '-er', '-en', '-es'], correctIndex: 0, explanation: 'Nominative feminine without an article mirrors die → -e: warme Suppe.' }
    ]
  },
  {
    id: 'de-gd-prefixes',
    title: 'Separable & Inseparable Prefix Verbs',
    subtitle: 'Know when prefixes split to the end, where -ge- goes, and how meaning shifts',
    level: 'B1',
    cheatSheet: {
      title: 'Prefix Rules Made Simple',
      points: [
        'SEPARABLE (stressed): ab-, an-, auf-, aus-, ein-, fern-, mit-, vor-, zu-, zurück-. Present: "Ich rufe dich an." Perfekt: "angerufen". Zu-infinitive: "anzurufen".',
        'INSEPARABLE (unstressed — NEVER split, NEVER add ge-): be-, emp-, ent-, er-, ge-, miss-, ver-, zer-. Present: "Ich verstehe dich." Perfekt: "verstanden".',
        'DUAL PREFIXES (durch-, über-, um-, unter-, wieder-): Stressed = literal & separable (úmfahren = knock over); unstressed = figurative & inseparable (umfáhren = drive around).'
      ]
    },
    questions: [
      { id: 'dp1', prompt: 'Present tense of aufstehen ("I get up at six"):', sentence: 'Ich ___ jeden Werktag um sechs Uhr ___.', options: ['aufstehe / —', 'stehe / auf', 'auf / stehe', 'stehe / aufen'], correctIndex: 1, explanation: 'auf- is separable, so it jumps to the end of the main clause: Ich stehe ... auf.' },
      { id: 'dp2', prompt: 'Present tense of verstehen ("Do you understand this rule?"):', sentence: '___ du diese Grammatikregel?', options: ['Stehst ... ver', 'Verstehst', 'Verstehe', 'Stehst'], correctIndex: 1, explanation: 'ver- is ALWAYS inseparable: Verstehst du...?' },
      { id: 'dp3', prompt: 'Perfekt of einkaufen ("We shopped at the market"):', sentence: 'Wir haben auf dem Wochenmarkt ___.', options: ['geeinkauft', 'eingekauft', 'einkauft', 'gekauft ein'], correctIndex: 1, explanation: 'Separable verbs place -ge- between prefix and stem: ein-ge-kauft.' },
      { id: 'dp4', prompt: 'Perfekt of bezahlen ("She has already paid the bill"):', sentence: 'Sie hat die Rechnung schon ___.', options: ['gebezahlt', 'begezahlt', 'bezahlt', 'bezahlte'], correctIndex: 2, explanation: 'Inseparable prefix be- NEVER takes ge-: bezahlt.' },
      { id: 'dp5', prompt: 'Subordinate clause with separable verb ("because the train departs at 8"):', sentence: 'Wir beeilen uns, weil der Zug um acht Uhr ___.', options: ['fährt ab', 'abfährt', 'ab fährt', 'gefahren ab'], correctIndex: 1, explanation: 'In subordinate clauses (weil, dass, wenn), separable verbs reunite at the end: abfährt!' },
      { id: 'dp6', prompt: 'zu-infinitive of mitkommen ("He forgot to come along"):', sentence: 'Sie hat vor, morgen ins Museum ___.', options: ['zu mitkommen', 'mitzukommen', 'mitkommen zu', 'zukommen mit'], correctIndex: 1, explanation: 'With separable verbs, zu slips inside as one word: mit-zu-kommen.' },
      { id: 'dp7', prompt: 'Modal verb + separable verb ("I have to call him"):', sentence: 'Ich muss ihn heute Abend unbedingt ___.', options: ['rufe an', 'anrufen', 'angerufen', 'anzurufen'], correctIndex: 1, explanation: 'After a modal verb, the infinitive stays intact at the end: anrufen.' },
      { id: 'dp8', prompt: 'Inseparable übersetzen ("translate" — unstressed über-):', sentence: 'Sie ___ den ganzen Artikel ins Deutsche.', options: ['setzt ... über', 'übersetzt', 'übergesetzt', 'setzte ... über'], correctIndex: 1, explanation: 'übersétzen (to translate) is inseparable → Sie übersetzt.' },
      { id: 'dp9', prompt: 'Perfekt of entscheiden ("We decided yesterday"):', sentence: 'Wir haben uns gestern für das Projekt ___.', options: ['geentschieden', 'entschieden', 'entgeschieden', 'entscheidet'], correctIndex: 1, explanation: 'ent- is always inseparable (no ge-): entschieden.' },
      { id: 'dp10', prompt: 'Separable zurückkommen ("When are you coming back?"):', sentence: 'Wann ___ ihr aus dem Urlaub ___?', options: ['zurückkommt / —', 'kommt / zurück', 'kommst / zurück', 'zurück / kommt'], correctIndex: 1, explanation: 'zurück- separates to the end of a main clause: Wann kommt ihr ... zurück?' },
      { id: 'dp11', prompt: 'zu-infinitive of vorbereiten ("It is important to prepare well"):', sentence: 'Es ist wichtig, sich gut ___.', options: ['zu vorbereiten', 'vorzubereiten', 'vorbereiten zu', 'vorgebereitet'], correctIndex: 1, explanation: 'vorbereiten is separable → vor-zu-bereiten.' },
      { id: 'dp12', prompt: 'Dual prefix umfahren ("drive around" the traffic jam — inseparable):', sentence: 'Wir ___ den langen Stau über die Landstraße.', options: ['fahren ... um', 'umfahren', 'umgefahren', 'geumfahren'], correctIndex: 1, explanation: 'umfáhren (inseparable) = to bypass/drive around; úmfahren (separable) = to run over!' }
    ]
  },
  {
    id: 'de-gd-relatives',
    title: 'Relative Clauses (Relativsätze)',
    subtitle: 'Connect ideas smoothly with der/die/das, deren/dessen, and verb-final syntax',
    level: 'B2',
    cheatSheet: {
      title: 'How to Choose the Right Relative Pronoun',
      points: [
        'GENDER & NUMBER come from the antecedent noun in the main clause; CASE comes from the pronoun’s grammatical role inside the relative clause.',
        'Relative pronouns match der/die/das EXCEPT Dative Plural (denen) and Genitive (dessen m./n., deren f./pl.).',
        'A relative clause is ALWAYS set off by commas and sends its conjugated verb to the very end.'
      ]
    },
    questions: [
      { id: 'dr1', prompt: 'Masculine nominative ("the doctor who works here"):', sentence: 'Das ist der Arzt, ___ in unserer Klinik arbeitet.', options: ['den', 'dem', 'der', 'dessen'], correctIndex: 2, explanation: 'Antecedent is masculine (Arzt); inside the clause it is the subject (nominative) → der.' },
      { id: 'dr2', prompt: 'Masculine accusative ("the movie that we saw yesterday"):', sentence: 'Wie heißt der Film, ___ wir gestern gesehen haben?', options: ['der', 'den', 'dem', 'dessen'], correctIndex: 1, explanation: 'Antecedent is masculine (Film); inside the clause it is the direct object of sehen → den.' },
      { id: 'dr3', prompt: 'Feminine dative ("the colleague whom I helped"):', sentence: 'Das ist die Kollegin, ___ ich beim Bericht geholfen habe.', options: ['die', 'der', 'den', 'deren'], correctIndex: 1, explanation: 'helfen takes dative; feminine dative relative pronoun is der.' },
      { id: 'dr4', prompt: 'Plural dative ("the friends with whom we are traveling"):', sentence: 'Das sind die Freunde, mit ___ wir nach Italien fahren.', options: ['die', 'den', 'denen', 'deren'], correctIndex: 2, explanation: 'Dative plural relative pronoun is ALWAYS denen (never den!).' },
      { id: 'dr5', prompt: 'Masculine genitive ("the author whose novel won the prize"):', sentence: 'Wir treffen den Autor, ___ Roman den Preis gewonnen hat.', options: ['der', 'den', 'dessen', 'deren'], correctIndex: 2, explanation: 'Masculine/neuter genitive ("whose") is dessen.' },
      { id: 'dr6', prompt: 'Feminine genitive ("the city whose history fascinates me"):', sentence: 'Wien ist eine Stadt, ___ Geschichte mich fasziniert.', options: ['dessen', 'deren', 'der', 'die'], correctIndex: 1, explanation: 'Feminine/plural genitive ("whose") is deren.' },
      { id: 'dr7', prompt: 'Neuter with preposition ("the house in which I grew up"):', sentence: 'Dort steht das Haus, in ___ ich aufgewachsen bin.', options: ['das', 'dem', 'den', 'dessen'], correctIndex: 1, explanation: 'aufwachsen in (static location, Wo?) takes dative; neuter dative is dem.' },
      { id: 'dr8', prompt: 'Relative pronoun "was" after alles/etwas/nichts:', sentence: 'Alles, ___ er über die Architektur sagte, war faszinierend.', options: ['das', 'was', 'welches', 'wer'], correctIndex: 1, explanation: 'After indefinite pronouns (alles, nichts, etwas, das Beste), always use was.' },
      { id: 'dr9', prompt: 'Relative pronoun "was" referring to an entire clause:', sentence: 'Der Zug kam pünktlich an, ___ uns sehr gefreut hat.', options: ['das', 'was', 'welches', 'dem'], correctIndex: 1, explanation: 'To refer back to a whole preceding clause ("which pleased us"), use was.' },
      { id: 'dr10', prompt: 'Plural accusative ("the books that I ordered"):', sentence: 'Endlich sind die Bücher da, ___ ich letzte Woche bestellt habe.', options: ['denen', 'der', 'die', 'deren'], correctIndex: 2, explanation: 'Plural accusative relative pronoun is die.' },
      { id: 'dr11', prompt: 'Neuter dative with preposition ("the project on which we are working"):', sentence: 'Das ist das Projekt, an ___ wir seit Monaten arbeiten.', options: ['das', 'dem', 'den', 'dessen'], correctIndex: 1, explanation: 'arbeiten an takes dative; neuter dative is dem.' },
      { id: 'dr12', prompt: 'Plural genitive ("the students whose results were outstanding"):', sentence: 'Wir gratulieren den Studierenden, ___ Ergebnisse herausragend waren.', options: ['dessen', 'denen', 'deren', 'die'], correctIndex: 2, explanation: 'Plural genitive ("whose") is deren.' }
    ]
  }
];

export function expandGermanGrammarDrills(base: GrammarDrillModule[]): GrammarDrillModule[] {
  const expanded = base.map((mod) => {
    const extra = DE_EXTRA_QUESTIONS_BY_MODULE[mod.id];
    if (!extra) return mod;
    return { ...mod, questions: [...mod.questions, ...extra] };
  });
  return [...expanded, ...DE_NEW_GRAMMAR_MODULES];
}

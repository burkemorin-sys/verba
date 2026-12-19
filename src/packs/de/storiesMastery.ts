import { Story } from '../../types';
import { LexEntry, makeStory } from './storiesFoundations';
import { ADVANCED_LEX } from './storiesAdvanced';

export const MASTERY_LEX: Record<string, LexEntry> = {
  ...ADVANCED_LEX,
  'tragweite': { lemma: 'Tragweite', pos: 'n. (f.)', en: 'scope / far-reaching implications' },
  'spannungsfeld': { lemma: 'Spannungsfeld', pos: 'n. (n.)', en: 'field of tension' },
  'deutungshoheit': { lemma: 'Deutungshoheit', pos: 'n. (f.)', en: 'interpretive authority' },
  'vorbehaltlich': { lemma: 'vorbehaltlich', pos: 'prep. (+ gen.)', en: 'subject to' },
  'unbeschadet': { lemma: 'unbeschadet', pos: 'prep. (+ gen.)', en: 'without prejudice to' },
  'unverzüglich': { lemma: 'unverzüglich', pos: 'adv.', en: 'without undue delay' },
  'indes': { lemma: 'indes', pos: 'adv.', en: 'however / meanwhile (elevated)' },
  'mithin': { lemma: 'mithin', pos: 'adv.', en: 'consequently / thus (elevated)' },
  'anmutet': { lemma: 'anmuten', pos: 'v.', en: 'seems / strikes one as (literary)' },
  'böte': { lemma: 'bieten', pos: 'v. (konj. II)', en: 'would offer' },
  'stünde': { lemma: 'stehen', pos: 'v. (konj. II)', en: 'would stand / become' },
  'läge': { lemma: 'liegen', pos: 'v. (konj. II)', en: 'would lie' },
  'treffsicherheit': { lemma: 'Treffsicherheit', pos: 'n. (f.)', en: 'precision / sureness of aim' },
  'zeitgeist': { lemma: 'Zeitgeist', pos: 'n. (m.)', en: 'spirit of the age' },
  'erkenntnisgewinn': { lemma: 'Erkenntnisgewinn', pos: 'n. (m.)', en: 'gain in insight' }
};

export const germanC2ExtraStories: Story[] = [
  makeStory('de-st-41', 'C2', 'Im Nebel über dem Bodensee', 'A literary vignette on memory, borderlands, and the slow lifting of autumn mist', 'Literature', 7, [
    { text: 'Kaum hatte sich der frühe Herbstnebel über dem Bodensee gelichtet, zeichneten sich am gegenüberliegenden Ufer die blassen Konturen der Schweizer Berge ab.', english: 'Scarcely had the early autumn mist lifted over Lake Constance when the pale contours of the Swiss mountains emerged on the opposite shore.' },
    { text: 'Am menschenleeren Steg schaukelte ein einzelnes Holzboot, dessen Rumpf vom wiederholten Anprall kleiner Wellen ein gedämpftes Klopfen von sich gab.', english: 'At the deserted jetty rocked a solitary wooden boat whose hull emitted a muffled knocking from the repeated lapping of small waves.' },
    { text: 'Was dem flüchtigen Reisenden bloß wie eine stille Übergangslandschaft anmutet, birgt für den aufmerksamen Beobachter ein feines Geflecht aus Erinnerungen.', english: 'What strikes the fleeting traveler as merely a quiet transitional landscape holds for the attentive observer a delicate weave of memories.' },
    { text: 'Hier, wo drei Länder einander fast geräuschlos berühren, verliert jede scharfe Grenzlinie im morgendlichen Licht ihre Strenge.', english: 'Here, where three countries touch one another almost soundlessly, every sharp borderline loses its severity in the morning light.' },
    { text: 'Erst im Innehalten erschließt sich jene seltene Klarheit, die im Lärm gewohnter Tage allzu leicht untergeht.', english: 'Only in pausing does that rare clarity reveal itself which all too easily vanishes in the noise of ordinary days.' },
    { text: 'Als die erste Fähre ihr tiefes Horn erklingen ließ, kehrte der Alltag zurück — doch etwas von der Stille blieb zurück.', english: 'When the first ferry sounded its deep horn, everyday life returned — yet something of the stillness lingered behind.' }
  ], MASTERY_LEX),
  makeStory('de-st-42', 'C2', 'Des Pudels Kern: Die Kunst der präzisen Übersetzung', 'Why translating literature is less about dictionaries than about rhythm and cultural resonance', 'Essay', 7, [
    { text: 'Wer jemals versucht hat, ein Gedicht oder einen philosophischen Essay ins Deutsche zu übertragen, kennt jenes eigentümliche Zögern vor dem scheinbar passenden Wort.', english: 'Whoever has ever attempted to render a poem or a philosophical essay into German knows that peculiar hesitation before the seemingly fitting word.' },
    { text: 'Denn hinter jedem Ausdruck schwingt ein ganzer Resonanzraum aus Geschichte, Tonfall und unausgesprochenen Bezügen mit.', english: 'For behind every expression resonates an entire chamber of history, tone, and unspoken allusions.' },
    { text: 'Eine allzu wörtliche Wiedergabe zerstört häufig die Musik des Originals, wohingegen eine allzu freie Nachdichtung dessen Kontur verwischt.', english: 'An overly literal rendering often destroys the music of the original, whereas an overly free adaptation blurs its contour.' },
    { text: 'Genau in diesem Spannungsfeld zwischen Treue und Eigenständigkeit liegt, mit Goethe gesprochen, des Pudels Kern.', english: 'Precisely within this field of tension between fidelity and autonomy lies, to speak with Goethe, the heart of the matter.' },
    { text: 'Gelingt der Drahtseilakt, entsteht kein bloßer Abklatsch, sondern ein eigenständiges Kunstwerk, das die Stimme des Autors in neuer Luft atmen lässt.', english: 'When the tightrope walk succeeds, what emerges is no mere copy, but an autonomous work of art that lets the author’s voice breathe in new air.' },
    { text: 'Mithin ist das Übersetzen weit mehr als eine technische Fertigkeit: Es ist die vielleicht aufmerksamste Form des Lesens.', english: 'Consequently, translating is far more than a technical skill: it is perhaps the most attentive form of reading.' }
  ], MASTERY_LEX),
  makeStory('de-st-43', 'C2', 'Vorbehaltlich der Zustimmung: Eine Vertragsverhandlung', 'Navigating legal precision, concessions, and diplomatic nuance in a Frankfurt boardroom', 'Law & Business', 7, [
    { text: 'Nach sechsstündigen Beratungen in Frankfurt schien der geplante Kooperationsvertrag an einer einzigen Haftungsklausel zu scheitern.', english: 'After six hours of deliberations in Frankfurt, the planned cooperation agreement seemed poised to founder on a single liability clause.' },
    { text: 'Die Rechtsabteilung der Gegenseite beharrte darauf, jedwede Gewährleistung erst vorbehaltlich einer umfassenden Nachprüfung anzuerkennen.', english: 'The other side’s legal department insisted on recognizing any warranty only subject to a comprehensive secondary audit.' },
    { text: 'Statt die Verhandlung abzubrechen, hakte die Verhandlungsführerin ruhig ein und schlug eine gestaffelte Übergangsregelung vor.', english: 'Instead of breaking off the negotiation, the lead negotiator chimed in calmly and proposed a tiered transitional arrangement.' },
    { text: 'Gemäß ihrem Entwurf blieben zentrale Schutzrechte unbeschadet erhalten, während operative Fristen pragmatisch entzerrt wurden.', english: 'Pursuant to her draft, core protective rights remained intact without prejudice, while operational deadlines were pragmatically spaced out.' },
    { text: 'Dieser Vorstoß böte beiden Häusern die nötige Planungssicherheit, ohne dass eine Seite ihr Gesicht verlöre, gab der Schlichter zu bedenken.', english: 'This initiative would offer both houses the necessary planning security without either side losing face, the mediator noted.' },
    { text: 'Noch vor Mitternacht wurde das revidierte Dokument paraphiert — ein Lehrstück dafür, dass juristische Schärfe und diplomatisches Geschick einander ergänzen.', english: 'Before midnight the revised document was initialed — a textbook lesson that legal sharpness and diplomatic tact complement one another.' }
  ], MASTERY_LEX),
  makeStory('de-st-44', 'C2', 'Die Wiederentdeckung der Langsamkeit', 'A Feuilleton reflection on attention, acceleration, and intellectual depth', 'Feuilleton', 7, [
    { text: 'Unsere Gegenwart huldigt der Unmittelbarkeit: Nachrichten, Urteile und Reaktionen sollen möglichst unverzüglich erfolgen.', english: 'Our present age pays homage to immediacy: news, judgments, and reactions are expected to follow as instantaneously as possible.' },
    { text: 'Doch je schneller der Takt der Informationsströme wird, desto schmaler gerät mitunter der Raum für gründliches Nachdenken.', english: 'Yet the faster the beat of information streams becomes, the narrower the space for thorough reflection occasionally grows.' },
    { text: 'Es stünde einer aufgeklärten Öffentlichkeit gut zu Gesicht, das bewusste Zögern nicht länger als Schwäche, sondern als Ausweis von Urteilskraft zu begreifen.', english: 'It would reflect well on an enlightened public to regard deliberate hesitation no longer as weakness, but as a hallmark of sound judgment.' },
    { text: 'Nicht jeder erste Impuls trägt weit genug, um einer kritischen Prüfung standzuhalten.', english: 'Not every first impulse carries far enough to withstand critical scrutiny.' },
    { text: 'Wer sich indes die Freiheit nimmt, eine Frage von mehreren Seiten auszuleuchten, gewinnt an Tiefe, wo andere bloß Lautstärke erzeugen.', english: 'Whoever, by contrast, takes the liberty of illuminating a question from several sides gains in depth where others merely generate volume.' },
    { text: 'Langsamkeit bedeutet dabei keineswegs Stillstand, sondern die sorgfältige Wahl der eigenen Geschwindigkeit.', english: 'Slowness here by no means signifies standstill, but rather the careful choice of one’s own pace.' }
  ], MASTERY_LEX),
  makeStory('de-st-45', 'C2', 'Die Bibliothek von Wolfenbüttel', 'Walking among Renaissance manuscripts and Lessing’s Enlightenment legacy', 'History & Ideas', 7, [
    { text: 'In der niedersächsischen Kleinstadt Wolfenbüttel verbirgt sich eine der bedeutendsten historischen Forschungsbibliotheken Europas.', english: 'In the small Lower Saxon town of Wolfenbüttel lies hidden one of Europe’s most significant historic research libraries.' },
    { text: 'Hier wirkte im achtzehnten Jahrhundert Gotthold Ephraim Lessing, der das Haus zu einem lebendigen Laboratorium der Aufklärung machte.', english: 'Here in the eighteenth century worked Gotthold Ephraim Lessing, who turned the house into a living laboratory of the Enlightenment.' },
    { text: 'Hinter schlichten Holzregalen ruhen mittelalterliche Handschriften, frühe Drucke und Briefwechsel, die ganze Epochen erhellen.', english: 'Behind plain wooden shelves rest medieval manuscripts, early prints, and correspondences that illuminate entire epochs.' },
    { text: 'Wer heute einen solchen Band behutsam aufschlägt, spürt unmittelbar, wie fragil und zugleich zäh kulturelles Gedächtnis ist.', english: 'Whoever carefully opens such a volume today immediately senses how fragile and yet resilient cultural memory is.' },
    { text: 'Ohne die kontinuierliche Arbeit von Restauratoren und Philologen läge ein Großteil dieses Wissens längst im Dunkeln.', english: 'Without the continuous work of conservators and philologists, much of this knowledge would long since lie in darkness.' },
    { text: 'Die Bibliothek erinnert daran, dass geistiger Fortschritt stets auf den Schultern jener ruht, die Überlieferung bewahren und neu befragen.', english: 'The library reminds us that intellectual progress always rests on the shoulders of those who preserve tradition and question it anew.' }
  ], MASTERY_LEX),
  makeStory('de-st-46', 'C2', 'Zwischen Ironie und Ernst: Ein Abend im Münchner Kabarett', 'How sharp German political satire dissects bureaucracy and pomposity', 'Satire & Arts', 7, [
    { text: 'In einem kleinen Kellergewölbe unweit des Münchner Gärtnerplatzes herrscht noch vor dem ersten Satz erwartungsvolle Spannung.', english: 'In a small vaulted cellar not far from Munich’s Gärtnerplatz, expectant tension reigns even before the first sentence.' },
    { text: 'Die Kabarettistin betritt die Bühne ohne großes Pathos, rückt ihre Brille zurecht und zerlegt mit trockener Eleganz den jüngsten Verwaltungsbericht.', english: 'The cabaret artist steps onto the stage without grand pathos, adjusts her glasses, and dissects the latest administrative report with dry elegance.' },
    { text: 'Mit feinem Gespür für sprachliche Leerformeln entlarvt sie, wie manch ehrgeiziges Reformpaket die Lage lediglich verschlimmbessert habe.', english: 'With a keen ear for linguistic clichés, she exposes how many an ambitious reform package had merely made matters worse while claiming to improve them.' },
    { text: 'Das Publikum lacht herzlich — nicht aus bloßer Schadenfreude, sondern weil die Pointe eine alltägliche Erfahrung verblüffend treffsicher einfängt.', english: 'The audience laughs heartily — not out of mere gloating, but because the punchline captures an everyday experience with astonishing precision.' },
    { text: 'Gutes Kabarett erschöpft sich eben nicht im schnellen Gag, sondern hält einer Gesellschaft den Spiegel vor, ohne den Respekt vor ihr zu verlieren.', english: 'Good cabaret simply does not exhaust itself in a quick gag, but holds a mirror up to a society without losing respect for it.' },
    { text: 'Wenn am Ende der Applaus verebbt, nehmen die Zuhörer neben Heiterkeit meist auch einen unbequemen Gedanken mit nach Hause.', english: 'When the applause finally fades, listeners usually take home an uncomfortable thought alongside their cheerfulness.' }
  ], MASTERY_LEX),
  makeStory('de-st-47', 'C2', 'Wem gehört die Stadt der Zukunft?', 'A keynote essay on housing, public space, and civic belonging across DACH metropolises', 'Policy & Society', 7, [
    { text: 'In nahezu allen wirtschaftsstarken Metropolen des deutschsprachigen Raums hat sich die Wohnungsfrage zu einem sozialen Prüfstein verdichtet.', english: 'In virtually all economically strong metropolises of the German-speaking world, the housing question has condensed into a social touchstone.' },
    { text: 'Wo Mieten der allgemeinen Einkommensentwicklung dauerhaft davonlaufen, droht eine schleichende Entmischung gewachsener Viertel.', english: 'Where rents permanently outrun general income growth, a creeping segregation of organic neighborhoods threatens.' },
    { text: 'Wohl mag man einwenden, allein der Markt schaffe rasch neuen Wohnraum; gleichwohl belegen die vergangenen Jahre, dass Renditeziele selten bezahlbare Vielfalt hervorbringen.', english: 'One may indeed object that only the market rapidly creates new housing; nevertheless recent years demonstrate that return targets rarely yield affordable diversity.' },
    { text: 'Genossenschaftliche Modelle, wie sie in Zürich und Wien seit Jahrzehnten gepflegt werden, zeigen hingegen, dass Stabilität und hohe Baukultur kein Widerspruch sind.', english: 'Cooperative models, as cultivated in Zurich and Vienna for decades, show on the other hand that stability and high architectural quality are no contradiction.' },
    { text: 'Entscheidend bleibt die politische Bereitschaft, Grund und Boden nicht ausschließlich als Spekulationsgut, sondern als Grundlage gemeinsamen Lebens zu begreifen.', english: 'What remains decisive is the political willingness to regard land not exclusively as a speculative asset, but as the foundation of shared life.' },
    { text: 'Erst dort, wo verschiedene Lebensentwürfe einander täglich begegnen, bewahrt eine Stadt ihre eigentliche Lebendigkeit.', english: 'Only where different walks of life encounter one another daily does a city preserve its true vitality.' }
  ], MASTERY_LEX),
  makeStory('de-st-48', 'C2', 'Der letzte Satz eines langen Briefes', 'Reflecting on what it means to inhabit a second language with full emotional range', 'Reflection', 7, [
    { text: 'Als Anna nach sieben Jahren in Heidelberg ihren Koffer für ein Forschungsjahr im Ausland packte, fiel ihr ein altes Vokabelheft aus ihrem ersten Semester in die Hände.', english: 'When Anna packed her suitcase after seven years in Heidelberg for a research year abroad, an old vocabulary notebook from her first semester fell into her hands.' },
    { text: 'Auf den ersten Seiten standen noch unbeholfene Sätze über Bäckereien, Fahrkarten und das ewige Rätsel von der, die und das.', english: 'On the first pages still stood clumsy sentences about bakeries, train tickets, and the eternal riddle of der, die, and das.' },
    { text: 'Sie musste lächeln, als sie bedachte, wie selbstverständlich sie inzwischen im Deutschen debattierte, scherzte und sogar träumte.', english: 'She had to smile as she reflected on how effortlessly she now debated, joked, and even dreamed in German.' },
    { text: 'Keine Sprache erschließt sich über Nacht; vielmehr wächst man Satz für Satz, Irrtum für Irrtum in ihre feinen Zwischentöne hinein.', english: 'No language opens up overnight; rather, one grows sentence by sentence, mistake by mistake into its delicate undertones.' },
    { text: 'Was anfangs wie ein fremdes Regelwerk wirkte, war unbemerkt zu einem vertrauten Werkzeug für die eigenen Gedanken geworden.', english: 'What initially felt like an alien system of rules had imperceptibly become a familiar instrument for her own thoughts.' },
    { text: 'Bevor sie das Licht löschte, schrieb sie eine letzte Zeile ans Ende des Heftes: Jede Sprache, die man liebt, schenkt einem ein zweites Zuhause.', english: 'Before she turned off the light, she wrote one final line at the end of the notebook: Every language one loves bestows a second home.' }
  ], MASTERY_LEX)
];

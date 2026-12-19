import { Story } from '../../types';
import { LexEntry, makeStory } from './storiesFoundations';
import { INTERMEDIATE_LEX } from './storiesIntermediate';

export const ADVANCED_LEX: Record<string, LexEntry> = {
  ...INTERMEDIATE_LEX,
  'angesichts': { lemma: 'angesichts', pos: 'prep. (+ gen.)', en: 'in view of / given' },
  'anhand': { lemma: 'anhand', pos: 'prep. (+ gen.)', en: 'based on / by means of' },
  'infolge': { lemma: 'infolge', pos: 'prep. (+ gen.)', en: 'as a consequence of' },
  'ungeachtet': { lemma: 'ungeachtet', pos: 'prep. (+ gen.)', en: 'notwithstanding / regardless of' },
  'keineswegs': { lemma: 'keineswegs', pos: 'adv.', en: 'by no means' },
  'durchaus': { lemma: 'durchaus', pos: 'adv.', en: 'quite / thoroughly' },
  'gleichwohl': { lemma: 'gleichwohl', pos: 'adv.', en: 'nevertheless / even so' },
  'hingegen': { lemma: 'hingegen', pos: 'adv.', en: 'on the other hand' },
  'maßgeblich': { lemma: 'maßgeblich', pos: 'adj./adv.', en: 'decisively / significantly' },
  'nachhaltigkeit': { lemma: 'Nachhaltigkeit', pos: 'n. (f.)', en: 'sustainability' },
  'forschung': { lemma: 'Forschung', pos: 'n. (f.)', en: 'research' },
  'gesellschaft': { lemma: 'Gesellschaft', pos: 'n. (f.)', en: 'society' },
  'entwicklung': { lemma: 'Entwicklung', pos: 'n. (f.)', en: 'development' },
  'stichprobe': { lemma: 'Stichprobe', pos: 'n. (f.)', en: 'sample (statistics)' },
  'wechselwirkung': { lemma: 'Wechselwirkung', pos: 'n. (f.)', en: 'interaction / interplay' },
  'datenschutz': { lemma: 'Datenschutz', pos: 'n. (m.)', en: 'data privacy' },
  'erklärte': { lemma: 'erklären', pos: 'v. (prät.)', en: 'stated / explained' },
  'betonte': { lemma: 'betonen', pos: 'v. (prät.)', en: 'emphasized' },
  'berichteten': { lemma: 'berichten', pos: 'v. (prät.)', en: 'reported' },
  'verfügung': { lemma: 'Verfügung', pos: 'n. (f.)', en: 'disposal (zur Verfügung = available)' },
  'anspruch': { lemma: 'Anspruch', pos: 'n. (m.)', en: 'claim / demand (in Anspruch nehmen)' },
  'kraft': { lemma: 'Kraft', pos: 'n. (f.)', en: 'force (in Kraft treten)' }
};

export const germanC1ExtraStories: Story[] = [
  makeStory('de-st-33', 'C1', 'Die Debatte um das Grundeinkommen', 'Reporting a multi-year pilot study in Berlin using journalistic Konjunktiv I', 'Economics', 6, [
    { text: 'Nach dem Abschluss eines dreijährigen Feldversuchs in Berlin legte das Forschungsinstitut gestern seine Auswertung vor.', english: 'Following the conclusion of a three-year field trial in Berlin, the research institute presented its evaluation yesterday.' },
    { text: 'Die Studienleiterin erklärte, die Befürchtung, Empfänger würden ihre Erwerbsarbeit massenhaft aufgeben, habe sich nicht bestätigt.', english: 'The study director stated that the fear recipients would abandon paid work en masse had not been confirmed.' },
    { text: 'Vielmehr berichteten zahlreiche Teilnehmende, sie hätten die finanzielle Sicherheit genutzt, um Weiterbildungen abzuschließen.', english: 'Rather, numerous participants reported that they had used the financial security to complete further training.' },
    { text: 'Ökonomen warnten hingegen, ein zeitlich begrenztes Experiment sei nur bedingt auf eine dauerhafte Einführung übertragbar.', english: 'Economists warned, on the other hand, that a time-limited experiment was only partially transferable to a permanent rollout.' },
    { text: 'Angesichts der hohen fiskalischen Kosten müsse jede Reform sorgfältig gegen bestehende Sozialleistungen abgewogen werden.', english: 'In view of the high fiscal costs, any reform must be carefully weighed against existing social benefits.' },
    { text: 'Es bleibt daher abzuwarten, welche konkreten Impulse die Debatte der kommenden Legislaturperiode verleihen wird.', english: 'It therefore remains to be seen what concrete impulses the debate will give to the coming legislative period.' },
    { text: 'Gleichwohl betonen unabhängige Ökonomen, dass ein flächendeckendes Modell nur im Zusammenspiel mit einer umfassenden Steuerreform tragfähig wäre.', english: 'Nevertheless independent economists emphasize that a nationwide model would only be viable in conjunction with a comprehensive tax reform.' }
  ], ADVANCED_LEX),
  makeStory('de-st-34', 'C1', 'Das Gedächtnis der Gletscher', 'How Swiss glaciologists read centuries of climate history inside Alpine ice cores', 'Science', 6, [
    { text: 'Hoch oben auf dem Jungfraujoch bohren Glaziologen der ETH Zürich meterlange Eisbohrkerne aus jahrhundertealtem Gletschereis.', english: 'High up on the Jungfraujoch, glaciologists from ETH Zurich drill meter-long ice cores out of centuries-old glacial ice.' },
    { text: 'Jede im Eis eingeschlossene Luftblase konserviert die exakte Zusammensetzung der Atmosphäre vergangener Epochen.', english: 'Every air bubble trapped in the ice preserves the exact composition of the atmosphere of bygone eras.' },
    { text: 'Anhand dieser winzigen Spuren lassen sich sowohl historische Vulkanausbrüche als auch der Beginn der Industrialisierung nachweisen.', english: 'Based on these tiny traces, both historical volcanic eruptions and the onset of industrialization can be demonstrated.' },
    { text: 'Infolge der rasanten Erwärmung schmelzen jedoch selbst hochgelegene Archive schneller als ursprünglich angenommen.', english: 'As a consequence of rapid warming, however, even high-altitude archives are melting faster than originally assumed.' },
    { text: 'Deshalb versuchen internationale Teams derzeit, besonders wertvolle Proben zu sichern, bevor unwiederbringliche Daten verloren gehen.', english: 'Therefore international teams are currently trying to secure especially valuable samples before irretrievable data are lost.' },
    { text: 'Die Forscher betonen, die Wissenschaft liefere klare Befunde — handeln müsse letztlich die Gesellschaft.', english: 'The researchers emphasize that science delivers clear findings — ultimately society must act.' },
    { text: 'Infolge der rasanten Erwärmung drohen jedoch gerade jene hochalpinen Schichten verloren zu gehen, die älter als mehrere Jahrhunderte sind.', english: 'As a result of rapid warming, however, precisely those high-Alpine layers that are older than several centuries are in danger of being lost.' }
  ], ADVANCED_LEX),
  makeStory('de-st-35', 'C1', 'Architektur für eine alternde Gesellschaft', 'Rethinking multi-generational housing in Vienna’s newest urban districts', 'Urbanism', 6, [
    { text: 'Im Wiener Stadtentwicklungsgebiet Seestadt Aspern entsteht derzeit ein Wohnquartier, das bewusst verschiedene Generationen zusammenführt.', english: 'In Vienna’s urban development district Seestadt Aspern, a residential quarter is currently emerging that deliberately brings different generations together.' },
    { text: 'Statt Seniorenwohnungen an den Stadtrand auszulagern, wurden barrierefreie Grundrisse direkt neben Familienapartments integriert.', english: 'Instead of relegating senior housing to the city outskirts, accessible floor plans were integrated right next to family apartments.' },
    { text: 'Gemeinschaftsküchen, begrünte Innenhöfe und Werkstätten stehen allen Bewohnerinnen und Bewohnern gleichermaßen zur Verfügung.', english: 'Shared kitchens, planted courtyards, and workshops are equally available to all residents.' },
    { text: 'Die planende Architektin brachte ihr Leitbild klar zum Ausdruck: Gute Städtebaukonzepte beugten Einsamkeit wirksamer vor als jede App.', english: 'The planning architect clearly expressed her guiding principle: good urban design concepts prevented loneliness more effectively than any app.' },
    { text: 'Zwar nahm die Abstimmung mit künftigen Mietern deutlich mehr Vorlaufzeit in Anspruch, doch die niedrige Fluktuation gibt dem Ansatz recht.', english: 'Although coordination with future tenants took up noticeably more lead time, the low turnover vindicates the approach.' },
    { text: 'Inzwischen dienen die Wiener Erfahrungen mehreren deutschen Kommunen als konkretes Vorbild.', english: 'Meanwhile the Viennese experiences serve several German municipalities as a concrete model.' },
    { text: 'Darüber hinaus zeigt sich, dass barrierefreie Grundrisse und gemeinschaftlich genutzte Innenhöfe die soziale Isolation im Alter nachweislich verringern.', english: 'Moreover, it turns out that barrier-free floor plans and shared courtyards demonstrably reduce social isolation in old age.' }
  ], ADVANCED_LEX),
  makeStory('de-st-36', 'C1', 'Künstliche Intelligenz in der Radiologie', 'Weighing diagnostic speed against clinical accountability in a Munich hospital', 'Medicine', 6, [
    { text: 'In vielen großen Kliniken unterstützen lernfähige Algorithmen bereits heute Ärztinnen bei der Auswertung hochauflösender CT-Aufnahmen.', english: 'In many major clinics, adaptive algorithms already assist physicians today in evaluating high-resolution CT scans.' },
    { text: 'Gerade bei unübersichtlichen Befunden vermag die Software winzige Auffälligkeiten binnen Sekunden hervorzuheben.', english: 'Especially with complex findings, the software is capable of highlighting tiny abnormalities within seconds.' },
    { text: 'Gleichwohl betonen erfahrene Fachärzte, ein automatisierter Hinweis dürfe den klinischen Blick niemals ersetzen.', english: 'Nevertheless experienced specialists emphasize that an automated prompt must never replace clinical judgment.' },
    { text: 'Entscheidend sei vielmehr die Wechselwirkung zwischen technischer Präzision und dem persönlichen Gespräch mit dem Patienten.', english: 'Rather, what is decisive is the interplay between technical precision and personal conversation with the patient.' },
    { text: 'Zudem spielen Datenschutz und nachvollziehbare Prüfverfahren eine maßgebliche Rolle, um dauerhaftes Vertrauen zu sichern.', english: 'Moreover, data privacy and transparent auditing procedures play a decisive role in securing lasting trust.' },
    { text: 'Wer diese Systeme klug einsetzt, gewinnt am Ende genau das zurück, was in der Medizin am knappsten ist: Zeit für den Menschen.', english: 'Whoever deploys these systems wisely ultimately wins back precisely what is scarcest in medicine: time for the human being.' },
    { text: 'Entscheidend bleibt dabei, dass jede algorithmische Empfehlung transparent nachvollziehbar ist und die ärztliche Gesamtverantwortung unangetastet bleibt.', english: 'What remains decisive is that every algorithmic recommendation is transparently traceable and that overall physician accountability remains untouched.' }
  ], ADVANCED_LEX),
  makeStory('de-st-37', 'C1', 'Die Stille der Hamburger Elbphilharmonie', 'How acoustic engineering created one of the world’s most intimate concert halls', 'Arts', 6, [
    { text: 'Von außen erinnert die Elbphilharmonie an ein gläsernes Segel über einem historischen Backsteinspeicher im Hamburger Hafen.', english: 'From outside, the Elbphilharmonie recalls a glass sail above a historic brick warehouse in Hamburg’s harbor.' },
    { text: 'Im Großen Saal hingegen überrascht vor allem die außergewöhnliche Nähe zwischen Orchester und Publikum.', english: 'Inside the Grand Hall, by contrast, what surprises most is the extraordinary closeness between orchestra and audience.' },
    { text: 'Kein einziger der rund zweitausendeinhundert Plätze liegt mehr als dreißig Meter vom Dirigentenpult entfernt.', english: 'Not a single one of the roughly two thousand one hundred seats lies more than thirty meters from the conductor’s podium.' },
    { text: 'Zehntausend individuell gefräste Gipsfaserplatten bilden die sogenannte Weiße Haut, die den Klang gezielt in jeden Winkel lenkt.', english: 'Ten thousand individually milled gypsum-fiber panels form the so-called White Skin, which directs sound purposefully into every corner.' },
    { text: 'Ungeachtet der heftigen Kritik an den einst explodierten Baukosten gilt das Haus heute als kulturelles Wahrzeichen von Weltrang.', english: 'Notwithstanding the fierce criticism of the once-skyrocketing construction costs, the hall is today regarded as a world-class cultural landmark.' },
    { text: 'Wenn im ausverkauften Saal der erste Geigenton erklingt, verstummt selbst das geschäftige Treiben des Hafens.', english: 'When the first violin note sounds in the sold-out hall, even the bustling activity of the harbor falls silent.' },
    { text: 'Dank der präzise gefrästen Wandpaneele erreicht selbst das leiseste Pianissimo noch die obersten Ränge ohne jede elektronische Verstärkung.', english: 'Thanks to the precisely milled wall panels, even the softest pianissimo still reaches the highest tiers without any electronic amplification.' }
  ], ADVANCED_LEX),
  makeStory('de-st-38', 'C1', 'Mehrsprachigkeit im Schweizer Alltag', 'Navigating four national languages and subtle Helvetisms across cantonal borders', 'Language', 6, [
    { text: 'Wer in der Schweiz einen Zug von Zürich nach Genf besteigt, erlebt innerhalb weniger Stunden einen faszinierenden Sprachwechsel.', english: 'Whoever boards a train in Switzerland from Zurich to Geneva experiences a fascinating language shift within a few hours.' },
    { text: 'Auf der zweisprachigen Strecke bei Biel wechseln die Durchsagen mühelos vom Schweizer Hochdeutsch ins Französische.', english: 'On the bilingual stretch near Biel, announcements switch effortlessly from Swiss Standard German into French.' },
    { text: 'Im Alltag der Deutschschweiz dominiert zwar der jeweilige Dialekt, in Medien und Behörden gilt jedoch die gepflegte Standardsprache.', english: 'In everyday German-speaking Switzerland the respective dialect indeed dominates, yet in media and administration polished standard German applies.' },
    { text: 'Dabei prägen charmante Helvetismen wie Velo, parkieren oder allfällig den eigenen Ton der Schweizer Schriftsprache.', english: 'In the process, charming Helvetisms such as Velo, parkieren, or allfällig shape the distinct tone of Swiss written German.' },
    { text: 'Für Außenstehende wirkt diese Diglossie zunächst ungewohnt, zumal sich Aussprache und Wortschatz von Kanton zu Kanton wandeln.', english: 'To outsiders this diglossia initially seems unfamiliar, especially since pronunciation and vocabulary shift from canton to canton.' },
    { text: 'Gerade diese gelebte Vielfalt macht jedoch den besonderen Reichtum des deutschsprachigen Raums aus.', english: 'Yet it is precisely this lived diversity that constitutes the special richness of the German-speaking world.' },
    { text: 'Wer regelmäßig zwischen Zürich, Genf und Lugano pendelt, lernt rasch, sprachliche Nuancen als selbstverständlichen Teil gemeinsamer Kultur zu schätzen.', english: 'Anyone who commutes regularly between Zurich, Geneva, and Lugano quickly learns to appreciate linguistic nuances as a natural part of shared culture.' }
  ], ADVANCED_LEX),
  makeStory('de-st-39', 'C1', 'Die Kunst des öffentlichen Streitens', 'Why constructive disagreement is treated as a civic virtue in German discourse', 'Society', 6, [
    { text: 'In der deutschen Diskussionskultur gilt ein offener Widerspruch keineswegs als Unhöflichkeit, sondern oft als Zeichen von Ernsthaftigkeit.', english: 'In German discussion culture, open contradiction is by no means regarded as rudeness, but often as a sign of seriousness.' },
    { text: 'Wer eine These in einem Seminar oder einer Konferenz vertritt, rechnet fest damit, dass Schwachstellen direkt angesprochen werden.', english: 'Whoever puts forward a thesis in a seminar or conference firmly expects weak points to be addressed directly.' },
    { text: 'Allerdings setzt eine fruchtbare Streitkultur voraus, dass man die Sache scharf prüft und die Person respektvoll behandelt.', english: 'However, a fruitful culture of debate presupposes that one examines the issue sharply while treating the person respectfully.' },
    { text: 'Wo diese Grenze verschwimmt, verliert der Austausch rasch an Substanz und weicht bloßer Polarisierung.', english: 'Where this boundary blurs, exchange quickly loses substance and gives way to mere polarization.' },
    { text: 'Daher plädieren viele Kommunikationswissenschaftler dafür, schon in der Schule das präzise Zuhören und Gegenargumentieren zu üben.', english: 'Therefore many communication scholars advocate practicing precise listening and counter-argumentation as early as school.' },
    { text: 'Denn eine lebendige Demokratie lebt nicht von stummer Eintracht, sondern vom fairen Ringen um die beste Lösung.', english: 'For a vibrant democracy lives not from mute uniformity, but from fair striving for the best solution.' },
    { text: 'Sobald Gegenargumente nicht als persönlicher Angriff, sondern als Prüfung der eigenen Position verstanden werden, gewinnt jede Debatte spürbar an Tiefe.', english: 'As soon as counterarguments are understood not as a personal attack but as a test of one’s own position, every debate noticeably gains depth.' }
  ], ADVANCED_LEX),
  makeStory('de-st-40', 'C1', 'Das Comeback der kleinen Handwerksbäckerei', 'Why slow sourdough fermentation is winning back discerning German bread lovers', 'Economy & Food', 6, [
    { text: 'Deutschland besitzt mit über dreitausend eingetragenen Brotsorten eine weltweit einzigartige Backkultur.', english: 'With over three thousand registered varieties of bread, Germany possesses a baking culture unique in the world.' },
    { text: 'Jahrzehntelang schien es jedoch, als würden industrielle Backketten die traditionellen Meisterbetriebe vollständig verdrängen.', english: 'For decades, however, it seemed as if industrial baking chains would completely displace traditional master bakeries.' },
    { text: 'In jüngster Zeit zeichnet sich indes eine bemerkenswerte Gegenbewegung in vielen Großstädten ab.', english: 'Recently, however, a remarkable counter-movement has been emerging in many major cities.' },
    { text: 'Junge Bäckerinnen setzen wieder auf regionale Getreidesorten, lange Teigführung und handwerkliche Transparenz.', english: 'Young bakers are once again relying on regional grain varieties, long dough fermentation, and artisanal transparency.' },
    { text: 'Obwohl ein solcher Laib deutlich mehr kostet als Massenware, bilden sich am Wochenende oft lange Schlangen vor den Läden.', english: 'Although such a loaf costs significantly more than mass-produced goods, long lines often form outside the shops on weekends.' },
    { text: 'Offenbar sind immer mehr Menschen bereit, für Geschmack, Bekömmlichkeit und ehrliches Handwerk einen fairen Preis zu zahlen.', english: 'Evidently more and more people are willing to pay a fair price for flavor, digestibility, and honest craftsmanship.' },
    { text: 'Während industrielle Großbäckereien auf verkürzte Gehzeiten setzen, verleiht die geduldige Kaltführung dem Sauerteig eine unverwechselbare Kruste und natürliche Haltbarkeit.', english: 'Whereas large industrial bakeries rely on shortened proofing times, patient cold fermentation gives sourdough an unmistakable crust and natural shelf life.' }
  ], ADVANCED_LEX)
];

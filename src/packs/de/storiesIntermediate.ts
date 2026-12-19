import { Story } from '../../types';
import { DE_CORE_LEX, LexEntry, makeStory } from './storiesFoundations';

export const INTERMEDIATE_LEX: Record<string, LexEntry> = {
  ...DE_CORE_LEX,
  'allerdings': { lemma: 'allerdings', pos: 'adv.', en: 'however / admittedly' },
  'dennoch': { lemma: 'dennoch', pos: 'adv.', en: 'nevertheless' },
  'trotzdem': { lemma: 'trotzdem', pos: 'adv.', en: 'nevertheless / still' },
  'deshalb': { lemma: 'deshalb', pos: 'adv.', en: 'therefore' },
  'inzwischen': { lemma: 'inzwischen', pos: 'adv.', en: 'meanwhile' },
  'schließlich': { lemma: 'schließlich', pos: 'adv.', en: 'finally / eventually' },
  'eigentlich': { lemma: 'eigentlich', pos: 'adv.', en: 'actually' },
  'plötzlich': { lemma: 'plötzlich', pos: 'adv.', en: 'suddenly' },
  'sowohl': { lemma: 'sowohl', pos: 'conj.', en: 'both (sowohl ... als auch)' },
  'weder': { lemma: 'weder', pos: 'conj.', en: 'neither (weder ... noch)' },
  'entweder': { lemma: 'entweder', pos: 'conj.', en: 'either (entweder ... oder)' },
  'sofern': { lemma: 'sofern', pos: 'conj.', en: 'provided that' },
  'zumal': { lemma: 'zumal', pos: 'conj.', en: 'especially since' },
  'wohingegen': { lemma: 'wohingegen', pos: 'conj.', en: 'whereas' },
  'entscheidung': { lemma: 'Entscheidung', pos: 'n. (f.)', en: 'decision' },
  'erfahrung': { lemma: 'Erfahrung', pos: 'n. (f.)', en: 'experience' },
  'veränderung': { lemma: 'Veränderung', pos: 'n. (f.)', en: 'change' },
  'gelegenheit': { lemma: 'Gelegenheit', pos: 'n. (f.)', en: 'opportunity' },
  'herausforderung': { lemma: 'Herausforderung', pos: 'n. (f.)', en: 'challenge' },
  'verantwortung': { lemma: 'Verantwortung', pos: 'n. (f.)', en: 'responsibility' },
  'umwelt': { lemma: 'Umwelt', pos: 'n. (f.)', en: 'environment' },
  'nachhaltig': { lemma: 'nachhaltig', pos: 'adj.', en: 'sustainable' },
  'zukunft': { lemma: 'Zukunft', pos: 'n. (f.)', en: 'future' },
  'geschichte': { lemma: 'Geschichte', pos: 'n. (f.)', en: 'history / story' },
  'gespräch': { lemma: 'Gespräch', pos: 'n. (n.)', en: 'conversation' },
  'gemeinschaft': { lemma: 'Gemeinschaft', pos: 'n. (f.)', en: 'community' },
  'entdeckt': { lemma: 'entdecken', pos: 'part.', en: 'discovered' },
  'entschied': { lemma: 'entscheiden', pos: 'v. (prät.)', en: 'decided' },
  'begann': { lemma: 'beginnen', pos: 'v. (prät.)', en: 'began' },
  'erhielt': { lemma: 'erhalten', pos: 'v. (prät.)', en: 'received' },
  'versprach': { lemma: 'versprechen', pos: 'v. (prät.)', en: 'promised' },
  'gelang': { lemma: 'gelingen', pos: 'v. (prät.)', en: 'succeeded' },
  'lässt': { lemma: 'lassen', pos: 'v.', en: 'lets / can be (sich lassen)' },
  'worden': { lemma: 'werden', pos: 'part. (pass.)', en: 'been (Perfekt passive)' }
};

export const germanB1ExtraStories: Story[] = [
  makeStory('de-st-17', 'B1', 'Der Brief aus dem Antiquariat', 'A handwritten postcard tucked inside a secondhand novel in Heidelberg', 'Mystery', 4, [
    { text: 'Während eines regnerischen Nachmittags in Heidelberg stöberte Clara in einem kleinen Antiquariat.', english: 'During a rainy afternoon in Heidelberg, Clara browsed in a small secondhand bookshop.' },
    { text: 'Sie griff nach einem alten Gedichtband, dessen Einband schon leicht abgenutzt war.', english: 'She reached for an old volume of poetry whose cover was already slightly worn.' },
    { text: 'Als sie das Buch öffnete, fiel eine handgeschriebene Postkarte aus dem Jahr 1974 heraus.', english: 'When she opened the book, a handwritten postcard from 1974 fell out.' },
    { text: 'Auf der Rückseite stand eine kurze Einladung zu einem Konzert auf dem Schlossberg.', english: 'On the back was a brief invitation to a concert on the castle hill.' },
    { text: 'Der Buchhändler lächelte und erzählte ihr, dass das Buch früher einem Musikstudenten gehört hatte.', english: 'The bookseller smiled and told her that the book had previously belonged to a music student.' },
    { text: 'Clara kaufte den Band, um diese kleine Geschichte für immer aufzubewahren.', english: 'Clara bought the volume in order to preserve this little story forever.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-18', 'B1', 'Ein Sommer auf der Alm', 'Spending two weeks helping on an Austrian mountain pasture above Tyrol', 'Travel', 4, [
    { text: 'Nachdem Lukas sein Studium abgeschlossen hatte, wollte er eine Pause vom Bildschirm machen.', english: 'After Lukas had finished his studies, he wanted to take a break from screens.' },
    { text: 'Er bewarb sich als Helfer auf einer kleinen Alm in Tirol, die nur zu Fuß erreichbar war.', english: 'He applied as a helper on a small alpine pasture in Tyrol that could only be reached on foot.' },
    { text: 'Jeden Morgen um fünf wurden die Kühe gemolken und anschließend frischer Bergkäse hergestellt.', english: 'Every morning at five the cows were milked and fresh mountain cheese was made afterward.' },
    { text: 'Trotz der körperlichen Arbeit fühlte sich Lukas abends ruhiger als je zuvor in der Stadt.', english: 'Despite the physical work, in the evenings Lukas felt calmer than ever before in the city.' },
    { text: 'Wenn die Sonne hinter den Gipfeln versank, saßen alle vor der Hütte und hörten nur den Wind.', english: 'When the sun sank behind the peaks, everyone sat in front of the hut and heard only the wind.' },
    { text: 'Als er nach zwei Wochen ins Tal zurückkehrte, nahm er ein ganz neues Zeitgefühl mit.', english: 'When he returned to the valley after two weeks, he brought back an entirely new sense of time.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-19', 'B1', 'Die Nacht der offenen Museen', 'Exploring Berlin’s cultural landmarks until midnight on one ticket', 'Culture', 4, [
    { text: 'Einmal im Jahr öffnen fast achtzig Berliner Museen ihre Türen bis weit nach Mitternacht.', english: 'Once a year nearly eighty Berlin museums open their doors until well past midnight.' },
    { text: 'Obwohl es am Abend recht kühl war, machten wir uns mit dem Shuttlebus auf den Weg zur Museumsinsel.', english: 'Although it was quite cool in the evening, we set off by shuttle bus toward Museum Island.' },
    { text: 'Zuerst besuchten wir eine Ausstellung über antike Architektur, die mit Live-Musik begleitet wurde.', english: 'First we visited an exhibition on ancient architecture that was accompanied by live music.' },
    { text: 'Danach schauten wir uns moderne Fotografie an und diskutierten über Licht und Perspektive.', english: 'Afterward we looked at modern photography and discussed light and perspective.' },
    { text: 'Je später es wurde, desto entspannter und gesprächiger wurden die Besucher.', english: 'The later it got, the more relaxed and talkative the visitors became.' },
    { text: 'Um ein Uhr tranken wir noch eine heiße Schokolade und waren uns einig: nächstes Jahr wieder!', english: 'At one o’clock we drank a hot chocolate and agreed: next year again!' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-20', 'B1', 'Wohnen in der Wohngemeinschaft', 'Learning compromise, shared dinners, and German roommates in Munich', 'Everyday Life', 4, [
    { text: 'Als ich nach München zog, entschied ich mich für eine WG mit zwei Studierenden.', english: 'When I moved to Munich, I decided on a shared apartment with two students.' },
    { text: 'Am Anfang war ich unsicher, ob das Zusammenleben mit fremden Menschen gut funktionieren würde.', english: 'At first I was unsure whether living together with strangers would work well.' },
    { text: 'Wir erstellten einen einfachen Putzplan, damit sich niemand über die Küche ärgern musste.', english: 'We drew up a simple cleaning schedule so that nobody had to get annoyed about the kitchen.' },
    { text: 'Außerdem kochten wir jeden Mittwochabend zusammen, wobei immer jemand ein neues Rezept ausprobierte.', english: 'In addition, we cooked together every Wednesday evening, with someone always trying a new recipe.' },
    { text: 'Durch die täglichen Gespräche am Küchentisch verbesserte sich mein Deutsch schneller als in jedem Kurs.', english: 'Through the daily conversations at the kitchen table, my German improved faster than in any course.' },
    { text: 'Heute sind aus den damaligen Mitbewohnern enge Freunde fürs Leben geworden.', english: 'Today those former roommates have become close friends for life.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-21', 'B1', 'Der Reparatur-Treff im Viertel', 'Fixing a broken toaster and discovering neighborhood solidarity in Cologne', 'Community', 4, [
    { text: 'Statt meinen kaputten Toaster sofort wegzuwerfen, brachte ich ihn am Samstag ins Repair-Café.', english: 'Instead of throwing away my broken toaster right away, I brought it to the Repair Café on Saturday.' },
    { text: 'In einem hellen Gemeindesaal saßen ehrenamtliche Bastler an langen Tischen voller Werkzeuge.', english: 'In a bright community hall, volunteer tinkerers sat at long tables full of tools.' },
    { text: 'Ein pensionierter Elektriker schaute sich das Gerät an und erklärte mir geduldig den Defekt.', english: 'A retired electrician looked at the appliance and patiently explained the defect to me.' },
    { text: 'Gemeinsam löteten wir ein loses Kabel wieder fest, und nach zwanzig Minuten funktionierte alles wieder.', english: 'Together we soldered a loose wire back in place, and after twenty minutes everything worked again.' },
    { text: 'Das Angebot ist kostenlos, aber viele Besucher spenden gern für Kaffee und Ersatzteile.', english: 'The service is free, but many visitors gladly donate for coffee and spare parts.' },
    { text: 'Mich hat beeindruckt, wie viel Wissen in einer Nachbarschaft steckt, wenn Menschen es teilen.', english: 'I was impressed by how much knowledge lives in a neighborhood when people share it.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-22', 'B1', 'Nachtzug nach Zürich', 'Falling asleep in Hamburg and waking up to Swiss lake views', 'Travel', 4, [
    { text: 'Wer entspannt und klimafreundlich reisen möchte, kann abends in Hamburg in den Nachtzug steigen.', english: 'Whoever wants to travel relaxed and climate-friendly can board the night train in Hamburg in the evening.' },
    { text: 'Ich hatte mir ein kleines Schlafabteil gebucht, um am nächsten Morgen ausgeruht anzukommen.', english: 'I had booked myself a small sleeper compartment in order to arrive rested the next morning.' },
    { text: 'Während der Zug leise durch die Dunkelheit rollte, las ich noch ein paar Seiten bei gedimmtem Licht.', english: 'While the train rolled quietly through the darkness, I read a few more pages by dimmed light.' },
    { text: 'Gegen sieben Uhr klopfte der Schaffner und brachte heißen Kaffee und frische Brötchen.', english: 'Around seven o’clock the conductor knocked and brought hot coffee and fresh rolls.' },
    { text: 'Draußen zogen bereits die grünen Hügel der Nordschweiz am Fenster vorbei.', english: 'Outside, the green hills of northern Switzerland were already gliding past the window.' },
    { text: 'Ohne Flughafenstress stand ich pünktlich um acht Uhr am Zürcher Hauptbahnhof.', english: 'Without airport stress, I stood punctually at eight o’clock at Zurich Main Station.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-23', 'B1', 'Ein neues Hobby: Rudern auf der Alster', 'Learning rhythm and teamwork on Hamburg’s calm inner-city lake', 'Sports', 4, [
    { text: 'Im Frühjahr beschloss Nina, nach vielen Jahren im Büro endlich einen Wassersport auszuprobieren.', english: 'In spring Nina decided, after many years in an office, to finally try a water sport.' },
    { text: 'Sie meldete sich zu einem Anfängerkurs in einem traditionellen Ruderverein an der Alster an.', english: 'She signed up for a beginners’ course at a traditional rowing club on the Alster.' },
    { text: 'Zunächst fiel es ihr schwer, gleichzeitig das Gleichgewicht zu halten und im Takt zu bleiben.', english: 'At first it was hard for her to keep her balance and stay in rhythm at the same time.' },
    { text: 'Doch ihre Trainerin beruhigte sie und sagte, dass jedes Boot am Anfang ein wenig wackelt.', english: 'Yet her coach reassured her and said that every boat wobbles a little at the beginning.' },
    { text: 'Nach wenigen Wochen glitt der Vierer schon mühelos an den weißen Segelbooten vorbei.', english: 'After a few weeks the four-person shell was already gliding effortlessly past the white sailboats.' },
    { text: 'Für Nina gibt es inzwischen nichts Schöneres als das frühe Training bei aufgehender Sonne.', english: 'For Nina there is now nothing lovelier than early training as the sun rises.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-24', 'B1', 'Weihnachtsmarkt in Nürnberg', 'Gingerbread, mulled cider, and winter crafts under medieval lights', 'Tradition', 4, [
    { text: 'Anfang Dezember duftet die Nürnberger Altstadt nach Zimt, Nelken und frisch gebackenen Lebkuchen.', english: 'At the start of December, Nuremberg’s old town smells of cinnamon, cloves, and freshly baked gingerbread.' },
    { text: 'Über hundert Holzbuden mit rot-weißen Dächern werden jedes Jahr auf dem Hauptmarkt aufgebaut.', english: 'Over a hundred wooden stalls with red-and-white roofs are set up each year on the main square.' },
    { text: 'Wegen der vielen Besucher empfiehlt es sich, schon am späten Nachmittag vorbeizuschauen.', english: 'Because of the many visitors, it is advisable to drop by as early as late afternoon.' },
    { text: 'Wir kauften handgeschnitzte Holzsterne und wärmten unsere Hände an einem Becher Kinderpunsch.', english: 'We bought hand-carved wooden stars and warmed our hands on a mug of spiced fruit punch.' },
    { text: 'Als die Lichter der Frauenkirche angingen, wirkte der ganze Platz wie aus einer anderen Zeit.', english: 'When the lights of the Frauenkirche came on, the whole square looked like it was from another era.' },
    { text: 'Trotz der Kälte blieben wir noch eine Stunde stehen und hörten dem Bläserchor zu.', english: 'Despite the cold, we stood there another hour listening to the brass choir.' }
  ], INTERMEDIATE_LEX)
];

export const germanB2ExtraStories: Story[] = [
  makeStory('de-st-25', 'B2', 'Die vier Tage im Homeoffice', 'How a mid-sized Stuttgart firm redesigned hybrid work after honest feedback', 'Work & Society', 5, [
    { text: 'Nach zwei Jahren reinem Fernarbeiten stellte ein Stuttgarter Ingenieurbüro fest, dass der spontane Austausch nachließ.', english: 'After two years of purely remote work, a Stuttgart engineering firm noticed that spontaneous exchange was declining.' },
    { text: 'Einerseits schätzten die Beschäftigten die eingesparte Pendelzeit, andererseits fehlten kurze Gespräche an der Kaffeemaschine.', english: 'On the one hand employees valued the saved commute time; on the other hand brief chats by the coffee machine were missing.' },
    { text: 'Hätte die Geschäftsleitung einfach eine starre Präsenzpflicht verhängt, wäre wohl großer Unmut entstanden.', english: 'Had management simply imposed a rigid attendance mandate, considerable resentment would likely have arisen.' },
    { text: 'Stattdessen lud sie alle Teams ein, gemeinsam ein tragfähiges Modell für die kommende Saison zu entwickeln.', english: 'Instead, it invited all teams to jointly develop a viable model for the coming season.' },
    { text: 'Man einigte sich schließlich auf zwei gemeinsame Bürotage, an denen Workshops und Projektbesprechungen gebündelt werden.', english: 'They ultimately agreed on two shared office days on which workshops and project meetings are bundled.' },
    { text: 'Infolge dieser Lösung stieg nicht nur die Zufriedenheit, sondern auch die Qualität der Zusammenarbeit spürbar.', english: 'As a result of this solution, not only satisfaction but also the quality of collaboration rose noticeably.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-26', 'B2', 'Die Rückkehr der Nachtigall in den Stadtpark', 'Urban biodiversity projects transforming quiet corners of Berlin', 'Nature', 5, [
    { text: 'Wer im Mai abends durch bestimmte Berliner Parks spaziert, dürfte überrascht sein, wie laut dort Nachtigallen singen.', english: 'Anyone strolling through certain Berlin parks on a May evening may be surprised how loudly nightingales sing there.' },
    { text: 'Lange Zeit galten dicht besiedelte Großstädte als lebensfeindlich für anspruchsvolle Singvögel.', english: 'For a long time, densely populated metropolises were considered inhospitable to demanding songbirds.' },
    { text: 'Doch die gezielt ungemähten Wiesen und dichten Sträucher bieten den Tieren überraschend sichere Brutplätze.', english: 'Yet the deliberately unmown meadows and dense shrubs offer the birds surprisingly safe nesting sites.' },
    { text: 'Eine von der Universität initiierte Bürgerstudie sammelt inzwischen tausende Tonaufnahmen über eine Smartphone-App.', english: 'A citizen study initiated by the university now collects thousands of audio recordings via a smartphone app.' },
    { text: 'Aus den erhobenen Daten geht hervor, dass selbst kleine ökologische Nischen eine enorme Wirkung entfalten können.', english: 'The collected data show that even small ecological niches can unfold an enormous impact.' },
    { text: 'So lässt sich Naturschutz mitten im Alltag erleben, ohne die Stadt verlassen zu müssen.', english: 'Thus nature conservation can be experienced right in everyday life without having to leave the city.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-27', 'B2', 'Die Uhr des Basler Münsters', 'A curious historical tradition where Basel’s clocks once ran an hour ahead', 'History', 5, [
    { text: 'Jahrhundertelang gingen die Uhren in Basel genau eine Stunde vor allen anderen Städten Europas.', english: 'For centuries, the clocks in Basel ran exactly one hour ahead of all other cities in Europe.' },
    { text: 'Über den Ursprung dieser sogenannten Basler Zeit ranken sich bis heute charmante Legenden.', english: 'Charming legends still swirl around the origin of this so-called Basel Time to this day.' },
    { text: 'Eine Geschichte behauptet, die Bürger hätten die Turmuhr einst absichtlich vorgestellt, um einen feindlichen Angriff zu vereiteln.', english: 'One story claims that citizens once deliberately set the tower clock ahead in order to foil an enemy attack.' },
    { text: 'Historiker halten diese Erklärung allerdings für unwahrscheinlich und verweisen eher auf mittelalterliche Sonnenuhren.', english: 'Historians, however, consider this explanation unlikely and point instead to medieval sundials.' },
    { text: 'Erst im Jahr 1798 wurde die Sonderzeit abgeschafft, nachdem die zunehmende Vernetzung einheitliche Fahrpläne erforderte.', english: 'Only in 1798 was the special time abolished, after growing interconnectedness required uniform timetables.' },
    { text: 'Gleichwohl erinnert man sich in Basel noch heute mit einem Schmunzeln an die eigene Zeitrechnung.', english: 'Even so, people in Basel still remember their own timekeeping today with a wry smile.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-28', 'B2', 'Warum das Kaffeehaus mehr als ein Café ist', 'Unpacking UNESCO-listed Viennese coffeehouse etiquette', 'Culture', 5, [
    { text: 'In Wien gilt das traditionelle Kaffeehaus seit Jahrhunderten als das erweiterte Wohnzimmer der Stadt.', english: 'In Vienna the traditional coffeehouse has for centuries been regarded as the city’s extended living room.' },
    { text: 'Wer eine Melange bestellt, bekommt automatisch ein Glas frisches Leitungswasser auf einem kleinen Silbertablett serviert.', english: 'Whoever orders a Melange automatically receives a glass of fresh tap water served on a small silver tray.' },
    { text: 'Niemand wird schräg angeschaut, wenn er stundenlang über einer Zeitung oder einem Manuskript brütet.', english: 'Nobody is looked at sideways if they brood over a newspaper or a manuscript for hours.' },
    { text: 'Gerade diese entspannte Zeitlosigkeit soll schon Schriftsteller wie Stefan Zweig und Arthur Schnitzler inspiriert haben.', english: 'This very relaxed timelessness is said to have already inspired writers like Stefan Zweig and Arthur Schnitzler.' },
    { text: 'Zwar haben moderne Espressobars längst Einzug gehalten, dennoch behaupten die alten Häuser souverän ihren Platz.', english: 'Although modern espresso bars have long since arrived, the old houses nevertheless confidently hold their ground.' },
    { text: 'Wer einmal an einem verregneten Herbsttag dort gesessen hat, versteht sofort, warum diese Kultur unter Schutz steht.', english: 'Whoever has once sat there on a rainy autumn day immediately understands why this culture is protected.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-29', 'B2', 'Energie aus dem alten Bergwerk', 'Turning warm mine water in the Ruhr Valley into district heating', 'Innovation', 5, [
    { text: 'Jahrzehntelang prägte der Steinkohlebergbau die Wirtschaft und Identität des gesamten Ruhrgebiets.', english: 'For decades, hard-coal mining shaped the economy and identity of the entire Ruhr region.' },
    { text: 'Obwohl die letzte Zeche längst geschlossen wurde, schlummert tief unter der Erde noch immer ein wertvoller Schatz.', english: 'Although the last mine was closed long ago, a valuable treasure still slumbers deep underground.' },
    { text: 'In den gefluteten Schächten sammelt sich Grubenwasser, das dank der Erdwärme ganzjährig bis zu dreißig Grad warm bleibt.', english: 'Mine water collects in the flooded shafts, remaining up to thirty degrees warm year-round thanks to geothermal heat.' },
    { text: 'Mithilfe moderner Wärmepumpen wird diese Energie inzwischen genutzt, um ganze Neubauviertel klimafreundlich zu heizen.', english: 'With the help of modern heat pumps, this energy is now used to heat entire new districts in a climate-friendly way.' },
    { text: 'So verwandelt sich ein Erbe der Schwerindustrie Schritt für Schritt in einen Baustein der Energiewende.', english: 'Thus a legacy of heavy industry is transforming step by step into a building block of the energy transition.' },
    { text: 'Das Beispiel zeigt eindrucksvoll, wie struktureller Wandel gelingen kann, wenn man vorhandene Ressourcen neu denkt.', english: 'The example shows impressively how structural change can succeed when one rethinks existing resources.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-30', 'B2', 'Das Missverständnis beim Abendessen', 'How one tiny modal particle rescued an awkward dinner conversation', 'Language & Culture', 5, [
    { text: 'Bei seinem ersten Abendessen mit deutschen Schwiegereltern wollte David besonders höflich und korrekt sprechen.', english: 'At his first dinner with German in-laws, David wanted to speak especially politely and correctly.' },
    { text: 'Als sein Schwiegervater ihm Wein anbot, sagte David knapp: „Geben Sie mir Wasser!“ statt einer weicheren Wendung.', english: 'When his father-in-law offered him wine, David said curtly, "Give me water!" instead of a softer phrasing.' },
    { text: 'Einen kurzen Moment lang herrschte überraschte Stille am Tisch, bis alle plötzlich herzlich lachen mussten.', english: 'For a brief moment surprised silence reigned at the table, until everyone suddenly had to laugh warmly.' },
    { text: 'Seine Partnerin erklärte ihm später, dass kleine Wörter wie „doch“, „mal“ oder „bitte gern“ im Deutschen die Musik machen.', english: 'His partner explained to him later that small words like "doch", "mal", or "bitte gern" make the music in German.' },
    { text: 'Hätte er einfach „Ich nehme doch lieber ein Wasser“ gesagt, wäre der Satz sofort warm und natürlich geklungen.', english: 'Had he simply said "I’ll actually take a water instead," the sentence would have sounded warm and natural immediately.' },
    { text: 'Seit jenem Abend achtet David viel mehr auf den Ton zwischen den Wörtern als nur auf reine Grammatik.', english: 'Since that evening, David pays much more attention to the tone between the words than just to pure grammar.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-31', 'B2', 'Die Buchhandlung ohne Bestsellerliste', 'An independent Dresden bookshop thriving on personal recommendations', 'Business', 5, [
    { text: 'Mitten in der Dresdner Neustadt liegt eine kleine Buchhandlung, in der man vergeblich nach einer Bestsellerliste sucht.', english: 'In the middle of Dresden’s Neustadt lies a small bookstore where one searches in vain for a bestseller list.' },
    { text: 'Stattdessen kleben an fast jedem Regal handgeschriebene Kärtchen, auf denen das Team persönliche Lesetipps teilt.', english: 'Instead, handwritten little cards are taped to almost every shelf on which the team shares personal reading tips.' },
    { text: 'Viele Kundinnen kommen gezielt hierher, weil sie von algorithmischen Empfehlungen im Netz zunehmend ermüdet sind.', english: 'Many customers come here purposefully because they are increasingly tired of algorithmic recommendations online.' },
    { text: 'Sofern man zwei Minuten Zeit mitbringt, verwickelt die Inhaberin jeden Gast in ein kurzes Gespräch über Lieblingsbücher.', english: 'Provided one brings two minutes of time, the owner engages every guest in a brief chat about favorite books.' },
    { text: 'Abends verwandelt sich der Laden regelmäßig in einen Treffpunkt für Lesungen junger Autorinnen aus dem ganzen Land.', english: 'In the evenings the shop regularly transforms into a meeting place for readings by young authors from across the country.' },
    { text: 'Trotz harter Online-Konkurrenz beweist das Geschäft, dass echte Begegnung durch nichts zu ersetzen ist.', english: 'Despite tough online competition, the shop proves that genuine encounter cannot be replaced by anything.' }
  ], INTERMEDIATE_LEX),
  makeStory('de-st-32', 'B2', 'Die Brücke über den Rhein', 'How a pedestrian bridge between Germany and France connects daily commuters', 'Europe', 5, [
    { text: 'Zwischen Kehl in Baden-Württemberg und Straßburg im Elsass spannt sich eine elegante Fußgänger- und Radbrücke über den Rhein.', english: 'Between Kehl in Baden-Württemberg and Strasbourg in Alsace, an elegant pedestrian and cycle bridge spans the Rhine.' },
    { text: 'Jeden Morgen überqueren hunderte Pendler und Schüler die Grenze, ohne überhaupt einen Schlagbaum zu sehen.', english: 'Every morning hundreds of commuters and students cross the border without seeing a barrier at all.' },
    { text: 'In den Bäckereien und Straßenbahnen wechseln die Menschen mühelos zwischen Deutsch, Französisch und dem alemannischen Dialekt.', english: 'In the bakeries and trams, people switch effortlessly between German, French, and the Alemannic dialect.' },
    { text: 'Für die Generation unserer Großeltern wäre ein derart selbstverständlicher Alltag kaum vorstellbar gewesen.', english: 'For our grandparents’ generation, such a matter-of-course everyday life would scarcely have been imaginable.' },
    { text: 'Die Brücke symbolisiert daher nicht bloß Verkehrsinfrastruktur, sondern gelebte europäische Nachbarschaft.', english: 'The bridge therefore symbolizes not merely transport infrastructure, but lived European neighborliness.' },
    { text: 'Am Sonntagabend sitzen Familien aus beiden Städten am Ufer und schauen gemeinsam dem Sonnenuntergang zu.', english: 'On Sunday evenings families from both cities sit on the riverbank and watch the sunset together.' }
  ], INTERMEDIATE_LEX)
];

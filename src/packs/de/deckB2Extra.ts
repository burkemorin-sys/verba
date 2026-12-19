import { DeckCard } from '../../types';

const ROWS: [string, string, string, string, string][] = [
  [
    "Wenn ich den Wetterbericht gelesen hätte, hätte ich meine Regenjacke eingepackt.",
    "gelesen hätte",
    "If I had read the weather report, I would have packed my rain jacket.",
    "Past counterfactual: hätte + Partizip II.",
    "Konjunktiv II Past"
  ],
  [
    "Wären wir zehn Minuten früher aufgebrochen, hätten wir den Anschluss noch erreicht.",
    "Wären wir",
    "Had we set off ten minutes earlier, we would still have made the connection.",
    "Verb-first conditional omits wenn.",
    "Konjunktiv II Past"
  ],
  [
    "Hätte er die E-Mail aufmerksamer geprüft, wäre der Zahlendreher sofort aufgefallen.",
    "Hätte er",
    "Had he checked the email more carefully, the transposed digit would have stood out immediately.",
    "der Zahlendreher = transposed digits.",
    "Konjunktiv II Past"
  ],
  [
    "Das hättest du mir doch ruhig vor der Sitzung sagen können!",
    "sagen können",
    "You could easily have told me that before the meeting!",
    "Past Konj. II + modal uses double infinitive.",
    "Konjunktiv II Past"
  ],
  [
    "Wir hätten das Projekt ohne eure spontane Hilfe niemals rechtzeitig abschließen können.",
    "abschließen können",
    "We could never have completed the project on time without your spontaneous help.",
    "hätten + double infinitive at end.",
    "Konjunktiv II Past"
  ],
  [
    "Sie hätte damals fast eine Stelle in Tokio angenommen, blieb aber in Zürich.",
    "angenommen",
    "Back then she almost accepted a position in Tokyo, but stayed in Zurich.",
    "fast hätte + Partizip II.",
    "Konjunktiv II Past"
  ],
  [
    "Wenn die Brücke nicht gesperrt gewesen wäre, wären wir schon längst dort.",
    "gewesen wäre",
    "If the bridge had not been closed, we would already be there by now.",
    "Mixed conditional: past cause → present result.",
    "Konjunktiv II Past"
  ],
  [
    "An deiner Stelle hätte ich das Angebot nicht ohne Rücksprache abgelehnt.",
    "hätte ich",
    "In your place I would not have turned down the offer without consultation.",
    "An deiner Stelle + past Konj. II.",
    "Konjunktiv II Past"
  ],
  [
    "Es wäre klüger gewesen, zuerst alle Beteiligten an einen Tisch zu holen.",
    "wäre klüger gewesen",
    "It would have been wiser to first bring everyone involved to one table.",
    "sein → wäre gewesen.",
    "Konjunktiv II Past"
  ],
  [
    "Hätten wir das gewusst, hätten wir selbstverständlich mehr Stühle bereitgestellt.",
    "bereitgestellt",
    "Had we known that, we would of course have set out more chairs.",
    "bereitstellen → bereitgestellt.",
    "Konjunktiv II Past"
  ],
  [
    "Er tat so, als hätte er von dem ganzen Vorfall noch nie etwas gehört.",
    "als hätte",
    "He acted as if he had never heard anything about the entire incident.",
    "als + past Konj. II.",
    "Konjunktiv II Past"
  ],
  [
    "Ich wünschte, ich hätte damals die Gelegenheit genutzt, ein Jahr im Ausland zu studieren.",
    "hätte",
    "I wish I had used the opportunity back then to study abroad for a year.",
    "Regret about the past.",
    "Konjunktiv II Past"
  ],
  [
    "Wäre der Sturm eine Stunde später gekommen, hätte das Konzert stattfinden können.",
    "stattfinden können",
    "Had the storm arrived an hour later, the concert could have taken place.",
    "Double infinitive stattfinden können.",
    "Konjunktiv II Past"
  ],
  [
    "Sie musste schmunzeln, denn beinahe hätte sie ihren eigenen Geburtstag vergessen.",
    "hätte",
    "She had to chuckle, for she had nearly forgotten her own birthday.",
    "schmunzeln = smile wryly/chuckle.",
    "Konjunktiv II Past"
  ],
  [
    "Ohne das schnelle Eingreifen der Feuerwehr wäre der Schaden weitaus größer gewesen.",
    "weitaus",
    "Without the fire brigade’s swift intervention, the damage would have been far greater.",
    "weitaus = by far.",
    "Konjunktiv II Past"
  ],
  [
    "Dieses Missverständnis lässt sich mit einem kurzen Telefonat leicht ausräumen.",
    "lässt sich",
    "This misunderstanding can easily be cleared up with a short phone call.",
    "sich lassen + Infinitiv = can be done.",
    "Passive Alternatives"
  ],
  [
    "Der alte Holzboden ließ sich überraschend gut abschleifen und ölen.",
    "ließ sich",
    "The old wooden floor could be sanded and oiled surprisingly well.",
    "Präteritum of sich lassen.",
    "Passive Alternatives"
  ],
  [
    "Solche komplexen Fragen lassen sich nicht mit einem simplen Ja oder Nein beantworten.",
    "lassen sich",
    "Such complex questions cannot be answered with a simple yes or no.",
    "Plural passive alternative.",
    "Passive Alternatives"
  ],
  [
    "Alle Sicherheitslücken sind unverzüglich zu schließen.",
    "sind",
    "All security vulnerabilities must be closed immediately.",
    "sein + zu + Infinitiv = must be done.",
    "Passive Alternatives"
  ],
  [
    "Bei klarem Wetter ist von diesem Gipfel sogar der Mont Blanc zu sehen.",
    "zu sehen",
    "In clear weather even Mont Blanc can be seen from this summit.",
    "sein + zu + Infinitiv = can be seen.",
    "Passive Alternatives"
  ],
  [
    "Die Handschrift in dem mittelalterlichen Dokument war kaum noch zu entziffern.",
    "zu entziffern",
    "The handwriting in the medieval document was barely decipherable anymore.",
    "entziffern = decipher.",
    "Passive Alternatives"
  ],
  [
    "Diese Regelung ist sowohl rechtlich tragfähig als auch praktisch umsetzbar.",
    "umsetzbar",
    "This regulation is both legally sound and practically implementable.",
    "-bar adjective replaces kann umgesetzt werden.",
    "Passive Alternatives"
  ],
  [
    "Die Ergebnisse waren dank der klaren Grafiken auf Anhieb nachvollziehbar.",
    "nachvollziehbar",
    "Thanks to the clear charts, the results were immediately comprehensible.",
    "nachvollziehbar = traceable/comprehensible.",
    "Passive Alternatives"
  ],
  [
    "Sein Argument war logisch aufgebaut und kaum widerlegbar.",
    "widerlegbar",
    "His argument was logically structured and scarcely refutable.",
    "widerlegen → widerlegbar.",
    "Passive Alternatives"
  ],
  [
    "Die neue App ist intuitiv bedienbar und erfordert keine lange Einarbeitung.",
    "bedienbar",
    "The new app is intuitively operable and requires no lengthy onboarding.",
    "bedienen → bedienbar.",
    "Passive Alternatives"
  ],
  [
    "Das Risiko einer Verzögerung ist bei so vielen Lieferanten leider nicht völlig vermeidbar.",
    "vermeidbar",
    "The risk of a delay is unfortunately not completely avoidable with so many suppliers.",
    "vermeiden → vermeidbar.",
    "Passive Alternatives"
  ],
  [
    "Es bleibt abzuwarten, ob sich das Konzept langfristig bewährt.",
    "bleibt abzuwarten",
    "It remains to be seen whether the concept proves itself long-term.",
    "bleiben + zu + Infinitiv.",
    "Passive Alternatives"
  ],
  [
    "Die frischen Kräuter bekommen dem Gericht ausgesprochen gut.",
    "bekommen",
    "The fresh herbs agree with the dish exceedingly well.",
    "bekommen (+ dat.) = suit/agree with.",
    "Vocabulary"
  ],
  [
    "Im Rahmen der Reform erfährt das Schulsystem eine tiefgreifende Veränderung.",
    "erfährt",
    "As part of the reform the school system undergoes a profound change.",
    "erfahren as passive-like verb.",
    "Passive Alternatives"
  ],
  [
    "Sein Engagement fand im gesamten Unternehmen große Anerkennung.",
    "fand",
    "His commitment met with great recognition across the entire company.",
    "Anerkennung finden = be recognized.",
    "Passive Alternatives"
  ],
  [
    "Die neuen Leitlinien gelten ab dem ersten April für alle Standorte.",
    "gelten",
    "The new guidelines apply from April first for all locations.",
    "gelten = be valid/apply.",
    "Work"
  ],
  [
    "Der alte Turm steht seit Jahrzehnten unter Denkmalschutz.",
    "Denkmalschutz",
    "The old tower has been under historic preservation for decades.",
    "der Denkmalschutz = heritage protection.",
    "Culture"
  ],
  [
    "Die Ware befindet sich bereits auf dem Weg ins Verteilzentrum.",
    "befindet sich",
    "The goods are already on their way to the distribution center.",
    "sich befinden = formal for sein (location).",
    "Passive Alternatives"
  ],
  [
    "Diese Aufgabe bedarf einer besonders sorgfältigen Abstimmung.",
    "bedarf",
    "This task requires particularly careful coordination.",
    "bedürfen (+ genitive) = require.",
    "Genitive"
  ],
  [
    "Es gilt nun, die gewonnenen Erkenntnisse zügig in die Praxis zu übertragen.",
    "Es gilt",
    "Now it is a matter of swiftly transferring the gained insights into practice.",
    "es gilt + zu + Infinitiv = it is essential to.",
    "Passive Alternatives"
  ],
  [
    "Der Vertrag kommt erst mit der Unterschrift beider Parteien zustande.",
    "zustande",
    "The contract only comes into being with the signature of both parties.",
    "zustande kommen = come about.",
    "Formal"
  ],
  [
    "Die Maschine läuft seit dem Austausch des Sensors wieder einwandfrei.",
    "einwandfrei",
    "Since the sensor replacement the machine runs flawlessly again.",
    "einwandfrei = faultless/flawless.",
    "Tech"
  ],
  [
    "Das Buch liest sich so flüssig, dass ich es an einem Wochenende verschlang.",
    "liest sich",
    "The book reads so smoothly that I devoured it in one weekend.",
    "Middle-voice reflexive sich lesen.",
    "Passive Alternatives"
  ],
  [
    "Diese Baumwolle wäscht sich hervorragend und bleibt lange formstabil.",
    "wäscht sich",
    "This cotton washes wonderfully and keeps its shape for a long time.",
    "Middle-voice reflexive passive.",
    "Passive Alternatives"
  ],
  [
    "Solche Fehler gehören eigentlich von vornherein ausgeschlossen.",
    "gehören",
    "Such mistakes really ought to be ruled out from the outset.",
    "gehören + Partizip II = ought to be done.",
    "Passive Alternatives"
  ],
  [
    "Die rasant steigenden Immobilienpreise stellen viele Städte vor enorme Probleme.",
    "steigenden",
    "Rapidly rising real estate prices confront many cities with enormous problems.",
    "Partizip I (active ongoing): steigend + -en.",
    "Participles"
  ],
  [
    "Ein leise plätschernder Bach floss direkt hinter unserer Berghütte vorbei.",
    "plätschernder",
    "A softly babbling brook flowed right past behind our mountain hut.",
    "Partizip I + masc. nom. -er.",
    "Participles"
  ],
  [
    "Die strahlende Sonne verwandelte den verschneiten Hang in ein glitzerndes Meer.",
    "glitzerndes",
    "The radiant sun transformed the snow-covered slope into a glittering sea.",
    "Partizip I (glitzernd) + neuter -es.",
    "Participles"
  ],
  [
    "Die verspätet angekommenen Fahrgäste erhielten am Schalter kostenlose Gutscheine.",
    "angekommenen",
    "The passengers who arrived late received free vouchers at the counter.",
    "Partizip II (completed): angekommen + -en.",
    "Participles"
  ],
  [
    "Ein gut durchdachtes Konzept spart später viel Zeit und unnötigen Ärger.",
    "durchdachtes",
    "A well-thought-out concept saves much time and unnecessary trouble later.",
    "durchdenken → durchdacht + -es.",
    "Participles"
  ],
  [
    "Die gestern vom Parlament verabschiedete Reform tritt im Herbst in Kraft.",
    "verabschiedete",
    "The reform passed yesterday by parliament enters into force in autumn.",
    "Extended participial attribute before die Reform.",
    "Participial Attributes"
  ],
  [
    "Der seit zwanzig Jahren in Wien lebende Dirigent leitete das Neujahrskonzert.",
    "lebende",
    "The conductor who has lived in Vienna for twenty years led the New Year’s Concert.",
    "Active ongoing extended attribute (Partizip I).",
    "Participial Attributes"
  ],
  [
    "Die von unabhängigen Gutachtern geprüften Zahlen bestätigen unsere Prognose.",
    "geprüften",
    "The figures audited by independent experts confirm our forecast.",
    "Passive extended attribute (Partizip II).",
    "Participial Attributes"
  ],
  [
    "Ein kaum zu überschätzender Faktor für den Erfolg war das Vertrauen im Team.",
    "überschätzender",
    "A factor hard to overestimate for success was the trust within the team.",
    "Gerundivum (zu + Partizip I) = that can/must be.",
    "Participial Attributes"
  ],
  [
    "Die bis Ende des Monats einzureichenden Unterlagen finden Sie im Portal.",
    "einzureichenden",
    "You will find the documents to be submitted by month’s end in the portal.",
    "Separable Gerundivum: einzureichend + -en.",
    "Participial Attributes"
  ],
  [
    "Das im vergangenen Jahr neu eröffnete Museum lockt Besucher aus ganz Europa an.",
    "eröffnete",
    "The museum newly opened in the past year attracts visitors from all over Europe.",
    "Extended Partizip II attribute.",
    "Participial Attributes"
  ],
  [
    "Die unter hohem Zeitdruck entstandene Studie weist einige methodische Lücken auf.",
    "entstandene",
    "The study produced under high time pressure exhibits several methodological gaps.",
    "entstehen → entstanden + -e.",
    "Participial Attributes"
  ],
  [
    "Der für seine präzisen Analysen bekannte Ökonom sprach vor vollem Haus.",
    "bekannte",
    "The economist known for his precise analyses spoke to a full house.",
    "Extended adjective attribute.",
    "Participial Attributes"
  ],
  [
    "Eine ernst zu nehmende Herausforderung bleibt der Fachkräftemangel im Handwerk.",
    "nehmende",
    "A challenge to be taken seriously remains the skilled-labor shortage in the trades.",
    "ernst zu nehmend (Gerundivum).",
    "Participial Attributes"
  ],
  [
    "Die rasch fortschreitende Erwärmung verändert die Flora in den Hochalpen.",
    "fortschreitende",
    "Rapidly advancing warming is changing the flora in the High Alps.",
    "Partizip I of fortschreiten.",
    "Participles"
  ],
  [
    "Die im Vertrag festgehaltenen Fristen sind für beide Seiten verbindlich.",
    "festgehaltenen",
    "The deadlines stipulated in the contract are binding for both sides.",
    "festhalten → festgehalten + -en.",
    "Participial Attributes"
  ],
  [
    "Ein weltweit agierendes Unternehmen muss kulturelle Unterschiede feinfühlig beachten.",
    "agierendes",
    "A globally operating company must observe cultural differences sensitively.",
    "Partizip I of agieren.",
    "Participles"
  ],
  [
    "Die frisch renovierte Altbauwohnung vereint historischen Charme mit moderner Technik.",
    "renovierte",
    "The freshly renovated historic apartment combines period charm with modern technology.",
    "Partizip II of renovieren.",
    "Participles"
  ],
  [
    "Die daraus resultierenden Kosten wurden im ursprünglichen Plan nicht berücksichtigt.",
    "resultierenden",
    "The resulting costs were not factored into the original plan.",
    "resultierend aus (Partizip I).",
    "Participial Attributes"
  ],
  [
    "Der lange Zeit als verschollen geltende Brief tauchte in einem Basler Archiv auf.",
    "geltende",
    "The letter long considered lost turned up in a Basel archive.",
    "gelten als → geltende.",
    "Participial Attributes"
  ],
  [
    "Nach Abschluss der umfangreichen Renovierung erstrahlt das Rathaus in neuem Glanz.",
    "Nach Abschluss",
    "After completion of the extensive renovation, the city hall shines in new splendor.",
    "Nominalization of \"Nachdem ... abgeschlossen wurde\".",
    "Nominalization"
  ],
  [
    "Aufgrund der anhaltenden Trockenheit gilt im gesamten Wald erhöhte Brandgefahr.",
    "Aufgrund der",
    "Due to the persistent drought, heightened fire danger applies throughout the forest.",
    "Nominalization of a weil-clause.",
    "Nominalization"
  ],
  [
    "Infolge der Umstellung auf Ökostrom sanken unsere Emissionen um ein Drittel.",
    "Infolge der",
    "As a consequence of switching to green electricity, our emissions fell by a third.",
    "infolge + genitive.",
    "Nominalization"
  ],
  [
    "Zur Vermeidung unnötiger Wartezeiten bitten wir um vorherige Terminvereinbarung.",
    "Zur Vermeidung",
    "To avoid unnecessary waiting times, we ask for prior appointment booking.",
    "Nominalizes \"um ... zu vermeiden\".",
    "Nominalization"
  ],
  [
    "Bei Eintreten eines Notfalls verständigen Sie bitte sofort die Leitstelle.",
    "Bei Eintreten",
    "Upon the occurrence of an emergency, please notify the control center immediately.",
    "Nominalizes \"wenn ein Notfall eintritt\".",
    "Nominalization"
  ],
  [
    "Vor Beginn der Veranstaltung werden alle Gäste um das Ausschalten ihrer Handys gebeten.",
    "Vor Beginn",
    "Before the start of the event all guests are asked to turn off their phones.",
    "Nominalizes \"bevor die Veranstaltung beginnt\".",
    "Nominalization"
  ],
  [
    "Trotz sorgfältiger Prüfung schlich sich ein kleiner Tippfehler in die Broschüre ein.",
    "Trotz sorgfältiger",
    "Despite careful review a small typo crept into the brochure.",
    "Nominalizes an obwohl-clause.",
    "Nominalization"
  ],
  [
    "Durch den gezielten Ausbau des Radnetzes konnte der Autoverkehr entlastet werden.",
    "Durch den",
    "Through the targeted expansion of the bike network, car traffic could be relieved.",
    "Nominalizes \"indem man ... ausbaute\".",
    "Nominalization"
  ],
  [
    "Ohne eine transparente Kommunikation droht das Vertrauen rasch verloren zu gehen.",
    "Ohne eine",
    "Without transparent communication, trust threatens to be lost quickly.",
    "Nominalizes \"wenn man nicht ... kommuniziert\".",
    "Nominalization"
  ],
  [
    "Mit dem Inkrafttreten der neuen Verordnung ändern sich mehrere Meldepflichten.",
    "Inkrafttreten",
    "With the entry into force of the new regulation, several reporting obligations change.",
    "Nominalized infinitive: das Inkrafttreten.",
    "Nominalization"
  ],
  [
    "Während der gesamten Bauphase bleibt der Fußweg am Fluss vollständig begehbar.",
    "Bauphase",
    "During the entire construction phase the riverside footpath remains fully passable.",
    "begehbar = walkable/passable.",
    "Nominalization"
  ],
  [
    "Nach sorgfältiger Abwägung aller Fakten entschieden wir uns für die zweite Option.",
    "Abwägung",
    "After careful weighing of all facts we decided on the second option.",
    "abwägen → die Abwägung.",
    "Nominalization"
  ],
  [
    "Zwecks besserer Lesbarkeit wurden die Tabellen am Ende des Berichts zusammengefasst.",
    "Zwecks",
    "For the purpose of better readability, the tables were summarized at the end of the report.",
    "zwecks + genitive = for the purpose of.",
    "Nominalization"
  ],
  [
    "Bei Nichtbeachtung dieser Hinweise verfällt der Anspruch auf Garantie.",
    "Nichtbeachtung",
    "In the event of non-observance of these instructions, the warranty claim lapses.",
    "Formal legal nominalization.",
    "Nominalization"
  ],
  [
    "Die Umsetzung der geplanten Maßnahmen erfordert enge Zusammenarbeit aller Ressorts.",
    "Umsetzung",
    "The implementation of the planned measures requires close cooperation of all departments.",
    "umsetzen → die Umsetzung.",
    "Nominalization"
  ],
  [
    "Einige Reisende klagten über die mangelnde Übersichtlichkeit der neuen Fahrpläne.",
    "Übersichtlichkeit",
    "Some travelers complained about the lack of clarity of the new timetables.",
    "übersichtlich → die Übersichtlichkeit.",
    "Nominalization"
  ],
  [
    "Die rasche Ausbreitung neuer Technologien wirft komplexe ethische Fragen auf.",
    "Ausbreitung",
    "The rapid spread of new technologies raises complex ethical questions.",
    "sich ausbreiten → die Ausbreitung.",
    "Nominalization"
  ],
  [
    "Dank seiner schnellen Auffassungsgabe arbeitete er sich binnen Tagen ein.",
    "Auffassungsgabe",
    "Thanks to his quick grasp he got up to speed within days.",
    "die Auffassungsgabe = quick comprehension.",
    "Nominalization"
  ],
  [
    "Die Sicherstellung der Trinkwasserqualität hat für die Gemeinde oberste Priorität.",
    "Sicherstellung",
    "Ensuring drinking water quality has top priority for the municipality.",
    "sicherstellen → die Sicherstellung.",
    "Nominalization"
  ],
  [
    "Zur Förderung junger Talente stiftet die Stadt jährlich fünf Stipendien.",
    "Zur Förderung",
    "To support young talent the city endows five scholarships annually.",
    "fördern → zur Förderung.",
    "Nominalization"
  ],
  [
    "Im Zuge der Modernisierung erhielten alle Klassenzimmer schnelles Glasfaserinternet.",
    "Im Zuge",
    "In the course of modernization all classrooms received fast fiber-optic internet.",
    "im Zuge + genitive = in the course of.",
    "Nominalization"
  ],
  [
    "Die Wahrung der Vertraulichkeit bildet das Fundament jeder ärztlichen Beratung.",
    "Wahrung",
    "Preserving confidentiality forms the foundation of every medical consultation.",
    "wahren → die Wahrung.",
    "Nominalization"
  ],
  [
    "Nach Beendigung des Studiums zog es sie für zwei Jahre nach Hamburg.",
    "Beendigung",
    "After finishing her studies she was drawn to Hamburg for two years.",
    "beenden → die Beendigung.",
    "Nominalization"
  ],
  [
    "Die Beschleunigung der Genehmigungsverfahren steht ganz oben auf der Agenda.",
    "Beschleunigung",
    "Accelerating approval procedures is right at the top of the agenda.",
    "beschleunigen → die Beschleunigung.",
    "Nominalization"
  ],
  [
    "Zur Erhaltung historischer Bausubstanz sind spezialisierte Handwerker unverzichtbar.",
    "Erhaltung",
    "Specialized craftspeople are indispensable for preserving historic building fabric.",
    "erhalten → die Erhaltung.",
    "Nominalization"
  ],
  [
    "Die Vereinfachung bürokratischer Abläufe entlastet kleine Betriebe spürbar.",
    "Vereinfachung",
    "Simplifying bureaucratic workflows noticeably relieves small businesses.",
    "vereinfachen → die Vereinfachung.",
    "Nominalization"
  ],
  [
    "Auf Wunsch vieler Bürgerinnen wurde der Wochenmarkt um einen Freitagstermin erweitert.",
    "Auf Wunsch",
    "At the request of many citizens the weekly market was expanded by a Friday date.",
    "auf Wunsch + genitive.",
    "Nominalization"
  ],
  [
    "Die Einführung des Deutschlandtickets hat den Regionalverkehr spürbar belebt.",
    "Einführung",
    "The introduction of the Deutschlandticket has noticeably revitalized regional transit.",
    "einführen → die Einführung.",
    "Nominalization"
  ],
  [
    "Unter Berücksichtigung aller Nebenkosten bleibt dieses Angebot das wirtschaftlichste.",
    "Berücksichtigung",
    "Taking all ancillary costs into account, this offer remains the most economical.",
    "unter Berücksichtigung + genitive.",
    "Nominalization"
  ],
  [
    "Die Aufklärung über gesunde Ernährung beginnt idealerweise schon im Kindergarten.",
    "Aufklärung",
    "Education about healthy nutrition ideally begins as early as kindergarten.",
    "die Aufklärung = education / Enlightenment.",
    "Nominalization"
  ],
  [
    "Ohne eine verlässliche Finanzierung lässt sich der Ausbau kaum realisieren.",
    "Finanzierung",
    "Without reliable financing the expansion can hardly be realized.",
    "finanzieren → die Finanzierung.",
    "Nominalization"
  ],
  [
    "Die Verbesserung der Arbeitsbedingungen führte zu deutlich weniger Kündigungen.",
    "Verbesserung",
    "Improving working conditions led to significantly fewer resignations.",
    "verbessern → die Verbesserung.",
    "Nominalization"
  ],
  [
    "Zur Stärkung des lokalen Einzelhandels wurden die Plätze neu begrünt.",
    "Stärkung",
    "To strengthen local retail, the squares were newly planted with greenery.",
    "stärken → zur Stärkung.",
    "Nominalization"
  ],
  [
    "In Anbetracht der knappen Zeit beschränkten wir uns auf die drei Hauptpunkte.",
    "In Anbetracht",
    "In view of the short time we limited ourselves to the three main points.",
    "in Anbetracht + genitive.",
    "Nominalization"
  ],
  [
    "Die Vermittlung komplexer Inhalte verlangt Klarheit und lebendige Beispiele.",
    "Vermittlung",
    "Conveying complex content requires clarity and vivid examples.",
    "vermitteln → die Vermittlung.",
    "Nominalization"
  ],
  [
    "Die Anpassung an extreme Wetterlagen wird für Kommunen immer wichtiger.",
    "Anpassung",
    "Adapting to extreme weather conditions is becoming ever more important for municipalities.",
    "sich anpassen → die Anpassung.",
    "Nominalization"
  ],
  [
    "Nach eingehender Beratung stimmte der Ausschuss dem Vorschlag geschlossen zu.",
    "eingehender",
    "After thorough deliberation the committee unanimously agreed to the proposal.",
    "eingehend = thorough/in-depth.",
    "Nominalization"
  ],
  [
    "Die Entstehung der Alpen erstreckte sich über viele Millionen Jahre.",
    "Entstehung",
    "The formation of the Alps spanned many millions of years.",
    "entstehen → die Entstehung.",
    "Nominalization"
  ],
  [
    "Die Verknüpfung von Theorie und Praxis macht dieses Ausbildungsmodell so beliebt.",
    "Verknüpfung",
    "Linking theory and practice makes this training model so popular.",
    "verknüpfen → die Verknüpfung.",
    "Nominalization"
  ],
  [
    "Durch die Einbindung der Nachbarschaft entstand ein lebendiger Gemeinschaftsgarten.",
    "Einbindung",
    "Through involving the neighborhood a vibrant community garden emerged.",
    "einbinden → die Einbindung.",
    "Nominalization"
  ],
  [
    "Sein Auto steht vor der Tür — er muss also schon wieder zurück sein.",
    "muss",
    "His car is parked outside the door — so he must already be back.",
    "Subjective müssen = ~95% certainty.",
    "Subjective Modals"
  ],
  [
    "Das dürfte bei diesem Wetter die mit Abstand angenehmste Route sein.",
    "dürfte",
    "In this weather that is likely by far the most pleasant route.",
    "Subjective dürfte = polite probability (~75%).",
    "Subjective Modals"
  ],
  [
    "Sie könnte den Zug noch erwischt haben, wenn er fünf Minuten Verspätung hatte.",
    "könnte",
    "She might still have caught the train if it was five minutes late.",
    "Subjective können + Perfekt Infinitiv.",
    "Subjective Modals"
  ],
  [
    "Die neue Bäckerei am Marktplatz soll die besten Zimtschnecken der Stadt backen.",
    "soll",
    "The new bakery on the market square is said to bake the best cinnamon rolls in town.",
    "Subjective sollen = hearsay (\"is said to\").",
    "Subjective Modals"
  ],
  [
    "Er will das seltene Gemälde auf einem kleinen Flohmarkt entdeckt haben.",
    "will",
    "He claims to have discovered the rare painting at a small flea market.",
    "Subjective wollen = skeptical claim.",
    "Subjective Modals"
  ],
  [
    "Das kann unmöglich stimmen, ich habe die Zahlen selbst nachgerechnet!",
    "kann",
    "That cannot possibly be true; I checked the numbers myself!",
    "Subjective kann nicht = impossibility.",
    "Subjective Modals"
  ],
  [
    "Es mag zwar sein, dass der Weg länger ist, dafür ist er aber viel schöner.",
    "mag",
    "It may indeed be that the way is longer, yet in return it is much lovelier.",
    "Concessive subjective mögen.",
    "Subjective Modals"
  ],
  [
    "Sie wird wohl noch im Stau stehen, sonst wäre sie längst hier.",
    "wird wohl",
    "She is probably still stuck in traffic, otherwise she would have been here long ago.",
    "Epistemic werden + wohl = assumption.",
    "Subjective Modals"
  ],
  [
    "Der Brief muss versehentlich in den falschen Briefkasten geworfen worden sein.",
    "muss",
    "The letter must have accidentally been dropped into the wrong mailbox.",
    "Subjective müssen + passive past infinitive.",
    "Subjective Modals"
  ],
  [
    "Laut einem lokalen Bericht soll das alte Kino im Herbst wiedereröffnet werden.",
    "soll",
    "According to a local report, the old cinema is said to be reopening in autumn.",
    "Hearsay sollen + passive infinitive.",
    "Subjective Modals"
  ],
  [
    "Das dürfte für die meisten Anwohner eine spürbare Erleichterung bedeuten.",
    "dürfte",
    "That should likely mean a noticeable relief for most residents.",
    "Cautious forecast with dürfte.",
    "Subjective Modals"
  ],
  [
    "Er will von der Fristverlängerung angeblich nichts mitbekommen haben.",
    "will",
    "He allegedly claims not to have heard anything about the deadline extension.",
    "Skeptical subjective wollen.",
    "Subjective Modals"
  ],
  [
    "Komm doch erst mal rein und wärm dich bei einem Tee auf!",
    "doch erst mal",
    "Do come on in first and warm up with a tea!",
    "Warm stacked modal particles.",
    "Modal Particles"
  ],
  [
    "Wie bist du denn überhaupt auf diese geniale Idee gekommen?",
    "denn",
    "How on earth did you actually come up with this brilliant idea?",
    "denn makes questions warm and engaged.",
    "Modal Particles"
  ],
  [
    "Das ist ja wirklich ein unglaublicher Zufall, dich hier zu treffen!",
    "ja",
    "What an incredible coincidence indeed to run into you here!",
    "Unstressed ja marks genuine surprise.",
    "Modal Particles"
  ],
  [
    "Im November wird es hier im Norden halt schon um vier Uhr dunkel.",
    "halt",
    "In November it just gets dark as early as four o’clock here in the north.",
    "halt expresses matter-of-fact acceptance.",
    "Modal Particles"
  ],
  [
    "Mach dir keinen Stress, das kriegen wir morgen früh schon hin!",
    "schon",
    "Don’t stress, we’ll get that sorted out tomorrow morning, don’t worry!",
    "Unstressed schon reassures the listener.",
    "Modal Particles"
  ],
  [
    "Kannst du mir mal kurz das Werkzeug aus dem Schrank reichen?",
    "mal kurz",
    "Can you just hand me the tool from the cabinet real quick?",
    "mal softens requests casually.",
    "Modal Particles"
  ],
  [
    "Du hast mir doch selbst versprochen, pünktlich da zu sein!",
    "doch",
    "You promised me yourself, remember, to be there on time!",
    "doch appeals to shared knowledge.",
    "Modal Particles"
  ],
  [
    "Willst du etwa bei diesem Platzregen ohne Schirm losgehen?",
    "etwa",
    "You’re not seriously planning to head out in this downpour without an umbrella?",
    "etwa signals incredulity in questions.",
    "Modal Particles"
  ],
  [
    "Manche Dinge brauchen eben ihre Zeit, bis sie richtig reifen.",
    "eben",
    "Some things simply take their time until they truly mature.",
    "eben = just/simply (resigned wisdom).",
    "Modal Particles"
  ],
  [
    "Wo habe ich bloß meine Schlüssel wieder hingesteckt?",
    "bloß",
    "Where on earth did I put my keys again?",
    "bloß intensifies a bewildered question.",
    "Modal Particles"
  ],
  [
    "Nimm dir ruhig noch ein Stück Kuchen, es ist genug für alle da!",
    "ruhig",
    "Feel free to take another piece of cake, there is plenty for everyone!",
    "Unstressed ruhig = generous permission.",
    "Modal Particles"
  ],
  [
    "Eigentlich wollte ich heute früh schlafen gehen, aber das Buch war zu fesselnd.",
    "Eigentlich",
    "Actually I wanted to go to sleep early today, but the book was too gripping.",
    "eigentlich sets up a gentle contrast.",
    "Modal Particles"
  ],
  [
    "Wir fahren ohnehin nächste Woche nach München, da können wir es mitnehmen.",
    "ohnehin",
    "We’re driving to Munich next week anyway, so we can take it along.",
    "ohnehin = anyway/regardless.",
    "Modal Particles"
  ],
  [
    "Das habe ich mir irgendwie schon gedacht, als er so zögerte.",
    "irgendwie",
    "I somehow already thought so when he hesitated like that.",
    "irgendwie = somehow (hedging).",
    "Modal Particles"
  ],
  [
    "Er ist zwar ruhig, hat es aber faustdick hinter den Ohren.",
    "zwar",
    "He may be quiet, yet he is sharper/more mischievous than he lets on.",
    "Idiom + zwar...aber.",
    "Modal Particles"
  ],
  [
    "Im Norden blieb es sonnig, wohingegen in den Alpen heftiger Regen fiel.",
    "wohingegen",
    "In the north it stayed sunny, whereas heavy rain fell in the Alps.",
    "wohingegen = whereas (verb-final).",
    "Connectors"
  ],
  [
    "Wir unterstützen den Antrag, sofern alle Sicherheitsauflagen erfüllt werden.",
    "sofern",
    "We support the application provided all safety requirements are met.",
    "sofern = provided that (verb-final).",
    "Connectors"
  ],
  [
    "Der Umzug fiel uns leicht, zumal uns viele Freunde tatkräftig halfen.",
    "zumal",
    "The move was easy for us, especially since many friends actively helped us.",
    "zumal = especially since (verb-final).",
    "Connectors"
  ],
  [
    "Die Frist war äußerst knapp; dennoch lieferte das Team makellose Arbeit ab.",
    "dennoch",
    "The deadline was extremely tight; nevertheless the team delivered flawless work.",
    "dennoch = nevertheless (V2).",
    "Connectors"
  ],
  [
    "Er hat viel Erfahrung; allerdings kennt er den Schweizer Markt noch nicht genau.",
    "allerdings",
    "He has lots of experience; however, he does not yet know the Swiss market closely.",
    "allerdings = however.",
    "Connectors"
  ],
  [
    "Du kannst gern mitfahren, vorausgesetzt, dass du pünktlich am Treffpunkt bist.",
    "vorausgesetzt",
    "You are welcome to ride along, provided that you are at the meeting point on time.",
    "vorausgesetzt, dass = provided that.",
    "Connectors"
  ],
  [
    "Der Vorschlag ist insofern sinnvoll, als er langfristig Kosten spart.",
    "insofern",
    "The proposal makes sense insofar as it saves costs in the long run.",
    "insofern ..., als = insofar as.",
    "Connectors"
  ],
  [
    "Sie löste die Aufgabe, indem sie das Problem in kleine Teilfragen zerlegte.",
    "indem",
    "She solved the task by breaking the problem down into small sub-questions.",
    "indem = by -ing (verb-final).",
    "Connectors"
  ],
  [
    "Dadurch, dass wir früh reservierten, bekamen wir die besten Plätze im Saal.",
    "Dadurch, dass",
    "By booking early, we got the best seats in the hall.",
    "dadurch, dass = through the fact that.",
    "Connectors"
  ],
  [
    "Der Film war keineswegs langweilig, vielmehr fesselte er bis zur letzten Minute.",
    "vielmehr",
    "The film was by no means boring; rather, it captivated until the final minute.",
    "vielmehr = rather/instead (V2).",
    "Connectors"
  ],
  [
    "Die beiden Entwürfe ähneln sich auf den ersten Blick, weichen im Detail jedoch deutlich ab.",
    "jedoch",
    "The two drafts resemble each other at first glance, yet differ markedly in detail.",
    "jedoch = however.",
    "Connectors"
  ],
  [
    "Solange die Bauarbeiten andauern, wird der Bus über den Ring umgeleitet.",
    "Solange",
    "As long as the construction lasts, the bus is rerouted via the ring road.",
    "solange = as long as (verb-final).",
    "Connectors"
  ],
  [
    "Ehe wir eine endgültige Zusage geben, müssen wir die Finanzierung klären.",
    "Ehe",
    "Before we give a final commitment, we must clarify the financing.",
    "ehe = elevated synonym of bevor.",
    "Connectors"
  ],
  [
    "Selbst wenn es am Sonntag regnen sollte, lassen wir uns die Laune nicht verderben.",
    "Selbst wenn",
    "Even if it should rain on Sunday, we won’t let our mood be spoiled.",
    "selbst wenn = even if.",
    "Connectors"
  ],
  [
    "Anstatt dass wir lange diskutieren, testen wir die Idee einfach im Kleinen.",
    "Anstatt dass",
    "Instead of us debating for a long time, let’s simply test the idea on a small scale.",
    "anstatt dass (different or emphasized subjects).",
    "Connectors"
  ],
  [
    "Die Nachfrage stieg stark an, sodass die Produktion ausgeweitet werden musste.",
    "sodass",
    "Demand rose sharply, so that production had to be expanded.",
    "sodass = so that (result).",
    "Connectors"
  ],
  [
    "Die beiden Konzepte widersprechen sich nicht, sondern ergänzen einander ideal.",
    "ergänzen einander",
    "The two concepts do not contradict each other, but rather complement one another ideally.",
    "einander = one another.",
    "Connectors"
  ],
  [
    "Hingegen zeigte die zweite Messreihe eine überraschend stabile Entwicklung.",
    "Hingegen",
    "By contrast, the second series of measurements showed a surprisingly stable trend.",
    "hingegen = on the other hand.",
    "Connectors"
  ],
  [
    "Inzwischen haben fast alle Kommunen ihre Anträge digitalisiert.",
    "Inzwischen",
    "Meanwhile almost all municipalities have digitized their applications.",
    "inzwischen = meanwhile.",
    "Connectors"
  ],
  [
    "Folglich müssen wir den Zeitplan um zwei Wochen nach hinten verschieben.",
    "Folglich",
    "Consequently we must push the schedule back by two weeks.",
    "folglich = consequently (V2).",
    "Connectors"
  ],
  [
    "Obendrein bietet der neue Tarif kostenlose Fahrradmitnahme im Regionalzug.",
    "Obendrein",
    "On top of that, the new fare offers free bicycle transport on regional trains.",
    "obendrein = on top of that (V2).",
    "Connectors"
  ],
  [
    "Weder die hohen Kosten noch das schlechte Wetter konnten die Freiwilligen stoppen.",
    "Weder",
    "Neither the high costs nor the bad weather could stop the volunteers.",
    "weder ... noch.",
    "Connectors"
  ],
  [
    "Teils aus Neugier, teils aus beruflichem Interesse besuchte er die Fachmesse.",
    "Teils",
    "Partly out of curiosity, partly out of professional interest, he attended the trade fair.",
    "teils ... teils = partly ... partly.",
    "Connectors"
  ],
  [
    "Soweit ich weiß, wird die Ausstellung noch bis Ende November verlängert.",
    "Soweit",
    "As far as I know, the exhibition is being extended until the end of November.",
    "soweit = as far as.",
    "Connectors"
  ],
  [
    "Kaum dass wir den Bahnhof verlassen hatten, brach die Sonne durch die Wolken.",
    "Kaum dass",
    "Scarcely had we left the station when the sun broke through the clouds.",
    "kaum dass = scarcely/no sooner.",
    "Connectors"
  ],
  [
    "Umso erfreulicher war es, dass alle Teilnehmenden begeistert mitwirkten.",
    "Umso erfreulicher",
    "All the more gratifying was it that all participants enthusiastically took part.",
    "umso + comparative = all the more.",
    "Connectors"
  ],
  [
    "Dessen ungeachtet hielt die Forscherin unbeirrt an ihrer Methode fest.",
    "Dessen ungeachtet",
    "Notwithstanding that, the researcher steadfastly held to her method.",
    "Elevated concessive connector.",
    "Connectors"
  ],
  [
    "Gleichzeitig darf man die sozialen Folgen des Strukturwandels nicht übersehen.",
    "Gleichzeitig",
    "At the same time one must not overlook the social consequences of structural change.",
    "gleichzeitig = simultaneously.",
    "Connectors"
  ],
  [
    "Demzufolge ist eine frühzeitige Abstimmung mit allen Partnern unerlässlich.",
    "Demzufolge",
    "Accordingly, early coordination with all partners is indispensable.",
    "demzufolge = accordingly (V2).",
    "Connectors"
  ],
  [
    "Nichtsdestotrotz blicken viele mittelständische Betriebe optimistisch nach vorn.",
    "Nichtsdestotrotz",
    "Nevertheless many mid-sized enterprises look forward optimistically.",
    "nichtsdestotrotz = nonetheless.",
    "Connectors"
  ],
  [
    "Während in der einen Region Fachkräfte fehlen, suchen anderswo Absolventen Stellen.",
    "anderswo",
    "While skilled workers are lacking in one region, elsewhere graduates seek positions.",
    "anderswo = elsewhere.",
    "Connectors"
  ],
  [
    "Je transparenter ein Verfahren gestaltet ist, desto größer ist das öffentliche Vertrauen.",
    "gestaltet",
    "The more transparently a procedure is designed, the greater public trust is.",
    "je ... desto.",
    "Connectors"
  ],
  [
    "Nicht zuletzt dank der ehrenamtlichen Helfer wurde das Stadtfest ein voller Erfolg.",
    "Nicht zuletzt",
    "Not least thanks to the volunteer helpers, the city festival became a complete success.",
    "nicht zuletzt = not least.",
    "Connectors"
  ],
  [
    "Obschon der Roman vor über hundert Jahren erschien, wirkt er verblüffend aktuell.",
    "Obschon",
    "Although the novel appeared over a hundred years ago, it feels astonishingly current.",
    "obschon = elevated synonym of obwohl.",
    "Connectors"
  ],
  [
    "Stattdessen schlug die Kommission einen stufenweisen Übergang vor.",
    "Stattdessen",
    "Instead, the commission proposed a phased transition.",
    "stattdessen = instead (V2).",
    "Connectors"
  ],
  [
    "Jedenfalls sollten wir diese Option im nächsten Meeting ausführlich erörtern.",
    "Jedenfalls",
    "In any case we should discuss this option thoroughly in the next meeting.",
    "jedenfalls = in any case.",
    "Connectors"
  ],
  [
    "Im Übrigen gelten für Studierende ermäßigte Eintrittspreise in allen Häusern.",
    "Im Übrigen",
    "Incidentally/moreover, reduced admission prices apply to students in all venues.",
    "im Übrigen = moreover/by the way.",
    "Connectors"
  ],
  [
    "Kurz gesagt: Qualität entsteht dort, wo man sich Zeit für Details nimmt.",
    "Kurz gesagt",
    "In short: quality emerges where one takes time for details.",
    "kurz gesagt = in short.",
    "Connectors"
  ],
  [
    "Nach langer Diskussion traf der Stadtrat endlich eine wegweisende Entscheidung.",
    "traf",
    "After long discussion the city council finally made a landmark decision.",
    "eine Entscheidung treffen.",
    "Funktionsverbgefüge"
  ],
  [
    "Die Stadt stellt jungen Künstlerinnen günstige Atelierräume zur Verfügung.",
    "zur Verfügung",
    "The city makes affordable studio spaces available to young artists.",
    "zur Verfügung stellen.",
    "Funktionsverbgefüge"
  ],
  [
    "Wir ziehen ernsthaft in Betracht, unsere Niederlassung nach Leipzig zu verlegen.",
    "in Betracht",
    "We are seriously considering relocating our branch to Leipzig.",
    "in Betracht ziehen.",
    "Funktionsverbgefüge"
  ],
  [
    "Die neuen Datenschutzregeln treten bereits am ersten Juli in Kraft.",
    "in Kraft",
    "The new data privacy rules enter into force as early as July first.",
    "in Kraft treten.",
    "Funktionsverbgefüge"
  ],
  [
    "Mehrere Umweltverbände übten deutliche Kritik an dem Bauvorhaben.",
    "übten",
    "Several environmental associations voiced clear criticism of the construction project.",
    "Kritik üben an + dat.",
    "Funktionsverbgefüge"
  ],
  [
    "Ich möchte Ihnen für Ihre hervorragende Arbeit meinen Dank zum Ausdruck bringen.",
    "zum Ausdruck",
    "I would like to express my thanks to you for your outstanding work.",
    "zum Ausdruck bringen.",
    "Funktionsverbgefüge"
  ],
  [
    "Die Behörde hat unseren Einspruch schriftlich zur Kenntnis genommen.",
    "zur Kenntnis",
    "The authority has formally acknowledged our objection in writing.",
    "zur Kenntnis nehmen.",
    "Funktionsverbgefüge"
  ],
  [
    "Niemand sollte leichtfertig seine Gesundheit aufs Spiel setzen.",
    "aufs Spiel",
    "Nobody should recklessly put their health at risk.",
    "aufs Spiel setzen.",
    "Funktionsverbgefüge"
  ],
  [
    "Durch das neue Förderprogramm kam die Sanierung endlich in Gang.",
    "in Gang",
    "Through the new funding program the renovation finally got underway.",
    "in Gang kommen.",
    "Funktionsverbgefüge"
  ],
  [
    "Sie stellte die Verlässlichkeit der veralteten Statistik offen in Frage.",
    "in Frage",
    "She openly called the reliability of the outdated statistics into question.",
    "in Frage stellen.",
    "Funktionsverbgefüge"
  ],
  [
    "Die Vorbereitung der internationalen Konferenz nahm drei Monate in Anspruch.",
    "in Anspruch",
    "Preparing the international conference took up three months.",
    "in Anspruch nehmen.",
    "Funktionsverbgefüge"
  ],
  [
    "Er brachte das heikle Thema gleich zu Beginn der Sitzung zur Sprache.",
    "zur Sprache",
    "He brought up the delicate topic right at the start of the meeting.",
    "zur Sprache bringen.",
    "Funktionsverbgefüge"
  ],
  [
    "Wir müssen dafür Sorge tragen, dass alle Sicherheitsstandards erfüllt sind.",
    "Sorge tragen",
    "We must see to it that all safety standards are met.",
    "Sorge tragen dafür = ensure.",
    "Funktionsverbgefüge"
  ],
  [
    "Der Antrag wurde vom Ausschuss nach kurzer Prüfung zu Fall gebracht.",
    "zu Fall",
    "The motion was brought down by the committee after a brief review.",
    "zu Fall bringen = topple/defeat.",
    "Funktionsverbgefüge"
  ],
  [
    "Die Ergebnisse der Befragung stehen nun der gesamten Öffentlichkeit zur Verfügung.",
    "stehen",
    "The results of the survey are now available to the entire public.",
    "zur Verfügung stehen (state).",
    "Funktionsverbgefüge"
  ],
  [
    "Wir fahren morgen früh wegen der Tagung mit dem ICE nach Frankfurt.",
    "wegen der Tagung",
    "Tomorrow morning we are taking the ICE to Frankfurt because of the conference.",
    "TeKaMoLo: Temporal → Kausal → Modal → Lokal.",
    "Word Order"
  ],
  [
    "Sie hat gestern aus Zeitmangel hastig im Stehen gefrühstückt.",
    "aus Zeitmangel",
    "Yesterday, for lack of time, she hastily ate breakfast standing up.",
    "TeKaMoLo rhythm in Mittelfeld.",
    "Word Order"
  ],
  [
    "Er ist letzte Woche trotz starker Erkältung mit dem Fahrrad ins Büro gefahren.",
    "trotz starker",
    "Last week, despite a bad cold, he rode his bike to the office.",
    "TeKaMoLo order.",
    "Word Order"
  ],
  [
    "Wir haben in diesem Quartal deutlich mehr erreicht als im gesamten Vorjahr.",
    "als im gesamten",
    "This quarter we achieved significantly more than in the entire previous year.",
    "Nachfeld placement of heavy comparison.",
    "Word Order"
  ],
  [
    "Ausgerechnet am Tag unseres Umzugs streikte der einzige Aufzug im Haus!",
    "Ausgerechnet",
    "Of all days on the day of our move, the only elevator in the building broke down!",
    "Vorfeld focus with Ausgerechnet.",
    "Word Order"
  ],
  [
    "Noch nie zuvor hatte ich eine so klare Sicht über den gesamten Bodensee.",
    "Noch nie zuvor",
    "Never before had I had such a clear view across all of Lake Constance.",
    "Emphatic Vorfeld + V2 inversion.",
    "Word Order"
  ],
  [
    "Laut einer aktuellen Erhebung ist der Anteil von E-Bikes um fünfzehn Prozent gestiegen.",
    "um fünfzehn",
    "According to a recent survey, the share of e-bikes rose by fifteen percent.",
    "steigen um = rise BY.",
    "Media & Data"
  ],
  [
    "Die Arbeitslosenquote sank im Frühjahr auf den niedrigsten Stand seit fünf Jahren.",
    "auf den",
    "The unemployment rate fell in spring to the lowest level in five years.",
    "sinken auf = fall TO.",
    "Media & Data"
  ],
  [
    "Aus der vorgelegten Grafik geht klar hervor, dass sich der Trend stabilisiert.",
    "geht klar hervor",
    "From the presented chart it clearly emerges that the trend is stabilizing.",
    "hervorgehen aus.",
    "Media & Data"
  ],
  [
    "Die Zahlen stagnieren seit zwei Quartalen auf einem vergleichsweise hohen Niveau.",
    "stagnieren",
    "The figures have been stagnating for two quarters at a comparatively high level.",
    "das Niveau = level/standard.",
    "Media & Data"
  ],
  [
    "Die Ausgaben für Forschung und Entwicklung haben sich binnen zehn Jahren verdoppelt.",
    "verdoppelt",
    "Spending on research and development doubled within ten years.",
    "sich verdoppeln = to double.",
    "Media & Data"
  ],
  [
    "Im Gegensatz zum Vorjahr verzeichnete der Tourismus einen spürbaren Aufschwung.",
    "verzeichnete",
    "In contrast to the previous year, tourism recorded a noticeable upswing.",
    "verzeichnen = to record/register.",
    "Media & Data"
  ],
  [
    "Die Redaktion prüft jede Meldung sorgfältig aus mindestens zwei unabhängigen Quellen.",
    "Quellen",
    "The editorial team carefully verifies every report from at least two independent sources.",
    "die Quelle = source.",
    "Media & Data"
  ],
  [
    "Ein fundierter Kommentar trennt sauber zwischen gesicherten Fakten und eigener Bewertung.",
    "Bewertung",
    "A well-founded commentary cleanly separates verified facts from personal evaluation.",
    "die Bewertung = assessment.",
    "Media & Data"
  ],
  [
    "Die Studie basiert auf einer repräsentativen Stichprobe von dreitausend Haushalten.",
    "basiert auf",
    "The study is based on a representative sample of three thousand households.",
    "basieren auf + dative.",
    "Academic"
  ],
  [
    "Die Autoren ziehen daraus den Schluss, dass frühe Sprachförderung nachhaltig wirkt.",
    "Schluss",
    "From this the authors draw the conclusion that early language support works sustainably.",
    "einen Schluss ziehen = draw a conclusion.",
    "Academic"
  ],
  [
    "In Wien bestellt man im Sommer statt einer Schorle gern einen gespritzten Apfelsaft.",
    "gespritzten",
    "In Vienna in summer one gladly orders a \"gespritzter Apfelsaft\" instead of a Schorle.",
    "Austrian Standard German!",
    "DACH"
  ],
  [
    "In Österreich heißen Kartoffeln im Alltag oft Erdäpfel und Tomaten Paradeiser.",
    "Erdäpfel",
    "In Austria potatoes are often called Erdäpfel and tomatoes Paradeiser in daily life.",
    "Classic Austriazismen.",
    "DACH"
  ],
  [
    "In Zürich fährt fast jede zweite Pendlerin bei schönem Wetter mit dem Velo.",
    "Velo",
    "In Zurich almost every second commuter rides a Velo (bicycle) in nice weather.",
    "Classic Swiss Helvetism.",
    "DACH"
  ],
  [
    "In der Schweiz verabschiedet man sich freundlich mit „Ade“ oder „Uf Wiederluege“.",
    "verabschiedet",
    "In Switzerland people say goodbye warmly with \"Ade\" or \"Uf Wiederluege\".",
    "sich verabschieden = say goodbye.",
    "DACH"
  ],
  [
    "In Hamburg und an der gesamten Küste sagt man morgens wie abends „Moin“.",
    "Moin",
    "In Hamburg and along the entire coast people say \"Moin\" morning and evening.",
    "Northern German greeting.",
    "DACH"
  ],
  [
    "In Bayern und Österreich gehört „Servus“ zu den wärmsten Grüßen unter Freunden.",
    "Servus",
    "In Bavaria and Austria \"Servus\" is among the warmest greetings among friends.",
    "Works for both hello and goodbye!",
    "DACH"
  ],
  [
    "In der Schweiz schreibt man „Fußball“ und „Straße“ offiziell immer mit Doppel-s.",
    "Doppel-s",
    "In Switzerland \"Fußball\" and \"Straße\" are officially always written with double-s.",
    "Swiss orthography drops ß.",
    "DACH"
  ],
  [
    "In Österreich beginnt das Jahr offiziell mit dem Monat Jänner statt Januar.",
    "Jänner",
    "In Austria the year officially begins with the month Jänner instead of Januar.",
    "Official Austrian Standard German.",
    "DACH"
  ],
  [
    "Ein „Sessel“ ist in Österreich ein ganz normaler Stuhl, kein Polstersessel!",
    "Stuhl",
    "A \"Sessel\" in Austria is a completely normal chair, not an armchair!",
    "Fun DACH lexical distinction.",
    "DACH"
  ],
  [
    "Die Schweizer Bundesbahnen sind weltweit für ihren präzisen Taktfahrplan bekannt.",
    "Taktfahrplan",
    "Swiss Federal Railways are known worldwide for their precise regular-interval timetable.",
    "der Taktfahrplan = clock-face schedule.",
    "DACH"
  ],
  [
    "Im Vorstellungsgespräch sollte man eigene Stärken selbstbewusst, aber sachlich schildern.",
    "sachlich",
    "In a job interview one should describe one’s strengths confidently yet matter-of-factly.",
    "sachlich = objective/matter-of-fact.",
    "Work"
  ],
  [
    "Konstruktive Kritik zielt darauf ab, Prozesse zu verbessern, statt Schuldige zu suchen.",
    "zielt darauf ab",
    "Constructive criticism aims to improve processes rather than look for someone to blame.",
    "abzielen auf = aim at.",
    "Work"
  ],
  [
    "Eine klare Priorisierung verhindert, dass sich Teams im Tagesgeschäft verzetteln.",
    "verzetteln",
    "Clear prioritization prevents teams from getting bogged down in day-to-day trivia.",
    "sich verzetteln = get bogged down.",
    "Work"
  ],
  [
    "Bei Verhandlungen lohnt es sich, die Interessen der Gegenseite genau auszuloten.",
    "auszuloten",
    "In negotiations it pays to sound out the other side’s interests carefully.",
    "ausloten = sound out/explore.",
    "Work"
  ],
  [
    "Das Start-up konnte innerhalb eines Jahres drei namhafte Investoren gewinnen.",
    "namhafte",
    "Within a year the startup managed to win three renowned investors.",
    "namhaft = reputable/well-known.",
    "Work"
  ],
  [
    "Die Lieferkette wurde diversifiziert, um künftige Engpässe besser abzufedern.",
    "Engpässe",
    "The supply chain was diversified to better cushion future bottlenecks.",
    "der Engpass = bottleneck.",
    "Work"
  ],
  [
    "Für den Markteintritt in der Schweiz erstellten wir eine maßgeschneiderte Strategie.",
    "maßgeschneiderte",
    "For market entry in Switzerland we drew up a tailor-made strategy.",
    "maßgeschneidert = tailor-made.",
    "Work"
  ],
  [
    "Der Schutz persönlicher Daten genießt im europäischen Raum einen hohen Stellenwert.",
    "Stellenwert",
    "The protection of personal data enjoys high importance in the European sphere.",
    "der Stellenwert = priority/status.",
    "Society"
  ],
  [
    "Moderne Wärmepumpen tragen maßgeblich dazu bei, den Gasverbrauch zu drosseln.",
    "drosseln",
    "Modern heat pumps contribute decisively to curbing gas consumption.",
    "drosseln = throttle/curb.",
    "Environment"
  ],
  [
    "Die Renaturierung ehemaliger Flussarme schützt Städte wirksam vor Hochwasser.",
    "Renaturierung",
    "Restoring former river channels effectively protects cities from flooding.",
    "die Renaturierung = ecological restoration.",
    "Environment"
  ],
  [
    "Immer mehr Kommunen setzen auf begrünte Dächer, um die Sommerhitze zu mildern.",
    "mildern",
    "More and more municipalities rely on green roofs to mitigate summer heat.",
    "mildern = soften/mitigate.",
    "Environment"
  ],
  [
    "Die Kreislaufwirtschaft zielt darauf ab, Rohstoffe möglichst lange im Umlauf zu halten.",
    "Kreislaufwirtschaft",
    "The circular economy aims to keep raw materials in circulation as long as possible.",
    "Kreislauf + Wirtschaft.",
    "Environment"
  ],
  [
    "In der medizinischen Forschung ermöglichen große Datenbanken völlig neue Einblicke.",
    "Einblicke",
    "In medical research large databases enable completely new insights.",
    "der Einblick = insight.",
    "Science"
  ],
  [
    "Vor der Zulassung muss jedes Medikament strenge klinische Prüfphasen durchlaufen.",
    "durchlaufen",
    "Before approval every medication must undergo strict clinical trial phases.",
    "inseparable durchLAUFEN = undergo.",
    "Science"
  ],
  [
    "Die Zusammenarbeit zwischen Universitäten und Handwerk fördert praxisnahe Innovationen.",
    "praxisnahe",
    "Collaboration between universities and trades fosters practical innovations.",
    "praxisnah = close to practice.",
    "Science"
  ],
  [
    "Ein guter Vortrag beginnt mit einer Frage, die das Publikum sofort neugierig macht.",
    "Publikum",
    "A good talk begins with a question that immediately makes the audience curious.",
    "das Publikum = audience (singular!).",
    "Communication"
  ],
  [
    "Er verstand es meisterhaft, komplizierte Zusammenhänge in einfachen Bildern zu erklären.",
    "Zusammenhänge",
    "He knew masterfully how to explain complex interconnections in simple images.",
    "der Zusammenhang = context/connection.",
    "Communication"
  ],
  [
    "Man sollte Behauptungen in sozialen Netzwerken stets kritisch hinterfragen.",
    "hinterfragen",
    "One should always critically question claims on social networks.",
    "hinterfragen (inseparable) = question critically.",
    "Media"
  ],
  [
    "Die Debatte verlief hitzig, blieb aber erfreulicherweise durchweg respektvoll.",
    "durchweg",
    "The debate ran heated, yet gratifyingly remained respectful throughout.",
    "durchweg = throughout/consistently.",
    "Debate"
  ],
  [
    "Seine Gelassenheit in angespannten Situationen beeindruckt alle Kolleginnen.",
    "Gelassenheit",
    "His composure in tense situations impresses all colleagues.",
    "die Gelassenheit = serenity/composure.",
    "People"
  ],
  [
    "Sie verfügt über ein feines Gespür dafür, wann man reden und wann man zuhören sollte.",
    "Gespür",
    "She possesses a keen instinct for when to speak and when to listen.",
    "das Gespür = intuition/sense.",
    "People"
  ],
  [
    "Hinter diesem schlichten Entwurf verbirgt sich eine erstaunliche technische Raffinesse.",
    "verbirgt sich",
    "Behind this simple design hides an astonishing technical sophistication.",
    "sich verbergen = be hidden.",
    "Design"
  ],
  [
    "Die Ausstellung schlägt eine faszinierende Brücke zwischen Klassik und Gegenwart.",
    "Brücke",
    "The exhibition builds a fascinating bridge between classicism and the present.",
    "eine Brücke schlagen = bridge a gap.",
    "Culture"
  ],
  [
    "Das Ensemble begeisterte mit einer frischen, unverbrauchten Interpretation Beethovens.",
    "Interpretation",
    "The ensemble thrilled with a fresh, unjaded interpretation of Beethoven.",
    "unverbraucht = fresh/unworn.",
    "Culture"
  ],
  [
    "Beim Lesen historischer Romane taucht man mühelos in vergangene Lebenswelten ein.",
    "taucht",
    "When reading historical novels one effortlessly immerses oneself in bygone worlds.",
    "eintauchen = dive/immerse into.",
    "Culture"
  ],
  [
    "Die kleine Berghütte bot nach dem plötzlichen Wettersturz willkommenen Schutz.",
    "Wettersturz",
    "The small mountain hut offered welcome shelter after the sudden weather drop.",
    "der Wettersturz = abrupt weather plunge.",
    "Nature"
  ],
  [
    "Ausdauer, Neugier und Freude am Lernen bilden das beste Fundament für echte Sprachkompetenz.",
    "Sprachkompetenz",
    "Perseverance, curiosity, and joy in learning form the best foundation for true language proficiency.",
    "die Sprachkompetenz.",
    "Education"
  ],
  [
    "Ich freue mich jedes Mal, wenn mir ein idiomatischer Ausdruck ganz spontan einfällt.",
    "einfällt",
    "I am delighted every time an idiomatic expression spontaneously comes to mind.",
    "jemandem einfallen = occur to someone.",
    "Education"
  ],
  [
    "Je öfter man mutig drauflos spricht, desto schneller schwindet die Scheu vor Fehlern.",
    "schwindet",
    "The more often one speaks boldly away, the faster the shyness about mistakes fades.",
    "schwinden = dwindle/fade.",
    "Education"
  ],
  [
    "Die sorgfältige Pflege alter Obstsorten bewahrt wertvolle genetische Vielfalt.",
    "bewahrt",
    "The careful cultivation of heirloom fruit varieties preserves valuable genetic diversity.",
    "bewahren = preserve/safeguard.",
    "Nature"
  ],
  [
    "Viele Altstädte im deutschsprachigen Raum bestechen durch ihre geschlossene Architektur.",
    "bestechen",
    "Many old towns in the German-speaking world captivate with their cohesive architecture.",
    "bestechen durch = captivate by.",
    "Travel"
  ],
  [
    "Der Zug über den Gotthard verbindet den deutschsprachigen Norden rasch mit dem Tessin.",
    "verbindet",
    "The train over the Gotthard swiftly connects the German-speaking north with Ticino.",
    "verbinden = connect.",
    "DACH"
  ],
  [
    "Beim gemeinsamen Kochen entstehen oft die lebendigsten und ehrlichsten Gespräche.",
    "entstehen",
    "While cooking together, the liveliest and most honest conversations often arise.",
    "entstehen = arise/emerge.",
    "Everyday"
  ],
  [
    "Eine durchdachte Raumaufteilung lässt selbst kleine Wohnungen großzügig wirken.",
    "großzügig",
    "A thoughtful room layout makes even small apartments feel spacious.",
    "großzügig = spacious / generous.",
    "Home"
  ],
  [
    "Er hat die Gabe, selbst trockene Zahlen in eine packende Geschichte zu verwandeln.",
    "Gabe",
    "He has the gift of turning even dry numbers into a gripping story.",
    "die Gabe = gift/talent.",
    "People"
  ],
  [
    "Die freiwillige Feuerwehr leistet in ländlichen Gemeinden einen unverzichtbaren Dienst.",
    "unverzichtbaren",
    "The volunteer fire department renders an indispensable service in rural municipalities.",
    "unverzichtbar = indispensable.",
    "Society"
  ],
  [
    "Dank vorausschauender Planung blieben wir deutlich unter dem veranschlagten Budget.",
    "vorausschauender",
    "Thanks to forward-looking planning we stayed well under the estimated budget.",
    "vorausschauend = foresighted.",
    "Work"
  ],
  [
    "Das Gespräch endete in einer konstruktiven Stimmung mit klaren nächsten Schritten.",
    "Stimmung",
    "The meeting ended in a constructive mood with clear next steps.",
    "konstruktiv = constructive.",
    "Work"
  ],
  [
    "Nach Jahren des Lernens spüre ich endlich den eigenen Rhythmus der deutschen Sprache.",
    "Rhythmus",
    "After years of learning I finally feel the distinct rhythm of the German language.",
    "der Rhythmus = rhythm.",
    "Education"
  ],
  [
    "Manche Wörter lassen sich kaum übersetzen, weil sie ein ganzes Lebensgefühl einfangen.",
    "Lebensgefühl",
    "Some words can hardly be translated because they capture an entire outlook on life.",
    "das Lebensgefühl = attitude/feeling toward life.",
    "Language"
  ],
  [
    "Feierabend, Fernweh und Geborgenheit gehören zu den ausdrucksstärksten deutschen Wörtern.",
    "Geborgenheit",
    "Feierabend, Fernweh, and Geborgenheit belong to the most expressive German words.",
    "die Geborgenheit = feeling of sheltered warmth.",
    "Language"
  ],
  [
    "Wer genau zuhört, erkennt an kleinen Nuancen sofort die wahre Absicht eines Sprechers.",
    "Nuancen",
    "Whoever listens closely recognizes a speaker’s true intention immediately from small nuances.",
    "die Nuance = nuance.",
    "Language"
  ],
  [
    "Mit jedem gelesenen Artikel wächst das Vertrauen in das eigene Sprachgefühl.",
    "Sprachgefühl",
    "With every article read, confidence in one’s own feel for the language grows.",
    "das Sprachgefühl = linguistic intuition.",
    "Education"
  ],
  [
    "Am Ende zählt nicht Perfektion, sondern die Freude an echter menschlicher Verständigung.",
    "Verständigung",
    "In the end what counts is not perfection, but the joy of genuine human understanding.",
    "die Verständigung = mutual understanding.",
    "Language"
  ]
];

export const germanB2ExtraDeck: DeckCard[] = ROWS.map(([sentence, clozeTarget, translation, literalNote, grammarTag], i) => ({
  id: 'de-b2-' + (i + 1),
  level: 'B2',
  freqBand: 'top-3000',
  sentence,
  clozeTarget,
  translation,
  literalNote,
  grammarTag
}));

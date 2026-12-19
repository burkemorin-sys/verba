import { DeckCard } from '../../types';

const ROWS: [string, string, string, string, string][] = [
  [
    "Die Sprecherin des Ministeriums erklärte, die Verhandlungen befänden sich auf der Zielgeraden.",
    "befänden",
    "The ministry spokesperson stated that the negotiations were on the home stretch.",
    "3pl fallback Konj. II (befänden) since Konj. I matches Indicative.",
    "Konjunktiv I"
  ],
  [
    "Der Klinikdirektor betonte, die neue Therapiemethode zeige äußerst ermutigende Ergebnisse.",
    "zeige",
    "The clinic director emphasized that the new therapy method showed extremely encouraging results.",
    "3sg Konjunktiv I: zeigen → zeige.",
    "Konjunktiv I"
  ],
  [
    "Laut Polizeibericht habe der Unfallfahrer die rote Ampel schlicht übersehen.",
    "habe",
    "According to the police report, the driver at fault had simply overlooked the red light.",
    "Past Konj. I: habe + Partizip II.",
    "Konjunktiv I"
  ],
  [
    "Die Forscherin führte aus, man müsse die Langzeitfolgen über mindestens ein Jahrzehnt verfolgen.",
    "müsse",
    "The researcher elaborated that one must track the long-term effects over at least a decade.",
    "3sg Konj. I of müssen: müsse.",
    "Konjunktiv I"
  ],
  [
    "Der Bürgermeister versicherte, die Trinkwasserversorgung sei zu keinem Zeitpunkt gefährdet gewesen.",
    "sei",
    "The mayor assured that the drinking water supply had at no point been endangered.",
    "3sg Konj. I of sein: sei.",
    "Konjunktiv I"
  ],
  [
    "Die Zeugen gaben zu Protokoll, sie hätten kurz vor Mitternacht ein lautes Krachen vernommen.",
    "hätten",
    "The witnesses stated for the record that they had heard a loud crash shortly before midnight.",
    "3pl fallback: haben → hätten.",
    "Konjunktiv I"
  ],
  [
    "Der Ökonom warnte, ein abrupter Zinsanstieg könne die Investitionsbereitschaft merklich dämpfen.",
    "könne",
    "The economist warned that an abrupt interest rate hike could noticeably dampen willingness to invest.",
    "3sg Konj. I of können: könne.",
    "Konjunktiv I"
  ],
  [
    "Die Redaktion teilte mit, es gebe bislang keinerlei Belege für die kursierenden Gerüchte.",
    "gebe",
    "The editorial office announced that so far there was no evidence whatsoever for the circulating rumors.",
    "3sg Konj. I of geben: gebe.",
    "Konjunktiv I"
  ],
  [
    "Die Anwohner beklagten, man habe sie erst nach Abschluss der Planungsphase einbezogen.",
    "habe",
    "The residents complained that they had only been included after completion of the planning phase.",
    "Neutral indirect speech with man habe.",
    "Konjunktiv I"
  ],
  [
    "Der Architekt erklärte, das Gebäude werde vollständig aus heimischem Lärchenholz errichtet.",
    "werde",
    "The architect explained that the building would be constructed entirely from local larch wood.",
    "3sg Konj. I passive: werde + errichtet.",
    "Konjunktiv I"
  ],
  [
    "Die Gutachterin stellte fest, die vorgelegten Bilanzen wiesen mehrere ungeklärte Posten auf.",
    "wiesen",
    "The auditor noted that the submitted balance sheets exhibited several unexplained items.",
    "3pl fallback of aufweisen → wiesen ... auf.",
    "Konjunktiv I"
  ],
  [
    "Der Trainer räumte ein, seine Mannschaft habe in der ersten Halbzeit zu passiv agiert.",
    "habe",
    "The coach admitted that his team had acted too passively in the first half.",
    "einräumen = concede/admit.",
    "Konjunktiv I"
  ],
  [
    "Die Kommission betonte, alle Mitgliedstaaten seien gleichermaßen zur Umsetzung verpflichtet.",
    "seien",
    "The commission emphasized that all member states were equally obliged to implement it.",
    "3pl Konj. I of sein is distinct: seien!",
    "Konjunktiv I"
  ],
  [
    "Der Autor meinte im Interview, ein Roman entstehe oft aus einem einzigen beiläufigen Satz.",
    "entstehe",
    "The author remarked in the interview that a novel often arises from a single casual sentence.",
    "3sg Konj. I: entstehen → entstehe.",
    "Konjunktiv I"
  ],
  [
    "Laut Angaben der Bahn verkehre die Ersatzlinie im Zehn-Minuten-Takt zwischen beiden Bahnhöfen.",
    "verkehre",
    "According to railway statements, the replacement line runs every ten minutes between both stations.",
    "verkehren = operate/run (transit).",
    "Konjunktiv I"
  ],
  [
    "Sie behauptete vor Gericht, sie wisse nichts von der geheimen Nebenabrede.",
    "wisse",
    "She claimed in court that she knew nothing of the secret side agreement.",
    "3sg Konj. I of wissen: wisse.",
    "Konjunktiv I"
  ],
  [
    "Die Gewerkschaft drohte, man werde notfalls zu einem zweitägigen Warnstreik aufrufen.",
    "werde",
    "The union threatened that if necessary they would call a two-day warning strike.",
    "Futur I in Konj. I: werde + aufrufen.",
    "Konjunktiv I"
  ],
  [
    "Der Botschafter betonte, beide Länder pflegten seit Jahrzehnten einen engen kulturellen Austausch.",
    "pflegten",
    "The ambassador emphasized that both countries had cultivated close cultural exchange for decades.",
    "3pl fallback Konj. II.",
    "Konjunktiv I"
  ],
  [
    "Die Meteorologin prognostizierte, das Tiefdruckgebiet ziehe bis morgen früh nach Osten ab.",
    "ziehe",
    "The meteorologist forecast that the low-pressure system would move off to the east by tomorrow morning.",
    "3sg Konj. I: abziehen → ziehe ... ab.",
    "Konjunktiv I"
  ],
  [
    "Er gab an, er sei bereits um siebzehn Uhr vom Flughafen abgeflogen.",
    "sei",
    "He stated that he had already departed from the airport at five PM.",
    "Past Konj. I with sein: sei abgeflogen.",
    "Konjunktiv I"
  ],
  [
    "Die Unternehmensleitung erklärte, man wolle den Standort langfristig sichern und ausbauen.",
    "wolle",
    "Company management stated that they wanted to secure and expand the site long-term.",
    "3sg Konj. I of wollen: wolle.",
    "Konjunktiv I"
  ],
  [
    "Kritiker wandten ein, das vorgelegte Konzept greife in wesentlichen Punkten zu kurz.",
    "greife",
    "Critics objected that the submitted concept fell short on essential points.",
    "zu kurz greifen = fall short.",
    "Konjunktiv I"
  ],
  [
    "Die Verfassungsrichter entschieden, die strittige Klausel verstoße gegen den Gleichheitsgrundsatz.",
    "verstoße",
    "The constitutional judges ruled that the disputed clause violated the principle of equality.",
    "verstoßen gegen → verstoße.",
    "Konjunktiv I"
  ],
  [
    "Die Feuerwehr berichtete, das Feuer sei dank rascher Meldung binnen einer Stunde gelöscht worden.",
    "sei",
    "The fire brigade reported that thanks to a swift alert the fire had been extinguished within an hour.",
    "Perfekt passive Konj. I: sei ... worden.",
    "Konjunktiv I"
  ],
  [
    "Die Veranstalter erklärten, sie würden im kommenden Jahr eine noch größere Bühne errichten.",
    "würden",
    "The organizers stated that they would erect an even larger stage in the coming year.",
    "würde-fallback when Konj. II matches Präteritum.",
    "Konjunktiv I"
  ],
  [
    "Der Historiker argumentierte, die Quellen ließen eine derart pauschale Deutung nicht zu.",
    "ließen",
    "The historian argued that the sources did not permit such a sweeping interpretation.",
    "3pl fallback of zulassen: ließen ... zu.",
    "Konjunktiv I"
  ],
  [
    "Die Bürgermeisterin unterstrich, Bürgerbeteiligung dürfe kein bloßes Feigenblatt sein.",
    "dürfe",
    "The mayor underscored that citizen participation must not be a mere fig leaf.",
    "3sg Konj. I of dürfen: dürfe.",
    "Konjunktiv I"
  ],
  [
    "Dem Bericht zufolge steige die Lebenserwartung in allen Alpenländern weiter leicht an.",
    "steige",
    "According to the report, life expectancy continues to rise slightly in all Alpine countries.",
    "dem Bericht zufolge + Konj. I.",
    "Konjunktiv I"
  ],
  [
    "Sie deutete an, es stehe möglicherweise eine personelle Neuaufstellung bevor.",
    "stehe",
    "She hinted that a personnel reshuffle might possibly be imminent.",
    "bevorstehen → stehe ... bevor.",
    "Konjunktiv I"
  ],
  [
    "Die Sachverständigen kamen zu dem Schluss, die Brücke halte der Belastung problemlos stand.",
    "halte",
    "The experts concluded that the bridge easily withstood the load.",
    "3sg Konj. I of halten: halte (not hält!).",
    "Konjunktiv I"
  ],
  [
    "Er betonte abschließend, ohne internationale Kooperation lasse sich die Krise nicht bewältigen.",
    "lasse",
    "He emphasized in closing that without international cooperation the crisis could not be overcome.",
    "3sg Konj. I of lassen: lasse.",
    "Konjunktiv I"
  ],
  [
    "Die Elternvertreter forderten, jede Grundschule solle über eine eigene Bibliothek verfügen.",
    "solle",
    "The parent representatives demanded that every primary school should have its own library.",
    "3sg Konj. I of sollen: solle.",
    "Konjunktiv I"
  ],
  [
    "Der Kurator erläuterte, das Gemälde stamme aus einer bislang unbekannten Privatsammlung.",
    "stamme",
    "The curator explained that the painting stemmed from a hitherto unknown private collection.",
    "stammen aus → stamme.",
    "Konjunktiv I"
  ],
  [
    "Die Klägerin brachte vor, der Vermieter habe die Mängelanzeige monatelang ignoriert.",
    "habe",
    "The plaintiff argued that the landlord had ignored the defect notice for months.",
    "vorbringen = put forward (legal).",
    "Konjunktiv I"
  ],
  [
    "Der Verlag gab bekannt, die erste Auflage sei bereits nach vierzehn Tagen vergriffen gewesen.",
    "vergriffen",
    "The publisher announced that the first print run had already sold out after two weeks.",
    "vergriffen = out of print/sold out.",
    "Konjunktiv I"
  ],
  [
    "Die Piloten meldeten, die Sichtverhältnisse über den Alpen hätten sich rasch gebessert.",
    "hätten",
    "The pilots reported that visibility over the Alps had rapidly improved.",
    "3pl fallback hätten sich gebessert.",
    "Konjunktiv I"
  ],
  [
    "Sie versicherte glaubhaft, sie habe die vertraulichen Unterlagen niemals weitergeleitet.",
    "habe",
    "She credibly assured that she had never forwarded the confidential documents.",
    "glaubhaft = credibly.",
    "Konjunktiv I"
  ],
  [
    "Der Ausschuss hielt fest, es bestehe derzeit kein akuter gesetzgeberischer Handlungsbedarf.",
    "bestehe",
    "The committee recorded that there was currently no acute legislative need for action.",
    "Handlungsbedarf bestehen.",
    "Konjunktiv I"
  ],
  [
    "Laut der Pressemitteilung nehme das Werk im Herbst den regulären Betrieb wieder auf.",
    "nehme",
    "According to the press release, the plant resumes regular operation in autumn.",
    "3sg Konj. I of nehmen: nehme.",
    "Konjunktiv I"
  ],
  [
    "Die Biologin erklärte, diese seltene Orchidee gedeihe ausschließlich auf kalkhaltigen Böden.",
    "gedeihe",
    "The biologist explained that this rare orchid thrives exclusively on calcareous soils.",
    "gedeihen = thrive/flourish.",
    "Konjunktiv I"
  ],
  [
    "Der Finanzvorstand rechnete vor, der Umsatz liege um vier Prozent über der Prognose.",
    "liege",
    "The CFO calculated that revenue lay four percent above the forecast.",
    "3sg Konj. I: liegen → liege.",
    "Konjunktiv I"
  ],
  [
    "Die Anklage warf ihm vor, er habe gegen geltendes Umweltrecht verstoßen.",
    "habe",
    "The prosecution accused him of having violated applicable environmental law.",
    "vorwerfen + Konj. I.",
    "Konjunktiv I"
  ],
  [
    "Die Schiedsrichterin begründete, der Treffer zähle wegen einer knappen Abseitsstellung nicht.",
    "zähle",
    "The referee reasoned that the goal did not count due to a narrow offside position.",
    "Abseitsstellung = offside position.",
    "Konjunktiv I"
  ],
  [
    "Der Dirigent schwärmte, das junge Orchester spiele mit außergewöhnlicher Klangkultur.",
    "spiele",
    "The conductor raved that the young orchestra played with extraordinary tonal refinement.",
    "Klangkultur = tonal culture/refinement.",
    "Konjunktiv I"
  ],
  [
    "Die Medizinerin warnte, chronischer Schlafmangel beeinträchtige das Gedächtnis dauerhaft.",
    "beeinträchtige",
    "The physician warned that chronic sleep deprivation impairs memory lastingly.",
    "beeinträchtigen = impair/adversely affect.",
    "Konjunktiv I"
  ],
  [
    "Angesichts der stark schwankenden Rohstoffpreise sicherte das Unternehmen seine Einkäufe langfristig ab.",
    "Angesichts der",
    "In view of sharply fluctuating raw material prices, the company hedged its procurement long-term.",
    "angesichts + genitive.",
    "Prepositions"
  ],
  [
    "Anhand historischer Stadtpläne lässt sich das Wachstum Wiens anschaulich nachzeichnen.",
    "Anhand",
    "Based on historic city maps, Vienna’s growth can be vividly traced.",
    "anhand + genitive.",
    "Prepositions"
  ],
  [
    "Ungeachtet zahlreicher Rückschläge verfolgte die Forschungsgruppe ihr Ziel beharrlich weiter.",
    "Ungeachtet",
    "Notwithstanding numerous setbacks, the research group doggedly pursued its goal.",
    "ungeachtet + genitive.",
    "Prepositions"
  ],
  [
    "Infolge der ungewöhnlichen Hitzewelle führten mehrere Alpenflüsse deutlich weniger Wasser.",
    "Infolge der",
    "As a consequence of the unusual heatwave, several Alpine rivers carried noticeably less water.",
    "infolge + genitive.",
    "Prepositions"
  ],
  [
    "Zwecks lückenloser Dokumentation wurden sämtliche Messprotokolle digital archiviert.",
    "Zwecks",
    "For the purpose of seamless documentation, all measurement logs were archived digitally.",
    "zwecks + genitive.",
    "Prepositions"
  ],
  [
    "Mittels modernster Spektroskopie konnten die Restauratoren die ursprünglichen Pigmente bestimmen.",
    "Mittels",
    "By means of state-of-the-art spectroscopy, the conservators could identify the original pigments.",
    "mittels + genitive = by means of.",
    "Prepositions"
  ],
  [
    "Zugunsten einer besseren Vereinbarkeit von Familie und Beruf wurden Kernarbeitszeiten gelockert.",
    "Zugunsten",
    "In favor of better work-life balance, core working hours were relaxed.",
    "zugunsten + genitive = in favor of.",
    "Prepositions"
  ],
  [
    "Zulasten künftiger Generationen dürfen kurzfristige Haushaltslöcher nicht einfach vertagt werden.",
    "Zulasten",
    "Short-term budget gaps must not simply be deferred at the expense of future generations.",
    "zulasten + genitive = at the expense of.",
    "Prepositions"
  ],
  [
    "Mangels belastbarer Daten konnte der Ausschuss noch keine abschließende Empfehlung aussprechen.",
    "Mangels",
    "For lack of reliable data, the committee could not yet issue a final recommendation.",
    "mangels + genitive = for lack of.",
    "Prepositions"
  ],
  [
    "Abseits der bekannten Touristenpfade bewahrt die Region ihren ursprünglichen Charakter.",
    "Abseits der",
    "Off the well-known tourist trails, the region preserves its authentic character.",
    "abseits + genitive = away from.",
    "Prepositions"
  ],
  [
    "Jenseits aller tagespolitischen Debatten eint die Bürger ein starker Gemeinsinn.",
    "Jenseits",
    "Beyond all day-to-day political debates, a strong civic spirit unites citizens.",
    "jenseits + genitive = beyond.",
    "Prepositions"
  ],
  [
    "Diesseits der Alpen prägt ein gemäßigtes Klima die Vegetation deutlich stärker.",
    "Diesseits der",
    "On this side of the Alps a temperate climate shapes vegetation noticeably more strongly.",
    "diesseits + genitive = on this side of.",
    "Prepositions"
  ],
  [
    "Kraft seines Amtes berief der Präsident eine außerordentliche Sondersitzung ein.",
    "Kraft seines",
    "By virtue of his office, the president convened an extraordinary special session.",
    "kraft + genitive = by virtue of.",
    "Prepositions"
  ],
  [
    "Laut eines vertraulichen Gutachtens bestehen an der Statik keinerlei Zweifel.",
    "Laut eines",
    "According to a confidential expert report, there are no doubts whatsoever about the structural integrity.",
    "laut + genitive/dative.",
    "Prepositions"
  ],
  [
    "Hinsichtlich der langfristigen Finanzierung bleiben allerdings noch zentrale Fragen offen.",
    "Hinsichtlich der",
    "With regard to long-term financing, however, central questions still remain open.",
    "hinsichtlich + genitive = regarding.",
    "Prepositions"
  ],
  [
    "Bezüglich Ihrer Anfrage vom zwölften Mai teilen wir Ihnen Folgendes mit.",
    "Bezüglich",
    "Regarding your inquiry of May twelfth, we inform you of the following.",
    "bezüglich + genitive (formal business).",
    "Prepositions"
  ],
  [
    "Anlässlich des zweihundertjährigen Jubiläums widmet das Museum dem Komponisten eine Schau.",
    "Anlässlich des",
    "On the occasion of the bicentennial, the museum dedicates an exhibition to the composer.",
    "anlässlich + genitive.",
    "Prepositions"
  ],
  [
    "Inmitten des geschäftigen Finanzviertels liegt ein stiller, von Platanen gesäumter Platz.",
    "Inmitten des",
    "Amidst the bustling financial district lies a quiet square lined with plane trees.",
    "inmitten + genitive = in the midst of.",
    "Prepositions"
  ],
  [
    "Unweit des historischen Rathauses befindet sich ein traditionsreiches Kaffeehaus.",
    "Unweit des",
    "Not far from the historic town hall is a traditional coffeehouse.",
    "unweit + genitive = not far from.",
    "Prepositions"
  ],
  [
    "Einschließlich aller Nebenkosten liegt die Kalkulation im vereinbarten Rahmen.",
    "Einschließlich",
    "Including all ancillary costs, the calculation stays within the agreed framework.",
    "einschließlich + genitive.",
    "Prepositions"
  ],
  [
    "Die neue Verordnung setzt mehrere veraltete Einzelbestimmungen außer Kraft.",
    "außer Kraft",
    "The new regulation repeals several outdated individual provisions.",
    "außer Kraft setzen = repeal/invalidate.",
    "Funktionsverbgefüge"
  ],
  [
    "Der Aufsichtsrat hat die vorgeschlagene Fusion einstimmig auf den Weg gebracht.",
    "auf den Weg",
    "The supervisory board unanimously set the proposed merger in motion.",
    "etwas auf den Weg bringen.",
    "Funktionsverbgefüge"
  ],
  [
    "Diese Beobachtung steht in unmittelbarem Zusammenhang mit unseren früheren Messungen.",
    "Zusammenhang",
    "This observation stands in direct connection with our earlier measurements.",
    "in Zusammenhang stehen mit.",
    "Funktionsverbgefüge"
  ],
  [
    "Die Universität stellt für das Forschungsprojekt hochmoderne Labore bereit.",
    "bereit",
    "The university provides state-of-the-art laboratories for the research project.",
    "bereitstellen = make ready/provide.",
    "Funktionsverbgefüge"
  ],
  [
    "Ihre präzise Analyse hat den Kern des Konflikts endlich ans Licht gebracht.",
    "ans Licht",
    "Her precise analysis finally brought the core of the conflict to light.",
    "ans Licht bringen.",
    "Funktionsverbgefüge"
  ],
  [
    "Die Regierung geriet wegen der verspäteten Auszahlung zunehmend unter Druck.",
    "unter Druck",
    "The government increasingly came under pressure over the delayed disbursement.",
    "unter Druck geraten.",
    "Funktionsverbgefüge"
  ],
  [
    "Nach monatelanger Stille nahmen die beiden Delegationen den Dialog wieder auf.",
    "nahmen",
    "After months of silence both delegations resumed the dialogue.",
    "den Dialog wiederaufnehmen.",
    "Funktionsverbgefüge"
  ],
  [
    "Der Sachverständige legte plausibel Rechenschaft über jeden einzelnen Prüfschritt ab.",
    "Rechenschaft",
    "The expert plausibly rendered an account of every single inspection step.",
    "Rechenschaft ablegen über.",
    "Funktionsverbgefüge"
  ],
  [
    "Wir sollten bei dieser weitreichenden Reform keinesfalls voreilige Schlüsse ziehen.",
    "Schlüsse",
    "In this far-reaching reform we should by no means draw hasty conclusions.",
    "Schlüsse ziehen.",
    "Funktionsverbgefüge"
  ],
  [
    "Die Initiative fand quer durch alle gesellschaftlichen Schichten breiten Anklang.",
    "Anklang",
    "The initiative met with broad resonance across all strata of society.",
    "Anklang finden = resonate/be well received.",
    "Funktionsverbgefüge"
  ],
  [
    "Die Maßnahme hat sich in der kommunalen Praxis längst bezahlt gemacht.",
    "bezahlt gemacht",
    "The measure has long since paid off in municipal practice.",
    "sich bezahlt machen = pay off.",
    "Funktionsverbgefüge"
  ],
  [
    "Die Opposition erhob schwere Vorwürfe gegen die mangelnde Transparenz der Vergabe.",
    "erhob",
    "The opposition leveled serious accusations against the lack of transparency in procurement.",
    "Vorwürfe erheben gegen.",
    "Funktionsverbgefüge"
  ],
  [
    "Nach intensiven Gesprächen gelang es schließlich, den Tarifkonflikt beizulegen.",
    "beizulegen",
    "After intensive talks they finally succeeded in settling the wage dispute.",
    "einen Konflikt beilegen = settle a dispute.",
    "Funktionsverbgefüge"
  ],
  [
    "Die Stiftung leistet seit fünfzig Jahren einen maßgeblichen Beitrag zur Krebsforschung.",
    "Beitrag",
    "For fifty years the foundation has made a decisive contribution to cancer research.",
    "einen Beitrag leisten zu.",
    "Funktionsverbgefüge"
  ],
  [
    "Das Gericht wies die unbegründete Klage in letzter Instanz endgültig ab.",
    "wies",
    "The court definitively dismissed the unfounded lawsuit in the final instance.",
    "eine Klage abweisen.",
    "Funktionsverbgefüge"
  ],
  [
    "Vieles spricht dafür, dass hybride Arbeitsmodelle dauerhaft die Norm bleiben werden.",
    "Vieles spricht dafür",
    "Much suggests that hybrid work models will permanently remain the norm.",
    "Classic academic hedging opener.",
    "Academic"
  ],
  [
    "Es liegt nahe, diese auffällige Korrelation in einer Folgestudie näher zu untersuchen.",
    "Es liegt nahe",
    "It stands to reason to investigate this striking correlation more closely in a follow-up study.",
    "naheliegen = be plausible/obvious.",
    "Academic"
  ],
  [
    "Die vorgelegten Befunde sind jedoch nur bedingt auf ländliche Regionen übertragbar.",
    "nur bedingt",
    "The presented findings, however, are only conditionally transferable to rural regions.",
    "nur bedingt = only to a limited extent.",
    "Academic"
  ],
  [
    "Diese These lässt sich anhand der bisherigen Quellenlage keineswegs zweifelsfrei belegen.",
    "keineswegs",
    "This thesis can by no means be proven beyond doubt based on current sources.",
    "keineswegs = by no means.",
    "Academic"
  ],
  [
    "Gleichwohl darf nicht verkannt werden, dass der Ansatz auch Risiken birgt.",
    "verkannt",
    "Nevertheless it must not be overlooked that the approach also harbors risks.",
    "verkennen = misjudge/fail to recognize.",
    "Academic"
  ],
  [
    "Die Autorin differenziert überzeugend zwischen kurzfristigen Schwankungen und strukturellen Trends.",
    "differenziert",
    "The author differentiates convincingly between short-term fluctuations and structural trends.",
    "differenzieren zwischen.",
    "Academic"
  ],
  [
    "Eine zentrale Schwäche der Studie besteht darin, dass Vergleichsgruppen fehlen.",
    "besteht darin",
    "A central weakness of the study consists in the fact that control groups are missing.",
    "bestehen darin, dass...",
    "Academic"
  ],
  [
    "Aus methodischer Sicht empfiehlt es sich, qualitative Interviews mit Messdaten zu kombinieren.",
    "methodischer",
    "From a methodological perspective it is advisable to combine qualitative interviews with measured data.",
    "methodisch = methodological.",
    "Academic"
  ],
  [
    "Die Ergebnisse decken sich weitgehend mit den Beobachtungen früherer Forschungsarbeiten.",
    "decken sich",
    "The results largely coincide with the observations of earlier research studies.",
    "sich decken mit = coincide with.",
    "Academic"
  ],
  [
    "In diesem Zusammenhang muss ausdrücklich auf mögliche Verzerrungen hingewiesen werden.",
    "Verzerrungen",
    "In this context possible biases must be explicitly pointed out.",
    "die Verzerrung = distortion/bias.",
    "Academic"
  ],
  [
    "Der Zusammenhang zwischen Ursache und Wirkung erweist sich oft als vielschichtiger als gedacht.",
    "vielschichtiger",
    "The connection between cause and effect often proves more multifaceted than thought.",
    "vielschichtig = multi-layered.",
    "Academic"
  ],
  [
    "Es bleibt abzuwarten, inwieweit die steuerlichen Anreize tatsächlich greifen.",
    "inwieweit",
    "It remains to be seen to what extent the tax incentives actually take hold.",
    "inwieweit = to what extent.",
    "Academic"
  ],
  [
    "Die Autorität einer Quelle bemisst sich nicht an ihrer Lautstärke, sondern an ihrer Nachprüfbarkeit.",
    "bemisst sich",
    "The authority of a source is measured not by its volume, but by its verifiability.",
    "sich bemessen an = be measured by.",
    "Academic"
  ],
  [
    "Vor diesem Hintergrund erscheint eine schrittweise Anpassung als der vernünftigste Weg.",
    "Vor diesem Hintergrund",
    "Against this background a gradual adjustment appears to be the most sensible path.",
    "Standard academic transition.",
    "Academic"
  ],
  [
    "Zusammenfassend lässt sich konstatieren, dass beide Faktoren eng miteinander verwoben sind.",
    "konstatieren",
    "In summary it can be stated that both factors are closely interwoven with one another.",
    "konstatieren = formally state/note.",
    "Academic"
  ],
  [
    "Die Hypothese wurde durch drei voneinander unabhängige Experimente eindrucksvoll untermauert.",
    "untermauert",
    "The hypothesis was impressively corroborated by three independent experiments.",
    "untermauern = substantiate/bolster.",
    "Academic"
  ],
  [
    "Eine vorschnelle Verallgemeinerung einzelner Fallbeispiele führt häufig in die Irre.",
    "Verallgemeinerung",
    "A hasty generalization from individual case studies frequently misleads.",
    "die Verallgemeinerung = generalization.",
    "Academic"
  ],
  [
    "Die vorliegende Arbeit leistet einen wertvollen Beitrag zur Klärung dieser Streitfrage.",
    "vorliegende",
    "The present paper makes a valuable contribution to clarifying this disputed question.",
    "vorliegend = present/at hand.",
    "Academic"
  ],
  [
    "Nicht selten klafft zwischen theoretischem Anspruch und praktischer Wirklichkeit eine spürbare Lücke.",
    "klafft",
    "Not infrequently a noticeable gap yawns between theoretical aspiration and practical reality.",
    "klaffen = gape/yawn (gap).",
    "Academic"
  ],
  [
    "Die Untersuchung wirft zugleich ein neues Licht auf bislang vernachlässigte Quellen.",
    "vernachlässigte",
    "At the same time the study sheds new light on hitherto neglected sources.",
    "vernachlässigen = neglect.",
    "Academic"
  ],
  [
    "Insbesondere bei sensiblen Gesundheitsdaten ist höchste Sorgfalt geboten.",
    "geboten",
    "Especially with sensitive health data, the utmost care is called for.",
    "geboten sein = be required/called for.",
    "Academic"
  ],
  [
    "Der Aufsatz besticht durch seine klare Gliederung und seine abgewogene Argumentation.",
    "abgewogene",
    "The essay impresses with its clear structure and its well-balanced argumentation.",
    "abgewogen = carefully weighed/balanced.",
    "Academic"
  ],
  [
    "Zwar bietet das Modell eine nützliche Annäherung, doch erfasst es nicht alle Randbedingungen.",
    "Randbedingungen",
    "True, the model offers a useful approximation, yet it does not capture all boundary conditions.",
    "die Randbedingung = boundary condition.",
    "Academic"
  ],
  [
    "Aus empirischer Sicht lässt sich dieser Einwand durchaus nachvollziehen.",
    "durchaus",
    "From an empirical viewpoint this objection is quite understandable.",
    "durchaus = quite/certainly.",
    "Academic"
  ],
  [
    "Die Studie kommt zu dem bemerkenswerten Befund, dass lokale Netzwerke Krisen abfedern.",
    "Befund",
    "The study arrives at the remarkable finding that local networks cushion crises.",
    "der Befund = finding (medical/scientific).",
    "Academic"
  ],
  [
    "Inwieweit diese Entwicklung unumkehrbar ist, wird unter Fachleuten kontrovers diskutiert.",
    "unumkehrbar",
    "To what extent this development is irreversible is hotly debated among experts.",
    "unumkehrbar = irreversible.",
    "Academic"
  ],
  [
    "Die Debatte gewinnt an Schärfe, sobald konkrete Verteilungskonflikte sichtbar werden.",
    "Verteilungskonflikte",
    "The debate gains sharpness as soon as concrete distributional conflicts become visible.",
    "Verteilung + Konflikt.",
    "Policy"
  ],
  [
    "Eine tragfähige Klimapolitik muss ökologische Wirksamkeit mit sozialem Ausgleich verbinden.",
    "Ausgleich",
    "A viable climate policy must combine ecological effectiveness with social balance.",
    "der Ausgleich = balance/compensation.",
    "Policy"
  ],
  [
    "Die Energiewende erfordert nicht nur neue Windparks, sondern vor allem leistungsfähige Stromnetze.",
    "leistungsfähige",
    "The energy transition requires not only new wind farms, but above all high-capacity power grids.",
    "leistungsfähig = high-performing/capable.",
    "Policy"
  ],
  [
    "Der demografische Wandel stellt Rentensysteme und Pflegeeinrichtungen vor historische Aufgaben.",
    "Pflegeeinrichtungen",
    "Demographic change confronts pension systems and care facilities with historic tasks.",
    "die Pflegeeinrichtung = care facility.",
    "Policy"
  ],
  [
    "Transparenz bei öffentlichen Vergabeverfahren stärkt das Vertrauen der Bürger in den Rechtsstaat.",
    "Rechtsstaat",
    "Transparency in public procurement strengthens citizens’ trust in the rule of law.",
    "der Rechtsstaat = constitutional state.",
    "Policy"
  ],
  [
    "Die kommunale Selbstverwaltung bildet eine tragende Säule des föderalen Systems.",
    "föderalen",
    "Municipal self-government forms a supporting pillar of the federal system.",
    "föderal = federal.",
    "Policy"
  ],
  [
    "Innovative Medizintechnik ermöglicht heute schonende Eingriffe mit deutlich kürzerer Genesungszeit.",
    "Genesungszeit",
    "Innovative medical technology today enables gentle procedures with markedly shorter recovery time.",
    "die Genesung = recovery.",
    "Science"
  ],
  [
    "Die Wechselwirkung zwischen Darmflora und Immunsystem steht im Fokus aktueller Forschung.",
    "Wechselwirkung",
    "The interplay between gut flora and the immune system is at the center of current research.",
    "die Wechselwirkung = reciprocal interaction.",
    "Science"
  ],
  [
    "Ein transparenter Umgang mit Algorithmen verhindert, dass bestehende Vorurteile automatisiert werden.",
    "automatisiert",
    "Transparent handling of algorithms prevents existing biases from becoming automated.",
    "automatisieren = automate.",
    "Tech"
  ],
  [
    "Die Speicherung großer Mengen Wind- und Sonnenenergie bleibt eine technologische Schlüsselaufgabe.",
    "Schlüsselaufgabe",
    "Storing large amounts of wind and solar energy remains a key technological task.",
    "Schlüssel- = key/pivotal.",
    "Tech"
  ],
  [
    "Ohne eine robuste Cybersicherheit sind vernetzte Krankenhäuser und Stromnetze verwundbar.",
    "verwundbar",
    "Without robust cybersecurity, networked hospitals and power grids are vulnerable.",
    "verwundbar = vulnerable.",
    "Tech"
  ],
  [
    "Open-Source-Software fördert weltweit den offenen Wissensaustausch zwischen Entwicklerinnen.",
    "Wissensaustausch",
    "Open-source software fosters open knowledge exchange among developers worldwide.",
    "Wissen + s + Austausch.",
    "Tech"
  ],
  [
    "Die Ethikkommission prüft jedes klinische Vorhaben auf Risiken und Patientenschutz.",
    "Ethikkommission",
    "The ethics committee reviews every clinical project for risks and patient protection.",
    "die Ethikkommission.",
    "Science"
  ],
  [
    "Nachhaltigkeit bedeutet, heute so zu wirtschaften, dass kommende Generationen Spielraum behalten.",
    "Spielraum",
    "Sustainability means managing resources today so that future generations retain room to maneuver.",
    "der Spielraum = leeway/margin.",
    "Policy"
  ],
  [
    "Die Biodiversität in Kulturlandschaften hängt stark von vielfältigen Blühstreifen und Hecken ab.",
    "Blühstreifen",
    "Biodiversity in cultivated landscapes depends heavily on diverse wildflower strips and hedgerows.",
    "der Blühstreifen = flower strip.",
    "Environment"
  ],
  [
    "Durch den gezielten Schutz von Mooren lassen sich enorme Mengen Kohlenstoff dauerhaft binden.",
    "Mooren",
    "Through targeted protection of peatlands, enormous amounts of carbon can be permanently sequestered.",
    "das Moor = bog/peatland.",
    "Environment"
  ],
  [
    "Eine kluge Stadtplanung verbindet dichte Bebauung mit großzügigen, kühlen Grünflächen.",
    "Bebauung",
    "Smart urban planning combines dense building development with generous, cool green spaces.",
    "die Bebauung = built development.",
    "Urbanism"
  ],
  [
    "Die Rückkehr von Nachtzügen quer durch Europa zeigt, wie attraktiv klimaschonendes Reisen sein kann.",
    "klimaschonendes",
    "The return of night trains across Europe shows how attractive climate-friendly travel can be.",
    "klimaschonend = climate-sparing.",
    "Policy"
  ],
  [
    "Interdisziplinäre Teams lösen komplexe Zukunftsfragen oft schneller als isolierte Fachabteilungen.",
    "Interdisziplinäre",
    "Interdisciplinary teams often solve complex future questions faster than isolated specialist departments.",
    "interdisziplinär = interdisciplinary.",
    "Science"
  ],
  [
    "Das duale Ausbildungssystem im deutschsprachigen Raum genießt international hohes Ansehen.",
    "Ansehen",
    "The dual vocational training system in the German-speaking world enjoys high international esteem.",
    "das Ansehen = prestige/reputation.",
    "Society"
  ],
  [
    "Lebenslanges Lernen ist angesichts schneller technologischer Umbrüche längst keine Floskel mehr.",
    "Umbrüche",
    "Lifelong learning is long since no longer a cliché in view of rapid technological upheavals.",
    "der Umbruch → die Umbrüche.",
    "Education"
  ],
  [
    "Ein gut ausgebauter öffentlicher Rundfunk liefert unabhängige Information und kulturelle Vielfalt.",
    "Rundfunk",
    "Well-developed public broadcasting delivers independent information and cultural diversity.",
    "der Rundfunk = broadcasting.",
    "Media"
  ],
  [
    "Die Freiheit von Kunst und Wissenschaft ist im Grundgesetz ausdrücklich verankert.",
    "verankert",
    "The freedom of art and scholarship is explicitly enshrined in the Basic Law.",
    "verankern = anchor/enshrine.",
    "Policy"
  ],
  [
    "Kulturelle Institutionen schaffen Orte der Begegnung, an denen gesellschaftlicher Zusammenhalt wächst.",
    "Zusammenhalt",
    "Cultural institutions create places of encounter where social cohesion grows.",
    "der Zusammenhalt = cohesion/solidarity.",
    "Society"
  ],
  [
    "Die Bewahrung regionaler Dialekte und Minderheitensprachen schützt lebendiges Kulturerbe.",
    "Kulturerbe",
    "Preserving regional dialects and minority languages protects living cultural heritage.",
    "das Kulturerbe = cultural heritage.",
    "Culture"
  ],
  [
    "Im föderalen Bildungssystem setzen die einzelnen Länder durchaus unterschiedliche Schwerpunkte.",
    "Schwerpunkte",
    "In the federal education system the individual states set quite different priorities.",
    "der Schwerpunkt = focal point/priority.",
    "Policy"
  ],
  [
    "Wer öffentliche Gelder verwaltet, muss jederzeit nachvollziehbare Rechenschaft ablegen können.",
    "verwaltet",
    "Whoever administers public funds must be able to render transparent accountability at any time.",
    "verwalten = administer/manage.",
    "Policy"
  ],
  [
    "Ein konstruktiver Kompromiss verlangt von allen Beteiligten die Bereitschaft, sich zu bewegen.",
    "Bereitschaft",
    "A constructive compromise requires from all parties the willingness to budge.",
    "die Bereitschaft = readiness/willingness.",
    "Policy"
  ],
  [
    "Vertrauen entsteht langsam durch verlässliches Handeln, kann aber binnen Minuten verspielt werden.",
    "verspielt",
    "Trust builds slowly through reliable action, yet can be squandered within minutes.",
    "verspielen = gamble away/squander.",
    "Society"
  ],
  [
    "Sie brachte das eigentliche Kernproblem in einem einzigen klaren Satz auf den Punkt.",
    "auf den Punkt",
    "She summed up the real core problem crisply in a single clear sentence.",
    "etwas auf den Punkt bringen.",
    "Idioms"
  ],
  [
    "Wer neue Lösungen finden will, muss gelegentlich mutig über den Tellerrand schauen.",
    "Tellerrand",
    "Whoever wants to find new solutions must occasionally look boldly beyond the rim of their plate.",
    "über den Tellerrand schauen.",
    "Idioms"
  ],
  [
    "Manchmal bleibt einem nichts anderes übrig, als einfach ins kalte Wasser zu springen.",
    "ins kalte Wasser",
    "Sometimes one has no choice but simply to jump in at the deep end.",
    "ins kalte Wasser springen.",
    "Idioms"
  ],
  [
    "Jetzt lass mal die Kirche im Dorf — ein kleiner Fehler ist noch kein Weltuntergang!",
    "Kirche im Dorf",
    "Now keep things in perspective — one small mistake isn’t the end of the world!",
    "die Kirche im Dorf lassen.",
    "Idioms"
  ],
  [
    "Mit dem neuen Radweg schlägt die Stadt gleich zwei Fliegen mit einer Klappe.",
    "zwei Fliegen",
    "With the new bike lane the city kills two birds with one stone.",
    "zwei Fliegen mit einer Klappe schlagen.",
    "Idioms"
  ],
  [
    "Nach tagelanger Suche fiel endlich der Groschen, und die Lösung war sonnenklar.",
    "Groschen",
    "After days of searching the penny finally dropped, and the solution was crystal clear.",
    "der Groschen fällt = it clicks!",
    "Idioms"
  ],
  [
    "Er redete lange um den heißen Brei herum, statt die schlechte Nachricht direkt auszusprechen.",
    "heißen Brei",
    "He beat around the bush for a long time instead of stating the bad news directly.",
    "um den heißen Brei herumreden.",
    "Idioms"
  ],
  [
    "Als wir nach dem Weg fragten, stand ich kurz völlig auf dem Schlauch.",
    "auf dem Schlauch",
    "When we asked for directions I briefly drew a complete blank.",
    "auf dem Schlauch stehen = draw a blank.",
    "Idioms"
  ],
  [
    "Das ist ein echter Tropfen auf den heißen Stein, wir brauchen eine strukturelle Lösung.",
    "Tropfen",
    "That is a real drop in the bucket; we need a structural solution.",
    "ein Tropfen auf den heißen Stein.",
    "Idioms"
  ],
  [
    "Bei diesem heiklen Projekt ziehen glücklicherweise alle Abteilungen an einem Strang.",
    "an einem Strang",
    "On this delicate project fortunately all departments are pulling together.",
    "an einem Strang ziehen.",
    "Idioms"
  ],
  [
    "Er hat ein gutes Händchen dafür, angespannte Gespräche wieder in ruhige Bahnen zu lenken.",
    "Händchen",
    "He has a knack for steering tense conversations back onto calm tracks.",
    "ein Händchen für etwas haben.",
    "Idioms"
  ],
  [
    "Wir sollten nichts überstürzen und die Sache erst einmal in Ruhe sacken lassen.",
    "sacken lassen",
    "We shouldn’t rush anything and first let the matter sink in calmly.",
    "etwas sacken lassen = let sink in.",
    "Idioms"
  ],
  [
    "Seine offene Art brach sofort das Eis, und das Gespräch verlief ausgesprochen herzlich.",
    "das Eis",
    "His open manner broke the ice immediately, and the conversation went remarkably warmly.",
    "das Eis brechen.",
    "Idioms"
  ],
  [
    "Sie lässt sich selbst von unerwarteten Rückschlägen nicht aus der Ruhe bringen.",
    "aus der Ruhe",
    "She does not let herself be rattled even by unexpected setbacks.",
    "sich nicht aus der Ruhe bringen lassen.",
    "Idioms"
  ],
  [
    "Der Entwurf hat noch Hand und Fuß, muss aber im Detail weiter ausgefeilt werden.",
    "Hand und Fuß",
    "The draft is solid and well-founded, yet must be refined further in detail.",
    "Hand und Fuß haben = be sound/solid.",
    "Idioms"
  ],
  [
    "Ich drücke dir für deine morgige Verteidigung ganz fest beide Daumen!",
    "Daumen",
    "I’m keeping my fingers crossed tightly for your thesis defense tomorrow!",
    "die Daumen drücken (lit. press thumbs).",
    "Idioms"
  ],
  [
    "Das kommt mir ehrlich gesagt ein wenig spanisch vor — prüfen wir das lieber noch einmal.",
    "spanisch",
    "To be honest that seems a bit fishy/strange to me — let’s better check that again.",
    "etwas kommt mir spanisch vor = sounds Greek to me.",
    "Idioms"
  ],
  [
    "Am Ende konnten wir alle offenen Punkte sauber unter einen Hut bringen.",
    "unter einen Hut",
    "In the end we managed to reconcile all open points cleanly.",
    "etwas unter einen Hut bringen = reconcile.",
    "Idioms"
  ],
  [
    "Er nimmt kein Blatt vor den Mund und sagt stets geradeheraus, was er denkt.",
    "Blatt vor den Mund",
    "He doesn’t mince words and always says straight out what he thinks.",
    "kein Blatt vor den Mund nehmen.",
    "Idioms"
  ],
  [
    "Die Renovierung entpuppte sich leider als ein echtes Fass ohne Boden.",
    "Fass ohne Boden",
    "The renovation unfortunately turned out to be a real bottomless pit.",
    "ein Fass ohne Boden.",
    "Idioms"
  ],
  [
    "Es hängt maßgeblich davon ab, ob beide Partner rechtzeitig klare Prioritäten setzen.",
    "davon ab",
    "It depends decisively on whether both partners set clear priorities in time.",
    "Correlate davon before ob-clause.",
    "Cohesion"
  ],
  [
    "Die Projektleiterin besteht darauf, dass jeder Meilenstein schriftlich dokumentiert wird.",
    "darauf",
    "The project lead insists that every milestone be documented in writing.",
    "Correlate darauf for bestehen auf.",
    "Cohesion"
  ],
  [
    "Wir achten streng darauf, keine unbestätigten Zahlen in den Abschlussbericht aufzunehmen.",
    "darauf",
    "We pay strict attention not to include unconfirmed figures in the final report.",
    "Correlate darauf before infinitive clause.",
    "Cohesion"
  ],
  [
    "Dass der Versuch auf Anhieb gelang, versetzte selbst erfahrene Laborleiter in Staunen.",
    "Dass der Versuch",
    "That the experiment succeeded on the first try astonished even seasoned lab directors.",
    "No placeholder es when dass-clause leads!",
    "Cohesion"
  ],
  [
    "Sie trägt maßgeblich dazu bei, dass neue Mitarbeitende sich rasch willkommen fühlen.",
    "dazu bei",
    "She contributes decisively to new employees quickly feeling welcome.",
    "beitragen zu + correlate dazu.",
    "Cohesion"
  ],
  [
    "Ich gehe fest davon aus, dass wir bis Ende des Monats eine Einigung erzielen.",
    "davon aus",
    "I firmly assume that we will reach an agreement by the end of the month.",
    "ausgehen von + correlate davon.",
    "Cohesion"
  ],
  [
    "Es liegt ganz bei Ihnen, welchem der beiden Vorschläge Sie den Vorzug geben.",
    "bei Ihnen",
    "It is entirely up to you which of the two proposals you prefer.",
    "es liegt bei jemandem = it’s up to.",
    "Cohesion"
  ],
  [
    "Darüber hinaus sollten wir prüfen, inwiefern Synergien zwischen beiden Teams bestehen.",
    "Darüber hinaus",
    "Beyond that, we should examine to what extent synergies exist between both teams.",
    "darüber hinaus = furthermore.",
    "Cohesion"
  ],
  [
    "Im Anschluss daran widmete sich das Podium den Fragen aus dem Publikum.",
    "Im Anschluss daran",
    "Following that, the panel devoted itself to questions from the audience.",
    "Cohesive temporal bridge.",
    "Cohesion"
  ],
  [
    "Daraus folgt keineswegs, dass bisherige Verfahren pauschal überholt wären.",
    "Daraus folgt",
    "From this it by no means follows that previous procedures are wholesale obsolete.",
    "daraus folgt = it follows from this.",
    "Cohesion"
  ],
  [
    "Das Ergebnis der ersten Testphase war, vorsichtig formuliert, noch deutlich ausbaufähig.",
    "ausbaufähig",
    "The result of the first test phase was, to put it cautiously, still clearly in need of improvement.",
    "Classic German diplomatic understatement.",
    "Pragmatics"
  ],
  [
    "Die Zahl der konstruktiven Gegenvorschläge blieb bedauerlicherweise recht überschaubar.",
    "überschaubar",
    "The number of constructive counterproposals regrettably remained rather modest.",
    "überschaubar = politely \"very few\".",
    "Pragmatics"
  ],
  [
    "Ihr Beitrag zur Debatte war keineswegs abwegig, sondern durchaus bedenkenswert.",
    "bedenkenswert",
    "Her contribution to the debate was by no means far-fetched, but quite worth considering.",
    "Litotes (double negation = strong praise).",
    "Pragmatics"
  ],
  [
    "Sein Vortrag wirkte stellenweise etwas langatmig, enthielt jedoch kluge Beobachtungen.",
    "langatmig",
    "His lecture felt somewhat long-winded in places, yet contained astute observations.",
    "langatmig = long-winded.",
    "Pragmatics"
  ],
  [
    "Diese Argumentation ist nicht ganz frei von Widersprüchen, verdient aber Beachtung.",
    "nicht ganz frei",
    "This line of argument is not entirely free of contradictions, yet deserves attention.",
    "Diplomatic litotes.",
    "Pragmatics"
  ],
  [
    "Die Stimmung im Sitzungssaal war nach der überraschenden Ankündigung spürbar unterkühlt.",
    "unterkühlt",
    "The mood in the conference hall was noticeably chilly after the surprising announcement.",
    "unterkühlt = cool/frosty (tone).",
    "Pragmatics"
  ],
  [
    "Man könnte diesen Entwurf wohlwollend als ambitioniert bezeichnen — realistisch ist er kaum.",
    "wohlwollend",
    "One could charitably describe this draft as ambitious — realistic it scarcely is.",
    "Dry journalistic irony.",
    "Pragmatics"
  ],
  [
    "Sein Lob klang ein wenig zu überschwänglich, um völlig aufrichtig zu wirken.",
    "überschwänglich",
    "His praise sounded a bit too effusive to seem entirely sincere.",
    "überschwänglich = effusive/gushing.",
    "Pragmatics"
  ],
  [
    "Zwischen den Zeilen ließ sich unschwer heraushören, dass der Rücktritt bevorstand.",
    "Zwischen den Zeilen",
    "Between the lines it was easy to hear that the resignation was imminent.",
    "zwischen den Zeilen lesen/hören.",
    "Pragmatics"
  ],
  [
    "Bei aller gebotenen Zurückhaltung darf man diesen Durchbruch wohl historisch nennen.",
    "Zurückhaltung",
    "With all due restraint, one may presumably call this breakthrough historic.",
    "gebote Zurückhaltung = due restraint.",
    "Pragmatics"
  ],
  [
    "In Österreich legen Gymnasiasten am Ende ihrer Schulzeit traditionell die Matura ab.",
    "Matura",
    "In Austria secondary-school students traditionally take the Matura at the end of school.",
    "Austrian/Swiss equivalent of Abitur.",
    "DACH"
  ],
  [
    "Viele junge Eltern in Österreich nehmen nach der Geburt ihres Kindes ein Jahr Karenz.",
    "Karenz",
    "Many young parents in Austria take a year of parental leave after their child’s birth.",
    "die Karenz (AT) = Elternzeit (DE).",
    "DACH"
  ],
  [
    "Heuer erwarten die Winzer in der Wachau eine außergewöhnlich aromatische Weinernte.",
    "Heuer",
    "This year winemakers in the Wachau expect an extraordinarily aromatic wine harvest.",
    "heuer (AT/Bavaria) = this year.",
    "DACH"
  ],
  [
    "In der Schweiz muss man in der blauen Zone eine Parkscheibe hinter die Scheibe legen, wenn man parkiert.",
    "parkiert",
    "In Switzerland one must place a parking disc behind the windshield in the blue zone when parking.",
    "parkieren = Swiss Standard German.",
    "DACH"
  ],
  [
    "Allfällige Rückfragen richten Sie bitte direkt an das Sekretariat in Bern.",
    "Allfällige",
    "Please direct any potential queries straight to the secretariat in Bern.",
    "allfällig (CH/AT) = any/potential.",
    "DACH"
  ],
  [
    "In der Deutschschweiz benutzt man im Supermarkt oft den Begriff „Sack“ für eine Einkaufstüte.",
    "Sack",
    "In German-speaking Switzerland people often use the term \"Sack\" for a shopping bag in the supermarket.",
    "Helvetism: der Sack / das Säckli.",
    "DACH"
  ],
  [
    "In Wien geht man nicht die Treppe, sondern die Stiege hinauf in den zweiten Stock.",
    "Stiege",
    "In Vienna one walks up the \"Stiege\" rather than the \"Treppe\" to the second floor.",
    "Austriazismus: die Stiege.",
    "DACH"
  ],
  [
    "Im Schweizer Hochdeutsch sagt man oft „bis Ende Woche“ statt „bis Ende der Woche“.",
    "Ende Woche",
    "In Swiss Standard German people often say \"bis Ende Woche\" instead of \"bis Ende der Woche\".",
    "Characteristic Swiss grammar pattern.",
    "DACH"
  ],
  [
    "In Österreich und Bayern bildet man das Perfekt von sitzen, stehen und liegen mit „sein“.",
    "sein",
    "In Austria and Bavaria one forms the Perfekt of sitzen, stehen, and liegen with \"sein\".",
    "Ich bin gesessen / gestanden / gelegen.",
    "DACH"
  ],
  [
    "Im österreichischen Kaffeehaus ist ein „Verlängerter“ ein mit heißem Wasser verlängerter Espresso.",
    "Verlängerter",
    "In an Austrian coffeehouse a \"Verlängerter\" is an espresso lengthened with hot water.",
    "Viennese coffeehouse vocabulary.",
    "DACH"
  ],
  [
    "Ein Schweizer „Tram“ ist neutrum — man sagt dort „das Tram“ statt „die Straßenbahn“.",
    "das Tram",
    "A Swiss \"Tram\" is neuter — there people say \"das Tram\" instead of \"die Straßenbahn\".",
    "Gender difference in DACH!",
    "DACH"
  ],
  [
    "In Österreich heißt die Aprikose „Marille“ und die Johannisbeere „Ribisel“.",
    "Marille",
    "In Austria the apricot is called \"Marille\" and the currant \"Ribisel\".",
    "Beloved Austrian culinary vocabulary.",
    "DACH"
  ],
  [
    "Die Schweizer „Matura“ öffnet den direkten Zugang zu allen eidgenössischen Universitäten.",
    "eidgenössischen",
    "The Swiss \"Matura\" opens direct access to all federal Swiss universities.",
    "eidgenössisch = Swiss federal (ETH!).",
    "DACH"
  ],
  [
    "In Norddeutschland bedeutet „schnacken“ ganz einfach gemütlich plaudern.",
    "schnacken",
    "In northern Germany \"schnacken\" simply means to chat comfortably.",
    "Northern regional gem.",
    "DACH"
  ],
  [
    "Das bayerische Wort „Brotzeit“ bezeichnet eine herzhafte Zwischenmahlzeit am Vormittag oder beim Wandern.",
    "Brotzeit",
    "The Bavarian word \"Brotzeit\" denotes a hearty snack in the late morning or while hiking.",
    "Southern/Bavarian cultural staple.",
    "DACH"
  ],
  [
    "Die präzise Wortwahl unterscheidet einen bloß verständlichen Text von einem wirklich überzeugenden.",
    "Wortwahl",
    "Precise word choice distinguishes a merely intelligible text from a truly convincing one.",
    "die Wortwahl = choice of words.",
    "Style"
  ],
  [
    "Durch den gezielten Wechsel von langen und kurzen Sätzen gewinnt ein Essay spürbar an Tempo.",
    "Tempo",
    "Through the deliberate alternation of long and short sentences an essay noticeably gains pace.",
    "Stylistic rhythm.",
    "Style"
  ],
  [
    "Redundante Füllwörter schwächen die Aussagekraft eines Fachartikels unnötig ab.",
    "Aussagekraft",
    "Redundant filler words unnecessarily weaken the expressive power of a specialist article.",
    "die Aussagekraft = force/meaningfulness.",
    "Style"
  ],
  [
    "Eine prägnante Überschrift weckt Neugier, ohne den Inhalt reißerisch zu verzerren.",
    "prägnante",
    "A concise, punchy headline arouses curiosity without distorting the content sensationally.",
    "prägnant = succinct/incisive.",
    "Style"
  ],
  [
    "Wer aktiv statt übermäßig nominal formuliert, schreibt in aller Regel lebendiger und klarer.",
    "lebendiger",
    "Whoever writes actively rather than overly nominally generally writes more vividly and clearly.",
    "Stylistic balance.",
    "Style"
  ],
  [
    "Die sorgfältige Prüfung der Quellen bewahrt vor peinlichen Fehlzitaten.",
    "Fehlzitaten",
    "Careful verification of sources protects against embarrassing misquotations.",
    "das Fehlzitat = misquotation.",
    "Academic"
  ],
  [
    "Ein sachlicher Tonfall hilft, selbst stark polarisierende Themen produktiv zu besprechen.",
    "Tonfall",
    "A matter-of-fact tone helps discuss even strongly polarizing topics productively.",
    "der Tonfall = tone of voice.",
    "Communication"
  ],
  [
    "Das Buch besticht durch eine seltene Verbindung aus wissenschaftlicher Strenge und erzählerischer Wärme.",
    "Strenge",
    "The book captivates through a rare blend of scholarly rigor and narrative warmth.",
    "wissenschaftliche Strenge = scholarly rigor.",
    "Style"
  ],
  [
    "Man sollte komplexe Probleme nicht durch vereinfachende Schlagworte vernebeln.",
    "Schlagworte",
    "One should not obscure complex problems with simplistic buzzwords.",
    "das Schlagwort = catchphrase/buzzword.",
    "Media"
  ],
  [
    "Die Gesprächspartnerin parierte die kritische Nachfrage schlagfertig und mit einem charmanten Lächeln.",
    "schlagfertig",
    "The interviewee parried the critical follow-up quick-wittedly and with a charming smile.",
    "schlagfertig = quick-witted.",
    "Communication"
  ],
  [
    "In der diplomatischen Sprache signalisiert jedes einzelne Adjektiv eine feine Abstufung.",
    "Abstufung",
    "In diplomatic language every single adjective signals a fine gradation.",
    "die Abstufung = gradation/nuance.",
    "Language"
  ],
  [
    "Die unerwartete Wendung im dritten Akt hielt das gesamte Theaterpublikum in Atem.",
    "in Atem",
    "The unexpected twist in the third act kept the entire theater audience on the edge of their seats.",
    "jemanden in Atem halten = keep in suspense.",
    "Culture"
  ],
  [
    "Der Bildhauer arbeitete die feinen Gesichtszüge mit bemerkenswerter Geduld aus dem Marmor heraus.",
    "arbeitete",
    "The sculptor carved the delicate facial features out of the marble with remarkable patience.",
    "herausarbeiten = carve out/bring out.",
    "Culture"
  ],
  [
    "Die Restaurierung der mittelalterlichen Fresken erforderte jahrelange akribische Feinarbeit.",
    "akribische",
    "The restoration of the medieval frescoes required years of meticulous fine work.",
    "akribisch = meticulous/painstaking.",
    "Culture"
  ],
  [
    "Das historische Stadtarchiv bewahrt Urkunden auf, die bis ins zwölfte Jahrhundert zurückreichen.",
    "zurückreichen",
    "The historic city archive preserves charters that reach back to the twelfth century.",
    "zurückreichen = reach/date back.",
    "History"
  ],
  [
    "Die Erfindung des Buchdrucks durch Gutenberg in Mainz löste eine weltweite Medienrevolution aus.",
    "löste",
    "The invention of printing by Gutenberg in Mainz triggered a worldwide media revolution.",
    "auslösen = trigger/set off.",
    "History"
  ],
  [
    "Im Zeitalter der Aufklärung gewann die Forderung nach bürgerlicher Selbstbestimmung rasant an Kraft.",
    "Selbstbestimmung",
    "In the Age of Enlightenment the demand for civic self-determination rapidly gained strength.",
    "die Selbstbestimmung = self-determination.",
    "History"
  ],
  [
    "Der Fall der Berliner Mauer im November 1989 veränderte die europäische Landkarte grundlegend.",
    "grundlegend",
    "The fall of the Berlin Wall in November 1989 fundamentally changed the European map.",
    "grundlegend = fundamentally.",
    "History"
  ],
  [
    "Die deutsch-französische Freundschaft verwandelte einstige Rivalen in enge europäische Partner.",
    "einstige",
    "Franco-German friendship transformed former rivals into close European partners.",
    "einstig = former/erstwhile.",
    "History"
  ],
  [
    "Das Bauhaus in Weimar und Dessau prägt Architektur und Produktdesign bis in die Gegenwart.",
    "prägt",
    "The Bauhaus in Weimar and Dessau shapes architecture and product design down to the present.",
    "prägen = shape/mold.",
    "Culture"
  ],
  [
    "Viele deutsche Mittelständler sind sogenannte „Hidden Champions“ in hochspezialisierten Nischen.",
    "hochspezialisierten",
    "Many German mid-sized firms are so-called \"hidden champions\" in highly specialized niches.",
    "der Mittelstand = SME backbone.",
    "Economy"
  ],
  [
    "Die exportorientierte Wirtschaft reagiert besonders sensibel auf weltweite Handelskonflikte.",
    "exportorientierte",
    "The export-oriented economy reacts especially sensitively to global trade conflicts.",
    "sensibel reagieren auf.",
    "Economy"
  ],
  [
    "Eine verlässliche Infrastruktur ist die stille Voraussetzung für wirtschaftliche Dynamik.",
    "Voraussetzung",
    "Reliable infrastructure is the quiet prerequisite for economic dynamism.",
    "die Voraussetzung = prerequisite.",
    "Economy"
  ],
  [
    "Wettbewerbsfähigkeit entsteht heute weniger durch niedrige Löhne als durch hohe Innovationskraft.",
    "Innovationskraft",
    "Competitiveness arises today less from low wages than from strong innovative capacity.",
    "die Innovationskraft.",
    "Economy"
  ],
  [
    "Die Energiekosten haben viele Industriebetriebe dazu veranlasst, ihre Prozesse effizienter zu gestalten.",
    "veranlasst",
    "Energy costs have prompted many industrial enterprises to make their processes more efficient.",
    "jemanden zu etwas veranlassen = prompt.",
    "Economy"
  ],
  [
    "Ein stabiles Finanzsystem benötigt klare Aufsichtsregeln und ausreichend Eigenkapitalpuffer.",
    "Eigenkapitalpuffer",
    "A stable financial system needs clear supervisory rules and sufficient equity buffers.",
    "Compound: Eigenkapital + Puffer.",
    "Economy"
  ],
  [
    "Die Fachkräftezuwanderung kann nur gelingen, wenn Anerkennungsverfahren rasch und unbürokratisch ablaufen.",
    "Anerkennungsverfahren",
    "Skilled immigration can only succeed when credential recognition procedures run swiftly and unbureaucratically.",
    "Anerkennung + s + Verfahren.",
    "Policy"
  ],
  [
    "Wer in einem fremden Land neu beginnt, braucht neben Sprachkenntnissen vor allem echte Willkommenskultur.",
    "Willkommenskultur",
    "Whoever starts anew in a foreign country needs genuine welcoming culture alongside language skills.",
    "die Willkommenskultur.",
    "Society"
  ],
  [
    "Das Ehrenamt hält in zahllosen Sportvereinen, Chören und Hilfswerken das Gemeinwesen zusammen.",
    "Gemeinwesen",
    "Volunteering holds the community together in countless sports clubs, choirs, and charities.",
    "das Gemeinwesen = commonwealth/community.",
    "Society"
  ],
  [
    "Eine lebendige Zivilgesellschaft meldet sich zu Wort, wenn Grundrechte auf dem Spiel stehen.",
    "Zivilgesellschaft",
    "A vibrant civil society speaks up when fundamental rights are at stake.",
    "sich zu Wort melden = speak up.",
    "Society"
  ],
  [
    "Kritische Medienkompetenz schützt Bürgerinnen davor, gezielten Desinformationskampagnen aufzusitzen.",
    "aufzusitzen",
    "Critical media literacy protects citizens from falling for targeted disinformation campaigns.",
    "etwas aufsitzen (+ dat.) = fall for.",
    "Media"
  ],
  [
    "Die Qualität einer Demokratie bemisst sich auch daran, wie sie mit Minderheiten umgeht.",
    "bemisst sich",
    "The quality of a democracy is also measured by how it treats minorities.",
    "sich bemessen an.",
    "Society"
  ],
  [
    "In der Medizin gewinnt die personalisierte Diagnostik dank genetischer Analysen rapide an Bedeutung.",
    "personalisierte",
    "In medicine personalized diagnostics is rapidly gaining significance thanks to genetic analyses.",
    "an Bedeutung gewinnen.",
    "Science"
  ],
  [
    "Präventive Gesundheitsvorsorge verhindert nicht nur Leid, sondern entlastet auch die Krankenkassen.",
    "Gesundheitsvorsorge",
    "Preventive healthcare not only prevents suffering, but also relieves health insurers.",
    "die Vorsorge = prevention/provision.",
    "Health"
  ],
  [
    "Die psychische Gesundheit am Arbeitsplatz wird glücklicherweise immer offener thematisiert.",
    "thematisiert",
    "Mental health in the workplace is fortunately being addressed ever more openly.",
    "thematisieren = raise as a topic.",
    "Health"
  ],
  [
    "Ein achtsamer Umgang mit der eigenen Zeit beugt schleichender Erschöpfung wirksam vor.",
    "beugt",
    "A mindful approach to one’s own time effectively prevents creeping exhaustion.",
    "vorbeugen (+ dat.) = prevent.",
    "Health"
  ],
  [
    "Die Alpenpässe verbinden seit der Antike den Norden Europas mit dem Mittelmeerraum.",
    "Mittelmeerraum",
    "Since antiquity the Alpine passes have connected northern Europe with the Mediterranean region.",
    "der Mittelmeerraum.",
    "Geography"
  ],
  [
    "Das Wattenmeer an der Nordsee zählt wegen seiner einzigartigen Gezeitenlandschaft zum Weltnaturerbe.",
    "Gezeitenlandschaft",
    "The Wadden Sea on the North Sea ranks as World Natural Heritage for its unique tidal landscape.",
    "die Gezeiten (pl.) = tides.",
    "Geography"
  ],
  [
    "Die Donau fließt von ihrer Quelle im Schwarzwald durch zehn Länder bis ins Schwarze Meer.",
    "Quelle",
    "The Danube flows from its source in the Black Forest through ten countries to the Black Sea.",
    "die Quelle = spring/source.",
    "Geography"
  ],
  [
    "Der Bodensee dient Millionen Menschen im Südwesten als kristallklarer Trinkwasserspeicher.",
    "Trinkwasserspeicher",
    "Lake Constance serves millions of people in the southwest as a crystal-clear drinking-water reservoir.",
    "der Speicher = reservoir/storage.",
    "Geography"
  ],
  [
    "Ein tieferes Verständnis der Geschichte schärft den Blick für die Herausforderungen der Gegenwart.",
    "schärft",
    "A deeper understanding of history sharpens one’s eye for the challenges of the present.",
    "den Blick schärfen = sharpen one’s gaze.",
    "History"
  ],
  [
    "Wer mehrere Sprachen fließend spricht, lernt die Welt aus verschiedenen Blickwinkeln zu betrachten.",
    "Blickwinkeln",
    "Whoever speaks several languages fluently learns to view the world from different angles.",
    "der Blickwinkel = angle/perspective.",
    "Language"
  ],
  [
    "Die feinen Zwischentöne einer Kultur erschließen sich oft erst durch geduldiges Zuhören.",
    "Zwischentöne",
    "The subtle undertones of a culture often reveal themselves only through patient listening.",
    "der Zwischenton = undertone/nuance.",
    "Culture"
  ],
  [
    "Echte Souveränität zeigt sich darin, auch einmal offen einzugestehen, wenn man etwas nicht weiß.",
    "Souveränität",
    "True poise shows itself in openly admitting from time to time when one does not know something.",
    "die Souveränität = poise/sovereignty.",
    "People"
  ],
  [
    "Man wächst an anspruchsvollen Gesprächen weitaus mehr als an bloßer Zustimmung.",
    "anspruchsvollen",
    "One grows far more from demanding conversations than from mere agreement.",
    "anspruchsvoll = demanding/sophisticated.",
    "Communication"
  ],
  [
    "Der Weg zu echter Sprachbeherrschung führt über tägliche Neugier und liebevolle Hartnäckigkeit.",
    "Hartnäckigkeit",
    "The path to true language mastery leads through daily curiosity and affectionate persistence.",
    "die Hartnäckigkeit = persistence/tenacity.",
    "Education"
  ],
  [
    "Ein wohlgesetztes Wort zur richtigen Zeit kann mehr bewirken als eine einstündige Rede.",
    "wohlgesetztes",
    "A well-placed word at the right time can accomplish more than an hour-long speech.",
    "wohlgesetzt = well-chosen/well-placed.",
    "Style"
  ],
  [
    "In einer unruhigen Welt bleiben verlässliche Freundschaften der kostbarste Anker.",
    "Anker",
    "In a restless world, reliable friendships remain the most precious anchor.",
    "der Anker = anchor.",
    "People"
  ],
  [
    "Die Fähigkeit zur Selbstkritik bildet die sicherste Grundlage für anhaltende Weiterentwicklung.",
    "Selbstkritik",
    "The capacity for self-criticism forms the surest foundation for ongoing personal growth.",
    "die Selbstkritik.",
    "People"
  ],
  [
    "Gute Fragen sind in Forschung und Alltag oft wertvoller als voreilige Antworten.",
    "voreilige",
    "Good questions are often more valuable in research and everyday life than hasty answers.",
    "voreilig = premature/hasty.",
    "Academic"
  ],
  [
    "Die Schönheit einer Landschaft offenbart sich am eindringlichsten jenseits der Hauptstraßen.",
    "offenbart sich",
    "The beauty of a landscape reveals itself most vividly beyond the main roads.",
    "sich offenbaren = reveal oneself.",
    "Nature"
  ],
  [
    "Wer genau hinsieht, entdeckt im scheinbar Gewöhnlichen eine überraschende Poesie.",
    "scheinbar",
    "Whoever looks closely discovers a surprising poetry in the seemingly ordinary.",
    "scheinbar = seemingly (not actually!).",
    "Style"
  ],
  [
    "Die Sprache ist kein starres Regelwerk, sondern ein lebendiger Organismus im ständigen Wandel.",
    "Wandel",
    "Language is not a rigid rulebook, but a living organism in constant transformation.",
    "der Wandel = transformation/change.",
    "Language"
  ],
  [
    "Jedes neue Wort, das man wirklich verinnerlicht, verfeinert das eigene Denken.",
    "verinnerlicht",
    "Every new word that one truly internalizes refines one’s own thinking.",
    "verinnerlichen = internalize.",
    "Language"
  ],
  [
    "Auf C1-Niveau geht es längst nicht mehr ums bloße Verstehen, sondern um den eigenen Klang.",
    "Klang",
    "At the C1 level it is long since no longer about mere comprehension, but about one’s own voice/ring.",
    "der Klang = sound/timbre.",
    "Language"
  ],
  [
    "Mit wachem Sprachgefühl meistern Sie mühelos Zeitung, Fachgespräch und Literatur.",
    "meistern",
    "With an alert feel for language you effortlessly master newspapers, expert talks, and literature.",
    "meistern = master/overcome.",
    "Education"
  ],
  [
    "Zwischen Hamburg, Wien und Zürich eröffnet Ihnen das Deutsche eine faszinierende geistige Welt.",
    "geistige",
    "Between Hamburg, Vienna, and Zurich, German opens up a fascinating intellectual world to you.",
    "geistig = intellectual/mental.",
    "Culture"
  ],
  [
    "Die sorgfältige Pflege der eigenen Ausdrucksweise zeugt von Respekt gegenüber dem Gegenüber.",
    "Ausdrucksweise",
    "Careful cultivation of one’s mode of expression testifies to respect for the listener.",
    "die Ausdrucksweise = way of expressing oneself.",
    "Communication"
  ],
  [
    "Manche Erkenntnisse reifen erst im stillen Gespräch mit einem guten Buch.",
    "reifen",
    "Some insights mature only in quiet conversation with a good book.",
    "reifen = ripen/mature.",
    "Culture"
  ],
  [
    "Wer neugierig weiterliest, steht bereits auf der Schwelle zur vollen C2-Meisterschaft.",
    "Schwelle",
    "Whoever keeps reading curiously already stands on the threshold of full C2 mastery.",
    "die Schwelle = threshold.",
    "Education"
  ]
];

export const germanC1ExtraDeck: DeckCard[] = ROWS.map(([sentence, clozeTarget, translation, literalNote, grammarTag], i) => ({
  id: 'de-c1-' + (i + 1),
  level: 'C1',
  freqBand: 'advanced',
  sentence,
  clozeTarget,
  translation,
  literalNote,
  grammarTag
}));

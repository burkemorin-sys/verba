import { DeckCard } from '../../types';

const ROWS: [string, string, string, string, string][] = [
  [
    "Gestern habe ich zum ersten Mal selbst Brot gebacken.",
    "gebacken",
    "Yesterday I baked bread myself for the first time.",
    "backen → gebacken (strong participle).",
    "Perfekt"
  ],
  [
    "Wir sind am Samstag früh mit dem Regionalzug losgefahren.",
    "losgefahren",
    "On Saturday we set off early by regional train.",
    "Separable losfahren + sein → sind losgefahren.",
    "Perfekt"
  ],
  [
    "Hast du den Artikel über Wien in der Zeitung gelesen?",
    "gelesen",
    "Did you read the article about Vienna in the newspaper?",
    "lesen → gelesen.",
    "Perfekt"
  ],
  [
    "Sie hat ihr Handy versehentlich im Taxi liegen lassen.",
    "versehentlich",
    "She accidentally left her phone in the taxi.",
    "versehentlich = accidentally.",
    "Perfekt"
  ],
  [
    "Am Sonntag sind wir über drei Stunden durch den Schwarzwald gewandert.",
    "gewandert",
    "On Sunday we hiked through the Black Forest for over three hours.",
    "wandern takes sein in Perfekt.",
    "Perfekt"
  ],
  [
    "Er hat seine alte Gitarre an einen Nachbarn verkauft.",
    "verkauft",
    "He sold his old guitar to a neighbor.",
    "ver- is inseparable → no ge- (verkauft).",
    "Perfekt"
  ],
  [
    "Wann bist du gestern Abend eigentlich eingeschlafen?",
    "eingeschlafen",
    "When did you actually fall asleep last night?",
    "einschlafen (change of state) takes sein.",
    "Perfekt"
  ],
  [
    "Ich habe dir vor einer Stunde eine Sprachnachricht geschickt.",
    "geschickt",
    "I sent you a voice message an hour ago.",
    "schicken → geschickt.",
    "Perfekt"
  ],
  [
    "Wir haben im Urlaub viele nette Menschen kennengelernt.",
    "kennengelernt",
    "On vacation we met many nice people.",
    "kennenlernen → kennengelernt.",
    "Perfekt"
  ],
  [
    "Der Kellner hat uns sofort eine Karaffe Leitungswasser gebracht.",
    "gebracht",
    "The waiter immediately brought us a carafe of tap water.",
    "bringen → gebracht (mixed verb).",
    "Perfekt"
  ],
  [
    "Mein Bruder ist letztes Jahr aus beruflichen Gründen nach Basel gezogen.",
    "gezogen",
    "My brother moved to Basel last year for professional reasons.",
    "ziehen (move residence) takes sein.",
    "Perfekt"
  ],
  [
    "Sie hat die ganze Nacht für die Biologieprüfung gelernt.",
    "gelernt",
    "She studied all night for the biology exam.",
    "lernen → gelernt.",
    "Perfekt"
  ],
  [
    "Ich bin heute Morgen erst um neun Uhr aufgewacht.",
    "aufgewacht",
    "This morning I didn’t wake up until nine o’clock.",
    "aufwachen (change of state) takes sein.",
    "Perfekt"
  ],
  [
    "Wir haben den ganzen Nachmittag im Garten gesessen und geredet.",
    "geredet",
    "We sat in the garden all afternoon and talked.",
    "reden → geredet (-t stem adds -et).",
    "Perfekt"
  ],
  [
    "Er hat das schwierige Rätsel in weniger als fünf Minuten gelöst.",
    "gelöst",
    "He solved the difficult puzzle in less than five minutes.",
    "lösen → gelöst.",
    "Perfekt"
  ],
  [
    "Die Kinder sind vor Freude laut durch das Haus gerannt.",
    "gerannt",
    "The children ran loudly through the house with joy.",
    "rennen (mixed, sein) → gerannt.",
    "Perfekt"
  ],
  [
    "Hast du deinen Eltern schon von dem neuen Job erzählt?",
    "erzählt",
    "Have you already told your parents about the new job?",
    "er- is inseparable → erzählt.",
    "Perfekt"
  ],
  [
    "Ich habe leider vergessen, die Fenster vor dem Regen zu schließen.",
    "vergessen",
    "Unfortunately I forgot to close the windows before the rain.",
    "vergessen → vergessen (no ge-).",
    "Perfekt"
  ],
  [
    "Sie ist trotz des starken Verkehrs pünktlich im Büro angekommen.",
    "angekommen",
    "She arrived at the office on time despite the heavy traffic.",
    "ankommen takes sein.",
    "Perfekt"
  ],
  [
    "Wir haben im Museum eine faszinierende Ausstellung besucht.",
    "besucht",
    "We visited a fascinating exhibition at the museum.",
    "be- is inseparable → besucht.",
    "Perfekt"
  ],
  [
    "Gestern war der Himmel über den Alpen vollkommen wolkenlos.",
    "wolkenlos",
    "Yesterday the sky above the Alps was completely cloudless.",
    "sein uses Präteritum war in speech.",
    "Präteritum"
  ],
  [
    "Als Kind hatte ich große Angst vor tiefem Wasser.",
    "hatte",
    "As a child I was very afraid of deep water.",
    "haben uses Präteritum hatte in speech.",
    "Präteritum"
  ],
  [
    "Damals konnte ich noch kein einziges Wort Deutsch sprechen.",
    "konnte",
    "Back then I could not speak a single word of German yet.",
    "Modal Präteritum drops umlaut: konnte.",
    "Präteritum"
  ],
  [
    "Wegen der Baustelle mussten wir einen kleinen Umweg fahren.",
    "mussten",
    "Because of the construction site we had to take a small detour.",
    "müssen → mussten.",
    "Präteritum"
  ],
  [
    "Sie wollte eigentlich Ärztin werden, entschied sich dann aber für Physik.",
    "wollte",
    "She actually wanted to become a doctor, but then chose physics.",
    "wollen → wollte.",
    "Präteritum"
  ],
  [
    "Früher durften wir am Wochenende eine Stunde länger aufbleiben.",
    "durften",
    "In the past we were allowed to stay up an hour longer on weekends.",
    "dürfen → durften.",
    "Präteritum"
  ],
  [
    "Ich sollte eigentlich schon um acht anrufen, kam aber nicht dazu.",
    "sollte",
    "I was actually supposed to call at eight, but didn’t get around to it.",
    "sollen → sollte.",
    "Präteritum"
  ],
  [
    "Der Film war deutlich spannender, als ich erwartet hatte.",
    "spannender",
    "The movie was noticeably more exciting than I had expected.",
    "Comparative + als.",
    "Präteritum"
  ],
  [
    "Letzten Winter gab es in München ungewöhnlich viel Schnee.",
    "gab es",
    "Last winter there was unusually much snow in Munich.",
    "es gibt → es gab (Präteritum).",
    "Präteritum"
  ],
  [
    "Wir waren total begeistert von der Freundlichkeit der Gastgeber.",
    "begeistert",
    "We were totally thrilled by the friendliness of the hosts.",
    "begeistert von + dative.",
    "Präteritum"
  ],
  [
    "Der Zug hat wegen eines technischen Problems zwanzig Minuten gehalten.",
    "gehalten",
    "The train stopped for twenty minutes due to a technical problem.",
    "halten → gehalten.",
    "Perfekt"
  ],
  [
    "Ich habe mein Fahrrad gestern in die Werkstatt gebracht.",
    "Werkstatt",
    "Yesterday I took my bicycle to the repair shop.",
    "die Werkstatt = workshop/repair shop.",
    "Perfekt"
  ],
  [
    "Sie hat sich für die Einladung mit einem Blumenstrauß bedankt.",
    "bedankt",
    "She thanked them for the invitation with a bouquet of flowers.",
    "sich bedanken für.",
    "Perfekt"
  ],
  [
    "Wir sind mit der Seilbahn bis ganz hinauf auf den Gipfel gefahren.",
    "Seilbahn",
    "We rode the cable car all the way up to the summit.",
    "die Seilbahn = cable car.",
    "Travel"
  ],
  [
    "Er hat das Foto sofort ausgedruckt und an die Wand gehängt.",
    "ausgedruckt",
    "He printed the photo immediately and hung it on the wall.",
    "ausdrucken → ausgedruckt.",
    "Perfekt"
  ],
  [
    "Nach dem Konzert sind wir noch lange durch die beleuchtete Altstadt geschlendert.",
    "geschlendert",
    "After the concert we strolled through the lit old town for a long time.",
    "schlendern = to stroll leisurely.",
    "Perfekt"
  ],
  [
    "Ich habe heute Vormittag alle E-Mails in Ruhe beantwortet.",
    "beantwortet",
    "This morning I answered all emails calmly.",
    "beantworten (inseparable) → beantwortet.",
    "Perfekt"
  ],
  [
    "Der Hund ist plötzlich über den niedrigen Zaun gesprungen.",
    "gesprungen",
    "The dog suddenly jumped over the low fence.",
    "springen (sein) → gesprungen.",
    "Perfekt"
  ],
  [
    "Wir haben beim Kochen aus Versehen zu viel Knoblauch genommen.",
    "genommen",
    "While cooking we accidentally used too much garlic.",
    "nehmen → genommen.",
    "Perfekt"
  ],
  [
    "Die Nachbarin hat uns frische Kirschen aus ihrem Garten vorbeigebracht.",
    "vorbeigebracht",
    "The neighbor brought over fresh cherries from her garden.",
    "vorbeibringen → vorbeigebracht.",
    "Perfekt"
  ],
  [
    "Er ist nach dem Marathon erschöpft, aber stolz ins Ziel gelaufen.",
    "gelaufen",
    "After the marathon he ran across the finish line exhausted but proud.",
    "laufen (sein) → gelaufen.",
    "Perfekt"
  ],
  [
    "Ich habe den ganzen Tag nichts von ihm gehört.",
    "gehört",
    "I haven’t heard anything from him all day.",
    "hören → gehört.",
    "Perfekt"
  ],
  [
    "Sie hat die falsche Nummer gewählt und sich kurz entschuldigt.",
    "gewählt",
    "She dialed the wrong number and apologized briefly.",
    "wählen = to dial/choose.",
    "Perfekt"
  ],
  [
    "Wir sind am Abend ziemlich durchnässt wieder im Hotel angekommen.",
    "durchnässt",
    "In the evening we arrived back at the hotel quite soaked.",
    "durchnässt = soaked through.",
    "Perfekt"
  ],
  [
    "Das Konzert hat dem Publikum sichtlich gefallen.",
    "gefallen",
    "The concert visibly pleased the audience.",
    "gefallen (+ dat.) → gefallen (no ge-).",
    "Perfekt"
  ],
  [
    "Ich schicke meiner Großmutter jede Woche eine bunte Postkarte.",
    "meiner Großmutter",
    "I send my grandmother a colorful postcard every week.",
    "Recipient takes dative feminine meiner.",
    "Dative"
  ],
  [
    "Kannst du dem neuen Kollegen bitte das Büro zeigen?",
    "dem neuen Kollegen",
    "Can you please show the new colleague the office?",
    "Weak masc. noun: der Kollege → dem Kollegen.",
    "Dative"
  ],
  [
    "Dieser dunkle Mantel passt mir leider an den Schultern nicht.",
    "passt mir",
    "This dark coat unfortunately does not fit me at the shoulders.",
    "passen takes dative.",
    "Dative"
  ],
  [
    "Das kleine Fahrrad gehört dem Sohn unserer Nachbarn.",
    "gehört dem",
    "The small bicycle belongs to our neighbors’ son.",
    "gehören takes dative.",
    "Dative"
  ],
  [
    "Ich danke dir von Herzen für deine großartige Unterstützung.",
    "danke dir",
    "I thank you from the bottom of my heart for your wonderful support.",
    "danken takes dative.",
    "Dative"
  ],
  [
    "Vertraust du diesem neuen Navigationssystem wirklich?",
    "diesem",
    "Do you really trust this new navigation system?",
    "vertrauen takes dative.",
    "Dative"
  ],
  [
    "Die scharfe Suppe hat den Gästen ausgesprochen gut geschmeckt.",
    "den Gästen",
    "The guests enjoyed the spicy soup exceedingly well.",
    "Dative plural: den + noun-n (Gästen).",
    "Dative"
  ],
  [
    "Antworte mir bitte kurz, sobald du zu Hause bist.",
    "Antworte mir",
    "Please reply to me briefly as soon as you are home.",
    "antworten takes dative.",
    "Dative"
  ],
  [
    "Er begegnete seinem ehemaligen Lehrer zufällig in der U-Bahn.",
    "seinem",
    "He ran into his former teacher by chance on the subway.",
    "begegnen takes dative.",
    "Dative"
  ],
  [
    "Fehlt dir noch etwas für das Abendessen heute?",
    "Fehlt dir",
    "Are you still missing anything for dinner tonight?",
    "fehlen + dative = to be lacking to someone.",
    "Dative"
  ],
  [
    "Stell die Milch bitte wieder zurück in den Kühlschrank.",
    "in den",
    "Please put the milk back into the refrigerator.",
    "stellen (Wohin?) → accusative den.",
    "Wechselpräpositionen"
  ],
  [
    "Die Butter steht ganz oben im Kühlschrank.",
    "im",
    "The butter is standing right at the top in the refrigerator.",
    "stehen (Wo?) → dative im (in dem).",
    "Wechselpräpositionen"
  ],
  [
    "Ich hänge meinen nassen Mantel an den Haken im Flur.",
    "an den",
    "I hang my wet coat onto the hook in the hallway.",
    "hängen (motion, Wohin?) → accusative den.",
    "Wechselpräpositionen"
  ],
  [
    "Das gerahmte Familienfoto hängt über dem Sofa.",
    "über dem",
    "The framed family photo hangs above the sofa.",
    "static hängen (Wo?) → dative dem.",
    "Wechselpräpositionen"
  ],
  [
    "Sie legt die saubere Tischdecke sorgfältig auf den Tisch.",
    "auf den",
    "She carefully lays the clean tablecloth onto the table.",
    "legen (Wohin?) → accusative den.",
    "Wechselpräpositionen"
  ],
  [
    "Die Zeitung von gestern liegt noch auf dem Sessel.",
    "auf dem",
    "Yesterday’s newspaper is still lying on the armchair.",
    "liegen (Wo?) → dative dem.",
    "Wechselpräpositionen"
  ],
  [
    "Wir setzen uns auf die freie Bank unter dem Lindenbaum.",
    "auf die",
    "We sit down on the free bench under the linden tree.",
    "sich setzen (Wohin?) → accusative die Bank.",
    "Wechselpräpositionen"
  ],
  [
    "Die beiden Kinder sitzen friedlich neben ihrer Mutter.",
    "neben ihrer",
    "The two children sit peacefully next to their mother.",
    "sitzen (Wo?) → dative feminine ihrer.",
    "Wechselpräpositionen"
  ],
  [
    "Der Ball rollte direkt unter das parkende Auto.",
    "unter das",
    "The ball rolled straight under the parked car.",
    "rollen (direction) → accusative das.",
    "Wechselpräpositionen"
  ],
  [
    "Unter dem Teppich fanden wir eine alte Münze.",
    "Unter dem",
    "Under the rug we found an old coin.",
    "static location → dative dem.",
    "Wechselpräpositionen"
  ],
  [
    "Ich stelle das Fahrrad abends immer hinter das Haus.",
    "hinter das",
    "In the evening I always put the bike behind the house.",
    "stellen (Wohin?) → accusative das.",
    "Wechselpräpositionen"
  ],
  [
    "Hinter dem Haus blüht ein kleiner Kräutergarten.",
    "Hinter dem",
    "Behind the house blooms a small herb garden.",
    "static location → dative dem.",
    "Wechselpräpositionen"
  ],
  [
    "Zwischen den beiden Terminen habe ich zwanzig Minuten Pause.",
    "Zwischen den",
    "Between the two appointments I have a twenty-minute break.",
    "Dative plural den Terminen.",
    "Wechselpräpositionen"
  ],
  [
    "Er steckte den Brief rasch in seine Innentasche.",
    "in seine",
    "He tucked the letter quickly into his inside pocket.",
    "stecken (motion) → accusative.",
    "Wechselpräpositionen"
  ],
  [
    "Der Ausweis steckt sicher in meiner Geldbörse.",
    "in meiner",
    "The ID card is safely tucked in my wallet.",
    "static stecken → dative meiner.",
    "Wechselpräpositionen"
  ],
  [
    "Seit einem halben Jahr trainiere ich für einen Halbmarathon.",
    "Seit einem",
    "For half a year I have been training for a half marathon.",
    "seit always takes dative.",
    "Dative"
  ],
  [
    "Außer meinem Bruder war niemand mehr im Raum.",
    "Außer meinem",
    "Except for my brother, nobody else was in the room.",
    "außer always takes dative.",
    "Dative"
  ],
  [
    "Bei diesem herrlichen Wetter sollten wir draußen essen.",
    "Bei diesem",
    "In this glorious weather we should eat outside.",
    "bei always takes dative.",
    "Dative"
  ],
  [
    "Nach dem langen Flug fühlte ich mich ziemlich müde.",
    "Nach dem",
    "After the long flight I felt quite tired.",
    "nach always takes dative.",
    "Dative"
  ],
  [
    "Aus welchem Bundesland kommt eigentlich deine Familie?",
    "Aus welchem",
    "Which federal state does your family actually come from?",
    "aus always takes dative.",
    "Dative"
  ],
  [
    "Ich hole meine Schwester vom Bahnhof ab.",
    "vom",
    "I am picking my sister up from the train station.",
    "von + dem = vom.",
    "Dative"
  ],
  [
    "Wir fahren zu unseren Freunden an den Bodensee.",
    "zu unseren",
    "We are driving to our friends at Lake Constance.",
    "zu + dative plural unseren Freunden.",
    "Dative"
  ],
  [
    "Gibst du mir bitte kurz das Salz herüber?",
    "mir",
    "Will you please pass the salt over to me?",
    "geben takes dative recipient + acc. object.",
    "Dative"
  ],
  [
    "Er hat ihr zum Jahrestag ein selbst gemaltes Bild geschenkt.",
    "ihr",
    "He gave her a self-painted picture for their anniversary.",
    "dative of sie (she) is ihr.",
    "Dative"
  ],
  [
    "Wir haben ihnen den Weg zum Hafen genau beschrieben.",
    "ihnen",
    "We described the way to the harbor to them accurately.",
    "dative of sie (they) is ihnen.",
    "Dative"
  ],
  [
    "Kann ich Ihnen beim Tragen der Koffer behilflich sein?",
    "Ihnen",
    "Can I assist you with carrying the suitcases?",
    "Formal dative Ihnen (capitalized).",
    "Dative"
  ],
  [
    "Mir ist heute ziemlich kalt, ich hole mir einen Pullover.",
    "Mir ist",
    "I am quite cold today, I’ll grab myself a sweater.",
    "Feelings of temperature use dative: mir ist kalt.",
    "Dative"
  ],
  [
    "Ist dir eigentlich schwindelig oder nur müde?",
    "dir",
    "Are you actually dizzy or just tired?",
    "dative with schwindelig.",
    "Health"
  ],
  [
    "Die Entscheidung fiel uns am Anfang gar nicht leicht.",
    "fiel uns",
    "The decision was not at all easy for us at first.",
    "jemandem leicht/schwer fallen.",
    "Dative"
  ],
  [
    "Ich wünsche euch eine erholsame Woche in den Bergen!",
    "euch",
    "I wish you all a restful week in the mountains!",
    "dative of ihr is euch.",
    "Dative"
  ],
  [
    "Gegenüber der Universität liegt eine gemütliche Buchhandlung.",
    "der Universität",
    "Across from the university lies a cozy bookstore.",
    "gegenüber + dative feminine der.",
    "Dative"
  ],
  [
    "Mit einer guten Vorbereitung klappt die Prüfung problemlos.",
    "einer guten",
    "With good preparation the exam goes smoothly.",
    "mit + dative feminine einer guten.",
    "Dative"
  ],
  [
    "Von meinem Balkon aus sehe ich die Türme der Innenstadt.",
    "meinem Balkon",
    "From my balcony I can see the towers of the city center.",
    "von ... aus + dative.",
    "Dative"
  ],
  [
    "Er wohnt noch bei seinen Eltern in einer Kleinstadt.",
    "seinen Eltern",
    "He still lives with his parents in a small town.",
    "bei + dative plural.",
    "Dative"
  ],
  [
    "Ich gehe noch kurz zum Bäcker und dann zur Post.",
    "zum Bäcker",
    "I’m popping over to the baker and then to the post office.",
    "zu + dem = zum, zu + der = zur.",
    "Dative"
  ],
  [
    "Die Katze schlich leise durch das offene Küchenfenster.",
    "durch das",
    "The cat crept quietly through the open kitchen window.",
    "durch always takes accusative.",
    "Accusative"
  ],
  [
    "Wir spazierten eine Stunde lang um den ganzen See.",
    "um den",
    "We walked around the entire lake for an hour.",
    "um always takes accusative.",
    "Accusative"
  ],
  [
    "Ohne deinen klugen Rat hätte ich das nicht geschafft.",
    "Ohne deinen",
    "Without your wise advice I wouldn’t have managed that.",
    "ohne always takes accusative.",
    "Accusative"
  ],
  [
    "Gegen neunzehn Uhr treffen die ersten Gäste ein.",
    "Gegen",
    "Around seven PM the first guests arrive.",
    "gegen + time = around.",
    "Accusative"
  ],
  [
    "Für diesen langen Wanderweg brauchst du feste Schuhe.",
    "Für diesen",
    "For this long hiking trail you need sturdy shoes.",
    "für always takes accusative.",
    "Accusative"
  ],
  [
    "Ich bleibe heute drin, weil ein starkes Gewitter aufzieht.",
    "aufzieht",
    "I am staying inside today because a heavy thunderstorm is rolling in.",
    "weil sends the conjugated verb to the end.",
    "Subordinate Clauses"
  ],
  [
    "Sie hofft, dass ihre Bewerbung bald positiv beantwortet wird.",
    "dass",
    "She hopes that her application will soon be answered positively.",
    "dass introduces a verb-final clause.",
    "Subordinate Clauses"
  ],
  [
    "Wenn du morgen Zeit hast, können wir zusammen frühstücken.",
    "hast",
    "If you have time tomorrow, we can have breakfast together.",
    "wenn-clause verb-final + Verb-Komma-Verb.",
    "Subordinate Clauses"
  ],
  [
    "Als ich zum ersten Mal in Wien war, schneite es heftig.",
    "Als",
    "When I was in Vienna for the first time, it snowed heavily.",
    "Use als for a single past event.",
    "Subordinate Clauses"
  ],
  [
    "Immer wenn ich in Hamburg bin, esse ich ein Fischbrötchen.",
    "wenn",
    "Whenever I am in Hamburg, I eat a fish roll.",
    "Use (immer) wenn for repeated events.",
    "Subordinate Clauses"
  ],
  [
    "Obwohl er sehr müde war, half er uns noch beim Aufräumen.",
    "Obwohl",
    "Although he was very tired, he still helped us tidy up.",
    "obwohl = although (verb-final).",
    "Subordinate Clauses"
  ],
  [
    "Bevor wir das Haus verlassen, prüfen wir alle Fenster.",
    "Bevor",
    "Before we leave the house, we check all windows.",
    "bevor = before (verb-final).",
    "Subordinate Clauses"
  ],
  [
    "Während ich die Suppe koche, deckst du bitte schon den Tisch.",
    "Während",
    "While I cook the soup, please go ahead and set the table.",
    "während = while (simultaneous actions).",
    "Subordinate Clauses"
  ],
  [
    "Seitdem ich regelmäßig laufe, schlafe ich deutlich tiefer.",
    "Seitdem",
    "Ever since I started running regularly, I sleep noticeably deeper.",
    "seitdem = ever since (conjunction).",
    "Subordinate Clauses"
  ],
  [
    "Sobald der Regen aufhört, fahren wir mit dem Fahrrad los.",
    "Sobald",
    "As soon as the rain stops, we’ll set off by bike.",
    "sobald = as soon as (verb-final).",
    "Subordinate Clauses"
  ],
  [
    "Bis alle Gäste eingetroffen sind, warten wir mit dem Essen.",
    "Bis",
    "Until all guests have arrived, we’ll wait with the meal.",
    "bis = until (verb-final).",
    "Subordinate Clauses"
  ],
  [
    "Ich weiß noch nicht, ob wir am Freitag genug Platz haben.",
    "ob",
    "I don’t know yet whether we have enough space on Friday.",
    "ob for indirect yes/no questions.",
    "Subordinate Clauses"
  ],
  [
    "Es war eisig kalt, deshalb zogen wir doppelte Socken an.",
    "deshalb",
    "It was freezing cold, therefore we put on double socks.",
    "deshalb triggers V2 inversion (zogen wir).",
    "Connectors"
  ],
  [
    "Der Weg war steil, trotzdem erreichten wir den Gipfel vor Mittag.",
    "trotzdem",
    "The trail was steep; nevertheless we reached the summit before noon.",
    "trotzdem triggers V2 inversion.",
    "Connectors"
  ],
  [
    "Die Wohnung ist zentral, außerdem liegt sie sehr ruhig.",
    "außerdem",
    "The apartment is central; moreover it is situated very quietly.",
    "außerdem = furthermore (V2).",
    "Connectors"
  ],
  [
    "Zuerst besuchten wir den Dom, danach tranken wir Kaffee am Rhein.",
    "danach",
    "First we visited the cathedral, afterward we drank coffee by the Rhine.",
    "danach triggers V2 inversion.",
    "Connectors"
  ],
  [
    "Ich habe heute wenig Zeit, sonst käme ich gern mit.",
    "sonst",
    "I have little time today, otherwise I would gladly come along.",
    "sonst = otherwise (V2).",
    "Connectors"
  ],
  [
    "Sie liest gern Biografien, denn sie interessiert sich für Geschichte.",
    "denn",
    "She likes reading biographies, for she is interested in history.",
    "denn is Position 0 (no inversion!).",
    "Connectors"
  ],
  [
    "Wir fahren nicht nach Italien, sondern nach Österreich.",
    "sondern",
    "We are not going to Italy, but rather to Austria.",
    "sondern corrects a preceding negation.",
    "Connectors"
  ],
  [
    "Entweder nehmen wir den Bus oder wir gehen zu Fuß.",
    "Entweder",
    "Either we take the bus or we go on foot.",
    "entweder ... oder.",
    "Connectors"
  ],
  [
    "Er spricht nicht nur Deutsch, sondern auch fließend Italienisch.",
    "nicht nur",
    "He speaks not only German, but also fluent Italian.",
    "nicht nur ... sondern auch.",
    "Connectors"
  ],
  [
    "Ich erkläre es noch einmal langsam, damit es jeder versteht.",
    "damit",
    "I’ll explain it slowly one more time so that everyone understands.",
    "damit = so that (different subjects).",
    "Subordinate Clauses"
  ],
  [
    "Ich bin froh, dass die Prüfung so gut gelaufen ist.",
    "gelaufen ist",
    "I am glad that the exam went so well.",
    "In Perfekt Nebensatz, auxiliary sits last.",
    "Subordinate Clauses"
  ],
  [
    "Er fragte mich, woher ich diesen schönen Schal habe.",
    "woher",
    "He asked me where I got this nice scarf.",
    "Indirect W-question keeps verb at end.",
    "Subordinate Clauses"
  ],
  [
    "Niemand wusste genau, wann der Zug weiterfahren würde.",
    "wann",
    "Nobody knew for sure when the train would continue.",
    "Indirect question with wann.",
    "Subordinate Clauses"
  ],
  [
    "Weil die Brücke gesperrt war, nahm der Bus eine andere Route.",
    "gesperrt war",
    "Because the bridge was closed, the bus took another route.",
    "Verb-Komma-Verb: war, nahm.",
    "Subordinate Clauses"
  ],
  [
    "Sie lächelte, als sie die bekannte Melodie wiederhörte.",
    "wiederhörte",
    "She smiled when she heard the familiar melody again.",
    "Separable verbs stay fused at end of Nebensatz!",
    "Subordinate Clauses"
  ],
  [
    "Wenn ich morgens aufstehe, mache ich zuerst das Fenster auf.",
    "aufstehe",
    "When I get up in the morning, I open the window first.",
    "aufstehen fuses in Nebensatz (aufstehe).",
    "Subordinate Clauses"
  ],
  [
    "Ich hoffe, dass du bald wieder vollständig gesund bist.",
    "vollständig",
    "I hope that you are completely healthy again soon.",
    "vollständig = completely.",
    "Subordinate Clauses"
  ],
  [
    "Er sagte mir, dass er das Paket schon gestern abgeschickt hat.",
    "abgeschickt hat",
    "He told me that he already sent off the parcel yesterday.",
    "Perfekt verb cluster at the end.",
    "Subordinate Clauses"
  ],
  [
    "Obwohl wir früh losgingen, standen wir kurz im Stau.",
    "Stau",
    "Although we left early, we briefly sat in a traffic jam.",
    "der Stau = traffic jam.",
    "Subordinate Clauses"
  ],
  [
    "Während der Ferien bleiben unsere Kinder bei ihren Großeltern.",
    "Während der",
    "During the holidays our children stay with their grandparents.",
    "Preposition während + genitive.",
    "Time"
  ],
  [
    "Ich lerne jeden Tag neue Wörter, damit mein Wortschatz wächst.",
    "Wortschatz",
    "I learn new words every day so that my vocabulary grows.",
    "der Wortschatz (lit. word-treasure).",
    "Subordinate Clauses"
  ],
  [
    "Falls es heute Nachmittag regnet, treffen wir uns im Museum.",
    "Falls",
    "In case it rains this afternoon, we’ll meet at the museum.",
    "falls = in case (verb-final).",
    "Subordinate Clauses"
  ],
  [
    "Sie war so müde, dass sie sofort auf dem Sofa einschlief.",
    "einschlief",
    "She was so tired that she fell asleep on the sofa immediately.",
    "so ... dass = so ... that.",
    "Subordinate Clauses"
  ],
  [
    "Es ist wichtig, dass man regelmäßig Pausen einlegt.",
    "einlegt",
    "It is important that one takes regular breaks.",
    "eine Pause einlegen = to take a break.",
    "Subordinate Clauses"
  ],
  [
    "Er hat nicht angerufen, darum mache ich mir ein wenig Sorgen.",
    "darum",
    "He hasn’t called, so I’m a little worried.",
    "darum = therefore/that’s why (V2).",
    "Connectors"
  ],
  [
    "Die Suppe schmeckt gut, allerdings fehlt noch eine Prise Salz.",
    "allerdings",
    "The soup tastes good; however, a pinch of salt is still missing.",
    "allerdings = however.",
    "Connectors"
  ],
  [
    "Ich mag den Winter, dennoch freue ich mich auf den Frühling.",
    "dennoch",
    "I like winter; nevertheless I look forward to spring.",
    "dennoch = nevertheless (V2).",
    "Connectors"
  ],
  [
    "Zwar ist die Wohnung klein, aber sie hat viel Charme.",
    "Zwar",
    "True, the apartment is small, but it has lots of charm.",
    "zwar ... aber = admittedly ... but.",
    "Connectors"
  ],
  [
    "Kannst du mir sagen, wie spät es gerade ist?",
    "wie spät",
    "Can you tell me what time it is right now?",
    "Indirect question: wie spät es ist.",
    "Subordinate Clauses"
  ],
  [
    "Ich erinnere mich gut daran, als wir am Rhein Picknick machten.",
    "erinnere mich",
    "I remember well when we had a picnic by the Rhine.",
    "sich erinnern an.",
    "Reflexives"
  ],
  [
    "Bevor du den Vertrag unterschreibst, lies ihn bitte in Ruhe durch.",
    "durch",
    "Before you sign the contract, please read it through calmly.",
    "durchlesen splits in main clause.",
    "Subordinate Clauses"
  ],
  [
    "Wenn man geduldig bleibt, löst sich manches Problem von selbst.",
    "von selbst",
    "If one stays patient, many a problem solves itself.",
    "von selbst = by itself.",
    "Subordinate Clauses"
  ],
  [
    "Sie erzählte uns genau, wie sie die Lösung gefunden hatte.",
    "wie",
    "She told us exactly how she had found the solution.",
    "Indirect wie-clause.",
    "Subordinate Clauses"
  ],
  [
    "Weil alle mitgeholfen haben, waren wir eine Stunde früher fertig.",
    "mitgeholfen",
    "Because everyone helped out, we were finished an hour earlier.",
    "mithelfen → mitgeholfen.",
    "Subordinate Clauses"
  ],
  [
    "Er schaltet abends das Handy aus, damit er besser abschalten kann.",
    "abschalten",
    "He turns off his phone in the evening so he can unwind better.",
    "abschalten = switch off / unwind.",
    "Subordinate Clauses"
  ],
  [
    "Ich bin gespannt, ob unsere Mannschaft das Spiel gewinnt.",
    "gespannt",
    "I am curious whether our team will win the match.",
    "gespannt sein = to be curious/eager.",
    "Subordinate Clauses"
  ],
  [
    "Nachdem ich geduscht habe, trinke ich erst einmal einen Espresso.",
    "erst einmal",
    "After I shower, I first have an espresso.",
    "erst einmal = first of all.",
    "Daily Routine"
  ],
  [
    "Trotzdem hat sich der lange Weg wirklich gelohnt.",
    "gelohnt",
    "Nevertheless the long journey was really worth it.",
    "sich lohnen = to be worthwhile.",
    "Reflexives"
  ],
  [
    "Ich beeile mich, damit wir den Bus um acht noch erwischen.",
    "beeile mich",
    "I am hurrying so we still catch the eight o’clock bus.",
    "sich beeilen = to hurry.",
    "Reflexives"
  ],
  [
    "Wir unterhalten uns oft stundenlang über Bücher und Filme.",
    "unterhalten uns",
    "We often chat for hours about books and movies.",
    "sich unterhalten über + acc.",
    "Reflexives"
  ],
  [
    "Sie ärgert sich über die ständige Verspätung der S-Bahn.",
    "ärgert sich",
    "She is annoyed about the constant delay of the S-Bahn.",
    "sich ärgern über + acc.",
    "Reflexives"
  ],
  [
    "Ich freue mich riesig über dein liebes Geschenk!",
    "über dein",
    "I am thrilled about your lovely gift!",
    "sich freuen über = happy about something present/past.",
    "Reflexives"
  ],
  [
    "Wir freuen uns schon sehr auf den Sommerurlaub in Tirol.",
    "auf den",
    "We are already looking forward to the summer vacation in Tyrol.",
    "sich freuen auf = look forward to (future).",
    "Reflexives"
  ],
  [
    "Er interessiert sich besonders für historische Architektur.",
    "interessiert sich",
    "He is especially interested in historic architecture.",
    "sich interessieren für.",
    "Reflexives"
  ],
  [
    "Hast du dich schon an das frühe Aufstehen gewöhnt?",
    "gewöhnt",
    "Have you already gotten used to getting up early?",
    "sich gewöhnen an + acc.",
    "Reflexives"
  ],
  [
    "Ich ziehe mir schnell eine wärmere Jacke an.",
    "ziehe mir",
    "I’ll quickly put on a warmer jacket.",
    "Dative mir because eine Jacke is direct object.",
    "Reflexives"
  ],
  [
    "Vor dem Essen waschen sich die Kinder gründlich die Hände.",
    "waschen sich",
    "Before the meal the children wash their hands thoroughly.",
    "sich (dat.) die Hände waschen.",
    "Reflexives"
  ],
  [
    "Entschuldige dich bitte kurz bei deinem Bruder.",
    "Entschuldige dich",
    "Please apologize briefly to your brother.",
    "sich entschuldigen bei (+ dat.).",
    "Reflexives"
  ],
  [
    "Wir müssen uns noch genau über die Abfahrtszeiten informieren.",
    "informieren",
    "We still need to find out about the exact departure times.",
    "sich informieren über.",
    "Reflexives"
  ],
  [
    "Sie hat sich für die grüne Tasche statt der blauen entschieden.",
    "entschieden",
    "She decided on the green bag instead of the blue one.",
    "sich entscheiden für.",
    "Reflexives"
  ],
  [
    "Ich kann mich an seinen Vornamen leider nicht mehr erinnern.",
    "erinnern",
    "Unfortunately I can no longer remember his first name.",
    "sich erinnern an + acc.",
    "Reflexives"
  ],
  [
    "Setzen Sie sich doch bitte, ich bringe gleich Wasser.",
    "Setzen Sie sich",
    "Please do have a seat, I’ll bring water right away.",
    "Formal reflexive imperative.",
    "Reflexives"
  ],
  [
    "Er rasiert sich jeden zweiten Morgen vor dem Spiegel.",
    "rasiert sich",
    "He shaves every second morning in front of the mirror.",
    "sich rasieren = to shave.",
    "Reflexives"
  ],
  [
    "Wir treffen uns am liebsten in dem kleinen Café am Marktplatz.",
    "am liebsten",
    "We most like meeting in the small café on the market square.",
    "gern → lieber → am liebsten.",
    "Comparatives"
  ],
  [
    "Im Sommer sind die Tage im Norden viel länger als im Süden.",
    "länger",
    "In summer the days in the north are much longer than in the south.",
    "lang → länger (umlaut).",
    "Comparatives"
  ],
  [
    "Dieser Wanderweg ist deutlich einfacher als der steile Pfad gestern.",
    "einfacher",
    "This hiking trail is noticeably easier than the steep path yesterday.",
    "Comparative + als.",
    "Comparatives"
  ],
  [
    "Mein neuer Laptop arbeitet doppelt so schnell wie mein alter.",
    "so schnell wie",
    "My new laptop works twice as fast as my old one.",
    "Equal comparison uses so ... wie.",
    "Comparatives"
  ],
  [
    "Welcher Berg ist der höchste in ganz Deutschland?",
    "höchste",
    "Which mountain is the highest in all of Germany?",
    "hoch → höher → am höchsten (die Zugspitze!).",
    "Comparatives"
  ],
  [
    "Der Zug ist zwar teurer als der Bus, aber viel bequemer.",
    "teurer",
    "The train is indeed more expensive than the bus, but much more comfortable.",
    "teuer drops the middle -e- → teurer.",
    "Comparatives"
  ],
  [
    "Im Herbst ist das Licht am Nachmittag am schönsten.",
    "am schönsten",
    "In autumn the light in the afternoon is at its loveliest.",
    "Predicative superlative: am ...-sten.",
    "Comparatives"
  ],
  [
    "Sie spricht inzwischen viel fließender Deutsch als vor einem Jahr.",
    "fließender",
    "She now speaks German much more fluently than a year ago.",
    "fließend → fließender.",
    "Comparatives"
  ],
  [
    "Dieses Hotel liegt näher am Zentrum als das andere.",
    "näher",
    "This hotel is closer to the center than the other one.",
    "nah → näher → am nächsten.",
    "Comparatives"
  ],
  [
    "Ich trinke lieber stilles Wasser als süße Limonade.",
    "lieber",
    "I prefer drinking still water to sweet soda.",
    "lieber + als.",
    "Comparatives"
  ],
  [
    "Der kleine grüne Park hinter dem Bahnhof ist ein Geheimtipp.",
    "kleine grüne",
    "The small green park behind the station is an insider tip.",
    "Weak nominative masc. after der: -e.",
    "Adjective Endings"
  ],
  [
    "Ich habe gestern einen interessanten Dokumentarfilm gesehen.",
    "einen interessanten",
    "Yesterday I saw an interesting documentary.",
    "Masculine accusative: -en.",
    "Adjective Endings"
  ],
  [
    "Sie trägt heute ein leichtes blaues Sommerkleid.",
    "leichtes blaues",
    "Today she is wearing a light blue summer dress.",
    "Neuter mixed ending after ein: -es.",
    "Adjective Endings"
  ],
  [
    "Wir saßen an einem sonnigen Morgen auf der Terrasse.",
    "sonnigen",
    "We sat on the terrace on a sunny morning.",
    "Dative after any article always takes -en!",
    "Adjective Endings"
  ],
  [
    "Frisches Brot aus dem Holzofen riecht unvergleichlich gut.",
    "Frisches",
    "Fresh bread from the wood-fired oven smells incomparably good.",
    "No article → strong neuter ending -es.",
    "Adjective Endings"
  ],
  [
    "Die alten Fachwerkhäuser in der Altstadt sind liebevoll gepflegt.",
    "alten",
    "The old half-timbered houses in the old town are lovingly maintained.",
    "Plural after die always takes -en.",
    "Adjective Endings"
  ],
  [
    "Kalter Wind wehte durch die engen Gassen der Stadt.",
    "Kalter",
    "Cold wind blew through the narrow alleys of the city.",
    "No article → strong masc. nom. -er.",
    "Adjective Endings"
  ],
  [
    "Ich trinke gern heißen Ingwertee mit frischer Zitrone.",
    "frischer",
    "I like drinking hot ginger tea with fresh lemon.",
    "No article → strong fem. dat. -er.",
    "Adjective Endings"
  ],
  [
    "Mein älterer Bruder arbeitet als Ingenieur in Stuttgart.",
    "älterer",
    "My older brother works as an engineer in Stuttgart.",
    "Mixed masc. nom. after mein: -er.",
    "Adjective Endings"
  ],
  [
    "Wir haben ein gemütliches Ferienhaus direkt am Waldrand gemietet.",
    "gemütliches",
    "We rented a cozy vacation house right at the edge of the forest.",
    "Neuter accusative after ein: -es.",
    "Adjective Endings"
  ],
  [
    "Mit guten Freunden vergeht ein langer Abend wie im Flug.",
    "guten",
    "With good friends a long evening flies by.",
    "Dative plural without article: -en.",
    "Adjective Endings"
  ],
  [
    "Die neue Kollegin bringt viele kreative Ideen ins Team.",
    "kreative",
    "The new colleague brings many creative ideas to the team.",
    "Plural without article: strong -e.",
    "Adjective Endings"
  ],
  [
    "In einer ruhigen Nebenstraße fanden wir ein kleines Lokal.",
    "ruhigen",
    "In a quiet side street we found a small eatery.",
    "Dative feminine after einer: -en.",
    "Adjective Endings"
  ],
  [
    "Der freundliche Schaffner half der älteren Dame mit dem Koffer.",
    "älteren",
    "The friendly conductor helped the older lady with her suitcase.",
    "Dative feminine after der: -en.",
    "Adjective Endings"
  ],
  [
    "Ich brauche dringend einen neuen Regenschirm für den Herbst.",
    "neuen",
    "I urgently need a new umbrella for autumn.",
    "Masculine accusative after einen: -en.",
    "Adjective Endings"
  ],
  [
    "Jemand hat seinen blauen Schal im Besprechungsraum vergessen.",
    "Jemand",
    "Someone forgot their blue scarf in the meeting room.",
    "jemand = someone.",
    "Indefinites"
  ],
  [
    "Niemand hatte mit einem so plötzlichen Wetterumschwung gerechnet.",
    "Niemand",
    "Nobody had reckoned with such a sudden change in weather.",
    "niemand = nobody.",
    "Indefinites"
  ],
  [
    "Möchtest du noch etwas Warmes trinken?",
    "etwas Warmes",
    "Would you like to drink something warm?",
    "Adjectives after etwas/nichts are capitalized with -es!",
    "Indefinites"
  ],
  [
    "Heute Abend gibt es nichts Besonderes im Fernsehen.",
    "nichts Besonderes",
    "Tonight there is nothing special on television.",
    "nichts + capitalized neuter adjective.",
    "Indefinites"
  ],
  [
    "Alles Gute zum neuen Jahr und viel Gesundheit!",
    "Alles Gute",
    "All the best for the new year and good health!",
    "alles + Gute (capitalized).",
    "Politeness"
  ],
  [
    "Jeder Teilnehmer erhält am Ende eine schriftliche Bestätigung.",
    "Jeder",
    "Every participant receives a written confirmation at the end.",
    "jeder declines like der/die/das.",
    "Indefinites"
  ],
  [
    "Manche Menschen lernen am besten früh am Morgen.",
    "Manche",
    "Some people learn best early in the morning.",
    "manche = some (plural).",
    "Indefinites"
  ],
  [
    "Einige Läden in der Altstadt sind schon über hundert Jahre alt.",
    "Einige",
    "Several shops in the old town are already over a hundred years old.",
    "einige = several/a few.",
    "Indefinites"
  ],
  [
    "Man sollte bei langem Arbeiten am Bildschirm oft aufstehen.",
    "Man",
    "One should stand up often when working long at a screen.",
    "Impersonal pronoun man (always 3sg).",
    "Indefinites"
  ],
  [
    "Kann mir irgendjemand sagen, wo die nächste Postfiliale ist?",
    "irgendjemand",
    "Can anyone at all tell me where the nearest post branch is?",
    "irgend- adds \"any ... at all\".",
    "Indefinites"
  ],
  [
    "Ich habe meinen Flug online eingecheckt und die Bordkarte gespeichert.",
    "Bordkarte",
    "I checked in for my flight online and saved the boarding pass.",
    "die Bordkarte = boarding pass.",
    "Travel"
  ],
  [
    "Die Sicherheitskontrolle am Flughafen ging heute erstaunlich schnell.",
    "Sicherheitskontrolle",
    "Security control at the airport went astonishingly fast today.",
    "die Sicherheitskontrolle.",
    "Travel"
  ],
  [
    "Unser Hotelzimmer hat einen herrlichen Blick auf den Fluss.",
    "Blick",
    "Our hotel room has a gorgeous view of the river.",
    "Blick auf + acc.",
    "Travel"
  ],
  [
    "Ich möchte bitte mein Zimmer um eine weitere Nacht verlängern.",
    "verlängern",
    "I would like to extend my room by one additional night, please.",
    "verlängern = to extend/renew.",
    "Travel"
  ],
  [
    "Gibt es in diesem Zug einen Speisewagen?",
    "Speisewagen",
    "Is there a dining car on this train?",
    "der Speisewagen = dining car.",
    "Travel"
  ],
  [
    "Der Sitzplatz am Gang ist bereits von einer Familie reserviert.",
    "Gang",
    "The aisle seat is already reserved by a family.",
    "der Gang = aisle/corridor.",
    "Travel"
  ],
  [
    "Bei starkem Fieber solltest du unbedingt zum Arzt gehen.",
    "Fieber",
    "With a high fever you should definitely go to the doctor.",
    "das Fieber = fever.",
    "Health"
  ],
  [
    "Die Ärztin hat mir ein Rezept für die Apotheke ausgestellt.",
    "Rezept",
    "The doctor wrote me a prescription for the pharmacy.",
    "das Rezept = prescription (or recipe!).",
    "Health"
  ],
  [
    "Nehmen Sie diese Tabletten zweimal täglich nach dem Essen ein.",
    "Tabletten",
    "Take these tablets twice daily after meals.",
    "einnehmen = to take (medicine).",
    "Health"
  ],
  [
    "Ich habe mir beim Wandern leicht den Knöchel verstaucht.",
    "Knöchel",
    "I slightly sprained my ankle while hiking.",
    "der Knöchel = ankle.",
    "Health"
  ],
  [
    "Ein warmer Kamillentee beruhigt den Magen wunderbar.",
    "Magen",
    "A warm chamomile tea soothes the stomach wonderfully.",
    "der Magen = stomach.",
    "Health"
  ],
  [
    "Hast du dich gegen die saisonale Grippe impfen lassen?",
    "impfen",
    "Did you get vaccinated against the seasonal flu?",
    "sich impfen lassen = to get vaccinated.",
    "Health"
  ],
  [
    "Ich habe gestern mein Girokonto bei der lokalen Bank eröffnet.",
    "Girokonto",
    "Yesterday I opened my checking account at the local bank.",
    "das Girokonto = checking account.",
    "Everyday"
  ],
  [
    "Für die Anmeldung im Bürgeramt brauche ich meinen Mietvertrag.",
    "Mietvertrag",
    "For registration at the citizens’ office I need my lease.",
    "Anmeldung is mandatory in Germany.",
    "Everyday"
  ],
  [
    "Der Hausmeister repariert morgen früh das tropfende Waschbecken.",
    "Hausmeister",
    "The building caretaker is repairing the dripping sink tomorrow morning.",
    "der Hausmeister = janitor/superintendent.",
    "Home"
  ],
  [
    "Unsere Nebenkosten enthalten Heizung, Wasser und Müllabfuhr.",
    "Nebenkosten",
    "Our utility costs include heating, water, and trash collection.",
    "die Nebenkosten (pl.) = utilities.",
    "Home"
  ],
  [
    "Der Stromanbieter hat uns eine übersichtliche Jahresabrechnung geschickt.",
    "Jahresabrechnung",
    "The electricity provider sent us a clear annual bill.",
    "die Abrechnung = statement/bill.",
    "Home"
  ],
  [
    "Ich habe meine alten Bücher in einem Bücherschrank im Park verschenkt.",
    "verschenkt",
    "I gave away my old books in a public bookcase in the park.",
    "öffentlicher Bücherschrank = street library.",
    "Culture"
  ],
  [
    "Am Flohmarkt im Mauerpark findet man echte Schätze.",
    "Flohmarkt",
    "At the flea market in Mauerpark one finds real treasures.",
    "der Flohmarkt = flea market.",
    "Culture"
  ],
  [
    "Im Sommer sitzen viele Menschen abends mit Freunden am Elbufer.",
    "Elbufer",
    "In summer many people sit with friends on the Elbe riverbank in the evening.",
    "Compound: Elbe + Ufer.",
    "Culture"
  ],
  [
    "Die Straßenmusiker auf dem Platz spielten ein fröhliches Akkordeonstück.",
    "Straßenmusiker",
    "The street musicians on the square played a cheerful accordion piece.",
    "der Straßenmusiker.",
    "Culture"
  ],
  [
    "Ich habe heute ein interessantes Stellenangebot im Internet entdeckt.",
    "Stellenangebot",
    "Today I discovered an interesting job posting on the internet.",
    "das Stellenangebot = job offer/listing.",
    "Work"
  ],
  [
    "Mein Lebenslauf ist aktuell und ich habe ein kurzes Anschreiben verfasst.",
    "Lebenslauf",
    "My résumé is up to date and I have written a brief cover letter.",
    "der Lebenslauf = CV/résumé.",
    "Work"
  ],
  [
    "Nächste Woche habe ich ein persönliches Vorstellungsgespräch in Köln.",
    "Vorstellungsgespräch",
    "Next week I have an in-person job interview in Cologne.",
    "das Vorstellungsgespräch = job interview.",
    "Work"
  ],
  [
    "In unserer Abteilung herrscht eine offene und kollegiale Atmosphäre.",
    "Abteilung",
    "In our department an open and collegial atmosphere prevails.",
    "die Abteilung = department.",
    "Work"
  ],
  [
    "Ich muss bis Donnerstag einen kurzen Projektbericht abgeben.",
    "abgeben",
    "I have to hand in a short project report by Thursday.",
    "abgeben = to submit/hand in.",
    "Work"
  ],
  [
    "Die Besprechung wurde kurzfristig auf den Nachmittag verschoben.",
    "verschoben",
    "The meeting was postponed at short notice to the afternoon.",
    "verschieben → verschoben.",
    "Work"
  ],
  [
    "Kannst du bitte das Protokoll der heutigen Sitzung herumschicken?",
    "Protokoll",
    "Can you please circulate the minutes of today’s meeting?",
    "das Protokoll = meeting minutes.",
    "Work"
  ],
  [
    "Im Homeoffice spare ich jeden Tag fast eine Stunde Pendelzeit.",
    "Pendelzeit",
    "Working from home I save almost an hour of commute time every day.",
    "pendeln = to commute.",
    "Work"
  ],
  [
    "Nach einer anstrengenden Woche schalte ich am Wochenende gern ab.",
    "anstrengenden",
    "After a tiring week I like to switch off on the weekend.",
    "anstrengend = exhausting/strenuous.",
    "Work"
  ],
  [
    "Die Fortbildung über Projektmanagement war praxisnah und hilfreich.",
    "Fortbildung",
    "The training course on project management was practical and helpful.",
    "die Fortbildung = continuing education.",
    "Work"
  ],
  [
    "Mein Vorgesetzter gab mir sehr konstruktives Feedback.",
    "Vorgesetzter",
    "My supervisor gave me very constructive feedback.",
    "der Vorgesetzte = supervisor.",
    "Work"
  ],
  [
    "Ich mache vor dem Urlaub noch eine ordentliche Übergabe an mein Team.",
    "Übergabe",
    "Before vacation I’ll do a proper handover to my team.",
    "die Übergabe = handover.",
    "Work"
  ],
  [
    "Die neue App hilft mir, meine täglichen Ausgaben im Blick zu behalten.",
    "Ausgaben",
    "The new app helps me keep track of my daily expenses.",
    "die Ausgabe = expense.",
    "Tech"
  ],
  [
    "Leider ist heute Morgen meine Internetverbindung kurz ausgefallen.",
    "ausgefallen",
    "Unfortunately my internet connection dropped out briefly this morning.",
    "ausfallen (sein) = to fail/be canceled.",
    "Tech"
  ],
  [
    "Ich habe alle Urlaubsfotos sicher in einer Cloud gesichert.",
    "gesichert",
    "I backed up all vacation photos safely in a cloud.",
    "sichern = to back up/secure.",
    "Tech"
  ],
  [
    "Die Sprachaufnahme klingt überraschend klar und deutlich.",
    "deutlich",
    "The voice recording sounds surprisingly clear and distinct.",
    "deutlich = clear/distinct.",
    "Tech"
  ],
  [
    "Bitte lade die neueste Version herunter, bevor du das Programm startest.",
    "herunter",
    "Please download the latest version before you start the program.",
    "herunterladen = to download.",
    "Tech"
  ],
  [
    "Ich höre beim Kochen gern deutsche Podcasts über Wissenschaft.",
    "Wissenschaft",
    "While cooking I like listening to German podcasts about science.",
    "die Wissenschaft = science/scholarship.",
    "Media"
  ],
  [
    "In den Abendnachrichten ging es heute vor allem um das Klima.",
    "Abendnachrichten",
    "In the evening news today it was mainly about the climate.",
    "es geht um = it is about.",
    "Media"
  ],
  [
    "Dieser Dokumentarfilm zeigt das Leben in kleinen Alpendörfern.",
    "Alpendörfern",
    "This documentary shows life in small Alpine villages.",
    "das Dorf → die Dörfer.",
    "Media"
  ],
  [
    "Sie abonniert eine wöchentliche Zeitung, um sonntags in Ruhe zu lesen.",
    "abonniert",
    "She subscribes to a weekly newspaper to read calmly on Sundays.",
    "abonnieren = to subscribe.",
    "Media"
  ],
  [
    "Das Wetter wird am Wochenende laut Vorhersage wieder milder.",
    "Vorhersage",
    "According to the forecast the weather will become milder again on the weekend.",
    "die Vorhersage = forecast.",
    "Weather"
  ],
  [
    "In den Bergen kann das Wetter innerhalb einer Stunde umschlagen.",
    "umschlagen",
    "In the mountains the weather can change suddenly within an hour.",
    "umschlagen = to turn abruptly.",
    "Weather"
  ],
  [
    "Auf dem Balkon haben wir frisches Basilikum, Thymian und Rosmarin.",
    "Basilikum",
    "On the balcony we have fresh basil, thyme, and rosemary.",
    "das Basilikum = basil.",
    "Home"
  ],
  [
    "Zum Abendessen gab es eine bunte Gemüsepfanne mit Feta.",
    "Gemüsepfanne",
    "For dinner there was a colorful vegetable skillet with feta.",
    "die Pfanne = pan/skillet.",
    "Food"
  ],
  [
    "Der Kuchen duftet durch das ganze Treppenhaus.",
    "Treppenhaus",
    "The cake’s aroma fills the whole stairwell.",
    "das Treppenhaus = stairwell.",
    "Home"
  ],
  [
    "Ich habe die Einladung per Post bekommen und sofort zugesagt.",
    "zugesagt",
    "I received the invitation by mail and accepted right away.",
    "zusagen = to accept/RSVP yes.",
    "Social"
  ],
  [
    "Leider muss ich für Samstag absagen, weil meine Eltern zu Besuch kommen.",
    "absagen",
    "Unfortunately I have to cancel for Saturday because my parents are visiting.",
    "absagen = to cancel/decline.",
    "Social"
  ],
  [
    "Die Hochzeitsfeier fand in einer liebevoll restaurierten Scheune statt.",
    "fand",
    "The wedding celebration took place in a lovingly restored barn.",
    "stattfinden splits: fand ... statt.",
    "Social"
  ],
  [
    "Wir haben bis Mitternacht getanzt und wunderschöne Lieder gesungen.",
    "gesungen",
    "We danced until midnight and sang wonderful songs.",
    "singen → gesungen.",
    "Social"
  ],
  [
    "Ein freundliches Lächeln öffnet überall auf der Welt Türen.",
    "Lächeln",
    "A friendly smile opens doors everywhere in the world.",
    "das Lächeln = smile.",
    "Everyday"
  ],
  [
    "Man lernt eine neue Stadt am besten zu Fuß kennen.",
    "zu Fuß",
    "One gets to know a new city best on foot.",
    "zu Fuß = on foot.",
    "Travel"
  ],
  [
    "Mit ein wenig Geduld und Übung wird jedes Gespräch leichter.",
    "Geduld",
    "With a little patience and practice every conversation gets easier.",
    "die Geduld = patience.",
    "Education"
  ],
  [
    "Ich bin stolz darauf, wie weit ich schon auf Deutsch gekommen bin.",
    "stolz",
    "I am proud of how far I have already come in German.",
    "stolz auf + acc.",
    "Everyday"
  ]
];

export const germanA2ExtraDeck: DeckCard[] = ROWS.map(([sentence, clozeTarget, translation, literalNote, grammarTag], i) => ({
  id: 'de-a2-' + (i + 1),
  level: 'A2',
  freqBand: 'top-1500',
  sentence,
  clozeTarget,
  translation,
  literalNote,
  grammarTag
}));

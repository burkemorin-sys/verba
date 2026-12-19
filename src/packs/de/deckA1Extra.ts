import { DeckCard } from '../../types';

const ROWS: [string, string, string, string, string][] = [
  [
    "Hallo, freut mich, dich kennenzulernen!",
    "kennenzulernen",
    "Hello, nice to meet you!",
    "Separable kennenlernen with zu in the middle.",
    "Greetings"
  ],
  [
    "Auf Wiedersehen und eine gute Heimreise!",
    "Heimreise",
    "Goodbye and a safe trip home!",
    "Compound: Heim + Reise (f.).",
    "Greetings"
  ],
  [
    "Entschuldigung, darf ich hier kurz durch?",
    "darf ich",
    "Excuse me, may I pass through briefly?",
    "dürfen = may / be allowed to.",
    "Politeness"
  ],
  [
    "Kein Problem, das mache ich sehr gern.",
    "sehr gern",
    "No problem, I am very glad to do that.",
    "gern = gladly.",
    "Politeness"
  ],
  [
    "Woher kommst du ursprünglich?",
    "Woher",
    "Where are you originally from?",
    "Woher = from where.",
    "Introductions"
  ],
  [
    "Ich komme aus den Vereinigten Staaten.",
    "Vereinigten",
    "I come from the United States.",
    "Plural country takes dative den Vereinigten Staaten.",
    "Introductions"
  ],
  [
    "Sprichst du neben Deutsch noch eine andere Sprache?",
    "Sprichst",
    "Do you speak another language besides German?",
    "sprechen shifts e→i in du.",
    "Introductions"
  ],
  [
    "Mein Nachname ist manchmal schwer auszusprechen.",
    "auszusprechen",
    "My last name is sometimes hard to pronounce.",
    "Separable aussprechen + zu.",
    "Introductions"
  ],
  [
    "Darf ich Ihnen meine Kollegin vorstellen?",
    "vorstellen",
    "May I introduce my colleague to you?",
    "jemandem jemanden vorstellen.",
    "Introductions"
  ],
  [
    "Schönen Feierabend und bis morgen früh!",
    "Feierabend",
    "Have a nice evening after work and see you tomorrow morning!",
    "Feierabend = end of the workday.",
    "Greetings"
  ],
  [
    "Herzlichen Glückwunsch zum Geburtstag!",
    "Glückwunsch",
    "Happy birthday!",
    "Literally: heartfelt good wish.",
    "Greetings"
  ],
  [
    "Gute Besserung, ruh dich ordentlich aus!",
    "Besserung",
    "Get well soon, rest up properly!",
    "Standard phrase for someone who is ill.",
    "Politeness"
  ],
  [
    "Guten Appetit, lass es dir schmecken!",
    "schmecken",
    "Enjoy your meal!",
    "Literally: let it taste good to you.",
    "Politeness"
  ],
  [
    "Prost, auf unsere neue Freundschaft!",
    "Freundschaft",
    "Cheers, to our new friendship!",
    "-schaft nouns are always feminine.",
    "Greetings"
  ],
  [
    "Schlaf gut und träum etwas Schönes!",
    "träum",
    "Sleep well and dream something nice!",
    "Informal du imperative of träumen.",
    "Greetings"
  ],
  [
    "Wie buchstabiert man diesen Straßennamen?",
    "buchstabiert",
    "How do you spell this street name?",
    "buchstabieren = to spell.",
    "Introductions"
  ],
  [
    "Ich wohne erst seit drei Monaten in dieser Stadt.",
    "erst seit",
    "I have only lived in this city for three months.",
    "erst = only (for time).",
    "Introductions"
  ],
  [
    "Bist du zum ersten Mal in Deutschland?",
    "zum ersten Mal",
    "Is this your first time in Germany?",
    "zum ersten Mal = for the first time.",
    "Travel"
  ],
  [
    "Meine Muttersprache ist Englisch.",
    "Muttersprache",
    "My native language is English.",
    "Compound: Mutter + Sprache (f.).",
    "Introductions"
  ],
  [
    "Ich lerne Deutsch für meinen Beruf und für Reisen.",
    "Beruf",
    "I am learning German for my profession and for travel.",
    "der Beruf = profession/job.",
    "Introductions"
  ],
  [
    "Wie alt ist dein jüngerer Bruder jetzt?",
    "jüngerer",
    "How old is your younger brother now?",
    "jung → jünger (umlaut comparative).",
    "Family"
  ],
  [
    "Meine Großeltern leben auf dem Land bei Augsburg.",
    "Großeltern",
    "My grandparents live in the countryside near Augsburg.",
    "auf dem Land = in the countryside.",
    "Family"
  ],
  [
    "Hast du Haustiere zu Hause?",
    "Haustiere",
    "Do you have pets at home?",
    "das Haustier = pet.",
    "Family"
  ],
  [
    "Unsere Nachbarn sind ausgesprochen hilfsbereit.",
    "hilfsbereit",
    "Our neighbors are remarkably helpful.",
    "hilfsbereit = ready to help.",
    "People"
  ],
  [
    "Er ist ein guter Freund aus der Schulzeit.",
    "Schulzeit",
    "He is a good friend from school days.",
    "die Schulzeit = school days.",
    "People"
  ],
  [
    "Der Wecker klingelt jeden Werktag um halb sieben.",
    "halb sieben",
    "The alarm rings every weekday at 6:30.",
    "halb sieben = halfway to seven (6:30).",
    "Time"
  ],
  [
    "Es ist schon Viertel vor neun, wir müssen los.",
    "Viertel vor",
    "It is already a quarter to nine, we have to go.",
    "Viertel vor = quarter to.",
    "Time"
  ],
  [
    "Unser Termin beginnt pünktlich um Viertel nach zwei.",
    "Viertel nach",
    "Our appointment starts punctually at a quarter past two.",
    "Viertel nach = quarter past.",
    "Time"
  ],
  [
    "Am Mittwochabend habe ich meinen Schwimmkurs.",
    "Am Mittwochabend",
    "On Wednesday evening I have my swimming class.",
    "Days and parts of days take am.",
    "Time"
  ],
  [
    "Im Frühling blühen überall im Park die Tulpen.",
    "Im Frühling",
    "In spring the tulips bloom everywhere in the park.",
    "Seasons take im.",
    "Calendar"
  ],
  [
    "Der Oktober hat einunddreißig Tage.",
    "einunddreißig",
    "October has thirty-one days.",
    "German reads ones before tens: ein-und-dreißig.",
    "Numbers"
  ],
  [
    "Meine Mittagspause dauert meistens eine Dreiviertelstunde.",
    "dauert",
    "My lunch break usually lasts three quarters of an hour.",
    "dauern = to last.",
    "Time"
  ],
  [
    "Nach dem Frühstück putze ich mir die Zähne.",
    "putze ich",
    "After breakfast I brush my teeth.",
    "V2 inversion after Nach dem Frühstück.",
    "Daily Routine"
  ],
  [
    "Sie duscht morgens immer sehr kurz und kalt.",
    "duscht",
    "She always showers very briefly and cold in the morning.",
    "duschen = to shower.",
    "Daily Routine"
  ],
  [
    "Um acht Uhr schalte ich meinen Computer ein.",
    "schalte",
    "At eight o’clock I turn on my computer.",
    "Separable einschalten: schalte ... ein.",
    "Separable Verbs"
  ],
  [
    "Zwischen zwölf und eins esse ich in der Kantine.",
    "Zwischen",
    "Between twelve and one I eat in the cafeteria.",
    "die Kantine = workplace cafeteria.",
    "Daily Routine"
  ],
  [
    "Am Nachmittag trinke ich gern eine Tasse Kräutertee.",
    "eine Tasse",
    "In the afternoon I like to drink a cup of herbal tea.",
    "die Tasse (f.) stays eine in accusative.",
    "Daily Routine"
  ],
  [
    "Abends koche ich oft Gemüse mit Reis oder Nudeln.",
    "Gemüse",
    "In the evening I often cook vegetables with rice or pasta.",
    "das Gemüse is singular in German.",
    "Food"
  ],
  [
    "Vor dem Einschlafen lese ich noch zwanzig Seiten.",
    "Einschlafen",
    "Before falling asleep I read another twenty pages.",
    "Nominalized infinitive: das Einschlafen.",
    "Daily Routine"
  ],
  [
    "Am Wochenende schlafe ich endlich einmal aus.",
    "schlafe",
    "On the weekend I finally sleep in.",
    "Separable ausschlafen: schlafe ... aus.",
    "Separable Verbs"
  ],
  [
    "Welches Datum haben wir heute?",
    "Datum",
    "What is today’s date?",
    "das Datum = date.",
    "Calendar"
  ],
  [
    "Mein Geburtstag ist am vierzehnten Mai.",
    "vierzehnten",
    "My birthday is on the fourteenth of May.",
    "Ordinal dates after am end in -ten (1-19).",
    "Calendar"
  ],
  [
    "Die Geschäfte schließen samstags schon um achtzehn Uhr.",
    "schließen",
    "The shops close as early as six PM on Saturdays.",
    "samstags = on Saturdays (habitual).",
    "Time"
  ],
  [
    "Sonntags bleiben die meisten Supermärkte geschlossen.",
    "geschlossen",
    "On Sundays most supermarkets remain closed.",
    "German Ladenschluss keeps Sundays quiet.",
    "Culture"
  ],
  [
    "Ich gehe zweimal pro Woche ins Fitnessstudio.",
    "zweimal",
    "I go to the gym twice per week.",
    "einmal, zweimal, dreimal = once, twice, three times.",
    "Daily Routine"
  ],
  [
    "Wie lange dauert die Fahrt bis zum Flughafen?",
    "Wie lange",
    "How long does the ride to the airport take?",
    "bis zum = up to the.",
    "Questions"
  ],
  [
    "Der Film fängt in genau zehn Minuten an.",
    "fängt",
    "The movie starts in exactly ten minutes.",
    "anfangen shifts a→ä: fängt ... an.",
    "Separable Verbs"
  ],
  [
    "Wir treffen uns um halb acht vor dem Eingang.",
    "treffen uns",
    "We are meeting at 7:30 in front of the entrance.",
    "sich treffen = to meet up.",
    "Daily Routine"
  ],
  [
    "Heute habe ich leider überhaupt keine Zeit.",
    "überhaupt keine",
    "Today I unfortunately have no time at all.",
    "überhaupt kein = none at all.",
    "Negation"
  ],
  [
    "Morgen früh bringe ich die Kinder zur Schule.",
    "bringe",
    "Tomorrow morning I am taking the children to school.",
    "bringen = to bring/take someone somewhere.",
    "Daily Routine"
  ],
  [
    "Nachmittags räume ich kurz den Schreibtisch auf.",
    "räume",
    "In the afternoon I briefly tidy up the desk.",
    "Separable aufräumen: räume ... auf.",
    "Separable Verbs"
  ],
  [
    "Ab neun Uhr abends ist es im Haus ganz leise.",
    "leise",
    "From nine PM onward it is completely quiet in the house.",
    "leise = quiet (sound).",
    "Home"
  ],
  [
    "Jeden Freitag holen wir frisches Brot beim Biobäcker.",
    "holen",
    "Every Friday we pick up fresh bread at the organic bakery.",
    "holen = to fetch/pick up.",
    "Daily Routine"
  ],
  [
    "Ich mache am Sonntag einen Ausflug an den See.",
    "Ausflug",
    "On Sunday I am taking an excursion to the lake.",
    "der Ausflug = day trip/outing.",
    "Leisure"
  ],
  [
    "Bald beginnen die Sommerferien in Bayern.",
    "Sommerferien",
    "Soon the summer holidays begin in Bavaria.",
    "die Ferien is always plural.",
    "Calendar"
  ],
  [
    "Ich nehme eine Brezel mit Butter und Schnittlauch.",
    "eine Brezel",
    "I’ll take a pretzel with butter and chives.",
    "die Brezel (f.).",
    "Food"
  ],
  [
    "Haben Sie auch vegetarische Gerichte auf der Karte?",
    "vegetarische",
    "Do you also have vegetarian dishes on the menu?",
    "die Karte / Speisekarte = menu.",
    "Restaurant"
  ],
  [
    "Die Kartoffelsuppe ist heute besonders würzig.",
    "würzig",
    "The potato soup is especially flavorful today.",
    "würzig = savory/flavorful.",
    "Food"
  ],
  [
    "Könnte ich bitte noch etwas Salz und Pfeffer bekommen?",
    "Salz und Pfeffer",
    "Could I please get some more salt and pepper?",
    "das Salz, der Pfeffer.",
    "Restaurant"
  ],
  [
    "Ich bin allergisch gegen Erdnüsse.",
    "gegen",
    "I am allergic to peanuts.",
    "allergisch gegen + accusative.",
    "Food"
  ],
  [
    "Dieser Apfelsaft kommt direkt aus der Region.",
    "Region",
    "This apple juice comes directly from the region.",
    "aus der Region = locally sourced.",
    "Food"
  ],
  [
    "Wir teilen uns zum Nachtisch einen Kaiserschmarrn.",
    "Nachtisch",
    "We are sharing a Kaiserschmarrn for dessert.",
    "Austrian shredded sweet pancake.",
    "Food"
  ],
  [
    "Wo finde ich hier die Milchprodukte und den Joghurt?",
    "Milchprodukte",
    "Where do I find the dairy products and yogurt here?",
    "Compound: Milch + Produkte.",
    "Shopping"
  ],
  [
    "Ich brauche ein Kilo Kartoffeln und ein Pfund Tomaten.",
    "ein Pfund",
    "I need a kilo of potatoes and half a kilo of tomatoes.",
    "ein Pfund = 500 grams in German!",
    "Shopping"
  ],
  [
    "Haben Sie eine Tüte oder soll ich meinen Beutel nehmen?",
    "Beutel",
    "Do you have a bag or should I use my tote?",
    "der Beutel = cloth bag/tote.",
    "Shopping"
  ],
  [
    "An der Kasse wartet heute eine lange Schlange.",
    "Schlange",
    "There is a long line waiting at the checkout today.",
    "die Schlange = queue (lit. snake).",
    "Shopping"
  ],
  [
    "Der Kassenbon liegt schon in meiner Tasche.",
    "Kassenbon",
    "The receipt is already in my bag.",
    "der Kassenbon / die Quittung = receipt.",
    "Shopping"
  ],
  [
    "Diese Schuhe sind leider eine Nummer zu klein.",
    "zu klein",
    "These shoes are unfortunately one size too small.",
    "eine Nummer = one shoe size.",
    "Shopping"
  ],
  [
    "Kann ich diesen Pullover in Größe M anprobieren?",
    "anprobieren",
    "Can I try on this sweater in size M?",
    "anprobieren = to try on.",
    "Shopping"
  ],
  [
    "Die Umkleidekabinen sind ganz hinten links.",
    "Umkleidekabinen",
    "The fitting rooms are all the way in the back on the left.",
    "die Umkleidekabine = dressing room.",
    "Shopping"
  ],
  [
    "Das Hemd steht dir wirklich ausgezeichnet!",
    "steht dir",
    "That shirt really suits you!",
    "stehen + dative = to suit/look good on.",
    "Clothing"
  ],
  [
    "Im Winterschlussverkauf sind viele Mäntel reduziert.",
    "reduziert",
    "In the winter sale many coats are discounted.",
    "reduziert = marked down.",
    "Shopping"
  ],
  [
    "Ich trinke meinen Espresso am liebsten ohne Zucker.",
    "ohne Zucker",
    "I prefer drinking my espresso without sugar.",
    "ohne takes accusative (no article for mass nouns).",
    "Café"
  ],
  [
    "Die Erdbeeren im Juni sind wunderbar süß.",
    "Erdbeeren",
    "The strawberries in June are wonderfully sweet.",
    "die Erdbeere (lit. earth-berry).",
    "Food"
  ],
  [
    "Magst du lieber dunkles Vollkornbrot oder Weißbrot?",
    "Vollkornbrot",
    "Do you prefer dark whole-grain bread or white bread?",
    "das Vollkornbrot = whole-grain bread.",
    "Food"
  ],
  [
    "In der Metzgerei kaufen wir ein Stück Schinken.",
    "Metzgerei",
    "At the butcher shop we buy a piece of ham.",
    "die Metzgerei (south/west), Fleischer (north/east).",
    "Shopping"
  ],
  [
    "Für den Kuchen brauchen wir Mehl, Eier und Backpulver.",
    "Backpulver",
    "For the cake we need flour, eggs, and baking powder.",
    "das Backpulver = baking powder.",
    "Food"
  ],
  [
    "Bitte ein großes Glas Apfelschorle mit Eis.",
    "Apfelschorle",
    "A large glass of apple spritzer with ice, please.",
    "Apple juice + sparkling water, a German staple.",
    "Restaurant"
  ],
  [
    "Der Tisch am Fenster ist leider schon reserviert.",
    "reserviert",
    "The table by the window is unfortunately already reserved.",
    "Zustandspassiv: ist reserviert.",
    "Restaurant"
  ],
  [
    "Stimmt so, behalten Sie den Rest bitte als Trinkgeld.",
    "Trinkgeld",
    "Keep the change, please keep the rest as a tip.",
    "Stimmt so = keep the change.",
    "Restaurant"
  ],
  [
    "Diese Tomaten riechen herrlich nach Sommer.",
    "riechen",
    "These tomatoes smell wonderfully of summer.",
    "riechen nach = to smell like.",
    "Food"
  ],
  [
    "Ich koche heute Abend eine große Pfanne Bratkartoffeln.",
    "Bratkartoffeln",
    "Tonight I am cooking a big pan of pan-fried potatoes.",
    "braten + Kartoffeln.",
    "Food"
  ],
  [
    "Der Honig vom Imker auf dem Wochenmarkt ist köstlich.",
    "köstlich",
    "The honey from the beekeeper at the weekly market is delicious.",
    "der Imker = beekeeper.",
    "Food"
  ],
  [
    "Hast du noch frische Zitronen für den Tee?",
    "Zitronen",
    "Do you still have fresh lemons for the tea?",
    "die Zitrone = lemon.",
    "Food"
  ],
  [
    "Ich esse morgens gern Haferflocken mit Banane und Nüssen.",
    "Haferflocken",
    "In the morning I like to eat oatmeal with banana and nuts.",
    "die Haferflocken (pl.) = rolled oats.",
    "Food"
  ],
  [
    "Die Suppe ist noch sehr heiß, puste vorsichtig!",
    "vorsichtig",
    "The soup is still very hot, blow carefully!",
    "vorsichtig = careful(ly).",
    "Food"
  ],
  [
    "Wir bezahlen bar, weil das Kartenlesegerät streikt.",
    "bar",
    "We are paying cash because the card reader is out of order.",
    "bar zahlen = pay in cash.",
    "Shopping"
  ],
  [
    "Der Verkäufer packt das Geschenk schön ein.",
    "packt",
    "The salesperson wraps the gift nicely.",
    "Separable einpacken: packt ... ein.",
    "Shopping"
  ],
  [
    "Ich suche ein kleines Mitbringsel für meine Gastgeber.",
    "Mitbringsel",
    "I am looking for a small host gift for my hosts.",
    "das Mitbringsel = small gift brought along.",
    "Culture"
  ],
  [
    "Das Obst liegt in einer Schale auf dem Küchentisch.",
    "Schale",
    "The fruit lies in a bowl on the kitchen table.",
    "die Schale = bowl / peel.",
    "Home"
  ],
  [
    "Trinkst du lieber grünen Tee oder Pfefferminztee?",
    "Pfefferminztee",
    "Do you prefer drinking green tea or peppermint tea?",
    "der Pfefferminztee.",
    "Café"
  ],
  [
    "Zum Frühstück gibt es Rührei und frische Croissants.",
    "Rührei",
    "For breakfast there is scrambled eggs and fresh croissants.",
    "das Rührei = scrambled eggs.",
    "Food"
  ],
  [
    "Ich habe meinen Einkaufszettel leider zu Hause liegen lassen.",
    "Einkaufszettel",
    "Unfortunately I left my shopping list at home.",
    "der Einkaufszettel = shopping list.",
    "Shopping"
  ],
  [
    "Die Pflaumen sind reif und sehr saftig.",
    "saftig",
    "The plums are ripe and very juicy.",
    "saftig = juicy.",
    "Food"
  ],
  [
    "Bringst du bitte eine Flasche Olivenöl mit?",
    "Flasche",
    "Will you please bring along a bottle of olive oil?",
    "mitbringen splits: Bringst ... mit.",
    "Shopping"
  ],
  [
    "Unsere Wohnung liegt im dritten Stock ohne Aufzug.",
    "Aufzug",
    "Our apartment is on the third floor without an elevator.",
    "der Aufzug / Fahrstuhl = elevator.",
    "Home"
  ],
  [
    "Im Wohnzimmer steht ein gemütliches graues Sofa.",
    "gemütliches",
    "In the living room stands a cozy gray sofa.",
    "gemütlich = cozy/comfortable.",
    "Home"
  ],
  [
    "Bitte mach das Fenster zu, es zieht ein bisschen.",
    "mach",
    "Please close the window, there is a slight draft.",
    "Separable zumachen: mach ... zu.",
    "Home"
  ],
  [
    "Der Schlüssel hängt rechts neben der Haustür.",
    "Haustür",
    "The key hangs to the right next to the front door.",
    "static hängen + dative der Haustür.",
    "Home"
  ],
  [
    "Im Badezimmer funktioniert die Heizung wieder.",
    "Heizung",
    "In the bathroom the heating works again.",
    "die Heizung = heating/radiator.",
    "Home"
  ],
  [
    "Ich gieße jeden Abend die Blumen auf dem Balkon.",
    "gieße",
    "Every evening I water the flowers on the balcony.",
    "gießen = to water/pour.",
    "Home"
  ],
  [
    "Das Schlafzimmer ist ruhig, weil es zum Hof zeigt.",
    "Hof",
    "The bedroom is quiet because it faces the courtyard.",
    "der Hof / Innenhof = courtyard.",
    "Home"
  ],
  [
    "Auf dem Schreibtisch stehen meine Lampe und ein Notizbuch.",
    "Schreibtisch",
    "On the desk stand my lamp and a notebook.",
    "der Schreibtisch = desk.",
    "Home"
  ],
  [
    "Wir trennen unseren Müll in Papier, Glas und Biomüll.",
    "trennen",
    "We sort our trash into paper, glass, and organic waste.",
    "Mülltrennung is standard across DACH.",
    "Culture"
  ],
  [
    "Die Waschmaschine steht unten im Keller.",
    "Keller",
    "The washing machine is downstairs in the basement.",
    "der Keller = basement/cellar.",
    "Home"
  ],
  [
    "Gehen Sie an der Ampel geradeaus und dann links.",
    "Ampel",
    "Go straight at the traffic light and then left.",
    "die Ampel = traffic light.",
    "Directions"
  ],
  [
    "Die Bushaltestelle ist direkt gegenüber dem Rathaus.",
    "gegenüber",
    "The bus stop is directly opposite the city hall.",
    "gegenüber + dative.",
    "Directions"
  ],
  [
    "Mit der Straßenbahn brauchst du nur zehn Minuten.",
    "Straßenbahn",
    "By tram you only need ten minutes.",
    "die Straßenbahn = tram/streetcar.",
    "Transit"
  ],
  [
    "Muss ich am Hauptbahnhof in eine andere Linie umsteigen?",
    "umsteigen",
    "Do I have to transfer to another line at the main station?",
    "umsteigen = to transfer (transit).",
    "Transit"
  ],
  [
    "Vergiss nicht, deine Fahrkarte vor der Fahrt zu entwerten!",
    "entwerten",
    "Don’t forget to validate your ticket before the ride!",
    "entwerten = to stamp/validate a ticket.",
    "Transit"
  ],
  [
    "Der Fahrradweg führt direkt am Kanal entlang.",
    "Fahrradweg",
    "The bike path leads directly along the canal.",
    "entlang = along.",
    "City"
  ],
  [
    "Ich parke mein Auto in der Tiefgarage.",
    "Tiefgarage",
    "I park my car in the underground parking garage.",
    "die Tiefgarage = underground garage.",
    "Transit"
  ],
  [
    "Die Apotheke liegt schräg gegenüber von der Post.",
    "Post",
    "The pharmacy is diagonally across from the post office.",
    "die Post = post office.",
    "Directions"
  ],
  [
    "In der Fußgängerzone dürfen keine Autos fahren.",
    "Fußgängerzone",
    "No cars are allowed to drive in the pedestrian zone.",
    "die Fußgängerzone = pedestrian zone.",
    "City"
  ],
  [
    "Wir überqueren die alte Steinbrücke über die Donau.",
    "überqueren",
    "We cross the old stone bridge over the Danube.",
    "überqueren (inseparable) = to cross.",
    "City"
  ],
  [
    "Der Weg zum Schloss geht ziemlich steil bergauf.",
    "bergauf",
    "The path to the castle goes quite steeply uphill.",
    "bergauf = uphill, bergab = downhill.",
    "Directions"
  ],
  [
    "Am Flughafen muss ich noch mein Gepäck aufgeben.",
    "Gepäck",
    "At the airport I still have to check my luggage.",
    "das Gepäck (singular, uncountable).",
    "Travel"
  ],
  [
    "Unser Flug nach Zürich geht von Gate B14.",
    "Flug",
    "Our flight to Zurich leaves from gate B14.",
    "der Flug = flight.",
    "Travel"
  ],
  [
    "Im Hotel bekommen wir eine kleine Karte der Altstadt.",
    "Altstadt",
    "At the hotel we receive a small map of the old town.",
    "die Altstadt = historic old town.",
    "Travel"
  ],
  [
    "Der Aufenthalt in Dresden war kurz, aber unvergesslich.",
    "Aufenthalt",
    "The stay in Dresden was short, but unforgettable.",
    "der Aufenthalt = stay/sojourn.",
    "Travel"
  ],
  [
    "Hast du deinen Reisepass und deine Versichertenkarte dabei?",
    "Reisepass",
    "Do you have your passport and health insurance card with you?",
    "etwas dabeihaben = to have on one’s person.",
    "Travel"
  ],
  [
    "Die Kreuzung ist morgens oft sehr voll.",
    "Kreuzung",
    "The intersection is often very busy in the morning.",
    "die Kreuzung = intersection.",
    "City"
  ],
  [
    "Hinter dem Museum liegt ein ruhiger Rosengarten.",
    "Hinter",
    "Behind the museum lies a quiet rose garden.",
    "hinter + dative (static location).",
    "Directions"
  ],
  [
    "Wir warten schon seit zehn Minuten auf die S-Bahn.",
    "warten",
    "We have already been waiting ten minutes for the S-Bahn.",
    "warten auf + accusative.",
    "Transit"
  ],
  [
    "Der Fahrplan hängt in einem Glaskasten am Bahnsteig.",
    "Bahnsteig",
    "The timetable hangs in a glass case on the platform.",
    "der Bahnsteig = train platform.",
    "Transit"
  ],
  [
    "In dieser Bibliothek kann man kostenlos Bücher ausleihen.",
    "ausleihen",
    "In this library you can borrow books for free.",
    "ausleihen = to borrow.",
    "City"
  ],
  [
    "Der Turm der Kirche ist schon von weitem sichtbar.",
    "Turm",
    "The tower of the church is already visible from afar.",
    "der Turm = tower.",
    "City"
  ],
  [
    "Ich schicke meiner Tante ein Paket mit der Post.",
    "Paket",
    "I am sending my aunt a parcel by mail.",
    "das Paket = package/parcel.",
    "Everyday"
  ],
  [
    "Bitte klingeln Sie unten links bei „Müller“.",
    "klingeln",
    "Please ring the bell at the bottom left under \"Müller\".",
    "klingeln = to ring a bell.",
    "Home"
  ],
  [
    "Der Nachbar nimmt unser Paket gern entgegen.",
    "entgegen",
    "The neighbor gladly accepts our package.",
    "entgegennehmen = to receive/accept.",
    "Home"
  ],
  [
    "Auf dem Dachboden bewahren wir alte Fotos auf.",
    "Dachboden",
    "In the attic we keep old photos.",
    "der Dachboden = attic.",
    "Home"
  ],
  [
    "Die Treppe in diesem Altbau knarrt ein wenig.",
    "Treppe",
    "The staircase in this historic building creaks a little.",
    "die Treppe = stairs.",
    "Home"
  ],
  [
    "Im Garten wachsen zwei große Kirschbäume.",
    "Kirschbäume",
    "Two large cherry trees grow in the garden.",
    "der Kirschbaum → die Kirschbäume.",
    "Home"
  ],
  [
    "Ich brauche eine neue Glühbirne für den Flur.",
    "Flur",
    "I need a new light bulb for the hallway.",
    "der Flur = hallway/corridor.",
    "Home"
  ],
  [
    "Die Miete überweise ich immer am ersten Tag des Monats.",
    "überweise",
    "I always wire the rent on the first day of the month.",
    "überweisen = to transfer money.",
    "Home"
  ],
  [
    "Die Steckdose ist direkt hinter dem Bücherregal.",
    "Steckdose",
    "The electrical outlet is right behind the bookshelf.",
    "die Steckdose = power socket.",
    "Home"
  ],
  [
    "Wir lüften die Wohnung morgens fünf Minuten gründlich durch.",
    "lüften",
    "We air out the apartment thoroughly for five minutes in the morning.",
    "Stoßlüften is a beloved German habit!",
    "Culture"
  ],
  [
    "Die Nachbarschaft hier ist lebendig und doch sicher.",
    "Nachbarschaft",
    "The neighborhood here is lively and yet safe.",
    "-schaft nouns are always feminine.",
    "City"
  ],
  [
    "Am Hafen liegen große Schiffe aus aller Welt.",
    "Hafen",
    "At the harbor lie large ships from all over the world.",
    "der Hafen = harbor/port.",
    "City"
  ],
  [
    "Die Fähre bringt uns in fünfzehn Minuten über den See.",
    "Fähre",
    "The ferry takes us across the lake in fifteen minutes.",
    "die Fähre = ferry.",
    "Transit"
  ],
  [
    "Heute weht ein kräftiger Wind von der Nordsee.",
    "weht",
    "Today a strong wind is blowing from the North Sea.",
    "wehen = to blow (wind).",
    "Weather"
  ],
  [
    "Im November ist es morgens oft neblig und grau.",
    "neblig",
    "In November it is often foggy and gray in the morning.",
    "der Nebel → neblig.",
    "Weather"
  ],
  [
    "Es beginnt gleich zu schneien, zieh deine Handschuhe an!",
    "Handschuhe",
    "It is about to start snowing, put on your gloves!",
    "der Handschuh (lit. hand-shoe).",
    "Weather"
  ],
  [
    "Nach dem Gewitter riecht die Luft wunderbar frisch.",
    "Gewitter",
    "After the thunderstorm the air smells wonderfully fresh.",
    "das Gewitter = thunderstorm.",
    "Weather"
  ],
  [
    "Die Temperatur steigt heute Nachmittag auf fünfundzwanzig Grad.",
    "Grad",
    "The temperature rises to twenty-five degrees this afternoon.",
    "Grad stays singular after numbers.",
    "Weather"
  ],
  [
    "Am Himmel ziehen weiße Wolken langsam vorbei.",
    "Wolken",
    "White clouds drift slowly across the sky.",
    "die Wolke = cloud.",
    "Weather"
  ],
  [
    "Ich trage im Sommer immer eine Sonnenbrille beim Radfahren.",
    "Sonnenbrille",
    "In summer I always wear sunglasses when cycling.",
    "die Sonnenbrille = sunglasses.",
    "Clothing"
  ],
  [
    "Im Herbst färben sich die Blätter goldgelb und rot.",
    "Blätter",
    "In autumn the leaves turn golden yellow and red.",
    "das Blatt → die Blätter.",
    "Nature"
  ],
  [
    "Der Wald hinter unserem Dorf ist im Sommer angenehm kühl.",
    "Wald",
    "The forest behind our village is pleasantly cool in summer.",
    "der Wald = forest.",
    "Nature"
  ],
  [
    "Am Ufer des Sees schwimmen zwei weiße Schwäne.",
    "Ufer",
    "Along the shore of the lake swim two white swans.",
    "das Ufer = shore/bank.",
    "Nature"
  ],
  [
    "Wir hören morgens viele Vögel im Garten singen.",
    "Vögel",
    "In the morning we hear many birds singing in the garden.",
    "der Vogel → die Vögel.",
    "Nature"
  ],
  [
    "Die Luft in den Alpen ist klar und rein.",
    "Luft",
    "The air in the Alps is clear and pure.",
    "die Luft = air.",
    "Nature"
  ],
  [
    "Mein Rücken tut mir nach dem langen Sitzen weh.",
    "Rücken",
    "My back hurts after sitting for a long time.",
    "der Rücken = back.",
    "Health"
  ],
  [
    "Ich habe heute leichte Kopfschmerzen und trinke viel Wasser.",
    "Kopfschmerzen",
    "Today I have a mild headache and am drinking plenty of water.",
    "Schmerzen is usually plural.",
    "Health"
  ],
  [
    "Der Arzt misst meinen Blutdruck und hört mein Herz ab.",
    "Blutdruck",
    "The doctor measures my blood pressure and listens to my heart.",
    "der Blutdruck = blood pressure.",
    "Health"
  ],
  [
    "In der Apotheke hole ich Hustensaft gegen meinen Husten.",
    "Husten",
    "At the pharmacy I pick up cough syrup for my cough.",
    "der Husten = cough.",
    "Health"
  ],
  [
    "Ich habe morgen um zehn einen Termin beim Zahnarzt.",
    "Zahnarzt",
    "Tomorrow at ten I have an appointment at the dentist.",
    "der Zahnarzt = dentist.",
    "Health"
  ],
  [
    "Bewegung an der frischen Luft hält Körper und Geist fit.",
    "Bewegung",
    "Exercise in the fresh air keeps body and mind fit.",
    "die Bewegung = movement/exercise.",
    "Health"
  ],
  [
    "Abends spiele ich zur Entspannung gern ein wenig Gitarre.",
    "Gitarre",
    "In the evening I like playing a bit of guitar to relax.",
    "Instrument names drop the article after spielen.",
    "Hobbies"
  ],
  [
    "Meine Tochter malt leidenschaftlich gern Aquarelle.",
    "malt",
    "My daughter loves painting watercolors.",
    "malen = to paint.",
    "Hobbies"
  ],
  [
    "Am Dienstagabend treffe ich mich mit meinem Chor zur Probe.",
    "Chor",
    "On Tuesday evening I meet with my choir for rehearsal.",
    "der Chor (pronounced Kor).",
    "Hobbies"
  ],
  [
    "Wir spielen im Winter oft Brettspiele mit der ganzen Familie.",
    "Brettspiele",
    "In winter we often play board games with the whole family.",
    "das Brettspiel = board game.",
    "Hobbies"
  ],
  [
    "Er fotografiert am liebsten alte Brücken und historische Plätze.",
    "fotografiert",
    "He most loves photographing old bridges and historic squares.",
    "-ieren verb.",
    "Hobbies"
  ],
  [
    "Sie joggt dreimal in der Woche eine Runde um den See.",
    "Runde",
    "She jogs a lap around the lake three times a week.",
    "die Runde = lap/round.",
    "Sports"
  ],
  [
    "Im Winter fahren viele Österreicher jedes Wochenende Ski.",
    "Ski",
    "In winter many Austrians go skiing every weekend.",
    "Ski fahren = to ski.",
    "Sports"
  ],
  [
    "Das Fußballspiel im Stadion beginnt um achtzehn Uhr dreißig.",
    "Stadion",
    "The soccer match in the stadium starts at 6:30 PM.",
    "das Stadion = stadium.",
    "Sports"
  ],
  [
    "Ich lese gerade einen spannenden Krimi aus Hamburg.",
    "Krimi",
    "I am currently reading an exciting crime novel from Hamburg.",
    "der Krimi = crime novel/show.",
    "Leisure"
  ],
  [
    "Welche Art von Musik hörst du am liebsten beim Kochen?",
    "hörst",
    "What kind of music do you most like listening to while cooking?",
    "Musik hören = to listen to music.",
    "Leisure"
  ],
  [
    "Am Samstag besuchen wir ein klassisches Konzert in der Philharmonie.",
    "besuchen",
    "On Saturday we are attending a classical concert at the Philharmonic.",
    "besuchen = to visit/attend.",
    "Culture"
  ],
  [
    "Der Eintritt ins Museum ist am ersten Sonntag frei.",
    "Eintritt",
    "Admission to the museum is free on the first Sunday.",
    "der Eintritt = entrance/admission.",
    "Culture"
  ],
  [
    "Ich schreibe meine Ideen gern in ein kleines Notizbuch.",
    "Notizbuch",
    "I like writing my ideas in a small notebook.",
    "das Notizbuch = notebook.",
    "Everyday"
  ],
  [
    "Hast du schon ein Geschenk für Annas Hochzeit gefunden?",
    "Hochzeit",
    "Have you already found a gift for Anna’s wedding?",
    "die Hochzeit = wedding.",
    "Family"
  ],
  [
    "Die Kinder bauen am Strand eine riesige Sandburg.",
    "Strand",
    "The children are building a huge sandcastle on the beach.",
    "der Strand = beach.",
    "Leisure"
  ],
  [
    "Im Sommer schwimmen wir fast täglich im Freibad.",
    "Freibad",
    "In summer we swim almost daily at the outdoor pool.",
    "das Freibad = outdoor swimming pool.",
    "Leisure"
  ],
  [
    "Ich mag den Duft von frisch gemahlenem Kaffee am Morgen.",
    "Duft",
    "I love the aroma of freshly ground coffee in the morning.",
    "der Duft = fragrance/aroma.",
    "Everyday"
  ],
  [
    "Die Kerze auf dem Tisch sorgt für eine warme Stimmung.",
    "Stimmung",
    "The candle on the table creates a warm atmosphere.",
    "die Stimmung = mood/atmosphere.",
    "Home"
  ],
  [
    "Wir lachen oft über dieselben alten Geschichten.",
    "Geschichten",
    "We often laugh about the same old stories.",
    "lachen über + accusative.",
    "People"
  ],
  [
    "Mein Hund schläft nach dem Spaziergang tief und fest.",
    "schläft",
    "My dog sleeps deeply and soundly after the walk.",
    "schlafen shifts a→ä: schläft.",
    "Pets"
  ],
  [
    "Die Katze sitzt auf der Fensterbank und beobachtet die Straße.",
    "Fensterbank",
    "The cat sits on the windowsill and watches the street.",
    "die Fensterbank = windowsill.",
    "Pets"
  ],
  [
    "Im Park werfen Kinder einem Hund einen Stock zu.",
    "werfen",
    "In the park children toss a stick to a dog.",
    "zuwerfen = to toss to.",
    "Pets"
  ],
  [
    "Ich trage bei Regen immer meine wasserdichte Jacke.",
    "wasserdichte",
    "In the rain I always wear my waterproof jacket.",
    "wasserdicht = waterproof.",
    "Clothing"
  ],
  [
    "Wo habe ich nur meine Brille hingelegt?",
    "Brille",
    "Where on earth did I put my glasses?",
    "die Brille is singular in German!",
    "Everyday"
  ],
  [
    "Sein Schal aus Wolle hält den Hals wunderbar warm.",
    "Schal",
    "His wool scarf keeps the neck wonderfully warm.",
    "der Schal = scarf.",
    "Clothing"
  ],
  [
    "Bitte vergiss deinen Regenschirm nicht im Flur!",
    "Regenschirm",
    "Please don’t forget your umbrella in the hallway!",
    "der Regenschirm = umbrella.",
    "Weather"
  ],
  [
    "Die Sonne geht im Dezember schon gegen vier Uhr unter.",
    "geht",
    "In December the sun already sets around four o’clock.",
    "untergehen = to set (sun).",
    "Weather"
  ],
  [
    "Abends sieht man in den Bergen tausende klare Sterne.",
    "Sterne",
    "In the evening one sees thousands of clear stars in the mountains.",
    "der Stern → die Sterne.",
    "Nature"
  ],
  [
    "Der Mond leuchtet hell über den Dächern der Altstadt.",
    "Mond",
    "The moon shines brightly over the roofs of the old town.",
    "der Mond = moon.",
    "Nature"
  ],
  [
    "Wir zelten im August drei Nächte an einem ruhigen Fluss.",
    "zelten",
    "In August we are camping for three nights by a quiet river.",
    "zelten = to camp in a tent.",
    "Outdoors"
  ],
  [
    "Auf dem Berg genießen wir die weite Aussicht ins Tal.",
    "Aussicht",
    "On the mountain we enjoy the wide view into the valley.",
    "die Aussicht = view/outlook.",
    "Outdoors"
  ],
  [
    "Nach der Wanderung tun mir die Beine ein bisschen weh.",
    "Beine",
    "After the hike my legs hurt a little.",
    "das Bein → die Beine.",
    "Health"
  ],
  [
    "Mein Büro liegt nur zehn Gehminuten vom Bahnhof entfernt.",
    "Gehminuten",
    "My office is only ten walking minutes from the station.",
    "die Gehminute = minute on foot.",
    "Work"
  ],
  [
    "Heute habe ich um elf eine wichtige Videokonferenz.",
    "Videokonferenz",
    "Today at eleven I have an important video conference.",
    "die Videokonferenz.",
    "Work"
  ],
  [
    "Kannst du mir bitte die Datei per E-Mail schicken?",
    "Datei",
    "Can you please send me the file by email?",
    "die Datei = digital file.",
    "Tech"
  ],
  [
    "Das WLAN im Zug funktioniert heute überraschend schnell.",
    "WLAN",
    "The Wi-Fi on the train is working surprisingly fast today.",
    "das WLAN = Wi-Fi in German.",
    "Tech"
  ],
  [
    "Mein Akku ist fast leer, ich brauche ein Ladekabel.",
    "Ladekabel",
    "My battery is almost empty, I need a charging cable.",
    "das Ladekabel = charger cable.",
    "Tech"
  ],
  [
    "Sie studiert Architektur an der Technischen Universität.",
    "studiert",
    "She studies architecture at the Technical University.",
    "studieren = study at university.",
    "Education"
  ],
  [
    "Die Vorlesung über europäische Geschichte beginnt um zehn.",
    "Vorlesung",
    "The lecture on European history begins at ten.",
    "die Vorlesung = university lecture.",
    "Education"
  ],
  [
    "Vor der Prüfung wiederhole ich alle wichtigen Vokabeln.",
    "Prüfung",
    "Before the exam I review all important vocabulary.",
    "die Prüfung = exam/test.",
    "Education"
  ],
  [
    "Unser Lehrer erklärt die Grammatik sehr geduldig und klar.",
    "geduldig",
    "Our teacher explains the grammar very patiently and clearly.",
    "geduldig = patient(ly).",
    "Education"
  ],
  [
    "Ich mache mir während des Unterrichts kurze Notizen.",
    "Notizen",
    "I take brief notes during class.",
    "sich Notizen machen = to take notes.",
    "Education"
  ],
  [
    "Die Bibliothek hat unter der Woche bis zweiundzwanzig Uhr offen.",
    "offen",
    "The library is open until 10 PM during the week.",
    "unter der Woche = on weekdays.",
    "Education"
  ],
  [
    "Er schreibt gerade seine Masterarbeit über erneuerbare Energie.",
    "Masterarbeit",
    "He is currently writing his master’s thesis on renewable energy.",
    "die Masterarbeit = master’s thesis.",
    "Education"
  ],
  [
    "Ich drucke das Formular aus und unterschreibe es mit Kugelschreiber.",
    "unterschreibe",
    "I print out the form and sign it with a ballpoint pen.",
    "der Kugelschreiber = ballpoint pen.",
    "Work"
  ],
  [
    "Bitte füllen Sie diesen Antrag vollständig aus.",
    "füllen",
    "Please fill out this application completely.",
    "ausfüllen splits: füllen ... aus.",
    "Work"
  ],
  [
    "Unser Team arbeitet sehr eng und vertrauensvoll zusammen.",
    "zusammen",
    "Our team works together very closely and trustingly.",
    "zusammenarbeiten = to collaborate.",
    "Work"
  ],
  [
    "Am Freitag haben wir ab vierzehn Uhr frei.",
    "frei",
    "On Friday we have time off starting at two PM.",
    "frei haben = to have off.",
    "Work"
  ],
  [
    "Sie verdient ihr Geld als selbstständige Grafikdesignerin.",
    "selbstständige",
    "She earns her living as a self-employed graphic designer.",
    "selbstständig = freelance/self-employed.",
    "Work"
  ],
  [
    "Ich rufe gleich den Kundenservice wegen meiner Bestellung an.",
    "Bestellung",
    "I am calling customer service right away about my order.",
    "die Bestellung = order.",
    "Everyday"
  ],
  [
    "Die Lieferung kommt voraussichtlich morgen Vormittag an.",
    "Lieferung",
    "The delivery will presumably arrive tomorrow morning.",
    "die Lieferung = delivery.",
    "Everyday"
  ],
  [
    "Kannst du mir kurz deinen Stift leihen?",
    "leihen",
    "Can you lend me your pen briefly?",
    "leihen (+ dat.) = to lend.",
    "Everyday"
  ],
  [
    "Ich schicke dir sofort den genauen Treffpunkt per Nachricht.",
    "Treffpunkt",
    "I’ll send you the exact meeting point by message right away.",
    "der Treffpunkt = meeting point.",
    "Everyday"
  ],
  [
    "Das Passwort muss mindestens acht Zeichen enthalten.",
    "Passwort",
    "The password must contain at least eight characters.",
    "das Passwort = password.",
    "Tech"
  ],
  [
    "Speichere das Dokument bitte regelmäßig ab!",
    "Speichere",
    "Please save the document regularly!",
    "abspeichern = to save (file).",
    "Tech"
  ],
  [
    "Wir planen unseren Urlaub für den nächsten Herbst.",
    "planen",
    "We are planning our vacation for next autumn.",
    "planen = to plan.",
    "Travel"
  ],
  [
    "Das Wörterbuch hilft mir bei unbekannten Ausdrücken.",
    "Wörterbuch",
    "The dictionary helps me with unfamiliar expressions.",
    "das Wörterbuch = dictionary.",
    "Education"
  ],
  [
    "Jeder Fehler beim Sprechen bringt dich einen Schritt weiter.",
    "Fehler",
    "Every mistake when speaking takes you one step further.",
    "der Fehler = mistake.",
    "Education"
  ],
  [
    "Ich übe jeden Abend zehn Minuten Aussprache laut vor dem Spiegel.",
    "Aussprache",
    "Every evening I practice pronunciation aloud for ten minutes in front of the mirror.",
    "die Aussprache = pronunciation.",
    "Education"
  ],
  [
    "Die Kollegin hilft mir bei der Vorbereitung der Präsentation.",
    "Vorbereitung",
    "The colleague helps me with preparing the presentation.",
    "helfen bei + dative.",
    "Work"
  ],
  [
    "Wir danken Ihnen herzlich für Ihr Interesse!",
    "Interesse",
    "We thank you warmly for your interest!",
    "das Interesse = interest.",
    "Politeness"
  ],
  [
    "Zusammen lernen macht einfach viel mehr Spaß!",
    "Spaß",
    "Learning together is simply much more fun!",
    "Spaß machen = to be fun.",
    "Everyday"
  ],
  // ---- Wave 2: Essential A1 Survival Vocabulary ----
  ["Mein rechter Arm tut nach dem Sport ein bisschen weh.", "Arm", "My right arm hurts a little after exercise.", "Der Arm = arm.", "Body & Health"],
  ["Das linke Auge ist heute Morgen etwas rot.", "Auge", "The left eye is a bit red this morning.", "Das Auge (pl. die Augen) = eye.", "Body & Health"],
  ["Ich habe heute Bauchschmerzen; mein Bauch tut weh.", "Bauch", "I have a stomachache today; my belly hurts.", "Der Bauch = belly / stomach.", "Body & Health"],
  ["Der Schmerz im Rücken ist jetzt viel schwächer.", "Schmerz", "The pain in the back is much milder now.", "Der Schmerz (pl. die Schmerzen) = pain.", "Body & Health"],
  ["Mein Kollege ist heute krank und bleibt im Bett.", "krank", "My colleague is sick today and is staying in bed.", "Krank = sick / ill.", "Body & Health"],
  ["Wir essen zweimal pro Woche Fleisch oder Fisch.", "Fleisch", "We eat meat or fish twice a week.", "Das Fleisch = meat; der Fisch = fish.", "Food"],
  ["Zum Abendessen mache ich gebratenes Hähnchen mit Reis.", "Hähnchen", "For dinner I am making roast chicken with rice.", "Das Hähnchen = chicken (food).", "Food"],
  ["Am Freitag gibt es frischen Fisch mit Zitrone.", "Fisch", "On Friday there is fresh fish with lemon.", "Der Fisch = fish.", "Food"],
  ["Um zwölf Uhr machen wir eine kurze Pause für das Mittagessen.", "Mittagessen", "At twelve o’clock we take a short break for lunch.", "Das Mittagessen = lunch.", "Food"],
  ["Könnten wir bitte die Speisekarte sehen?", "Speisekarte", "Could we please see the menu?", "Die Speisekarte = menu.", "Food"],
  ["Am Dienstag und am Mittwoch arbeite ich in der Klinik.", "Dienstag", "On Tuesday and on Wednesday I work at the clinic.", "Der Dienstag = Tuesday; der Mittwoch = Wednesday.", "Calendar"],
  ["Der Termin ist am Mittwoch um zehn Uhr.", "Mittwoch", "The appointment is on Wednesday at ten o’clock.", "Am Mittwoch = on Wednesday.", "Calendar"],
  ["Im Februar schneit es in den Bergen oft sehr stark.", "Februar", "In February it often snows very heavily in the mountains.", "Im Februar = in February.", "Calendar"],
  ["Im März werden die Tage endlich wieder länger.", "März", "In March the days finally get longer again.", "Im März = in March.", "Calendar"],
  ["Unser Urlaub in Österreich beginnt im September.", "September", "Our vacation in Austria begins in September.", "Im September = in September.", "Calendar"],
  ["Das Obst auf dem Markt ist frisch und erstaunlich billig.", "billig", "The fruit at the market is fresh and surprisingly cheap.", "Billig = cheap; günstig = good value.", "Adjectives"],
  ["Das Flugzeug landet pünktlich um achtzehn Uhr.", "Flugzeug", "The airplane lands on time at six p.m.", "Das Flugzeug = airplane.", "Travel"],
  ["Draußen sind es heute null Grad — zieh eine warme Jacke an!", "null", "It is zero degrees outside today — put on a warm jacket!", "Null = zero.", "Numbers"],
  ["Die Zugfahrt dauert genau vierzig Minuten.", "vierzig", "The train ride lasts exactly forty minutes.", "Vierzig = forty.", "Numbers"],
  ["Dieses alte Buch hat über tausend Seiten.", "tausend", "This old book has over a thousand pages.", "Tausend = thousand.", "Numbers"],
  ["Mein Onkel wohnt mit seiner Familie in Hamburg.", "Onkel", "My uncle lives with his family in Hamburg.", "Der Onkel = uncle; die Tante = aunt.", "Family"],
  ["Ihr Ehemann kocht am Wochenende immer für alle.", "Ehemann", "Her husband always cooks for everyone on weekends.", "Der Ehemann = husband.", "Family"],
  ["Seine Ehefrau arbeitet als Ärztin in Zürich.", "Ehefrau", "His wife works as a doctor in Zurich.", "Die Ehefrau = wife.", "Family"]
];

export const germanA1ExtraDeck: DeckCard[] = ROWS.map(([sentence, clozeTarget, translation, literalNote, grammarTag], i) => ({
  id: 'de-a1-' + (i + 31),
  level: 'A1',
  freqBand: 'top-500',
  sentence,
  clozeTarget,
  translation,
  literalNote,
  grammarTag
}));

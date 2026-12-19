import { DeckCard } from '../../types';

const ROWS: [string, string, string, string, string][] = [
  [
    "Als die Sonne aufging, verließen die Wanderer leise die Hütte.",
    "verließen",
    "When the sun rose, the hikers quietly left the hut.",
    "verlassen → verließ (strong Präteritum).",
    "Präteritum"
  ],
  [
    "Sie schrieb jahrelang Briefe an ihre Freundin in Graz.",
    "schrieb",
    "For years she wrote letters to her friend in Graz.",
    "schreiben → schrieb.",
    "Präteritum"
  ],
  [
    "Plötzlich blieb der Aufzug zwischen dem dritten und vierten Stock stehen.",
    "blieb",
    "Suddenly the elevator stopped between the third and fourth floor.",
    "stehen bleiben → blieb stehen.",
    "Präteritum"
  ],
  [
    "Er sah sofort, dass etwas mit dem Vertrag nicht stimmte.",
    "sah",
    "He saw immediately that something was wrong with the contract.",
    "sehen → sah.",
    "Präteritum"
  ],
  [
    "Wir gingen nach dem Theaterstück noch lange am Fluss entlang.",
    "gingen",
    "After the play we walked along the river for a long time.",
    "gehen → ging/gingen.",
    "Präteritum"
  ],
  [
    "Die Musikerin spielte eine bewegende Sonate von Schubert.",
    "spielte",
    "The musician played a moving sonata by Schubert.",
    "Regular Präteritum adds -te.",
    "Präteritum"
  ],
  [
    "Niemand wusste, wer den geheimnisvollen Brief hinterlassen hatte.",
    "wusste",
    "Nobody knew who had left behind the mysterious letter.",
    "wissen → wusste (mixed verb).",
    "Präteritum"
  ],
  [
    "Er dachte lange über das unerwartete Angebot nach.",
    "dachte",
    "He thought for a long time about the unexpected offer.",
    "nachdenken → dachte ... nach.",
    "Präteritum"
  ],
  [
    "Sie nahm ihren Mut zusammen und sprach vor dem gesamten Saal.",
    "nahm",
    "She gathered her courage and spoke before the entire hall.",
    "nehmen → nahm.",
    "Präteritum"
  ],
  [
    "Der Zug fuhr ohne weiteren Halt direkt bis nach Nürnberg durch.",
    "fuhr",
    "The train ran straight through to Nuremberg without another stop.",
    "durchfahren → fuhr ... durch.",
    "Präteritum"
  ],
  [
    "Die alte Brücke hielt selbst dem schwersten Hochwasser stand.",
    "hielt",
    "The old bridge withstood even the heaviest flood.",
    "standhalten → hielt ... stand.",
    "Präteritum"
  ],
  [
    "Am nächsten Morgen fanden wir eine dicke Schicht Reif auf den Wiesen.",
    "fanden",
    "The next morning we found a thick layer of frost on the meadows.",
    "finden → fand/fanden.",
    "Präteritum"
  ],
  [
    "Sie sprach so überzeugend, dass ihr alle aufmerksam zuhörten.",
    "sprach",
    "She spoke so convincingly that everyone listened attentively to her.",
    "sprechen → sprach.",
    "Präteritum"
  ],
  [
    "Der Kapitän warf einen kurzen Blick auf die Wetterkarte.",
    "warf",
    "The captain cast a quick glance at the weather map.",
    "werfen → warf.",
    "Präteritum"
  ],
  [
    "Die Gäste aßen mit großem Appetit den frisch gebackenen Zwiebelkuchen.",
    "aßen",
    "The guests ate the freshly baked onion tart with great appetite.",
    "essen → aß/aßen.",
    "Präteritum"
  ],
  [
    "Er trug die schwere Kiste mühelos bis in den zweiten Stock.",
    "trug",
    "He carried the heavy crate effortlessly up to the second floor.",
    "tragen → trug.",
    "Präteritum"
  ],
  [
    "Die Kinder liefen lachend durch das bunte Herbstlaub.",
    "liefen",
    "The children ran laughing through the colorful autumn leaves.",
    "laufen → lief/liefen.",
    "Präteritum"
  ],
  [
    "Sie las den Abschnitt dreimal, ehe sie eine Antwort formulierte.",
    "las",
    "She read the passage three times before formulating an answer.",
    "lesen → las.",
    "Präteritum"
  ],
  [
    "Ein kühler Wind zog durch die engen Gassen der Lübecker Altstadt.",
    "zog",
    "A cool wind swept through the narrow alleys of Lübeck’s old town.",
    "ziehen → zog.",
    "Präteritum"
  ],
  [
    "Das kleine Orchester begann punkt acht Uhr mit der Ouvertüre.",
    "begann",
    "The small orchestra began the overture at eight sharp.",
    "beginnen → begann.",
    "Präteritum"
  ],
  [
    "Nachdem wir alle Koffer verstaut hatten, begann unsere Reise.",
    "verstaut hatten",
    "After we had stowed all suitcases, our journey began.",
    "nachdem + Plusquamperfekt → Präteritum.",
    "Plusquamperfekt"
  ],
  [
    "Als ich am Gate ankam, war das Boarding bereits abgeschlossen.",
    "war",
    "When I arrived at the gate, boarding had already closed.",
    "Plusquamperfekt state passive: war abgeschlossen.",
    "Plusquamperfekt"
  ],
  [
    "Nachdem sie das Examen bestanden hatte, gönnte sie sich eine Auszeit.",
    "bestanden hatte",
    "After she had passed the exam, she treated herself to time off.",
    "bestehen → bestanden hatte.",
    "Plusquamperfekt"
  ],
  [
    "Bevor er nach Hamburg zog, hatte er zehn Jahre in Köln gearbeitet.",
    "hatte",
    "Before he moved to Hamburg, he had worked in Cologne for ten years.",
    "Earlier past uses Plusquamperfekt.",
    "Plusquamperfekt"
  ],
  [
    "Wir bemerkten erst zu spät, dass wir die falsche Ausfahrt genommen hatten.",
    "genommen hatten",
    "We noticed too late that we had taken the wrong exit.",
    "nehmen → genommen hatten.",
    "Plusquamperfekt"
  ],
  [
    "Nachdem der Sturm vorübergezogen war, räumten die Nachbarn die Äste weg.",
    "vorübergezogen war",
    "After the storm had passed, the neighbors cleared away the branches.",
    "vorüberziehen takes sein → war.",
    "Plusquamperfekt"
  ],
  [
    "Sie erkannte den Mann sofort, weil sie ihm Jahre zuvor begegnet war.",
    "begegnet war",
    "She recognized the man immediately because she had met him years earlier.",
    "begegnen takes sein → begegnet war.",
    "Plusquamperfekt"
  ],
  [
    "Als der Kellner zurückkam, hatten wir unsere Wahl schon getroffen.",
    "getroffen",
    "When the waiter returned, we had already made our choice.",
    "eine Wahl treffen → getroffen hatten.",
    "Plusquamperfekt"
  ],
  [
    "Nachdem der Film zu Ende gegangen war, diskutierten wir noch lange.",
    "gegangen war",
    "After the movie had ended, we discussed it for a long time.",
    "zu Ende gehen takes sein.",
    "Plusquamperfekt"
  ],
  [
    "Er erinnerte sich an das Lied, das seine Mutter ihm früher vorgesungen hatte.",
    "vorgesungen hatte",
    "He remembered the song his mother had sung to him earlier.",
    "vorsingen → vorgesungen hatte.",
    "Plusquamperfekt"
  ],
  [
    "Kaum war der Zug abgefahren, bemerkte ich meinen Schal auf der Bank.",
    "abgefahren",
    "Hardly had the train departed when I noticed my scarf on the bench.",
    "abfahren takes sein → war abgefahren.",
    "Plusquamperfekt"
  ],
  [
    "Bis zum Abend hatten alle Teilnehmenden ihre Aufgaben vollständig erledigt.",
    "erledigt",
    "By evening all participants had completely finished their tasks.",
    "erledigen → erledigt hatten.",
    "Plusquamperfekt"
  ],
  [
    "Sie war noch nie zuvor allein über die Alpen gereist.",
    "gereist",
    "She had never before traveled across the Alps alone.",
    "reisen takes sein → war gereist.",
    "Plusquamperfekt"
  ],
  [
    "Nachdem die Sonne untergegangen war, kühlte die Luft rasch ab.",
    "untergegangen war",
    "After the sun had set, the air cooled down rapidly.",
    "untergehen takes sein.",
    "Plusquamperfekt"
  ],
  [
    "Er bereute, dass er den wichtigen Termin einfach aufgeschoben hatte.",
    "aufgeschoben hatte",
    "He regretted that he had simply put off the important appointment.",
    "aufschieben → aufgeschoben.",
    "Plusquamperfekt"
  ],
  [
    "Wegen des dichten Nebels musste die Fähre im Hafen bleiben.",
    "Wegen des",
    "Because of the dense fog, the ferry had to stay in port.",
    "wegen + masculine genitive des Nebels.",
    "Genitive"
  ],
  [
    "Trotz der hohen Temperaturen trainierte die Mannschaft weiter.",
    "Trotz der",
    "Despite the high temperatures, the team kept training.",
    "trotz + plural genitive der.",
    "Genitive"
  ],
  [
    "Während des gesamten Vortrags herrschte konzentrierte Stille im Saal.",
    "Während des",
    "During the entire lecture, concentrated silence reigned in the hall.",
    "während + masc. genitive des Vortrags.",
    "Genitive"
  ],
  [
    "Statt eines teuren Hotels buchten wir eine gemütliche Ferienwohnung.",
    "Statt eines",
    "Instead of an expensive hotel, we booked a cozy vacation apartment.",
    "statt + neuter genitive eines Hotels.",
    "Genitive"
  ],
  [
    "Innerhalb weniger Minuten hatte sich der gesamte Himmel verfinstert.",
    "Innerhalb",
    "Within a few minutes the entire sky had darkened.",
    "innerhalb + genitive.",
    "Genitive"
  ],
  [
    "Außerhalb der Geschäftszeiten erreichen Sie uns per E-Mail.",
    "Außerhalb der",
    "Outside business hours you can reach us by email.",
    "außerhalb + genitive plural.",
    "Genitive"
  ],
  [
    "Oberhalb des Dorfes thront eine gut erhaltene mittelalterliche Burg.",
    "Oberhalb des",
    "Above the village sits a well-preserved medieval castle.",
    "oberhalb + genitive.",
    "Genitive"
  ],
  [
    "Unterhalb der Baumgrenze wachsen dichte Fichten- und Tannenwälder.",
    "Unterhalb der",
    "Below the treeline grow dense spruce and fir forests.",
    "unterhalb + genitive.",
    "Genitive"
  ],
  [
    "Die Farbe des alten Hauses leuchtet im Abendlicht warm und golden.",
    "des alten Hauses",
    "The color of the old house glows warm and golden in the evening light.",
    "Neuter genitive: des + -es.",
    "Genitive"
  ],
  [
    "Das Ende des langen Winters wurde mit einem kleinen Frühlingsfest gefeiert.",
    "des langen Winters",
    "The end of the long winter was celebrated with a small spring festival.",
    "Masculine genitive: des Winters.",
    "Genitive"
  ],
  [
    "Die Meinung unserer erfahrenen Kollegin hat großes Gewicht im Team.",
    "unserer erfahrenen",
    "The opinion of our experienced colleague carries great weight on the team.",
    "Feminine genitive: unserer + -en.",
    "Genitive"
  ],
  [
    "Die Reparatur des defekten Motors dauerte länger als geplant.",
    "des defekten Motors",
    "The repair of the defective engine took longer than planned.",
    "Masculine genitive des Motors.",
    "Genitive"
  ],
  [
    "Aufgrund eines Missverständnisses erschienen wir am falschen Eingang.",
    "eines Missverständnisses",
    "Due to a misunderstanding we showed up at the wrong entrance.",
    "Neuter -nis doubles s in genitive: -nisses.",
    "Genitive"
  ],
  [
    "Das Ergebnis seiner jahrelangen Forschung stieß auf große Anerkennung.",
    "seiner jahrelangen",
    "The result of his years of research met with great acclaim.",
    "Feminine genitive seiner Forschung.",
    "Genitive"
  ],
  [
    "Die Schönheit der österreichischen Seen zieht jedes Jahr tausende Gäste an.",
    "der österreichischen",
    "The beauty of the Austrian lakes attracts thousands of guests every year.",
    "Plural genitive der ... Seen.",
    "Genitive"
  ],
  [
    "Trotz seines knappen Zeitplans nahm er sich eine Stunde für uns.",
    "seines knappen",
    "Despite his tight schedule he took an hour for us.",
    "Masculine genitive seines Zeitplans.",
    "Genitive"
  ],
  [
    "Wegen eines plötzlichen Stromausfalls gingen alle Lichter aus.",
    "eines plötzlichen",
    "Because of a sudden power outage all the lights went out.",
    "Masculine genitive eines Stromausfalls.",
    "Genitive"
  ],
  [
    "Die Lage der neuen Schule ist für Familien ideal erreichbar.",
    "der neuen Schule",
    "The location of the new school is ideally reachable for families.",
    "Feminine genitive der Schule.",
    "Genitive"
  ],
  [
    "Am Ende des Tages zählt vor allem ein respektvoller Umgang miteinander.",
    "des Tages",
    "At the end of the day what counts most is respectful treatment of one another.",
    "One-syllable Tag → des Tages.",
    "Genitive"
  ],
  [
    "Die Qualität dieses regionalen Käses ist wirklich herausragend.",
    "dieses regionalen",
    "The quality of this regional cheese is truly outstanding.",
    "Masculine genitive dieses Käses.",
    "Genitive"
  ],
  [
    "Das ist der Zug, der ohne Zwischenhalt direkt nach Wien fährt.",
    "der",
    "That is the train that goes directly to Vienna without an intermediate stop.",
    "Masc. nom. relative pronoun der.",
    "Relative Clauses"
  ],
  [
    "Ich suche das Buch, das du mir letzte Woche geliehen hast.",
    "das",
    "I am looking for the book that you lent me last week.",
    "Neuter acc. relative pronoun das.",
    "Relative Clauses"
  ],
  [
    "Der Kollege, den wir gestern getroffen haben, zieht nach Bern.",
    "den",
    "The colleague whom we met yesterday is moving to Bern.",
    "Masc. acc. relative pronoun den.",
    "Relative Clauses"
  ],
  [
    "Die Ärztin, der ich vollkommen vertraue, hat heute leider frei.",
    "der",
    "The doctor whom I completely trust unfortunately has the day off today.",
    "vertrauen takes dative; fem. dat. der.",
    "Relative Clauses"
  ],
  [
    "Das Kind, dem ich beim Einsteigen geholfen habe, lächelte dankbar.",
    "dem",
    "The child whom I helped board smiled gratefully.",
    "helfen takes dative; neut. dat. dem.",
    "Relative Clauses"
  ],
  [
    "Die Freunde, mit denen wir im Sommer segeln waren, besuchen uns bald.",
    "denen",
    "The friends with whom we went sailing in summer are visiting us soon.",
    "Dative plural relative pronoun is denen!",
    "Relative Clauses"
  ],
  [
    "Das Restaurant, in dem wir gegessen haben, serviert fantastische Spätzle.",
    "in dem",
    "The restaurant in which we ate serves fantastic Spätzle.",
    "Static location in relative clause → in dem.",
    "Relative Clauses"
  ],
  [
    "Die Stadt, in die sie nächstes Jahr zieht, liegt direkt an der Ostsee.",
    "in die",
    "The city into which she is moving next year lies right on the Baltic Sea.",
    "Motion (ziehen in) → accusative in die.",
    "Relative Clauses"
  ],
  [
    "Der Autor, dessen neuer Roman verfilmt wurde, stammt aus Leipzig.",
    "dessen",
    "The author whose new novel was adapted into a film comes from Leipzig.",
    "Masc. genitive relative pronoun: dessen.",
    "Relative Clauses"
  ],
  [
    "Die Sängerin, deren Stimme den ganzen Saal füllte, erhielt stehende Ovationen.",
    "deren",
    "The singer whose voice filled the entire hall received standing ovations.",
    "Fem. genitive relative pronoun: deren.",
    "Relative Clauses"
  ],
  [
    "Die Unternehmen, deren Produkte nachhaltig sind, gewinnen junge Kunden.",
    "deren",
    "Companies whose products are sustainable win young customers.",
    "Plural genitive relative pronoun: deren.",
    "Relative Clauses"
  ],
  [
    "Das ist genau der Punkt, über den wir noch gründlich sprechen müssen.",
    "über den",
    "That is precisely the point about which we still have to speak thoroughly.",
    "sprechen über + accusative masc. den.",
    "Relative Clauses"
  ],
  [
    "Die Aufgabe, vor der wir stehen, erfordert Kreativität und Ausdauer.",
    "vor der",
    "The task facing us requires creativity and perseverance.",
    "stehen vor + dative feminine der.",
    "Relative Clauses"
  ],
  [
    "Alles, was du zu diesem Thema gesagt hast, leuchtet mir völlig ein.",
    "was",
    "Everything that you said on this topic makes complete sense to me.",
    "After alles/etwas/nichts, use relative pronoun was!",
    "Relative Clauses"
  ],
  [
    "Es gibt nichts, was mich mehr entspannt als ein langer Waldspaziergang.",
    "was",
    "There is nothing that relaxes me more than a long forest walk.",
    "nichts takes relative pronoun was.",
    "Relative Clauses"
  ],
  [
    "Das Hotel, wo wir übernachtet haben, hatte eine herrliche Dachterrasse.",
    "wo",
    "The hotel where we stayed overnight had a glorious rooftop terrace.",
    "wo can replace in dem for places.",
    "Relative Clauses"
  ],
  [
    "Er zeigte mir den Park, durch den er jeden Morgen joggt.",
    "durch den",
    "He showed me the park through which he jogs every morning.",
    "durch + accusative masculine den.",
    "Relative Clauses"
  ],
  [
    "Die Kollegin, von der ich dieses Rezept habe, backt leidenschaftlich gern.",
    "von der",
    "The colleague from whom I got this recipe loves baking.",
    "von + dative feminine der.",
    "Relative Clauses"
  ],
  [
    "Das Projekt, für das wir monatelang gearbeitet haben, startet morgen.",
    "für das",
    "The project for which we worked for months launches tomorrow.",
    "für + accusative neuter das.",
    "Relative Clauses"
  ],
  [
    "Der Lehrer, bei dem ich meinen ersten Kurs machte, war inspirierend.",
    "bei dem",
    "The teacher with whom I took my first course was inspiring.",
    "bei + dative masculine dem.",
    "Relative Clauses"
  ],
  [
    "Die Kinder, denen die Geschichte vorgelesen wurde, hörten mucksmäuschenstill zu.",
    "denen",
    "The children to whom the story was read listened quiet as mice.",
    "Dative plural denen.",
    "Relative Clauses"
  ],
  [
    "Das Fahrrad, dessen Bremse quietschte, wurde sofort repariert.",
    "dessen",
    "The bicycle whose brake squeaked was repaired immediately.",
    "Neuter genitive relative pronoun: dessen.",
    "Relative Clauses"
  ],
  [
    "Sie fand einen Beruf, der ihre technischen und sozialen Stärken vereint.",
    "vereint",
    "She found a profession that unites her technical and social strengths.",
    "Verb sits at end of relative clause.",
    "Relative Clauses"
  ],
  [
    "Der Zug, auf den wir gewartet haben, fuhr auf einem anderen Gleis ein.",
    "auf den",
    "The train for which we waited pulled in on a different platform.",
    "warten auf + accusative masc. den.",
    "Relative Clauses"
  ],
  [
    "Das Beste, was uns auf der Reise passiert ist, war die spontane Einladung.",
    "was",
    "The best thing that happened to us on the trip was the spontaneous invitation.",
    "Nominalized superlatives take was.",
    "Relative Clauses"
  ],
  [
    "Die Nachbarn, neben denen wir wohnen, pflegen einen üppigen Rosengarten.",
    "neben denen",
    "The neighbors next to whom we live tend a lush rose garden.",
    "neben + dative plural denen.",
    "Relative Clauses"
  ],
  [
    "Ich schätze Menschen, auf die man sich in schwierigen Lagen verlassen kann.",
    "auf die",
    "I value people whom one can rely on in difficult situations.",
    "sich verlassen auf + acc. pl. die.",
    "Relative Clauses"
  ],
  [
    "Die Brücke, über die täglich tausende Radfahrer fahren, wird saniert.",
    "über die",
    "The bridge over which thousands of cyclists ride daily is being renovated.",
    "über + accusative feminine die.",
    "Relative Clauses"
  ],
  [
    "Der Grund, aus dem ich mich bewerbe, ist Ihr innovatives Konzept.",
    "aus dem",
    "The reason for which I am applying is your innovative concept.",
    "aus dem Grund → relative aus dem.",
    "Relative Clauses"
  ],
  [
    "Er besitzt eine Ruhe, die in hektischen Momenten alle ansteckt.",
    "ansteckt",
    "He possesses a calmness that is contagious to everyone in hectic moments.",
    "Separable anstecken fuses in relative clause.",
    "Relative Clauses"
  ],
  [
    "Ich stehe früh auf, um vor der Arbeit noch in Ruhe Sport zu machen.",
    "um",
    "I get up early in order to exercise calmly before work.",
    "um ... zu = in order to (same subject).",
    "Infinitive Clauses"
  ],
  [
    "Er verließ den Raum, ohne ein einziges Wort zu sagen.",
    "ohne",
    "He left the room without saying a single word.",
    "ohne ... zu = without -ing.",
    "Infinitive Clauses"
  ],
  [
    "Statt stundenlang zu grübeln, sollten wir einfach den ersten Schritt wagen.",
    "Statt",
    "Instead of brooding for hours, we should simply dare the first step.",
    "statt ... zu = instead of -ing.",
    "Infinitive Clauses"
  ],
  [
    "Ich habe vergessen, heute Morgen das Licht im Flur auszuschalten.",
    "auszuschalten",
    "I forgot to turn off the light in the hallway this morning.",
    "Separable ausschalten inserts zu: auszuschalten.",
    "Infinitive Clauses"
  ],
  [
    "Es ist gar nicht so schwer, die wichtigsten Fälle zu beherrschen.",
    "zu beherrschen",
    "It is not so hard at all to master the most important cases.",
    "Es ist + adj. + zu + Infinitiv.",
    "Infinitive Clauses"
  ],
  [
    "Sie bat mich darum, das Dokument noch einmal kritisch gegenzulesen.",
    "gegenzulesen",
    "She asked me to proofread the document critically one more time.",
    "gegenlesen + zu → gegenzulesen.",
    "Infinitive Clauses"
  ],
  [
    "Wir planen, im nächsten Frühjahr für zwei Wochen nach Österreich zu reisen.",
    "zu reisen",
    "We plan to travel to Austria for two weeks next spring.",
    "planen + zu + Infinitiv.",
    "Infinitive Clauses"
  ],
  [
    "Er hat keine Lust, am Sonntagmorgen bei Regen einzukaufen.",
    "einzukaufen",
    "He has no desire to go shopping in the rain on Sunday morning.",
    "einkaufen + zu → einzukaufen.",
    "Infinitive Clauses"
  ],
  [
    "Ich empfehle dir, die Karten mindestens eine Woche vorher zu reservieren.",
    "zu reservieren",
    "I recommend reserving the tickets at least a week in advance.",
    "empfehlen + zu + Infinitiv.",
    "Infinitive Clauses"
  ],
  [
    "Sie scheint heute außergewöhnlich gut gelaunt zu sein.",
    "zu sein",
    "She seems to be in an extraordinarily good mood today.",
    "scheinen + zu + Infinitiv.",
    "Infinitive Clauses"
  ],
  [
    "Es lohnt sich immer, regionale Spezialitäten auf dem Wochenmarkt zu probieren.",
    "zu probieren",
    "It is always worthwhile to try regional specialties at the weekly market.",
    "sich lohnen + zu + Infinitiv.",
    "Infinitive Clauses"
  ],
  [
    "Er versprach mir, mich sofort nach seiner Landung anzurufen.",
    "anzurufen",
    "He promised me to call right after his landing.",
    "anrufen + zu → anzurufen.",
    "Infinitive Clauses"
  ],
  [
    "Wir versuchen, unseren Stromverbrauch im Haushalt spürbar zu senken.",
    "zu senken",
    "We are trying to noticeably reduce our household electricity consumption.",
    "versuchen + zu + Infinitiv.",
    "Infinitive Clauses"
  ],
  [
    "Sie entschied sich dafür, ihr eigenes kleines Atelier zu eröffnen.",
    "zu eröffnen",
    "She decided to open her own small studio.",
    "sich entscheiden + dafür + zu.",
    "Infinitive Clauses"
  ],
  [
    "Es fällt mir immer leichter, längere Artikel auf Deutsch zu verstehen.",
    "zu verstehen",
    "It is getting easier and easier for me to understand longer articles in German.",
    "leicht fallen + zu + Infinitiv.",
    "Infinitive Clauses"
  ],
  [
    "Der historische Bahnhof wird derzeit umfassend modernisiert.",
    "wird",
    "The historic train station is currently being extensively modernized.",
    "Present Vorgangspassiv: wird + Partizip II.",
    "Passive"
  ],
  [
    "In dieser Bäckerei werden alle Brote noch von Hand geformt.",
    "werden",
    "In this bakery all loaves of bread are still shaped by hand.",
    "Plural present passive: werden + geformt.",
    "Passive"
  ],
  [
    "Das neue Gesetz wurde gestern mit klarer Mehrheit verabschiedet.",
    "wurde",
    "The new law was passed yesterday with a clear majority.",
    "Präteritum passive: wurde + Partizip II.",
    "Passive"
  ],
  [
    "Die Gemälde wurden im neunzehnten Jahrhundert von einem Münchner Maler geschaffen.",
    "von einem",
    "The paintings were created in the nineteenth century by a Munich painter.",
    "Person agent uses von + dative.",
    "Passive"
  ],
  [
    "Der Verkehr wurde durch den starken Schneefall erheblich behindert.",
    "durch den",
    "Traffic was considerably hampered by the heavy snowfall.",
    "Non-human cause uses durch + accusative.",
    "Passive"
  ],
  [
    "Die Brücke ist nach drei Jahren Bauzeit endlich fertiggestellt worden.",
    "worden",
    "The bridge has finally been completed after three years of construction.",
    "Perfekt passive uses worden (no ge-!).",
    "Passive"
  ],
  [
    "Alle Gäste sind bereits schriftlich über die Änderung informiert worden.",
    "informiert worden",
    "All guests have already been informed in writing about the change.",
    "Perfekt passive: sind + Part. II + worden.",
    "Passive"
  ],
  [
    "Tut mir leid, die Küche ist um zehn Uhr leider schon geschlossen.",
    "ist",
    "I am sorry, the kitchen is unfortunately already closed at ten o’clock.",
    "Zustandspassiv (resulting state): ist geschlossen.",
    "Passive"
  ],
  [
    "Die Briefe sind bereits frankiert und liegen abholbereit auf dem Tisch.",
    "sind",
    "The letters are already stamped and lie ready for pickup on the table.",
    "Zustandspassiv: sind frankiert.",
    "Passive"
  ],
  [
    "In der Bibliothek muss bitte leise gesprochen werden.",
    "gesprochen werden",
    "In the library one must please speak quietly.",
    "Modal passive: muss + Part. II + werden.",
    "Passive"
  ],
  [
    "Dieses Formular kann auch bequem online ausgefüllt werden.",
    "ausgefüllt werden",
    "This form can also be conveniently filled out online.",
    "Modal passive: kann + Part. II + werden.",
    "Passive"
  ],
  [
    "Im Naturschutzgebiet darf kein offenes Feuer gemacht werden.",
    "darf",
    "No open fire may be made in the nature reserve.",
    "dürfen + Part. II + werden.",
    "Passive"
  ],
  [
    "Am Samstagabend wurde auf dem Dorfplatz bis spät in die Nacht getanzt.",
    "wurde",
    "On Saturday night people danced on the village square until late into the night.",
    "Impersonal passive (no subject!).",
    "Passive"
  ],
  [
    "Über diesen Vorschlag wird im Ausschuss noch heftig diskutiert.",
    "wird",
    "This proposal is still being fiercely debated in the committee.",
    "Impersonal passive with topic in Vorfeld.",
    "Passive"
  ],
  [
    "Der Patient wurde umgehend von einem erfahrenen Spezialisten untersucht.",
    "untersucht",
    "The patient was immediately examined by an experienced specialist.",
    "untersuchen (inseparable) → untersucht.",
    "Passive"
  ],
  [
    "Die Daten werden streng vertraulich behandelt und niemals weitergegeben.",
    "weitergegeben",
    "The data are treated strictly confidentially and never passed on.",
    "weitergeben → weitergegeben.",
    "Passive"
  ],
  [
    "Nächstes Jahr wird in unserem Viertel eine neue Grundschule eröffnet werden.",
    "eröffnet werden",
    "Next year a new elementary school will be opened in our neighborhood.",
    "Futur I passive: wird + Part. II + werden.",
    "Passive"
  ],
  [
    "Das alte Theater war schon vor zehn Jahren liebevoll saniert worden.",
    "saniert worden",
    "The old theater had already been lovingly renovated ten years ago.",
    "Plusquamperfekt passive: war + Part. II + worden.",
    "Passive"
  ],
  [
    "Hier wird ausschließlich mit frischen Zutaten aus der Region gekocht.",
    "gekocht",
    "Here cooking is done exclusively with fresh ingredients from the region.",
    "Impersonal passive highlights the action.",
    "Passive"
  ],
  [
    "Alle Sicherheitsvorschriften wurden lückenlos eingehalten.",
    "eingehalten",
    "All safety regulations were observed without exception.",
    "einhalten → eingehalten.",
    "Passive"
  ],
  [
    "Könnten Sie mir bitte kurz den Weg zum Kunstmuseum erklären?",
    "Könnten",
    "Could you please briefly explain the way to the art museum to me?",
    "Polite Konjunktiv II of können.",
    "Konjunktiv II"
  ],
  [
    "Dürfte ich Ihnen noch eine Tasse frischen Kaffee anbieten?",
    "Dürfte",
    "Might I offer you another cup of fresh coffee?",
    "Extra-polite Konjunktiv II of dürfen.",
    "Konjunktiv II"
  ],
  [
    "Wenn ich mehr Urlaubstage hätte, würde ich durch ganz Österreich reisen.",
    "hätte",
    "If I had more vacation days, I would travel through all of Austria.",
    "Direct Konj. II of haben: hätte.",
    "Konjunktiv II"
  ],
  [
    "Wenn das Wetter heute wärmer wäre, würden wir im See schwimmen.",
    "wäre",
    "If the weather were warmer today, we would swim in the lake.",
    "Direct Konj. II of sein: wäre.",
    "Konjunktiv II"
  ],
  [
    "An deiner Stelle würde ich das Stellenangebot ernsthaft prüfen.",
    "würde",
    "In your place I would seriously examine the job offer.",
    "Advice frame: An deiner Stelle würde ich...",
    "Konjunktiv II"
  ],
  [
    "Ich wünschte, ich könnte schon fließend Schweizerdeutsch verstehen.",
    "könnte",
    "I wish I could already understand Swiss German fluently.",
    "Ich wünschte + Konjunktiv II.",
    "Konjunktiv II"
  ],
  [
    "Es wäre wirklich wunderbar, wenn du am Samstag mitkommen könntest!",
    "wäre",
    "It would really be wonderful if you could come along on Saturday!",
    "wäre + wenn ... könntest.",
    "Konjunktiv II"
  ],
  [
    "Ohne deine Geduld wüsste ich heute noch nicht, wie man das löst.",
    "wüsste",
    "Without your patience I still wouldn’t know how to solve that today.",
    "Direct Konj. II of wissen: wüsste.",
    "Konjunktiv II"
  ],
  [
    "Wenn es hier einen direkten Zug gäbe, bräuchte ich kein Auto.",
    "gäbe",
    "If there were a direct train here, I wouldn’t need a car.",
    "Direct Konj. II of geben: gäbe.",
    "Konjunktiv II"
  ],
  [
    "Du solltest vor der langen Wanderung unbedingt genug Wasser einpacken.",
    "solltest",
    "You should definitely pack enough water before the long hike.",
    "solltest gives friendly advice.",
    "Konjunktiv II"
  ],
  [
    "Wir müssten eigentlich schon vor sieben Uhr losfahren, um pünktlich zu sein.",
    "müssten",
    "We would actually have to set off before seven to be on time.",
    "Konj. II of müssen: müssten.",
    "Konjunktiv II"
  ],
  [
    "Hättest du morgen Nachmittag vielleicht eine halbe Stunde Zeit für mich?",
    "Hättest",
    "Might you perhaps have half an hour for me tomorrow afternoon?",
    "Polite question with Hättest du...",
    "Konjunktiv II"
  ],
  [
    "Er tut immer so, als wüsste er auf jede Frage die perfekte Antwort.",
    "als wüsste",
    "He always acts as if he knew the perfect answer to every question.",
    "als + inverted Konjunktiv II.",
    "Konjunktiv II"
  ],
  [
    "Sie sah so entspannt aus, als ob sie gerade aus dem Urlaub käme.",
    "käme",
    "She looked so relaxed as if she were just coming back from vacation.",
    "als ob + verb-final Konjunktiv II.",
    "Konjunktiv II"
  ],
  [
    "Ich käme liebend gern mit, aber ich habe leider schon einen Termin.",
    "käme",
    "I would love to come along, but unfortunately I already have an appointment.",
    "Direct Konj. II of kommen: käme.",
    "Konjunktiv II"
  ],
  [
    "Wärst du so nett, das Paket für mich entgegenzunehmen?",
    "Wärst",
    "Would you be so kind as to accept the parcel for me?",
    "Polite favor request: Wärst du so nett...",
    "Konjunktiv II"
  ],
  [
    "Ohne Musik wäre das Leben für mich kaum vorstellbar.",
    "wäre",
    "Without music life would be scarcely imaginable for me.",
    "Hypothetical statement with wäre.",
    "Konjunktiv II"
  ],
  [
    "Das müsste eigentlich genau die richtige Lösung für unser Problem sein.",
    "müsste",
    "That ought to be precisely the right solution for our problem.",
    "müsste expresses cautious confidence.",
    "Konjunktiv II"
  ],
  [
    "Wenn wir näher an den Bergen wohnten, gingen wir jeden Sonntag wandern.",
    "gingen",
    "If we lived closer to the mountains, we would go hiking every Sunday.",
    "Direct Konj. II of gehen: gingen.",
    "Konjunktiv II"
  ],
  [
    "Ich hätte gern noch einen kleinen Hinweis zu dieser Grammatikaufgabe.",
    "hätte gern",
    "I would gladly have one more little hint on this grammar exercise.",
    "Polite request with hätte gern.",
    "Konjunktiv II"
  ],
  [
    "Wäre es Ihnen recht, wenn wir das Gespräch auf Donnerstag verlegen?",
    "Wäre es Ihnen recht",
    "Would it suit you if we moved the meeting to Thursday?",
    "Formal scheduling phrase.",
    "Konjunktiv II"
  ],
  [
    "Das würde mir tatsächlich eine riesige Last von den Schultern nehmen.",
    "würde",
    "That would genuinely take a huge weight off my shoulders.",
    "würde + Infinitiv.",
    "Konjunktiv II"
  ],
  [
    "Wenn man alle Kosten zusammenrechnet, bräuchte man ein höheres Budget.",
    "bräuchte",
    "If one adds up all costs, one would need a higher budget.",
    "Colloquial/standard Konj. II of brauchen: bräuchte.",
    "Konjunktiv II"
  ],
  [
    "Fast wäre ich im überfüllten Bus an meiner Haltestelle vorbeigefahren!",
    "wäre",
    "I almost rode past my stop on the crowded bus!",
    "fast + wäre/hätte = almost happened!",
    "Konjunktiv II"
  ],
  [
    "Beinahe hätte ich vergessen, die Haustür zweimal abzuschließen.",
    "hätte",
    "I nearly forgot to double-lock the front door.",
    "beinahe + hätte = nearly did!",
    "Konjunktiv II"
  ],
  [
    "Er beherrscht sowohl die theoretischen Grundlagen als auch die praktische Umsetzung.",
    "sowohl",
    "He masters both the theoretical foundations and the practical implementation.",
    "sowohl ... als auch = both ... and.",
    "Double Conjunctions"
  ],
  [
    "Auf der Hütte gab es weder Mobilfunkempfang noch fließendes warmes Wasser.",
    "weder",
    "At the mountain hut there was neither cell reception nor running hot water.",
    "weder ... noch = neither ... nor.",
    "Double Conjunctions"
  ],
  [
    "Je länger wir in dieser Stadt leben, desto mehr entdecken wir ihre stillen Ecken.",
    "Je länger",
    "The longer we live in this city, the more we discover its quiet corners.",
    "je ... desto proportional comparison.",
    "Double Conjunctions"
  ],
  [
    "Je ruhiger du bleibst, umso klarer kannst du das Problem analysieren.",
    "umso",
    "The calmer you stay, the more clearly you can analyze the problem.",
    "umso is an interchangeable twin of desto.",
    "Double Conjunctions"
  ],
  [
    "Nicht nur die Musik, sondern auch die Akustik im Saal war beeindruckend.",
    "sondern auch",
    "Not only the music, but also the acoustics in the hall were impressive.",
    "nicht nur ... sondern auch.",
    "Double Conjunctions"
  ],
  [
    "Einerseits schätze ich das Stadtleben, andererseits sehne ich mich oft nach Natur.",
    "Einerseits",
    "On the one hand I appreciate city life; on the other hand I often long for nature.",
    "einerseits ... andererseits.",
    "Double Conjunctions"
  ],
  [
    "Zwar dauerte die Zugfahrt sieben Stunden, aber sie verging erstaunlich schnell.",
    "Zwar",
    "True, the train ride lasted seven hours, but it passed astonishingly fast.",
    "zwar ... aber = admittedly ... but.",
    "Double Conjunctions"
  ],
  [
    "Wir müssen entweder das Budget erhöhen oder den Zeitplan realistisch anpassen.",
    "entweder",
    "We must either increase the budget or adjust the schedule realistically.",
    "entweder ... oder.",
    "Double Conjunctions"
  ],
  [
    "Worauf freust du dich im kommenden Sommer am meisten?",
    "Worauf",
    "What are you looking forward to most in the coming summer?",
    "sich freuen auf + thing → Worauf?",
    "Da/Wo-Compounds"
  ],
  [
    "Ich habe mich den ganzen Winter schon darauf gefreut!",
    "darauf",
    "I have already been looking forward to it all winter!",
    "da + r + auf = darauf.",
    "Da/Wo-Compounds"
  ],
  [
    "Woran erkennst du eigentlich sofort einen guten Espresso?",
    "Woran",
    "How (by what) do you actually recognize a good espresso right away?",
    "erkennen an → Woran?",
    "Da/Wo-Compounds"
  ],
  [
    "Ich denke noch oft daran, wie herzlich wir in Salzburg empfangen wurden.",
    "daran",
    "I still often think about how warmly we were welcomed in Salzburg.",
    "denken an → daran.",
    "Da/Wo-Compounds"
  ],
  [
    "Worüber habt ihr euch beim Abendessen so lebhaft unterhalten?",
    "Worüber",
    "What did you chat so livelily about at dinner?",
    "sich unterhalten über → Worüber?",
    "Da/Wo-Compounds"
  ],
  [
    "Darüber habe ich ehrlich gesagt noch gar nicht gründlich nachgedacht.",
    "Darüber",
    "To be honest, I haven’t thought thoroughly about that yet.",
    "nachdenken über → darüber.",
    "Da/Wo-Compounds"
  ],
  [
    "Womit können wir unseren Gästen aus dem Ausland eine Freude machen?",
    "Womit",
    "With what can we delight our guests from abroad?",
    "wo + mit = womit.",
    "Da/Wo-Compounds"
  ],
  [
    "Damit hätte zu Beginn des Jahres wirklich niemand gerechnet.",
    "Damit",
    "Nobody at the start of the year would really have expected that.",
    "rechnen mit → damit.",
    "Da/Wo-Compounds"
  ],
  [
    "Wofür engagierst du dich neben deiner Arbeit am liebsten?",
    "Wofür",
    "What do you most like getting involved in alongside your work?",
    "sich engagieren für → Wofür?",
    "Da/Wo-Compounds"
  ],
  [
    "Dafür brauchen wir allerdings noch die schriftliche Zustimmung des Teams.",
    "Dafür",
    "For that, however, we still need the team’s written approval.",
    "da + für = dafür.",
    "Da/Wo-Compounds"
  ],
  [
    "Wovon handelt der Roman, den du gerade liest?",
    "Wovon",
    "What is the novel you are currently reading about?",
    "handeln von → Wovon?",
    "Da/Wo-Compounds"
  ],
  [
    "Davon bin ich nach den heutigen Ergebnissen vollkommen überzeugt.",
    "Davon",
    "After today’s results I am completely convinced of that.",
    "überzeugt von → davon.",
    "Da/Wo-Compounds"
  ],
  [
    "Auf wen wartest du denn hier draußen in der Kälte?",
    "Auf wen",
    "Who are you waiting for out here in the cold?",
    "Person → Auf wen (never Worauf!).",
    "Da/Wo-Compounds"
  ],
  [
    "Mit wem fährst du am Wochenende in die Berge?",
    "Mit wem",
    "With whom are you heading to the mountains on the weekend?",
    "Person → Mit wem (dative).",
    "Da/Wo-Compounds"
  ],
  [
    "Er hat sich fest dazu entschlossen, im Herbst ein Studium zu beginnen.",
    "dazu",
    "He has firmly resolved to begin a degree in autumn.",
    "sich entschließen zu → dazu.",
    "Da/Wo-Compounds"
  ],
  [
    "Ich kümmere mich gern darum, dass alle Unterlagen rechtzeitig bereitliegen.",
    "darum",
    "I’ll gladly take care of ensuring all documents are ready on time.",
    "sich kümmern um → darum.",
    "Da/Wo-Compounds"
  ],
  [
    "Sie achtet stets darauf, ihre Quellen präzise anzugeben.",
    "darauf",
    "She always pays attention to citing her sources precisely.",
    "achten auf → darauf.",
    "Da/Wo-Compounds"
  ],
  [
    "Die Geschwindigkeitsbegrenzung auf dieser Landstraße beträgt siebzig km/h.",
    "Geschwindigkeitsbegrenzung",
    "The speed limit on this country road is seventy km/h.",
    "Compound: Geschwindigkeit + s + Begrenzung (f.).",
    "Word Formation"
  ],
  [
    "Eine zuverlässige Krankenversicherung gehört in Deutschland zu den Grundpfeilern.",
    "Krankenversicherung",
    "Reliable health insurance is one of the cornerstones in Germany.",
    "-ung makes the whole compound feminine.",
    "Word Formation"
  ],
  [
    "Ich habe mich beim Abschreiben der Adresse leider einmal verschrieben.",
    "verschrieben",
    "Unfortunately I made a slip of the pen once while copying the address.",
    "ver- prefix often marks a mistake.",
    "Word Formation"
  ],
  [
    "Bei einer Wanderung in den Alpen entdeckten wir einen verborgenen Wasserfall.",
    "entdeckten",
    "On a hike in the Alps we discovered a hidden waterfall.",
    "ent- = uncover/remove (entdecken).",
    "Word Formation"
  ],
  [
    "Nach dem hektischen Monat musste ich erst einmal richtig entspannen.",
    "entspannen",
    "After the hectic month I first had to truly relax.",
    "ent- + spannen = release tension.",
    "Word Formation"
  ],
  [
    "Die Studentin hat das Stipendium durch jahrelangen Fleiß erarbeitet.",
    "erarbeitet",
    "The student earned the scholarship through years of diligence.",
    "er- prefix marks achieving through effort.",
    "Word Formation"
  ],
  [
    "Er hat meine ausführliche Frage innerhalb einer Stunde beantwortet.",
    "beantwortet",
    "He answered my detailed question within an hour.",
    "be- makes antworten transitive.",
    "Word Formation"
  ],
  [
    "Die alte Vase fiel vom Regal und zerbrach in dutzende Scherben.",
    "zerbrach",
    "The old vase fell from the shelf and shattered into dozens of shards.",
    "zer- prefix means breaking into pieces!",
    "Word Formation"
  ],
  [
    "Die Freundlichkeit der Gastgeber hat unseren Aufenthalt unvergesslich gemacht.",
    "Freundlichkeit",
    "The friendliness of the hosts made our stay unforgettable.",
    "-keit turns adjectives into feminine nouns.",
    "Word Formation"
  ],
  [
    "Freiheit und Verantwortung gehören in einer Demokratie untrennbar zusammen.",
    "Freiheit",
    "Freedom and responsibility belong inseparably together in a democracy.",
    "-heit forms abstract feminine nouns.",
    "Word Formation"
  ],
  [
    "Das kleine Städtchen am Neckar verzaubert Besucher mit seinen Fachwerkgassen.",
    "Städtchen",
    "The little town on the Neckar enchants visitors with its half-timbered alleys.",
    "-chen adds umlaut and neuter gender.",
    "Word Formation"
  ],
  [
    "Ihre langjährige Berufserfahrung hilft dem Team in kniffligen Projekten.",
    "Berufserfahrung",
    "Her many years of professional experience help the team in tricky projects.",
    "Beruf + Erfahrung (f.).",
    "Word Formation"
  ],
  [
    "Wir suchen eine nachhaltige und zugleich bezahlbare Lösung für die Gemeinde.",
    "bezahlbare",
    "We are looking for a sustainable and at the same time affordable solution for the municipality.",
    "-bar = -able (can be paid).",
    "Word Formation"
  ],
  [
    "Seine Erklärung war so anschaulich, dass selbst Laien sie sofort verstanden.",
    "anschaulich",
    "His explanation was so vivid/clear that even laypeople understood it immediately.",
    "anschaulich = vivid/illustrative.",
    "Vocabulary"
  ],
  [
    "Meiner Meinung nach sollten Radwege in Innenstädten deutlich breiter werden.",
    "Meiner Meinung nach",
    "In my opinion bike lanes in city centers should become noticeably wider.",
    "Fixed opinion opener (Position 1).",
    "Debate"
  ],
  [
    "Ich stimme deinem Grundgedanken zu, sehe aber noch ein praktisches Hindernis.",
    "stimme",
    "I agree with your basic idea, but I still see a practical obstacle.",
    "zustimmen (+ dat.) splits: stimme ... zu.",
    "Debate"
  ],
  [
    "Aus meiner Sicht überwiegen die Vorteile dieses Modells ganz klar.",
    "überwiegen",
    "From my perspective the advantages of this model clearly outweigh the rest.",
    "überwiegen = to outweigh/predominate.",
    "Debate"
  ],
  [
    "Ein wichtiges Argument für den Ausbau der Bahn ist der Klimaschutz.",
    "Ausbau",
    "An important argument for expanding the railways is climate protection.",
    "der Ausbau = expansion/upgrade.",
    "Debate"
  ],
  [
    "Darf ich kurz nachfragen, wie Sie diesen Punkt konkret umsetzen möchten?",
    "umsetzen",
    "May I briefly follow up on how you want to implement this point concretely?",
    "umsetzen = to implement/put into practice.",
    "Work"
  ],
  [
    "Zusammenfassend lässt sich festhalten, dass wir auf dem richtigen Weg sind.",
    "Zusammenfassend",
    "In summary it can be stated that we are on the right track.",
    "Strong conclusion marker.",
    "Debate"
  ],
  [
    "Ich bin fest davon überzeugt, dass offene Kommunikation Konflikte verhindert.",
    "überzeugt",
    "I am firmly convinced that open communication prevents conflicts.",
    "überzeugt sein von.",
    "Debate"
  ],
  [
    "Dieses Thema betrifft nicht nur einzelne Städte, sondern das gesamte Land.",
    "betrifft",
    "This issue concerns not only individual cities, but the entire country.",
    "betreffen = to concern/affect.",
    "Debate"
  ],
  [
    "Im Vergleich zu früher arbeiten heute viel mehr Menschen flexibel von zu Hause.",
    "Im Vergleich zu",
    "Compared to earlier times, far more people today work flexibly from home.",
    "im Vergleich zu + dative.",
    "Debate"
  ],
  [
    "Ich bezweifle allerdings, ob diese Maßnahme allein ausreichen wird.",
    "bezweifle",
    "I doubt, however, whether this measure alone will suffice.",
    "bezweifeln = to doubt.",
    "Debate"
  ],
  [
    "Lassen Sie uns zunächst die Fakten sammeln, bevor wir vorschnell urteilen.",
    "urteilen",
    "Let us first gather the facts before we judge prematurely.",
    "urteilen = to judge.",
    "Debate"
  ],
  [
    "Der Umweltschutz verlangt sowohl politische Rahmenbedingungen als auch persönliches Engagement.",
    "Engagement",
    "Environmental protection requires both political frameworks and personal commitment.",
    "das Engagement (French loanword).",
    "Society"
  ],
  [
    "In vielen deutschen Städten wird das Ehrenamt von Millionen Menschen getragen.",
    "Ehrenamt",
    "In many German cities volunteering is carried by millions of people.",
    "das Ehrenamt = honorary/volunteer post.",
    "Society"
  ],
  [
    "Die Digitalisierung verändert unsere Arbeitswelt in rasantem Tempo.",
    "rasantem",
    "Digitalization is transforming our working world at a rapid pace.",
    "rasant = rapid/fast-paced.",
    "Work"
  ],
  [
    "Eine ausgewogene Ernährung und ausreichend Schlaf stärken das Immunsystem.",
    "ausgewogene",
    "A balanced diet and sufficient sleep strengthen the immune system.",
    "ausgewogen = well-balanced.",
    "Health"
  ],
  [
    "Wir müssen lernen, mit digitalen Medien bewusster und kritischer umzugehen.",
    "umzugehen",
    "We must learn to deal with digital media more consciously and critically.",
    "umgehen mit = to deal with/handle.",
    "Media"
  ],
  [
    "Viele junge Familien ziehen wegen der hohen Mieten ins ruhigere Umland.",
    "Umland",
    "Many young families move to the quieter surrounding region because of high rents.",
    "das Umland = surrounding area/suburbs.",
    "Society"
  ],
  [
    "Die kulturelle Vielfalt einer Großstadt bereichert Musik, Küche und Theater.",
    "bereichert",
    "The cultural diversity of a metropolis enriches music, cuisine, and theater.",
    "bereichern = to enrich.",
    "Culture"
  ],
  [
    "Trotz großer Unterschiede fanden beide Seiten rasch eine gemeinsame Basis.",
    "Basis",
    "Despite big differences both sides quickly found common ground.",
    "die Basis = foundation/basis.",
    "Society"
  ],
  [
    "Wer eine Fremdsprache lernt, trainiert gleichzeitig sein Gedächtnis und seine Empathie.",
    "Gedächtnis",
    "Whoever learns a foreign language trains their memory and empathy at the same time.",
    "das Gedächtnis = memory.",
    "Education"
  ],
  [
    "Der direkte Austausch zwischen Generationen baut Vorurteile wirksam ab.",
    "Vorurteile",
    "Direct exchange between generations effectively breaks down prejudices.",
    "das Vorurteil = prejudice (abbauen = dismantle).",
    "Society"
  ],
  [
    "Nach dem Studium absolvierte sie ein sechsmonatiges Praktikum in Zürich.",
    "Praktikum",
    "After university she completed a six-month internship in Zurich.",
    "das Praktikum = internship.",
    "Work"
  ],
  [
    "Bei der Wohnungsbesichtigung achteten wir besonders auf Licht und Schallschutz.",
    "Schallschutz",
    "At the apartment viewing we paid special attention to light and soundproofing.",
    "der Schallschutz = sound insulation.",
    "Home"
  ],
  [
    "Die Kaution beträgt in Deutschland gesetzlich höchstens drei Kaltmieten.",
    "Kaution",
    "The security deposit in Germany is legally at most three months’ base rent.",
    "Kaltmiete = rent excluding utilities.",
    "Home"
  ],
  [
    "Vor dem Umzug meldeten wir Strom, Gas und Internet rechtzeitig um.",
    "um",
    "Before the move we transferred electricity, gas, and internet in time.",
    "ummelden = to re-register/transfer address.",
    "Home"
  ],
  [
    "Das Konzert unter freiem Himmel war trotz eines kurzen Schauers magisch.",
    "Schauers",
    "The open-air concert was magical despite a brief shower.",
    "der Schauer = brief rain shower.",
    "Culture"
  ],
  [
    "Die Ausstellung widmet sich dem Leben und Werk berühmter Bauhaus-Künstler.",
    "widmet sich",
    "The exhibition is dedicated to the life and work of famous Bauhaus artists.",
    "sich widmen (+ dat.) = dedicate oneself to.",
    "Culture"
  ],
  [
    "Auf dem Rückweg hielten wir an einem kleinen Weingut an der Mosel an.",
    "Weingut",
    "On the way back we stopped at a small winery on the Moselle.",
    "das Weingut = winery/vineyard estate.",
    "Travel"
  ],
  [
    "Der Wanderführer erklärte uns, wie man Spuren von Hirschen im Schnee erkennt.",
    "Spuren",
    "The hiking guide explained to us how to recognize deer tracks in the snow.",
    "die Spur = track/trace.",
    "Nature"
  ],
  [
    "Auf dem Gipfel trugen wir unsere Namen stolz ins Gipfelbuch ein.",
    "Gipfelbuch",
    "At the summit we proudly entered our names into the summit register.",
    "Alpine summit logbook tradition!",
    "Nature"
  ],
  [
    "Die steilen Weinberge am Rhein werden teilweise noch mühsam per Hand gelesen.",
    "gelesen",
    "The steep vineyards on the Rhine are still partly harvested laboriously by hand.",
    "Trauben lesen = to harvest grapes!",
    "Culture"
  ],
  [
    "Bei starkem Föhnwind erscheinen die Alpen von München aus zum Greifen nah.",
    "Föhnwind",
    "In a strong Foehn wind the Alps appear close enough to touch from Munich.",
    "Warm Alpine downslope wind.",
    "Weather"
  ],
  [
    "Ich schätze an meinen Freunden besonders ihre Ehrlichkeit und Verlässlichkeit.",
    "Verlässlichkeit",
    "What I especially value in my friends is their honesty and reliability.",
    "die Verlässlichkeit = reliability.",
    "People"
  ],
  [
    "Ein gutes Gespräch bei einer Tasse Tee hilft oft mehr als lange Ratschläge.",
    "Ratschläge",
    "A good conversation over a cup of tea often helps more than long advice.",
    "der Ratschlag → die Ratschläge.",
    "People"
  ],
  [
    "Manchmal braucht man einfach ein bisschen Abstand, um klarer zu sehen.",
    "Abstand",
    "Sometimes one simply needs a bit of distance in order to see more clearly.",
    "der Abstand = distance/perspective.",
    "Everyday"
  ],
  [
    "Wir haben vereinbart, das Projekt in drei überschaubare Phasen zu gliedern.",
    "gliedern",
    "We agreed to structure the project into three manageable phases.",
    "gliedern in = to structure/divide into.",
    "Work"
  ],
  [
    "Die Rückmeldungen unserer Kundinnen fließen direkt in das nächste Update ein.",
    "fließen",
    "Feedback from our customers flows directly into the next update.",
    "einfließen = to feed/flow into.",
    "Work"
  ],
  [
    "Dank einer klaren Aufgabenverteilung gab es keinerlei Missverständnisse.",
    "Aufgabenverteilung",
    "Thanks to a clear distribution of tasks there were no misunderstandings whatsoever.",
    "keinerlei = none whatsoever.",
    "Work"
  ],
  [
    "Könnten Sie mir die Unterlagen bitte bis Freitagmittag zukommen lassen?",
    "zukommen lassen",
    "Could you please send the documents over to me by Friday noon?",
    "Polite business idiom for \"send\".",
    "Work"
  ],
  [
    "Ich melde mich Anfang nächster Woche mit einem konkreten Terminvorschlag.",
    "Terminvorschlag",
    "I will get back to you early next week with a concrete date proposal.",
    "sich melden = to get in touch.",
    "Work"
  ],
  [
    "Die Zusammenarbeit über verschiedene Zeitzonen hinweg verlangt gute Planung.",
    "Zeitzonen",
    "Collaborating across different time zones requires good planning.",
    "über ... hinweg = across.",
    "Work"
  ],
  [
    "Nach der intensiven Prüfungsvorbereitung fiel mir ein Stein vom Herzen.",
    "Stein vom Herzen",
    "After the intensive exam prep, a huge weight lifted off my mind.",
    "Idiom: mir fällt ein Stein vom Herzen.",
    "Idioms"
  ],
  [
    "Es ist erstaunlich, wie schnell man sich in einer neuen Umgebung heimisch fühlt.",
    "heimisch",
    "It is astonishing how quickly one feels at home in new surroundings.",
    "sich heimisch fühlen = feel at home.",
    "Everyday"
  ],
  [
    "Ich nehme mir fest vor, jede Woche mindestens ein Kapitel auf Deutsch zu lesen.",
    "nehme mir",
    "I firmly resolve to read at least one chapter in German every week.",
    "sich etwas vornehmen = resolve to do.",
    "Education"
  ],
  [
    "Schritt für Schritt verwandelt sich fremdes Vokabular in vertraute Sprache.",
    "Schritt für Schritt",
    "Step by step unfamiliar vocabulary transforms into familiar language.",
    "Schritt für Schritt = step by step.",
    "Education"
  ],
  [
    "Wer neugierig bleibt, entdeckt selbst im Vertrauten immer wieder Neues.",
    "neugierig",
    "Whoever stays curious keeps discovering new things even in the familiar.",
    "neugierig = curious.",
    "Everyday"
  ],
  [
    "Ich habe mich sofort für den Fortgeschrittenenkurs an der Volkshochschule angemeldet.",
    "Volkshochschule",
    "I immediately signed up for the advanced course at the adult education center.",
    "die Volkshochschule (VHS) = community college.",
    "Education"
  ],
  [
    "Während der Zugfahrt unterhielt ich mich angeregt mit einer Botanikerin aus Bern.",
    "angeregt",
    "During the train ride I chatted animatedly with a botanist from Bern.",
    "angeregt = animatedly/lively.",
    "Travel"
  ],
  [
    "Die neue Straßenbahnlinie verbindet den Hauptbahnhof direkt mit dem Universitätsklinikum.",
    "Universitätsklinikum",
    "The new tram line connects the main station directly with the university hospital.",
    "das Klinikum = medical center.",
    "Transit"
  ],
  [
    "Er musste seinen Vortrag wegen einer plötzlichen Heiserkeit auf nächste Woche verlegen.",
    "Heiserkeit",
    "He had to postpone his talk to next week due to sudden hoarseness.",
    "heiser → die Heiserkeit.",
    "Health"
  ],
  [
    "Im Sommer genießen wir die langen Abende auf der Dachterrasse mit Blick auf die Türme.",
    "Dachterrasse",
    "In summer we enjoy the long evenings on the rooftop terrace overlooking the towers.",
    "die Dachterrasse = rooftop terrace.",
    "Home"
  ],
  [
    "Die Bäckerei nebenan backt jeden Freitag ein herzhaftes Walnussbrot mit Sauerteig.",
    "Sauerteig",
    "The bakery next door bakes a hearty walnut sourdough loaf every Friday.",
    "der Sauerteig = sourdough.",
    "Food"
  ],
  [
    "Wir haben uns darauf geeinigt, die Kosten fair durch alle vier Personen zu teilen.",
    "geeinigt",
    "We agreed to split the costs fairly among all four people.",
    "sich einigen auf = agree upon.",
    "Everyday"
  ],
  [
    "Trotz des dichten Gedränges auf dem Weihnachtsmarkt blieben alle ausgesprochen freundlich.",
    "Gedränges",
    "Despite the dense crowd at the Christmas market everyone remained remarkably friendly.",
    "das Gedränge = jostling crowd.",
    "Culture"
  ],
  [
    "Sie fotografierte die Spiegelung der Fachwerkhäuser im ruhigen Wasser des Kanals.",
    "Spiegelung",
    "She photographed the reflection of the half-timbered houses in the calm canal water.",
    "die Spiegelung = reflection.",
    "Culture"
  ],
  [
    "Wer regelmäßig früh schlafen geht, startet am nächsten Morgen deutlich wacher in den Tag.",
    "wacher",
    "Whoever goes to sleep early regularly starts the next morning noticeably more alert.",
    "wach → wacher.",
    "Health"
  ],
  [
    "Der Musiker stimmte sorgfältig sein Cello, bevor das Streichquartett begann.",
    "stimmte",
    "The musician carefully tuned his cello before the string quartet began.",
    "stimmen = to tune (an instrument).",
    "Culture"
  ],
  [
    "Nach dem heftigen Regenguss spannte sich ein leuchtender Regenbogen über das Tal.",
    "Regenbogen",
    "After the heavy downpour a glowing rainbow stretched across the valley.",
    "der Regenbogen = rainbow.",
    "Weather"
  ],
  [
    "Ich schätze es sehr, wenn Kollegen Fehler offen ansprechen, statt sie zu verschweigen.",
    "verschweigen",
    "I really appreciate it when colleagues address mistakes openly instead of concealing them.",
    "verschweigen = keep silent about.",
    "Work"
  ],
  [
    "Der historische Leuchtturm an der Nordseeküste dient heute als kleines Heimatmuseum.",
    "Leuchtturm",
    "The historic lighthouse on the North Sea coast serves today as a small local museum.",
    "der Leuchtturm = lighthouse.",
    "Travel"
  ],
  [
    "Wir sollten frühzeitig klären, wer für die Technik während der Präsentation zuständig ist.",
    "zuständig",
    "We should clarify early who is responsible for the tech during the presentation.",
    "zuständig für = in charge of.",
    "Work"
  ],
  [
    "Auf dem Rückweg vom Markt überraschte uns ein kurzer, aber kräftiger Hagelschauer.",
    "Hagelschauer",
    "On the way back from the market a brief yet strong hail shower surprised us.",
    "der Hagel = hail.",
    "Weather"
  ],
  [
    "Die Stadtbibliothek bietet neben Büchern auch ruhige Arbeitsplätze und schnelles Internet.",
    "Stadtbibliothek",
    "Besides books, the city library also offers quiet workspaces and fast internet.",
    "die Bibliothek = library.",
    "City"
  ],
  [
    "Er hat seine alte Kamera reparieren lassen, statt sofort ein neues Modell zu kaufen.",
    "reparieren lassen",
    "He had his old camera repaired instead of immediately buying a new model.",
    "lassen + infinitive = have done.",
    "Everyday"
  ],
  [
    "Am frühen Morgen lag eine feine Schicht Tau auf allen Wiesen rund um den Hof.",
    "Tau",
    "In the early morning a fine layer of dew lay on all the meadows around the farm.",
    "der Tau = dew.",
    "Nature"
  ],
  [
    "Mit einer klaren Struktur fällt das Schreiben längerer Aufsätze sofort viel leichter.",
    "Aufsätze",
    "With a clear structure writing longer essays immediately becomes much easier.",
    "der Aufsatz → die Aufsätze.",
    "Education"
  ]
];

export const germanB1ExtraDeck: DeckCard[] = ROWS.map(([sentence, clozeTarget, translation, literalNote, grammarTag], i) => ({
  id: 'de-b1-' + (i + 1),
  level: 'B1',
  freqBand: 'top-3000',
  sentence,
  clozeTarget,
  translation,
  literalNote,
  grammarTag
}));

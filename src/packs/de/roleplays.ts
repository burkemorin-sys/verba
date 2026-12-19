import { RoleplayScenario, ShadowingItem } from '../../types';

export const germanShadowing: ShadowingItem[] = [
  { id: 'de-sh-1', level: 'A1', text: 'Guten Morgen, ich hätte gern einen Kaffee mit Milch, bitte.', english: 'Good morning, I would like a coffee with milk, please.', focus: 'Umlaut ä & polite cadence' },
  { id: 'de-sh-2', level: 'A1', text: 'Entschuldigung, wie komme ich zum Hauptbahnhof?', english: 'Excuse me, how do I get to the main train station?', focus: 'Soft ch (ich) & compound noun stress' },
  { id: 'de-sh-3', level: 'A1', text: 'Ich wohne in Utah und lerne jeden Tag ein bisschen Deutsch.', english: 'I live in Utah and learn a little German every day.', focus: 'V2 flow & crisp consonants' },
  { id: 'de-sh-4', level: 'A1', text: 'Können Sie das bitte noch einmal langsamer sagen?', english: 'Could you please say that one more time more slowly?', focus: 'Ö sound (können) & polite Sie' },
  { id: 'de-sh-5', level: 'A2', text: 'Gestern sind wir mit dem Zug nach Salzburg gefahren und haben viel gesehen.', english: 'Yesterday we took the train to Salzburg and saw a lot.', focus: 'Perfekt sein vs. haben rhythm' },
  { id: 'de-sh-6', level: 'A2', text: 'Ich freue mich schon auf das Wochenende, weil meine Freunde zu Besuch kommen.', english: 'I am already looking forward to the weekend because my friends are visiting.', focus: 'Subordinate verb-final intonation' },
  { id: 'de-sh-7', level: 'A2', text: 'Stell bitte die Blumen auf den Tisch neben dem Fenster.', english: 'Please put the flowers on the table next to the window.', focus: 'Accusative vs. dative Wechselpräpositionen' },
  { id: 'de-sh-8', level: 'A2', text: 'Leider habe ich meinen Schirm im Café vergessen, aber die Kellnerin hat ihn gefunden.', english: 'Unfortunately I forgot my umbrella in the café, but the waitress found it.', focus: 'Initial adverb V2 inversion' },
  { id: 'de-sh-9', level: 'B1', text: 'Obwohl der Flug Verspätung hatte, haben wir den Anschlusszug noch rechtzeitig erreicht.', english: 'Although the flight was delayed, we still caught the connecting train in time.', focus: 'Verb-comma-verb clause bridge' },
  { id: 'de-sh-10', level: 'B1', text: 'Könnten Sie mir vielleicht empfehlen, welches Museum sich bei Regen besonders lohnt?', english: 'Could you perhaps recommend which museum is especially worthwhile when it rains?', focus: 'Polite Konjunktiv II & indirect question' },
  { id: 'de-sh-11', level: 'B1', text: 'Nachdem wir den Mietvertrag unterschrieben hatten, feierten wir in einer kleinen Kneipe.', english: 'After we had signed the lease, we celebrated in a small pub.', focus: 'Plusquamperfekt + Präteritum contrast' },
  { id: 'de-sh-12', level: 'B1', text: 'Trotz des starken Windes machten wir einen langen Spaziergang entlang der Elbe.', english: 'Despite the strong wind, we took a long walk along the Elbe.', focus: 'Genitive cadence & crisp st/sp clusters' },
  { id: 'de-sh-13', level: 'B2', text: 'Wenn ich das früher gewusst hätte, wäre ich natürlich direkt mitgekommen.', english: 'If I had known that earlier, I would of course have come along right away.', focus: 'Past Konjunktiv II counterfactual flow' },
  { id: 'de-sh-14', level: 'B2', text: 'Das lässt sich eigentlich recht unkompliziert lösen, wenn wir alle an einem Strang ziehen.', english: 'That can actually be solved quite easily if we all pull together.', focus: 'Passive alternative (sich lassen) & idiom' },
  { id: 'de-sh-15', level: 'B2', text: 'Schau doch mal eben nach, ob die Unterlagen schon vollständig vorliegen.', english: 'Just take a quick look to see whether the documents are already complete.', focus: 'Clustered modal particles (doch mal eben)' },
  { id: 'de-sh-16', level: 'B2', text: 'Je intensiver man sich mit einer Sprache beschäftigt, desto feiner werden die Zwischentöne.', english: 'The more intensively one engages with a language, the finer the nuances become.', focus: 'Je... desto parallel prosody' },
  { id: 'de-sh-17', level: 'C1', text: 'Die Sprecherin erklärte, das neue Klimapaket werde bereits im Herbst verabschiedet.', english: 'The spokesperson stated that the new climate package would be passed as early as autumn.', focus: 'Journalistic Konjunktiv I delivery' },
  { id: 'de-sh-18', level: 'C1', text: 'Angesichts der stark gestiegenen Energiepreise müssen wir unsere Strategie neu ausrichten.', english: 'In view of the sharply risen energy prices, we must realign our strategy.', focus: 'Extended participial attribute breath control' },
  { id: 'de-sh-19', level: 'C1', text: 'In Wien sagt man Jänner statt Januar und bestellt im Kaffeehaus eine Melange.', english: 'In Vienna people say Jänner instead of Januar and order a Melange in the coffeehouse.', focus: 'Austrian Standard German lexical fluency' },
  { id: 'de-sh-20', level: 'C1', text: 'Wir sollten diese Möglichkeit keineswegs vorschnell ausschließen, sondern sorgfältig prüfen.', english: 'We should by no means rule out this possibility prematurely, but rather examine it carefully.', focus: 'Balanced academic antithesis' },
  { id: 'de-sh-21', level: 'C2', text: 'Ungeachtet berechtigter Einwände hält der Vorstand an der langfristigen Investition fest.', english: 'Notwithstanding justified objections, the board is sticking to the long-term investment.', focus: 'Elevated executive & legal register' },
  { id: 'de-sh-22', level: 'C2', text: 'Die von mehreren unabhängigen Gutachtern bestätigte Studie stellt bisherige Annahmen in Frage.', english: 'The study confirmed by several independent reviewers calls previous assumptions into question.', focus: 'Long participial phrase & Funktionsverbgefüge' },
  { id: 'de-sh-23', level: 'C2', text: 'Zwischen den Zeilen ließ sich unschwer erkennen, dass ein grundlegender Kurswechsel bevorstand.', english: 'Between the lines it was easy to discern that a fundamental change of course was imminent.', focus: 'Literary understatement & rhythmic poise' },
  { id: 'de-sh-24', level: 'C2', text: 'Wer die Feinheiten einer Sprache durchdringt, gewinnt nicht nur Wörter, sondern eine neue Perspektive.', english: 'Whoever penetrates the subtleties of a language gains not only words, but a new perspective.', focus: 'Essayistic rhetoric & balanced cadence' }
];

export const germanRoleplays: RoleplayScenario[] = [
  {
    id: 'de-rp-1',
    level: 'A1',
    title: 'In der Bäckerei',
    setting: 'A neighborhood bakery in Munich on a crisp morning.',
    partnerRole: 'Bäcker',
    turns: [
      {
        id: 't1',
        partnerLine: 'Guten Morgen! Was darf es heute sein?',
        partnerEnglish: 'Good morning! What can I get for you today?',
        userPrompt: 'Ask for two bread rolls and a coffee with milk.',
        hints: ['Ich hätte gern...', 'zwei Brötchen und einen Kaffee mit Milch.'],
        quickReplies: ['Guten Morgen! Ich hätte gern zwei Brötchen und einen Kaffee mit Milch, bitte.'],
        modelAnswer: 'Guten Morgen! Ich hätte gern zwei frische Brötchen und einen Kaffee mit Milch, bitte.',
        modelEnglish: 'Good morning! I would like two fresh rolls and a coffee with milk, please.'
      },
      {
        id: 't2',
        partnerLine: 'Sehr gern! Zum Hieressen oder zum Mitnehmen?',
        partnerEnglish: 'Gladly! For here or to go?',
        userPrompt: 'Say to go, and ask how much it costs.',
        hints: ['Zum Mitnehmen, bitte.', 'Was macht das?'],
        quickReplies: ['Zum Mitnehmen, bitte. Was macht das zusammen?'],
        modelAnswer: 'Zum Mitnehmen, bitte. Was macht das zusammen?',
        modelEnglish: 'To go, please. How much is that altogether?'
      }
    ]
  },
  {
    id: 'de-rp-2',
    level: 'A2',
    title: 'Am Hauptbahnhof: Zugverspätung',
    setting: 'At the Deutsche Bahn service counter in Frankfurt after your ICE train is delayed.',
    partnerRole: 'DB-Mitarbeiterin',
    turns: [
      {
        id: 't1',
        partnerLine: 'Guten Tag! Wie kann ich Ihnen weiterhelfen?',
        partnerEnglish: 'Good afternoon! How can I help you?',
        userPrompt: 'Explain that your train to Berlin has 40 minutes of delay and you will miss your connection.',
        hints: ['Mein Zug nach Berlin hat...', 'Ich verpasse meinen Anschluss.'],
        quickReplies: ['Guten Tag, mein Zug nach Berlin hat vierzig Minuten Verspätung, und ich verpasse meinen Anschluss.'],
        modelAnswer: 'Guten Tag, mein ICE nach Berlin hat leider vierzig Minuten Verspätung, sodass ich meinen Anschlusszug verpasse.',
        modelEnglish: 'Good afternoon, my ICE to Berlin is unfortunately forty minutes late, so I will miss my connecting train.'
      },
      {
        id: 't2',
        partnerLine: 'Kein Problem, ich hebe die Zugbindung für Sie auf. Möchten Sie den nächsten ICE um 15:12 Uhr nehmen?',
        partnerEnglish: 'No problem, I will lift the train restriction for you. Would you like to take the next ICE at 15:12?',
        userPrompt: 'Accept gratefully and ask which platform it departs from.',
        hints: ['Ja, sehr gern.', 'Von welchem Gleis fährt er ab?'],
        quickReplies: ['Ja, sehr gern! Von welchem Gleis fährt der Zug ab?'],
        modelAnswer: 'Ja, das wäre wunderbar, vielen Dank! Wissen Sie schon, von welchem Gleis er abfährt?',
        modelEnglish: 'Yes, that would be wonderful, thank you very much! Do you already know which platform it departs from?'
      },
      {
        id: 't3',
        partnerLine: 'Er fährt von Gleis 9 ab. Ich drucke Ihnen noch die Bestätigung aus.',
        partnerEnglish: 'It departs from platform 9. I will print the confirmation for you as well.',
        userPrompt: 'Thank her warmly and wish her a nice day.',
        hints: ['Vielen Dank für Ihre Hilfe.', 'Schönen Tag noch!'],
        quickReplies: ['Vielen Dank für Ihre schnelle Hilfe! Ich wünsche Ihnen noch einen schönen Tag.'],
        modelAnswer: 'Herzlichen Dank für Ihre Hilfe! Ich wünsche Ihnen noch einen angenehmen Tag.',
        modelEnglish: 'Thank you very much for your help! I wish you a pleasant rest of the day.'
      }
    ]
  },
  {
    id: 'de-rp-3',
    level: 'A2',
    title: 'In der Arztpraxis in Wien',
    setting: 'Visiting a neighborhood clinic in Vienna with a stubborn cold.',
    partnerRole: 'Ärztin',
    turns: [
      {
        id: 't1',
        partnerLine: 'Grüß Gott! Was führt Sie heute zu mir?',
        partnerEnglish: 'Hello! What brings you to see me today?',
        userPrompt: 'Say you have had a sore throat and mild fever since Tuesday.',
        hints: ['Seit Dienstag habe ich...', 'Halsschmerzen und leichtes Fieber.'],
        quickReplies: ['Grüß Gott! Seit Dienstag habe ich starke Halsschmerzen und leichtes Fieber.'],
        modelAnswer: 'Grüß Gott, Frau Doktor! Seit Dienstag habe ich Halsschmerzen, Husten und leichtes Fieber.',
        modelEnglish: 'Hello, Doctor! Since Tuesday I have had a sore throat, a cough, and a mild fever.'
      },
      {
        id: 't2',
        partnerLine: 'Das klingt nach einem viralen Infekt. Brauchen Sie eine Krankmeldung für die Arbeit?',
        partnerEnglish: 'That sounds like a viral infection. Do you need a sick note for work?',
        userPrompt: 'Say yes for three days, and ask whether you should take anything from the pharmacy.',
        hints: ['Ja, bitte für drei Tage.', 'Soll ich etwas aus der Apotheke holen?'],
        quickReplies: ['Ja, bitte für drei Tage. Soll ich ein Medikament aus der Apotheke holen?'],
        modelAnswer: 'Ja, das wäre sehr hilfreich, bitte für drei Tage. Empfehlen Sie mir ein bestimmtes Mittel aus der Apotheke?',
        modelEnglish: 'Yes, that would be very helpful, for three days please. Do you recommend a specific remedy from the pharmacy?'
      }
    ]
  },
  {
    id: 'de-rp-4',
    level: 'B1',
    title: 'Wohnungsbesichtigung in Berlin',
    setting: 'Touring a bright two-room Altbau apartment in Prenzlauer Berg.',
    partnerRole: 'Vermieter',
    turns: [
      {
        id: 't1',
        partnerLine: 'Willkommen! Schauen Sie sich gern in Ruhe um. Wie gefällt Ihnen das Wohnzimmer?',
        partnerEnglish: 'Welcome! Feel free to look around at your leisure. How do you like the living room?',
        userPrompt: 'Praise the high ceilings and sunlight, and ask how high the monthly utilities (Nebenkosten) are.',
        hints: ['Die hohen Decken gefallen mir sehr.', 'Wie hoch sind die Nebenkosten?'],
        quickReplies: ['Die hohen Decken und das Licht gefallen mir sehr gut. Wie hoch sind die monatlichen Nebenkosten?'],
        modelAnswer: 'Die hohen Altbaudecken und das viele Tageslicht gefallen mir ausgezeichnet. Dürfte ich fragen, wie hoch die monatlichen Nebenkosten sind?',
        modelEnglish: 'I really love the high historic ceilings and all the daylight. Might I ask how much the monthly utilities are?'
      },
      {
        id: 't2',
        partnerLine: 'Die Nebenkosten liegen bei 220 Euro inklusive Heizung. Wann könnten Sie frühestens einziehen?',
        partnerEnglish: 'Utilities are 220 euros including heating. What is the earliest you could move in?',
        userPrompt: 'Say you are flexible and could move in on the first of next month, and mention you brought all your documents.',
        hints: ['Ich bin flexibel und könnte am Ersten einziehen.', 'Ich habe alle Unterlagen dabei.'],
        quickReplies: ['Ich bin zeitlich flexibel und könnte schon am Ersten des nächsten Monats einziehen. Meine Unterlagen habe ich alle dabei.'],
        modelAnswer: 'Da ich flexibel bin, könnte ich bereits zum Ersten des nächsten Monats einziehen. Ich habe alle erforderlichen Unterlagen direkt mitgebracht.',
        modelEnglish: 'Since I am flexible, I could already move in on the first of next month. I brought all the required documents right with me.'
      }
    ]
  },
  {
    id: 'de-rp-5',
    level: 'B2',
    title: 'Vorstellungsgespräch in München',
    setting: 'A second-round interview for a product lead role at a Munich software company.',
    partnerRole: 'Abteilungsleiterin',
    turns: [
      {
        id: 't1',
        partnerLine: 'Schön, dass Sie heute da sind. Was hat Sie besonders an unserer Stellenausschreibung gereizt?',
        partnerEnglish: 'Nice to have you here today. What especially appealed to you about our job posting?',
        userPrompt: 'Mention the blend of engineering rigor and user-centered design, and your experience leading cross-functional teams.',
        hints: ['Besonders gereizt hat mich...', 'Ich habe Erfahrung in der Leitung interdisziplinärer Teams.'],
        quickReplies: ['Besonders gereizt hat mich die Verbindung aus technischer Präzision und Nutzerorientierung. Zudem leite ich seit vier Jahren interdisziplinäre Teams.'],
        modelAnswer: 'Mich hat vor allem gereizt, dass Sie technische Qualität konsequent mit Nutzerfreundlichkeit verbinden. In meiner bisherigen Rolle habe ich genau solche bereichsübergreifenden Projekte verantwortet.',
        modelEnglish: 'What appealed to me most is that you consistently combine technical quality with usability. In my previous role I was responsible for exactly those kinds of cross-functional projects.'
      },
      {
        id: 't2',
        partnerLine: 'Wie gehen Sie vor, wenn ein Projekt unerwartet in Verzug gerät?',
        partnerEnglish: 'How do you proceed when a project unexpectedly falls behind schedule?',
        userPrompt: 'Explain that you first identify bottlenecks transparently, reprioritize scope with stakeholders, and protect quality.',
        hints: ['Zunächst analysiere ich die Engpässe...', 'Transparenz gegenüber den Stakeholdern ist entscheidend.'],
        quickReplies: ['Zunächst analysiere ich mit dem Team die Engpässe, kommuniziere transparent mit allen Beteiligten und priorisiere den Umfang neu, ohne die Qualität zu gefährden.'],
        modelAnswer: 'Zuerst kläre ich gemeinsam mit dem Team die Ursachen des Engpasses, bevor ich frühzeitig und transparent mit allen Beteiligten über realistische Prioritäten spreche.',
        modelEnglish: 'First I clarify the causes of the bottleneck together with the team, before speaking early and transparently with everyone involved about realistic priorities.'
      }
    ]
  },
  {
    id: 'de-rp-6',
    level: 'C1',
    title: 'Podiumsdiskussion: Mobilität in Zürich',
    setting: 'A civic forum in Zurich debating car-free city centers and public transit investment.',
    partnerRole: 'Moderator',
    turns: [
      {
        id: 't1',
        partnerLine: 'Kritiker behaupten, eine autofreie Innenstadt schade dem lokalen Gewerbe. Wie entgegnen Sie diesem Einwand?',
        partnerEnglish: 'Critics claim a car-free city center harms local businesses. How do you counter this objection?',
        userPrompt: 'Acknowledge the concern, then cite European cities where pedestrian zones boosted foot traffic and retail revenue.',
        hints: ['Diesen Einwand nehme ich ernst, allerdings...', 'Erfahrungen anderer Städte zeigen...'],
        quickReplies: ['Diesen Einwand sollte man ernst nehmen, allerdings zeigen Studien aus mehreren europäischen Städten, dass verkehrsberuhigte Zonen die Laufkundschaft und die Umsätze langfristig steigern.'],
        modelAnswer: 'Ich halte es für wichtig, diese Sorge ernst zu nehmen; dennoch belegen zahlreiche Fallstudien, dass eine höhere Aufenthaltsqualität den lokalen Einzelhandel langfristig stärkt, sofern die Anlieferung klug geregelt wird.',
        modelEnglish: 'I think it is important to take this concern seriously; nevertheless, numerous case studies show that higher quality of public space strengthens local retail in the long run, provided deliveries are smartly organized.'
      },
      {
        id: 't2',
        partnerLine: 'Und wie stellen Sie sicher, dass Pendler aus dem Umland nicht abgehängt werden?',
        partnerEnglish: 'And how do you ensure that commuters from the surrounding region are not left behind?',
        userPrompt: 'Propose expanding S-Bahn frequency and Park-and-Ride hubs before tightening inner-city restrictions.',
        hints: ['Entscheidend ist der vorherige Ausbau...', 'Taktverdichtung und Park-and-Ride-Knotenpunkte.'],
        quickReplies: ['Entscheidend ist die Reihenfolge: Zuerst müssen wir die S-Bahn-Takte verdichten und attraktive Park-and-Ride-Knotenpunkte schaffen, bevor wir Zufahrten einschränken.'],
        modelAnswer: 'Ohne echte Alternativen entsteht zu Recht Frustration; deshalb plädiere ich dafür, erst den Takt der S-Bahnen zu verdichten und Umsteigeknoten auszubauen, ehe neue Einschränkungen in Kraft treten.',
        modelEnglish: 'Without genuine alternatives, frustration rightly arises; therefore I advocate first increasing S-Bahn frequency and expanding transfer hubs before new restrictions enter into force.'
      }
    ]
  },
  {
    id: 'de-rp-7',
    level: 'C2',
    title: 'Fachgespräch: Ethik der Künstlichen Intelligenz',
    setting: 'A keynote Q&A at a German-Swiss medical ethics symposium in Basel.',
    partnerRole: 'Tagungsleiterin',
    turns: [
      {
        id: 't1',
        partnerLine: 'In Ihrem Vortrag haben Sie betont, algorithmische Diagnostik dürfe ärztliche Urteilskraft nicht ersetzen. Wo genau ziehen Sie die Grenze?',
        partnerEnglish: 'In your talk you emphasized that algorithmic diagnostics must not replace clinical judgment. Where exactly do you draw the line?',
        userPrompt: 'Distinguish pattern recognition from normative responsibility, arguing that accountability must remain with the clinician.',
        hints: ['Man muss scharf zwischen Mustererkennung und Verantwortung trennen...', 'Letztverantwortung verbleibt beim Menschen.'],
        quickReplies: ['Die Grenze verläuft zwischen statistischer Mustererkennung und normativer Verantwortung: Ein Modell kann Hinweise verdichten, doch die diagnostische Letztverantwortung muss zwingend bei der behandelnden Ärztin bleiben.'],
        modelAnswer: 'Die entscheidende Trennlinie liegt zwischen probabilistischer Mustererkennung und klinischer Verantwortung: Algorithmen erweitern unseren Blick, können jedoch weder den individuellen Lebenskontext eines Patienten erfassen noch ethische Rechenschaft ablegen.',
        modelEnglish: 'The decisive dividing line lies between probabilistic pattern recognition and clinical responsibility: algorithms broaden our view, yet can neither grasp a patient’s individual life context nor render ethical accountability.'
      },
      {
        id: 't2',
        partnerLine: 'Sollte der Gesetzgeber folglich strengere Transparenzpflichten verankern, selbst wenn dies die Einführung verlangsamt?',
        partnerEnglish: 'Should lawmakers consequently enshrine stricter transparency obligations, even if that slows down adoption?',
        userPrompt: 'Argue for proportionate, risk-tiered regulation that preserves clinical trust without stifling validated innovation.',
        hints: ['Ich plädiere für eine risikobasierte Regulierung...', 'Vertrauen ist die Voraussetzung für nachhaltige Innovation.'],
        quickReplies: ['Ja, sofern die Regulierung risikobasiert und praxistauglich bleibt: Nachvollziehbarkeit bremst Fortschritt nicht aus, sondern schafft erst das Vertrauen, das medizinische Innovation tragfähig macht.'],
        modelAnswer: 'Unbedingt, allerdings mit Augenmaß: Eine risikogestufte Prüfpflicht verzögert zwar kurzfristig einzelne Zulassungen, bewahrt aber jenes gesellschaftliche Vertrauen, ohne das medizinischer Fortschritt ins Leere läuft.',
        modelEnglish: 'Absolutely, though with a sense of proportion: a risk-tiered review obligation may briefly delay individual approvals, yet it preserves the societal trust without which medical progress comes to nothing.'
      }
    ]
  }
];

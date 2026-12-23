import { Lesson } from '../../types';

export const germanB1ExtraLessons: Lesson[] = [
  {
    id: 'de-l25',
    unit: 'Unit 7 · Narrative & Cases (B1)',
    level: 'B1',
    title: 'Präteritum: Narrative Past in Stories & News',
    subtitle: 'Read and tell stories fluently using simple past weak and strong forms',
    durationMin: 8,
    concepts: [
      {
        heading: 'Written & Narrative Past',
        body: 'While spoken German favors Perfekt, newspapers, novels, fairy tales, and biographies use Präteritum. Regular verbs add -te, -test, -te, -ten, -tet, -ten (machte, wohnte). Strong verbs change their stem vowel and add no ending in 1sg/3sg (ging, kam, sah, schrieb, blieb).',
        tip: 'In Präteritum, ich and er/sie/es are ALWAYS identical: ich ging / er ging, ich sagte / er sagte.',
        examples: [
          { target: 'Als der Regen aufhörte, gingen wir ans Ufer.', english: 'When the rain stopped, we went to the shore.' },
          { target: 'Sie schrieb jeden Abend in ihr Tagebuch.', english: 'She wrote in her diary every evening.' },
          { target: 'Plötzlich blieb der Zug mitten im Tunnel stehen.', english: 'Suddenly the train stopped in the middle of the tunnel.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Er ___ mir gestern einen langen Brief. (schreiben, Präteritum)', translation: 'He wrote me a long letter yesterday.', answer: 'schrieb', hint: 'strong Präteritum of schreiben', explanation: 'schreiben → schrieb (no -t ending in 3sg).' },
      { type: 'choice', prompt: 'What is the 3rd-person singular Präteritum of "bleiben"?', options: ['bleibte', 'blieb', 'geblieben', 'bleibt'], correctIndex: 1, explanation: 'bleiben is strong: blieb.' },
      { type: 'build', english: 'We stayed in Salzburg for two days.', tokens: ['Wir', 'blieben', 'zwei', 'Tage', 'in', 'Salzburg.'], answer: 'Wir bleiben zwei Tage in Salzburg.'.replace('bleiben', 'blieben'), explanation: 'Strong Präteritum plural adds -en: blieben.' },
      { type: 'choice', prompt: 'Which verb uses a mixed stem change + -te in Präteritum?', options: ['denken → dachte', 'gehen → ging', 'machen → machte', 'lesen → las'], correctIndex: 0, explanation: 'Mixed verbs like denken (dachte), bringen (brachte), wissen (wusste) combine vowel change with -te.' }
    ]
  },
  {
    id: 'de-l26',
    unit: 'Unit 7 · Narrative & Cases (B1)',
    level: 'B1',
    title: 'Plusquamperfekt & Nachdem',
    subtitle: 'Sequence earlier past events cleanly with hatte/war + Partizip II',
    durationMin: 7,
    concepts: [
      {
        heading: 'The Past Before the Past',
        body: 'Plusquamperfekt uses hatte or war + Partizip II to mark an action completed before another past event. It pairs naturally with nachdem (after): when the main clause is in Präteritum or Perfekt, the nachdem-clause uses Plusquamperfekt.',
        tip: 'Nachdem ich gefrühstückt hatte, fuhr ich ins Büro.',
        examples: [
          { target: 'Nachdem wir den Gipfel erreicht hatten, machten wir eine Pause.', english: 'After we had reached the summit, we took a break.' },
          { target: 'Als ich ankam, war der Zug bereits abgefahren.', english: 'When I arrived, the train had already departed.' },
          { target: 'Bevor sie nach Zürich zog, hatte sie fünf Jahre in Köln gelebt.', english: 'Before she moved to Zurich, she had lived in Cologne for five years.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Nachdem er das Buch gelesen ___, empfahl er es allen Freunden.', translation: 'After he had read the book, he recommended it to all his friends.', answer: 'hatte', hint: 'Plusquamperfekt auxiliary for lesen', explanation: 'lesen takes haben → Plusquamperfekt hatte gelesen.' },
      { type: 'choice', prompt: 'Complete: "Als wir ins Theater kamen, ___ die Vorstellung schon begonnen."', options: ['ist', 'war', 'hatte', 'wurde'], correctIndex: 2, explanation: 'beginnen takes haben → hatte begonnen.' },
      { type: 'build', english: 'After she had arrived, we ate dinner.', tokens: ['Nachdem', 'sie', 'angekommen', 'war,', 'aßen', 'wir', 'zu', 'Abend.'], answer: 'Nachdem sie angekommen war, aßen wir zu Abend.', explanation: 'ankommen takes sein → angekommen war.' },
      { type: 'cloze', sentence: 'Als ich ankam, ___ der Film schon begonnen.', translation: 'When I arrived, the movie had already begun.', answer: 'hatte', hint: 'Plusquamperfekt of beginnen', explanation: 'beginnen takes haben → hatte begonnen.' }
    ]
  },
  {
    id: 'de-l27',
    unit: 'Unit 7 · Narrative & Cases (B1)',
    level: 'B1',
    title: 'The Genitive Case & Genitive Prepositions',
    subtitle: 'Express possession and master wegen, während, trotz, and statt',
    durationMin: 8,
    concepts: [
      {
        heading: 'Des / Der & The Four Everyday Genitive Prepositions',
        body: 'The genitive shows possession ("of the") and follows key prepositions: wegen (because of), während (during), trotz (despite), and (an)statt (instead of). Masculine & neuter articles become des (eines) and the noun adds -(e)s; feminine & plural become der (einer).',
        tip: 'One-syllable masculine/neuter nouns usually add -es (des Tages, des Hauses); longer ones add -s (des Wetters).',
        examples: [
          { target: 'Wegen des starken Schneefalls fiel der Flug aus.', english: 'Because of the heavy snowfall, the flight was canceled.' },
          { target: 'Während der Ferien besuchten wir meine Tante in Graz.', english: 'During the holidays we visited my aunt in Graz.' },
          { target: 'Trotz seiner Müdigkeit las er das Kapitel zu Ende.', english: 'Despite his tiredness, he finished reading the chapter.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: '___ des schlechten Wetters gingen wir wandern.', translation: 'Despite the bad weather, we went hiking.', answer: 'Trotz', hint: 'despite (+ genitive)', explanation: 'Trotz + genitive expresses concession (despite).' },
      { type: 'choice', prompt: 'Complete: "Das ist das Büro ___ Direktors." (der Direktor)', options: ['dem', 'den', 'des', 'der'], correctIndex: 2, explanation: 'Masculine genitive takes des + -s on the noun (des Direktors).' },
      { type: 'build', english: 'Because of the rain we stayed inside.', tokens: ['Wegen', 'des', 'Regens', 'blieben', 'wir', 'drinnen.'], answer: 'Wegen des Regens bleiben wir drinnen.'.replace('bleiben', 'blieben'), explanation: 'Wegen + genitive masculine des Regens.' },
      { type: 'choice', prompt: 'Complete: "Während ___ Sommers arbeiten viele Studierende." (der Sommer)', options: ['der', 'des', 'dem', 'den'], correctIndex: 1, explanation: 'Sommer is masculine → genitive des Sommers.' }
    ]
  },
  {
    id: 'de-l28',
    unit: 'Unit 7 · Narrative & Cases (B1)',
    level: 'B1',
    title: 'Relative Clauses Across All Four Cases',
    subtitle: 'Link nouns smoothly with der/die/das, dem/denen, and dessen/deren',
    durationMin: 8,
    concepts: [
      {
        heading: 'Gender from the Noun, Case from the Clause',
        body: 'German relative pronouns look almost identical to definite articles (der, die, das), except in dative plural (denen) and genitive (dessen = masc./neut., deren = fem./pl.). The noun gives the gender/number; the verb inside the relative clause decides the case. Relative clauses are ALWAYS set off by commas and send the verb to the end.',
        tip: 'Check the verb inside the relative clause: "der Mann, dem ich geholfen habe" (helfen → dative dem).',
        examples: [
          { target: 'Das ist der Kollege, der perfekt Deutsch spricht.', english: 'That is the colleague who speaks German perfectly.' },
          { target: 'Die Stadt, in der ich aufgewachsen bin, liegt am Rhein.', english: 'The city in which I grew up lies on the Rhine.' },
          { target: 'Die Autorin, deren Roman wir lesen, kommt aus Wien.', english: 'The author whose novel we are reading comes from Vienna.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Das ist der Film, ___ ich dir gestern empfohlen habe. (der Film)', translation: 'That is the movie that I recommended to you yesterday.', answer: 'den', hint: 'masc. accusative relative pronoun', explanation: 'empfehlen takes an accusative object; masculine → den.' },
      { type: 'choice', prompt: 'Complete: "Die Freunde, mit ___ wir gereist sind, wohnen in Hamburg."', options: ['die', 'den', 'denen', 'deren'], correctIndex: 2, explanation: 'Dative plural relative pronoun is denen.' },
      { type: 'choice', prompt: 'Complete: "Der Architekt, ___ Entwurf gewonnen hat, hält heute einen Vortrag."', options: ['des', 'dessen', 'deren', 'dem'], correctIndex: 1, explanation: 'Masculine genitive relative pronoun ("whose") is dessen.' },
      { type: 'cloze', sentence: 'Die Freundin, ___ ich ein Buch geschenkt habe, wohnt in Graz.', translation: 'The friend to whom I gave a book lives in Graz.', answer: 'der', hint: 'feminine dative relative pronoun', explanation: 'schenken takes dative recipient; feminine → der.' }
    ]
  },
  {
    id: 'de-l29',
    unit: 'Unit 8 · Flow & Structures (B1)',
    level: 'B1',
    title: 'Infinitive Clauses: Zu, Um...Zu, Ohne...Zu & Statt...Zu',
    subtitle: 'Express goals, alternatives, and elegant verb phrases without repeating subjects',
    durationMin: 7,
    concepts: [
      {
        heading: 'Compact Purpose & Action Clauses',
        body: 'When both clauses share the same subject, German prefers sleek infinitive clauses: um ... zu (in order to), ohne ... zu (without -ing), and (an)statt ... zu (instead of -ing). In separable verbs, zu slips between prefix and stem: einzukaufen, aufzustehen.',
        tip: 'Different subjects? Use damit instead of um...zu: Ich spreche langsam, damit du alles verstehst.',
        examples: [
          { target: 'Ich lerne jeden Tag, um fließend Deutsch zu sprechen.', english: 'I study every day in order to speak German fluently.' },
          { target: 'Er ging aus dem Haus, ohne seinen Mantel mitzunehmen.', english: 'He left the house without taking his coat along.', note: 'mit + zu + nehmen' },
          { target: 'Statt zu klagen, sollten wir eine Lösung suchen.', english: 'Instead of complaining, we should look for a solution.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Sie fährt nach München, ___ ihre Großeltern zu besuchen.', translation: 'She is traveling to Munich in order to visit her grandparents.', answer: 'um', hint: 'in order to', explanation: 'um ... zu expresses purpose when the subject is the same.' },
      { type: 'choice', prompt: 'How do you put "zu" into the separable verb "aufstehen"?', options: ['zu aufstehen', 'aufzustehen', 'aufstehen zu', 'aufgestehen'], correctIndex: 1, explanation: 'In separable verbs, zu sits right after the prefix: aufzustehen.' },
      { type: 'build', english: 'He left without saying goodbye.', tokens: ['Er', 'ging,', 'ohne', 'sich', 'zu', 'verabschieden.'], answer: 'Er ging, ohne sich zu verabschieden.', explanation: 'ohne ... zu + infinitive expresses "without -ing".' }
    ]
  },
  {
    id: 'de-l30',
    unit: 'Unit 8 · Flow & Structures (B1)',
    level: 'B1',
    title: 'Passive Voice: Vorgangspassiv vs. Zustandspassiv',
    subtitle: 'Shift focus to the action with werden + Partizip II and describe states with sein',
    durationMin: 8,
    concepts: [
      {
        heading: 'Process (werden) vs. Result (sein)',
        body: 'German distinguishes between an action happening (Vorgangspassiv: werden + Partizip II) and the resulting state (Zustandspassiv: sein + Partizip II). In Perfekt passive, werden becomes worden (never geworden!). Name the agent with von + dative (person/group) or durch + accusative (cause/means).',
        tip: 'Das Geschäft wird um 9 Uhr geöffnet (process) → Um 10 Uhr ist es geöffnet (state).',
        examples: [
          { target: 'Das alte Schloss wird derzeit restauriert.', english: 'The old castle is currently being restored.' },
          { target: 'Die Einladungen sind bereits verschickt worden.', english: 'The invitations have already been sent out.' },
          { target: 'Der Tisch ist schon für vier Personen gedeckt.', english: 'The table is already set for four people.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Hier ___ ein neues Museum gebaut. (werden, Präsens)', translation: 'A new museum is being built here.', answer: 'wird', hint: '3sg of werden', explanation: 'Present process passive uses wird + Partizip II.' },
      { type: 'choice', prompt: 'Complete the Perfekt passive: "Der Fehler ist sofort korrigiert ___."', options: ['geworden', 'worden', 'werden', 'wurde'], correctIndex: 1, explanation: 'Perfekt passive always uses worden without ge-.' },
      { type: 'build', english: 'The letter was written by the director.', tokens: ['Der', 'Brief', 'wurde', 'vom', 'Direktor', 'geschrieben.'], answer: 'Der Brief wurde vom Direktor geschrieben.', explanation: 'Agent (person) takes von + dative → vom Direktor.' },
      { type: 'choice', prompt: 'Which sentence describes a resulting STATE (Zustandspassiv)?', options: ['Die Tür wird geschlossen.', 'Die Tür ist geschlossen.', 'Die Tür wurde geschlossen.', 'Die Tür wird geschlossen werden.'], correctIndex: 1, explanation: 'sein + Partizip II describes the resulting state.' }
    ]
  },
  {
    id: 'de-l31',
    unit: 'Unit 8 · Flow & Structures (B1)',
    level: 'B1',
    title: 'Konjunktiv II: Politeness, Wishes & Advice',
    subtitle: 'Sound diplomatic and imagine possibilities with wäre, hätte, könnte, and würde',
    durationMin: 8,
    concepts: [
      {
        heading: 'Direct Forms vs. Würde + Infinitiv',
        body: 'Konjunktiv II expresses polite requests, advice, and hypothetical wishes. Always use the direct one-word forms for sein (wäre), haben (hätte), and modal verbs (könnte, müsste, dürfte, sollte). For almost all other verbs, use würde + Infinitiv.',
        tip: 'Never say "würde haben" or "würde sein"—always use hätte and wäre!',
        examples: [
          { target: 'Könnten Sie das Fenster bitte etwas öffnen?', english: 'Could you please open the window a bit?' },
          { target: 'Wenn ich mehr Freizeit hätte, würde ich Klavier lernen.', english: 'If I had more free time, I would learn piano.' },
          { target: 'An deiner Stelle wäre ich etwas vorsichtiger.', english: 'In your place I would be a bit more careful.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Ich ___ gern noch eine Woche länger in den Alpen geblieben. (wäre/hätte)', translation: 'I would gladly have stayed a week longer in the Alps.', answer: 'wäre', hint: 'bleiben takes sein', explanation: 'Past Konjunktiv II of bleiben uses wäre + geblieben.' },
      { type: 'choice', prompt: 'Which is the natural German for "If I were you"?', options: ['Wenn ich wäre du', 'Wenn ich du wäre', 'Wenn ich würde du sein', 'Wenn ich bin du'], correctIndex: 1, explanation: 'Subordinate wenn sends wäre to the end: Wenn ich du wäre.' },
      { type: 'build', english: 'Could you help me for a moment?', tokens: ['Könnten', 'Sie', 'mir', 'kurz', 'helfen?'], answer: 'Könnten Sie mir kurz helfen?', explanation: 'Polite Konjunktiv II request with dative mir.' },
      { type: 'cloze', sentence: 'Wenn ich du ___, würde ich das Angebot annehmen.', translation: 'If I were you, I would accept the offer.', answer: 'wäre', hint: 'Konjunktiv II of sein', explanation: 'Direct Konjunktiv II of sein is wäre.' }
    ]
  },
  {
    id: 'de-l32',
    unit: 'Unit 8 · Flow & Structures (B1)',
    level: 'B1',
    title: 'Double Conjunctions (Zweiteilige Konnektoren)',
    subtitle: 'Build balanced arguments with sowohl...als auch, weder...noch, entweder...oder, je...desto',
    durationMin: 7,
    concepts: [
      {
        heading: 'Symmetry & Precision in German Arguments',
        body: 'Two-part connectors elevate your German immediately: sowohl ... als auch (both ... and), weder ... noch (neither ... nor), entweder ... oder (either ... or), nicht nur ... sondern auch (not only ... but also), and je + comparative ..., desto + comparative (the more ..., the more ...).',
        tip: 'In je ... desto, the je-clause is verb-final and the desto-clause puts the verb right after the comparative!',
        examples: [
          { target: 'Sie spricht sowohl Deutsch als auch Französisch fließend.', english: 'She speaks both German and French fluently.' },
          { target: 'Er trinkt weder Kaffee noch schwarzen Tee.', english: 'He drinks neither coffee nor black tea.' },
          { target: 'Je früher wir losfahren, desto ruhiger ist die Autobahn.', english: 'The earlier we set off, the quieter the highway is.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Je mehr man liest, ___ größer wird der Wortschatz.', translation: 'The more one reads, the larger one’s vocabulary becomes.', answer: 'desto', hint: 'paired with je', explanation: 'je ... desto (or umso) builds proportional comparisons.' },
      { type: 'choice', prompt: 'Complete: "Das Hotel war ___ sauber ___ günstig." (neither ... nor)', options: ['entweder / oder', 'sowohl / als auch', 'weder / noch', 'zwar / aber'], correctIndex: 2, explanation: 'weder ... noch means neither ... nor.' },
      { type: 'build', english: 'We can either walk or take the tram.', tokens: ['Wir', 'können', 'entweder', 'gehen', 'oder', 'die', 'Straßenbahn', 'nehmen.'], answer: 'Wir können entweder gehen oder die Straßenbahn nehmen.', explanation: 'entweder ... oder links two infinitive options.' }
    ]
  },
  {
    id: 'de-l33',
    unit: 'Unit 9 · Idiomatic B1 Fluency',
    level: 'B1',
    title: 'Da- & Wo-Compounds (Pronominaladverbien)',
    subtitle: 'Refer to things and ideas with darauf, darüber, damit, wofür, and worüber',
    durationMin: 7,
    concepts: [
      {
        heading: 'Things Take Da-/Wo-, People Take Preposition + Pronoun',
        body: 'When a verb takes a preposition (warten auf, denken an, sich freuen über, sprechen über), German fuses da(r)- or wo(r)- with the preposition for THINGS and IDEAS (darauf, daran, darüber, worauf). Insert -r- before a vowel! For PEOPLE, keep them separate: auf ihn, mit ihr, über wen.',
        tip: 'Worauf wartest du? — Auf den Bus (darauf). Auf wen wartest du? — Auf meinen Bruder (auf ihn).',
        examples: [
          { target: 'Ich freue mich sehr darauf!', english: 'I am really looking forward to it!' },
          { target: 'Worüber habt ihr gestern so lange gesprochen?', english: 'What did you talk about for so long yesterday?' },
          { target: 'Wir haben lange über unsere Nachbarin gesprochen.', english: 'We talked about our neighbor for a long time.', note: 'person → über sie, NOT darüber' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: '___ interessierst du dich am meisten? (für + what)', translation: 'What are you most interested in?', answer: 'Wofür', hint: 'wo + für', explanation: 'sich interessieren für → question about a thing is Wofür?' },
      { type: 'choice', prompt: 'You are waiting for your friend (m.). Which response is right?', options: ['Ich warte darauf.', 'Ich warte auf ihn.', 'Ich warte darüber.', 'Ich warte ihm.'], correctIndex: 1, explanation: 'For people, never use da-compounds—use preposition + personal pronoun (auf ihn).' },
      { type: 'build', english: 'I am not thinking about it anymore.', tokens: ['Ich', 'denke', 'nicht', 'mehr', 'daran.'], answer: 'Ich denke nicht mehr daran.', explanation: 'denken an + thing → daran.' },
      { type: 'cloze', sentence: 'Ich freue mich schon riesig ___! (auf + it)', translation: 'I am already looking forward to it hugely!', answer: 'darauf', hint: 'da + r + auf', explanation: 'sich freuen auf + thing → darauf.' }
    ]
  },
  {
    id: 'de-l34',
    unit: 'Unit 9 · Idiomatic B1 Fluency',
    level: 'B1',
    title: 'Word Formation: Prefixes & Compound Nouns',
    subtitle: 'Unlock thousands of German words through be-, ver-, er-, ent- and compound logic',
    durationMin: 7,
    concepts: [
      {
        heading: 'How German Builds Vocabulary Like Lego',
        body: 'In a compound noun, the LAST word always sets both the core meaning and the grammatical gender (der Bahnhof + die Halle = die Bahnhofshalle). Verb prefixes shift meaning systematically: be- makes a verb transitive (antworten → beantworten), ver- often marks change or mistake (sprechen → sich versprechen), ent- marks removal (decken → entdecken), er- marks achievement (lernen → erlernen).',
        tip: 'Read long German compounds from right to left!',
        examples: [
          { target: 'die Geschwindigkeitsbegrenzung', english: 'the speed limit (feminine from -ung)' },
          { target: 'Ich habe mich am Telefon leider verwählt.', english: 'Unfortunately I dialed the wrong number.', note: 'ver- = mistake' },
          { target: 'Sie hat alle Fragen souverän beantwortet.', english: 'She answered all questions confidently.', note: 'be- + accusative direct object' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'What is the gender of "das Haus" + "die Tür" = "Haustür"?', options: ['der', 'die', 'das', 'den'], correctIndex: 1, explanation: 'The final component (die Tür) determines the gender → die Haustür.' },
      { type: 'cloze', sentence: 'Er hat sich beim Vorlesen zweimal ___. (versprechen)', translation: 'He misspoke twice while reading aloud.', answer: 'versprochen', hint: 'inseparable Partizip II', explanation: 'ver- is inseparable, so no ge- → versprochen.' },
      { type: 'choice', prompt: 'Which prefix typically signals "removal / undoing" (as in entdecken, entspannen)?', options: ['be-', 'ent-', 'er-', 'ge-'], correctIndex: 1, explanation: 'ent- signals taking away, uncovering, or releasing.' }
    ]
  },
  {
    id: 'de-l35',
    unit: 'Unit 9 · Idiomatic B1 Fluency',
    level: 'B1',
    title: 'Indirect Questions: Ob & W-Fragen',
    subtitle: 'Embed polite questions inside statements with verb-final word order',
    durationMin: 6,
    concepts: [
      {
        heading: 'Polite Embedded Questions',
        body: 'To soften a direct question, wrap it in "Könnten Sie mir sagen..." or "Ich weiß nicht...". Yes/no questions use ob (whether/if), while information questions keep their question word (wann, wo, wie, warum)—and BOTH send the conjugated verb to the end.',
        tip: 'Never use "wenn" for indirect yes/no questions—always use "ob"!',
        examples: [
          { target: 'Könnten Sie mir sagen, wann der nächste Zug nach Basel fährt?', english: 'Could you tell me when the next train to Basel leaves?' },
          { target: 'Ich bin nicht sicher, ob das Museum montags geöffnet hat.', english: 'I am not sure whether the museum is open on Mondays.' },
          { target: 'Weißt du, warum das Meeting verschoben wurde?', english: 'Do you know why the meeting was postponed?' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Ich möchte wissen, ___ das Paket schon angekommen ist.', translation: 'I would like to know whether the package has already arrived.', answer: 'ob', hint: 'whether/if in indirect yes/no question', explanation: 'Indirect yes/no questions always take ob.' },
      { type: 'build', english: 'Can you tell me where the station is?', tokens: ['Kannst', 'du', 'mir', 'sagen,', 'wo', 'der', 'Bahnhof', 'ist?'], answer: 'Kannst du mir sagen, wo der Bahnhof ist?', explanation: 'Embedded wo-question puts ist at the end.' },
      { type: 'choice', prompt: 'Which indirect question is grammatically correct?', options: ['Ich weiß nicht, wann beginnt der Film.', 'Ich weiß nicht, wann der Film beginnt.', 'Ich weiß nicht, ob wann der Film beginnt.', 'Ich weiß nicht, wenn der Film beginnt.'], correctIndex: 1, explanation: 'W-word + subject + ... + conjugated verb at the end.' }
    ]
  },
  {
    id: 'de-l36',
    unit: 'Unit 9 · Idiomatic B1 Fluency',
    level: 'B1',
    title: 'Opinions, Debates & Workplace German',
    subtitle: 'Structure clear B1 arguments, politely disagree, and handle emails & meetings',
    durationMin: 7,
    concepts: [
      {
        heading: 'Discourse Markers for Clear Arguments',
        body: 'In meetings and essays, strong framing phrases make your German sound organized and persuasive: Meiner Meinung nach... (in my opinion), Einerseits ..., andererseits ... (on the one hand ..., on the other hand ...), Ich stimme dir zu, aber... (I agree with you, but...), Zusammenfassend lässt sich sagen... (in summary...).',
        tip: 'Notice "Meiner Meinung nach" occupies Position 1, so the verb follows immediately: Meiner Meinung nach ist das sinnvoll.',
        examples: [
          { target: 'Meiner Meinung nach sollten wir das Projekt frühzeitig testen.', english: 'In my opinion we should test the project early.' },
          { target: 'Einerseits spart Homeoffice Zeit, andererseits fehlt der persönliche Austausch.', english: 'On the one hand remote work saves time; on the other hand personal exchange is missing.' },
          { target: 'Vielen Dank für Ihre rasche Rückmeldung!', english: 'Thank you very much for your prompt reply!' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Meiner Meinung ___ ist diese Lösung am nachhaltigsten.', translation: 'In my opinion this solution is the most sustainable.', answer: 'nach', hint: 'postposition meaning "according to"', explanation: 'Meiner Meinung nach uses nach after the dative phrase.' },
      { type: 'choice', prompt: 'How do you politely close a formal German business email?', options: ['Mach’s gut und bis bald,', 'Mit freundlichen Grüßen,', 'Bis zum nächsten Mal,', 'Viele liebe Grüße,'], correctIndex: 1, explanation: 'Mit freundlichen Grüßen (no comma after it in standard German!) is the universal formal closing.' },
      { type: 'build', english: 'I agree with you on this point.', tokens: ['In', 'diesem', 'Punkt', 'stimme', 'ich', 'dir', 'zu.'], answer: 'In diesem Punkt stimme ich dir zu.', explanation: 'zustimmen (+ dative) is separable → stimme ... zu.' }
    ]
  }
];

export const germanB2ExtraLessons: Lesson[] = [
  {
    id: 'de-l37',
    unit: 'Unit 10 · Advanced Grammar (B2)',
    level: 'B2',
    title: 'Konjunktiv II Past: Counterfactuals & Regrets',
    subtitle: 'Discuss what would have happened with hätte/wäre + Partizip II and verb-first conditionals',
    durationMin: 8,
    concepts: [
      {
        heading: 'Looking Back at Unreal Past Scenarios',
        body: 'Form past counterfactuals with hätte or wäre + Partizip II. With a modal verb, use hätte + double infinitive at the end (hätte kommen können). For sleek B2 style, drop "wenn" and start directly with Hätte/Wäre!',
        tip: 'Hätte ich das gewusst, wäre ich mitgekommen! (Dropping wenn makes your German sound crisp and native.)',
        examples: [
          { target: 'Wenn du früher angerufen hättest, hätte ich dich abgeholt.', english: 'If you had called earlier, I would have picked you up.' },
          { target: 'Wäre der Zug pünktlich gewesen, hätten wir den Flug erreicht.', english: 'Had the train been on time, we would have caught the flight.' },
          { target: 'Das hättest du mir ruhig früher sagen können!', english: 'You could easily have told me that earlier!', note: 'double infinitive: sagen können' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: '___ wir eine Karte reserviert, müssten wir jetzt nicht warten.', translation: 'Had we reserved a ticket, we would not have to wait now.', answer: 'Hätten', hint: 'verb-first conditional without wenn', explanation: 'Dropping wenn puts Hätten in position 1.' },
      { type: 'choice', prompt: 'Complete with a modal counterfactual: "Er ___ uns warnen ___."', options: ['hätte / gekonnt', 'hätte / können', 'wäre / können', 'würde / gekonnt'], correctIndex: 1, explanation: 'Past Konjunktiv II with a modal uses hätte + double infinitive (warnen können).' },
      { type: 'build', english: 'If I had had time, I would have come along.', tokens: ['Hätte', 'ich', 'Zeit', 'gehabt,', 'wäre', 'ich', 'mitgekommen.'], answer: 'Hätte ich Zeit gehabt, wäre ich mitgekommen.', explanation: 'haben → hätte gehabt; mitkommen → wäre mitgekommen.' },
      { type: 'cloze', sentence: '___ wir früher losgefahren, hätten wir keinen Stau gehabt.', translation: 'Had we left earlier, we would not have had a traffic jam.', answer: 'Wären', hint: 'losfahren takes sein', explanation: 'Verb-first counterfactual conditional with sein → Wären.' }
    ]
  },
  {
    id: 'de-l38',
    unit: 'Unit 10 · Advanced Grammar (B2)',
    level: 'B2',
    title: 'Passive Alternatives: Sich Lassen, -bar & Sein + Zu',
    subtitle: 'Vary your style beyond werden-passive using sleek idiomatic alternatives',
    durationMin: 8,
    concepts: [
      {
        heading: 'Four Ways to Express "Can Be Done" Without Werden',
        body: 'Fluent German avoids repetitive werden-passives by using: (1) sich lassen + infinitive (Das lässt sich lösen = That can be solved), (2) sein + zu + infinitive (Die Akte ist bis Freitag zu prüfen = must/can be reviewed), (3) adjectives in -bar/-lich (lösbar, verständlich), and (4) man (Hier spricht man Deutsch).',
        tip: '"sein + zu + Infinitiv" can mean either "can be" or "must be" depending on context.',
        examples: [
          { target: 'Dieses Problem lässt sich leicht beheben.', english: 'This problem can easily be fixed.' },
          { target: 'Alle Anträge sind bis Ende des Monats einzureichen.', english: 'All applications must be submitted by the end of the month.' },
          { target: 'Die Handschrift war kaum lesbar.', english: 'The handwriting was barely legible.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Der Fehler ___ sich mit einem kurzen Update beheben.', translation: 'The bug can be fixed with a short update.', answer: 'lässt', hint: 'sich lassen + infinitive', explanation: 'sich lassen + Infinitiv replaces können + Passiv.' },
      { type: 'choice', prompt: 'What does "Die Regelung ist sofort umzusetzen" mean?', options: ['The rule was already implemented.', 'The rule must be implemented immediately.', 'The rule is easy to forget.', 'The rule cannot be changed.'], correctIndex: 1, explanation: 'sein + zu + Infinitiv here expresses obligation (muss umgesetzt werden).' },
      { type: 'build', english: 'The water here is drinkable.', tokens: ['Das', 'Wasser', 'hier', 'ist', 'trinkbar.'], answer: 'Das Wasser hier ist trinkbar.', explanation: '-bar adjectives replace "kann getrunken werden".' }
    ]
  },
  {
    id: 'de-l39',
    unit: 'Unit 10 · Advanced Grammar (B2)',
    level: 'B2',
    title: 'Participles as Adjectives (Partizip I & II)',
    subtitle: 'Distinguish active ongoing Partizip I (-end) from passive completed Partizip II',
    durationMin: 8,
    concepts: [
      {
        heading: 'Active Ongoing (-end) vs. Passive Completed (ge-...-t/-en)',
        body: 'Partizip I (infinitive + -d + adjective ending) describes an active, simultaneous action: das lachende Kind (the laughing child), steigende Preise (rising prices). Partizip II describes a completed or passive state: das gekochte Ei (the boiled egg), die geschlossene Tür (the closed door).',
        tip: 'Compare: der kochende Kaffee (boiling right now) vs. der gekochte Kaffee (already brewed).',
        examples: [
          { target: 'Die weltweit steigenden Temperaturen fordern rasches Handeln.', english: 'Globally rising temperatures demand rapid action.' },
          { target: 'Wir sahen ein spielendes Kind im Park.', english: 'We saw a playing child in the park.' },
          { target: 'Der gut vorbereitete Vortrag überzeugte das Publikum.', english: 'The well-prepared talk convinced the audience.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Choose the right participle for "the falling leaves" (active, ongoing):', options: ['die gefallenen Blätter', 'die fallenden Blätter', 'die fallende Blätter', 'die gefallen Blätter'], correctIndex: 1, explanation: 'Active ongoing action uses Partizip I: fallend + plural weak ending -en.' },
      { type: 'cloze', sentence: 'Sie reichte mir eine frisch ___ Tasse Tee. (brühen, Partizip II)', translation: 'She handed me a freshly brewed cup of tea.', answer: 'gebrühte', hint: 'Partizip II + fem. acc. -e', explanation: 'Completed passive state takes Partizip II: gebrüht + -e.' },
      { type: 'build', english: 'A sleeping dog lies under the table.', tokens: ['Ein', 'schlafender', 'Hund', 'liegt', 'unter', 'dem', 'Tisch.'], answer: 'Ein schlafender Hund liegt unter dem Tisch.', explanation: 'Active ongoing Partizip I with masc. nom. -er.' }
    ]
  },
  {
    id: 'de-l40',
    unit: 'Unit 10 · Advanced Grammar (B2)',
    level: 'B2',
    title: 'Extended Participial Attributes (Partizipialattribute)',
    subtitle: 'Unpack and build compact newspaper phrases before the noun',
    durationMin: 8,
    concepts: [
      {
        heading: 'Packing a Relative Clause in Front of the Noun',
        body: 'German journalism and academic writing frequently compress a whole relative clause into an extended attribute between the article and the noun: "der Zug, der gestern mit Verspätung angekommen ist" → "der gestern mit Verspätung angekommene Zug".',
        tip: 'To decode one fast: read the article + final noun FIRST, then the participle, then everything in between!',
        examples: [
          { target: 'Die gestern vom Stadtrat beschlossene Reform tritt bald in Kraft.', english: 'The reform passed yesterday by the city council will soon take effect.' },
          { target: 'Der seit Jahren in Zürich lebende Pianist gab ein Konzert.', english: 'The pianist who has lived in Zurich for years gave a concert.' },
          { target: 'Ein kaum zu übersehender Vorteil ist die Zeitersparnis.', english: 'A barely overlookable advantage is the time saved.', note: 'Gerundivum: zu + Partizip I' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Convert "das Buch, das vor kurzem erschienen ist":', options: ['das vor kurzem erschienene Buch', 'das erschienene vor kurzem Buch', 'das vor kurzem erscheinende Buch', 'das Buch vor kurzem erschienene'], correctIndex: 0, explanation: 'Modifiers sit between article and participle: das vor kurzem erschienene Buch.' },
      { type: 'cloze', sentence: 'Die im letzten Jahr ___ Brücke entlastet den Verkehr. (eröffnen)', translation: 'The bridge opened last year relieves traffic.', answer: 'eröffnete', hint: 'Partizip II + -e', explanation: 'Completed passive action before feminine noun die Brücke → eröffnete.' },
      { type: 'choice', prompt: 'What does "eine ernst zu nehmende Kritik" mean?', options: ['a criticism already forgotten', 'a criticism that must be taken seriously', 'a criticism made jokingly', 'a criticism written quickly'], correctIndex: 1, explanation: 'zu + Partizip I (Gerundivum) means "that must/can be taken seriously".' }
    ]
  },
  {
    id: 'de-l41',
    unit: 'Unit 11 · Style & Pragmatics (B2)',
    level: 'B2',
    title: 'Nominalization & Verbalization (Nominalstil)',
    subtitle: 'Switch seamlessly between lively verbal clauses and dense formal noun phrases',
    durationMin: 8,
    concepts: [
      {
        heading: 'Turning Verbs into Nouns & Back Again',
        body: 'Formal German loves nominalization (Nominalstil): "Bevor wir abreisen" → "Vor unserer Abreise"; "Weil die Nachfrage steigt" → "Aufgrund der steigenden Nachfrage". Mastering both directions lets you read dense contracts and write crisp, readable prose.',
        tip: 'Key noun-phrase prepositions: aufgrund (due to), infolge (as a result of), trotz (despite), vor/nach/während (before/after/during), zur (for the purpose of).',
        examples: [
          { target: 'Nach Abschluss der Bauarbeiten wird der Platz neu bepflanzt.', english: 'After completion of the construction work, the square will be replanted.' },
          { target: 'Aufgrund eines technischen Defekts verzögerte sich der Start.', english: 'Due to a technical defect, the launch was delayed.' },
          { target: 'Zur Verbesserung der Luftqualität werden mehr Bäume gepflanzt.', english: 'To improve air quality, more trees are being planted.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: '___ der hohen Kosten wurde das Projekt verschoben. (because of)', translation: 'Because of the high costs, the project was postponed.', answer: 'Aufgrund', hint: 'formal genitive preposition', explanation: 'Aufgrund + genitive nominalizes a weil-clause.' },
      { type: 'choice', prompt: 'Which nominal phrase matches "wenn das Gesetz geändert wird"?', options: ['bei einer Änderung des Gesetzes', 'trotz einer Änderung des Gesetzes', 'ohne Änderung des Gesetzes', 'gegen eine Änderung des Gesetzes'], correctIndex: 0, explanation: 'bei + dative nominalizes conditional wenn-clauses.' },
      { type: 'build', english: 'After arrival we went straight to the hotel.', tokens: ['Nach', 'der', 'Ankunft', 'gingen', 'wir', 'direkt', 'ins', 'Hotel.'], answer: 'Nach der Ankunft gingen wir direkt ins Hotel.', explanation: 'Nach der Ankunft condenses "Nachdem wir angekommen waren".' },
      { type: 'cloze', sentence: '___ der hohen Nachfrage wurde ein Zusatzkonzert angekündigt. (Because of)', translation: 'Because of high demand an extra concert was announced.', answer: 'Aufgrund', hint: 'formal genitive preposition', explanation: 'Aufgrund + genitive nominalizes a weil-clause.' }
    ]
  },
  {
    id: 'de-l42',
    unit: 'Unit 11 · Style & Pragmatics (B2)',
    level: 'B2',
    title: 'Subjective Modal Verbs: Speculation & Hearsay',
    subtitle: 'Express probability (muss/dürfte/könnte) and reported claims (soll/will)',
    durationMin: 8,
    concepts: [
      {
        heading: 'Degrees of Certainty & Hearsay',
        body: 'German modal verbs have a second, "subjective" layer for expressing how sure the speaker is: muss (95% certain), dürfte (likely ~75%), könnte/mag (possible ~50%), kann nicht (impossible). Even cooler: soll = "people say that..." (hearsay), while will = "he/she claims that..." (skeptical)!',
        tip: 'Er soll sehr reich sein (People say he is very rich) vs. Er will den Berg allein bestiegen haben (He claims he climbed it alone—I doubt it!).',
        examples: [
          { target: 'Das Licht brennt noch — sie muss noch im Büro sein.', english: 'The light is still on — she must still be in the office.' },
          { target: 'Die neue Ausstellung soll wirklich sehenswert sein.', english: 'The new exhibition is said to be really worth seeing.' },
          { target: 'Das dürfte kein großes Problem sein.', english: 'That shouldn’t be a big problem (likely not).' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Which sentence means "People say the restaurant is excellent"?', options: ['Das Restaurant will ausgezeichnet sein.', 'Das Restaurant soll ausgezeichnet sein.', 'Das Restaurant muss ausgezeichnet sein.', 'Das Restaurant darf ausgezeichnet sein.'], correctIndex: 1, explanation: 'Subjective sollen reports hearsay ("is said to be").' },
      { type: 'cloze', sentence: 'Er ___ damals dabei gewesen sein, aber niemand glaubt ihm. (wollen, skeptical claim)', translation: 'He claims to have been there back then, but nobody believes him.', answer: 'will', hint: 'subjective wollen', explanation: 'Subjective wollen marks someone’s own unverified claim.' },
      { type: 'choice', prompt: 'Which modal expresses a polite, cautious "probably / likely"?', options: ['dürfte', 'muss', 'will', 'soll'], correctIndex: 0, explanation: 'dürfte (Konjunktiv II of dürfen) expresses cautious likelihood.' }
    ]
  },
  {
    id: 'de-l43',
    unit: 'Unit 11 · Style & Pragmatics (B2)',
    level: 'B2',
    title: 'Modal Particles: Doch, Mal, Halt, Eben, Ja & Schon',
    subtitle: 'Add warmth, surprise, reassurance, and authentic spoken German flavor',
    durationMin: 7,
    concepts: [
      {
        heading: 'The Secret Sauce of Natural Spoken German',
        body: 'Modal particles sit unstressed in the middle field (Mittelfeld) and convey attitude rather than literal dictionary meaning: doch (shared knowledge / warm invitation), mal (casual "just"), ja (surprise / obviousness), denn (warm curiosity in questions), halt/eben (matter-of-fact acceptance), schon (reassurance).',
        tip: 'Compare "Komm rein!" (abrupt command) with "Komm doch mal rein!" (warm, inviting!).',
        examples: [
          { target: 'Setz dich doch erst mal hin!', english: 'Go ahead and sit down first!' },
          { target: 'Das ist ja eine tolle Überraschung!', english: 'What a great surprise!' },
          { target: 'Mach dir keinen Kopf, das wird schon gut gehen.', english: 'Don’t worry, it’ll turn out fine.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Komm ___ kurz vorbei, wenn du in der Nähe bist!', translation: 'Just drop by briefly when you are nearby!', answer: 'doch', hint: 'warm inviting particle', explanation: 'Unstressed doch turns an imperative into a friendly invitation.' },
      { type: 'choice', prompt: 'What nuance does "denn" add in "Woher kennst du ihn denn?"', options: ['Anger', 'Curiosity', 'Resignation', 'Disbelief'], correctIndex: 1, explanation: 'denn makes questions sound genuinely interested and conversational.' },
      { type: 'choice', prompt: 'Which particle expresses pragmatic acceptance ("that’s just how it is")?', options: ['halt', 'etwa', 'denn', 'bloß'], correctIndex: 0, explanation: 'halt (southern/colloquial) and eben signal matter-of-fact acceptance.' }
    ]
  },
  {
    id: 'de-l44',
    unit: 'Unit 11 · Style & Pragmatics (B2)',
    level: 'B2',
    title: 'Complex Connectors: Concession, Contrast & Condition',
    subtitle: 'Distinguish obwohl, dennoch, wohingegen, sofern, and insofern',
    durationMin: 8,
    concepts: [
      {
        heading: 'Nuanced Logical Bridges',
        body: 'Move beyond aber and weil with precise B2 connectors: wohingegen / während (whereas, direct contrast), dennoch / allerdings (nevertheless / however, V2), sofern / vorausgesetzt, dass (provided that), zumal (especially since), and insofern (insofar as).',
        tip: 'Remember word order: während/sofern/zumal are subordinating (verb-final); dennoch/allerdings/hingegen are adverbial (V2).',
        examples: [
          { target: 'In Norddeutschland blieb es trocken, wohingegen es in Bayern stark regnete.', english: 'In northern Germany it stayed dry, whereas in Bavaria it rained heavily.' },
          { target: 'Wir unterstützen den Plan, sofern das Budget eingehalten wird.', english: 'We support the plan provided the budget is respected.' },
          { target: 'Der Vorschlag klingt vernünftig, zumal er kaum zusätzliche Kosten verursacht.', english: 'The proposal sounds reasonable, especially since it causes hardly any extra costs.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Wir fahren am Samstag los, ___ das Wetter mitspielt.', translation: 'We will set off on Saturday provided the weather cooperates.', answer: 'sofern', hint: 'provided that (verb-final)', explanation: 'sofern introduces a formal condition with verb-final order.' },
      { type: 'choice', prompt: 'Complete: "Die Frist war knapp, ___ wurde der Bericht pünktlich fertig."', options: ['obwohl', 'dennoch', 'sofern', 'zumal'], correctIndex: 1, explanation: 'Verb-first "wurde der Bericht" requires V2 adverb dennoch.' },
      { type: 'choice', prompt: 'Which connector means "especially since / all the more because"?', options: ['zumal', 'wohingegen', 'dennoch', 'allerdings'], correctIndex: 0, explanation: 'zumal adds a decisive supporting reason.' }
    ]
  },
  {
    id: 'de-l45',
    unit: 'Unit 12 · Professional & Cultural B2',
    level: 'B2',
    title: 'Funktionsverbgefüge: Everyday Formal Collations',
    subtitle: 'Master fixed verb-noun pairs like eine Entscheidung treffen and zur Verfügung stellen',
    durationMin: 7,
    concepts: [
      {
        heading: 'Sound Polished in Business & Media German',
        body: 'Funktionsverbgefüge pair a common verb with a specific noun phrase to express precise actions or aspect: eine Entscheidung treffen (make a decision), in Betracht ziehen (take into consideration), zur Verfügung stellen (make available), in Kraft treten (enter into force), Kritik üben an (criticize).',
        tip: 'Always learn the exact verb + preposition together—never substitute "machen"!',
        examples: [
          { target: 'Wir müssen bis Freitag eine fundierte Entscheidung treffen.', english: 'We have to make a well-founded decision by Friday.' },
          { target: 'Die Bibliothek stellt Studierenden alle Zeitschriften digital zur Verfügung.', english: 'The library makes all journals digitally available to students.' },
          { target: 'Die Opposition übte scharfe Kritik an dem Entwurf.', english: 'The opposition voiced sharp criticism of the draft.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Wir sollten auch diese Alternative in Betracht ___.', translation: 'We should also take this alternative into consideration.', answer: 'ziehen', hint: 'in Betracht ...', explanation: 'etwas in Betracht ziehen = to take into consideration.' },
      { type: 'choice', prompt: 'Which verb completes "eine Entscheidung ___"?', options: ['machen', 'treffen', 'nehmen', 'stellen'], correctIndex: 1, explanation: 'In German you "hit/meet" a decision: eine Entscheidung treffen.' },
      { type: 'build', english: 'The new law enters into force tomorrow.', tokens: ['Das', 'neue', 'Gesetz', 'tritt', 'morgen', 'in', 'Kraft.'], answer: 'Das neue Gesetz tritt morgen in Kraft.', explanation: 'in Kraft treten = to take effect / enter into force.' },
      { type: 'cloze', sentence: 'Die neue Verordnung tritt morgen in ___.', translation: 'The new regulation enters into force tomorrow.', answer: 'Kraft', hint: 'in ... treten', explanation: 'in Kraft treten = enter into force.' }
    ]
  },
  {
    id: 'de-l46',
    unit: 'Unit 12 · Professional & Cultural B2',
    level: 'B2',
    title: 'Tekamolo & Advanced Word Order (Vorfeld / Nachfeld)',
    subtitle: 'Order adverbs naturally (Time–Cause–Manner–Place) and use emphasis like a native',
    durationMin: 7,
    concepts: [
      {
        heading: 'Te-Ka-Mo-Lo & Strategic Emphasis',
        body: 'In the German middle field (Mittelfeld), adverbials follow a default rhythm: Temporal (when) → Kausal (why) → Modal (how) → Lokal (where). Putting something in the Vorfeld (Position 1) highlights it as the topic, while placing a heavy comparison or prepositional phrase in the Nachfeld (after the final verb) keeps long sentences breezy.',
        tip: 'Ich fahre morgen (Te) wegen der Messe (Ka) mit dem ICE (Mo) nach Frankfurt (Lo).',
        examples: [
          { target: 'Er ist gestern wegen des Staus leider zu spät ins Büro gekommen.', english: 'Yesterday, because of the traffic jam, he unfortunately arrived at the office too late.' },
          { target: 'Wir haben mehr erreicht als im letzten Jahr.', english: 'We achieved more than last year.', note: 'Nachfeld comparison after erreicht' },
          { target: 'Ausgerechnet heute musste mein Fahrrad eine Panne haben!', english: 'Of all days today, my bike had to break down!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Which sentence follows standard TeKaMoLo order?', options: ['Ich fahre nach Berlin morgen mit dem Zug.', 'Ich fahre morgen mit dem Zug nach Berlin.', 'Ich fahre mit dem Zug nach Berlin morgen.', 'Ich fahre nach Berlin mit dem Zug morgen.'], correctIndex: 1, explanation: 'Temporal (morgen) → Modal (mit dem Zug) → Lokal (nach Berlin).' },
      { type: 'build', english: 'She worked calmly at home yesterday.', tokens: ['Sie', 'hat', 'gestern', 'ruhig', 'zu', 'Hause', 'gearbeitet.'], answer: 'Sie hat gestern ruhig zu Hause gearbeitet.', explanation: 'Temporal (gestern) → Modal (ruhig) → Lokal (zu Hause).' },
      { type: 'choice', prompt: 'In "Er hat schneller geantwortet als erwartet", where is "als erwartet" placed?', options: ['Vorfeld', 'Mittelfeld', 'Nachfeld', 'Linke Satzklammer'], correctIndex: 2, explanation: 'Comparisons after the final participle sit in the Nachfeld.' }
    ]
  },
  {
    id: 'de-l47',
    unit: 'Unit 12 · Professional & Cultural B2',
    level: 'B2',
    title: 'Media, News & Academic German',
    subtitle: 'Navigate headlines, charts, reports, and evidence-based discussion',
    durationMin: 7,
    concepts: [
      {
        heading: 'Reading German Journalism & Describing Data',
        body: 'German news and reports rely on crisp data verbs: steigen / zunehmen (rise), sinken / zurückgehen (fall), stagnieren (stagnate), sich verdoppeln (double), laut einer Umfrage (according to a survey), im Vergleich zum Vorjahr (compared to the previous year).',
        tip: 'Note the prepositions with numbers: um 5 Prozent steigen (rise BY 5%) vs. auf 20 Prozent steigen (rise TO 20%).',
        examples: [
          { target: 'Laut einer aktuellen Studie ist der Anteil erneuerbarer Energien um zwölf Prozent gestiegen.', english: 'According to a recent study, the share of renewable energy rose by twelve percent.' },
          { target: 'Im Vergleich zum Vorjahr gingen die Emissionen deutlich zurück.', english: 'Compared to the previous year, emissions declined noticeably.' },
          { target: 'Aus der Grafik geht hervor, dass der Trend anhält.', english: 'The chart shows that the trend is continuing.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Die Zahl der Fahrgäste ist ___ acht Prozent gestiegen. (by)', translation: 'The number of passengers rose by eight percent.', answer: 'um', hint: 'by X percent', explanation: 'um indicates the amount of change; auf indicates the new total.' },
      { type: 'choice', prompt: 'What does "Aus dem Bericht geht hervor, dass..." mean?', options: ['The report hides that...', 'It emerges from the report that...', 'The report criticizes that...', 'The report predicts that...'], correctIndex: 1, explanation: 'hervorgehen aus = to emerge / be evident from.' },
      { type: 'build', english: 'According to the survey, most people agree.', tokens: ['Laut', 'der', 'Umfrage', 'stimmen', 'die', 'meisten', 'Menschen', 'zu.'], answer: 'Laut der Umfrage stimmen die meisten Menschen zu.', explanation: 'Laut + dative/genitive introduces a source.' }
    ]
  },
  {
    id: 'de-l48',
    unit: 'Unit 12 · Professional & Cultural B2',
    level: 'B2',
    title: 'DACH Regional Nuances: Germany, Austria & Switzerland',
    subtitle: 'Recognize authentic vocabulary and greetings across Berlin, Vienna, and Zurich',
    durationMin: 7,
    concepts: [
      {
        heading: 'One Pluricentric Language, Three Rich Standards',
        body: 'German is a pluricentric language with three official standard varieties: Bundesdeutsch (DE), Österreichisches Deutsch (AT), and Schweizer Hochdeutsch (CH). Everyday food, greetings, and calendar words vary delightfully: Brötchen (DE) / Semmel (AT) / Brötli (CH); Kartoffel (DE) / Erdapfel (AT); Fahrrad (DE/AT) / Velo (CH); Januar (DE/CH) / Jänner (AT).',
        tip: 'In Switzerland, "ß" is replaced by "ss" (Strasse, Gruss), and "Grüezi" is the warm standard greeting!',
        examples: [
          { target: 'In Wien bestellt man im Sommer gern einen Eiskaffee und eine Semmel.', english: 'In Vienna in summer people gladly order an iced coffee and a bread roll.' },
          { target: 'In Zürich fahren viele Pendler mit dem Velo zum Bahnhof.', english: 'In Zurich many commuters ride their bike to the train station.' },
          { target: 'In Hamburg grüßt man zu jeder Tageszeit freundlich mit „Moin!“', english: 'In Hamburg people greet you warmly at any time of day with "Moin!"' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'What is a "Velo" in Swiss Standard German?', options: ['A train', 'A bicycle', 'A bakery', 'A mountain pass'], correctIndex: 1, explanation: 'das Velo is the standard Swiss word for Fahrrad (bicycle).' },
      { type: 'choice', prompt: 'Which month is "Jänner" in Austrian Standard German?', options: ['June', 'July', 'January', 'February'], correctIndex: 2, explanation: 'Jänner is official Austrian Standard German for Januar.' },
      { type: 'cloze', sentence: 'In der Schweiz schreibt man „Straße“ immer ohne ß, also ___.', translation: 'In Switzerland one always writes "Straße" without ß, so Strasse.', answer: 'Strasse', hint: 'Swiss spelling without ß', explanation: 'Swiss Standard German replaces ß with ss.' }
    ]
  }
];

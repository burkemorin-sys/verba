import { Lesson } from '../../types';

export const germanC1ExtraLessons: Lesson[] = [
  {
    id: 'de-l49',
    unit: 'Unit 13 · Precision & Reporting (C1)',
    level: 'C1',
    title: 'Konjunktiv I: Neutral Indirect Speech',
    subtitle: 'Report statements in journalism, law, and scholarship without endorsing them',
    durationMin: 8,
    concepts: [
      {
        heading: 'Journalistic Distance via Konjunktiv I',
        body: 'German news, court reports, and academic summaries use Konjunktiv I to show that a claim belongs to the speaker being quoted, not the writer. Form it from the infinitive stem + -e (er sage, sie habe, es gebe, man könne); sein is irregular (er sei, sie seien). Past indirect speech uses habe/sei + Partizip II.',
        tip: 'Notice how dropping "dass" keeps sentences crisp: Die Ministerin betonte, der Plan sei realistisch.',
        examples: [
          { target: 'Der Sprecher erklärte, die Verhandlungen seien auf gutem Weg.', english: 'The spokesperson stated that the negotiations were on a good track.' },
          { target: 'Die Ärztin betonte, eine frühe Diagnose rette Leben.', english: 'The doctor emphasized that an early diagnosis saves lives.' },
          { target: 'Laut Zeugen habe der Fahrer rechtzeitig gebremst.', english: 'According to witnesses, the driver braked in time.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Die Autorin sagte, ihr neuer Roman ___ im Herbst. (erscheinen, Konj. I)', translation: 'The author said her new novel would appear in autumn.', answer: 'erscheine', hint: 'infinitive stem + -e', explanation: '3sg Konjunktiv I of erscheinen is erscheine.' },
      { type: 'choice', prompt: 'Complete in Konjunktiv I past: "Er gab an, er ___ den Brief nie erhalten."', options: ['hat', 'habe', 'hatte', 'hätten'], correctIndex: 1, explanation: '3sg Konjunktiv I of haben is habe.' },
      { type: 'build', english: 'The mayor said the city was well prepared.', tokens: ['Der', 'Bürgermeister', 'sagte,', 'die', 'Stadt', 'sei', 'gut', 'vorbereitet.'], answer: 'Der Bürgermeister sagte, die Stadt sei gut vorbereitet.', explanation: '3sg Konjunktiv I of sein is sei.' },
      { type: 'choice', prompt: 'Which form is 3sg Konjunktiv I of "wissen"?', options: ['weiß', 'wisse', 'wusste', 'wüsste'], correctIndex: 1, explanation: 'Konjunktiv I always uses the infinitive stem wiss- + -e → wisse.' }
    ]
  },
  {
    id: 'de-l50',
    unit: 'Unit 13 · Precision & Reporting (C1)',
    level: 'C1',
    title: 'Konjunktiv I Fallback Rules (Ersatzformen)',
    subtitle: 'Switch seamlessly to Konjunktiv II whenever Konjunktiv I coincides with Indicative',
    durationMin: 8,
    concepts: [
      {
        heading: 'The Ersatzform Cascade',
        body: 'Whenever a Konjunktiv I form looks identical to the present indicative (most commonly 1sg and 3pl: sie haben, sie kommen), formal German automatically shifts to Konjunktiv II (sie hätten, sie kämen). If Konjunktiv II also matches the Präteritum (regular verbs like sie sagten), use würden + Infinitiv.',
        tip: 'Rule of thumb: Konj. I → if identical to Indikativ, Konj. II → if identical to Präteritum, würde + Inf.',
        examples: [
          { target: 'Die Forscher erklärten, sie hätten neue Messwerte vorgelegt.', english: 'The researchers stated they had presented new measurements.', note: 'haben (Ind.) → hätten (Konj. II)' },
          { target: 'Die Zeugen berichteten, sie kämen gerade aus dem Bahnhof.', english: 'The witnesses reported they were just coming out of the station.', note: 'kommen → kämen' },
          { target: 'Die Veranstalter betonten, sie würden die Sicherheitsregeln prüfen.', english: 'The organizers emphasized they would review the safety rules.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Replace indicative "sie haben" in formal indirect speech: "Sie behaupteten, sie ___ nichts gesehen."', options: ['haben', 'hätten', 'hatten', 'habe'], correctIndex: 1, explanation: '3pl Konj. I "haben" equals Indicative, so it shifts to Konj. II "hätten".' },
      { type: 'cloze', sentence: 'Die Anwohner sagten, sie ___ mit dem Kompromiss leben. (können, 3pl fallback)', translation: 'The residents said they could live with the compromise.', answer: 'könnten', hint: '3pl fallback of können', explanation: '3pl Konj. I "können" matches Indicative → fallback könnten.' },
      { type: 'choice', prompt: 'Why does "Die Firmen erklärten, sie würden bald investieren" use "würden"?', options: ['Because investierten matches Präteritum', 'Because werden is irregular', 'Because it is a wish', 'Because firms are plural'], correctIndex: 0, explanation: 'Both Konj. I (investieren) and Konj. II (investierten) match indicative/Präteritum, triggering würde + Inf.' },
      { type: 'cloze', sentence: 'Die Zeugen gaben an, sie ___ den Mann nicht gekannt. (haben, 3pl fallback)', translation: 'The witnesses stated they had not known the man.', answer: 'hätten', hint: 'Konj. II fallback for 3pl haben', explanation: '3pl Konj. I haben equals Indicative → fallback hätten.' }
    ]
  },
  {
    id: 'de-l51',
    unit: 'Unit 13 · Precision & Reporting (C1)',
    level: 'C1',
    title: 'Nuanced Modal Particles & Pragmatic Tone',
    subtitle: 'Wield etwa, bloß, wohl, ruhig, eigentlich, and ohnehin with native precision',
    durationMin: 7,
    concepts: [
      {
        heading: 'Subtle Attitude Markers in C1 Speech',
        body: 'Beyond basic doch/mal, C1 speakers use fine-grained particles: wohl (supposition/concession: "Das stimmt wohl"), ruhig (generous permission: "Nimm dir ruhig noch Kaffee"), bloß/nur (urgent warning or bewildered question: "Wo habe ich bloß meine Brille gelassen?"), etwa (incredulous question), and ohnehin/sowieso (anyway).',
        tip: 'Stressed vs. unstressed matters: unstressed "ruhig" = "feel free to", stressed "ruhig" = "quietly".',
        examples: [
          { target: 'Du kannst dir ruhig noch etwas Zeit lassen.', english: 'Feel free to take a bit more time.' },
          { target: 'Er hat den Termin wohl schlicht vergessen.', english: 'He presumably simply forgot the appointment.' },
          { target: 'Vergiss bloß deinen Reisepass nicht!', english: 'Whatever you do, don’t forget your passport!' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Lass dir ___ Zeit, es eilt überhaupt nicht.', translation: 'Feel free to take your time, there is no rush at all.', answer: 'ruhig', hint: 'reassuring permission particle', explanation: 'Unstressed ruhig gives warm permission ("feel free to").' },
      { type: 'choice', prompt: 'What does "wohl" convey in "Sie wird den Zug wohl noch erreicht haben"?', options: ['Certainty', 'Reasonable assumption / probably', 'Anger', 'Regret'], correctIndex: 1, explanation: 'Epistemic wohl expresses a plausible assumption.' },
      { type: 'choice', prompt: 'Which particle adds urgent emphasis to "Pass ___ auf der glatten Treppe auf!"?', options: ['bloß', 'etwa', 'denn', 'halt'], correctIndex: 0, explanation: 'bloß (or ja) intensifies a warning in an imperative.' }
    ]
  },
  {
    id: 'de-l52',
    unit: 'Unit 13 · Precision & Reporting (C1)',
    level: 'C1',
    title: 'Advanced Funktionsverbgefüge: Law, Policy & Economics',
    subtitle: 'Command high-register collocations like zum Ausdruck bringen and außer Kraft setzen',
    durationMin: 8,
    concepts: [
      {
        heading: 'Precision Collocations in Institutional German',
        body: 'In policy, legal, and corporate German, Funktionsverbgefüge distinguish causation (in Gang setzen = set in motion), state (in Gang sein = be underway), and termination (außer Kraft setzen = repeal/suspend). Key C1 pairs: zum Ausdruck bringen (express), in Anspruch nehmen (make use of / take up), zur Sprache bringen (bring up), aufs Spiel setzen (put at risk).',
        tip: 'Notice active vs. passive pairs: zur Verfügung stellen (make available) vs. zur Verfügung stehen (be available).',
        examples: [
          { target: 'Die Verhandlungen nahmen mehrere Wochen in Anspruch.', english: 'The negotiations took up several weeks.' },
          { target: 'Sie brachte ihre Bedenken klar zum Ausdruck.', english: 'She clearly expressed her concerns.' },
          { target: 'Niemand möchte das mühsam aufgebaute Vertrauen aufs Spiel setzen.', english: 'Nobody wants to jeopardize the hard-won trust.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Das Projekt hat deutlich mehr Mittel in ___ genommen als geplant.', translation: 'The project took up significantly more resources than planned.', answer: 'Anspruch', hint: 'in ... nehmen', explanation: 'etwas in Anspruch nehmen = to claim / take up / make use of.' },
      { type: 'choice', prompt: 'Which phrase means "to bring a topic up for discussion"?', options: ['zur Sprache bringen', 'in Kraft treten', 'aufs Spiel setzen', 'in Gang kommen'], correctIndex: 0, explanation: 'etwas zur Sprache bringen = to raise/broach a subject.' },
      { type: 'build', english: 'We do not want to put our reputation at risk.', tokens: ['Wir', 'wollen', 'unseren', 'Ruf', 'nicht', 'aufs', 'Spiel', 'setzen.'], answer: 'Wir wollen unseren Ruf nicht aufs Spiel setzen.', explanation: 'etwas aufs Spiel setzen = to put at stake/risk.' },
      { type: 'cloze', sentence: 'Sie brachte ihre Anerkennung klar zum ___.', translation: 'She clearly expressed her appreciation.', answer: 'Ausdruck', hint: 'zum ... bringen', explanation: 'etwas zum Ausdruck bringen = express.' }
    ]
  },
  {
    id: 'de-l53',
    unit: 'Unit 14 · Dense Prose & Cohesion (C1)',
    level: 'C1',
    title: 'Complex Participial Phrases & De-Nominalizing Prose',
    subtitle: 'Read long German academic sentences effortlessly and rewrite them for clarity',
    durationMin: 8,
    concepts: [
      {
        heading: 'Mastering Nested Pre-Nominal Modifiers',
        body: 'C1 texts frequently stack prepositional phrases, adverbs, and participles between an article and its noun ("die von unabhängigen Fachleuten seit Monaten geforderte Reform"). Skilled writers know both how to parse these instantly and when to unpack them into clear relative clauses for spoken presentations.',
        tip: 'Bracket trick: find the article, jump to the capitalized noun, then read backward from the participle!',
        examples: [
          { target: 'Die unter großem Zeitdruck erarbeitete Vorlage bedarf noch kleiner Korrekturen.', english: 'The draft prepared under heavy time pressure still requires minor corrections.' },
          { target: 'Ein nicht zu unterschätzender Faktor ist die demografische Entwicklung.', english: 'A factor not to be underestimated is demographic change.' },
          { target: 'Der für alle Beteiligten überraschend ausgefallene Beschluss sorgte für Diskussionen.', english: 'The ruling that turned out surprisingly for everyone involved sparked discussions.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Which relative clause matches "die seit langem geplante Erweiterung"?', options: ['die Erweiterung, die seit langem plant', 'die Erweiterung, die seit langem geplant wird/ist', 'die Erweiterung, die bald planen wird', 'die Erweiterung, die niemand plant'], correctIndex: 1, explanation: 'Partizip II geplante corresponds to a passive relative clause.' },
      { type: 'cloze', sentence: 'Das ist ein nicht zu ___ Risiko. (unterschätzen, Gerundivum)', translation: 'That is a risk not to be underestimated.', answer: 'unterschätzendes', hint: 'Partizip I + neuter -es', explanation: 'Gerundivum (zu + Partizip I) before neuter ein Risiko → unterschätzendes.' },
      { type: 'choice', prompt: 'In "der von der Jury einstimmig ausgezeichnete Film", who gave the award?', options: ['The film', 'The jury', 'The audience', 'The director'], correctIndex: 1, explanation: 'von der Jury is the passive agent inside the participial attribute.' }
    ]
  },
  {
    id: 'de-l54',
    unit: 'Unit 14 · Dense Prose & Cohesion (C1)',
    level: 'C1',
    title: 'High-Register Prepositions: Anhand, Infolge, Ungeachtet & Zwecks',
    subtitle: 'Replace wordy clauses with crisp genitive prepositions in reports and essays',
    durationMin: 7,
    concepts: [
      {
        heading: 'Precision Genitive Prepositions',
        body: 'Formal German features an expressive set of genitive prepositions: anhand (by means of / based on), infolge (as a consequence of), ungeachtet (regardless of / notwithstanding), zwecks (for the purpose of), angesichts (in view of), mittels (by means of), zugunsten (in favor of).',
        tip: 'Angesichts + Genitiv is one of the cleanest essay openers in C1 German!',
        examples: [
          { target: 'Anhand konkreter Fallbeispiele lässt sich das Prinzip leicht erklären.', english: 'Based on concrete case studies, the principle is easy to explain.' },
          { target: 'Angesichts der knappen Ressourcen müssen wir klare Prioritäten setzen.', english: 'In view of scarce resources, we must set clear priorities.' },
          { target: 'Ungeachtet früherer Zweifel erwies sich der Ansatz als äußerst wirksam.', english: 'Notwithstanding earlier doubts, the approach proved highly effective.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: '___ der steigenden Nachfrage wurde die Produktion ausgeweitet. (As a result of)', translation: 'As a result of rising demand, production was expanded.', answer: 'Infolge', hint: 'genitive preposition for consequence', explanation: 'Infolge + genitive expresses direct consequence.' },
      { type: 'choice', prompt: 'Which preposition means "in view of / given"?', options: ['zwecks', 'angesichts', 'mittels', 'ungeachtet'], correctIndex: 1, explanation: 'angesichts + genitive = in view of / in light of.' },
      { type: 'build', english: 'Based on the data we drew a conclusion.', tokens: ['Anhand', 'der', 'Daten', 'zogen', 'wir', 'ein', 'Fazit.'], answer: 'Anhand der Daten zogen wir ein Fazit.', explanation: 'Anhand + genitive plural der Daten.' },
      { type: 'cloze', sentence: '___ der knappen Ressourcen müssen wir Prioritäten setzen. (In view of)', translation: 'In view of scarce resources we must set priorities.', answer: 'Angesichts', hint: 'genitive preposition', explanation: 'Angesichts + genitive = in view of.' }
    ]
  },
  {
    id: 'de-l55',
    unit: 'Unit 14 · Dense Prose & Cohesion (C1)',
    level: 'C1',
    title: 'Hedging, Epistemic Stance & Academic Argumentation',
    subtitle: 'Qualify claims carefully without sounding vague or overconfident',
    durationMin: 7,
    concepts: [
      {
        heading: 'Nuanced Academic Stance',
        body: 'German academic prose avoids sweeping absolutes in favor of calibrated hedging: Es liegt nahe, dass... (it stands to reason), Vieles spricht dafür, dass... (much suggests that), Es bleibt abzuwarten, ob... (it remains to be seen whether), nur bedingt (only to a limited extent), keineswegs (by no means).',
        tip: 'Pair a concession ("Zwar...") with a sharp qualification ("dennoch / allerdings...") for balanced C1 essays.',
        examples: [
          { target: 'Vieles spricht dafür, dass sich dieser Trend weiter verstärkt.', english: 'Much suggests that this trend will strengthen further.' },
          { target: 'Diese Ergebnisse sind jedoch nur bedingt auf andere Regionen übertragbar.', english: 'However, these results are only partially transferable to other regions.' },
          { target: 'Es bleibt abzuwarten, inwieweit die Reform langfristig greift.', english: 'It remains to be seen to what extent the reform takes hold long-term.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Diese Annahme ist ___ belegt. (by no means)', translation: 'This assumption is by no means proven.', answer: 'keineswegs', hint: 'emphatic "by no means"', explanation: 'keineswegs is the crisp C1 equivalent of "by no means".' },
      { type: 'choice', prompt: 'What does "Es liegt nahe, dass..." mean?', options: ['It is impossible that...', 'It stands to reason / is plausible that...', 'It was disproven that...', 'It is forbidden that...'], correctIndex: 1, explanation: 'naheliegen = to be obvious / plausible / stand to reason.' },
      { type: 'choice', prompt: 'Which phrase means "only to a limited extent"?', options: ['nur bedingt', 'ohne Weiteres', 'durchaus', 'zwangsläufig'], correctIndex: 0, explanation: 'nur bedingt qualifies a claim ("only conditionally / to a limited extent").' }
    ]
  },
  {
    id: 'de-l56',
    unit: 'Unit 14 · Dense Prose & Cohesion (C1)',
    level: 'C1',
    title: 'Idiomatic Metaphors & Fixed Expressions (Redewendungen)',
    subtitle: 'Understand and deploy vivid German idioms naturally in conversation and commentary',
    durationMin: 7,
    concepts: [
      {
        heading: 'Living Metaphors in Everyday & Media German',
        body: 'German is rich in vivid idioms used across dinner tables and broadsheet editorials alike: etwas auf den Punkt bringen (hit the nail on the head / sum up crisply), über den Tellerrand schauen (think outside the box), ins kalte Wasser springen (jump in at the deep end), die Kirche im Dorf lassen (keep things in perspective), zwei Fliegen mit einer Klappe schlagen (kill two birds with one stone).',
        tip: 'Use idioms sparingly and naturally—one well-placed Redewendung signals C1 ease.',
        examples: [
          { target: 'Sie hat das Kernproblem in zwei Sätzen auf den Punkt gebracht.', english: 'She summed up the core problem crisply in two sentences.' },
          { target: 'Wer innovativ bleiben will, muss regelmäßig über den Tellerrand schauen.', english: 'Whoever wants to stay innovative must regularly look beyond their own horizon.' },
          { target: 'Lass mal die Kirche im Dorf — so dramatisch ist die Lage nicht.', english: 'Let’s keep things in perspective — the situation is not that dramatic.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'What does "über den Tellerrand schauen" literally and figuratively mean?', options: ['Look over the plate’s rim → think outside the box', 'Look at the clock → hurry up', 'Look out the window → daydream', 'Look under the table → search for clues'], correctIndex: 0, explanation: 'über den Tellerrand schauen = look beyond one’s own narrow horizon.' },
      { type: 'cloze', sentence: 'Mit dieser Lösung schlagen wir zwei Fliegen mit einer ___.', translation: 'With this solution we kill two birds with one stone.', answer: 'Klappe', hint: 'flyswatter', explanation: 'zwei Fliegen mit einer Klappe schlagen is the German equivalent.' },
      { type: 'choice', prompt: 'Which idiom means "to summarize something concisely and accurately"?', options: ['auf den Punkt bringen', 'aus der Reihe tanzen', 'ins Gras beißen', 'auf dem Schlauch stehen'], correctIndex: 0, explanation: 'etwas auf den Punkt bringen = get straight to the heart of it.' }
    ]
  },
  {
    id: 'de-l57',
    unit: 'Unit 15 · Discourse & DACH Mastery (C1)',
    level: 'C1',
    title: 'Text Cohesion & Correlates (Es, Daran, Dazu)',
    subtitle: 'Connect clauses smoothly using placeholder es, da-correlates, and lexical chains',
    durationMin: 7,
    concepts: [
      {
        heading: 'Correlates That Anchor Complex Sentences',
        body: 'Before a dass-clause or infinitive clause, German verbs with prepositions often require a da-correlate: "Ich achte darauf, dass...", "Es hängt davon ab, ob...", "Sie besteht darauf, ... zu ...". Placeholder "es" can anchor a subject clause ("Es freut mich, dass..."), but disappears if the clause moves to Position 1 ("Dass du kommst, freut mich").',
        tip: 'Drop placeholder "es" whenever the dass-clause leads the sentence!',
        examples: [
          { target: 'Es hängt maßgeblich davon ab, wie schnell wir reagieren.', english: 'It depends decisively on how quickly we react.' },
          { target: 'Wir achten streng darauf, alle Fristen einzuhalten.', english: 'We pay strict attention to meeting all deadlines.' },
          { target: 'Dass das Projekt gelang, überraschte selbst die Kritiker.', english: 'That the project succeeded surprised even the critics.', note: 'no placeholder es' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Sie besteht ___, den Vertrag persönlich zu prüfen. (bestehen auf)', translation: 'She insists on reviewing the contract personally.', answer: 'darauf', hint: 'da-correlate for auf', explanation: 'bestehen auf takes the correlate darauf before an infinitive clause.' },
      { type: 'choice', prompt: 'Which sentence correctly omits placeholder "es"?', options: ['Dass er rechtzeitig kam, es erleichterte uns alle.', 'Dass er rechtzeitig kam, erleichterte uns alle.', 'Es dass er rechtzeitig kam, erleichterte uns alle.', 'Dass er rechtzeitig kam, erleichterte es uns alle.'], correctIndex: 1, explanation: 'When the dass-clause occupies Position 1, placeholder es disappears.' },
      { type: 'build', english: 'It depends on whether everyone agrees.', tokens: ['Es', 'hängt', 'davon', 'ab,', 'ob', 'alle', 'zustimmen.'], answer: 'Es hängt davon ab, ob alle zustimmen.', explanation: 'abhängen von requires the correlate davon.' },
      { type: 'cloze', sentence: 'Es hängt maßgeblich ___ ab, wie das Team reagiert.', translation: 'It depends decisively on how the team reacts.', answer: 'davon', hint: 'correlate for abhängen von', explanation: 'abhängen von requires the correlate davon.' }
    ]
  },
  {
    id: 'de-l58',
    unit: 'Unit 15 · Discourse & DACH Mastery (C1)',
    level: 'C1',
    title: 'Irony, Understatement & Register Shifts',
    subtitle: 'Read between the lines in German commentary, praise, and diplomatic critique',
    durationMin: 7,
    concepts: [
      {
        heading: 'Litotes, Dry Wit & Calibration of Tone',
        body: 'German often expresses strong judgment through cool understatement (Litotes): "nicht uninteressant" (quite interesting), "ausbaufähig" (needs a lot of work!), "durchaus bemerkenswert" (genuinely impressive), "überschaubar" (tiny/modest). Shifting cleanly between colloquial, neutral, and elevated registers is a hallmark of C1 mastery.',
        tip: 'In German job reviews or feedback, "bemerkenswert" and "ausbaufähig" carry far more punch than they look!',
        examples: [
          { target: 'Das Ergebnis war, vorsichtig formuliert, noch ausbaufähig.', english: 'The result was, to put it cautiously, still in need of improvement.' },
          { target: 'Die Zahl der Besucher blieb leider recht überschaubar.', english: 'The number of visitors unfortunately remained rather modest.' },
          { target: 'Ihr Vortrag war keineswegs trocken, sondern ausgesprochen lebendig.', english: 'Her talk was by no means dry, but rather remarkably lively.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'A colleague calls your draft "noch etwas ausbaufähig". What do they diplomatically mean?', options: ['It is already finished.', 'It needs significant improvement.', 'It is too long.', 'It is brilliantly argued.'], correctIndex: 1, explanation: 'ausbaufähig ("capable of being expanded") is classic polite German understatement for "needs work".' },
      { type: 'cloze', sentence: 'Die Resonanz war, vorsichtig ___, eher zurückhaltend.', translation: 'The response was, to put it cautiously, rather reserved.', answer: 'formuliert', hint: 'phrased / formulated', explanation: '"vorsichtig formuliert" is a staple diplomatic hedge.' },
      { type: 'choice', prompt: 'What does "durchaus überzeugend" mean?', options: ['Not convincing at all', 'Quite / thoroughly convincing', 'Barely convincing', 'Accidentally convincing'], correctIndex: 1, explanation: 'durchaus means "thoroughly / quite / certainly".' }
    ]
  },
  {
    id: 'de-l59',
    unit: 'Unit 15 · Discourse & DACH Mastery (C1)',
    level: 'C1',
    title: 'Science, Policy & Technology Discourse',
    subtitle: 'Discuss research methodology, climate transitions, and digital ethics accurately',
    durationMin: 7,
    concepts: [
      {
        heading: 'Precision Vocabulary for Modern Discourse',
        body: 'German science and policy discussions build transparent compounds: die Energiewende (energy transition), der Datenschutz (data privacy), die Stichprobe (sample size), die Wechselwirkung (interaction/interplay), nachhaltig (sustainable), aussagekräftig (meaningful/statistically robust).',
        tip: 'Note "nachhaltig": originally a German forestry term coined in 1713 for sustainable timber yield!',
        examples: [
          { target: 'Eine größere Stichprobe liefert deutlich aussagekräftigere Ergebnisse.', english: 'A larger sample size yields significantly more robust results.' },
          { target: 'Der Datenschutz spielt bei medizinischen Anwendungen eine zentrale Rolle.', english: 'Data privacy plays a central role in medical applications.' },
          { target: 'Die Wechselwirkung zwischen Schlaf und Gedächtnis ist gut erforscht.', english: 'The interplay between sleep and memory is well researched.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Für eine ___ Studie braucht man eine repräsentative Stichprobe. (meaningful/robust)', translation: 'For a robust study one needs a representative sample.', answer: 'aussagekräftige', hint: 'aussagekräftig + -e', explanation: 'aussagekräftig means statistically or argumentatively meaningful.' },
      { type: 'choice', prompt: 'What does "die Wechselwirkung" mean in science and medicine?', options: ['Side effect', 'Interaction / reciprocal effect', 'Measurement error', 'Control group'], correctIndex: 1, explanation: 'Wechselwirkung literally means mutual/reciprocal effect (interaction).' },
      { type: 'build', english: 'Data privacy is strictly regulated in Europe.', tokens: ['Der', 'Datenschutz', 'ist', 'in', 'Europa', 'streng', 'geregelt.'], answer: 'Der Datenschutz ist in Europa streng geregelt.', explanation: 'Zustandspassiv ist streng geregelt.' }
    ]
  },
  {
    id: 'de-l60',
    unit: 'Unit 15 · Discourse & DACH Mastery (C1)',
    level: 'C1',
    title: 'Austrian & Swiss Standard Varieties (Austriazismen & Helvetismen)',
    subtitle: 'Navigate official vocabulary, grammar preferences, and cultural norms across DACH',
    durationMin: 7,
    concepts: [
      {
        heading: 'Beyond Everyday Food Words: Official DACH Standards',
        body: 'In Austria and Switzerland, standard written German includes distinct official terms and grammar preferences: Austria uses Matura (high-school diploma, DE: Abitur), Karenz (parental leave, DE: Elternzeit), heuer (this year), and Perfekt with sein for stehen/sitzen/liegen (ich bin gesessen). Switzerland uses Matura/Matur, parkieren (to park, DE: parken), allfällig (potential/any), and standardizes ss instead of ß.',
        tip: 'Recognizing these lets you read Der Standard (Vienna) and NZZ (Zurich) as effortlessly as Die Zeit (Hamburg).',
        examples: [
          { target: 'In Österreich legen Schülerinnen und Schüler am Ende des Gymnasiums die Matura ab.', english: 'In Austria students take the Matura exam at the end of secondary school.' },
          { target: 'In der Schweiz darf man auf diesem Platz nur zwei Stunden parkieren.', english: 'In Switzerland you may only park in this square for two hours.' },
          { target: 'Heuer fand das Musikfestival bereits zum dreißigsten Mal in Wien statt.', english: 'This year the music festival took place in Vienna for the thirtieth time.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'In Austrian Standard German, what does "heuer" mean?', options: ['Today', 'This year', 'Yesterday', 'Next month'], correctIndex: 1, explanation: 'heuer = in diesem Jahr (this year), standard across Austria and Bavaria.' },
      { type: 'choice', prompt: 'In Swiss Standard German, which verb means "to park a car"?', options: ['parken', 'parkieren', 'geparkt', 'einparkeln'], correctIndex: 1, explanation: 'Swiss Standard German uses -ieren verbs like parkieren, grillieren, kopieren.' },
      { type: 'cloze', sentence: 'In Österreich und Süddeutschland hört man oft: „Ich ___ lange im Zug gesessen.“ (sein)', translation: 'In Austria and southern Germany one often hears: "I sat on the train for a long time."', answer: 'bin', hint: 'southern Perfekt auxiliary for sitzen', explanation: 'Austria, Switzerland, and southern Germany use sein with sitzen, stehen, and liegen.' }
    ]
  }
];

export const germanC2ExtraLessons: Lesson[] = [
  {
    id: 'de-l61',
    unit: 'Unit 16 · Mastery & Rhetoric (C2)',
    level: 'C2',
    title: 'Literary & Essayistic Prose Style',
    subtitle: 'Craft rhythmic, evocative German sentences with cadence, inversion, and precision',
    durationMin: 8,
    concepts: [
      {
        heading: 'Rhythm, Periodic Sentences & Literary Economy',
        body: 'Masterful German prose balances the tension of the Satzklammer—holding the reader in suspense until the final verb—against crisp short sentences that land a point. Literary devices like apposition, participial framing, and preposed genitives ("des Rätsels Lösung") lend elegance without pomposity.',
        tip: 'Notice the dramatic punch of a preposed genitive: "Es war, genau besehen, des Rätsels Lösung."',
        examples: [
          { target: 'Kaum hatte sich der Morgennebel über dem Tal gelichtet, trat die alte Brücke hervor.', english: 'Scarcely had the morning mist lifted over the valley when the old bridge emerged.' },
          { target: 'Erst im Rückblick erschließt sich die volle Tragweite jener Entscheidung.', english: 'Only in hindsight does the full scope of that decision reveal itself.' },
          { target: 'Was zunächst wie ein bloßer Zufall anmutete, erwies sich als Wendepunkt.', english: 'What at first seemed like mere coincidence proved to be a turning point.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Was auf den ersten Blick schlicht ___, birgt bei näherem Hinsehen große Tiefe. (anmuten, Prät.)', translation: 'What at first glance seemed simple holds great depth upon closer inspection.', answer: 'anmutete', hint: 'anmuten = seem/appear (literary)', explanation: 'anmuten is a classic literary verb for "seem / strike one as".' },
      { type: 'choice', prompt: 'What does "die volle Tragweite einer Entscheidung" mean?', options: ['The financial cost', 'The full scope / far-reaching implications', 'The legal signature', 'The initial draft'], correctIndex: 1, explanation: 'Tragweite = reach, scope, far-reaching significance.' },
      { type: 'choice', prompt: 'Which opener creates crisp literary inversion: "___ hatte er den Raum betreten, da verstummten alle."', options: ['Kaum', 'Weil', 'Obwohl', 'Während'], correctIndex: 0, explanation: 'Kaum + verb-first + da... = Scarcely had ... when ...' },
      { type: 'cloze', sentence: 'Erst im Rückblick erschließt sich die volle ___ jener Entscheidung.', translation: 'Only in hindsight does the full scope of that decision reveal itself.', answer: 'Tragweite', hint: 'scope / implications', explanation: 'die Tragweite = far-reaching scope.' }
    ]
  },
  {
    id: 'de-l62',
    unit: 'Unit 16 · Mastery & Rhetoric (C2)',
    level: 'C2',
    title: 'Classical & Contemporary German Rhetoric',
    subtitle: 'Structure persuasive speeches with antithesis, tricolon, and rhetorical concession',
    durationMin: 8,
    concepts: [
      {
        heading: 'Rhetorical Figures in Public German',
        body: 'From parliamentary debates to keynote essays, elevated German rhetoric relies on antithesis (nicht X, sondern Y), concession-and-pivot (wohl mag es zutreffen, dass ...; gleichwohl ...), and rhythmic triads (klar, verlässlich und zukunftsfähig).',
        tip: '"Gleichwohl" (nevertheless / even so) is a sleek C2 alternative to "trotzdem".',
        examples: [
          { target: 'Wohl mag dieser Weg unbequem sein; gleichwohl führt an ihm kein Weg vorbei.', english: 'This path may indeed be uncomfortable; nevertheless there is no getting around it.' },
          { target: 'Es geht nicht um kurzfristige Kosmetik, sondern um strukturelle Erneuerung.', english: 'It is not about short-term cosmetics, but about structural renewal.' },
          { target: 'Wer heute zögert, überlässt die Gestaltung der Zukunft dem Zufall.', english: 'Whoever hesitates today leaves the shaping of the future to chance.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Die Hürden sind beträchtlich; ___ lohnt sich das Vorhaben. (nevertheless, elevated)', translation: 'The hurdles are considerable; nevertheless the undertaking is worthwhile.', answer: 'gleichwohl', hint: 'elevated synonym of dennoch', explanation: 'gleichwohl is an elevated concessive adverb.' },
      { type: 'choice', prompt: 'What does "an etwas führt kein Weg vorbei" express?', options: ['Something is completely optional', 'Something is unavoidable / indispensable', 'Something is lost', 'Something is outdated'], correctIndex: 1, explanation: 'Literally "no path leads past it" → unavoidable.' },
      { type: 'build', english: 'Whoever wants trust must speak openly.', tokens: ['Wer', 'Vertrauen', 'will,', 'muss', 'offen', 'sprechen.'], answer: 'Wer Vertrauen will, muss offen sprechen.', explanation: 'Generalizing wer-clauses give aphoristic rhetorical force.' }
    ]
  },
  {
    id: 'de-l63',
    unit: 'Unit 16 · Mastery & Rhetoric (C2)',
    level: 'C2',
    title: 'Legal, Constitutional & Administrative Precision',
    subtitle: 'Decode Amtsdeutsch (gemäß, vorbehaltlich, unbeschadet) and translate it into clear German',
    durationMin: 8,
    concepts: [
      {
        heading: 'Navigating Contracts, Statutes & Official Notices',
        body: 'German legal and administrative texts prize exactness: gemäß (§ 5) = pursuant to, vorbehaltlich (+ Gen.) = subject to, unbeschadet (+ Gen.) = without prejudice to, soweit nichts anderes vereinbart ist = unless otherwise agreed, in Ermangelung (+ Gen.) = in the absence of, unverzüglich = without undue delay.',
        tip: 'In German law (§ 121 BGB), "unverzüglich" specifically means "ohne schuldhaftes Zögern" (without culpable delay), not merely "fast".',
        examples: [
          { target: 'Gemäß Absatz zwei ist der Antrag unverzüglich schriftlich einzureichen.', english: 'Pursuant to paragraph two, the application must be submitted in writing without undue delay.' },
          { target: 'Die Zusage gilt vorbehaltlich der Zustimmung des Aufsichtsrats.', english: 'The commitment applies subject to the approval of the supervisory board.' },
          { target: 'Unbeschadet weiterer Ansprüche bleibt die Kündigung wirksam.', english: 'Without prejudice to further claims, the termination remains effective.' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Der Vertrag tritt ___ der behördlichen Genehmigung in Kraft. (subject to)', translation: 'The contract enters into force subject to regulatory approval.', answer: 'vorbehaltlich', hint: 'subject to (+ genitive)', explanation: 'vorbehaltlich + genitive marks a legal condition/reservation.' },
      { type: 'choice', prompt: 'What does "unbeschadet + Genitiv" mean in a contract?', options: ['Canceled by', 'Without prejudice to / unaffected by', 'In violation of', 'After expiration of'], correctIndex: 1, explanation: 'unbeschadet means "without prejudice to".' },
      { type: 'choice', prompt: 'What is the precise legal meaning of "unverzüglich"?', options: ['Within 30 days', 'Without culpable/undue delay', 'At the end of the quarter', 'Optionally'], correctIndex: 1, explanation: 'German legal terminology defines unverzüglich as "ohne schuldhaftes Zögern".' }
    ]
  },
  {
    id: 'de-l64',
    unit: 'Unit 16 · Mastery & Rhetoric (C2)',
    level: 'C2',
    title: 'Nuances of Aspect, Aktionsart & Prefix Semantics',
    subtitle: 'Distinguish fine shades of meaning across separable/inseparable pairs like umfahren & übersetzen',
    durationMin: 8,
    concepts: [
      {
        heading: 'Stress Changes Everything: Dual-Prefix Verbs',
        body: 'Prefixes like durch-, über-, um-, unter-, and wieder- can be EITHER separable (stressed, literal/physical) OR inseparable (unstressed, figurative/holistic)! Classic pairs: UMfahren (run over!) vs. umFAHREN (drive around!); ÜBERsetzen (ferry across) vs. überSETZEN (translate); DURCHschauen (look through a window) vs. durchSCHAUEN (see through a trick).',
        tip: 'In Perfekt, separable adds -ge- (umgefahren = run over); inseparable drops -ge- (umfahren = driven around)!',
        examples: [
          { target: 'Zum Glück konnte er das Hindernis rechtzeitig umfahren.', english: 'Fortunately he was able to drive around the obstacle in time.', note: 'inseparable: umFAHREN' },
          { target: 'Sie hat seinen Trick sofort durchschaut.', english: 'She saw right through his trick immediately.', note: 'inseparable: durchSCHAUEN' },
          { target: 'Die Fähre hat die Wanderer ans andere Ufer übergesetzt.', english: 'The ferry carried the hikers across to the other bank.', note: 'separable: ÜBERsetzen' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Which sentence means "He drove around the traffic jam" (NOT ran over it)?', options: ['Er hat den Stau umgefahren.', 'Er hat den Stau umfahren.', 'Er ist den Stau umgefahren.', 'Er fuhr den Stau um.'], correctIndex: 1, explanation: 'Inseparable umFAHREN (no ge-) means "drive around".' },
      { type: 'cloze', sentence: 'Sie hat das gesamte Gedicht ins Deutsche ___. (übersetzen, inseparable)', translation: 'She translated the entire poem into German.', answer: 'übersetzt', hint: 'no -ge- for translate', explanation: 'Inseparable überSETZEN (translate) takes no ge- → übersetzt.' },
      { type: 'choice', prompt: 'What does "einen Plan durchkreuzen" mean?', options: ['To cross out a line', 'To thwart / foil a plan', 'To cruise across', 'To approve a plan'], correctIndex: 1, explanation: 'Inseparable durchKREUZEN means to thwart or foil.' },
      { type: 'cloze', sentence: 'Zum Glück konnte er das Hindernis rechtzeitig ___. (drive around)', translation: 'Fortunately he could drive around the obstacle in time.', answer: 'umfahren', hint: 'inseparable umFAHREN', explanation: 'Inseparable umFAHREN means drive around.' }
    ]
  },
  {
    id: 'de-l65',
    unit: 'Unit 17 · Literature, Philosophy & Idiom (C2)',
    level: 'C2',
    title: 'Rare & Elevated Konjunktiv II Forms',
    subtitle: 'Recognize literary strong subjunctives (stünde, hülfe, gewönne, böte) in essays and novels',
    durationMin: 7,
    concepts: [
      {
        heading: 'Reading Classical & Broadsheet Konjunktiv II',
        body: 'While spoken German uses würde + infinitive for most verbs, broadsheet newspapers (FAZ, Die Zeit, NZZ) and literature still savor direct strong Konjunktiv II forms: böte (bieten), zöge (ziehen), läge (liegen), schiene (scheinen), erwiese (erweisen), stünde (stehen), gewönne (gewinnen), hülfe (helfen).',
        tip: 'You rarely need to speak "hülfe", but recognizing "böte / läge / stünde / zöge" makes C2 reading effortless!',
        examples: [
          { target: 'Dies böte der Stadt eine historische Gelegenheit zur Umgestaltung.', english: 'This would offer the city a historic opportunity for transformation.' },
          { target: 'Es stünde uns gut zu Gesicht, die Kritik ernsthaft zu prüfen.', english: 'It would reflect well on us to examine the criticism seriously.' },
          { target: 'Zöge man alle Nebenkosten ab, bliebe kaum ein Gewinn übrig.', english: 'If one deducted all ancillary costs, hardly any profit would remain.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: '"böte" is the elevated Konjunktiv II of which verb?', options: ['bitten', 'bieten', 'beten', 'bauen'], correctIndex: 1, explanation: 'bieten → bot → böte ("would offer").' },
      { type: 'cloze', sentence: 'Das ___ nahe, wenn man die Zahlen genau vergleicht. (liegen, Konj. II)', translation: 'That would be plausible if one compares the figures closely.', answer: 'läge', hint: 'liegen → lag → ...', explanation: 'liegen forms direct Konjunktiv II läge.' },
      { type: 'choice', prompt: 'What does "Es stünde ihm gut zu Gesicht" idiomatically mean?', options: ['It would look good on his face literally', 'It would do him credit / become him well', 'He would stand up', 'He would refuse'], correctIndex: 1, explanation: 'jemandem gut zu Gesicht stehen = to reflect well on someone.' }
    ]
  },
  {
    id: 'de-l66',
    unit: 'Unit 17 · Literature, Philosophy & Idiom (C2)',
    level: 'C2',
    title: 'Philosophical & Critical Discourse (Geisteswissenschaften)',
    subtitle: 'Engage with German intellectual concepts: Weltanschauung, Aufklärung, Zeitgeist, Spannungsfeld',
    durationMin: 8,
    concepts: [
      {
        heading: 'The Vocabulary of German Thought',
        body: 'German humanities excel at naming subtle tensions and conceptual frameworks: das Spannungsfeld (field of tension), die Wechselbeziehung (reciprocal relationship), der Erkenntnisgewinn (gain in insight), die Deutungshoheit (interpretive authority), im Hinblick auf (with regard to), konstitutiv (constitutive).',
        tip: '"Im Spannungsfeld zwischen X und Y" is a cornerstone phrase in German essays and lectures.',
        examples: [
          { target: 'Die Debatte bewegt sich im Spannungsfeld zwischen Freiheit und Sicherheit.', english: 'The debate moves within the tension between freedom and security.' },
          { target: 'Ohne historische Kontextualisierung bleibt der Erkenntnisgewinn begrenzt.', english: 'Without historical contextualization, the gain in insight remains limited.' },
          { target: 'Wem gehört im digitalen Zeitalter eigentlich die Deutungshoheit?', english: 'Who actually holds interpretive authority in the digital age?' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'Die Reform steht im ___ zwischen Effizienz und sozialer Gerechtigkeit.', translation: 'The reform stands in the field of tension between efficiency and social justice.', answer: 'Spannungsfeld', hint: 'field of tension', explanation: 'Spannungsfeld captures competing values in tension.' },
      { type: 'choice', prompt: 'What does "die Deutungshoheit" mean?', options: ['Freedom of speech', 'Interpretive authority / control over the narrative', 'Language barrier', 'Translation accuracy'], correctIndex: 1, explanation: 'Deutung (interpretation) + Hoheit (sovereignty/authority).' },
      { type: 'choice', prompt: 'Which phrase means "with regard to / concerning"?', options: ['im Hinblick auf', 'im Gegensatz zu', 'an Stelle von', 'in Ermangelung'], correctIndex: 0, explanation: 'im Hinblick auf + accusative = with regard to.' }
    ]
  },
  {
    id: 'de-l67',
    unit: 'Unit 17 · Literature, Philosophy & Idiom (C2)',
    level: 'C2',
    title: 'Proverbial Wisdom, Allusions & Cultural Literacy',
    subtitle: 'Recognize classic German proverbs, Goethe/Schiller echoes, and everyday aphorisms',
    durationMin: 7,
    concepts: [
      {
        heading: 'Sprichwörter & Geflügelte Worte',
        body: 'Cultural fluency at C2 means catching classic proverbs and literary echoes: Aller Anfang ist schwer (Every beginning is hard), Übung macht den Meister (Practice makes perfect), Wer rastet, der rostet (If you rest, you rust), Der Teufel steckt im Detail (The devil is in the details), and Goethe’s "des Pudels Kern" (the heart of the matter, from Faust).',
        tip: 'Dropping "des Pudels Kern" in a thoughtful conversation delights native speakers!',
        examples: [
          { target: 'Genau darin liegt des Pudels Kern.', english: 'Right therein lies the heart of the matter. (Goethe, Faust)' },
          { target: 'Man soll den Tag nicht vor dem Abend loben.', english: 'Don’t count your chickens before they hatch (lit. don’t praise the day before evening).' },
          { target: 'In der Kürze liegt die Würze.', english: 'Brevity is the soul of wit (lit. spice lies in brevity).' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'What does "des Pudels Kern" (from Goethe’s Faust) mean?', options: ['A stubborn dog', 'The hidden core / heart of the matter', 'A lucky coincidence', 'An empty promise'], correctIndex: 1, explanation: 'In Faust, Mephistopheles emerges from a poodle; "des Pudels Kern" means the true essence.' },
      { type: 'cloze', sentence: 'In der ___ liegt die Würze.', translation: 'Brevity is the soul of wit.', answer: 'Kürze', hint: 'brevity', explanation: 'In der Kürze liegt die Würze praises concise expression.' },
      { type: 'choice', prompt: 'Which proverb warns against celebrating too early?', options: ['Man soll den Tag nicht vor dem Abend loben.', 'Morgenstund hat Gold im Mund.', 'Viele Köche verderben den Brei.', 'Wer A sagt, muss auch B sagen.'], correctIndex: 0, explanation: 'Don’t praise the day before evening = don’t celebrate prematurely.' }
    ]
  },
  {
    id: 'de-l68',
    unit: 'Unit 17 · Literature, Philosophy & Idiom (C2)',
    level: 'C2',
    title: 'Fast Spoken German, Ellipsis & Colloquial Pragmatics',
    subtitle: 'Follow rapid native speech: contractions, dropped endings, and conversational rhythm',
    durationMin: 7,
    concepts: [
      {
        heading: 'How Real People Actually Speak at Full Speed',
        body: 'In natural rapid speech, Germans routinely contract articles and pronouns: einen → ’nen ("Hast du ’nen Stift?"), eine → ’ne, es → ’s ("Wie geht’s?"), ich habe → ich hab, gehen wir → geh’n wir, nichts → nix, nicht wahr → ne? / gell? (south) / oder? (CH). Recognizing these bridges the gap between textbook and street.',
        tip: 'Notice regional tag questions: "ne?" (north/central), "gell?" (Bavaria/Austria/Swabia), "oder?" (Switzerland).',
        examples: [
          { target: 'Hast du mal ’nen Moment Zeit? Ich hab ’ne kurze Frage.', english: 'Got a quick moment? I have a brief question.' },
          { target: 'Das Wetter heute ist echt der Hammer, oder?', english: 'The weather today is seriously awesome, right?' },
          { target: 'Na ja, schwamm drüber — Hauptsache, es hat am Ende geklappt.', english: 'Oh well, water under the bridge — main thing is it worked out in the end.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'In spoken German, what is "’nen" short for in "Ich brauch ’nen Kaffee"?', options: ['ein', 'eine', 'einen', 'einem'], correctIndex: 2, explanation: '’nen is the colloquial contraction of masculine accusative einen.' },
      { type: 'choice', prompt: 'What does "Schwamm drüber!" mean?', options: ['Clean the table!', 'Let bygones be bygones / forget about it!', 'Watch out!', 'Wait a second!'], correctIndex: 1, explanation: 'Literally "sponge over it" → wipe the slate clean / water under the bridge.' },
      { type: 'cloze', sentence: 'In Bayern und Österreich hört man am Satzende oft das freundliche „___?“ (right?)', translation: 'In Bavaria and Austria one often hears the friendly "gell?" at the end of a sentence.', answer: 'gell', hint: 'southern German/Austrian tag question', explanation: 'gell? is the warm southern tag question equivalent to "right? / isn’t it?".' }
    ]
  },
  {
    id: 'de-l69',
    unit: 'Unit 18 · Executive & Native Synthesis (C2)',
    level: 'C2',
    title: 'Subtlety in Humor, Satire & Polemic',
    subtitle: 'Catch deadpan German Kabarett wit, wordplay, and pointed editorial satire',
    durationMin: 7,
    concepts: [
      {
        heading: 'Deadpan Irony & Wordplay in German Culture',
        body: 'German satire (Kabarett, Feuilleton) thrives on deadpan exaggeration, bureaucratic parody, and crisp compound puns: "verschlimmbessern" (make something worse while trying to improve it), "Erbsenzählerei" (nitpicking / bean-counting), "Schadenfreude", and ironic modal particles ("Na, das hat ja wunderbar geklappt!").',
        tip: 'Stressed "ja" + deadpan tone flips praise into dry sarcasm instantly!',
        examples: [
          { target: 'Mit dem letzten Update wurde die Benutzeroberfläche leider eher verschlimmbessert.', english: 'With the latest update, the user interface was unfortunately rather "improved for the worse".' },
          { target: 'Verlieren wir uns bitte nicht in kleinlicher Erbsenzählerei.', english: 'Let’s please not lose ourselves in petty nitpicking.' },
          { target: 'Die Pünktlichkeit des Zuges war heute wieder einmal legendär.', english: 'The train’s punctuality was once again legendary today. (dry irony)' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'What does the delightfully German verb "verschlimmbessern" mean?', options: ['To fix permanently', 'To make worse while trying to improve', 'To postpone indefinitely', 'To simplify radically'], correctIndex: 1, explanation: 'Blend of verschlimmern (worsen) + verbessern (improve).' },
      { type: 'cloze', sentence: 'Lassen wir die ___ beiseite und konzentrieren wir uns auf das Wesentliche. (nitpicking)', translation: 'Let us set aside the nitpicking and focus on what matters.', answer: 'Erbsenzählerei', hint: 'literally "pea-counting"', explanation: 'Erbsenzählerei = petty bean-counting / nitpicking.' },
      { type: 'choice', prompt: 'Which German noun denotes the cultural/arts/essay section of a major newspaper?', options: ['Feuilleton', 'Impressum', 'Anzeige', 'Vorwort'], correctIndex: 0, explanation: 'Das Feuilleton is the intellectual culture and commentary section.' }
    ]
  },
  {
    id: 'de-l70',
    unit: 'Unit 18 · Executive & Native Synthesis (C2)',
    level: 'C2',
    title: 'Translation Traps & False Friends (Falsche Freunde)',
    subtitle: 'Avoid sneaky English–German traps like aktuell, eventuell, bekommen, sensibel, and Fabrik',
    durationMin: 7,
    concepts: [
      {
        heading: 'High-Stakes False Friends Even Advanced Learners Catch',
        body: 'Even fluent speakers watch out for classic English–German false friends: aktuell = current (NOT actual → tatsächlich); eventuell = possibly (NOT eventually → schließlich); bekommen = receive (NOT become → werden); sensibel = sensitive (NOT sensible → vernünftig); sympathisch = likeable (NOT sympathetic → mitfühlend); die Konsequenz = consequence OR consistency ("mit aller Konsequenz").',
        tip: 'Pause whenever a German word looks too close to an English cousin—check its exact semantic range!',
        examples: [
          { target: 'Eventuell verschieben wir den Termin auf nächste Woche.', english: 'Possibly we will move the appointment to next week.', note: 'NOT eventually!' },
          { target: 'Sie machte auf alle einen ausgesprochen sympathischen Eindruck.', english: 'She made a remarkably likeable impression on everyone.' },
          { target: 'Ein vernünftiger Kompromiss erfordert eine sensible Kommunikation.', english: 'A sensible compromise requires sensitive communication.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'How do you translate "actually" (as in "in fact") into German?', options: ['aktuell', 'tatsächlich / eigentlich', 'eventuell', 'eigentümlich'], correctIndex: 1, explanation: 'aktuell means "current / up-to-date"; "actually" is tatsächlich or eigentlich.' },
      { type: 'cloze', sentence: 'Eine ___ Lösung berücksichtigt alle Fakten. (sensible — NOT sensibel!)', translation: 'A sensible solution takes all facts into account.', answer: 'vernünftige', hint: 'vernünftig + -e', explanation: 'sensible = vernünftig; sensibel = sensitive.' },
      { type: 'choice', prompt: 'What does "eventuell" mean in "Ich komme eventuell etwas später"?', options: ['Eventually', 'Possibly / perhaps', 'Definitely', 'Never'], correctIndex: 1, explanation: 'eventuell means "possibly / perhaps" (eventually = schließlich).' }
    ]
  },
  {
    id: 'de-l71',
    unit: 'Unit 18 · Executive & Native Synthesis (C2)',
    level: 'C2',
    title: 'Executive Negotiation & Diplomatic Register',
    subtitle: 'Lead high-stakes negotiations, build consensus, and push back firmly yet graciously',
    durationMin: 8,
    concepts: [
      {
        heading: 'Firmness Without Friction',
        body: 'In German boardrooms and diplomacy, directness is valued—paired with structured courtesy: Ich darf an dieser Stelle einhaken... (Allow me to chime in here), Wir kommen Ihnen gern entgegen, sofern... (We are glad to meet you halfway provided...), Lassen Sie uns einen tragfähigen Kompromiss ausloten (Let’s explore a viable compromise), Das steht für uns außer Frage (That is beyond question for us).',
        tip: '"entgegenkommen" (+ dative) is the gold-standard verb for making a constructive concession.',
        examples: [
          { target: 'Beim Zeitplan können wir Ihnen durchaus entgegenkommen, beim Qualitätsstandard hingegen nicht.', english: 'On the timeline we can certainly meet you halfway; on the quality standard, however, not.' },
          { target: 'Lassen Sie uns gemeinsam ausloten, wo ein tragfähiger Kompromiss liegt.', english: 'Let us explore together where a viable compromise lies.' },
          { target: 'Darf ich an dieser Stelle kurz einhaken und einen Gegenvorschlag unterbreiten?', english: 'May I chime in briefly at this point and submit a counterproposal?' }
        ]
      }
    ],
    exercises: [
      { type: 'cloze', sentence: 'In diesem Punkt sind wir bereit, Ihnen ___. (meet halfway)', translation: 'On this point we are ready to meet you halfway.', answer: 'entgegenzukommen', hint: 'entgegenkommen + zu', explanation: 'Separable entgegenkommen takes zu in the middle → entgegenzukommen.' },
      { type: 'choice', prompt: 'What does "einen Kompromiss ausloten" mean?', options: ['To reject a compromise', 'To sound out / explore a compromise', 'To delay a compromise', 'To sign blindly'], correctIndex: 1, explanation: 'ausloten (originally taking depth soundings at sea) = to sound out carefully.' },
      { type: 'choice', prompt: 'Which verb pairs formally with "einen Vorschlag ___" (submit a proposal)?', options: ['unterbreiten', 'werfen', 'kaufen', 'schlagen'], correctIndex: 0, explanation: 'einen Vorschlag unterbreiten = to put forward / submit a proposal.' },
      { type: 'cloze', sentence: 'Lassen Sie uns gemeinsam ___, wo ein tragfähiger Kompromiss liegt. (explore/sound out)', translation: 'Let us explore together where a viable compromise lies.', answer: 'ausloten', hint: 'sound out carefully', explanation: 'einen Kompromiss ausloten = sound out a compromise.' }
    ]
  },
  {
    id: 'de-l72',
    unit: 'Unit 18 · Executive & Native Synthesis (C2)',
    level: 'C2',
    title: 'Mastery Synthesis: Precision, Voice & Fluency',
    subtitle: 'Integrate every layer of German—from warm everyday speech to C2 essayistic command',
    durationMin: 8,
    concepts: [
      {
        heading: 'Choosing the Exact Right Tool for Every Moment',
        body: 'True C2 mastery is not using the longest word—it is choosing the exact right register, particle, tense, and syntax for the moment: switching effortlessly from a warm Munich bakery chat ("Grüß Gott, ich hätt gern ’ne Brezel") to a Zurich policy panel ("Angesichts der vorliegenden Daten liegt der Schluss nahe, dass...") to literary nuance.',
        tip: 'Clarity, rhythm, and pragmatic warmth beat unnecessary complexity every time.',
        examples: [
          { target: 'Gute Sprache glänzt nicht durch Schwere, sondern durch Treffsicherheit.', english: 'Good language shines not through heaviness, but through precision.' },
          { target: 'Wer zwischen den Registern mühelos wechselt, bewegt sich in der Sprache wie zu Hause.', english: 'Whoever switches effortlessly between registers moves through the language as if at home.' },
          { target: 'Herzlichen Glückwunsch — Sie haben den gesamten Weg von A1 bis C2 gemeistert!', english: 'Warmest congratulations — you have mastered the entire journey from A1 to C2!' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Which word best translates "precision / accuracy of aim" in writing and speech?', options: ['Treffsicherheit', 'Langatmigkeit', 'Beliebigkeit', 'Umständlichkeit'], correctIndex: 0, explanation: 'Treffsicherheit = sureness of aim / spot-on precision.' },
      { type: 'cloze', sentence: 'Zwischen den Zeilen ___ sich deutlich erkennen, wie ernst das Anliegen war.', translation: 'Between the lines it could be clearly discerned how serious the concern was.', answer: 'ließ', hint: 'Präteritum of sich lassen', explanation: 'sich erkennen lassen → ließ sich erkennen (elevated passive alternative).' },
      { type: 'build', english: 'Every language opens a new world.', tokens: ['Jede', 'Sprache', 'öffnet', 'eine', 'neue', 'Welt.'], answer: 'Jede Sprache öffnet eine neue Welt.', explanation: 'Clear, timeless V2 prose — the foundation of A1 and the summit of C2 alike!' }
    ]
  }
];

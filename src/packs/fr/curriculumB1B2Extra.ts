import { Lesson } from '../../types';

interface LessonSpec {
  id: string;
  unit: string;
  level: 'B1' | 'B2';
  title: string;
  subtitle: string;
  durationMin: number;
  heading: string;
  body: string;
  tip?: string;
  examples: { target: string; english: string; note?: string }[];
  choice: { prompt: string; options: string[]; correctIndex: number; explanation: string };
  cloze: { sentence: string; translation: string; answer: string; hint?: string; explanation: string };
  build: { english: string; tokens: string[]; answer: string; explanation: string };
  speak: { target: string; english: string; explanation: string };
}

function mk(s: LessonSpec): Lesson {
  return {
    id: s.id, unit: s.unit, level: s.level, title: s.title, subtitle: s.subtitle, durationMin: s.durationMin,
    concepts: [{ heading: s.heading, body: s.body, tip: s.tip, examples: s.examples }],
    exercises: [
      { type: 'choice', ...s.choice },
      { type: 'cloze', ...s.cloze },
      { type: 'build', ...s.build },
      { type: 'speak', ...s.speak }
    ]
  };
}

export const frCurriculumB1: Lesson[] = [
  mk({
    id: 'fr-l25', unit: 'Unit 7 · Narrative & Opinion', level: 'B1',
    title: 'Imparfait vs. Passé Composé in Full Narratives',
    subtitle: 'Weave scene-setting descriptions with crisp turning points',
    durationMin: 8,
    heading: 'Camera Pan vs. Snapshot',
    body: 'Think of the imparfait as the camera panning across the scene (weather, mood, ongoing action) and the passé composé as the snapshot capturing what suddenly happened or moved the plot forward.',
    examples: [
      { target: 'Les rues étaient désertes quand une musique douce a commencé.', english: 'The streets were deserted when soft music began.' },
      { target: 'Je cherchais mes clés depuis dix minutes quand je les ai vues sur la table.', english: 'I had been looking for my keys for ten minutes when I saw them on the table.' }
    ],
    choice: { prompt: 'Complete: "Nous ___ tranquillement quand l’orage ___ ."', options: ['dînions / a éclaté', 'avons dîné / éclatait', 'dînons / a éclaté', 'dînerions / éclate'], correctIndex: 0, explanation: 'Ongoing dinner = imparfait (dînions); sudden storm = passé composé (a éclaté).' },
    cloze: { sentence: 'Soudain, la lumière s’___ éteinte dans tout l’immeuble.', translation: 'Suddenly the light went out in the whole building.', answer: 'est', hint: 'être (passé composé reflexive)', explanation: 'S’éteindre takes être: s’est éteinte.' },
    build: { english: 'I was reading when you called.', tokens: ['Je', 'lisais', 'quand', 'tu', 'as', 'appelé.'], answer: 'Je lisais quand tu as appelé.', explanation: 'Background action (lisais) + interrupting call (as appelé).' },
    speak: { target: 'Il neigeait doucement quand le train est entré en gare.', english: 'It was snowing softly when the train pulled into the station.', explanation: 'Contrast the smooth imparfait neigeait with est entré.' }
  }),
  mk({
    id: 'fr-l26', unit: 'Unit 7 · Narrative & Opinion', level: 'B1',
    title: 'Relative Pronouns: qui, que, dont & où',
    subtitle: 'Connect ideas into flowing intermediate French sentences',
    durationMin: 8,
    heading: 'Choosing the Right Link Word',
    body: 'Use qui before a verb (subject), que before a subject+verb (direct object), dont whenever the verb/expression takes de (parler de, avoir besoin de, être fier de), and où for places or time.',
    examples: [
      { target: 'Voici le médecin dont tout le quartier dit du bien.', english: 'Here is the doctor whom the whole neighborhood speaks well of.' },
      { target: 'Le village où j’ai grandi se trouve en Normandie.', english: 'The village where I grew up is in Normandy.' }
    ],
    choice: { prompt: 'Complete: "C’est un voyage ___ je me souviendrai toujours."', options: ['qui', 'que', 'dont', 'où'], correctIndex: 2, explanation: 'Se souvenir de → dont.' },
    cloze: { sentence: 'La personne ___ vient d’entrer est ma collègue.', translation: 'The person who just walked in is my colleague.', answer: 'qui', hint: 'subject relative pronoun', explanation: 'Qui is the subject of vient.' },
    build: { english: 'This is the book I told you about.', tokens: ["C'est", 'le', 'livre', 'dont', 'je', "t'ai", 'parlé.'], answer: "C'est le livre dont je t'ai parlé.", explanation: 'Parler de → dont.' },
    speak: { target: 'C’est une ville où il fait bon vivre.', english: 'It is a city where life is pleasant.', explanation: 'Il fait bon vivre = it is pleasant to live.' }
  }),
  mk({
    id: 'fr-l27', unit: 'Unit 7 · Narrative & Opinion', level: 'B1',
    title: 'Conditionnel Présent — Politeness, Advice & Wishes',
    subtitle: 'Soften requests and give diplomatic recommendations',
    durationMin: 7,
    heading: 'Future Stem + Imparfait Endings',
    body: 'The conditionnel turns blunt demands into gracious French: "Pourriez-vous m’aider ?", "Je voudrais réserver", "Tu devrais essayer ce fromage" (You should try this cheese).',
    examples: [
      { target: 'Pourriez-vous me rappeler demain matin ?', english: 'Could you call me back tomorrow morning?' },
      { target: 'À ta place, j’accepterais cette offre.', english: 'In your place, I would accept that offer.' }
    ],
    choice: { prompt: 'How do you say "You should rest a bit"?', options: ['Tu dois te reposer.', 'Tu devrais te reposer un peu.', 'Tu devras te reposer.', 'Tu devais te reposer.'], correctIndex: 1, explanation: 'Devoir in the conditionnel (tu devrais) = "you should".' },
    cloze: { sentence: '___ -vous m’indiquer le chemin de la cathédrale ?', translation: 'Could you show me the way to the cathedral?', answer: 'Pourriez', hint: 'pouvoir (conditionnel, vous)', explanation: 'Pourriez-vous = Could you (very polite).' },
    build: { english: 'I would love to visit Montreal.', tokens: ["J'aimerais", 'beaucoup', 'visiter', 'Montréal.'], answer: "J'aimerais beaucoup visiter Montréal.", explanation: 'Aimerais = would like/love.' },
    speak: { target: 'À votre place, je réserverais dès aujourd’hui.', english: 'In your place, I would book today.', explanation: 'Pronounce réserverais smoothly with open -ai.' }
  }),
  mk({
    id: 'fr-l28', unit: 'Unit 7 · Narrative & Opinion', level: 'B1',
    title: 'Expressing Opinions & Structuring Arguments',
    subtitle: 'Debate thoughtfully with à mon avis, d’une part, pourtant, and en fait',
    durationMin: 7,
    heading: 'Discourse Markers That Elevate Speech',
    body: 'Anchor opinions with "À mon avis", "Je trouve que", or "Selon moi", then balance them with "d’un côté ... de l’autre", "pourtant" (yet/however), and "en fait" (actually).',
    examples: [
      { target: 'À mon avis, le télétravail offre plus de souplesse.', english: 'In my opinion, remote work offers more flexibility.' },
      { target: 'C’est une bonne idée ; pourtant, elle demande du temps.', english: 'It is a good idea; however, it takes time.' }
    ],
    choice: { prompt: 'Which phrase means "actually / in fact" in everyday French?', options: ['actuellement', 'en fait', 'finalement', 'éventuellement'], correctIndex: 1, explanation: 'False friend alert! Actuellement means "currently"; "actually" is en fait.' },
    cloze: { sentence: '___ moi, cette solution est la plus efficace.', translation: 'In my view, this solution is the most effective.', answer: 'Selon', hint: 'according to', explanation: 'Selon moi = according to me / in my view.' },
    build: { english: 'I think this film is remarkable.', tokens: ['Je', 'trouve', 'que', 'ce', 'film', 'est', 'remarquable.'], answer: 'Je trouve que ce film est remarquable.', explanation: 'Je trouve que + indicative states a clear opinion.' },
    speak: { target: 'À mon avis, il vaut mieux prendre le train.', english: 'In my opinion, it is better to take the train.', explanation: 'Il vaut mieux = it is better.' }
  }),
  mk({
    id: 'fr-l29', unit: 'Unit 8 · Work, Media & Culture', level: 'B1',
    title: 'Plus-que-parfait — What Had Already Happened',
    subtitle: 'Layer flashbacks cleanly before another past moment',
    durationMin: 8,
    heading: 'Imparfait of Avoir/Être + Past Participle',
    body: 'Use the plus-que-parfait for an action completed BEFORE another past action: "Quand je suis arrivé, le film avait déjà commencé" (When I arrived, the movie had already started).',
    examples: [
      { target: 'Elle avait déjà réservé les billets avant mon appel.', english: 'She had already booked the tickets before my call.' },
      { target: 'Nous étions partis avant le début de la pluie.', english: 'We had left before the rain began.' }
    ],
    choice: { prompt: 'Complete: "Il m’a dit qu’il ___ déjà vu cette exposition."', options: ['a', 'avait', 'était', 'aura'], correctIndex: 1, explanation: 'Voir takes avoir → imparfait avait + vu.' },
    cloze: { sentence: 'Quand nous sommes arrivés, ils ___ déjà partis.', translation: 'When we arrived, they had already left.', answer: 'étaient', hint: 'être (imparfait, ils)', explanation: 'Partir takes être → ils étaient partis.' },
    build: { english: 'I had forgotten my umbrella at home.', tokens: ["J'avais", 'oublié', 'mon', 'parapluie', 'à', 'la', 'maison.'], answer: "J'avais oublié mon parapluie à la maison.", explanation: 'J’avais oublié = I had forgotten.' },
    speak: { target: 'Nous avions déjà visité cette région en automne.', english: 'We had already visited that region in autumn.', explanation: 'Link nous_avions smoothly.' }
  }),
  mk({
    id: 'fr-l30', unit: 'Unit 8 · Work, Media & Culture', level: 'B1',
    title: 'Double Object Pronouns & Order Rules',
    subtitle: 'Say "he gave it to me" and "I’m sending them to you" effortlessly',
    durationMin: 8,
    heading: 'The French Pronoun Order Ladder',
    body: 'When two object pronouns appear before a verb: (1) me/te/se/nous/vous → (2) le/la/les → (3) lui/leur → (4) y → (5) en. Example: "Il me le donne" (He gives it to me), "Je le lui explique" (I explain it to him/her).',
    examples: [
      { target: 'Tu me prêtes ton livre ? — Oui, je te le prête.', english: 'Will you lend me your book? — Yes, I’ll lend it to you.' },
      { target: 'Je le lui ai envoyé ce matin.', english: 'I sent it to him/her this morning.' }
    ],
    choice: { prompt: 'Which order is correct for "I am giving it (la clé) to her"?', options: ['Je lui la donne.', 'Je la lui donne.', 'Je donne la lui.', 'Je la donne lui.'], correctIndex: 1, explanation: 'le/la/les always comes BEFORE lui/leur: Je la lui donne.' },
    cloze: { sentence: 'Ne t’inquiète pas, je ___ le dirai demain.', translation: 'Don’t worry, I will tell it to you tomorrow.', answer: 'te', hint: 'to you (informal)', explanation: 'me/te/nous/vous precedes le/la/les: je te le dirai.' },
    build: { english: 'She sends them to us every month.', tokens: ['Elle', 'nous', 'les', 'envoie', 'chaque', 'mois.'], answer: 'Elle nous les envoie chaque mois.', explanation: 'nous comes before les.' },
    speak: { target: 'Je vous l’envoie tout de suite par courriel.', english: 'I am sending it to you right away by email.', explanation: 'Courriel is the standard French word for email (especially in Québec).' }
  }),
  mk({
    id: 'fr-l31', unit: 'Unit 8 · Work, Media & Culture', level: 'B1',
    title: 'Gérondif (en + -ant) — While Doing & By Doing',
    subtitle: 'Express simultaneous actions and cause/method with compact style',
    durationMin: 7,
    heading: 'Forming the Gérondif',
    body: 'Take the nous present stem (drop -ons) and add -ant, preceded by en: en parlant, en finissant, en buvant. Only three irregulars: en étant, en ayant, en sachant.',
    examples: [
      { target: 'J’écoute des podcasts en marchant.', english: 'I listen to podcasts while walking.' },
      { target: 'C’est en pratiquant qu’on progresse vite.', english: 'It is by practicing that one progresses quickly.' }
    ],
    choice: { prompt: 'What is the gérondif of "savoir"?', options: ['en savant', 'en sachant', 'en su', 'en savoir'], correctIndex: 1, explanation: 'Savoir is one of the 3 irregular present participles: en sachant.' },
    cloze: { sentence: 'Il a appris le français en ___ des romans.', translation: 'He learned French by reading novels.', answer: 'lisant', hint: 'lire (nous lisons → ...)', explanation: 'lisons → en lisant.' },
    build: { english: 'She smiles while speaking.', tokens: ['Elle', 'sourit', 'en', 'parlant.'], answer: 'Elle sourit en parlant.', explanation: 'en + -ant expresses simultaneous action.' },
    speak: { target: 'On apprend beaucoup en écoutant la radio.', english: 'You learn a lot by listening to the radio.', explanation: 'Link en_écoutant with a smooth nasal n.' }
  }),
  mk({
    id: 'fr-l32', unit: 'Unit 8 · Work, Media & Culture', level: 'B1',
    title: 'Passive Voice & Avoiding It with "On"',
    subtitle: 'Read French journalism and speak with idiomatic active phrasing',
    durationMin: 7,
    heading: 'Être + Participle vs. Everyday "On"',
    body: 'Formal writing uses être + past participle (with agreement) + par: "Le pont a été construit en 1889." Everyday French prefers "on" or a reflexive: "On parle français ici" / "Ce livre se vend bien."',
    examples: [
      { target: 'Cette cathédrale a été restaurée récemment.', english: 'This cathedral was recently restored.' },
      { target: 'Ici, on sert le dîner à partir de dix-neuf heures.', english: 'Here, dinner is served starting at 7 PM.' }
    ],
    choice: { prompt: 'Complete: "La décision a été ___ hier par le comité."', options: ['pris', 'prise', 'prises', 'prendre'], correctIndex: 1, explanation: 'In the passive voice, the participle agrees with the feminine subject (la décision → prise).' },
    cloze: { sentence: 'En France, ___ boit souvent un expresso après le repas.', translation: 'In France, people often drink an espresso after a meal.', answer: 'on', hint: 'impersonal subject', explanation: 'On is the natural French equivalent of passive "is drunk / people drink".' },
    build: { english: 'This cheese is sold at the market.', tokens: ['Ce', 'fromage', 'se', 'vend', 'au', 'marché.'], answer: 'Ce fromage se vend au marché.', explanation: 'Pronominal passive (se vend) is very idiomatic.' },
    speak: { target: 'On nous a recommandé ce petit restaurant.', english: 'This little restaurant was recommended to us.', explanation: 'On nous a recommandé sounds far more natural than passive.' }
  }),
  mk({
    id: 'fr-l33', unit: 'Unit 9 · Bridge to B2', level: 'B1',
    title: 'Reported Speech (Il m’a dit que...)',
    subtitle: 'Relay conversations and adjust verb tenses in indirect speech',
    durationMin: 8,
    heading: 'Sequence of Tenses in Indirect Speech',
    body: 'When the reporting verb is in the past (il a dit que), present shifts to imparfait, futur shifts to conditionnel, and passé composé shifts to plus-que-parfait. Questions with "what" use "ce que / ce qui".',
    examples: [
      { target: 'Elle m’a dit qu’elle viendrait jeudi.', english: 'She told me that she would come Thursday.' },
      { target: 'Il m’a demandé si j’avais aimé le concert.', english: 'He asked me if I had liked the concert.' }
    ],
    choice: { prompt: 'Turn "Je suis prêt" into past reported speech: "Il a dit qu’il ___ prêt."', options: ['est', 'était', 'sera', 'soit'], correctIndex: 1, explanation: 'Present shifts to imparfait after a past reporting verb: qu’il était prêt.' },
    cloze: { sentence: 'Elle m’a demandé ___ je voulais boire.', translation: 'She asked me what I wanted to drink.', answer: 'ce que', hint: 'what (direct object)', explanation: 'Indirect "what" (object) is ce que.' },
    build: { english: 'He promised that he would call.', tokens: ['Il', 'a', 'promis', "qu'il", 'appellerait.'], answer: "Il a promis qu'il appellerait.", explanation: 'Futur simple shifts to conditionnel in past reported speech.' },
    speak: { target: 'Il m’a dit qu’il connaissait bien Montréal.', english: 'He told me that he knew Montreal well.', explanation: 'Keep qu’il + connaissait flowing cleanly.' }
  }),
  mk({
    id: 'fr-l34', unit: 'Unit 9 · Bridge to B2', level: 'B1',
    title: 'First Steps into the Subjonctif Présent',
    subtitle: 'Master il faut que, vouloir que, and key irregular subjunctives',
    durationMin: 8,
    heading: 'When Subjectivity Triggers the Subjunctive',
    body: 'Whenever one person expresses necessity, desire, or emotion about what ANOTHER person does (il faut que tu..., je veux que vous...), French switches to the subjonctif.',
    examples: [
      { target: 'Il faut que nous partions avant huit heures.', english: 'We must leave before eight o’clock.' },
      { target: 'Je suis content que tu sois là.', english: 'I am glad that you are here.' }
    ],
    choice: { prompt: 'Complete: "Il faut que tu ___ plus attentif."', options: ['es', 'seras', 'sois', 'étais'], correctIndex: 2, explanation: 'Il faut que + subjonctif of être → que tu sois.' },
    cloze: { sentence: 'Je voudrais que vous ___ ce texte avant demain.', translation: 'I would like you to read this text before tomorrow.', answer: 'lisiez', hint: 'lire (subjonctif, vous)', explanation: 'ils lisent → lis- + -iez = que vous lisiez.' },
    build: { english: 'We must finish this evening.', tokens: ['Il', 'faut', 'que', 'nous', 'finissions', 'ce', 'soir.'], answer: 'Il faut que nous finissions ce soir.', explanation: 'Finir subjunctive keeps the -iss- stem.' },
    speak: { target: 'Il faut que j’aille à la gare tout de suite.', english: 'I have to go to the station right away.', explanation: 'Aller → que j’aille (irregular subjunctive).' }
  }),
  mk({
    id: 'fr-l35', unit: 'Unit 9 · Bridge to B2', level: 'B1',
    title: 'Si-Clauses: Real Plans & Hypothetical Dreams',
    subtitle: 'Pair si + présent → futur and si + imparfait → conditionnel',
    durationMin: 7,
    heading: 'Never Put Conditional Right After "Si"',
    body: 'Two golden French patterns: (1) Real possibility: Si + présent → futur ("S’il fait beau, nous marcherons"). (2) Hypothetical: Si + imparfait → conditionnel ("Si j’avais le temps, je voyagerais").',
    examples: [
      { target: 'Si tu viens à Lyon, je te ferai découvrir les bouchons.', english: 'If you come to Lyon, I will show you the traditional bistros.' },
      { target: 'Si nous habitions près de la mer, nous nagerions chaque matin.', english: 'If we lived near the sea, we would swim every morning.' }
    ],
    choice: { prompt: 'Which sentence is grammatically correct?', options: ['Si j’aurais le temps, je lirais plus.', 'Si j’avais le temps, je lirais plus.', 'Si j’ai le temps, je lirais plus.', 'Si j’avais le temps, je lirai plus.'], correctIndex: 1, explanation: 'Never "si + conditionnel"! Use si + imparfait (avais) → conditionnel (lirais).' },
    cloze: { sentence: 'S’il pleut demain, nous ___ au musée.', translation: 'If it rains tomorrow, we will go to the museum.', answer: 'irons', hint: 'aller (futur, nous)', explanation: 'Si + présent → futur simple (nous irons).' },
    build: { english: 'If I could, I would stay a week.', tokens: ['Si', 'je', 'pouvais,', 'je', 'resterais', 'une', 'semaine.'], answer: 'Si je pouvais, je resterais une semaine.', explanation: 'Si + imparfait (pouvais) → conditionnel (resterais).' },
    speak: { target: 'Si j’avais un mois libre, je traverserais le Québec.', english: 'If I had a free month, I would cross Quebec.', explanation: 'Keep the final -s in avais and traverserais silent.' }
  }),
  mk({
    id: 'fr-l36', unit: 'Unit 9 · Bridge to B2', level: 'B1',
    title: 'B1 Checkpoint: Independent Conversation',
    subtitle: 'Synthesize past narration, pronouns, opinions, and subjunctive basics',
    durationMin: 8,
    heading: 'Ready for Real Francophone Conversations',
    body: 'At B1 completion, you can handle travel surprises, narrate layered past events, explain opinions clearly, and navigate both metropolitan France and Québec speech.',
    examples: [
      { target: 'Bien que le trajet ait été long, nous avons adoré chaque étape.', english: 'Although the journey was long, we loved every stop.' },
      { target: 'C’est une expérience dont je garde un souvenir lumineux.', english: 'It is an experience of which I keep a bright memory.' }
    ],
    choice: { prompt: 'Complete: "C’est un projet ___ je suis très fier."', options: ['qui', 'que', 'dont', 'où'], correctIndex: 2, explanation: 'Être fier de → dont.' },
    cloze: { sentence: 'Il faut que nous ___ une table pour samedi soir.', translation: 'We must reserve a table for Saturday night.', answer: 'réservions', hint: 'réserver (subjonctif, nous)', explanation: 'Il faut que + subjonctif: que nous réservions.' },
    build: { english: 'I learn by speaking every day.', tokens: ["J'apprends", 'en', 'parlant', 'tous', 'les', 'jours.'], answer: "J'apprends en parlant tous les jours.", explanation: 'Gérondif en parlant = by speaking.' },
    speak: { target: 'Je suis ravi que nous ayons pu discuter ensemble.', english: 'I am delighted that we were able to talk together.', explanation: 'Link nous_ayons smoothly.' }
  })
];

export const frCurriculumB2: Lesson[] = [
  mk({
    id: 'fr-l37', unit: 'Unit 10 · Subjunctive & Nuance', level: 'B2',
    title: 'Mastering the Subjonctif: Doubt, Conjunctions & Exceptions',
    subtitle: 'Distinguish bien que, pour que, avant que, and indicative traps like espérer que',
    durationMin: 8,
    heading: 'Subjunctive vs. Indicative Precision',
    body: 'Conjunctions of concession (bien que, quoique), purpose (pour que, afin que), and condition (à condition que, à moins que) always trigger the subjunctive. Meanwhile, espérer que, penser que (affirmative), and il est certain que stay in the indicative!',
    examples: [
      { target: 'Bien qu’il fasse froid, la place reste animée.', english: 'Although it is cold, the square remains lively.' },
      { target: 'J’espère que tu réussiras ton examen.', english: 'I hope you will pass your exam.' }
    ],
    choice: { prompt: 'Complete: "J’espère qu’elle ___ bientôt des nouvelles."', options: ['ait', 'aura', 'soit', 'fasse'], correctIndex: 1, explanation: 'Espérer que takes the indicative (futur: aura), not the subjunctive.' },
    cloze: { sentence: 'Nous partirons tôt afin que tout ___ prêt à midi.', translation: 'We will leave early so that everything is ready by noon.', answer: 'soit', hint: 'être (subjonctif, il)', explanation: 'Afin que always requires the subjunctive (soit).' },
    build: { english: 'Although it is late, let’s continue.', tokens: ['Bien', "qu'il", 'soit', 'tard,', 'continuons.'], answer: "Bien qu'il soit tard, continuons.", explanation: 'Bien que + subjonctif.' },
    speak: { target: 'À moins qu’il ne pleuve, nous dînerons sur la terrasse.', english: 'Unless it rains, we will dine on the terrace.', explanation: 'À moins que takes the subjunctive and an optional formal ne.' }
  }),
  mk({
    id: 'fr-l38', unit: 'Unit 10 · Subjunctive & Nuance', level: 'B2',
    title: 'Conditionnel Passé & Third Conditionals',
    subtitle: 'Express regrets, missed opportunities, and unverified news reports',
    durationMin: 8,
    heading: 'Si + Plus-que-parfait → Conditionnel Passé',
    body: 'Form the conditionnel passé with conditionnel of avoir/être + past participle (j’aurais dû = I should have; j’aurais aimé = I would have liked). In journalism, it also signals an unconfirmed report ("Le ministre aurait démissionné").',
    examples: [
      { target: 'Si j’avais su, je serais venu plus tôt.', english: 'If I had known, I would have come earlier.' },
      { target: 'Tu aurais dû nous prévenir !', english: 'You should have warned us!' }
    ],
    choice: { prompt: 'How do you say "We should have booked yesterday"?', options: ['Nous devions réserver hier.', 'Nous aurions dû réserver hier.', 'Nous devrions réserver hier.', 'Nous avons dû réserver hier.'], correctIndex: 1, explanation: 'Aurions dû = should have.' },
    cloze: { sentence: 'Si elle avait pris ce train, elle ___ arrivée à l’heure.', translation: 'If she had taken that train, she would have arrived on time.', answer: 'serait', hint: 'être (conditionnel, elle)', explanation: 'Arriver uses être → elle serait arrivée.' },
    build: { english: 'I would have loved to see that concert.', tokens: ["J'aurais", 'adoré', 'voir', 'ce', 'concert.'], answer: "J'aurais adoré voir ce concert.", explanation: 'J’aurais adoré = I would have loved.' },
    speak: { target: 'Nous aurions pu éviter ce détour facilement.', english: 'We could have easily avoided this detour.', explanation: 'Link nous_aurions cleanly.' }
  }),
  mk({
    id: 'fr-l39', unit: 'Unit 10 · Subjunctive & Nuance', level: 'B2',
    title: 'Complex Relative Pronouns (lequel, auquel, duquel)',
    subtitle: 'Link prepositions + nouns cleanly in formal and professional French',
    durationMin: 8,
    heading: 'Preposition + Lequel / Laquelle / Lesquels',
    body: 'After prepositions like dans, avec, pour, sur, or à (with things), use lequel/laquelle/lesquels/lesquelles. Note contractions: à + lequel → auquel (auxquels), de + lequel → duquel (desquels).',
    examples: [
      { target: 'Voici le projet auquel nous travaillons depuis mars.', english: 'Here is the project we have been working on since March.' },
      { target: 'La raison pour laquelle j’écris est simple.', english: 'The reason why I am writing is simple.' }
    ],
    choice: { prompt: 'Complete: "C’est une question à ___ il est difficile de répondre."', options: ['lequel', 'laquelle', 'dont', 'qui'], correctIndex: 1, explanation: 'Question is feminine singular → à laquelle.' },
    cloze: { sentence: 'Le quartier dans ___ ils habitent est très calme.', translation: 'The neighborhood in which they live is very quiet.', answer: 'lequel', hint: 'masculine singular', explanation: 'Quartier is masculine singular → dans lequel.' },
    build: { english: 'The reasons for which we chose this option.', tokens: ['Les', 'raisons', 'pour', 'lesquelles', 'nous', 'avons', 'choisi', 'cette', 'option.'], answer: 'Les raisons pour lesquelles nous avons choisi cette option.', explanation: 'Raisons (fem. pl.) → pour lesquelles.' },
    speak: { target: 'C’est un sujet auquel je m’intéresse beaucoup.', english: 'It is a subject I am very interested in.', explanation: 'S’intéresser à → auquel.' }
  }),
  mk({
    id: 'fr-l40', unit: 'Unit 10 · Subjunctive & Nuance', level: 'B2',
    title: 'Cleft Emphasis (C’est ... qui / Ce qui ... c’est)',
    subtitle: 'Highlight the exact point you want listeners to notice',
    durationMin: 7,
    heading: 'Framing Focus Like a Native Speaker',
    body: 'French relies heavily on cleft structures instead of sheer vocal volume: "C’est Marie qui a proposé l’idée", "Ce qui m’impressionne, c’est sa clarté", "Ce que je préfère, c’est le calme."',
    examples: [
      { target: 'Ce qui compte vraiment, c’est la régularité.', english: 'What truly matters is consistency.' },
      { target: 'C’est à Montréal que nous nous sommes rencontrés.', english: 'It was in Montreal that we met.' }
    ],
    choice: { prompt: 'Complete: "___ m’a surpris, c’est la rapidité de sa réponse."', options: ['Ce que', 'Ce qui', 'Ce dont', 'C’est'], correctIndex: 1, explanation: 'Before a verb (m’a surpris), use subject Ce qui.' },
    cloze: { sentence: 'Ce ___ j’ai besoin maintenant, c’est d’un peu de repos.', translation: 'What I need right now is a little rest.', answer: 'dont', hint: 'avoir besoin de → ...', explanation: 'Avoir besoin de → Ce dont j’ai besoin.' },
    build: { english: 'What I like is the atmosphere.', tokens: ['Ce', 'que', "j'aime,", "c'est", "l'ambiance."], answer: "Ce que j'aime, c'est l'ambiance.", explanation: 'Ce que (object) + c’est.' },
    speak: { target: 'Ce qui me plaît ici, c’est la lumière du soir.', english: 'What I like here is the evening light.', explanation: 'Pause briefly at the comma before c’est.' }
  }),
  mk({
    id: 'fr-l41', unit: 'Unit 11 · Argumentation & Society', level: 'B2',
    title: 'Logical Connectors: Cause, Consequence & Concession',
    subtitle: 'Build persuasive essays and meetings with puisque, donc, malgré, and néanmoins',
    durationMin: 8,
    heading: 'Choosing the Exact Connector',
    body: 'Use puisque for an already-known cause ("since"), grâce à for positive cause, à cause de for negative cause, malgré + noun ("despite"), and néanmoins / toutefois for nuanced contrast.',
    examples: [
      { target: 'Puisque tout le monde est d’accord, passons à l’étape suivante.', english: 'Since everyone agrees, let’s move to the next step.' },
      { target: 'Malgré la pluie, le festival a attiré des milliers de visiteurs.', english: 'Despite the rain, the festival drew thousands of visitors.' }
    ],
    choice: { prompt: 'Complete: "___ ton aide précieuse, nous avons terminé à temps."', options: ['À cause de', 'Grâce à', 'Malgré', 'Faute de'], correctIndex: 1, explanation: 'Positive outcome → Grâce à ("thanks to").' },
    cloze: { sentence: '___ les difficultés, le projet avance bien.', translation: 'Despite the difficulties, the project is progressing well.', answer: 'Malgré', hint: 'despite (+ noun)', explanation: 'Malgré takes a direct noun phrase.' },
    build: { english: 'Since you are here, stay for dinner.', tokens: ['Puisque', 'tu', 'es', 'là,', 'reste', 'dîner.'], answer: 'Puisque tu es là, reste dîner.', explanation: 'Puisque introduces an obvious/shared reason.' },
    speak: { target: 'Le bilan est positif ; toutefois, restons prudents.', english: 'The results are positive; however, let us remain cautious.', explanation: 'Toutefois adds a refined B2 pivot.' }
  }),
  mk({
    id: 'fr-l42', unit: 'Unit 11 · Argumentation & Society', level: 'B2',
    title: 'Past Participle Agreement with Avoir',
    subtitle: 'Master the #1 French writing rule: preceding direct objects',
    durationMin: 8,
    heading: 'Look Left Before You Agree!',
    body: 'With avoir, the past participle normally never changes — EXCEPT when the direct object appears BEFORE the verb (as que, le/la/les, or combien de): "Les photos que j’ai prises sont superbes."',
    examples: [
      { target: 'La lettre que tu m’as envoyée m’a beaucoup touché.', english: 'The letter you sent me moved me deeply.' },
      { target: 'Ces pommes ? Je les ai achetées au marché.', english: 'These apples? I bought them at the market.' }
    ],
    choice: { prompt: 'Complete: "Les livres que nous avons ___ étaient passionnants."', options: ['lu', 'lus', 'lue', 'lues'], correctIndex: 1, explanation: 'Direct object que (= les livres, masc. pl.) precedes avoir → lus.' },
    cloze: { sentence: 'Voici la chanson qu’elle a ___ hier soir.', translation: 'Here is the song she sang last night.', answer: 'chantée', hint: 'chanter (fem. sg. agreement)', explanation: 'La chanson (fem. sg.) precedes avoir → chantée.' },
    build: { english: 'The decisions we made were wise.', tokens: ['Les', 'décisions', 'que', 'nous', 'avons', 'prises', 'étaient', 'sages.'], answer: 'Les décisions que nous avons prises étaient sages.', explanation: 'Les décisions (fem. pl.) → prises.' },
    speak: { target: 'Les photos que tu as prises à Québec sont magnifiques.', english: 'The photos you took in Quebec City are magnificent.', explanation: 'Notice the pronounced -z sound in prises (vs. pris).' }
  }),
  mk({
    id: 'fr-l43', unit: 'Unit 11 · Argumentation & Society', level: 'B2',
    title: 'Professional French: Meetings, Emails & Diplomacy',
    subtitle: 'Write polished French emails and negotiate smoothly at work',
    durationMin: 7,
    heading: 'Register, Softeners & Closings',
    body: 'Professional French values courteous framing: "Je me permets de vous contacter au sujet de...", "Veuillez trouver ci-joint...", "Bien cordialement" (standard) or "Je vous prie d’agréer..." (formal).',
    examples: [
      { target: 'Je me permets de revenir vers vous concernant notre proposition.', english: 'I am following up with you regarding our proposal.' },
      { target: 'Veuillez trouver ci-joint le compte rendu de la réunion.', english: 'Please find attached the minutes of the meeting.' }
    ],
    choice: { prompt: 'What is the standard polished sign-off for a French business email?', options: ['Bisous', 'Bien cordialement', 'À plus !', 'Salutations amicales à ta famille'], correctIndex: 1, explanation: 'Bien cordialement (or Cordialement) is the gold-standard workplace closing.' },
    cloze: { sentence: 'Veuillez trouver ci-___ le rapport mis à jour.', translation: 'Please find attached the updated report.', answer: 'joint', hint: 'attached', explanation: 'Ci-joint = attached / enclosed.' },
    build: { english: 'Could we reschedule our meeting?', tokens: ['Pourrions-nous', 'reporter', 'notre', 'réunion ?'], answer: 'Pourrions-nous reporter notre réunion ?', explanation: 'Reporter = to postpone/reschedule.' },
    speak: { target: 'Je vous remercie par avance de votre retour.', english: 'Thank you in advance for your reply.', explanation: 'Votre retour = your reply / feedback.' }
  }),
  mk({
    id: 'fr-l44', unit: 'Unit 11 · Argumentation & Society', level: 'B2',
    title: 'Futur Antérieur — "Will Have Done"',
    subtitle: 'Sequence future milestones with dès que, quand, and une fois que',
    durationMin: 7,
    heading: 'Future of Avoir/Être + Past Participle',
    body: 'After dès que, aussitôt que, quand, and lorsque referring to the future, French uses the future (never present like English!): "Dès que j’aurai fini, je t’appellerai."',
    examples: [
      { target: 'Dès que nous serons arrivés, nous vous enverrons un message.', english: 'As soon as we have arrived, we will send you a message.' },
      { target: 'D’ici vendredi, elle aura terminé l’analyse.', english: 'By Friday, she will have finished the analysis.' }
    ],
    choice: { prompt: 'Complete: "Quand tu ___ ce dossier, préviens-moi."', options: ['as fini', 'auras fini', 'avais fini', 'finirais'], correctIndex: 1, explanation: 'Future completed milestone after quand → futur antérieur (auras fini).' },
    cloze: { sentence: 'Une fois que nous ___ rentrés, nous préparerons le dîner.', translation: 'Once we have gotten home, we will make dinner.', answer: 'serons', hint: 'être (futur, nous)', explanation: 'Rentrer takes être → nous serons rentrés.' },
    build: { english: 'By tomorrow, I will have read everything.', tokens: ["D'ici", 'demain,', "j'aurai", 'tout', 'lu.'], answer: "D'ici demain, j'aurai tout lu.", explanation: 'D’ici + time = by [time].' },
    speak: { target: 'Dès que j’aurai reçu la confirmation, je te préviens.', english: 'As soon as I receive the confirmation, I’ll let you know.', explanation: 'Keep dès que + j’aurai smooth.' }
  }),
  mk({
    id: 'fr-l45', unit: 'Unit 12 · Media, Culture & Nuance', level: 'B2',
    title: 'Media, News & Healthcare Vocabulary',
    subtitle: 'Follow Le Monde, Radio-Canada, and France Inter effortlessly',
    durationMin: 7,
    heading: 'High-Leverage Press & Civic Lexicon',
    body: 'Key recurring words in French news: un enjeu (a stake/issue), une démarche (an approach/step), un constat (an observation/finding), un bilan (an assessment), une piste (a lead/avenue), mettre en œuvre (to implement).',
    examples: [
      { target: 'La transition énergétique représente un enjeu majeur.', english: 'The energy transition represents a major challenge.' },
      { target: 'L’hôpital a mis en œuvre un nouveau protocole d’imagerie.', english: 'The hospital implemented a new imaging protocol.' }
    ],
    choice: { prompt: 'What does "mettre en œuvre" mean?', options: ['To cancel a plan', 'To implement / put into action', 'To criticize publicly', 'To postpone indefinitely'], correctIndex: 1, explanation: 'Mettre en œuvre = to implement / carry out.' },
    cloze: { sentence: 'Ce rapport dresse un ___ très clair de la situation.', translation: 'This report draws up a very clear assessment of the situation.', answer: 'bilan', hint: 'assessment / summary', explanation: 'Dresser un bilan = to take stock / draw up an assessment.' },
    build: { english: 'That is a promising avenue to explore.', tokens: ["C'est", 'une', 'piste', 'prometteuse', 'à', 'explorer.'], answer: "C'est une piste prometteuse à explorer.", explanation: 'Une piste = a lead / avenue.' },
    speak: { target: 'Cet enjeu mérite une réflexion approfondie.', english: 'This issue deserves thorough reflection.', explanation: 'Pronounce enjeu with nasal -an and rounded -eu.' }
  }),
  mk({
    id: 'fr-l46', unit: 'Unit 12 · Media, Culture & Nuance', level: 'B2',
    title: 'Idiomatic Expressions & Everyday Spoken French',
    subtitle: 'Decode fast natural speech: du coup, quand même, avoir beau, tomber à pic',
    durationMin: 7,
    heading: 'Sounding Natural Beyond Textbooks',
    body: 'Native speakers weave in high-frequency idioms: "quand même" (still / even so), "du coup" (so / as a result), "avoir beau + inf." (to do in vain), "ça tombe bien" (that’s great timing), "n’empêche que" (nevertheless).',
    examples: [
      { target: 'J’ai beau chercher, je ne retrouve pas mes lunettes.', english: 'No matter how hard I look, I cannot find my glasses.' },
      { target: 'Tu passes par Lyon ? Ça tombe bien, j’y suis aussi !', english: 'You’re passing through Lyon? Great timing, I’m there too!' }
    ],
    choice: { prompt: 'What does "avoir beau essayer" mean?', options: ['To try gracefully', 'To try in vain / no matter how hard one tries', 'To refuse to try', 'To succeed immediately'], correctIndex: 1, explanation: 'Avoir beau + infinitive = to do something in vain.' },
    cloze: { sentence: 'Il pleuvait fort, mais nous sommes ___ même sortis.', translation: 'It was raining hard, yet we went out anyway.', answer: 'quand', hint: 'quand même', explanation: 'Quand même = anyway / still / even so.' },
    build: { english: 'That’s great timing, I am free!', tokens: ['Ça', 'tombe', 'bien,', 'je', 'suis', 'libre !'], answer: 'Ça tombe bien, je suis libre !', explanation: 'Ça tombe bien = good timing!' },
    speak: { target: 'Il fait frais, mais la promenade en vaut quand même la peine.', english: 'It’s chilly, but the walk is still worth it.', explanation: 'Valoir la peine = to be worth the effort.' }
  }),
  mk({
    id: 'fr-l47', unit: 'Unit 12 · Media, Culture & Nuance', level: 'B2',
    title: 'Subjonctif Passé — Prior Subjective Actions',
    subtitle: 'Express relief, regret, or doubt about something that already happened',
    durationMin: 8,
    heading: 'Subjunctive of Avoir/Être + Past Participle',
    body: 'When a subjunctive trigger refers to a COMPLETED past event, use subjonctif passé (que j’aie fini, qu’il soit venu): "Je suis ravi que vous soyez venus !"',
    examples: [
      { target: 'Je regrette qu’il n’ait pas pu assister à la conférence.', english: 'I regret that he could not attend the conference.' },
      { target: 'Bien qu’ils soient partis tôt, ils ont eu du trafic.', english: 'Although they left early, they hit traffic.' }
    ],
    choice: { prompt: 'Complete: "Je suis heureux que tu ___ trouvé un appartement."', options: ['as', 'aies', 'avais', 'auras'], correctIndex: 1, explanation: 'Subjonctif passé of trouver (tu): que tu aies trouvé.' },
    cloze: { sentence: 'Dommage qu’elle ne ___ pas venue avec nous !', translation: 'Too bad she did not come with us!', answer: 'soit', hint: 'être (subjonctif, elle)', explanation: 'Venir takes être → qu’elle ne soit pas venue.' },
    build: { english: 'I doubt that they understood.', tokens: ['Je', 'doute', "qu'ils", 'aient', 'compris.'], answer: "Je doute qu'ils aient compris.", explanation: 'Douter que + subjonctif passé (aient compris).' },
    speak: { target: 'Je suis ravi que le voyage se soit bien passé.', english: 'I am delighted that the trip went well.', explanation: 'Se passer takes être → se soit bien passé.' }
  }),
  mk({
    id: 'fr-l48', unit: 'Unit 12 · Media, Culture & Nuance', level: 'B2',
    title: 'B2 Checkpoint: Persuasive Fluency',
    subtitle: 'Handle complex debate, nuanced hypotheticals, and polished French prose',
    durationMin: 8,
    heading: 'Upper-Intermediate Mastery',
    body: 'At B2 completion, you command the subjunctive (present & past), third conditionals, complex relatives, cleft emphasis, and formal workplace communication across the Francophone world.',
    examples: [
      { target: 'Ce qui distingue cette approche, c’est sa clarté méthodologique.', english: 'What distinguishes this approach is its methodological clarity.' },
      { target: 'Si nous avions anticipé ce risque, nous aurions gagné deux semaines.', english: 'If we had anticipated this risk, we would have saved two weeks.' }
    ],
    choice: { prompt: 'Complete: "C’est une réforme à ___ plusieurs experts s’opposent."', options: ['lequel', 'laquelle', 'dont', 'où'], correctIndex: 1, explanation: 'Réforme (fem. sg.) + s’opposer à → à laquelle.' },
    cloze: { sentence: 'Bien qu’il ___ plu toute la matinée, l’événement a été un succès.', translation: 'Although it rained all morning, the event was a success.', answer: 'ait', hint: 'avoir (subjonctif, il)', explanation: 'Bien que + subjonctif passé: qu’il ait plu.' },
    build: { english: 'We should have checked earlier.', tokens: ['Nous', 'aurions', 'dû', 'vérifier', 'plus', 'tôt.'], answer: 'Nous aurions dû vérifier plus tôt.', explanation: 'Conditionnel passé of devoir = should have.' },
    speak: { target: 'Malgré les délais serrés, le résultat est remarquable.', english: 'Despite the tight deadlines, the result is remarkable.', explanation: 'Keep serrés and résultat crisp.' }
  })
];

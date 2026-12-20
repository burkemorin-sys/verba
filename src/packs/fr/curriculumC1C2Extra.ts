import { Lesson } from '../../types';

interface LessonSpec {
  id: string;
  unit: string;
  level: 'C1' | 'C2';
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

export const frCurriculumC1: Lesson[] = [
  mk({
    id: 'fr-l49', unit: 'Unit 13 · Executive & Academic French', level: 'C1',
    title: 'Nominalization — Condensing Clauses into Crisp Prose',
    subtitle: 'Transform wordy clauses into authoritative journalistic & executive French',
    durationMin: 8,
    heading: 'The French Preference for Nouns',
    body: 'High-register French condenses whole verb clauses into noun phrases: instead of "Quand les prix augmentent rapidement", write "Face à la hausse rapide des prix". Master suffixes like -tion, -ment, -ance, and -té.',
    examples: [
      { target: 'La mise en place de cette mesure a suscité un vif débat.', english: 'The implementation of this measure sparked a lively debate.' },
      { target: 'Suite à l’amélioration des résultats, le projet a été reconduit.', english: 'Following the improvement in results, the project was renewed.' }
    ],
    choice: { prompt: 'Which nominalization best matches "parce que les budgets diminuent"?', options: ['en raison de la baisse des budgets', 'parce que la baisse budgets', 'malgré les budgets diminués', 'grâce à diminuer les budgets'], correctIndex: 0, explanation: 'En raison de + noun phrase (la baisse des budgets) is crisp C1 style.' },
    cloze: { sentence: 'La ___ en œuvre de la réforme prendra dix-huit mois.', translation: 'The implementation of the reform will take eighteen months.', answer: 'mise', hint: 'mettre → la ...', explanation: 'La mise en œuvre = implementation.' },
    build: { english: 'Following the closure of the bridge, traffic slowed.', tokens: ['Suite', 'à', 'la', 'fermeture', 'du', 'pont,', 'le', 'trafic', 'a', 'ralenti.'], answer: 'Suite à la fermeture du pont, le trafic a ralenti.', explanation: 'Suite à + noun = following.' },
    speak: { target: 'L’accélération de cette tendance appelle une réponse coordonnée.', english: 'The acceleration of this trend calls for a coordinated response.', explanation: 'Maintain even syllable stress across accélération.' }
  }),
  mk({
    id: 'fr-l50', unit: 'Unit 13 · Executive & Academic French', level: 'C1',
    title: 'Concessive Structures (quel que, quoi que, où que)',
    subtitle: 'Express "whatever", "whoever", and "wherever" with subjunctive precision',
    durationMin: 8,
    heading: 'Agreement in Quel(le)(s) que + Être',
    body: 'Use "quoi que" + subjunctive for "whatever" (as object), "qui que" for "whoever", and "quel(le)(s) que + soit/soient" agreeing with the noun: "Quelle que soit votre décision" (fem. sg.).',
    examples: [
      { target: 'Quels que soient les obstacles, nous tiendrons nos engagements.', english: 'Whatever the obstacles may be, we will keep our commitments.' },
      { target: 'Quoi que vous décidiez, prévenez l’équipe à temps.', english: 'Whatever you decide, notify the team in time.' }
    ],
    choice: { prompt: 'Complete: "___ soit la complexité du dossier, il faut avancer."', options: ['Quel que', 'Quelle que', 'Quoi que', 'Quoique'], correctIndex: 1, explanation: 'Complexité is feminine singular → Quelle que soit.' },
    cloze: { sentence: '___ qu’il dise, personne ne remet en cause sa compétence.', translation: 'Whatever he says, no one questions his competence.', answer: 'Quoi', hint: 'whatever', explanation: 'Quoi que (two words!) = whatever; quoique (one word) = although.' },
    build: { english: 'Whatever the costs may be, safety comes first.', tokens: ['Quels', 'que', 'soient', 'les', 'coûts,', 'la', 'sécurité', 'prime.'], answer: 'Quels que soient les coûts, la sécurité prime.', explanation: 'Les coûts (masc. pl.) → Quels que soient.' },
    speak: { target: 'Quelle que soit l’issue, cette expérience aura été féconde.', english: 'Whatever the outcome, this experience will have been fruitful.', explanation: 'Pronounce issue with crisp French u.' }
  }),
  mk({
    id: 'fr-l51', unit: 'Unit 13 · Executive & Academic French', level: 'C1',
    title: 'Mastering Subtle Verbs: Savoir, Faire + Infinitive & Causatives',
    subtitle: 'Use "faire réparer", "se faire comprendre", and "savoir" = "manage to"',
    durationMin: 8,
    heading: 'Causative Faire & Literary Savoir',
    body: 'Use faire + infinitive when someone else performs the action ("J’ai fait traduire le contrat"). In C1 prose, "savoir + infinitive" in the past often means "managed to / had the skill to" ("Elle a su convaincre le jury").',
    examples: [
      { target: 'Nous avons fait vérifier l’ensemble des données par un auditeur.', english: 'We had all the data verified by an auditor.' },
      { target: 'Il a su garder son sang-froid dans une situation tendue.', english: 'He managed to keep his cool in a tense situation.' }
    ],
    choice: { prompt: 'How do you say "I had my car repaired"?', options: ['J’ai réparé ma voiture.', 'J’ai fait réparer ma voiture.', 'Je suis fait réparer ma voiture.', 'J’ai laissé ma voiture réparée.'], correctIndex: 1, explanation: 'Faire + infinitive = to have something done.' },
    cloze: { sentence: 'Grâce à son écoute, elle a ___ fédérer toute l’équipe.', translation: 'Thanks to her attentiveness, she managed to unite the whole team.', answer: 'su', hint: 'savoir (past participle)', explanation: 'Avoir su + inf. = managed to / succeeded in.' },
    build: { english: 'He made himself understood easily.', tokens: ['Il', "s'est", 'fait', 'comprendre', 'facilement.'], answer: "Il s'est fait comprendre facilement.", explanation: 'Note: fait in se faire + infinitive is ALWAYS invariable!' },
    speak: { target: 'Nous ferons valider le document par le service juridique.', english: 'We will have the document approved by legal.', explanation: 'Link par + le smoothly.' }
  }),
  mk({
    id: 'fr-l52', unit: 'Unit 13 · Executive & Academic French', level: 'C1',
    title: 'Nuanced Argumentation: Hedging & Diplomatic Critique',
    subtitle: 'Disagree with elegance using il conviendrait, force est de constater, and certes',
    durationMin: 8,
    heading: 'The Art of French Dialectic (Thèse · Antithèse · Synthèse)',
    body: 'French debate prizes balanced structure: concede first with "Certes, ..." or "Il est indéniable que...", pivot with "Néanmoins" or "Pour autant", and conclude with "En définitive" or "Tout bien considéré".',
    examples: [
      { target: 'Certes, ce modèle réduit les coûts ; pour autant, il fragilise la qualité.', english: 'Admittedly this model cuts costs; even so, it weakens quality.' },
      { target: 'Il conviendrait d’examiner ces chiffres avec davantage de recul.', english: 'It would be advisable to examine these figures with greater perspective.' }
    ],
    choice: { prompt: 'Which phrase diplomatically means "One must acknowledge that..."?', options: ['Force est de constater que...', 'Il faut avouer vite que...', 'Tout le monde sait bien...', 'C’est évident que tu as tort...'], correctIndex: 0, explanation: 'Force est de constater que is a hallmark C1 rhetorical opener.' },
    cloze: { sentence: '___ , l’idée est séduisante, mais son financement reste flou.', translation: 'Admittedly, the idea is appealing, but its funding remains unclear.', answer: 'Certes', hint: 'admittedly / certainly', explanation: 'Certes concedes a point before pivoting.' },
    build: { english: 'All things considered, this option is wiser.', tokens: ['Tout', 'bien', 'considéré,', 'cette', 'option', 'est', 'plus', 'sage.'], answer: 'Tout bien considéré, cette option est plus sage.', explanation: 'Tout bien considéré = all things considered.' },
    speak: { target: 'Il conviendrait de nuancer ce constat avant de conclure.', english: 'It would be advisable to nuance this finding before concluding.', explanation: 'Keep conviendrait crisp and measured.' }
  }),
  mk({
    id: 'fr-l53', unit: 'Unit 14 · Literature & History', level: 'C1',
    title: 'Reading the Passé Simple in French Literature & Press',
    subtitle: 'Recognize il parla, il finit, il fut, il eut, and il vint effortlessly',
    durationMin: 8,
    heading: 'The Literary Past Tense',
    body: 'You rarely speak the passé simple, yet every French novel, biography, and fairy tale depends on it. Recognize its four signatures: -er → -a/-èrent (il parla), -ir/-re → -it/-irent (il finit), u-stems → il fut/eut/put/sut, and venir → il vint.',
    examples: [
      { target: 'La porte s’ouvrit lentement et un inconnu apparut.', english: 'The door slowly opened and a stranger appeared.' },
      { target: 'Ce fut le tournant décisif de sa carrière.', english: 'That was the decisive turning point of his career.' }
    ],
    choice: { prompt: 'Which verb is "il sut" in the passé simple?', options: ['suivre', 'savoir', 'être', 'sentir'], correctIndex: 1, explanation: 'Savoir → il sut, ils surent.' },
    cloze: { sentence: 'En 1889, Gustave Eiffel ___ la tour qui porte son nom.', translation: 'In 1889, Gustave Eiffel inaugurated the tower that bears his name.', answer: 'inaugura', hint: 'inaugurer (passé simple, il)', explanation: '-er verbs take -a in the 3rd person singular passé simple.' },
    build: { english: 'They left at dawn.', tokens: ['Ils', 'partirent', 'à', "l'aube."], answer: "Ils partirent à l'aube.", explanation: 'Partir → ils partirent.' },
    speak: { target: 'Ce fut une rencontre qui transforma toute sa vie.', english: 'It was an encounter that transformed his entire life.', explanation: 'Ce fut is also occasionally heard in formal speeches.' }
  }),
  mk({
    id: 'fr-l54', unit: 'Unit 14 · Literature & History', level: 'C1',
    title: 'Participe Présent vs. Adjectif Verbal',
    subtitle: 'Spot spelling pairs like convainquant / convaincant and précédant / précédent',
    durationMin: 7,
    heading: 'Action vs. Quality',
    body: 'The present participle is invariable and expresses an action ("Des preuves convainquant le jury"). The verbal adjective agrees like any adjective and sometimes changes spelling ("Des arguments convaincants", "L’année précédente").',
    examples: [
      { target: 'Elle a présenté une démonstration particulièrement convaincante.', english: 'She presented a particularly convincing demonstration.' },
      { target: 'Ne voyant aucune issue, il a choisi de patienter.', english: 'Seeing no way out, he chose to wait.' }
    ],
    choice: { prompt: 'Choose the right spelling: "Les résultats de l’année ___ étaient excellents."', options: ['précédante', 'précédente', 'précédant', 'précéder'], correctIndex: 1, explanation: 'Verbal adjective preceding/previous uses -ent(e): l’année précédente.' },
    cloze: { sentence: 'C’est une étude très ___ sur le plan méthodologique.', translation: 'It is a very convincing study methodologically.', answer: 'convaincante', hint: 'convincing (fem. adj.)', explanation: 'Adjectif verbal drops the u: convaincante.' },
    build: { english: 'Having no alternative, we accepted.', tokens: ["N'ayant", 'aucune', 'alternative,', 'nous', 'avons', 'accepté.'], answer: "N'ayant aucune alternative, nous avons accepté.", explanation: 'Invariable present participle clause.' },
    speak: { target: 'Les arguments qu’elle avance sont extrêmement convaincants.', english: 'The arguments she puts forward are extremely convincing.', explanation: 'Keep the nasal -an clean in convaincants.' }
  }),
  mk({
    id: 'fr-l55', unit: 'Unit 14 · Literature & History', level: 'C1',
    title: 'Pronominal Subtleties & Reflexive Agreement',
    subtitle: 'Distinguish elles se sont parlé vs. elles se sont vues',
    durationMin: 8,
    heading: 'Direct vs. Indirect Reflexive Pronouns',
    body: 'With pronominal verbs in compound tenses, check whether se is a direct or indirect object: "Elles se sont vues" (voir quelqu’un → direct → agrees!), vs. "Elles se sont téléphoné" (téléphoner à quelqu’un → indirect → invariable!).',
    examples: [
      { target: 'Elles se sont écrit pendant vingt ans sans jamais se perdre de vue.', english: 'They wrote to each other for twenty years without ever losing touch.' },
      { target: 'Elle s’est coupé le doigt en préparant le dîner.', english: 'She cut her finger while making dinner.' }
    ],
    choice: { prompt: 'Complete: "Ils se sont ___ longuement avant de signer."', options: ['parlé', 'parlés', 'parlée', 'parlées'], correctIndex: 0, explanation: 'Parler À quelqu’un → se is indirect → parlé stays invariable.' },
    cloze: { sentence: 'Elles se sont ___ au musée par pur hasard.', translation: 'They ran into each other at the museum by pure chance.', answer: 'rencontrées', hint: 'rencontrer (direct, fem. pl.)', explanation: 'Rencontrer quelqu’un is direct → rencontrées.' },
    build: { english: 'She washed her hands quickly.', tokens: ['Elle', "s'est", 'lavé', 'les', 'mains', 'rapidement.'], answer: "Elle s'est lavé les mains rapidement.", explanation: 'Direct object (les mains) follows the verb → lavé is invariable.' },
    speak: { target: 'Nous nous sommes rendu compte de l’erreur à temps.', english: 'We realized the error in time.', explanation: 'Se rendre compte ALWAYS keeps rendu invariable!' }
  }),
  mk({
    id: 'fr-l56', unit: 'Unit 14 · Literature & History', level: 'C1',
    title: 'Science, Medicine & Technical Precision in French',
    subtitle: 'Communicate clinical, analytical, and technical concepts cleanly',
    durationMin: 7,
    heading: 'Precision Without Anglicisms',
    body: 'French has crisp equivalents for technical English: le dépistage (screening), la prise en charge (patient care/management), un examen d’imagerie (imaging study), la fiabilité (reliability), un biais (bias), un seuil (threshold).',
    examples: [
      { target: 'Un dépistage précoce améliore nettement le pronostic.', english: 'Early screening markedly improves the prognosis.' },
      { target: 'Ces données confirment la fiabilité de la nouvelle méthode.', english: 'These data confirm the reliability of the new method.' }
    ],
    choice: { prompt: 'What does "la prise en charge" mean in healthcare?', options: ['Hospital billing only', 'Patient care / clinical management', 'A surgical incision', 'A waiting room'], correctIndex: 1, explanation: 'La prise en charge covers comprehensive care and management of a patient.' },
    cloze: { sentence: 'L’examen d’imagerie n’a révélé aucune ___ significative.', translation: 'The imaging study revealed no significant abnormality.', answer: 'anomalie', hint: 'abnormality', explanation: 'Aucune anomalie = no abnormality.' },
    build: { english: 'This threshold requires close monitoring.', tokens: ['Ce', 'seuil', 'exige', 'une', 'surveillance', 'étroite.'], answer: 'Ce seuil exige une surveillance étroite.', explanation: 'Un seuil = a threshold.' },
    speak: { target: 'Les résultats de l’examen sont tout à fait rassurants.', english: 'The results of the exam are completely reassuring.', explanation: 'Link tout_à_fait smoothly.' }
  }),
  mk({
    id: 'fr-l57', unit: 'Unit 15 · Francophonie & Style', level: 'C1',
    title: 'La Francophonie: Québec, Switzerland, Belgium & West Africa',
    subtitle: 'Appreciate regional richness across the global French-speaking world',
    durationMin: 7,
    heading: 'One Language, Five Continents',
    body: 'Over 300 million people speak French worldwide. Know key regional gems: septante/nonante (70/90 in Belgium & Switzerland), huitante (80 in parts of Switzerland), magasiner / jaser / poudrerie (Québec), and vibrant West African idioms.',
    examples: [
      { target: 'En Suisse romande, on dit septante et nonante pour soixante-dix et quatre-vingt-dix.', english: 'In French-speaking Switzerland, people say septante and nonante for 70 and 90.' },
      { target: 'Au Québec, on aime bien jaser autour d’un bon café.', english: 'In Quebec, people love to chat over a good coffee.' }
    ],
    choice: { prompt: 'What does "jaser" mean in Québec French?', options: ['To hurry', 'To chat warmly', 'To snow heavily', 'To drive fast'], correctIndex: 1, explanation: 'Jaser = to chat / converse warmly in Québec.' },
    cloze: { sentence: 'En Belgique comme en Suisse, le nombre 70 se dit ___.', translation: 'In Belgium as in Switzerland, the number 70 is called septante.', answer: 'septante', hint: '70', explanation: 'Septante = 70.' },
    build: { english: 'French connects five continents.', tokens: ['Le', 'français', 'relie', 'cinq', 'continents.'], answer: 'Le français relie cinq continents.', explanation: 'Relier = to link / connect.' },
    speak: { target: 'La diversité de la francophonie fait toute sa richesse.', english: 'The diversity of the Francophone world is what makes it so rich.', explanation: 'Pronounce francophonie with crisp vowels.' }
  }),
  mk({
    id: 'fr-l58', unit: 'Unit 15 · Francophonie & Style', level: 'C1',
    title: 'Preposition Mastery: De, À, Par, Pour & En',
    subtitle: 'Eliminate lingering preposition slips with high-level verbs',
    durationMin: 8,
    heading: 'Verb + Preposition Collocations',
    body: 'At C1, accuracy lives in prepositions: réussir à (succeed in), parvenir à (manage to), renoncer à (give up on), s’efforcer de (strive to), se contenter de (make do with), finir par (end up doing).',
    examples: [
      { target: 'Elle est parvenue à résoudre ce casse-tête en deux heures.', english: 'She managed to solve that puzzle in two hours.' },
      { target: 'Nous avons fini par trouver un terrain d’entente.', english: 'We ended up finding common ground.' }
    ],
    choice: { prompt: 'Complete: "Il s’efforce ___ rester objectif malgré la pression."', options: ['à', 'de', 'pour', 'en'], correctIndex: 1, explanation: 'S’efforcer de + infinitive = to strive to.' },
    cloze: { sentence: 'Ne renoncez jamais ___ vos ambitions.', translation: 'Never give up on your ambitions.', answer: 'à', hint: 'renoncer ...', explanation: 'Renoncer à = to give up on.' },
    build: { english: 'They ended up agreeing.', tokens: ['Ils', 'ont', 'fini', 'par', 'se', 'mettre', "d'accord."], answer: "Ils ont fini par se mettre d'accord.", explanation: 'Finir par + inf. = to end up doing.' },
    speak: { target: 'Nous sommes parvenus à un accord équilibré.', english: 'We reached a balanced agreement.', explanation: 'Parvenir à takes être in the passé composé.' }
  }),
  mk({
    id: 'fr-l59', unit: 'Unit 15 · Francophonie & Style', level: 'C1',
    title: 'Register Shifting: Familier, Courant & Soutenu',
    subtitle: 'Switch effortlessly between street café banter and formal speech',
    durationMin: 7,
    heading: 'Three Layers of the Same Idea',
    body: 'French shifts lexical register dramatically: boulot (familier) / travail (courant) / labeur (soutenu); bouquin / livre / ouvrage; bagnole / voiture / véhicule; bosser / travailler / œuvrer.',
    examples: [
      { target: 'Tu as lu ce bouquin ? / Avez-vous consulté cet ouvrage ?', english: 'Have you read this book? (casual vs. formal)' },
      { target: 'Ça m’est égal / Peu m’importe.', english: 'I don’t mind / It matters little to me.' }
    ],
    choice: { prompt: 'Which word is the formal ("soutenu") equivalent of "un livre"?', options: ['un bouquin', 'un ouvrage', 'un truc', 'un machin'], correctIndex: 1, explanation: 'Un ouvrage is the elevated term for a book/work.' },
    cloze: { sentence: 'Dans un discours officiel, on préfère "___ m’importe" à "je m’en fiche".', translation: 'In an official speech, one prefers "peu m’importe" over "je m’en fiche".', answer: 'peu', hint: 'little', explanation: 'Peu m’importe = it matters little to me.' },
    build: { english: 'This work marks a milestone.', tokens: ['Cet', 'ouvrage', 'fait', 'date.'], answer: 'Cet ouvrage fait date.', explanation: 'Faire date = to mark a milestone / be historic.' },
    speak: { target: 'Savoir adapter son registre est la marque d’une vraie maîtrise.', english: 'Knowing how to adapt one’s register is the mark of true mastery.', explanation: 'Pronounce maîtrise cleanly.' }
  }),
  mk({
    id: 'fr-l60', unit: 'Unit 15 · Francophonie & Style', level: 'C1',
    title: 'C1 Checkpoint: Synthesis & Executive Fluency',
    subtitle: 'Combine nominalization, concession, literary past, and diplomatic nuance',
    durationMin: 8,
    heading: 'Advanced Fluency Unlocked',
    body: 'At C1 mastery, you read French literature and press effortlessly, lead nuanced professional discussions, and shift register naturally across France and Québec.',
    examples: [
      { target: 'En dépit d’un contexte incertain, l’initiative a su trouver son public.', english: 'Despite an uncertain context, the initiative managed to find its audience.' },
      { target: 'Quelles que soient les réserves exprimées, le cap demeure clair.', english: 'Whatever reservations have been expressed, the course remains clear.' }
    ],
    choice: { prompt: 'Complete: "___ soient les difficultés, nous maintiendrons ce niveau d’exigence."', options: ['Quel que', 'Quelles que', 'Quoi que', 'Quoique'], correctIndex: 1, explanation: 'Difficultés (fem. pl.) → Quelles que soient.' },
    cloze: { sentence: 'Force est de ___ que cette stratégie porte ses fruits.', translation: 'One must acknowledge that this strategy is bearing fruit.', answer: 'constater', hint: 'to note / observe', explanation: 'Force est de constater que = one must acknowledge that.' },
    build: { english: 'Despite the obstacles, they persevered.', tokens: ['En', 'dépit', 'des', 'obstacles,', 'ils', 'ont', 'persévéré.'], answer: 'En dépit des obstacles, ils ont persévéré.', explanation: 'En dépit de = in spite of.' },
    speak: { target: 'Tout bien considéré, la démarche s’est révélée remarquablement efficace.', english: 'All things considered, the approach proved remarkably effective.', explanation: 'Deliver with calm, measured phrasing.' }
  })
];

export const frCurriculumC2: Lesson[] = [
  mk({
    id: 'fr-l61', unit: 'Unit 16 · Mastery & Rhetoric', level: 'C2',
    title: 'Stylistic Inversion After Adverbs (Aussi, Ainsi, Peut-être)',
    subtitle: 'Command the unmistakable elegance of high-register French syntax',
    durationMin: 8,
    heading: 'When Adverbs Pull the Verb Forward',
    body: 'When a sentence opens with peut-être, sans doute, aussi (= therefore), à peine, encore, or du moins, polished French inverts subject and verb: "Aussi convient-il de...", "Peut-être aurait-il fallu...".',
    examples: [
      { target: 'Aussi convient-il de vérifier chaque hypothèse avec rigueur.', english: 'Therefore it is advisable to verify each hypothesis rigorously.' },
      { target: 'Sans doute mesure-t-on mieux aujourd’hui la portée de ce choix.', english: 'No doubt we better gauge the impact of that choice today.' }
    ],
    choice: { prompt: 'What does sentence-initial "Aussi" + inversion mean in C2 French?', options: ['Also', 'Therefore / Consequently', 'Never', 'Unless'], correctIndex: 1, explanation: 'At the start of a sentence with inversion, aussi means "therefore / consequently".' },
    cloze: { sentence: 'Encore ___ -il disposer de données fiables.', translation: 'Still, one must have reliable data available.', answer: 'faut', hint: 'falloir (présent)', explanation: 'Encore faut-il = Still, one must...' },
    build: { english: 'Perhaps he changed his mind.', tokens: ['Peut-être', 'a-t-il', 'changé', "d'avis."], answer: "Peut-être a-t-il changé d'avis.", explanation: 'Peut-être + inversion (a-t-il).' },
    speak: { target: 'Aussi faut-il aborder la question sans idée préconçue.', english: 'Therefore we must approach the question without preconceptions.', explanation: 'Link faut-il cleanly with a clear t.' }
  }),
  mk({
    id: 'fr-l62', unit: 'Unit 16 · Mastery & Rhetoric', level: 'C2',
    title: 'The Ne Explétif & High-Register Subjunctive',
    subtitle: 'Master subtle non-negative "ne" after craindre que, avant que, and à moins que',
    durationMin: 8,
    heading: 'A Purely Stylistic Marker of Caution',
    body: 'After verbs of fear (craindre que, redouter que), comparison (plus grand qu’on ne le croit), and avant que / à moins que, refined French inserts a non-negative "ne" ("Je crains qu’il ne soit trop tard").',
    examples: [
      { target: 'Je crains que ce délai ne suffise pas à convaincre le jury.', english: 'I fear that this deadline may not suffice to convince the jury.' },
      { target: 'La situation est plus complexe qu’il n’y paraît.', english: 'The situation is more complex than it appears.' }
    ],
    choice: { prompt: 'In "Je crains qu’il ne pleuve", what does the speaker fear?', options: ['That it will NOT rain', 'That it WILL rain', 'That it rained yesterday', 'Nothing at all'], correctIndex: 1, explanation: 'Without pas, ne is explétif (non-negative): "I fear it will rain".' },
    cloze: { sentence: 'Cette œuvre est bien plus subtile qu’on ___ le pense d’abord.', translation: 'This work is far subtler than one first thinks.', answer: 'ne', hint: 'ne explétif', explanation: 'Comparisons of inequality often take ne explétif.' },
    build: { english: 'Let us act before it is too late.', tokens: ['Agissons', 'avant', "qu'il", 'ne', 'soit', 'trop', 'tard.'], answer: "Agissons avant qu'il ne soit trop tard.", explanation: 'Avant que + ne explétif + subjunctive.' },
    speak: { target: 'Le résultat dépasse tout ce que nous n’osions espérer.', english: 'The result exceeds everything we dared hope for.', explanation: 'Deliver with crisp, unhurried cadence.' }
  }),
  mk({
    id: 'fr-l63', unit: 'Unit 16 · Mastery & Rhetoric', level: 'C2',
    title: 'Aussi + Adj + Subjunctive & Concessive Mastery',
    subtitle: 'Express "however complex / as brilliant as it may be" with native flair',
    durationMin: 8,
    heading: 'Elevated Concession',
    body: 'Turn "even though X is very [adj]" into sparkling C2 French with "Aussi + adj. + que + subjonctif" or "Si + adj. + que + subjonctif": "Aussi paradoxal que cela puisse paraître..."',
    examples: [
      { target: 'Aussi paradoxal que cela puisse paraître, la contrainte stimule la créativité.', english: 'As paradoxical as it may seem, constraint stimulates creativity.' },
      { target: 'Si séduisante que soit cette théorie, elle manque de preuves.', english: 'However seductive this theory may be, it lacks evidence.' }
    ],
    choice: { prompt: 'Complete: "Aussi brillante que ___ cette analyse, elle reste incomplète."', options: ['est', 'soit', 'sera', 'était'], correctIndex: 1, explanation: 'Aussi + adjective + que always governs the subjunctive (soit).' },
    cloze: { sentence: 'Aussi étonnant que cela ___ paraître, le projet a réussi.', translation: 'As astonishing as it may seem, the project succeeded.', answer: 'puisse', hint: 'pouvoir (subjonctif, il)', explanation: 'Que cela puisse paraître = as it may seem.' },
    build: { english: 'Be that as it may, we move forward.', tokens: ['Quoi', "qu'il", 'en', 'soit,', 'nous', 'avançons.'], answer: "Quoi qu'il en soit, nous avançons.", explanation: 'Quoi qu’il en soit = be that as it may.' },
    speak: { target: 'Aussi ambitieux que soit cet objectif, il demeure à notre portée.', english: 'However ambitious this goal may be, it remains within our reach.', explanation: 'À notre portée = within our reach.' }
  }),
  mk({
    id: 'fr-l64', unit: 'Unit 16 · Mastery & Rhetoric', level: 'C2',
    title: 'Passé Antérieur & Concordance des Temps',
    subtitle: 'Decode literary time architecture in Balzac, Hugo, Camus, and essays',
    durationMin: 8,
    heading: 'Passé Simple + Passé Antérieur',
    body: 'In literary narrative, just as plus-que-parfait precedes passé composé, passé antérieur (passé simple of avoir/être + participle: il eut fini, il fut parti) precedes passé simple after dès que, lorsque, or à peine.',
    examples: [
      { target: 'Dès qu’il eut refermé le livre, le silence retomba sur la pièce.', english: 'As soon as he had closed the book, silence fell over the room.' },
      { target: 'À peine fût-elle sortie que la cloche sonna.', english: 'Scarcely had she stepped out than the bell rang.' }
    ],
    choice: { prompt: 'Which tense pairs naturally with "éclata" after "À peine ... -il terminé"?', options: ['a', 'eut', 'avait', 'aurait'], correctIndex: 1, explanation: 'Literary passé simple (éclata) pairs with passé antérieur (eut-il terminé).' },
    cloze: { sentence: 'Lorsqu’ils ___ atteint le sommet, le brouillard se dissipa.', translation: 'When they had reached the summit, the fog cleared.', answer: 'eurent', hint: 'avoir (passé simple, ils)', explanation: 'Ils eurent atteint = passé antérieur.' },
    build: { english: 'As soon as he finished, he stood up.', tokens: ['Dès', "qu'il", 'eut', 'fini,', 'il', 'se', 'leva.'], answer: "Dès qu'il eut fini, il se leva.", explanation: 'Classic literary sequence.' },
    speak: { target: 'Dès qu’elle eut prononcé ces mots, toute l’assemblée applaudit.', english: 'As soon as she spoke those words, the whole assembly applauded.', explanation: 'Pronounce eut like French u.' }
  }),
  mk({
    id: 'fr-l65', unit: 'Unit 17 · Rhetoric, Law & Philosophy', level: 'C2',
    title: 'Rhetorical Precision: Correlatives & Antithesis',
    subtitle: 'Structure memorable speeches with non seulement... mais encore and tantôt... tantôt',
    durationMin: 8,
    heading: 'Classical French Balance',
    body: 'Master elevated correlative pairs: "non seulement ..., mais encore ...", "tantôt ..., tantôt ..." (now ..., now ...), "d’autant plus que ..." (all the more so because), "loin de + inf." (far from doing).',
    examples: [
      { target: 'Loin de clore le débat, cette découverte en renouvelle les termes.', english: 'Far from closing the debate, this discovery renews its terms.' },
      { target: 'Ce choix est d’autant plus pertinent que les délais sont courts.', english: 'This choice is all the more pertinent as deadlines are short.' }
    ],
    choice: { prompt: 'What does "d’autant plus que" mean?', options: ['Even less because', 'All the more so because', 'At the same time as', 'Despite the fact that'], correctIndex: 1, explanation: 'D’autant plus que = all the more so because.' },
    cloze: { sentence: '___ de décourager l’équipe, cet obstacle a renforcé sa détermination.', translation: 'Far from discouraging the team, this obstacle strengthened its resolve.', answer: 'Loin', hint: 'far', explanation: 'Loin de + infinitive = far from.' },
    build: { english: 'Not only does he listen, but he also acts.', tokens: ['Non', 'seulement', 'il', 'écoute,', 'mais', 'encore', 'il', 'agit.'], answer: 'Non seulement il écoute, mais encore il agit.', explanation: 'Polished C2 correlative.' },
    speak: { target: 'Loin de s’opposer, la rigueur et l’imagination se nourrissent mutuellement.', english: 'Far from opposing each other, rigor and imagination nourish one another.', explanation: 'Smooth liaison in se nourrissent.' }
  }),
  mk({
    id: 'fr-l66', unit: 'Unit 17 · Rhetoric, Law & Philosophy', level: 'C2',
    title: 'Subtle Synonyms & Near-Homophones',
    subtitle: 'Distinguish amener/apporter, évoquer/invoquer, conjoncture/conjecture',
    durationMin: 7,
    heading: 'Razor-Sharp Word Choice',
    body: 'C2 fluency shines in exact lexical distinctions: conjoncture (economic/political climate) vs. conjecture (hypothesis); évoquer (bring up/evoke) vs. invoquer (cite as justification); pallier quelque chose (NEVER "pallier à"!).',
    examples: [
      { target: 'Cette mesure vise à pallier le manque de personnel.', english: 'This measure aims to make up for the staff shortage.' },
      { target: 'Il ne faut pas confondre une simple conjecture avec un fait établi.', english: 'One must not confuse a mere conjecture with an established fact.' }
    ],
    choice: { prompt: 'Which construction is correct in strict French?', options: ['pallier à un manque', 'pallier un manque', 'pallier de un manque', 'pallier sur un manque'], correctIndex: 1, explanation: 'Pallier is directly transitive: pallier un manque (no "à").' },
    cloze: { sentence: 'Dans cette ___ économique délicate, la prudence s’impose.', translation: 'In this delicate economic climate, caution is called for.', answer: 'conjoncture', hint: 'economic/current situation', explanation: 'Conjoncture = prevailing economic/political situation.' },
    build: { english: 'He cited force majeure.', tokens: ['Il', 'a', 'invoqué', 'un', 'cas', 'de', 'force', 'majeure.'], answer: 'Il a invoqué un cas de force majeure.', explanation: 'Invoquer = to invoke/cite as justification.' },
    speak: { target: 'Il convient de ne pas confondre conjecture et certitude.', english: 'One should not confuse conjecture with certainty.', explanation: 'Keep conjecture distinct from conjoncture.' }
  }),
  mk({
    id: 'fr-l67', unit: 'Unit 17 · Rhetoric, Law & Philosophy', level: 'C2',
    title: 'Irony, Litotes & French Understatement',
    subtitle: 'Read between the lines of French wit, critique, and cultural humor',
    durationMin: 7,
    heading: 'Saying More by Saying Less',
    body: 'French excels at litotes (understatement): "Ce n’est pas faux" (that’s quite true), "Il n’est pas dénué de talent" (he’s very talented), "On a connu pire" (it was actually great), "C’est le moins qu’on puisse dire" (to say the least).',
    examples: [
      { target: 'Son intervention n’est pas passée inaperçue, c’est le moins qu’on puisse dire.', english: 'His speech did not go unnoticed, to say the least.' },
      { target: 'Ce vin n’est pas tout à fait désagréable !', english: 'This wine is not altogether unpleasant! (= delicious)' }
    ],
    choice: { prompt: 'What does "Il n’est pas dénué d’humour" really convey?', options: ['He has zero sense of humor', 'He is quite witty / genuinely funny', 'He is angry', 'He never speaks'], correctIndex: 1, explanation: 'Classic French litotes: "not devoid of humor" = notably witty.' },
    cloze: { sentence: 'Le débat a été animé, c’est le ___ qu’on puisse dire.', translation: 'The debate was lively, to say the least.', answer: 'moins', hint: 'least', explanation: 'C’est le moins qu’on puisse dire = to say the least.' },
    build: { english: 'We have seen worse!', tokens: ['On', 'a', 'connu', 'pire !'], answer: 'On a connu pire !', explanation: 'Wry French understatement for something enjoyable.' },
    speak: { target: 'Cette proposition ne manque assurément pas d’audace.', english: 'This proposal certainly does not lack boldness.', explanation: 'Deliver with a light, understated tone.' }
  }),
  mk({
    id: 'fr-l68', unit: 'Unit 17 · Rhetoric, Law & Philosophy', level: 'C2',
    title: 'Philosophy, Ideas & Essay Craft (La Dissertation)',
    subtitle: 'Engage with Cartesian clarity, problematization, and abstract French',
    durationMin: 8,
    heading: 'Problématiser un Sujet',
    body: 'French intellectual discourse loves unpacking assumptions: "Dans quelle mesure...", "Il s’agit moins de ... que de ...", "Sous cet angle...", "Autrement dit...".',
    examples: [
      { target: 'Il s’agit moins d’opposer tradition et innovation que de les articuler.', english: 'It is less a matter of opposing tradition and innovation than of connecting them.' },
      { target: 'Dans quelle mesure la langue façonne-t-elle notre perception du réel ?', english: 'To what extent does language shape our perception of reality?' }
    ],
    choice: { prompt: 'Which phrase means "To what extent..."?', options: ['Dans quelle mesure', 'À quel prix', 'En quel honneur', 'Pour quelle raison'], correctIndex: 0, explanation: 'Dans quelle mesure is the classic essay framing question.' },
    cloze: { sentence: 'Il s’agit ___ de convaincre que d’inviter à réfléchir.', translation: 'It is less about convincing than about inviting reflection.', answer: 'moins', hint: 'less', explanation: 'Il s’agit moins de A que de B = it is less about A than B.' },
    build: { english: 'In other words, context is everything.', tokens: ['Autrement', 'dit,', 'le', 'contexte', 'est', 'essentiel.'], answer: 'Autrement dit, le contexte est essentiel.', explanation: 'Autrement dit = in other words.' },
    speak: { target: 'Sous cet angle, la contradiction n’est qu’apparente.', english: 'From this angle, the contradiction is only apparent.', explanation: 'Keep sous cet_angle smoothly linked.' }
  }),
  mk({
    id: 'fr-l69', unit: 'Unit 18 · Living Mastery', level: 'C2',
    title: 'Arts, Cinema & Cultural Criticism',
    subtitle: 'Discuss Nouvelle Vague film, architecture, and gastronomy like a critic',
    durationMin: 7,
    heading: 'The Vocabulary of Taste & Craft',
    body: 'Express aesthetic judgment with nuance: la mise en scène (direction/staging), le clair-obscur (chiaroscuro), la sobriété (restraint), un parti pris (an artistic stance), en filigrane (implicitly woven beneath the surface).',
    examples: [
      { target: 'Le cinéaste choisit une mise en scène d’une grande sobriété.', english: 'The filmmaker chooses staging of great restraint.' },
      { target: 'On devine en filigrane une critique tendre de la vie moderne.', english: 'One senses beneath the surface a tender critique of modern life.' }
    ],
    choice: { prompt: 'What does "en filigrane" mean metaphorically?', options: ['In bright neon letters', 'Subtly / implicitly woven between the lines', 'Completely absent', 'Spoken loudly'], correctIndex: 1, explanation: 'En filigrane ("as a watermark") means subtly present beneath the surface.' },
    cloze: { sentence: 'C’est un ___ pris esthétique audacieux qui fonctionne à merveille.', translation: 'It is a bold aesthetic stance that works wonderfully.', answer: 'parti', hint: 'parti pris', explanation: 'Un parti pris = a deliberate artistic choice/stance.' },
    build: { english: 'The staging is remarkably restrained.', tokens: ['La', 'mise', 'en', 'scène', 'est', "d'une", 'grande', 'sobriété.'], answer: "La mise en scène est d'une grande sobriété.", explanation: 'D’une grande sobriété = of great restraint.' },
    speak: { target: 'Ce film captive par la justesse de ses silences.', english: 'This film captivates through the rightness of its silences.', explanation: 'La justesse = exactness / emotional truth.' }
  }),
  mk({
    id: 'fr-l70', unit: 'Unit 18 · Living Mastery', level: 'C2',
    title: 'Spoken Mastery: Fast Contractions, Liaison & Prosody',
    subtitle: 'Understand rapid native French (chuis, y a, t’as) while speaking cleanly',
    durationMin: 7,
    heading: 'Decoding Everyday Oral Speed',
    body: 'In fast spoken French, "ne" drops ("Je sais pas"), "il y a" becomes "y a", "tu as" becomes "t’as", and "je suis" can blur into "chuis". Meanwhile, obligatory liaisons (les_enfants, nous_avons) stay rock solid.',
    examples: [
      { target: 'Je ne sais pas ce qu’il en pense. (Spoken: J’sais pas c’qu’il en pense.)', english: 'I don’t know what he thinks about it.' },
      { target: 'Il n’y a aucun problème ! (Spoken: Y a aucun problème !)', english: 'There is no problem at all!' }
    ],
    choice: { prompt: 'In fast casual French, what is "chuis" a contraction of?', options: ['je suis', 'tu es', 'je sais', 'chez lui'], correctIndex: 0, explanation: 'Fast speech blends "je suis" into "chuis" — great to recognize by ear!' },
    cloze: { sentence: 'La liaison est obligatoire entre "les" et "___" (les amis).', translation: 'Liaison is obligatory between "les" and "amis".', answer: 'amis', hint: 'friends', explanation: 'Article + vowel-initial noun always takes liaison: les_amis.' },
    build: { english: 'I have no idea what happened.', tokens: ['Je', "n'ai", 'aucune', 'idée', 'de', 'ce', 'qui', "s'est", 'passé.'], answer: "Je n'ai aucune idée de ce qui s'est passé.", explanation: 'Clean standard French equivalent.' },
    speak: { target: 'Les amis que nous avons invités arrivent dans dix minutes.', english: 'The friends we invited are arriving in ten minutes.', explanation: 'Hit the liaisons in les_amis and nous_avons.' }
  }),
  mk({
    id: 'fr-l71', unit: 'Unit 18 · Living Mastery', level: 'C2',
    title: 'Proverbs, Literary Allusions & Living Metaphors',
    subtitle: 'Wield timeless French sayings with effortless cultural fluency',
    durationMin: 7,
    heading: 'Cultural Shorthand',
    body: 'Recognize and deploy living French expressions: "petit à petit, l’oiseau fait son nid" (step by step), "mettre les points sur les i" (set the record straight), "avoir carte blanche" (free rein), "tenir tête à" (stand up to).',
    examples: [
      { target: 'Il a fallu mettre les points sur les i dès le début de la négociation.', english: 'It was necessary to set the record straight from the start of the negotiation.' },
      { target: 'Petit à petit, l’oiseau fait son nid.', english: 'Little by little, the bird builds its nest.' }
    ],
    choice: { prompt: 'What does "mettre les points sur les i" mean?', options: ['To proofread a novel', 'To clarify things firmly and unmistakably', 'To hesitate endlessly', 'To decorate a room'], correctIndex: 1, explanation: 'Literally "dot the i’s": to make things unmistakably clear.' },
    cloze: { sentence: 'La direction lui a donné ___ blanche pour repenser le projet.', translation: 'Management gave her free rein to redesign the project.', answer: 'carte', hint: 'carte blanche', explanation: 'Donner carte blanche = give full freedom.' },
    build: { english: 'Step by step, mastery comes.', tokens: ['Petit', 'à', 'petit,', 'la', 'maîtrise', 'vient.'], answer: 'Petit à petit, la maîtrise vient.', explanation: 'Petit à petit = little by little.' },
    speak: { target: 'Mieux vaut prévenir que guérir.', english: 'Prevention is better than cure.', explanation: 'A classic proverb used in medicine and daily life alike.' }
  }),
  mk({
    id: 'fr-l72', unit: 'Unit 18 · Living Mastery', level: 'C2',
    title: 'C2 Capstone: Complete Mastery of French',
    subtitle: 'Celebrate A1→C2 fluency with full stylistic, cultural, and intellectual command',
    durationMin: 8,
    heading: 'Maîtrise Complète du Français',
    body: 'You have journeyed from your first "Bonjour !" through Foundations, everyday France and Québec dialects, subjunctive nuance, literary past tenses, and C2 rhetorical mastery. French is now a living instrument you can think, read, and converse in freely.',
    examples: [
      { target: 'C’est précisément dans la nuance que la langue française révèle toute sa beauté.', english: 'It is precisely in nuance that the French language reveals all its beauty.' },
      { target: 'Quoi qu’il en soit, chaque conversation ouvre désormais un nouvel horizon.', english: 'Be that as it may, every conversation now opens a new horizon.' }
    ],
    choice: { prompt: 'Which sentence exemplifies flawless C2 French style?', options: [
      'Aussi exigeant que soit cet apprentissage, il en vaut amplement la peine.',
      'Malgré que cet apprentissage est exigeant, il vaut la peine.',
      'Si j’aurais su, j’avais appris plus tôt.',
      'Nous devons pallier à ce problème vite.'
    ], correctIndex: 0, explanation: 'Flawless concessive subjunctive (Aussi exigeant que soit...) + idiomatic valoir amplement la peine.' },
    cloze: { sentence: 'Encore ___ -il pratiquer avec plaisir pour garder une langue vivante.', translation: 'Still, one must practice with pleasure to keep a language alive.', answer: 'faut', hint: 'falloir', explanation: 'Encore faut-il + infinitive.' },
    build: { english: 'Every language opens a new world.', tokens: ['Chaque', 'langue', 'ouvre', 'un', 'nouveau', 'monde.'], answer: 'Chaque langue ouvre un nouveau monde.', explanation: 'Bravo pour tout ce parcours !' },
    speak: { target: 'Félicitations ! Vous maîtrisez désormais le français du niveau A1 au niveau C2.', english: 'Congratulations! You now master French from level A1 to level C2.', explanation: 'Deliver with pride and crisp French prosody.' }
  })
];

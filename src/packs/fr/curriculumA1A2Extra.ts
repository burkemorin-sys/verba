import { Lesson } from '../../types';

interface LessonSpec {
  id: string;
  unit: string;
  level: 'A1' | 'A2';
  title: string;
  subtitle: string;
  durationMin: number;
  heading: string;
  body: string;
  tip?: string;
  examples: { target: string | Record<string, string>; english: string; note?: string }[];
  choice: { prompt: string; options: string[]; correctIndex: number; explanation: string };
  cloze: { sentence: string; translation: string; answer: string; hint?: string; explanation: string };
  build: { english: string; tokens: string[]; answer: string; explanation: string };
  speak: { target: string; english: string; explanation: string };
}

function mk(s: LessonSpec): Lesson {
  return {
    id: s.id,
    unit: s.unit,
    level: s.level,
    title: s.title,
    subtitle: s.subtitle,
    durationMin: s.durationMin,
    concepts: [{ heading: s.heading, body: s.body, tip: s.tip, examples: s.examples }],
    exercises: [
      { type: 'choice', ...s.choice },
      { type: 'cloze', ...s.cloze },
      { type: 'build', ...s.build },
      { type: 'speak', ...s.speak }
    ]
  };
}

export const frCurriculumA1Extra: Lesson[] = [
  mk({
    id: 'fr-l5', unit: 'Unit 2 · Everyday Life', level: 'A1',
    title: 'Numbers 0–100, Prices & Telling Time',
    subtitle: 'Handle café bills, train times, and French 70/80/90 math effortlessly',
    durationMin: 7,
    heading: 'French Counting & 24-Hour Clock',
    body: 'Standard French builds 70 as soixante-dix (60+10), 80 as quatre-vingts (4×20), and 90 as quatre-vingt-dix. Train and flight schedules use the 24-hour clock (14h30 = quatorze heures trente).',
    tip: 'Ask prices with "C’est combien ?" or "Ça coûte combien ?".',
    examples: [
      { target: 'Il est huit heures et demie.', english: 'It is eight thirty.' },
      { target: 'Ça coûte quatre-vingts euros.', english: 'It costs eighty euros.' }
    ],
    choice: { prompt: 'How do you say 90 in France and Québec?', options: ['soixante-dix', 'quatre-vingts', 'quatre-vingt-dix', 'neuf-dix'], correctIndex: 2, explanation: '90 = quatre-vingt-dix (4×20 + 10).' },
    cloze: { sentence: 'Excusez-moi, quelle ___ est-il ?', translation: 'Excuse me, what time is it?', answer: 'heure', hint: 'hour / time', explanation: 'Quelle heure est-il ? = What time is it?' },
    build: { english: 'The train leaves at nine thirty.', tokens: ['Le', 'train', 'part', 'à', 'neuf', 'heures', 'trente.'], answer: 'Le train part à neuf heures trente.', explanation: 'Use à + hour for "at [time]".' },
    speak: { target: 'Excusez-moi, ça coûte combien ?', english: 'Excuse me, how much does this cost?', explanation: 'Pronounce combien with a clear nasal -on and -in.' }
  }),
  mk({
    id: 'fr-l6', unit: 'Unit 2 · Everyday Life', level: 'A1',
    title: 'Ordering Food & Partitive Articles (du, de la, des)',
    subtitle: 'Order naturally in bistros, markets, and bakeries',
    durationMin: 7,
    heading: 'Saying "Some" with Food & Drinks',
    body: 'French never drops the article before uncountable food: use du (masc.), de la (fem.), de l’ (vowel), or des (plural). After negation (ne ... pas), all of them shrink to plain de.',
    examples: [
      { target: 'Je prends du pain, du fromage et de l’eau.', english: 'I’ll have some bread, cheese, and water.' },
      { target: 'Je ne bois pas de vin.', english: 'I don’t drink wine.' }
    ],
    choice: { prompt: 'Complete: "Non merci, je ne mange pas ___ viande."', options: ['de la', 'du', 'de', 'des'], correctIndex: 2, explanation: 'After ne ... pas, partitive articles become plain de.' },
    cloze: { sentence: 'Le matin, elle boit ___ thé vert.', translation: 'In the morning she drinks green tea.', answer: 'du', hint: 'partitive masculine', explanation: 'Thé is masculine → du thé.' },
    build: { english: 'The check, please.', tokens: ["L'addition,", "s'il", 'vous', 'plaît.'], answer: "L'addition, s'il vous plaît.", explanation: 'In Québec you will also hear "La facture, s’il vous plaît."' },
    speak: { target: 'Je vais prendre du poisson avec des légumes.', english: 'I will have fish with vegetables.', explanation: 'Link des + légumes cleanly.' }
  }),
  mk({
    id: 'fr-l7', unit: 'Unit 2 · Everyday Life', level: 'A1',
    title: 'Aller, Contractions (au / à la / aux) & Near Future',
    subtitle: 'Talk about where you are going and what you are about to do',
    durationMin: 7,
    heading: 'Aller + Place & Aller + Infinitive',
    body: 'à + le always contracts to au (au parc), and à + les contracts to aux (aux États-Unis). Pair present aller with any infinitive to form the near future: "Je vais visiter Lyon."',
    examples: [
      { target: 'Nous allons au marché ce matin.', english: 'We are going to the market this morning.' },
      { target: 'Je vais apprendre le français cette année.', english: 'I am going to learn French this year.' }
    ],
    choice: { prompt: 'Choose the right contraction: "Il va ___ cinéma ce soir."', options: ['à le', 'au', 'à la', 'aux'], correctIndex: 1, explanation: 'Cinéma is masculine: à + le → au cinéma.' },
    cloze: { sentence: 'Demain, nous ___ visiter le musée d’Orsay.', translation: 'Tomorrow we are going to visit the Musée d’Orsay.', answer: 'allons', hint: 'aller (nous)', explanation: 'nous allons + infinitive = we are going to...' },
    build: { english: 'She is going to take the train.', tokens: ['Elle', 'va', 'prendre', 'le', 'train.'], answer: 'Elle va prendre le train.', explanation: 'Aller + infinitive expresses near-future plans.' },
    speak: { target: 'Ce soir, nous allons au restaurant.', english: 'Tonight we are going to the restaurant.', explanation: 'Link nous + allons with a soft z-sound.' }
  }),
  mk({
    id: 'fr-l8', unit: 'Unit 2 · Everyday Life', level: 'A1',
    title: 'Asking Questions Three Ways',
    subtitle: 'Use intonation, Est-ce que, and polite inversion with ease',
    durationMin: 7,
    heading: 'Three Registers of French Questions',
    body: '1. Everyday speech: raise your voice at the end ("Tu viens ?"). 2. Standard clear questions: put "Est-ce que" up front ("Est-ce que tu viens ?"). 3. Formal/polite: invert subject and verb ("Avez-vous une table ?").',
    examples: [
      { target: 'Où est la gare la plus proche ?', english: 'Where is the nearest train station?' },
      { target: 'Est-ce que vous parlez anglais ?', english: 'Do you speak English?' }
    ],
    choice: { prompt: 'Which question is the clearest polite way to ask "Can you help me?"', options: ['Tu aides moi ?', 'Pouvez-vous m’aider ?', 'Est-ce que aider ?', 'Vous pouvez aider moi ?'], correctIndex: 1, explanation: 'Pouvez-vous m’aider ? is polite and natural.' },
    cloze: { sentence: '___ -ce que le musée est ouvert aujourd’hui ?', translation: 'Is the museum open today?', answer: 'Est', hint: 'Est-ce que', explanation: 'Est-ce que turns any statement into a yes/no question.' },
    build: { english: 'Where is the pharmacy, please?', tokens: ['Où', 'est', 'la', 'pharmacie,', "s'il", 'vous', 'plaît ?'], answer: "Où est la pharmacie, s'il vous plaît ?", explanation: 'Où est... ? = Where is... ?' },
    speak: { target: 'Pouvez-vous parler un peu plus lentement ?', english: 'Can you speak a little more slowly?', explanation: 'Raise your pitch gently at the end of the question.' }
  }),
  mk({
    id: 'fr-l9', unit: 'Unit 3 · People & Places', level: 'A1',
    title: 'Family, Possessives (mon / ma / mes) & Descriptions',
    subtitle: 'Talk about family members and agree adjectives by gender',
    durationMin: 7,
    heading: 'Possessives Match the Thing Owned',
    body: 'In French, mon/ma/mes and son/sa/ses match the gender of the noun, not the owner! Exception: before a feminine noun starting with a vowel, use mon/ton/son for smooth sound (mon amie).',
    examples: [
      { target: 'Ma sœur habite à Québec avec son mari.', english: 'My sister lives in Quebec City with her husband.' },
      { target: 'C’est mon amie Claire.', english: 'This is my friend Claire.' }
    ],
    choice: { prompt: 'Which possessive goes before "amie" (feminine, starts with vowel)?', options: ['ma amie', 'mon amie', 'mes amie', 'le amie'], correctIndex: 1, explanation: 'Use mon/ton/son before feminine singular nouns starting with a vowel: mon amie.' },
    cloze: { sentence: 'Voici ___ parents et ma petite sœur.', translation: 'Here are my parents and my little sister.', answer: 'mes', hint: 'my (plural)', explanation: 'Plural nouns always take mes/tes/ses regardless of gender.' },
    build: { english: 'My brother is very kind.', tokens: ['Mon', 'frère', 'est', 'très', 'gentil.'], answer: 'Mon frère est très gentil.', explanation: 'Frère is masculine singular → mon.' },
    speak: { target: 'Ma famille habite près de la mer.', english: 'My family lives near the sea.', explanation: 'Pronounce famille with a soft "y" glide.' }
  }),
  mk({
    id: 'fr-l10', unit: 'Unit 3 · People & Places', level: 'A1',
    title: 'Weather, Seasons & Faire Expressions',
    subtitle: 'Chat about the weather like a local with il fait and il y a',
    durationMin: 6,
    heading: 'Il fait + Adjective · Il y a + Noun',
    body: 'French describes most weather with "il fait" (il fait beau, il fait chaud, il fait froid) or "il y a" (il y a du vent, il y a du soleil), plus direct verbs il pleut (it’s raining) and il neige (it’s snowing).',
    examples: [
      { target: 'Il fait très beau aujourd’hui à Nice.', english: 'The weather is very nice today in Nice.' },
      { target: 'En hiver à Montréal, il neige souvent.', english: 'In winter in Montreal, it often snows.' }
    ],
    choice: { prompt: 'How do you say "It is cold today"?', options: ['Il est froid aujourd’hui.', 'Il fait froid aujourd’hui.', 'Il a froid aujourd’hui.', 'C’est froid le temps.'], correctIndex: 1, explanation: 'Weather uses il fait + adjective: Il fait froid.' },
    cloze: { sentence: 'Prends un parapluie, il ___ dehors !', translation: 'Take an umbrella, it is raining outside!', answer: 'pleut', hint: 'pleuvoir (il)', explanation: 'Il pleut = It is raining.' },
    build: { english: 'It is sunny this morning.', tokens: ['Il', 'y', 'a', 'du', 'soleil', 'ce', 'matin.'], answer: 'Il y a du soleil ce matin.', explanation: 'Il y a du soleil = It is sunny.' },
    speak: { target: 'Il fait très beau aujourd’hui !', english: 'The weather is very nice today!', explanation: 'Keep the final -t in fait silent.' }
  }),
  mk({
    id: 'fr-l11', unit: 'Unit 3 · People & Places', level: 'A1',
    title: 'Daily Routines & Reflexive Verbs',
    subtitle: 'Describe your morning and evening with se lever, se préparer, se coucher',
    durationMin: 7,
    heading: 'Reflexive Pronouns (me, te, se, nous, vous)',
    body: 'Daily routine verbs often include a reflexive pronoun right before the verb: je me lève (I get up), tu te dépêches (you hurry), nous nous promenons (we take a walk).',
    examples: [
      { target: 'Je me lève à sept heures et je prends mon café.', english: 'I get up at seven and have my coffee.' },
      { target: 'Le soir, nous nous couchons vers onze heures.', english: 'In the evening we go to bed around eleven.' }
    ],
    choice: { prompt: 'Complete: "Nous ___ promenons dans le jardin."', options: ['se', 'nous', 'me', 'vous'], correctIndex: 1, explanation: 'Nous pairs with nous: nous nous promenons.' },
    cloze: { sentence: 'Elle ___ prépare rapidement avant le travail.', translation: 'She gets ready quickly before work.', answer: 'se', hint: 'reflexive (il/elle)', explanation: 'il/elle/on takes se.' },
    build: { english: 'I get up early on Monday.', tokens: ['Je', 'me', 'lève', 'tôt', 'le', 'lundi.'], answer: 'Je me lève tôt le lundi.', explanation: 'le lundi = on Mondays.' },
    speak: { target: 'Je me lève tôt tous les matins.', english: 'I get up early every morning.', explanation: 'Pronounce lève with an open è sound.' }
  }),
  mk({
    id: 'fr-l12', unit: 'Unit 3 · People & Places', level: 'A1',
    title: 'A1 Checkpoint: Passé Composé Basics',
    subtitle: 'Talk about yesterday using avoir and être + past participle',
    durationMin: 8,
    heading: 'Your First Past Tense',
    body: 'Most verbs form the passé composé with avoir + past participle (-er → -é, -ir → -i, -re → -u): j’ai parlé, j’ai fini. Motion verbs like aller, venir, arriver, and partir use être: je suis allé(e).',
    examples: [
      { target: 'Hier, j’ai visité le musée du Louvre.', english: 'Yesterday I visited the Louvre museum.' },
      { target: 'Nous sommes arrivés à huit heures.', english: 'We arrived at eight o’clock.' }
    ],
    choice: { prompt: 'Complete: "Hier, nous ___ mangé dans un petit bistrot."', options: ['sommes', 'avons', 'allons', 'étions'], correctIndex: 1, explanation: 'Manger takes avoir: nous avons mangé.' },
    cloze: { sentence: 'Elle ___ partie tôt ce matin.', translation: 'She left early this morning.', answer: 'est', hint: 'être (elle)', explanation: 'Partir takes être + feminine agreement (-e).' },
    build: { english: 'Yesterday I bought fresh bread.', tokens: ['Hier,', "j'ai", 'acheté', 'du', 'pain', 'frais.'], answer: "Hier, j'ai acheté du pain frais.", explanation: 'Acheter → j’ai acheté.' },
    speak: { target: 'Hier, j’ai visité un musée magnifique.', english: 'Yesterday I visited a magnificent museum.', explanation: 'Link un + musée smoothly and soften gn in magnifique.' }
  })
];

export const frCurriculumA2: Lesson[] = [
  mk({
    id: 'fr-l13', unit: 'Unit 4 · Past & Travel', level: 'A2',
    title: 'Passé Composé with Irregular Participles',
    subtitle: 'Master eu, été, fait, pris, vu, bu, lu, and écrit',
    durationMin: 8,
    heading: 'High-Frequency Irregular Participles',
    body: 'Several core verbs have short irregular past participles: avoir → eu, être → été, faire → fait, prendre → pris, voir → vu, boire → bu, lire → lu, écrire → écrit.',
    examples: [
      { target: 'J’ai pris le TGV jusqu’à Bordeaux.', english: 'I took the TGV to Bordeaux.' },
      { target: 'Nous avons vu un film excellent hier soir.', english: 'We saw an excellent film last night.' }
    ],
    choice: { prompt: 'What is the past participle of "prendre"?', options: ['prendu', 'pris', 'prendé', 'prisé'], correctIndex: 1, explanation: 'Prendre → pris (j’ai pris).' },
    cloze: { sentence: 'Tu as déjà ___ ce roman français ?', translation: 'Have you already read this French novel?', answer: 'lu', hint: 'lire (past participle)', explanation: 'Lire → lu.' },
    build: { english: 'We had a great evening.', tokens: ['Nous', 'avons', 'eu', 'une', 'super', 'soirée.'], answer: 'Nous avons eu une super soirée.', explanation: 'Avoir → eu (pronounced like French "u").' },
    speak: { target: 'J’ai fait une longue promenade au bord du fleuve.', english: 'I took a long walk along the river.', explanation: 'Pronounce fait without the final -t.' }
  }),
  mk({
    id: 'fr-l14', unit: 'Unit 4 · Past & Travel', level: 'A2',
    title: 'DR MRS VANDERTRAMP — Mastering Être Verbs',
    subtitle: 'Use être and subject agreement with confidence in past stories',
    durationMin: 8,
    heading: 'Motion, Change of State & Reflexives',
    body: 'The 16 verbs of movement/change (aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir, devenir, revenir, rentrer, retourner) and ALL reflexive verbs take être in the passé composé, with gender/number agreement.',
    examples: [
      { target: 'Mes sœurs sont venues nous rendre visite.', english: 'My sisters came to visit us.' },
      { target: 'Je me suis levé tôt pour prendre l’avion.', english: 'I got up early to catch the plane.' }
    ],
    choice: { prompt: 'Choose the right form: "Claire et Sophie sont ___ à minuit."', options: ['rentré', 'rentrés', 'rentrée', 'rentrées'], correctIndex: 3, explanation: 'Feminine plural subject + être → rentrées.' },
    cloze: { sentence: 'Ils ___ partis avant le lever du soleil.', translation: 'They left before sunrise.', answer: 'sont', hint: 'être (ils)', explanation: 'Partir uses être: ils sont partis.' },
    build: { english: 'She arrived at the station on time.', tokens: ['Elle', 'est', 'arrivée', 'à', 'la', 'gare', 'à', "l'heure."], answer: "Elle est arrivée à la gare à l'heure.", explanation: 'Arriver takes être + -e for elle.' },
    speak: { target: 'Nous sommes rentrés très tard hier soir.', english: 'We got home very late last night.', explanation: 'Link nous + sommes and keep -s in rentrés silent.' }
  }),
  mk({
    id: 'fr-l15', unit: 'Unit 4 · Past & Travel', level: 'A2',
    title: 'Introducing the Imparfait (Used To / Was Doing)',
    subtitle: 'Describe childhood memories, habits, and background scenes',
    durationMin: 8,
    heading: 'The Easiest Stem Rule in French',
    body: 'Take the nous present stem (drop -ons) and add -ais, -ais, -ait, -ions, -iez, -aient. Literally only ONE verb is irregular: être → ét- (j’étais, nous étions).',
    examples: [
      { target: 'Quand j’étais petit, j’habitais à la campagne.', english: 'When I was little, I lived in the countryside.' },
      { target: 'Il faisait doux et les oiseaux chantaient.', english: 'It was mild and the birds were singing.' }
    ],
    choice: { prompt: 'What is the nous imparfait of "finir" (nous finissons)?', options: ['nous finions', 'nous finissions', 'nous finirons', 'nous finissons'], correctIndex: 1, explanation: 'Drop -ons from finissons → finiss- + -ions = nous finissions.' },
    cloze: { sentence: 'Autrefois, nous ___ tous les étés en Bretagne.', translation: 'In the past, we used to go to Brittany every summer.', answer: 'allions', hint: 'aller (imparfait, nous)', explanation: 'Allons → all- + -ions = allions.' },
    build: { english: 'When I was young, I played tennis.', tokens: ['Quand', "j'étais", 'jeune,', 'je', 'jouais', 'au', 'tennis.'], answer: "Quand j'étais jeune, je jouais au tennis.", explanation: 'Both clauses describe ongoing states/habits → imparfait.' },
    speak: { target: 'Il faisait beau et la rue était calme.', english: 'The weather was nice and the street was quiet.', explanation: 'faisait and était both end with the open "eh" sound.' }
  }),
  mk({
    id: 'fr-l16', unit: 'Unit 4 · Past & Travel', level: 'A2',
    title: 'Direct Object Pronouns (le, la, l’, les)',
    subtitle: 'Stop repeating nouns — place object pronouns right before the verb',
    durationMin: 7,
    heading: 'Replacing Direct Objects',
    body: 'Direct object pronouns sit BEFORE the conjugated verb (or before the infinitive when there are two verbs): "Je le vois" (I see him/it), "Je vais l’acheter" (I am going to buy it).',
    examples: [
      { target: 'Ce fromage ? Je l’adore !', english: 'This cheese? I love it!' },
      { target: 'Mes billets ? Je les ai réservés en ligne.', english: 'My tickets? I booked them online.' }
    ],
    choice: { prompt: 'How do you say "I am going to read it (le livre)"?', options: ['Je vais lire le.', 'Je le vais lire.', 'Je vais le lire.', 'Je vais lire lui.'], correctIndex: 2, explanation: 'With two verbs, the pronoun goes right before the infinitive: Je vais le lire.' },
    cloze: { sentence: 'Tu connais Marie ? — Oui, je ___ connais très bien.', translation: 'Do you know Marie? — Yes, I know her very well.', answer: 'la', hint: 'her (direct object)', explanation: 'Marie (feminine singular direct object) → la.' },
    build: { english: 'I see them every morning.', tokens: ['Je', 'les', 'vois', 'tous', 'les', 'matins.'], answer: 'Je les vois tous les matins.', explanation: 'les precedes the verb vois.' },
    speak: { target: 'Ce film est génial, je te le recommande !', english: 'This movie is great, I recommend it to you!', explanation: 'Keep te le flowing smoothly before recommande.' }
  }),
  mk({
    id: 'fr-l17', unit: 'Unit 5 · Shopping, Health & City', level: 'A2',
    title: 'Indirect Pronouns (lui, leur) + Y & En',
    subtitle: 'Sound truly fluent with y ("there / about it") and en ("some / of it")',
    durationMin: 8,
    heading: 'The Four Power Pronouns',
    body: 'Use lui/leur for people after à (je lui parle = I speak to him/her). Use y for places or à + thing (j’y vais = I’m going there). Use en for de + noun or quantities (j’en veux deux = I want two of them).',
    examples: [
      { target: 'Tu vas à Montréal ? — Oui, j’y vais jeudi.', english: 'Are you going to Montreal? — Yes, I’m going there Thursday.' },
      { target: 'Vous voulez du café ? — Oui, j’en prends une tasse.', english: 'Would you like some coffee? — Yes, I’ll have a cup of it.' }
    ],
    choice: { prompt: 'Complete: "Tu as téléphoné à tes parents ? — Oui, je ___ ai parlé."', options: ['les', 'leur', 'lui', 'en'], correctIndex: 1, explanation: 'Parler à (plural people) → leur.' },
    cloze: { sentence: 'Il reste des croissants ? — Oui, il ___ reste trois.', translation: 'Are there croissants left? — Yes, there are three left.', answer: 'en', hint: 'replaces de/des + noun', explanation: 'En replaces des croissants when a number follows.' },
    build: { english: 'I am going there tomorrow.', tokens: ["J'y", 'vais', 'demain.'], answer: "J'y vais demain.", explanation: 'y replaces à + place.' },
    speak: { target: 'Oui, j’en prends deux, s’il vous plaît.', english: 'Yes, I’ll take two of them, please.', explanation: 'Link j’en smoothly with a nasal -an.' }
  }),
  mk({
    id: 'fr-l18', unit: 'Unit 5 · Shopping, Health & City', level: 'A2',
    title: 'Comparisons & Superlatives (plus, moins, meilleur)',
    subtitle: 'Compare hotels, dishes, and cities with natural precision',
    durationMin: 7,
    heading: 'Regular vs. Irregular Comparisons',
    body: 'Use plus / moins / aussi + adjective + que. Watch the two essential irregulars: bon → meilleur (better), bien → mieux (better, adverb). Never say "plus bon"!',
    examples: [
      { target: 'Le train est plus rapide que la voiture.', english: 'The train is faster than the car.' },
      { target: 'C’est la meilleure boulangerie du quartier.', english: 'It is the best bakery in the neighborhood.' }
    ],
    choice: { prompt: 'How do you say "This wine is better than that one"?', options: ['Ce vin est plus bon que celui-là.', 'Ce vin est meilleur que celui-là.', 'Ce vin est mieux que celui-là.', 'Ce vin est plus meilleur.'], correctIndex: 1, explanation: 'Meilleur is the comparative of the adjective bon.' },
    cloze: { sentence: 'Elle parle français beaucoup ___ que l’an dernier.', translation: 'She speaks French much better than last year.', answer: 'mieux', hint: 'better (adverb)', explanation: 'With a verb (parler bien), use the adverb mieux.' },
    build: { english: 'Lyon is less expensive than Paris.', tokens: ['Lyon', 'est', 'moins', 'chère', 'que', 'Paris.'], answer: 'Lyon est moins chère que Paris.', explanation: 'moins + adjective + que = less ... than.' },
    speak: { target: 'C’est le meilleur café de la ville.', english: 'It is the best coffee in the city.', explanation: 'Pronounce meilleur with a soft palatal -ll-.' }
  }),
  mk({
    id: 'fr-l19', unit: 'Unit 5 · Shopping, Health & City', level: 'A2',
    title: 'Giving Directions & the Impératif',
    subtitle: 'Navigate streets, metro lines, and polite commands',
    durationMin: 7,
    heading: 'Tournez, Prenez, Continuez',
    body: 'Form commands from present tu/nous/vous without the subject pronoun. For -er verbs, drop the final -s in the tu form (Tourne à gauche !).',
    examples: [
      { target: 'Continuez tout droit, puis tournez à droite.', english: 'Continue straight ahead, then turn right.' },
      { target: 'Prenez la ligne 4 direction Porte de Clignancourt.', english: 'Take line 4 toward Porte de Clignancourt.' }
    ],
    choice: { prompt: 'Which is the correct informal (tu) command for "parler"?', options: ['Parles !', 'Parle !', 'Parlez !', 'Parlons !'], correctIndex: 1, explanation: '-er verbs drop the -s in the tu imperative: Parle !' },
    cloze: { sentence: '___ la deuxième rue à gauche après le pont.', translation: 'Take the second street on the left after the bridge.', answer: 'Prenez', hint: 'prendre (vous imperative)', explanation: 'Prenez = Take (formal/plural).' },
    build: { english: 'Go straight ahead for two hundred meters.', tokens: ['Allez', 'tout', 'droit', 'pendant', 'deux', 'cents', 'mètres.'], answer: 'Allez tout droit pendant deux cents mètres.', explanation: 'Tout droit = straight ahead.' },
    speak: { target: 'Tournez à gauche au feu rouge.', english: 'Turn left at the traffic light.', explanation: 'Keep the final -z in tournez silent.' }
  }),
  mk({
    id: 'fr-l20', unit: 'Unit 5 · Shopping, Health & City', level: 'A2',
    title: 'At the Doctor & Pharmacy (avoir mal à)',
    subtitle: 'Describe symptoms clearly and understand pharmacy advice',
    durationMin: 7,
    heading: 'Avoir mal au / à la / à l’ / aux',
    body: 'To say something hurts, use "j’ai mal" + à + definite article + body part: j’ai mal à la tête (headache), j’ai mal au dos (backache), j’ai mal aux dents (toothache).',
    examples: [
      { target: 'J’ai mal à la gorge depuis hier soir.', english: 'I have had a sore throat since last night.' },
      { target: 'Il faut prendre ce médicament deux fois par jour.', english: 'You must take this medicine twice a day.' }
    ],
    choice: { prompt: 'Complete: "J’ai mal ___ dos depuis ce matin."', options: ['à le', 'au', 'à la', 'aux'], correctIndex: 1, explanation: 'Dos is masculine: à + le → au dos.' },
    cloze: { sentence: 'J’ai très mal à la ___ aujourd’hui.', translation: 'I have a bad headache today.', answer: 'tête', hint: 'head', explanation: 'Avoir mal à la tête = to have a headache.' },
    build: { english: 'I need an appointment today.', tokens: ["J'ai", 'besoin', "d'un", 'rendez-vous', "aujourd'hui."], answer: "J'ai besoin d'un rendez-vous aujourd'hui.", explanation: 'Avoir besoin de = to need.' },
    speak: { target: 'J’ai mal à la gorge et un peu de fièvre.', english: 'I have a sore throat and a mild fever.', explanation: 'Pronounce fièvre cleanly with open è.' }
  }),
  mk({
    id: 'fr-l21', unit: 'Unit 6 · Future & Plans', level: 'A2',
    title: 'Futur Simple — Talking About Tomorrow & Next Year',
    subtitle: 'Form will-statements cleanly and learn the top irregular future stems',
    durationMin: 8,
    heading: 'Infinitive + Avoir Endings',
    body: 'Add -ai, -as, -a, -ons, -ez, -ont to the infinitive (drop final -e on -re verbs). Key irregular stems: être → ser-, avoir → aur-, aller → ir-, faire → fer-, pouvoir → pourr-, venir → viendr-.',
    examples: [
      { target: 'L’été prochain, nous irons au Québec.', english: 'Next summer we will go to Quebec.' },
      { target: 'Tu verras, cette ville te plaira beaucoup.', english: 'You will see, you will really like this city.' }
    ],
    choice: { prompt: 'What is "we will be" in the futur simple?', options: ['nous étions', 'nous sommes', 'nous serons', 'nous aurons'], correctIndex: 2, explanation: 'être has the future stem ser- → nous serons.' },
    cloze: { sentence: 'Demain, je ___ tout le dossier avant midi.', translation: 'Tomorrow I will finish the whole file before noon.', answer: 'finirai', hint: 'finir (futur simple, je)', explanation: 'Infinitive finir + -ai → finirai.' },
    build: { english: 'They will come next week.', tokens: ['Ils', 'viendront', 'la', 'semaine', 'prochaine.'], answer: 'Ils viendront la semaine prochaine.', explanation: 'Venir → viendr- + -ont.' },
    speak: { target: 'L’année prochaine, nous visiterons la Provence.', english: 'Next year we will visit Provence.', explanation: 'Link nous + visiterons smoothly.' }
  }),
  mk({
    id: 'fr-l22', unit: 'Unit 6 · Future & Plans', level: 'A2',
    title: 'Depuis, Pendant & Il y a — Time Markers',
    subtitle: 'Tell people how long you have studied French without English traps',
    durationMin: 7,
    heading: 'Ongoing vs. Completed Duration',
    body: 'Use depuis + PRESENT tense for actions that started in the past and are still happening ("J’apprends le français depuis six mois"). Use pendant for finished durations, and il y a for "ago".',
    examples: [
      { target: 'J’habite ici depuis trois ans.', english: 'I have been living here for three years.' },
      { target: 'Nous sommes arrivés il y a deux heures.', english: 'We arrived two hours ago.' }
    ],
    choice: { prompt: 'How do you say "I have been studying French for two months"?', options: ['J’ai étudié le français depuis deux mois.', 'J’étudie le français depuis deux mois.', 'J’étudie le français il y a deux mois.', 'J’ai étudié pour deux mois.'], correctIndex: 1, explanation: 'Ongoing duration uses present tense + depuis.' },
    cloze: { sentence: 'Il a travaillé à Genève ___ cinq ans.', translation: 'He worked in Geneva for five years.', answer: 'pendant', hint: 'for (completed duration)', explanation: 'Completed past duration takes pendant.' },
    build: { english: 'We met three years ago.', tokens: ['Nous', 'nous', 'sommes', 'rencontrés', 'il', 'y', 'a', 'trois', 'ans.'], answer: 'Nous nous sommes rencontrés il y a trois ans.', explanation: 'il y a + time = ... ago.' },
    speak: { target: 'J’apprends le français depuis un an.', english: 'I have been learning French for a year.', explanation: 'Keep the liaison in un_an.' }
  }),
  mk({
    id: 'fr-l23', unit: 'Unit 6 · Future & Plans', level: 'A2',
    title: 'France vs. Québec — Real Francophone Dialects',
    subtitle: 'Recognize everyday vocabulary differences between Paris and Montreal',
    durationMin: 6,
    heading: 'Two Rich Standard Varieties',
    body: 'French across France and Québec shares the same grammar and formal vocabulary, with colorful everyday differences: week-end / fin de semaine, petit-déjeuner / déjeuner, portable / cellulaire, voiture / char, de rien / bienvenue.',
    examples: [
      { target: { 'fr-FR': 'Bon week-end ! On se voit lundi.', 'fr-CA': 'Bonne fin de semaine ! On se voit lundi.' }, english: 'Have a good weekend! See you Monday.' },
      { target: { 'fr-FR': 'J’ai oublié mon portable dans la voiture.', 'fr-CA': 'J’ai oublié mon cellulaire dans le char.' }, english: 'I forgot my cell phone in the car.' }
    ],
    choice: { prompt: 'In Québec, what meal is "le déjeuner"?', options: ['Lunch', 'Breakfast', 'Dinner', 'A late-night snack'], correctIndex: 1, explanation: 'In Québec (and Belgium/Switzerland), déjeuner = breakfast, dîner = lunch, souper = dinner.' },
    cloze: { sentence: 'Au Québec, on dit souvent "bonne fin de ___" pour "bon week-end".', translation: 'In Quebec, people often say "bonne fin de semaine" for "have a good weekend".', answer: 'semaine', hint: 'week', explanation: 'Fin de semaine = weekend.' },
    build: { english: 'Welcome to Montreal!', tokens: ['Bienvenue', 'à', 'Montréal !'], answer: 'Bienvenue à Montréal !', explanation: 'Bienvenue also means "you’re welcome" in Québec.' },
    speak: { target: 'Passez une très belle fin de semaine !', english: 'Have a wonderful weekend!', explanation: 'Keep the vowel in belle open and crisp.' }
  }),
  mk({
    id: 'fr-l24', unit: 'Unit 6 · Future & Plans', level: 'A2',
    title: 'A2 Checkpoint: Everyday Storytelling',
    subtitle: 'Combine passé composé, imparfait, future, and pronouns in real stories',
    durationMin: 8,
    heading: 'Putting A2 Together',
    body: 'At A2 mastery, you can narrate a trip, compare options, order smoothly, and switch between past background (imparfait) and completed events (passé composé).',
    examples: [
      { target: 'Il pleuvait quand je suis arrivé, mais le lendemain il a fait grand soleil.', english: 'It was raining when I arrived, but the next day it was bright and sunny.' },
      { target: 'J’y retournerai certainement l’année prochaine.', english: 'I will definitely go back there next year.' }
    ],
    choice: { prompt: 'Choose the natural pair: "Je ___ un café quand mon ami ___ ."', options: ['buvais / est arrivé', 'ai bu / arrivait', 'bois / arrivait', 'buvais / arrivait'], correctIndex: 0, explanation: 'Ongoing background (buvais) interrupted by a single event (est arrivé).' },
    cloze: { sentence: 'Cette région est magnifique ; j’___ retournerai bientôt.', translation: 'This region is magnificent; I will go back there soon.', answer: 'y', hint: 'there', explanation: 'y replaces dans cette région.' },
    build: { english: 'It was cold when we left.', tokens: ['Il', 'faisait', 'froid', 'quand', 'nous', 'sommes', 'partis.'], answer: 'Il faisait froid quand nous sommes partis.', explanation: 'Weather background = imparfait; departure = passé composé.' },
    speak: { target: 'Nous avons passé un séjour inoubliable en France.', english: 'We had an unforgettable stay in France.', explanation: 'Link un_séjour and keep inoubliable smooth.' }
  })
];

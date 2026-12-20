import { DeckCard } from '../../types';
import { mapFrDeck, FrDeckTuple } from './deck';

const ROWS: FrDeckTuple[] = [
  [
    "fr-b1-1",
    "Quand je suis arrivé à la gare, le train était déjà parti.",
    "était déjà parti",
    "When I arrived at the station, the train had already left.",
    "Plus-que-parfait with être.",
    "Plus-que-parfait"
  ],
  [
    "fr-b1-2",
    "Elle m’a expliqué qu’elle avait déjà réservé les places.",
    "avait déjà réservé",
    "She explained to me that she had already booked the seats.",
    "Reported speech + plus-que-parfait.",
    "Plus-que-parfait"
  ],
  [
    "fr-b1-3",
    "C’est un roman historique dont tout le monde parle en ce moment.",
    "dont",
    "It is a historical novel that everyone is talking about right now.",
    "Parler de → dont.",
    "Relatives"
  ],
  [
    "fr-b1-4",
    "Le quartier où nous avons logé était à deux pas du port.",
    "où",
    "The neighborhood where we stayed was two steps from the harbor.",
    "Où = where.",
    "Relatives"
  ],
  [
    "fr-b1-5",
    "Voici l’architecte qui a conçu cette bibliothèque lumineuse.",
    "qui",
    "Here is the architect who designed this bright library.",
    "Subject relative pronoun.",
    "Relatives"
  ],
  [
    "fr-b1-6",
    "La conférence que nous avons suivie hier était passionnante.",
    "que",
    "The lecture we attended yesterday was fascinating.",
    "Direct object relative + fem. agreement.",
    "Relatives"
  ],
  [
    "fr-b1-7",
    "Il faut que nous prenions une décision avant vendredi soir.",
    "prenions",
    "We must make a decision before Friday evening.",
    "Il faut que + subjonctif présent.",
    "Subjonctif"
  ],
  [
    "fr-b1-8",
    "Je suis ravi que tu puisses venir dîner chez nous.",
    "puisses",
    "I am delighted that you can come to dinner at our place.",
    "Emotion + subjonctif of pouvoir.",
    "Subjonctif"
  ],
  [
    "fr-b1-9",
    "Je voudrais que vous lisiez ce chapitre avant la réunion.",
    "lisiez",
    "I would like you to read this chapter before the meeting.",
    "Vouloir que + subjonctif.",
    "Subjonctif"
  ],
  [
    "fr-b1-10",
    "Il vaut mieux que nous partions avant les embouteillages.",
    "partions",
    "It is better that we leave before the traffic jams.",
    "Il vaut mieux que + subjonctif.",
    "Subjonctif"
  ],
  [
    "fr-b1-11",
    "Si j’avais plus de temps libre, j’apprendrais à jouer du violoncelle.",
    "j’apprendrais",
    "If I had more free time, I would learn to play the cello.",
    "Si + imparfait → conditionnel.",
    "Si-Clauses"
  ],
  [
    "fr-b1-12",
    "Si nous habitions à Annecy, nous ferions de la randonnée chaque dimanche.",
    "ferions",
    "If we lived in Annecy, we would hike every Sunday.",
    "Hypothetical conditionnel.",
    "Si-Clauses"
  ],
  [
    "fr-b1-13",
    "S’il fait beau demain matin, nous louerons des kayaks.",
    "louerons",
    "If the weather is nice tomorrow morning, we will rent kayaks.",
    "Real condition: si + présent → futur.",
    "Si-Clauses"
  ],
  [
    "fr-b1-14",
    "J’écoute souvent des émissions de radio en cuisinant.",
    "en cuisinant",
    "I often listen to radio shows while cooking.",
    "Gérondif: en + -ant.",
    "Gérondif"
  ],
  [
    "fr-b1-15",
    "C’est en parlant sans crainte qu’on gagne vite en fluidité.",
    "en parlant",
    "It is by speaking without fear that one quickly gains fluency.",
    "Gérondif expressing method.",
    "Gérondif"
  ],
  [
    "fr-b1-16",
    "Elle est entrée dans la salle en souriant chaleureusement.",
    "en souriant",
    "She walked into the room smiling warmly.",
    "Simultaneous gérondif.",
    "Gérondif"
  ],
  [
    "fr-b1-17",
    "Ce vieux pont de pierre a été construit au XVIIe siècle.",
    "a été construit",
    "This old stone bridge was built in the 17th century.",
    "Passive voice in passé composé.",
    "Passive"
  ],
  [
    "fr-b1-18",
    "Dans cette région, le fromage se fabrique encore artisanalement.",
    "se fabrique",
    "In this region, cheese is still made artisanally.",
    "Pronominal passive.",
    "Passive"
  ],
  [
    "fr-b1-19",
    "On nous a conseillé de réserver au moins trois jours à l’avance.",
    "On nous a conseillé",
    "We were advised to book at least three days in advance.",
    "Idiomatic active with 'on'.",
    "Passive"
  ],
  [
    "fr-b1-20",
    "Tu me prêtes ton parapluie ? — Bien sûr, je te le prête.",
    "je te le prête",
    "Will you lend me your umbrella? — Of course, I’ll lend it to you.",
    "Double pronoun order: te before le.",
    "Pronouns"
  ],
  [
    "fr-b1-21",
    "Il a demandé le rapport, donc je le lui ai envoyé tout de suite.",
    "je le lui ai envoyé",
    "He asked for the report, so I sent it to him right away.",
    "le before lui.",
    "Pronouns"
  ],
  [
    "fr-b1-22",
    "À mon avis, cette proposition présente plus d’avantages que de risques.",
    "À mon avis",
    "In my opinion, this proposal has more advantages than risks.",
    "Opinion framing.",
    "Opinions"
  ],
  [
    "fr-b1-23",
    "D’un côté c’est plus rapide, de l’autre c’est nettement plus cher.",
    "D’un côté",
    "On the one hand it is faster, on the other it is noticeably pricier.",
    "Balanced contrast.",
    "Opinions"
  ],
  [
    "fr-b1-24",
    "En fait, je connaissais déjà cette chanson sans savoir son titre.",
    "En fait",
    "Actually, I already knew this song without knowing its title.",
    "En fait = actually.",
    "Discourse"
  ],
  [
    "fr-b1-25",
    "Il pleuvait encore ; pourtant, nous avons décidé de sortir marcher.",
    "pourtant",
    "It was still raining; yet we decided to go out for a walk.",
    "Pourtant = yet/however.",
    "Discourse"
  ],
  [
    "fr-b1-26",
    "Je pense qu’il vaut mieux vérifier les horaires avant de partir.",
    "vaut mieux",
    "I think it is better to check the schedule before leaving.",
    "Valoir mieux = be better.",
    "Advice"
  ],
  [
    "fr-b1-27",
    "Il m’a demandé si je voulais visiter l’exposition avec lui.",
    "si je voulais",
    "He asked me if I wanted to visit the exhibition with him.",
    "Reported yes/no question.",
    "Reported Speech"
  ],
  [
    "fr-b1-28",
    "Elle nous a annoncé qu’elle déménagerait à Nantes en septembre.",
    "déménagerait",
    "She announced to us that she would move to Nantes in September.",
    "Futur → conditionnel in past speech.",
    "Reported Speech"
  ],
  [
    "fr-b1-29",
    "Le guide a précisé que la cathédrale fermait à dix-huit heures.",
    "fermait",
    "The guide specified that the cathedral closed at 6 PM.",
    "Present → imparfait in past speech.",
    "Reported Speech"
  ],
  [
    "fr-b1-30",
    "J’ai oublié ce que je voulais acheter à la pharmacie.",
    "ce que",
    "I forgot what I wanted to buy at the pharmacy.",
    "Ce que = what (object).",
    "Relatives"
  ],
  [
    "fr-b1-31",
    "Dis-moi ce qui t’a le plus plu pendant ton séjour au Québec.",
    "ce qui",
    "Tell me what pleased you most during your stay in Quebec.",
    "Ce qui = what (subject).",
    "Relatives"
  ],
  [
    "fr-b1-32",
    "Voici exactement ce dont nous avons besoin pour terminer le projet.",
    "ce dont",
    "Here is exactly what we need to finish the project.",
    "Avoir besoin de → ce dont.",
    "Relatives"
  ],
  [
    "fr-b1-33",
    "Grâce à ses conseils, j’ai évité une erreur coûteuse.",
    "Grâce à",
    "Thanks to his/her advice, I avoided a costly mistake.",
    "Positive cause: grâce à.",
    "Connectors"
  ],
  [
    "fr-b1-34",
    "À cause d’un incident technique, le vol a été retardé d’une heure.",
    "À cause d’",
    "Because of a technical issue, the flight was delayed by an hour.",
    "Negative cause: à cause de.",
    "Connectors"
  ],
  [
    "fr-b1-35",
    "Malgré la fatigue du voyage, ils ont tenu à nous retrouver.",
    "Malgré",
    "Despite travel fatigue, they insisted on meeting us.",
    "Malgré + noun.",
    "Connectors"
  ],
  [
    "fr-b1-36",
    "Puisque tu connais bien Marseille, peux-tu nous indiquer un bon hôtel ?",
    "Puisque",
    "Since you know Marseille well, can you point us to a good hotel?",
    "Puisque = since (known cause).",
    "Connectors"
  ],
  [
    "fr-b1-37",
    "Nous avons réservé tôt afin de profiter du tarif réduit.",
    "afin de",
    "We booked early in order to enjoy the reduced fare.",
    "Afin de + infinitive (same subject).",
    "Connectors"
  ],
  [
    "fr-b1-38",
    "Avant de signer le contrat, relisez attentivement chaque clause.",
    "Avant de",
    "Before signing the contract, reread every clause carefully.",
    "Avant de + infinitive.",
    "Connectors"
  ],
  [
    "fr-b1-39",
    "Après avoir visité le château, nous avons déjeuné dans le village.",
    "Après avoir visité",
    "After visiting the castle, we had lunch in the village.",
    "Après + past infinitive.",
    "Infinitives"
  ],
  [
    "fr-b1-40",
    "Elle est partie sans dire un seul mot à personne.",
    "sans dire",
    "She left without saying a single word to anyone.",
    "Sans + infinitive.",
    "Infinitives"
  ],
  [
    "fr-b1-41",
    "Au lieu de prendre la voiture, prenons le tramway jusqu’au centre.",
    "Au lieu de",
    "Instead of taking the car, let's take the tram downtown.",
    "Au lieu de + infinitive.",
    "Infinitives"
  ],
  [
    "fr-b1-42",
    "J’ai failli rater ma correspondance à la gare de Strasbourg.",
    "J’ai failli",
    "I almost missed my connection at Strasbourg station.",
    "Faillir + inf. = almost did.",
    "Idioms"
  ],
  [
    "fr-b1-43",
    "Il vient tout juste de recevoir une réponse positive.",
    "vient tout juste de",
    "He has just received a positive reply.",
    "Recent past with emphasis.",
    "Recent Past"
  ],
  [
    "fr-b1-44",
    "Cette musique me rappelle nos vacances d’été en Bretagne.",
    "me rappelle",
    "This music reminds me of our summer holidays in Brittany.",
    "Rappeler qch à qqn.",
    "Verbs"
  ],
  [
    "fr-b1-45",
    "Je me souviens très bien de notre première conversation à Lyon.",
    "me souviens",
    "I remember our first conversation in Lyon very well.",
    "Se souvenir de.",
    "Verbs"
  ],
  [
    "fr-b1-46",
    "Nous avons hâte de découvrir les vignobles de Bourgogne.",
    "avons hâte de",
    "We look forward to discovering the vineyards of Burgundy.",
    "Avoir hâte de.",
    "Expressions"
  ],
  [
    "fr-b1-47",
    "Il a beau pleuvoir, les enfants veulent quand même sortir.",
    "a beau pleuvoir",
    "No matter how much it rains, the kids still want to go out.",
    "Avoir beau + infinitive.",
    "Idioms"
  ],
  [
    "fr-b1-48",
    "Ça tombe bien, je passais justement devant chez toi !",
    "Ça tombe bien",
    "Good timing, I was just passing by your place!",
    "Idiomatic spoken French.",
    "Idioms"
  ],
  [
    "fr-b1-49",
    "Cela ne vaut pas la peine de s’inquiéter pour si peu.",
    "vaut pas la peine",
    "It is not worth worrying over so little.",
    "Valoir la peine de.",
    "Idioms"
  ],
  [
    "fr-b1-50",
    "Il m’a rendu un immense service en m’aidant à déménager.",
    "rendu un immense service",
    "He did me a huge favor by helping me move.",
    "Rendre service à qqn.",
    "Idioms"
  ],
  [
    "fr-b1-51",
    "La transition écologique transforme nos modes de transport.",
    "écologique",
    "The ecological transition is transforming our modes of transport.",
    "Key B1 noun phrase: la transition écologique.",
    "Environment"
  ],
  [
    "fr-b1-52",
    "Le télétravail hybride permet de mieux concilier vie pro et vie perso.",
    "hybride",
    "Context sentence on hybrid remote work.",
    "Key B1 noun phrase: le télétravail hybride.",
    "Work"
  ],
  [
    "fr-b1-53",
    "Chaque région française protège son patrimoine architectural avec fierté.",
    "patrimoine",
    "Context sentence on architectural heritage.",
    "Key B1 noun phrase: le patrimoine architectural.",
    "Culture"
  ],
  [
    "fr-b1-54",
    "La gastronomie régionale varie beaucoup entre la Normandie et la Provence.",
    "gastronomie",
    "Context sentence on regional gastronomy.",
    "Key B1 noun phrase: la gastronomie régionale.",
    "Culture"
  ],
  [
    "fr-b1-55",
    "Des transports en commun fiables réduisent fortement la circulation.",
    "transports en commun",
    "Context sentence on public transit.",
    "Key B1 noun phrase: les transports en commun.",
    "City"
  ],
  [
    "fr-b1-56",
    "L’apprentissage quotidien donne des résultats durables sans stress.",
    "quotidien",
    "Context sentence on daily learning.",
    "Key B1 noun phrase: l’apprentissage quotidien.",
    "Learning"
  ],
  [
    "fr-b1-57",
    "La médecine préventive encourage le dépistage et les bonnes habitudes.",
    "préventive",
    "Context sentence on preventive medicine.",
    "Key B1 noun phrase: la médecine préventive.",
    "Health"
  ],
  [
    "fr-b1-58",
    "Le cinéma indépendant français reste très actif dans les festivals.",
    "indépendant",
    "Context sentence on independent cinema.",
    "Key B1 noun phrase: le cinéma indépendant.",
    "Arts"
  ],
  [
    "fr-b1-59",
    "La presse écrite propose souvent des analyses plus approfondies.",
    "presse écrite",
    "Context sentence on print journalism.",
    "Key B1 noun phrase: la presse écrite.",
    "Media"
  ],
  [
    "fr-b1-60",
    "Les énergies renouvelables occupent une place croissante en Europe.",
    "renouvelables",
    "Context sentence on renewable energies.",
    "Key B1 noun phrase: les énergies renouvelables.",
    "Environment"
  ],
  [
    "fr-b1-61",
    "Je propose que nous fassions une pause de dix minutes.",
    "propose",
    "I propose that we take a ten-minute break.",
    "Key B1 verb: proposer (propose).",
    "Subjonctif"
  ],
  [
    "fr-b1-62",
    "Le médecin lui a conseillé de marcher trente minutes par jour.",
    "conseillé",
    "The doctor advised him/her to walk thirty minutes a day.",
    "Key B1 verb: conseiller (advise).",
    "Health"
  ],
  [
    "fr-b1-63",
    "Son enthousiasme a fini par convaincre toute l’équipe.",
    "convaincre",
    "His/her enthusiasm ended up convincing the whole team.",
    "Key B1 verb: convaincre (convince).",
    "Work"
  ],
  [
    "fr-b1-64",
    "Nous cherchons des moyens simples pour améliorer la qualité du service.",
    "améliorer",
    "We are looking for simple ways to improve service quality.",
    "Key B1 verb: améliorer (improve).",
    "Work"
  ],
  [
    "fr-b1-65",
    "La météo prévoit une belle éclaircie en fin de matinée.",
    "prévoit",
    "The forecast predicts a nice clearing late in the morning.",
    "Key B1 verb: prévoir (plan / foresee).",
    "Weather"
  ],
  [
    "fr-b1-66",
    "En partant tôt, nous avons réussi à éviter les bouchons.",
    "éviter",
    "By leaving early, we managed to avoid traffic jams.",
    "Key B1 verb: éviter (avoid).",
    "Travel"
  ],
  [
    "fr-b1-67",
    "Profitez bien de votre séjour sur la côte basque !",
    "Profitez",
    "Make the most of your stay on the Basque coast!",
    "Key B1 verb: profiter (enjoy / make the most of).",
    "Travel"
  ],
  [
    "fr-b1-68",
    "Rien ne vaut la marche à pied pour découvrir un quartier inconnu.",
    "découvrir",
    "Nothing beats walking to discover an unfamiliar neighborhood.",
    "Key B1 verb: découvrir (discover).",
    "Travel"
  ],
  [
    "fr-b1-69",
    "J’aime partager mes lectures préférées avec mes amis.",
    "partager",
    "I like sharing my favorite reads with my friends.",
    "Key B1 verb: partager (share).",
    "Hobbies"
  ],
  [
    "fr-b1-70",
    "Nous devons organiser le calendrier avant la fin du mois.",
    "organiser",
    "We need to organize the schedule before the end of the month.",
    "Key B1 verb: organiser (organize).",
    "Work"
  ],
  [
    "fr-b1-71",
    "Ils ont rapidement trouvé une façon élégante de résoudre ce problème.",
    "résoudre",
    "They quickly found an elegant way to solve this problem.",
    "Key B1 verb: résoudre (solve).",
    "Work"
  ],
  [
    "fr-b1-72",
    "Pourriez-vous m’expliquer comment fonctionne cette nouvelle application ?",
    "m’expliquer",
    "Could you explain to me how this new app works?",
    "Key B1 verb: expliquer (explain).",
    "Tech"
  ],
  [
    "fr-b1-73",
    "Il est toujours utile de comparer plusieurs options avant de choisir.",
    "comparer",
    "It is always useful to compare several options before choosing.",
    "Key B1 verb: comparer (compare).",
    "Everyday"
  ],
  [
    "fr-b1-74",
    "Je vous écris pour confirmer notre rendez-vous de jeudi matin.",
    "confirmer",
    "I am writing to confirm our Thursday morning appointment.",
    "Key B1 verb: confirmer (confirm).",
    "Work"
  ],
  [
    "fr-b1-75",
    "Nous avons dû annuler le pique-nique à cause de l’orage.",
    "annuler",
    "We had to cancel the picnic because of the storm.",
    "Key B1 verb: annuler (cancel).",
    "Everyday"
  ],
  [
    "fr-b1-76",
    "Pourrions-nous reporter la réunion à mardi prochain ?",
    "reporter",
    "Could we postpone the meeting to next Tuesday?",
    "Key B1 verb: reporter (postpone).",
    "Work"
  ],
  [
    "fr-b1-77",
    "Je tiens à vous remercier chaleureusement pour votre accueil.",
    "remercier",
    "I want to thank you warmly for your welcome.",
    "Key B1 verb: remercier (thank).",
    "Politeness"
  ],
  [
    "fr-b1-78",
    "Toute l’équipe te félicite pour cette belle réussite.",
    "félicite",
    "The whole team congratulates you on this fine achievement.",
    "Key B1 verb: féliciter (congratulate).",
    "Work"
  ],
  [
    "fr-b1-79",
    "Cette salle peut accueillir jusqu’à trois cents spectateurs.",
    "accueillir",
    "This hall can host up to three hundred spectators.",
    "Key B1 verb: accueillir (welcome / host).",
    "Culture"
  ],
  [
    "fr-b1-80",
    "Le quartier a su développer de nouveaux espaces verts.",
    "développer",
    "The neighborhood managed to develop new green spaces.",
    "Key B1 verb: développer (develop).",
    "City"
  ],
  [
    "fr-b1-81",
    "Il est essentiel de protéger la biodiversité des côtes.",
    "protéger",
    "It is essential to protect coastal biodiversity.",
    "Key B1 verb: protéger (protect).",
    "Environment"
  ],
  [
    "fr-b1-82",
    "De nombreuses familles cherchent à réduire leur consommation d’énergie.",
    "réduire",
    "Many families are trying to reduce their energy consumption.",
    "Key B1 verb: réduire (reduce).",
    "Environment"
  ],
  [
    "fr-b1-83",
    "En réservant un mois à l’avance, on économise souvent beaucoup.",
    "économise",
    "By booking a month ahead, you often save a lot.",
    "Key B1 verb: économiser (save).",
    "Travel"
  ],
  [
    "fr-b1-84",
    "J’ai emprunté trois romans policiers à la médiathèque.",
    "emprunté",
    "I borrowed three mystery novels from the library.",
    "Key B1 verb: emprunter (borrow).",
    "Hobbies"
  ],
  [
    "fr-b1-85",
    "Merci de m’avoir prêté ton guide de randonnée.",
    "prêté",
    "Thank you for lending me your hiking guide.",
    "Key B1 verb: prêter (lend).",
    "Everyday"
  ],
  [
    "fr-b1-86",
    "N’oubliez pas de vérifier votre passeport avant le départ.",
    "vérifier",
    "Do not forget to check your passport before departure.",
    "Key B1 verb: vérifier (check).",
    "Travel"
  ],
  [
    "fr-b1-87",
    "Avez-vous remarqué comme les jours rallongent en mars ?",
    "remarqué",
    "Have you noticed how the days get longer in March?",
    "Key B1 verb: remarquer (notice).",
    "Nature"
  ],
  [
    "fr-b1-88",
    "J’ai tout de suite reconnu sa voix au téléphone.",
    "reconnu",
    "I immediately recognized his/her voice on the phone.",
    "Key B1 verb: reconnaître (recognize).",
    "Everyday"
  ],
  [
    "fr-b1-89",
    "Ce vieux carnet de croquis appartenait à mon grand-père.",
    "appartenait",
    "This old sketchbook belonged to my grandfather.",
    "Key B1 verb: appartenir (belong).",
    "Family"
  ],
  [
    "fr-b1-90",
    "Elle a obtenu une bourse pour étudier à Montréal.",
    "obtenu",
    "She received a scholarship to study in Montreal.",
    "Key B1 verb: obtenir (obtain).",
    "Education"
  ],
  [
    "fr-b1-91",
    "Il faut maintenir un rythme régulier pour progresser.",
    "maintenir",
    "One must maintain a steady rhythm to progress.",
    "Key B1 verb: maintenir (maintain).",
    "Learning"
  ],
  [
    "fr-b1-92",
    "Ses collègues l’ont soutenu tout au long du projet.",
    "soutenu",
    "His/her colleagues supported them throughout the project.",
    "Key B1 verb: soutenir (support).",
    "Work"
  ],
  [
    "fr-b1-93",
    "Nous avons atteint le sommet juste avant midi.",
    "atteint",
    "We reached the summit just before noon.",
    "Key B1 verb: atteindre (reach).",
    "Outdoors"
  ],
  [
    "fr-b1-94",
    "Je vous rejoins au café dès que j’ai fini mon appel.",
    "rejoins",
    "I will join you at the café as soon as I finish my call.",
    "Key B1 verb: rejoindre (join / meet up with).",
    "Everyday"
  ],
  [
    "fr-b1-95",
    "Les agriculteurs craignent un printemps trop sec cette année.",
    "craignent",
    "Farmers fear too dry a spring this year.",
    "Key B1 verb: craindre (fear).",
    "Environment"
  ],
  [
    "fr-b1-96",
    "Cette petite ville médiévale va sûrement te plaire.",
    "plaire",
    "This little medieval town will surely appeal to you.",
    "Key B1 verb: plaire (please / appeal to).",
    "Travel"
  ],
  [
    "fr-b1-97",
    "Les croissants chauds de Paris me manquent déjà.",
    "manquent",
    "I already miss Paris's warm croissants.",
    "Key B1 verb: manquer (miss).",
    "Idioms"
  ],
  [
    "fr-b1-98",
    "Quinze minutes par jour suffisent pour garder l’habitude.",
    "suffisent",
    "Fifteen minutes a day are enough to keep the habit.",
    "Key B1 verb: suffire (suffice).",
    "Learning"
  ],
  [
    "fr-b1-99",
    "Cette solution paraît simple mais très efficace.",
    "paraît",
    "This solution seems simple yet very effective.",
    "Key B1 verb: paraître (seem / appear).",
    "Opinions"
  ],
  [
    "fr-b1-100",
    "Ce vieux port industriel est devenu un lieu culturel animé.",
    "devenu",
    "This old industrial port has become a lively cultural venue.",
    "Key B1 verb: devenir (become).",
    "City"
  ],
  [
    "fr-b1-101",
    "Il est important que tu prennes le temps de te reposer.",
    "tu prennes",
    "It is important that you take time to rest.",
    "Subjonctif présent trigger.",
    "Subjonctif"
  ],
  [
    "fr-b1-102",
    "Il est nécessaire que nous vérifiions toutes les dates.",
    "nous vérifiions",
    "It is necessary that we verify all the dates.",
    "Subjonctif présent trigger.",
    "Subjonctif"
  ],
  [
    "fr-b1-103",
    "Il est dommage que vous ne puissiez pas rester plus longtemps.",
    "vous ne puissiez pas",
    "It is a pity that you cannot stay longer.",
    "Subjonctif présent trigger.",
    "Subjonctif"
  ],
  [
    "fr-b1-104",
    "Je suis content que ce projet avance aussi bien.",
    "ce projet avance",
    "I am glad that this project is moving forward so well.",
    "Subjonctif présent trigger.",
    "Subjonctif"
  ],
  [
    "fr-b1-105",
    "Je préfère que nous parlions directement en français.",
    "nous parlions",
    "I prefer that we speak directly in French.",
    "Subjonctif présent trigger.",
    "Subjonctif"
  ],
  [
    "fr-b1-106",
    "Bien qu’il fasse frais, la lumière sur le lac est superbe.",
    "il fasse frais",
    "Although it is cool, the light on the lake is superb.",
    "Subjonctif présent trigger.",
    "Subjonctif"
  ],
  [
    "fr-b1-107",
    "Arrivons tôt avant que le film commence.",
    "le film commence",
    "Let's arrive early before the movie starts.",
    "Subjonctif présent trigger.",
    "Subjonctif"
  ],
  [
    "fr-b1-108",
    "Je résume les points clés pour que tout soit clair.",
    "tout soit clair",
    "I am summarizing the key points so that everything is clear.",
    "Subjonctif présent trigger.",
    "Subjonctif"
  ],
  [
    "fr-b1-109",
    "Nous irons en mer à condition que la météo reste calme.",
    "la météo reste",
    "We will go out to sea provided the weather stays calm.",
    "Subjonctif présent trigger.",
    "Subjonctif"
  ],
  [
    "fr-b1-110",
    "Je doute que cette rue soit ouverte aux voitures aujourd’hui.",
    "cette rue soit",
    "I doubt that this street is open to cars today.",
    "Subjonctif présent trigger.",
    "Subjonctif"
  ],
  [
    "fr-b1-111",
    "Au Québec, l’été indien offre des journées dorées en octobre.",
    "été indien",
    "In Quebec, Indian summer brings golden days in October.",
    "Cultural & regional B1 vocabulary (Québec).",
    "Québec"
  ],
  [
    "fr-b1-112",
    "La cuisine provençale met à l’honneur l’huile d’olive et les herbes.",
    "met à l’honneur",
    "Provençal cuisine showcases olive oil and herbs.",
    "Cultural & regional B1 vocabulary (Culture).",
    "Culture"
  ],
  [
    "fr-b1-113",
    "En Normandie, les falaises blanches d’Étretat dominent la Manche.",
    "falaises",
    "In Normandy, the white cliffs of Étretat overlook the English Channel.",
    "Cultural & regional B1 vocabulary (Geography).",
    "Geography"
  ],
  [
    "fr-b1-114",
    "Les châteaux de la Loire témoignent de la Renaissance française.",
    "témoignent de",
    "The Loire Valley châteaux bear witness to the French Renaissance.",
    "Cultural & regional B1 vocabulary (History).",
    "History"
  ],
  [
    "fr-b1-115",
    "Le Canal du Midi relie Toulouse à la mer Méditerranée.",
    "relie",
    "The Canal du Midi connects Toulouse to the Mediterranean Sea.",
    "Cultural & regional B1 vocabulary (Geography).",
    "Geography"
  ],
  [
    "fr-b1-116",
    "À Lyon, les traboules sont des passages secrets entre deux rues.",
    "passages secrets",
    "In Lyon, traboules are secret passageways between two streets.",
    "Cultural & regional B1 vocabulary (Culture).",
    "Culture"
  ],
  [
    "fr-b1-117",
    "La fête de la Musique anime chaque année toutes les villes le 21 juin.",
    "anime",
    "The Fête de la Musique enlivens every city each year on June 21.",
    "Cultural & regional B1 vocabulary (Culture).",
    "Culture"
  ],
  [
    "fr-b1-118",
    "Les marchés couverts permettent d’acheter des produits frais toute l’année.",
    "marchés couverts",
    "Covered markets let you buy fresh produce all year round.",
    "Cultural & regional B1 vocabulary (Food).",
    "Food"
  ],
  [
    "fr-b1-119",
    "Le réseau ferroviaire français permet de traverser le pays sans avion.",
    "réseau ferroviaire",
    "The French rail network lets you cross the country without flying.",
    "Cultural & regional B1 vocabulary (Travel).",
    "Travel"
  ],
  [
    "fr-b1-120",
    "À Montréal, le réseau souterrain est très pratique en plein hiver.",
    "souterrain",
    "In Montreal, the underground network is very practical in midwinter.",
    "Cultural & regional B1 vocabulary (Québec).",
    "Québec"
  ],
  [
    "fr-b1-121",
    "Je n’ai pas encore eu l’occasion de goûter cette spécialité.",
    "l’occasion",
    "I have not yet had the opportunity to taste this specialty.",
    "Avoir l’occasion de.",
    "Expressions"
  ],
  [
    "fr-b1-122",
    "Dès que je reçois les billets, je te les transfère.",
    "Dès que",
    "As soon as I receive the tickets, I will forward them to you.",
    "Dès que = as soon as.",
    "Time"
  ],
  [
    "fr-b1-123",
    "Tant que le soleil brille, restons sur la terrasse.",
    "Tant que",
    "As long as the sun is shining, let's stay on the terrace.",
    "Tant que = as long as.",
    "Time"
  ],
  [
    "fr-b1-124",
    "Pendant ce temps, l’équipe préparait la salle de conférence.",
    "Pendant ce temps",
    "Meanwhile, the team was preparing the conference room.",
    "Narrative connector.",
    "Discourse"
  ],
  [
    "fr-b1-125",
    "En fin de compte, la solution la plus simple s’est révélée la meilleure.",
    "En fin de compte",
    "In the end, the simplest solution proved to be the best.",
    "En fin de compte = ultimately.",
    "Discourse"
  ],
  [
    "fr-b1-126",
    "Tout d’abord, j’aimerais remercier toutes les personnes présentes.",
    "Tout d’abord",
    "First of all, I would like to thank everyone present.",
    "Presentation opener.",
    "Work"
  ],
  [
    "fr-b1-127",
    "Par ailleurs, ce quartier compte plusieurs écoles réputées.",
    "Par ailleurs",
    "Moreover, this neighborhood has several renowned schools.",
    "Par ailleurs = furthermore.",
    "Discourse"
  ],
  [
    "fr-b1-128",
    "En revanche, le trajet en voiture prend deux fois plus de temps.",
    "En revanche",
    "On the other hand, the drive takes twice as long.",
    "En revanche = on the other hand.",
    "Discourse"
  ],
  [
    "fr-b1-129",
    "Autrement dit, nous devons privilégier la qualité plutôt que la vitesse.",
    "Autrement dit",
    "In other words, we must prioritize quality over speed.",
    "Clarifying connector.",
    "Discourse"
  ],
  [
    "fr-b1-130",
    "De plus en plus de voyageurs choisissent des séjours hors saison.",
    "De plus en plus",
    "More and more travelers are choosing off-season stays.",
    "Increasing trend.",
    "Expressions"
  ],
  [
    "fr-b1-131",
    "De moins en moins de gens paient encore en espèces.",
    "en espèces",
    "Fewer and fewer people still pay in cash.",
    "En espèces = in cash.",
    "Shopping"
  ],
  [
    "fr-b1-132",
    "Peu à peu, j’ai pris l’habitude de lire la presse en français.",
    "Peu à peu",
    "Little by little, I got into the habit of reading the press in French.",
    "Peu à peu = gradually.",
    "Learning"
  ],
  [
    "fr-b1-133",
    "À vrai dire, cette exposition m’a beaucoup plus touché que prévu.",
    "que prévu",
    "To tell the truth, this exhibition moved me much more than expected.",
    "Plus que prévu = more than expected.",
    "Expressions"
  ],
  [
    "fr-b1-134",
    "Sans aucun doute, ce concert restera le moment fort de l’été.",
    "Sans aucun doute",
    "Without a doubt, this concert will remain the highlight of summer.",
    "Emphasis phrase.",
    "Opinions"
  ],
  [
    "fr-b1-135",
    "Il se peut que la boutique soit fermée entre midi et quatorze heures.",
    "Il se peut que",
    "It may be that the shop is closed between noon and 2 PM.",
    "Possibility + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-b1-136",
    "Quoi qu’il arrive, garde toujours ton calme et ton sourire.",
    "Quoi qu’il arrive",
    "Whatever happens, always keep your calm and your smile.",
    "Fixed subjunctive expression.",
    "Idioms"
  ],
  [
    "fr-b1-137",
    "Je me suis rendu compte que j’avais laissé mon écharpe au café.",
    "me suis rendu compte",
    "I realized that I had left my scarf at the café.",
    "Se rendre compte = to realize.",
    "Reflexive"
  ],
  [
    "fr-b1-138",
    "Nous nous sommes mis d’accord sur l’horaire de départ.",
    "mis d’accord",
    "We agreed on the departure time.",
    "Se mettre d’accord = to reach agreement.",
    "Work"
  ],
  [
    "fr-b1-139",
    "Elle s’est habituée très vite au rythme de sa nouvelle ville.",
    "s’est habituée",
    "She got used very quickly to the pace of her new city.",
    "S’habituer à = get used to.",
    "Reflexive"
  ],
  [
    "fr-b1-140",
    "Il s’est excusé d’avoir répondu avec un jour de retard.",
    "s’est excusé",
    "He apologized for replying a day late.",
    "S’excuser de + past infinitive.",
    "Politeness"
  ],
  [
    "fr-b1-141",
    "J’ai l’impression que ce quartier a beaucoup changé en cinq ans.",
    "J’ai l’impression",
    "I have the impression that this neighborhood has changed a lot in five years.",
    "Avoir l’impression que.",
    "Opinions"
  ],
  [
    "fr-b1-142",
    "Ce qui me surprend, c’est la rapidité de cette transformation.",
    "Ce qui me surprend",
    "What surprises me is the speed of this transformation.",
    "Cleft focus.",
    "Emphasis"
  ],
  [
    "fr-b1-143",
    "C’est grâce à la pratique quotidienne que l’oreille s’affine.",
    "C’est grâce à",
    "It is thanks to daily practice that the ear sharpens.",
    "Cleft with grâce à.",
    "Emphasis"
  ],
  [
    "fr-b1-144",
    "Je tiens à finir ce chapitre avant de fermer l’ordinateur.",
    "Je tiens à",
    "I am keen on finishing this chapter before closing the computer.",
    "Tenir à = care about / insist on.",
    "Expressions"
  ],
  [
    "fr-b1-145",
    "Il n’est pas question de renoncer si près du but.",
    "pas question de",
    "There is no question of giving up so close to the goal.",
    "Idiomatic determination.",
    "Idioms"
  ],
  [
    "fr-b1-146",
    "Cela dépend entièrement du nombre de participants inscrits.",
    "dépend",
    "That depends entirely on the number of registered participants.",
    "Dépendre de.",
    "Work"
  ],
  [
    "fr-b1-147",
    "Nous comptons partir dès le lever du jour samedi.",
    "comptons",
    "We intend to leave right at daybreak Saturday.",
    "Compter + inf. = plan/intend.",
    "Travel"
  ],
  [
    "fr-b1-148",
    "Je crains que nous n’ayons pas assez de temps pour tout voir.",
    "Je crains que",
    "I fear that we may not have enough time to see everything.",
    "Craindre que + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-b1-149",
    "J’espère vraiment que vous passerez un excellent séjour parmi nous.",
    "J’espère",
    "I truly hope that you have a wonderful stay with us.",
    "Espérer que + indicative (futur).",
    "Travel"
  ],
  [
    "fr-b1-150",
    "Il est probable que le train arrive avec quelques minutes d’avance.",
    "probable",
    "It is likely that the train will arrive a few minutes early.",
    "Il est probable que + indicative.",
    "Travel"
  ],
  [
    "fr-b1-151",
    "Pour ouvrir un compte bancaire, il faut un justificatif de domicile.",
    "justificatif de domicile",
    "To open a bank account, you need proof of address.",
    "French administrative staple.",
    "Everyday"
  ],
  [
    "fr-b1-152",
    "La carte Vitale facilite le remboursement des soins médicaux en France.",
    "remboursement",
    "The Carte Vitale facilitates reimbursement of medical care in France.",
    "French healthcare.",
    "Health"
  ],
  [
    "fr-b1-153",
    "Le médecin traitant coordonne le suivi médical du patient.",
    "médecin traitant",
    "The primary care doctor coordinates the patient's medical follow-up.",
    "Healthcare vocabulary.",
    "Health"
  ],
  [
    "fr-b1-154",
    "Avant de louer un appartement, vérifiez bien l’état des lieux.",
    "état des lieux",
    "Before renting an apartment, carefully check the move-in inspection.",
    "Housing vocabulary.",
    "Home"
  ],
  [
    "fr-b1-155",
    "Les charges mensuelles incluent l’entretien de l’immeuble et l’eau froide.",
    "charges",
    "Monthly building fees include maintenance and cold water.",
    "Housing vocabulary.",
    "Home"
  ],
  [
    "fr-b1-156",
    "Le tri sélectif est devenu un geste courant dans chaque foyer.",
    "tri sélectif",
    "Recycling sorting has become a routine habit in every household.",
    "Environment.",
    "Everyday"
  ],
  [
    "fr-b1-157",
    "La billetterie en ligne permet d’éviter la file d’attente au musée.",
    "file d’attente",
    "Online ticketing lets you skip the line at the museum.",
    "Travel vocabulary.",
    "Travel"
  ],
  [
    "fr-b1-158",
    "Nous avons réservé un gîte rural au cœur des vignes.",
    "gîte rural",
    "We booked a country cottage in the heart of the vineyards.",
    "French vacation lodging.",
    "Travel"
  ],
  [
    "fr-b1-159",
    "Le sentier côtier offre des panoramas splendides sur les falaises.",
    "sentier côtier",
    "The coastal trail offers splendid panoramas of the cliffs.",
    "Outdoors.",
    "Nature"
  ],
  [
    "fr-b1-160",
    "En montagne, il vaut mieux consulter le bulletin météo avant de partir.",
    "bulletin météo",
    "In the mountains, it is best to check the weather report before leaving.",
    "Outdoors.",
    "Weather"
  ],
  [
    "fr-b1-161",
    "Le chef travaille uniquement avec des producteurs de la région.",
    "producteurs",
    "The chef works exclusively with producers from the region.",
    "Gastronomy.",
    "Food"
  ],
  [
    "fr-b1-162",
    "Cette pâtisserie propose des tartelettes aux framboises chaque matin.",
    "pâtisserie",
    "This pastry shop offers raspberry tartlets every morning.",
    "Food.",
    "Food"
  ],
  [
    "fr-b1-163",
    "Le fromage se sert traditionnellement avant le dessert en France.",
    "se sert",
    "Cheese is traditionally served before dessert in France.",
    "Cultural habit.",
    "Culture"
  ],
  [
    "fr-b1-164",
    "Un bon café allongé accompagne parfaitement la lecture du journal.",
    "café allongé",
    "A good long espresso pairs perfectly with reading the newspaper.",
    "Café vocabulary.",
    "Café"
  ],
  [
    "fr-b1-165",
    "En terrasse, les clients prennent volontiers le temps de discuter.",
    "volontiers",
    "On the terrace, patrons gladly take time to chat.",
    "Volontiers = gladly.",
    "Culture"
  ],
  [
    "fr-b1-166",
    "Le téléchargement du document prend à peine quelques secondes.",
    "téléchargement",
    "Downloading the document takes barely a few seconds.",
    "Tech vocabulary.",
    "Tech"
  ],
  [
    "fr-b1-167",
    "Pensez à sauvegarder régulièrement vos fichiers sur un disque externe.",
    "sauvegarder",
    "Remember to back up your files regularly on an external drive.",
    "Tech vocabulary.",
    "Tech"
  ],
  [
    "fr-b1-168",
    "La visioconférence nous permet de collaborer entre Paris et Québec.",
    "visioconférence",
    "Video conferencing lets us collaborate between Paris and Quebec.",
    "Work vocabulary.",
    "Work"
  ],
  [
    "fr-b1-169",
    "Un compte rendu clair évite bien des malentendus après une réunion.",
    "compte rendu",
    "Clear meeting minutes prevent many misunderstandings after a meeting.",
    "Work vocabulary.",
    "Work"
  ],
  [
    "fr-b1-170",
    "Nous avons fixé un objectif ambitieux mais réaliste pour ce trimestre.",
    "trimestre",
    "We set an ambitious yet realistic goal for this quarter.",
    "Business vocabulary.",
    "Work"
  ],
  [
    "fr-b1-171",
    "Son expérience internationale constitue un véritable atout pour le poste.",
    "atout",
    "His/her international experience is a real asset for the role.",
    "Un atout = an asset.",
    "Work"
  ],
  [
    "fr-b1-172",
    "La formation continue permet d’actualiser ses compétences toute sa vie.",
    "compétences",
    "Continuing education lets you update your skills throughout life.",
    "Education & work.",
    "Work"
  ],
  [
    "fr-b1-173",
    "Les bénévoles jouent un rôle précieux dans la vie associative locale.",
    "bénévoles",
    "Volunteers play a valuable role in local community life.",
    "Society.",
    "People"
  ],
  [
    "fr-b1-174",
    "La bibliothèque municipale organise des rencontres avec des auteurs.",
    "rencontres",
    "The municipal library hosts meet-the-author events.",
    "Culture.",
    "Culture"
  ],
  [
    "fr-b1-175",
    "Ce documentaire retrace l’histoire fascinante de l’aviation française.",
    "retrace",
    "This documentary traces the fascinating history of French aviation.",
    "Media.",
    "Media"
  ],
  [
    "fr-b1-176",
    "J’aime écouter des livres audio lors des longs trajets en train.",
    "livres audio",
    "I like listening to audiobooks during long train rides.",
    "Media.",
    "Hobbies"
  ],
  [
    "fr-b1-177",
    "La salle de concert bénéficie d’une acoustique remarquable.",
    "bénéficie d’",
    "The concert hall enjoys remarkable acoustics.",
    "Bénéficier de = benefit from.",
    "Arts"
  ],
  [
    "fr-b1-178",
    "Cette pièce de théâtre mêle humour fin et réflexion sociale.",
    "pièce de théâtre",
    "This play blends subtle humor with social reflection.",
    "Arts.",
    "Arts"
  ],
  [
    "fr-b1-179",
    "Le festival attire chaque été des visiteurs venus de toute l’Europe.",
    "attire",
    "The festival draws visitors from all over Europe every summer.",
    "Culture.",
    "Culture"
  ],
  [
    "fr-b1-180",
    "Les ruelles pavées du centre historique sont interdites aux voitures.",
    "pavées",
    "The cobbled lanes of the historic center are closed to cars.",
    "City.",
    "City"
  ],
  [
    "fr-b1-181",
    "La piste cyclable longe la rivière sur près de vingt kilomètres.",
    "près de",
    "The bike path runs along the river for nearly twenty kilometers.",
    "Près de = nearly.",
    "City"
  ],
  [
    "fr-b1-182",
    "Le nouveau tramway rend les déplacements quotidiens beaucoup plus fluides.",
    "déplacements",
    "The new tramway makes daily commutes much smoother.",
    "City.",
    "Transit"
  ],
  [
    "fr-b1-183",
    "À l’heure de pointe, les rames passent toutes les trois minutes.",
    "toutes les trois minutes",
    "At rush hour, trains run every three minutes.",
    "Transit.",
    "Transit"
  ],
  [
    "fr-b1-184",
    "J’ai renouvelé mon abonnement de transport pour toute l’année.",
    "abonnement",
    "I renewed my transit pass for the entire year.",
    "Un abonnement = subscription/pass.",
    "Transit"
  ],
  [
    "fr-b1-185",
    "Le conducteur a freiné doucement pour laisser traverser les piétons.",
    "piétons",
    "The driver braked gently to let pedestrians cross.",
    "City.",
    "Transit"
  ],
  [
    "fr-b1-186",
    "Nous avons profité du pont de mai pour visiter l’Alsace.",
    "pont",
    "We took advantage of the May long weekend to visit Alsace.",
    "Faire le pont = bridge a holiday.",
    "Culture"
  ],
  [
    "fr-b1-187",
    "En France, les soldes d’hiver et d’été ont des dates officielles.",
    "dates officielles",
    "In France, winter and summer sales have official dates.",
    "Culture.",
    "Shopping"
  ],
  [
    "fr-b1-188",
    "Ce commerçant accepte aussi bien la carte que le paiement sans contact.",
    "sans contact",
    "This merchant accepts both chip card and contactless payment.",
    "Shopping.",
    "Shopping"
  ],
  [
    "fr-b1-189",
    "Le service après-vente a remplacé l’appareil défectueux sans frais.",
    "sans frais",
    "Customer service replaced the defective device at no charge.",
    "Shopping.",
    "Shopping"
  ],
  [
    "fr-b1-190",
    "J’ai comparé les avis des lecteurs avant de choisir ce roman.",
    "avis",
    "I compared reader reviews before choosing this novel.",
    "Un avis = review / opinion.",
    "Everyday"
  ],
  [
    "fr-b1-191",
    "Une bonne nuit de sommeil aide à consolider la mémoire.",
    "consolider",
    "A good night's sleep helps consolidate memory.",
    "Health & learning.",
    "Health"
  ],
  [
    "fr-b1-192",
    "La marche rapide en plein air réduit efficacement le stress.",
    "réduit",
    "Brisk walking outdoors effectively reduces stress.",
    "Health.",
    "Health"
  ],
  [
    "fr-b1-193",
    "Les étirements après le sport préviennent les courbatures.",
    "préviennent",
    "Stretching after exercise prevents soreness.",
    "Prévenir = prevent / warn.",
    "Health"
  ],
  [
    "fr-b1-194",
    "Il boit toujours un grand verre d’eau dès le réveil.",
    "dès le réveil",
    "He always drinks a big glass of water right upon waking.",
    "Routine.",
    "Health"
  ],
  [
    "fr-b1-195",
    "Nous cuisinons davantage de plats maison depuis cet automne.",
    "davantage de",
    "We have been cooking more homemade dishes since this autumn.",
    "Davantage de = more.",
    "Food"
  ],
  [
    "fr-b1-196",
    "Le marché fermier propose des œufs frais et du miel de lavande.",
    "fermier",
    "The farmers' market offers fresh eggs and lavender honey.",
    "Food.",
    "Food"
  ],
  [
    "fr-b1-197",
    "Cette recette familiale se transmet de génération en génération.",
    "se transmet",
    "This family recipe is passed down from generation to generation.",
    "Family.",
    "Culture"
  ],
  [
    "fr-b1-198",
    "J’ai réussi à réparer le vélo moi-même grâce à un tutoriel.",
    "moi-même",
    "I managed to fix the bike myself thanks to a tutorial.",
    "Stressed reflexive.",
    "Everyday"
  ],
  [
    "fr-b1-199",
    "Nous avons fait appel à un artisan local pour restaurer la porte.",
    "fait appel à",
    "We called upon a local craftsman to restore the door.",
    "Faire appel à = call upon.",
    "Home"
  ],
  [
    "fr-b1-200",
    "Le voisinage organise chaque juin un dîner convivial dans la cour.",
    "convivial",
    "The neighborhood hosts a friendly courtyard dinner every June.",
    "Convivial = warm/friendly.",
    "People"
  ],
  [
    "fr-b1-201",
    "Grâce à cette application, je révise mon vocabulaire même dans le train.",
    "révise",
    "Thanks to this app, I review my vocabulary even on the train.",
    "Learning.",
    "Learning"
  ],
  [
    "fr-b1-202",
    "Écouter des voix natives accélère la compréhension orale.",
    "compréhension orale",
    "Listening to native voices speeds up listening comprehension.",
    "Learning.",
    "Learning"
  ],
  [
    "fr-b1-203",
    "Relire ses notes le lendemain double la rétention à long terme.",
    "à long terme",
    "Rereading one's notes the next day doubles long-term retention.",
    "Learning.",
    "Learning"
  ],
  [
    "fr-b1-204",
    "Ne craignez pas les petites erreurs : elles font partie du progrès.",
    "font partie du",
    "Do not fear small mistakes: they are part of progress.",
    "Faire partie de = be part of.",
    "Learning"
  ],
  [
    "fr-b1-205",
    "Chaque conversation réelle renforce la confiance en soi.",
    "confiance en soi",
    "Every real conversation builds self-confidence.",
    "Learning.",
    "Learning"
  ],
  [
    "fr-b1-206",
    "L’automne au Québec transforme les forêts d’érables en océan rouge.",
    "érables",
    "Autumn in Quebec turns maple forests into a red ocean.",
    "Québec.",
    "Nature"
  ],
  [
    "fr-b1-207",
    "Les chutes Montmorency sont encore plus hautes que celles du Niagara.",
    "chutes",
    "Montmorency Falls are even taller than Niagara Falls.",
    "Québec.",
    "Geography"
  ],
  [
    "fr-b1-208",
    "À Strasbourg, la Petite France aligne de charmantes maisons à colombages.",
    "colombages",
    "In Strasbourg, Petite France lines up charming half-timbered houses.",
    "Geography.",
    "Culture"
  ],
  [
    "fr-b1-209",
    "La Provence inspire les peintres depuis des siècles par sa lumière vive.",
    "lumière vive",
    "Provence has inspired painters for centuries with its bright light.",
    "Arts.",
    "Culture"
  ],
  [
    "fr-b1-210",
    "Les Alpes françaises attirent autant les randonneurs d’été que les skieurs.",
    "autant",
    "The French Alps draw summer hikers just as much as skiers.",
    "Geography.",
    "Nature"
  ],
  [
    "fr-b1-211",
    "La côte bretonne change de visage à chaque marée.",
    "visage",
    "The Breton coast changes its face with every tide.",
    "Nature.",
    "Nature"
  ],
  [
    "fr-b1-212",
    "En Camargue, on aperçoit souvent des chevaux blancs et des flamants roses.",
    "aperçoit",
    "In the Camargue, you often spot white horses and pink flamingos.",
    "Nature.",
    "Nature"
  ],
  [
    "fr-b1-213",
    "Le viaduc de Millau franchit la vallée du Tarn avec une grâce aérienne.",
    "franchit",
    "The Millau Viaduct spans the Tarn valley with airy grace.",
    "Architecture.",
    "Geography"
  ],
  [
    "fr-b1-214",
    "Les vignobles d’Alsace s’étendent au pied des montagnes des Vosges.",
    "s’étendent",
    "The vineyards of Alsace stretch at the foot of the Vosges mountains.",
    "Geography.",
    "Geography"
  ],
  [
    "fr-b1-215",
    "Biarritz marie élégance historique et culture surf sur l’Atlantique.",
    "marie",
    "Biarritz blends historic elegance with surf culture on the Atlantic.",
    "Geography.",
    "Travel"
  ],
  [
    "fr-b1-216",
    "Le vieux port de La Rochelle est gardé par deux tours médiévales.",
    "gardé par",
    "La Rochelle's old harbor is guarded by two medieval towers.",
    "History.",
    "Travel"
  ],
  [
    "fr-b1-217",
    "Carcassonne conserve l’une des plus grandes cités fortifiées d’Europe.",
    "fortifiées",
    "Carcassonne preserves one of the largest fortified cities in Europe.",
    "History.",
    "Travel"
  ],
  [
    "fr-b1-218",
    "Les volcans d’Auvergne offrent des paysages verdoyants et paisibles.",
    "paisibles",
    "The volcanoes of Auvergne offer green, peaceful landscapes.",
    "Nature.",
    "Geography"
  ],
  [
    "fr-b1-219",
    "Dijon est célèbre aussi bien pour sa moutarde que pour son patrimoine.",
    "aussi bien",
    "Dijon is famous for its mustard as well as its heritage.",
    "Aussi bien ... que.",
    "Culture"
  ],
  [
    "fr-b1-220",
    "Nantes surprend les visiteurs par ses machines artistiques géantes.",
    "surprend",
    "Nantes surprises visitors with its giant artistic machines.",
    "Culture.",
    "Travel"
  ],
  [
    "fr-b1-221",
    "Toulouse est surnommée la Ville rose à cause de ses briques en terre cuite.",
    "surnommée",
    "Toulouse is nicknamed the Pink City because of its terracotta bricks.",
    "Geography.",
    "Culture"
  ],
  [
    "fr-b1-222",
    "Marseille mêle traditions méditerranéennes et énergie créative.",
    "mêle",
    "Marseille blends Mediterranean traditions with creative energy.",
    "City.",
    "Culture"
  ],
  [
    "fr-b1-223",
    "Lille séduit par son accueil chaleureux et son architecture flamande.",
    "séduit",
    "Lille charms with its warm welcome and Flemish architecture.",
    "City.",
    "Culture"
  ],
  [
    "fr-b1-224",
    "Genève rassemble de nombreuses organisations internationales au bord du lac.",
    "rassemble",
    "Geneva brings together many international organizations by the lake.",
    "Francophonie.",
    "Geography"
  ],
  [
    "fr-b1-225",
    "Bruxelles brille par sa bande dessinée, ses musées et ses chocolatiers.",
    "bande dessinée",
    "Brussels shines for its comic-strip art, museums, and chocolatiers.",
    "Francophonie.",
    "Culture"
  ],
  [
    "fr-b1-226",
    "Dakar rayonne comme l’un des grands carrefours culturels francophones.",
    "carrefours",
    "Dakar shines as one of the great Francophone cultural crossroads.",
    "Francophonie.",
    "Culture"
  ],
  [
    "fr-b1-227",
    "L’accent chantant du Midi donne une musicalité particulière au français.",
    "musicalité",
    "The lilting accent of southern France gives French a special musicality.",
    "Language.",
    "Culture"
  ],
  [
    "fr-b1-228",
    "Les expressions québécoises témoignent d’une créativité linguistique vive.",
    "témoignent",
    "Quebecois expressions bear witness to lively linguistic creativity.",
    "Québec.",
    "Language"
  ],
  [
    "fr-b1-229",
    "Comprendre plusieurs accents francophones rend les voyages bien plus riches.",
    "accents",
    "Understanding several Francophone accents makes traveling far richer.",
    "Language.",
    "Learning"
  ],
  [
    "fr-b1-230",
    "Lire un roman en version originale procure une satisfaction incomparable.",
    "procure",
    "Reading a novel in the original brings an unmatched satisfaction.",
    "Reading.",
    "Hobbies"
  ],
  [
    "fr-b1-231",
    "J’ai noté dans un carnet toutes les belles tournures rencontrées aujourd’hui.",
    "tournures",
    "I jotted down in a notebook all the fine turns of phrase I encountered today.",
    "Une tournure = turn of phrase.",
    "Learning"
  ],
  [
    "fr-b1-232",
    "La curiosité culturelle reste le meilleur moteur pour maîtriser une langue.",
    "moteur",
    "Cultural curiosity remains the best engine for mastering a language.",
    "Learning.",
    "Learning"
  ],
  [
    "fr-b1-233",
    "Nous avons gardé un contact chaleureux avec nos hôtes de Provence.",
    "gardé un contact",
    "We kept warm contact with our hosts from Provence.",
    "Travel.",
    "People"
  ],
  [
    "fr-b1-234",
    "Un simple sourire ouvre souvent bien des portes en voyage.",
    "ouvre",
    "A simple smile often opens many doors while traveling.",
    "Travel.",
    "People"
  ],
  [
    "fr-b1-235",
    "Prendre le temps d’observer transforme un simple trajet en découverte.",
    "transforme",
    "Taking time to observe turns a simple trip into a discovery.",
    "Reflection.",
    "Everyday"
  ],
  [
    "fr-b1-236",
    "Je vous souhaite plein de belles découvertes dans votre apprentissage !",
    "découvertes",
    "I wish you plenty of wonderful discoveries in your learning!",
    "Encouragement.",
    "Politeness"
  ],
  [
    "fr-b1-237",
    "Tout compte fait, nous sommes très satisfaits de ce nouvel itinéraire.",
    "Tout compte fait",
    "All things considered, we are very satisfied with this new itinerary.",
    "Tout compte fait = all in all.",
    "Discourse"
  ],
  [
    "fr-b1-238",
    "Il a suffi d’un seul conseil avisé pour débloquer toute la situation.",
    "débloquer",
    "A single wise piece of advice was enough to unblock the whole situation.",
    "Work.",
    "Work"
  ],
  [
    "fr-b1-239",
    "Nous avons pris soin de vérifier chaque détail avant l’envoi.",
    "pris soin de",
    "We took care to check every detail before sending.",
    "Prendre soin de.",
    "Work"
  ],
  [
    "fr-b1-240",
    "Cette initiative locale montre qu’un petit groupe peut avoir un grand impact.",
    "impact",
    "This local initiative shows that a small group can have a big impact.",
    "Society.",
    "Society"
  ],
  [
    "fr-b1-241",
    "Les échanges entre générations enrichissent toute la communauté.",
    "enrichissent",
    "Exchanges between generations enrich the entire community.",
    "Society.",
    "People"
  ],
  [
    "fr-b1-242",
    "Il est rare de trouver un endroit aussi paisible en plein centre-ville.",
    "en plein centre-ville",
    "It is rare to find such a peaceful spot right downtown.",
    "City.",
    "City"
  ],
  [
    "fr-b1-243",
    "La lumière dorée de fin d’après-midi sublime les façades anciennes.",
    "sublime",
    "The golden late-afternoon light elevates the historic façades.",
    "Architecture.",
    "Arts"
  ],
  [
    "fr-b1-244",
    "Nous avons terminé la journée par une longue balade au bord de l’eau.",
    "balade",
    "We ended the day with a long stroll along the water.",
    "Une balade = a stroll.",
    "Everyday"
  ],
  [
    "fr-b1-245",
    "Demain, nous repartons vers une nouvelle étape pleine de promesses.",
    "étape",
    "Tomorrow we set off toward a new stage full of promise.",
    "Une étape = stage / leg of a journey.",
    "Travel"
  ],
  [
    "fr-b1-246",
    "Grâce à votre aide, tout s’est déroulé sans le moindre accroc.",
    "déroulé",
    "Thanks to your help, everything went off without the slightest hitch.",
    "Se dérouler = take place / unfold.",
    "Work"
  ],
  [
    "fr-b1-247",
    "J’apprécie beaucoup la clarté et la simplicité de cette méthode.",
    "J’apprécie",
    "I greatly appreciate the clarity and simplicity of this method.",
    "Apprécier = appreciate.",
    "Opinions"
  ],
  [
    "fr-b1-248",
    "N’hésitez surtout pas à poser une question si un point reste flou.",
    "flou",
    "Do not hesitate to ask a question if any point remains unclear.",
    "Flou = blurry / unclear.",
    "Politeness"
  ],
  [
    "fr-b1-249",
    "La régularité l’emporte presque toujours sur l’effort ponctuel.",
    "ponctuel",
    "Consistency almost always wins out over one-off effort.",
    "Learning.",
    "Learning"
  ],
  [
    "fr-b1-250",
    "C’est avec un réel plaisir que nous entamons cette nouvelle étape.",
    "entamons",
    "It is with real pleasure that we begin this new stage.",
    "Entamer = to begin/embark on.",
    "Politeness"
  ]
];

export const frDeckB1Extra: DeckCard[] = mapFrDeck('B1', 'top-3000', ROWS);

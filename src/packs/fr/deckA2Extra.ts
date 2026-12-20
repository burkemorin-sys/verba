import { DeckCard } from '../../types';
import { mapFrDeck, FrDeckTuple } from './deck';

const ROWS: FrDeckTuple[] = [
  [
    "fr-a2-1",
    "Hier soir, nous avons dîné dans un petit bouchon lyonnais.",
    "avons dîné",
    "Last night we had dinner in a small Lyon bistro.",
    "Passé composé with avoir.",
    "Passé Composé"
  ],
  [
    "fr-a2-2",
    "Samedi dernier, je suis allé au musée avec mon frère.",
    "suis allé",
    "Last Saturday I went to the museum with my brother.",
    "Aller takes être in passé composé.",
    "Passé Composé"
  ],
  [
    "fr-a2-3",
    "Elle est partie très tôt pour attraper le premier train.",
    "est partie",
    "She left very early to catch the first train.",
    "Partir takes être + feminine -e.",
    "Passé Composé"
  ],
  [
    "fr-a2-4",
    "Nous sommes arrivés à Montréal juste avant la neige.",
    "sommes arrivés",
    "We arrived in Montreal just before the snow.",
    "Arriver takes être + plural -s.",
    "Passé Composé"
  ],
  [
    "fr-a2-5",
    "Ils sont venus nous voir pendant les vacances de printemps.",
    "sont venus",
    "They came to see us during spring break.",
    "Venir takes être.",
    "Passé Composé"
  ],
  [
    "fr-a2-6",
    "Tu as déjà visité le château de Chambord ?",
    "as déjà visité",
    "Have you already visited the Château de Chambord?",
    "Déjà sits between auxiliary and participle.",
    "Passé Composé"
  ],
  [
    "fr-a2-7",
    "J’ai pris un billet en seconde classe pour Marseille.",
    "J’ai pris",
    "I bought a second-class ticket for Marseille.",
    "Prendre → pris.",
    "Passé Composé"
  ],
  [
    "fr-a2-8",
    "Nous avons vu un spectacle magnifique au théâtre.",
    "avons vu",
    "We saw a magnificent show at the theater.",
    "Voir → vu.",
    "Passé Composé"
  ],
  [
    "fr-a2-9",
    "Il a bu deux verres d’eau après sa course.",
    "a bu",
    "He drank two glasses of water after his run.",
    "Boire → bu.",
    "Passé Composé"
  ],
  [
    "fr-a2-10",
    "J’ai lu ce roman français en une seule semaine.",
    "J’ai lu",
    "I read this French novel in a single week.",
    "Lire → lu.",
    "Passé Composé"
  ],
  [
    "fr-a2-11",
    "Elle a écrit une longue carte postale à sa grand-mère.",
    "a écrit",
    "She wrote a long postcard to her grandmother.",
    "Écrire → écrit.",
    "Passé Composé"
  ],
  [
    "fr-a2-12",
    "Vous avez fait un excellent choix de restaurant.",
    "avez fait",
    "You made an excellent restaurant choice.",
    "Faire → fait.",
    "Passé Composé"
  ],
  [
    "fr-a2-13",
    "Nous avons eu beaucoup de chance avec la météo.",
    "avons eu",
    "We had a lot of luck with the weather.",
    "Avoir → eu.",
    "Passé Composé"
  ],
  [
    "fr-a2-14",
    "J’ai été surpris par la douceur du climat ici.",
    "J’ai été",
    "I was surprised by the mildness of the climate here.",
    "Être → été.",
    "Passé Composé"
  ],
  [
    "fr-a2-15",
    "Ils se sont rencontrés pendant leurs études à Bordeaux.",
    "se sont rencontrés",
    "They met during their studies in Bordeaux.",
    "Reflexive verbs always take être.",
    "Reflexive Past"
  ],
  [
    "fr-a2-16",
    "Je me suis levé à sept heures pour voir le lever du soleil.",
    "me suis levé",
    "I got up at seven to watch the sunrise.",
    "Se lever → je me suis levé.",
    "Reflexive Past"
  ],
  [
    "fr-a2-17",
    "Elle s’est dépêchée pour ne pas rater le bus.",
    "s’est dépêchée",
    "She hurried so as not to miss the bus.",
    "Feminine agreement: dépêchée.",
    "Reflexive Past"
  ],
  [
    "fr-a2-18",
    "Nous nous sommes bien amusés au festival de musique.",
    "nous sommes bien amusés",
    "We had a great time at the music festival.",
    "S’amuser = to have fun.",
    "Reflexive Past"
  ],
  [
    "fr-a2-19",
    "Quand j’étais enfant, j’habitais près de la mer.",
    "j’étais",
    "When I was a child, I lived near the sea.",
    "Imparfait for childhood background.",
    "Imparfait"
  ],
  [
    "fr-a2-20",
    "Autrefois, nous allions tous les dimanches chez mes grands-parents.",
    "allions",
    "In the past, we went to my grandparents' every Sunday.",
    "Habitual past → imparfait.",
    "Imparfait"
  ],
  [
    "fr-a2-21",
    "Il faisait doux et les terrasses étaient pleines.",
    "faisait doux",
    "The weather was mild and the terraces were full.",
    "Scene description → imparfait.",
    "Imparfait"
  ],
  [
    "fr-a2-22",
    "Pendant que je cuisinais, mon ami mettait la table.",
    "cuisinais",
    "While I was cooking, my friend was setting the table.",
    "Two simultaneous past actions.",
    "Imparfait"
  ],
  [
    "fr-a2-23",
    "Avant, je ne parlais pas un seul mot de français.",
    "parlais",
    "Before, I did not speak a single word of French.",
    "Past state → imparfait.",
    "Imparfait"
  ],
  [
    "fr-a2-24",
    "Ce livre est passionnant, je te le prête volontiers.",
    "le",
    "This book is fascinating, I will gladly lend it to you.",
    "Direct object pronoun before verb.",
    "Pronouns"
  ],
  [
    "fr-a2-25",
    "Mes photos de Québec ? Je les ai imprimées hier.",
    "les",
    "My photos of Quebec? I printed them yesterday.",
    "les = them (direct object).",
    "Pronouns"
  ],
  [
    "fr-a2-26",
    "Tu connais cette chanson ? — Oui, je la connais par cœur.",
    "la",
    "Do you know this song? — Yes, I know it by heart.",
    "Chanson is feminine → la.",
    "Pronouns"
  ],
  [
    "fr-a2-27",
    "J’ai téléphoné à ma sœur et je lui ai raconté mon voyage.",
    "lui",
    "I called my sister and told her about my trip.",
    "Raconter à quelqu’un → lui.",
    "Pronouns"
  ],
  [
    "fr-a2-28",
    "Nos voisins partent demain ; nous leur avons souhaité bon voyage.",
    "leur",
    "Our neighbors leave tomorrow; we wished them a good trip.",
    "Souhaiter à (plural) → leur.",
    "Pronouns"
  ],
  [
    "fr-a2-29",
    "Tu vas souvent à Nice ? — Oui, j’y vais chaque printemps.",
    "j’y vais",
    "Do you often go to Nice? — Yes, I go there every spring.",
    "y replaces à + place.",
    "Pronouns"
  ],
  [
    "fr-a2-30",
    "Il reste du fromage ? — Oui, il en reste encore un morceau.",
    "en",
    "Is there any cheese left? — Yes, there is still a piece left.",
    "en replaces du + noun.",
    "Pronouns"
  ],
  [
    "fr-a2-31",
    "Tu veux combien de croissants ? — J’en voudrais quatre.",
    "J’en voudrais",
    "How many croissants would you like? — I would like four of them.",
    "en required with standalone quantities.",
    "Pronouns"
  ],
  [
    "fr-a2-32",
    "Ce gâteau au chocolat est meilleur que celui d’hier.",
    "meilleur",
    "This chocolate cake is better than yesterday's.",
    "Comparative of bon = meilleur.",
    "Comparisons"
  ],
  [
    "fr-a2-33",
    "Elle parle beaucoup mieux depuis son séjour à Lyon.",
    "mieux",
    "She speaks much better since her stay in Lyon.",
    "Comparative of bien = mieux.",
    "Comparisons"
  ],
  [
    "fr-a2-34",
    "Le train est plus confortable que l’avion sur ce trajet.",
    "plus confortable que",
    "The train is more comfortable than the plane on this route.",
    "plus + adj + que.",
    "Comparisons"
  ],
  [
    "fr-a2-35",
    "Ce quartier est aussi calme que le centre historique.",
    "aussi calme que",
    "This neighborhood is as quiet as the historic center.",
    "aussi + adj + que = as ... as.",
    "Comparisons"
  ],
  [
    "fr-a2-36",
    "C’est la plus belle vue sur toute la vallée.",
    "la plus belle",
    "It is the most beautiful view over the entire valley.",
    "Superlative of beau (fem.).",
    "Comparisons"
  ],
  [
    "fr-a2-37",
    "Demain, nous irons visiter le vieux port de Marseille.",
    "irons",
    "Tomorrow we will go visit the Old Port of Marseille.",
    "Futur simple of aller: ir-.",
    "Futur Simple"
  ],
  [
    "fr-a2-38",
    "L’année prochaine, je parlerai français avec plus d’aisance.",
    "parlerai",
    "Next year I will speak French with more ease.",
    "Infinitive + -ai.",
    "Futur Simple"
  ],
  [
    "fr-a2-39",
    "Tu verras, cette région te plaira énormément.",
    "verras",
    "You will see, you will like this region enormously.",
    "Voir future stem: verr-.",
    "Futur Simple"
  ],
  [
    "fr-a2-40",
    "Nous serons prêts à partir dès huit heures.",
    "serons",
    "We will be ready to leave right at eight.",
    "Être future stem: ser-.",
    "Futur Simple"
  ],
  [
    "fr-a2-41",
    "Ils auront bientôt des nouvelles de leur dossier.",
    "auront",
    "They will soon have news about their application.",
    "Avoir future stem: aur-.",
    "Futur Simple"
  ],
  [
    "fr-a2-42",
    "Vous pourrez visiter le jardin même s’il pleut.",
    "pourrez",
    "You will be able to visit the garden even if it rains.",
    "Pouvoir future stem: pourr-.",
    "Futur Simple"
  ],
  [
    "fr-a2-43",
    "Je ferai un gâteau aux pommes pour dimanche.",
    "ferai",
    "I will make an apple cake for Sunday.",
    "Faire future stem: fer-.",
    "Futur Simple"
  ],
  [
    "fr-a2-44",
    "Elle viendra nous chercher directement à la gare.",
    "viendra",
    "She will come pick us up directly at the station.",
    "Venir future stem: viendr-.",
    "Futur Simple"
  ],
  [
    "fr-a2-45",
    "J’habite dans cette ville depuis cinq ans.",
    "depuis cinq ans",
    "I have been living in this city for five years.",
    "Present + depuis = still ongoing.",
    "Time Markers"
  ],
  [
    "fr-a2-46",
    "Nous avons voyagé au Canada pendant trois semaines.",
    "pendant trois semaines",
    "We traveled in Canada for three weeks.",
    "Completed duration → pendant.",
    "Time Markers"
  ],
  [
    "fr-a2-47",
    "Le film a commencé il y a dix minutes.",
    "il y a dix minutes",
    "The movie started ten minutes ago.",
    "il y a + duration = ago.",
    "Time Markers"
  ],
  [
    "fr-a2-48",
    "Dans deux jours, nous serons déjà en vacances !",
    "Dans deux jours",
    "In two days we will already be on vacation!",
    "Dans + time = in (future).",
    "Time Markers"
  ],
  [
    "fr-a2-49",
    "Je viens de terminer un très bon livre d’histoire.",
    "viens de terminer",
    "I have just finished a very good history book.",
    "Venir de + inf. = just did.",
    "Recent Past"
  ],
  [
    "fr-a2-50",
    "Elle est en train de préparer une quiche maison.",
    "en train de",
    "She is in the middle of making a homemade quiche.",
    "Être en train de = be doing right now.",
    "Ongoing Action"
  ],
  [
    "fr-a2-51",
    "Prenez la première rue à droite après l’église.",
    "Prenez",
    "Take the first street on the right after the church.",
    "Imperative of prendre (vous).",
    "Imperative"
  ],
  [
    "fr-a2-52",
    "N’oublie pas de prendre une veste légère ce soir.",
    "N’oublie pas",
    "Don't forget to bring a light jacket tonight.",
    "Negative tu imperative drops -s.",
    "Imperative"
  ],
  [
    "fr-a2-53",
    "Allons boire un café en terrasse avant le train.",
    "Allons",
    "Let's go have a coffee on the terrace before the train.",
    "Nous imperative = let's...",
    "Imperative"
  ],
  [
    "fr-a2-54",
    "Soyez prudents sur la route, il y a du verglas.",
    "Soyez",
    "Be careful on the road, there is black ice.",
    "Irregular imperative of être.",
    "Imperative"
  ],
  [
    "fr-a2-55",
    "Ayez un peu de patience, votre tour arrive bientôt.",
    "Ayez",
    "Have a little patience, your turn is coming soon.",
    "Irregular imperative of avoir.",
    "Imperative"
  ],
  [
    "fr-a2-56",
    "Je voudrais réserver une chambre pour deux nuits.",
    "réserver",
    "I would like to book a room for two nights.",
    "Hotel booking.",
    "Travel"
  ],
  [
    "fr-a2-57",
    "Est-ce que le petit-déjeuner est servi à partir de sept heures ?",
    "à partir de",
    "Is breakfast served starting at seven o'clock?",
    "À partir de = starting from.",
    "Travel"
  ],
  [
    "fr-a2-58",
    "Ma valise n’est pas arrivée sur le tapis roulant.",
    "valise",
    "My suitcase did not arrive on the baggage carousel.",
    "Airport travel.",
    "Travel"
  ],
  [
    "fr-a2-59",
    "Le train a quinze minutes de retard à cause de la neige.",
    "de retard",
    "The train is fifteen minutes late because of the snow.",
    "Avoir ... de retard.",
    "Travel"
  ],
  [
    "fr-a2-60",
    "Nous devons changer de train à la gare de Lyon.",
    "changer de",
    "We have to change trains at Gare de Lyon.",
    "Changer de + noun (no article).",
    "Travel"
  ],
  [
    "fr-a2-61",
    "Pouvez-vous me conseiller un plat typique de la région ?",
    "conseiller",
    "Can you recommend a typical dish of the region to me?",
    "Conseiller = to recommend/advise.",
    "Restaurant"
  ],
  [
    "fr-a2-62",
    "Je suis allergique aux noix, y en a-t-il dans cette sauce ?",
    "allergique",
    "I am allergic to nuts; are there any in this sauce?",
    "Essential dining safety.",
    "Restaurant"
  ],
  [
    "fr-a2-63",
    "Est-ce que je pourrais avoir la carte des desserts ?",
    "la carte",
    "Could I have the dessert menu?",
    "La carte = menu.",
    "Restaurant"
  ],
  [
    "fr-a2-64",
    "Ce fromage de brebis vient directement des Pyrénées.",
    "brebis",
    "This sheep's cheese comes straight from the Pyrenees.",
    "Fromage de brebis.",
    "Food"
  ],
  [
    "fr-a2-65",
    "J’ai mal à la gorge et un peu de fièvre depuis hier.",
    "fièvre",
    "I have a sore throat and a slight fever since yesterday.",
    "La fièvre = fever.",
    "Health"
  ],
  [
    "fr-a2-66",
    "Le pharmacien m’a donné un sirop contre la toux.",
    "toux",
    "The pharmacist gave me a cough syrup.",
    "La toux = cough.",
    "Health"
  ],
  [
    "fr-a2-67",
    "Je dois prendre rendez-vous chez le dentiste cette semaine.",
    "prendre rendez-vous",
    "I need to make an appointment with the dentist this week.",
    "Fixed expression.",
    "Health"
  ],
  [
    "fr-a2-68",
    "Boire une tisane chaude aide à mieux dormir.",
    "aide à",
    "Drinking hot herbal tea helps you sleep better.",
    "Aider à + infinitive.",
    "Health"
  ],
  [
    "fr-a2-69",
    "Je ne trouve nulle part mes lunettes de lecture.",
    "nulle part",
    "I cannot find my reading glasses anywhere.",
    "Ne ... nulle part = nowhere.",
    "Negation"
  ],
  [
    "fr-a2-70",
    "Personne n’a encore répondu à notre invitation.",
    "Personne n’",
    "No one has replied to our invitation yet.",
    "Personne as subject + ne.",
    "Negation"
  ],
  [
    "fr-a2-71",
    "Je n’ai rien acheté au centre commercial aujourd’hui.",
    "rien",
    "I did not buy anything at the mall today.",
    "Ne ... rien = nothing.",
    "Negation"
  ],
  [
    "fr-a2-72",
    "Il ne boit plus de café après quinze heures.",
    "ne boit plus",
    "He no longer drinks coffee after 3 PM.",
    "Ne ... plus = no longer.",
    "Negation"
  ],
  [
    "fr-a2-73",
    "Nous ne sommes jamais allés en Corse jusqu’ici.",
    "jamais",
    "We have never been to Corsica so far.",
    "Ne ... jamais = never.",
    "Negation"
  ],
  [
    "fr-a2-74",
    "Je n’ai que dix minutes avant ma prochaine réunion.",
    "n’ai que",
    "I only have ten minutes before my next meeting.",
    "Ne ... que = only (restrictive).",
    "Negation"
  ],
  [
    "fr-a2-75",
    "C’est la maison où mes grands-parents ont vécu cinquante ans.",
    "où",
    "That is the house where my grandparents lived for fifty years.",
    "Où = where.",
    "Relatives"
  ],
  [
    "fr-a2-76",
    "Le film que nous avons regardé hier était très émouvant.",
    "que",
    "The movie that we watched yesterday was very moving.",
    "Que = direct object relative.",
    "Relatives"
  ],
  [
    "fr-a2-77",
    "La personne qui parle sur scène est une auteure québécoise.",
    "qui",
    "The person speaking on stage is a Quebecois author.",
    "Qui = subject relative.",
    "Relatives"
  ],
  [
    "fr-a2-78",
    "Voici le restaurant dont tout le quartier parle.",
    "dont",
    "Here is the restaurant that the whole neighborhood talks about.",
    "Parler de → dont.",
    "Relatives"
  ],
  [
    "fr-a2-79",
    "Est-ce que tu sais jouer aux échecs ?",
    "aux échecs",
    "Do you know how to play chess?",
    "Jouer aux échecs.",
    "Hobbies"
  ],
  [
    "fr-a2-80",
    "Chaque week-end, je cours cinq kilomètres le long du fleuve.",
    "cours",
    "Every weekend I run five kilometers along the river.",
    "Courir (je) = cours.",
    "Hobbies"
  ],
  [
    "fr-a2-81",
    "Nous avons loué des vélos pour visiter l’île d’Orléans.",
    "loué",
    "We rented bikes to visit Île d’Orléans.",
    "Louer = to rent.",
    "Travel"
  ],
  [
    "fr-a2-82",
    "Elle prend des cours de photographie depuis l’automne.",
    "photographie",
    "She has been taking photography classes since autumn.",
    "Prendre des cours de.",
    "Hobbies"
  ],
  [
    "fr-a2-83",
    "Mon téléphone sonne pendant que je prépare le dîner.",
    "pendant que",
    "My phone rings while I am making dinner.",
    "Pendant que = while.",
    "Connectors"
  ],
  [
    "fr-a2-84",
    "Nous restons à l’intérieur parce qu’il y a beaucoup de vent.",
    "parce qu’",
    "We are staying indoors because it is very windy.",
    "Parce que = because.",
    "Connectors"
  ],
  [
    "fr-a2-85",
    "Il est déjà tard, donc nous rentrons en taxi.",
    "donc",
    "It is already late, so we are going home by taxi.",
    "Donc = therefore/so.",
    "Connectors"
  ],
  [
    "fr-a2-86",
    "J’aime le café, mais je préfère le thé vert l’après-midi.",
    "mais",
    "I like coffee, but I prefer green tea in the afternoon.",
    "Mais = but.",
    "Connectors"
  ],
  [
    "fr-a2-87",
    "D’abord nous visitons le musée, ensuite nous déjeunons.",
    "ensuite",
    "First we visit the museum, then we have lunch.",
    "D’abord ... ensuite.",
    "Connectors"
  ],
  [
    "fr-a2-88",
    "Finalement, le soleil est sorti en fin d’après-midi.",
    "Finalement",
    "In the end, the sun came out in the late afternoon.",
    "Finalement = eventually/in the end.",
    "Connectors"
  ],
  [
    "fr-a2-89",
    "Je peux essayer cette veste en taille moyenne ?",
    "essayer",
    "May I try on this jacket in medium?",
    "Essayer = to try on.",
    "Shopping"
  ],
  [
    "fr-a2-90",
    "Est-ce que vous avez ce modèle dans une autre couleur ?",
    "modèle",
    "Do you have this style in another color?",
    "Un modèle = style/model.",
    "Shopping"
  ],
  [
    "fr-a2-91",
    "Cette paire de chaussures est en soldes aujourd’hui.",
    "en soldes",
    "This pair of shoes is on sale today.",
    "Les soldes = seasonal sales.",
    "Shopping"
  ],
  [
    "fr-a2-92",
    "Je garde le ticket de caisse au cas où je dois l’échanger.",
    "ticket de caisse",
    "I keep the receipt in case I need to exchange it.",
    "Receipt at checkout.",
    "Shopping"
  ],
  [
    "fr-a2-93",
    "Le colis que j’ai commandé arrive demain matin.",
    "colis",
    "The package I ordered arrives tomorrow morning.",
    "Un colis = parcel/package.",
    "Everyday"
  ],
  [
    "fr-a2-94",
    "J’ai envoyé le courriel avec la pièce jointe.",
    "pièce jointe",
    "I sent the email with the attachment.",
    "Pièce jointe = attachment.",
    "Work"
  ],
  [
    "fr-a2-95",
    "Notre réunion hebdomadaire a lieu le lundi à dix heures.",
    "a lieu",
    "Our weekly meeting takes place Monday at ten.",
    "Avoir lieu = to take place.",
    "Work"
  ],
  [
    "fr-a2-96",
    "Elle travaille à distance trois jours par semaine.",
    "à distance",
    "She works remotely three days a week.",
    "Travailler à distance.",
    "Work"
  ],
  [
    "fr-a2-97",
    "Nous cherchons un appartement plus proche du métro.",
    "plus proche",
    "We are looking for an apartment closer to the subway.",
    "Proche de = close to.",
    "Home"
  ],
  [
    "fr-a2-98",
    "Le loyer comprend le chauffage et l’eau chaude.",
    "loyer",
    "The rent includes heating and hot water.",
    "Le loyer = rent.",
    "Home"
  ],
  [
    "fr-a2-99",
    "Nous avons repeint le salon en blanc cassé.",
    "repeint",
    "We repainted the living room off-white.",
    "Repeindre → repeint.",
    "Home"
  ],
  [
    "fr-a2-100",
    "J’arrose les plantes du balcon tous les deux jours.",
    "tous les deux jours",
    "I water the balcony plants every other day.",
    "Every two days.",
    "Home"
  ],
  [
    "fr-a2-101",
    "Je lisais tranquillement quand tu as frappé à la porte.",
    "lisais",
    "I was reading quietly when you knocked on the door.",
    "Ongoing imparfait + sudden PC.",
    "Imparfait/PC"
  ],
  [
    "fr-a2-102",
    "Il pleuvait fort quand nous sommes sortis du cinéma.",
    "pleuvait",
    "It was raining hard when we came out of the movie theater.",
    "Weather background = imparfait.",
    "Imparfait/PC"
  ],
  [
    "fr-a2-103",
    "Nous marchions dans le vieux quartier quand nous avons découvert ce café.",
    "marchions",
    "We were walking in the old quarter when we discovered this café.",
    "Background + discovery.",
    "Imparfait/PC"
  ],
  [
    "fr-a2-104",
    "Elle dormait encore quand son réveil a sonné.",
    "dormait",
    "She was still sleeping when her alarm rang.",
    "Imparfait interrupted by PC.",
    "Imparfait/PC"
  ],
  [
    "fr-a2-105",
    "J’avais faim, alors j’ai acheté un sandwich à la gare.",
    "J’avais faim",
    "I was hungry, so I bought a sandwich at the station.",
    "State = imparfait; action = PC.",
    "Imparfait/PC"
  ],
  [
    "fr-a2-106",
    "Il voulait partir tôt, mais son vol a été retardé.",
    "voulait",
    "He wanted to leave early, but his flight was delayed.",
    "Mental state = imparfait.",
    "Imparfait/PC"
  ],
  [
    "fr-a2-107",
    "Les rues étaient calmes parce que c’était dimanche matin.",
    "étaient calmes",
    "The streets were quiet because it was Sunday morning.",
    "Descriptive imparfait.",
    "Imparfait/PC"
  ],
  [
    "fr-a2-108",
    "Soudain, la musique s’est arrêtée et tout le monde a applaudi.",
    "s’est arrêtée",
    "Suddenly the music stopped and everyone applauded.",
    "Sudden event = PC.",
    "Imparfait/PC"
  ],
  [
    "fr-a2-109",
    "Chaque été, nous passions deux semaines chez ma tante.",
    "passions",
    "Every summer we spent two weeks at my aunt's.",
    "Repeated habit = imparfait.",
    "Imparfait"
  ],
  [
    "fr-a2-110",
    "Quand tu étais étudiant, où habitais-tu ?",
    "habitais-tu",
    "When you were a student, where did you live?",
    "Imparfait inversion.",
    "Imparfait"
  ],
  [
    "fr-a2-111",
    "À cette époque, personne n’avait de smartphone.",
    "n’avait",
    "At that time, no one had a smartphone.",
    "Past era background.",
    "Imparfait"
  ],
  [
    "fr-a2-112",
    "Le boulanger connaissait le prénom de tous ses clients.",
    "connaissait",
    "The baker knew the first name of all his customers.",
    "State of knowing = imparfait.",
    "Imparfait"
  ],
  [
    "fr-a2-113",
    "Je pensais que le musée ouvrait à neuf heures.",
    "pensais",
    "I thought the museum opened at nine o'clock.",
    "Past belief = imparfait.",
    "Imparfait"
  ],
  [
    "fr-a2-114",
    "Nous espérions voir les montagnes, mais il y avait du brouillard.",
    "espérions",
    "We were hoping to see the mountains, but there was fog.",
    "Brouillard = fog.",
    "Imparfait"
  ],
  [
    "fr-a2-115",
    "Il portait un grand manteau gris et une écharpe rouge.",
    "portait",
    "He was wearing a big gray coat and a red scarf.",
    "Physical description = imparfait.",
    "Imparfait"
  ],
  [
    "fr-a2-116",
    "L’été dernier, nous avons visité Paris et nous avons adoré la Tour Eiffel.",
    "avons adoré",
    "Last summer we visited Paris and loved la Tour Eiffel.",
    "Passé composé narration (Paris).",
    "Travel"
  ],
  [
    "fr-a2-117",
    "Si nous retournons à Paris, nous reverrons certainement la Tour Eiffel.",
    "reverrons",
    "If we return to Paris, we will certainly see la Tour Eiffel again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-118",
    "À Paris, les habitants nous ont recommandé un café près de la Tour Eiffel.",
    "nous ont recommandé",
    "In Paris, the locals recommended a café near la Tour Eiffel to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-119",
    "L’été dernier, nous avons visité Lyon et nous avons adoré la basilique de Fourvière.",
    "avons adoré",
    "Last summer we visited Lyon and loved la basilique de Fourvière.",
    "Passé composé narration (Lyon).",
    "Travel"
  ],
  [
    "fr-a2-120",
    "Si nous retournons à Lyon, nous reverrons certainement la basilique de Fourvière.",
    "reverrons",
    "If we return to Lyon, we will certainly see la basilique de Fourvière again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-121",
    "À Lyon, les habitants nous ont recommandé un café près de la basilique de Fourvière.",
    "nous ont recommandé",
    "In Lyon, the locals recommended a café near la basilique de Fourvière to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-122",
    "L’été dernier, nous avons visité Bordeaux et nous avons adoré la place de la Bourse.",
    "avons adoré",
    "Last summer we visited Bordeaux and loved la place de la Bourse.",
    "Passé composé narration (Bordeaux).",
    "Travel"
  ],
  [
    "fr-a2-123",
    "Si nous retournons à Bordeaux, nous reverrons certainement la place de la Bourse.",
    "reverrons",
    "If we return to Bordeaux, we will certainly see la place de la Bourse again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-124",
    "À Bordeaux, les habitants nous ont recommandé un café près de la place de la Bourse.",
    "nous ont recommandé",
    "In Bordeaux, the locals recommended a café near la place de la Bourse to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-125",
    "L’été dernier, nous avons visité Nice et nous avons adoré la Promenade des Anglais.",
    "avons adoré",
    "Last summer we visited Nice and loved la Promenade des Anglais.",
    "Passé composé narration (Nice).",
    "Travel"
  ],
  [
    "fr-a2-126",
    "Si nous retournons à Nice, nous reverrons certainement la Promenade des Anglais.",
    "reverrons",
    "If we return to Nice, we will certainly see la Promenade des Anglais again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-127",
    "À Nice, les habitants nous ont recommandé un café près de la Promenade des Anglais.",
    "nous ont recommandé",
    "In Nice, the locals recommended a café near la Promenade des Anglais to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-128",
    "L’été dernier, nous avons visité Marseille et nous avons adoré le Vieux-Port.",
    "avons adoré",
    "Last summer we visited Marseille and loved le Vieux-Port.",
    "Passé composé narration (Marseille).",
    "Travel"
  ],
  [
    "fr-a2-129",
    "Si nous retournons à Marseille, nous reverrons certainement le Vieux-Port.",
    "reverrons",
    "If we return to Marseille, we will certainly see le Vieux-Port again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-130",
    "À Marseille, les habitants nous ont recommandé un café près de le Vieux-Port.",
    "nous ont recommandé",
    "In Marseille, the locals recommended a café near le Vieux-Port to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-131",
    "L’été dernier, nous avons visité Strasbourg et nous avons adoré la Petite France.",
    "avons adoré",
    "Last summer we visited Strasbourg and loved la Petite France.",
    "Passé composé narration (Strasbourg).",
    "Travel"
  ],
  [
    "fr-a2-132",
    "Si nous retournons à Strasbourg, nous reverrons certainement la Petite France.",
    "reverrons",
    "If we return to Strasbourg, we will certainly see la Petite France again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-133",
    "À Strasbourg, les habitants nous ont recommandé un café près de la Petite France.",
    "nous ont recommandé",
    "In Strasbourg, the locals recommended a café near la Petite France to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-134",
    "L’été dernier, nous avons visité Toulouse et nous avons adoré la place du Capitole.",
    "avons adoré",
    "Last summer we visited Toulouse and loved la place du Capitole.",
    "Passé composé narration (Toulouse).",
    "Travel"
  ],
  [
    "fr-a2-135",
    "Si nous retournons à Toulouse, nous reverrons certainement la place du Capitole.",
    "reverrons",
    "If we return to Toulouse, we will certainly see la place du Capitole again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-136",
    "À Toulouse, les habitants nous ont recommandé un café près de la place du Capitole.",
    "nous ont recommandé",
    "In Toulouse, the locals recommended a café near la place du Capitole to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-137",
    "L’été dernier, nous avons visité Nantes et nous avons adoré l’île de Nantes.",
    "avons adoré",
    "Last summer we visited Nantes and loved l’île de Nantes.",
    "Passé composé narration (Nantes).",
    "Travel"
  ],
  [
    "fr-a2-138",
    "Si nous retournons à Nantes, nous reverrons certainement l’île de Nantes.",
    "reverrons",
    "If we return to Nantes, we will certainly see l’île de Nantes again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-139",
    "À Nantes, les habitants nous ont recommandé un café près de l’île de Nantes.",
    "nous ont recommandé",
    "In Nantes, the locals recommended a café near l’île de Nantes to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-140",
    "L’été dernier, nous avons visité Lille et nous avons adoré la Grand-Place.",
    "avons adoré",
    "Last summer we visited Lille and loved la Grand-Place.",
    "Passé composé narration (Lille).",
    "Travel"
  ],
  [
    "fr-a2-141",
    "Si nous retournons à Lille, nous reverrons certainement la Grand-Place.",
    "reverrons",
    "If we return to Lille, we will certainly see la Grand-Place again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-142",
    "À Lille, les habitants nous ont recommandé un café près de la Grand-Place.",
    "nous ont recommandé",
    "In Lille, the locals recommended a café near la Grand-Place to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-143",
    "L’été dernier, nous avons visité Montréal et nous avons adoré le Mont-Royal.",
    "avons adoré",
    "Last summer we visited Montréal and loved le Mont-Royal.",
    "Passé composé narration (Montréal).",
    "Travel"
  ],
  [
    "fr-a2-144",
    "Si nous retournons à Montréal, nous reverrons certainement le Mont-Royal.",
    "reverrons",
    "If we return to Montréal, we will certainly see le Mont-Royal again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-145",
    "À Montréal, les habitants nous ont recommandé un café près de le Mont-Royal.",
    "nous ont recommandé",
    "In Montréal, the locals recommended a café near le Mont-Royal to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-146",
    "L’été dernier, nous avons visité Québec et nous avons adoré le Château Frontenac.",
    "avons adoré",
    "Last summer we visited Québec and loved le Château Frontenac.",
    "Passé composé narration (Québec).",
    "Travel"
  ],
  [
    "fr-a2-147",
    "Si nous retournons à Québec, nous reverrons certainement le Château Frontenac.",
    "reverrons",
    "If we return to Québec, we will certainly see le Château Frontenac again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-148",
    "À Québec, les habitants nous ont recommandé un café près de le Château Frontenac.",
    "nous ont recommandé",
    "In Québec, the locals recommended a café near le Château Frontenac to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-149",
    "L’été dernier, nous avons visité Genève et nous avons adoré le lac Léman.",
    "avons adoré",
    "Last summer we visited Genève and loved le lac Léman.",
    "Passé composé narration (Genève).",
    "Travel"
  ],
  [
    "fr-a2-150",
    "Si nous retournons à Genève, nous reverrons certainement le lac Léman.",
    "reverrons",
    "If we return to Genève, we will certainly see le lac Léman again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-151",
    "À Genève, les habitants nous ont recommandé un café près de le lac Léman.",
    "nous ont recommandé",
    "In Genève, the locals recommended a café near le lac Léman to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-152",
    "L’été dernier, nous avons visité Bruxelles et nous avons adoré la Grand-Place.",
    "avons adoré",
    "Last summer we visited Bruxelles and loved la Grand-Place.",
    "Passé composé narration (Bruxelles).",
    "Travel"
  ],
  [
    "fr-a2-153",
    "Si nous retournons à Bruxelles, nous reverrons certainement la Grand-Place.",
    "reverrons",
    "If we return to Bruxelles, we will certainly see la Grand-Place again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-154",
    "À Bruxelles, les habitants nous ont recommandé un café près de la Grand-Place.",
    "nous ont recommandé",
    "In Bruxelles, the locals recommended a café near la Grand-Place to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-155",
    "L’été dernier, nous avons visité Avignon et nous avons adoré le Palais des Papes.",
    "avons adoré",
    "Last summer we visited Avignon and loved le Palais des Papes.",
    "Passé composé narration (Avignon).",
    "Travel"
  ],
  [
    "fr-a2-156",
    "Si nous retournons à Avignon, nous reverrons certainement le Palais des Papes.",
    "reverrons",
    "If we return to Avignon, we will certainly see le Palais des Papes again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-157",
    "À Avignon, les habitants nous ont recommandé un café près de le Palais des Papes.",
    "nous ont recommandé",
    "In Avignon, the locals recommended a café near le Palais des Papes to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-158",
    "L’été dernier, nous avons visité Annecy et nous avons adoré le lac d’Annecy.",
    "avons adoré",
    "Last summer we visited Annecy and loved le lac d’Annecy.",
    "Passé composé narration (Annecy).",
    "Travel"
  ],
  [
    "fr-a2-159",
    "Si nous retournons à Annecy, nous reverrons certainement le lac d’Annecy.",
    "reverrons",
    "If we return to Annecy, we will certainly see le lac d’Annecy again.",
    "Si + présent → futur simple (revoir).",
    "Futur Simple"
  ],
  [
    "fr-a2-160",
    "À Annecy, les habitants nous ont recommandé un café près de le lac d’Annecy.",
    "nous ont recommandé",
    "In Annecy, the locals recommended a café near le lac d’Annecy to us.",
    "Indirect object nous + passé composé.",
    "Pronouns"
  ],
  [
    "fr-a2-161",
    "Nous avons choisi une table à l’ombre dans la cour.",
    "choisi",
    "We chose a table in the shade in the courtyard.",
    "Past participle of choisir.",
    "Passé Composé"
  ],
  [
    "fr-a2-162",
    "J’ai fini de lire cet article avant le déjeuner.",
    "fini",
    "I finished reading that article before lunch.",
    "Past participle of finir.",
    "Passé Composé"
  ],
  [
    "fr-a2-163",
    "Elle a réussi son examen de conduite du premier coup.",
    "réussi",
    "She passed her driving test on the first try.",
    "Past participle of réussir.",
    "Passé Composé"
  ],
  [
    "fr-a2-164",
    "Il a répondu très vite à mon message.",
    "répondu",
    "He replied very quickly to my message.",
    "Past participle of répondre.",
    "Passé Composé"
  ],
  [
    "fr-a2-165",
    "Nous avons attendu dix minutes devant le théâtre.",
    "attendu",
    "We waited ten minutes in front of the theater.",
    "Past participle of attendre.",
    "Passé Composé"
  ],
  [
    "fr-a2-166",
    "As-tu entendu cette belle chanson à la radio ?",
    "entendu",
    "Did you hear that beautiful song on the radio?",
    "Past participle of entendre.",
    "Passé Composé"
  ],
  [
    "fr-a2-167",
    "J’ai perdu mon parapluie dans le métro hier.",
    "perdu",
    "I lost my umbrella on the subway yesterday.",
    "Past participle of perdre.",
    "Passé Composé"
  ],
  [
    "fr-a2-168",
    "Elle a rendu les livres à la bibliothèque à temps.",
    "rendu",
    "She returned the books to the library on time.",
    "Past participle of rendre.",
    "Passé Composé"
  ],
  [
    "fr-a2-169",
    "Ils ont vendu leur ancienne voiture au printemps.",
    "vendu",
    "They sold their old car in the spring.",
    "Past participle of vendre.",
    "Passé Composé"
  ],
  [
    "fr-a2-170",
    "Nous sommes descendus au rez-de-chaussée par l’escalier.",
    "descendu",
    "We went down to the ground floor by the stairs.",
    "Past participle of descendre.",
    "Passé Composé"
  ],
  [
    "fr-a2-171",
    "Elle est montée jusqu’au sommet de la colline à pied.",
    "monté",
    "She climbed to the top of the hill on foot.",
    "Past participle of monter.",
    "Passé Composé"
  ],
  [
    "fr-a2-172",
    "Je suis resté trois jours de plus à Nice.",
    "resté",
    "I stayed three extra days in Nice.",
    "Past participle of rester.",
    "Passé Composé"
  ],
  [
    "fr-a2-173",
    "La neige est tombée toute la nuit sur les toits.",
    "tombé",
    "Snow fell all night on the rooftops.",
    "Past participle of tomber.",
    "Passé Composé"
  ],
  [
    "fr-a2-174",
    "Nous sommes sortis prendre l’air après le repas.",
    "sorti",
    "We went outside to get some fresh air after the meal.",
    "Past participle of sortir.",
    "Passé Composé"
  ],
  [
    "fr-a2-175",
    "Le soleil est entré par la grande fenêtre ouverte.",
    "entré",
    "The sun came in through the big open window.",
    "Past participle of entrer.",
    "Passé Composé"
  ],
  [
    "fr-a2-176",
    "Ils sont rentrés chez eux vers vingt-deux heures.",
    "rentré",
    "They got home around 10 PM.",
    "Past participle of rentrer.",
    "Passé Composé"
  ],
  [
    "fr-a2-177",
    "Mon cousin est revenu de son voyage en Europe.",
    "revenu",
    "My cousin came back from his trip to Europe.",
    "Past participle of revenir.",
    "Passé Composé"
  ],
  [
    "fr-a2-178",
    "Ce petit café est devenu notre endroit préféré.",
    "devenu",
    "This little café became our favorite spot.",
    "Past participle of devenir.",
    "Passé Composé"
  ],
  [
    "fr-a2-179",
    "Ils ont ouvert une nouvelle boulangerie dans la rue.",
    "ouvert",
    "They opened a new bakery on the street.",
    "Past participle of ouvrir.",
    "Passé Composé"
  ],
  [
    "fr-a2-180",
    "Nous lui avons offert un livre sur la Provence.",
    "offert",
    "We gave him/her a book about Provence.",
    "Past participle of offrir.",
    "Passé Composé"
  ],
  [
    "fr-a2-181",
    "J’ai découvert un marché caché derrière la place.",
    "découvert",
    "I discovered a hidden market behind the square.",
    "Past participle of découvrir.",
    "Passé Composé"
  ],
  [
    "fr-a2-182",
    "Elle a appris à jouer de la guitare cet hiver.",
    "appris",
    "She learned to play the guitar this winter.",
    "Past participle of apprendre.",
    "Passé Composé"
  ],
  [
    "fr-a2-183",
    "Nous avons enfin compris cette règle de grammaire.",
    "compris",
    "We finally understood this grammar rule.",
    "Past participle of comprendre.",
    "Passé Composé"
  ],
  [
    "fr-a2-184",
    "J’ai mis ton manteau dans le placard de l’entrée.",
    "mis",
    "I put your coat in the entryway closet.",
    "Past participle of mettre.",
    "Passé Composé"
  ],
  [
    "fr-a2-185",
    "Il a promis de nous rappeler dès son arrivée.",
    "promis",
    "He promised to call us back upon arrival.",
    "Past participle of promettre.",
    "Passé Composé"
  ],
  [
    "fr-a2-186",
    "La guide nous a dit l’histoire de ce pont ancien.",
    "dit",
    "The guide told us the history of this old bridge.",
    "Past participle of dire.",
    "Passé Composé"
  ],
  [
    "fr-a2-187",
    "Nous avons conduit le long de la côte pendant deux heures.",
    "conduit",
    "We drove along the coast for two hours.",
    "Past participle of conduire.",
    "Passé Composé"
  ],
  [
    "fr-a2-188",
    "Elle a traduit toute la brochure en français.",
    "traduit",
    "She translated the entire brochure into French.",
    "Past participle of traduire.",
    "Passé Composé"
  ],
  [
    "fr-a2-189",
    "J’ai su la bonne nouvelle seulement ce matin.",
    "su",
    "I learned the good news only this morning.",
    "Past participle of savoir.",
    "Passé Composé"
  ],
  [
    "fr-a2-190",
    "Nous n’avons pas pu visiter le château lundi.",
    "pu",
    "We were not able to visit the castle on Monday.",
    "Past participle of pouvoir.",
    "Passé Composé"
  ],
  [
    "fr-a2-191",
    "Ils ont voulu goûter toutes les spécialités locales.",
    "voulu",
    "They wanted to taste all the local specialties.",
    "Past participle of vouloir.",
    "Passé Composé"
  ],
  [
    "fr-a2-192",
    "J’ai dû changer mon billet à la dernière minute.",
    "dû",
    "I had to change my ticket at the last minute.",
    "Past participle of devoir.",
    "Passé Composé"
  ],
  [
    "fr-a2-193",
    "Avez-vous reçu notre colis par la poste ?",
    "reçu",
    "Did you receive our package in the mail?",
    "Past participle of recevoir.",
    "Passé Composé"
  ],
  [
    "fr-a2-194",
    "J’ai connu mes meilleurs amis pendant mes études.",
    "connu",
    "I met my best friends during my studies.",
    "Past participle of connaître.",
    "Passé Composé"
  ],
  [
    "fr-a2-195",
    "Mes parents ont vécu cinq ans à Montréal.",
    "vécu",
    "My parents lived in Montreal for five years.",
    "Past participle of vivre.",
    "Passé Composé"
  ],
  [
    "fr-a2-196",
    "Nous avons couru sous la pluie jusqu’à la station.",
    "couru",
    "We ran in the rain to the station.",
    "Past participle of courir.",
    "Passé Composé"
  ],
  [
    "fr-a2-197",
    "J’ai très bien dormi grâce au calme de la campagne.",
    "dormi",
    "I slept very well thanks to the quiet of the countryside.",
    "Past participle of dormir.",
    "Passé Composé"
  ],
  [
    "fr-a2-198",
    "Elle a suivi un cours intensif de français cet été.",
    "suivi",
    "She took an intensive French course this summer.",
    "Past participle of suivre.",
    "Passé Composé"
  ],
  [
    "fr-a2-199",
    "Nous avons beaucoup ri pendant cette soirée.",
    "ri",
    "We laughed a lot during that evening.",
    "Past participle of rire.",
    "Passé Composé"
  ],
  [
    "fr-a2-200",
    "L’enfant a souri en voyant le grand gâteau.",
    "souri",
    "The child smiled upon seeing the big cake.",
    "Past participle of sourire.",
    "Passé Composé"
  ],
  [
    "fr-a2-201",
    "Il a plu toute la matinée mais le soir était doux.",
    "plu",
    "It rained all morning, but the evening was mild.",
    "Past participle of pleuvoir.",
    "Passé Composé"
  ],
  [
    "fr-a2-202",
    "Il a fallu deux heures pour traverser la montagne.",
    "fallu",
    "It took two hours to cross the mountain.",
    "Past participle of falloir.",
    "Passé Composé"
  ],
  [
    "fr-a2-203",
    "Cette visite guidée valait vraiment la peine.",
    "guidée",
    "This guided tour was truly worth it.",
    "Past participle of valoir.",
    "Passé Composé"
  ],
  [
    "fr-a2-204",
    "Nous avons craint un orage mais le ciel est resté clair.",
    "craint",
    "We feared a storm, yet the sky stayed clear.",
    "Past participle of craindre.",
    "Passé Composé"
  ],
  [
    "fr-a2-205",
    "Un artiste local a peint cette fresque sur le mur.",
    "peint",
    "A local artist painted this mural on the wall.",
    "Past participle of peindre.",
    "Passé Composé"
  ],
  [
    "fr-a2-206",
    "Je me brosse les dents et je me couche vers onze heures.",
    "me couche",
    "I brush my teeth and go to bed around eleven.",
    "Se coucher = to go to bed.",
    "Routine"
  ],
  [
    "fr-a2-207",
    "Nous nous habillons chaudement avant de sortir dans la neige.",
    "nous habillons",
    "We dress warmly before going out in the snow.",
    "S’habiller = to get dressed.",
    "Routine"
  ],
  [
    "fr-a2-208",
    "Il se rase et se prépare un grand bol de café.",
    "se prépare",
    "He shaves and makes himself a big bowl of coffee.",
    "Reflexive routine.",
    "Routine"
  ],
  [
    "fr-a2-209",
    "Tu te souviens du nom de ce petit village ?",
    "te souviens",
    "Do you remember the name of that little village?",
    "Se souvenir de = to remember.",
    "Reflexive"
  ],
  [
    "fr-a2-210",
    "Je m’intéresse beaucoup à l’architecture française.",
    "m’intéresse",
    "I am very interested in French architecture.",
    "S’intéresser à.",
    "Reflexive"
  ],
  [
    "fr-a2-211",
    "Ne t’inquiète pas, nous avons largement le temps.",
    "Ne t’inquiète pas",
    "Don't worry, we have plenty of time.",
    "S’inquiéter = to worry.",
    "Reflexive"
  ],
  [
    "fr-a2-212",
    "Nous nous entendons très bien avec toute l’équipe.",
    "nous entendons",
    "We get along very well with the whole team.",
    "S’entendre bien = to get along.",
    "Reflexive"
  ],
  [
    "fr-a2-213",
    "Elle se repose un moment après le déjeuner.",
    "se repose",
    "She rests for a moment after lunch.",
    "Se reposer = to rest.",
    "Reflexive"
  ],
  [
    "fr-a2-214",
    "Je me suis trompé de quai en arrivant à la gare.",
    "me suis trompé",
    "I got the wrong platform when arriving at the station.",
    "Se tromper de = to mistake.",
    "Reflexive"
  ],
  [
    "fr-a2-215",
    "Ils se sont mariés dans une petite mairie en Provence.",
    "se sont mariés",
    "They got married in a small town hall in Provence.",
    "Se marier = to get married.",
    "Reflexive"
  ],
  [
    "fr-a2-216",
    "Pourrais-tu me passer le sel, s’il te plaît ?",
    "Pourrais-tu",
    "Could you pass me the salt, please?",
    "Polite conditionnel.",
    "Politeness"
  ],
  [
    "fr-a2-217",
    "J’aimerais beaucoup goûter cette tarte aux myrtilles.",
    "J’aimerais",
    "I would really love to taste this blueberry tart.",
    "Conditionnel of aimer.",
    "Politeness"
  ],
  [
    "fr-a2-218",
    "Nous aimerions réserver une table près de la fenêtre.",
    "aimerions",
    "We would like to book a table near the window.",
    "Polite restaurant request.",
    "Politeness"
  ],
  [
    "fr-a2-219",
    "Voudriez-vous un autre café ou un peu d’eau ?",
    "Voudriez-vous",
    "Would you like another coffee or some water?",
    "Polite offer.",
    "Politeness"
  ],
  [
    "fr-a2-220",
    "Tu devrais visiter le marché couvert demain matin.",
    "devrais",
    "You should visit the covered market tomorrow morning.",
    "Devoir conditionnel = should.",
    "Advice"
  ],
  [
    "fr-a2-221",
    "Vous devriez goûter le fromage comté affiné.",
    "devriez",
    "You should taste the aged Comté cheese.",
    "Polite recommendation.",
    "Advice"
  ],
  [
    "fr-a2-222",
    "Il faudrait partir avant huit heures pour éviter le trafic.",
    "Il faudrait",
    "We ought to leave before eight to avoid traffic.",
    "Falloir conditionnel.",
    "Advice"
  ],
  [
    "fr-a2-223",
    "Ce quartier est moins touristique mais beaucoup plus authentique.",
    "moins touristique",
    "This neighborhood is less touristy but much more authentic.",
    "Comparison.",
    "Comparisons"
  ],
  [
    "fr-a2-224",
    "En train, c’est presque aussi rapide qu’en avion.",
    "aussi rapide qu’",
    "By train it is almost as fast as by plane.",
    "Equality comparison.",
    "Comparisons"
  ],
  [
    "fr-a2-225",
    "Ce film est bien meilleur que ce que j’imaginais.",
    "bien meilleur",
    "This movie is much better than what I imagined.",
    "Bien + meilleur = much better.",
    "Comparisons"
  ],
  [
    "fr-a2-226",
    "Le soir, la ville devient encore plus vivante.",
    "encore plus vivante",
    "In the evening the city becomes even livelier.",
    "Encore plus = even more.",
    "Comparisons"
  ],
  [
    "fr-a2-227",
    "Je mange moins de sucre et plus de légumes frais.",
    "moins de",
    "I eat less sugar and more fresh vegetables.",
    "Moins de / plus de + noun.",
    "Comparisons"
  ],
  [
    "fr-a2-228",
    "Nous avons autant de temps libre que l’année dernière.",
    "autant de",
    "We have as much free time as last year.",
    "Autant de + noun = as much/many.",
    "Comparisons"
  ],
  [
    "fr-a2-229",
    "C’est le pire orage de tout l’été.",
    "le pire",
    "It is the worst storm of the entire summer.",
    "Superlative of mauvais = le pire.",
    "Comparisons"
  ],
  [
    "fr-a2-230",
    "J’aime tout particulièrement les marchés en plein air.",
    "en plein air",
    "I especially like open-air markets.",
    "En plein air = outdoors.",
    "City"
  ],
  [
    "fr-a2-231",
    "Le sentier longe la rivière pendant trois kilomètres.",
    "longe",
    "The trail runs along the river for three kilometers.",
    "Longer = to run alongside.",
    "Nature"
  ],
  [
    "fr-a2-232",
    "Nous avons pique-niqué à l’ombre des grands chênes.",
    "à l’ombre",
    "We picnicked in the shade of the tall oaks.",
    "À l’ombre = in the shade.",
    "Nature"
  ],
  [
    "fr-a2-233",
    "Au loin, on aperçoit les Alpes couvertes de neige.",
    "Au loin",
    "In the distance you can see the snow-covered Alps.",
    "Au loin = in the distance.",
    "Nature"
  ],
  [
    "fr-a2-234",
    "La marée monte rapidement sur cette plage normande.",
    "marée",
    "The tide rises quickly on this Normandy beach.",
    "La marée = tide.",
    "Nature"
  ],
  [
    "fr-a2-235",
    "Nous avons observé des étoiles loin des lumières de la ville.",
    "étoiles",
    "We watched the stars far from the city lights.",
    "Une étoile = star.",
    "Nature"
  ],
  [
    "fr-a2-236",
    "Le boulanger pétrit la pâte dès quatre heures du matin.",
    "pâte",
    "The baker kneads the dough starting at four in the morning.",
    "La pâte = dough.",
    "Food"
  ],
  [
    "fr-a2-237",
    "Cette confiture d’abricots a été faite maison.",
    "faite maison",
    "This apricot jam was homemade.",
    "Fait maison = homemade.",
    "Food"
  ],
  [
    "fr-a2-238",
    "J’ajoute quelques feuilles de basilic frais sur les tomates.",
    "basilic",
    "I add a few fresh basil leaves on the tomatoes.",
    "Le basilic = basil.",
    "Food"
  ],
  [
    "fr-a2-239",
    "Le marché bio a lieu chaque mercredi sur la place.",
    "bio",
    "The organic market takes place every Wednesday on the square.",
    "Bio = organic.",
    "Food"
  ],
  [
    "fr-a2-240",
    "Je préfère les produits locaux et de saison.",
    "de saison",
    "I prefer local and seasonal produce.",
    "De saison = in season.",
    "Food"
  ],
  [
    "fr-a2-241",
    "Nous avons partagé une assiette de fromages affinés.",
    "affinés",
    "We shared a plate of aged cheeses.",
    "Affiné = aged (cheese).",
    "Food"
  ],
  [
    "fr-a2-242",
    "Le serveur nous a conseillé un vin rouge léger.",
    "léger",
    "The waiter recommended a light red wine to us.",
    "Conseiller = recommend.",
    "Restaurant"
  ],
  [
    "fr-a2-243",
    "Tout était parfait, du début jusqu’à la fin du repas.",
    "du début jusqu’à la fin",
    "Everything was perfect from the start to the end of the meal.",
    "Complimenting a meal.",
    "Restaurant"
  ],
  [
    "fr-a2-244",
    "J’ai laissé un petit pourboire sur la table.",
    "pourboire",
    "I left a small tip on the table.",
    "Service is included in France.",
    "Restaurant"
  ],
  [
    "fr-a2-245",
    "Au Québec, le pourboire habituel est autour de quinze pour cent.",
    "quinze pour cent",
    "In Quebec, the usual tip is around fifteen percent.",
    "Cultural tip for fr-CA.",
    "Dialect"
  ],
  [
    "fr-a2-246",
    "J’ai hâte de découvrir les couleurs d’automne au Québec.",
    "J’ai hâte de",
    "I cannot wait to discover the autumn colors in Quebec.",
    "Avoir hâte de = look forward to.",
    "Expressions"
  ],
  [
    "fr-a2-247",
    "Prends ton temps, rien ne presse aujourd’hui.",
    "rien ne presse",
    "Take your time, there is no rush today.",
    "Idiomatic A2 expression.",
    "Expressions"
  ],
  [
    "fr-a2-248",
    "Ça vaut vraiment la peine de monter jusqu’en haut.",
    "vaut vraiment la peine",
    "It is really worth climbing all the way to the top.",
    "Valoir la peine = be worth it.",
    "Expressions"
  ],
  [
    "fr-a2-249",
    "Je suis tout à fait d’accord avec ta proposition.",
    "tout à fait",
    "I completely agree with your proposal.",
    "Tout à fait = completely.",
    "Expressions"
  ],
  [
    "fr-a2-250",
    "À vrai dire, je préfère voyager hors saison.",
    "hors saison",
    "To tell the truth, I prefer traveling off-season.",
    "Hors saison = off-season.",
    "Expressions"
  ]
];

export const frDeckA2Extra: DeckCard[] = mapFrDeck('A2', 'top-1500', ROWS);

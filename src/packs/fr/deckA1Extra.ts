import { DeckCard } from '../../types';
import { mapFrDeck, FrDeckTuple } from './deck';

const ROWS: FrDeckTuple[] = [
  [
    "fr-a1-1",
    "Bonsoir madame, comment allez-vous ce soir ?",
    "Bonsoir",
    "Good evening ma'am, how are you this evening?",
    "Evening greeting.",
    "Greetings"
  ],
  [
    "fr-a1-2",
    "Salut Paul, ça va bien aujourd’hui ?",
    "ça va",
    "Hi Paul, are you doing well today?",
    "Everyday informal check-in.",
    "Greetings"
  ],
  [
    "fr-a1-3",
    "Enchanté de faire votre connaissance.",
    "Enchanté",
    "Pleased to meet you.",
    "Polite introduction.",
    "Greetings"
  ],
  [
    "fr-a1-4",
    "À demain matin devant la gare !",
    "À demain",
    "See you tomorrow morning in front of the station!",
    "À + time = see you...",
    "Greetings"
  ],
  [
    "fr-a1-5",
    "Bonne nuit et faites de beaux rêves.",
    "Bonne nuit",
    "Good night and sweet dreams.",
    "Used right before sleep.",
    "Greetings"
  ],
  [
    "fr-a1-6",
    "Excusez-moi, puis-je passer s’il vous plaît ?",
    "Excusez-moi",
    "Excuse me, may I get past please?",
    "Polite formal excuse me.",
    "Politeness"
  ],
  [
    "fr-a1-7",
    "Je suis désolé d’être en retard.",
    "désolé",
    "I am sorry for being late.",
    "Être en retard = to be late.",
    "Politeness"
  ],
  [
    "fr-a1-8",
    "Avec plaisir, je vous aide tout de suite.",
    "Avec plaisir",
    "With pleasure, I will help you right away.",
    "Warm reply to thanks.",
    "Politeness"
  ],
  [
    "fr-a1-9",
    "Quel est votre nom, s’il vous plaît ?",
    "Quel est",
    "What is your name, please?",
    "Nom is masculine → quel.",
    "Identity"
  ],
  [
    "fr-a1-10",
    "Je m’appelle Claire et je viens du Canada.",
    "Je m’appelle",
    "My name is Claire and I come from Canada.",
    "Literally 'I call myself'.",
    "Identity"
  ],
  [
    "fr-a1-11",
    "Vous êtes d’où exactement ?",
    "d’où",
    "Where are you from exactly?",
    "De + où → d’où.",
    "Identity"
  ],
  [
    "fr-a1-12",
    "J’ai trente-cinq ans et deux enfants.",
    "trente-cinq ans",
    "I am thirty-five years old and have two children.",
    "Age uses avoir + ans.",
    "Identity"
  ],
  [
    "fr-a1-13",
    "Il est neuf heures et quart du matin.",
    "et quart",
    "It is a quarter past nine in the morning.",
    "Et quart = :15.",
    "Time"
  ],
  [
    "fr-a1-14",
    "Le rendez-vous commence à midi et demi.",
    "midi et demi",
    "The appointment starts at twelve thirty.",
    "Midi = noon.",
    "Time"
  ],
  [
    "fr-a1-15",
    "Nous avons cours de français le mardi.",
    "le mardi",
    "We have French class on Tuesdays.",
    "le + day = every [day].",
    "Time"
  ],
  [
    "fr-a1-16",
    "Le magasin ferme à dix-neuf heures.",
    "ferme",
    "The store closes at 7 PM.",
    "24-hour clock: 19h = 7 PM.",
    "Time"
  ],
  [
    "fr-a1-17",
    "Combien coûte ce bouquet de fleurs ?",
    "Combien coûte",
    "How much does this bouquet of flowers cost?",
    "Asking singular price.",
    "Shopping"
  ],
  [
    "fr-a1-18",
    "Ça fait vingt-cinq euros en tout.",
    "Ça fait",
    "That comes to twenty-five euros in total.",
    "Standard checkout phrasing.",
    "Shopping"
  ],
  [
    "fr-a1-19",
    "Je cherche une veste chaude pour l’hiver.",
    "Je cherche",
    "I am looking for a warm jacket for winter.",
    "Chercher needs no 'for'.",
    "Shopping"
  ],
  [
    "fr-a1-20",
    "Cette chemise est trop grande pour moi.",
    "trop grande",
    "This shirt is too big for me.",
    "Chemise is feminine → grande.",
    "Shopping"
  ],
  [
    "fr-a1-21",
    "Je voudrais un billet aller-retour pour Lyon.",
    "aller-retour",
    "I would like a round-trip ticket to Lyon.",
    "Aller simple = one-way.",
    "Travel"
  ],
  [
    "fr-a1-22",
    "Où se trouve la sortie du métro ?",
    "se trouve",
    "Where is the subway exit located?",
    "Se trouver = to be located.",
    "Travel"
  ],
  [
    "fr-a1-23",
    "Tournez à droite après la pharmacie.",
    "à droite",
    "Turn right after the pharmacy.",
    "À gauche = left.",
    "Directions"
  ],
  [
    "fr-a1-24",
    "Continuez tout droit jusqu’au pont.",
    "tout droit",
    "Continue straight ahead until the bridge.",
    "Jusqu’au = up to the.",
    "Directions"
  ],
  [
    "fr-a1-25",
    "La banque est juste en face de la poste.",
    "en face de",
    "The bank is right across from the post office.",
    "Preposition of place.",
    "Directions"
  ],
  [
    "fr-a1-26",
    "Je prends du fromage de chèvre et une baguette.",
    "du fromage",
    "I will have goat cheese and a baguette.",
    "Partitive masculine: du.",
    "Food"
  ],
  [
    "fr-a1-27",
    "Elle ne mange pas de viande le vendredi.",
    "de viande",
    "She does not eat meat on Fridays.",
    "Negation reduces partitive to de.",
    "Food"
  ],
  [
    "fr-a1-28",
    "Le serveur apporte une carafe d’eau fraîche.",
    "une carafe d’eau",
    "The waiter brings a carafe of cold water.",
    "Free tap water in French cafés.",
    "Restaurant"
  ],
  [
    "fr-a1-29",
    "Ce plat est délicieux, compliments au chef !",
    "délicieux",
    "This dish is delicious, compliments to the chef!",
    "Adjective ending in -eux.",
    "Restaurant"
  ],
  [
    "fr-a1-30",
    "Avez-vous une table pour quatre personnes ?",
    "une table",
    "Do you have a table for four people?",
    "Polite restaurant arrival.",
    "Restaurant"
  ],
  [
    "fr-a1-31",
    "Il pleut fort aujourd’hui, prends ton parapluie.",
    "Il pleut",
    "It is raining hard today, take your umbrella.",
    "Pleuvoir (impersonal il).",
    "Weather"
  ],
  [
    "fr-a1-32",
    "En juillet, il fait souvent chaud en Provence.",
    "il fait souvent chaud",
    "In July it is often hot in Provence.",
    "Weather uses il fait.",
    "Weather"
  ],
  [
    "fr-a1-33",
    "Il neige sur les montagnes depuis hier soir.",
    "Il neige",
    "It has been snowing on the mountains since last night.",
    "Neiger = to snow.",
    "Weather"
  ],
  [
    "fr-a1-34",
    "Je me lève à six heures et demie en semaine.",
    "me lève",
    "I get up at six thirty on weekdays.",
    "Reflexive verb se lever.",
    "Routine"
  ],
  [
    "fr-a1-35",
    "Nous nous promenons dans le parc chaque soir.",
    "nous promenons",
    "We take a walk in the park every evening.",
    "Se promener = to stroll.",
    "Routine"
  ],
  [
    "fr-a1-36",
    "Les enfants vont à l’école à pied.",
    "à pied",
    "The children go to school on foot.",
    "À pied = on foot.",
    "Routine"
  ],
  [
    "fr-a1-37",
    "Ma mère cuisine très bien la soupe à l’oignon.",
    "cuisine",
    "My mother cooks onion soup very well.",
    "Cuisiner = to cook.",
    "Family"
  ],
  [
    "fr-a1-38",
    "Mon grand-père lit le journal chaque matin.",
    "lit",
    "My grandfather reads the newspaper every morning.",
    "Lire (il) = lit.",
    "Family"
  ],
  [
    "fr-a1-39",
    "J’aime écouter de la musique classique le soir.",
    "écouter",
    "I like listening to classical music in the evening.",
    "Écouter takes no 'to'.",
    "Hobbies"
  ],
  [
    "fr-a1-40",
    "Tu joues souvent au tennis le samedi ?",
    "joues",
    "Do you often play tennis on Saturdays?",
    "Jouer à + sport.",
    "Hobbies"
  ],
  [
    "fr-a1-41",
    "Elle joue du piano depuis son enfance.",
    "joue du piano",
    "She has played the piano since childhood.",
    "Jouer de + instrument.",
    "Hobbies"
  ],
  [
    "fr-a1-42",
    "Nous regardons un film français ce soir.",
    "regardons",
    "We are watching a French movie tonight.",
    "Regarder (nous) = regardons.",
    "Hobbies"
  ],
  [
    "fr-a1-43",
    "J’ai mal à la tête depuis ce matin.",
    "mal à la tête",
    "I have had a headache since this morning.",
    "Avoir mal à + body part.",
    "Health"
  ],
  [
    "fr-a1-44",
    "Où est la pharmacie de garde la plus proche ?",
    "pharmacie",
    "Where is the nearest on-duty pharmacy?",
    "Pharmacie de garde = after-hours.",
    "Health"
  ],
  [
    "fr-a1-45",
    "Il faut boire beaucoup d’eau quand il fait chaud.",
    "Il faut",
    "You need to drink lots of water when it is hot.",
    "Il faut + infinitive = one must.",
    "Health"
  ],
  [
    "fr-a1-46",
    "Je travaille dans un hôpital près du centre.",
    "travaille",
    "I work in a hospital near downtown.",
    "Regular -er verb.",
    "Work"
  ],
  [
    "fr-a1-47",
    "Mon bureau est lumineux et très calme.",
    "lumineux",
    "My office is bright and very quiet.",
    "Lumineux = bright/light-filled.",
    "Work"
  ],
  [
    "fr-a1-48",
    "J’écris un message court à mon collègue.",
    "J’écris",
    "I am writing a short message to my colleague.",
    "Écrire (je) = écris.",
    "Work"
  ],
  [
    "fr-a1-49",
    "Nous attendons le bus numéro douze.",
    "attendons",
    "We are waiting for bus number twelve.",
    "Attendre needs no 'for'.",
    "Transit"
  ],
  [
    "fr-a1-50",
    "Le vol arrive à l’aéroport à vingt heures.",
    "à l’aéroport",
    "The flight arrives at the airport at 8 PM.",
    "Elision before vowel: l’aéroport.",
    "Travel"
  ],
  [
    "fr-a1-51",
    "Je vais acheter le pain frais à la boulangerie.",
    "le pain frais",
    "I am going to buy fresh bread at the bakery.",
    "Aller + acheter + le pain frais.",
    "Food"
  ],
  [
    "fr-a1-52",
    "Je vais acheter un croissant chaud à la boulangerie.",
    "un croissant chaud",
    "I am going to buy a warm croissant at the bakery.",
    "Aller + acheter + un croissant chaud.",
    "Food"
  ],
  [
    "fr-a1-53",
    "Je vais acheter du fromage au marché.",
    "du fromage",
    "I am going to buy some cheese at the market.",
    "Aller + acheter + du fromage.",
    "Food"
  ],
  [
    "fr-a1-54",
    "Je vais acheter des pommes rouges au marché.",
    "des pommes rouges",
    "I am going to buy red apples at the market.",
    "Aller + acheter + des pommes rouges.",
    "Food"
  ],
  [
    "fr-a1-55",
    "Je vais acheter une bouteille d’eau au magasin.",
    "une bouteille d’eau",
    "I am going to buy a bottle of water at the store.",
    "Aller + acheter + une bouteille d’eau.",
    "Food"
  ],
  [
    "fr-a1-56",
    "Je vais acheter un café noir au café.",
    "un café noir",
    "I am going to buy a black coffee at the café.",
    "Aller + acheter + un café noir.",
    "Café"
  ],
  [
    "fr-a1-57",
    "Je vais acheter un thé au citron au café.",
    "un thé au citron",
    "I am going to buy a lemon tea at the café.",
    "Aller + acheter + un thé au citron.",
    "Café"
  ],
  [
    "fr-a1-58",
    "Je vais acheter un jus d’orange au café.",
    "un jus d’orange",
    "I am going to buy an orange juice at the café.",
    "Aller + acheter + un jus d’orange.",
    "Café"
  ],
  [
    "fr-a1-59",
    "Je vais acheter un livre intéressant à la librairie.",
    "un livre intéressant",
    "I am going to buy an interesting book at the bookstore.",
    "Aller + acheter + un livre intéressant.",
    "Hobbies"
  ],
  [
    "fr-a1-60",
    "Je vais acheter un beau cahier à la librairie.",
    "un beau cahier",
    "I am going to buy a nice notebook at the bookstore.",
    "Aller + acheter + un beau cahier.",
    "Everyday"
  ],
  [
    "fr-a1-61",
    "Je vais acheter une carte de la ville à la gare.",
    "une carte de la ville",
    "I am going to buy a city map at the station.",
    "Aller + acheter + une carte de la ville.",
    "Travel"
  ],
  [
    "fr-a1-62",
    "Je vais acheter un billet de train à la gare.",
    "un billet de train",
    "I am going to buy a train ticket at the station.",
    "Aller + acheter + un billet de train.",
    "Travel"
  ],
  [
    "fr-a1-63",
    "Je vais acheter une valise légère au magasin.",
    "une valise légère",
    "I am going to buy a light suitcase at the store.",
    "Aller + acheter + une valise légère.",
    "Travel"
  ],
  [
    "fr-a1-64",
    "Je vais acheter un pull bleu au magasin.",
    "un pull bleu",
    "I am going to buy a blue sweater at the store.",
    "Aller + acheter + un pull bleu.",
    "Shopping"
  ],
  [
    "fr-a1-65",
    "Je vais acheter des chaussures confortables au magasin.",
    "des chaussures confortables",
    "I am going to buy comfortable shoes at the store.",
    "Aller + acheter + des chaussures confortables.",
    "Shopping"
  ],
  [
    "fr-a1-66",
    "Je vais acheter un parapluie solide au magasin.",
    "un parapluie solide",
    "I am going to buy a sturdy umbrella at the store.",
    "Aller + acheter + un parapluie solide.",
    "Weather"
  ],
  [
    "fr-a1-67",
    "Je vais acheter des fleurs blanches au marché.",
    "des fleurs blanches",
    "I am going to buy white flowers at the market.",
    "Aller + acheter + des fleurs blanches.",
    "Everyday"
  ],
  [
    "fr-a1-68",
    "Je vais acheter du miel local au marché.",
    "du miel local",
    "I am going to buy local honey at the market.",
    "Aller + acheter + du miel local.",
    "Food"
  ],
  [
    "fr-a1-69",
    "Je vais acheter une tarte aux fraises à la boulangerie.",
    "une tarte aux fraises",
    "I am going to buy a strawberry tart at the bakery.",
    "Aller + acheter + une tarte aux fraises.",
    "Food"
  ],
  [
    "fr-a1-70",
    "Je vais acheter un journal du matin à la gare.",
    "un journal du matin",
    "I am going to buy a morning newspaper at the station.",
    "Aller + acheter + un journal du matin.",
    "Everyday"
  ],
  [
    "fr-a1-71",
    "Je vais au musée ce matin.",
    "au musée",
    "I am going to the museum this morning.",
    "aller (je); à + le = au.",
    "Travel"
  ],
  [
    "fr-a1-72",
    "Tu vas à la bibliothèque cet après-midi.",
    "à la bibliothèque",
    "You are going to the library this afternoon.",
    "aller (tu); feminine: à la.",
    "Travel"
  ],
  [
    "fr-a1-73",
    "Elle va au cinéma demain.",
    "au cinéma",
    "She is going to the movie theater tomorrow.",
    "aller (elle); à + le = au.",
    "Travel"
  ],
  [
    "fr-a1-74",
    "Nous allons à la plage samedi.",
    "à la plage",
    "We are going to the beach on Saturday.",
    "aller (nous); feminine: à la.",
    "Travel"
  ],
  [
    "fr-a1-75",
    "Vous allez au parc dimanche.",
    "au parc",
    "You are going to the park on Sunday.",
    "aller (vous); à + le = au.",
    "Travel"
  ],
  [
    "fr-a1-76",
    "Ils vont à l’hôtel après le travail.",
    "à l’hôtel",
    "They are going to the hotel after work.",
    "aller (ils); elision: à l’.",
    "Travel"
  ],
  [
    "fr-a1-77",
    "Je vais à la gare ce matin.",
    "à la gare",
    "I am going to the train station this morning.",
    "aller (je); feminine: à la.",
    "Travel"
  ],
  [
    "fr-a1-78",
    "Tu vas au marché cet après-midi.",
    "au marché",
    "You are going to the market this afternoon.",
    "aller (tu); à + le = au.",
    "Travel"
  ],
  [
    "fr-a1-79",
    "Elle va à la piscine demain.",
    "à la piscine",
    "She is going to the swimming pool tomorrow.",
    "aller (elle); feminine: à la.",
    "Travel"
  ],
  [
    "fr-a1-80",
    "Nous allons au restaurant samedi.",
    "au restaurant",
    "We are going to the restaurant on Saturday.",
    "aller (nous); à + le = au.",
    "Travel"
  ],
  [
    "fr-a1-81",
    "Vous allez à la pharmacie dimanche.",
    "à la pharmacie",
    "You are going to the pharmacy on Sunday.",
    "aller (vous); feminine: à la.",
    "Travel"
  ],
  [
    "fr-a1-82",
    "Ils vont au bureau après le travail.",
    "au bureau",
    "They are going to the office after work.",
    "aller (ils); à + le = au.",
    "Travel"
  ],
  [
    "fr-a1-83",
    "Je vais à l’université ce matin.",
    "à l’université",
    "I am going to the university this morning.",
    "aller (je); elision: à l’.",
    "Travel"
  ],
  [
    "fr-a1-84",
    "Tu vas au théâtre cet après-midi.",
    "au théâtre",
    "You are going to the theater this afternoon.",
    "aller (tu); à + le = au.",
    "Travel"
  ],
  [
    "fr-a1-85",
    "Elle va à la montagne demain.",
    "à la montagne",
    "She is going to the mountains tomorrow.",
    "aller (elle); feminine: à la.",
    "Travel"
  ],
  [
    "fr-a1-86",
    "Je parle un peu français avec mes voisins.",
    "parle",
    "I speak a little French with my neighbors.",
    "Present tense of parler.",
    "Present Tense"
  ],
  [
    "fr-a1-87",
    "On mange toujours bien dans ce petit bistrot.",
    "mange",
    "One always eats well in this little bistro.",
    "Present tense of manger.",
    "Present Tense"
  ],
  [
    "fr-a1-88",
    "Mon ami boit un expresso après le déjeuner.",
    "boit",
    "My friend drinks an espresso after lunch.",
    "Present tense of boire.",
    "Present Tense"
  ],
  [
    "fr-a1-89",
    "Elle achète des légumes frais au marché central.",
    "achète",
    "She buys fresh vegetables at the central market.",
    "Present tense of acheter.",
    "Present Tense"
  ],
  [
    "fr-a1-90",
    "Il finit son travail à dix-sept heures précises.",
    "finit",
    "He finishes his work at five o'clock sharp.",
    "Present tense of finir.",
    "Present Tense"
  ],
  [
    "fr-a1-91",
    "Nous choisissons une table près de la fenêtre.",
    "choisissons",
    "We choose a table near the window.",
    "Present tense of choisir.",
    "Present Tense"
  ],
  [
    "fr-a1-92",
    "Cette boutique vend de très bons chocolats artisanaux.",
    "vend",
    "This shop sells very good artisan chocolates.",
    "Present tense of vendre.",
    "Present Tense"
  ],
  [
    "fr-a1-93",
    "Elle attend son train sur le quai numéro trois.",
    "attend",
    "She is waiting for her train on platform three.",
    "Present tense of attendre.",
    "Present Tense"
  ],
  [
    "fr-a1-94",
    "Il prend le tramway pour traverser la ville.",
    "prend",
    "He takes the tram to cross the city.",
    "Present tense of prendre.",
    "Present Tense"
  ],
  [
    "fr-a1-95",
    "Notre cousin vient de Québec pour les vacances.",
    "vient",
    "Our cousin is coming from Quebec City for the holidays.",
    "Present tense of venir.",
    "Present Tense"
  ],
  [
    "fr-a1-96",
    "Elle veut apprendre à cuisiner des crêpes bretonnes.",
    "veut",
    "She wants to learn to cook Breton crêpes.",
    "Present tense of vouloir.",
    "Present Tense"
  ],
  [
    "fr-a1-97",
    "On peut visiter le château tous les jours sauf lundi.",
    "peut",
    "One can visit the castle every day except Monday.",
    "Present tense of pouvoir.",
    "Present Tense"
  ],
  [
    "fr-a1-98",
    "Je dois envoyer cette lettre avant midi.",
    "dois",
    "I must send this letter before noon.",
    "Present tense of devoir.",
    "Present Tense"
  ],
  [
    "fr-a1-99",
    "Tu sais où se trouve la rue Victor-Hugo ?",
    "sais",
    "Do you know where Victor-Hugo Street is?",
    "Present tense of savoir.",
    "Present Tense"
  ],
  [
    "fr-a1-100",
    "Je connais un très joli café près du port.",
    "connais",
    "I know a very pretty café near the harbor.",
    "Present tense of connaître.",
    "Present Tense"
  ],
  [
    "fr-a1-101",
    "Depuis le balcon, on voit les toits de Paris.",
    "voit",
    "From the balcony, you can see the rooftops of Paris.",
    "Present tense of voir.",
    "Present Tense"
  ],
  [
    "fr-a1-102",
    "Le chat dort tranquillement sur le canapé bleu.",
    "dort",
    "The cat is sleeping peacefully on the blue sofa.",
    "Present tense of dormir.",
    "Present Tense"
  ],
  [
    "fr-a1-103",
    "Le bus pour Annecy part dans dix minutes.",
    "part",
    "The bus for Annecy leaves in ten minutes.",
    "Present tense of partir.",
    "Present Tense"
  ],
  [
    "fr-a1-104",
    "Nous sortons dîner avec des amis vendredi soir.",
    "sort",
    "We are going out for dinner with friends Friday night.",
    "Present tense of sortir.",
    "Present Tense"
  ],
  [
    "fr-a1-105",
    "La boulangerie ouvre ses portes à six heures.",
    "ouvre",
    "The bakery opens its doors at six o'clock.",
    "Present tense of ouvrir.",
    "Present Tense"
  ],
  [
    "fr-a1-106",
    "Mon appartement a deux chambres et un petit balcon.",
    "balcon",
    "My apartment has two bedrooms and a small balcony.",
    "Un balcon = balcony.",
    "Home"
  ],
  [
    "fr-a1-107",
    "La cuisine est propre et bien équipée.",
    "cuisine",
    "The kitchen is clean and well equipped.",
    "La cuisine = kitchen / cooking.",
    "Home"
  ],
  [
    "fr-a1-108",
    "Il y a une grande fenêtre dans le salon.",
    "salon",
    "There is a big window in the living room.",
    "Le salon = living room.",
    "Home"
  ],
  [
    "fr-a1-109",
    "J’allume la lampe parce qu’il fait sombre.",
    "lampe",
    "I turn on the lamp because it is dark.",
    "Allumer = to turn on.",
    "Home"
  ],
  [
    "fr-a1-110",
    "Peux-tu fermer la porte, s’il te plaît ?",
    "fermer",
    "Can you close the door, please?",
    "Fermer = to close.",
    "Home"
  ],
  [
    "fr-a1-111",
    "Les clés sont sur la petite table de l’entrée.",
    "clés",
    "The keys are on the small entryway table.",
    "Une clé = key.",
    "Home"
  ],
  [
    "fr-a1-112",
    "Mon père prépare le petit-déjeuner à sept heures.",
    "petit-déjeuner",
    "My father makes breakfast at seven o'clock.",
    "France: petit-déjeuner.",
    "Daily Life"
  ],
  [
    "fr-a1-113",
    "Ma sœur étudie la biologie à l’université.",
    "étudie",
    "My sister studies biology at university.",
    "Étudier = to study.",
    "Family"
  ],
  [
    "fr-a1-114",
    "Mon oncle habite dans un village près de Dijon.",
    "village",
    "My uncle lives in a village near Dijon.",
    "Un village = village.",
    "Family"
  ],
  [
    "fr-a1-115",
    "Nos voisins sont toujours très accueillants.",
    "accueillants",
    "Our neighbors are always very welcoming.",
    "Accueillant = welcoming.",
    "People"
  ],
  [
    "fr-a1-116",
    "C’est un enfant curieux et très souriant.",
    "souriant",
    "He is a curious and very smiling child.",
    "Souriant = smiling.",
    "People"
  ],
  [
    "fr-a1-117",
    "Le ciel est complètement bleu ce matin.",
    "ciel",
    "The sky is completely blue this morning.",
    "Le ciel = sky.",
    "Nature"
  ],
  [
    "fr-a1-118",
    "Les arbres du jardin sont déjà verts au printemps.",
    "printemps",
    "The trees in the garden are already green in spring.",
    "Au printemps = in spring.",
    "Nature"
  ],
  [
    "fr-a1-119",
    "En automne, les feuilles deviennent rouges et dorées.",
    "automne",
    "In autumn, the leaves turn red and golden.",
    "En automne = in autumn.",
    "Nature"
  ],
  [
    "fr-a1-120",
    "La mer est très calme tôt le matin.",
    "mer",
    "The sea is very calm early in the morning.",
    "La mer = sea.",
    "Nature"
  ],
  [
    "fr-a1-121",
    "Nous marchons sur un sentier dans la forêt.",
    "forêt",
    "We walk along a trail in the forest.",
    "La forêt = forest.",
    "Nature"
  ],
  [
    "fr-a1-122",
    "Le chien court joyeusement sur l’herbe.",
    "chien",
    "The dog runs happily on the grass.",
    "Courir (il) = court.",
    "Animals"
  ],
  [
    "fr-a1-123",
    "J’ai besoin d’un stylo noir pour signer.",
    "stylo",
    "I need a black pen to sign.",
    "Avoir besoin de = to need.",
    "Everyday"
  ],
  [
    "fr-a1-124",
    "Peux-tu répéter la dernière phrase, s’il te plaît ?",
    "répéter",
    "Can you repeat the last sentence, please?",
    "Répéter = to repeat.",
    "Everyday"
  ],
  [
    "fr-a1-125",
    "Comment dit-on ce mot en français ?",
    "Comment dit-on",
    "How do you say this word in French?",
    "Essential classroom phrase.",
    "Everyday"
  ],
  [
    "fr-a1-126",
    "Que veut dire cette expression exactement ?",
    "veut dire",
    "What does this expression mean exactly?",
    "Vouloir dire = to mean.",
    "Everyday"
  ],
  [
    "fr-a1-127",
    "C’est très facile quand on pratique chaque jour.",
    "facile",
    "It is very easy when you practice every day.",
    "Facile ≠ difficile.",
    "Everyday"
  ],
  [
    "fr-a1-128",
    "Ce problème n’est pas difficile à résoudre.",
    "difficile",
    "This problem is not difficult to solve.",
    "Difficile à + infinitive.",
    "Everyday"
  ],
  [
    "fr-a1-129",
    "Le café est encore trop chaud pour boire.",
    "trop chaud",
    "The coffee is still too hot to drink.",
    "Trop = too much.",
    "Food"
  ],
  [
    "fr-a1-130",
    "Cette soupe aux légumes sent vraiment bon.",
    "sent vraiment bon",
    "This vegetable soup smells really good.",
    "Sentir bon = to smell good.",
    "Food"
  ],
  [
    "fr-a1-131",
    "Je mets un peu de sucre dans mon yaourt.",
    "sucre",
    "I put a little sugar in my yogurt.",
    "Un peu de = a little.",
    "Food"
  ],
  [
    "fr-a1-132",
    "Le citron donne un goût frais au poisson.",
    "citron",
    "Lemon gives a fresh taste to the fish.",
    "Le citron = lemon.",
    "Food"
  ],
  [
    "fr-a1-133",
    "Nous partageons une grande pizza entre amis.",
    "partageons",
    "We share a large pizza among friends.",
    "-ger verb keeps e before -ons.",
    "Food"
  ],
  [
    "fr-a1-134",
    "Il manque un peu de sel dans la salade.",
    "sel",
    "There is a little salt missing in the salad.",
    "Il manque = is missing.",
    "Food"
  ],
  [
    "fr-a1-135",
    "J’adore les fraises et les cerises en juin.",
    "cerises",
    "I love strawberries and cherries in June.",
    "Les cerises = cherries.",
    "Food"
  ],
  [
    "fr-a1-136",
    "Le train arrive avec cinq minutes d’avance.",
    "d’avance",
    "The train arrives five minutes early.",
    "En avance / d’avance = early.",
    "Travel"
  ],
  [
    "fr-a1-137",
    "Où puis-je acheter un ticket de tramway ?",
    "ticket",
    "Where can I buy a tram ticket?",
    "Un ticket = transit ticket.",
    "Travel"
  ],
  [
    "fr-a1-138",
    "Mon passeport est dans la poche avant du sac.",
    "passeport",
    "My passport is in the front pocket of the bag.",
    "Le passeport = passport.",
    "Travel"
  ],
  [
    "fr-a1-139",
    "L’hôtel propose un petit-déjeuner compris dans le prix.",
    "compris",
    "The hotel offers breakfast included in the price.",
    "Compris = included.",
    "Travel"
  ],
  [
    "fr-a1-140",
    "La chambre donne sur une cour très tranquille.",
    "tranquille",
    "The room overlooks a very quiet courtyard.",
    "Donner sur = to overlook.",
    "Travel"
  ],
  [
    "fr-a1-141",
    "Nous réservons deux places près de la fenêtre.",
    "réservons",
    "We book two seats near the window.",
    "Réserver = to book.",
    "Travel"
  ],
  [
    "fr-a1-142",
    "Le guide explique l’histoire de la cathédrale.",
    "cathédrale",
    "The guide explains the history of the cathedral.",
    "La cathédrale = cathedral.",
    "Culture"
  ],
  [
    "fr-a1-143",
    "L’entrée du musée est gratuite le premier dimanche.",
    "gratuite",
    "Museum admission is free on the first Sunday.",
    "Gratuit(e) = free of charge.",
    "Culture"
  ],
  [
    "fr-a1-144",
    "Il y a une exposition de peinture au centre culturel.",
    "exposition",
    "There is a painting exhibition at the cultural center.",
    "Une exposition = exhibition.",
    "Culture"
  ],
  [
    "fr-a1-145",
    "Ce concert de violon commence à vingt heures.",
    "concert",
    "This violin concert starts at 8 PM.",
    "Un concert = concert.",
    "Culture"
  ],
  [
    "fr-a1-146",
    "Ce train régional est rapide et ponctuel.",
    "rapide",
    "This regional train is fast and punctual.",
    "rapide = fast.",
    "Adjectives"
  ],
  [
    "fr-a1-147",
    "Le trafic est assez lent le vendredi soir.",
    "lent",
    "Traffic is fairly slow on Friday evening.",
    "lent = slow.",
    "Adjectives"
  ],
  [
    "fr-a1-148",
    "Cette petite rue piétonne est toujours très propre.",
    "propre",
    "This little pedestrian street is always very clean.",
    "propre = clean.",
    "Adjectives"
  ],
  [
    "fr-a1-149",
    "Nous préférons un quartier calme pour dormir.",
    "calme",
    "We prefer a quiet neighborhood for sleeping.",
    "calme = quiet.",
    "Adjectives"
  ],
  [
    "fr-a1-150",
    "Le boulevard devient bruyant à l’heure de pointe.",
    "bruyant",
    "The boulevard gets noisy at rush hour.",
    "bruyant = noisy.",
    "Adjectives"
  ],
  [
    "fr-a1-151",
    "Le jardin public reste ouvert jusqu’au coucher du soleil.",
    "ouvert",
    "The public garden stays open until sunset.",
    "ouvert = open.",
    "Adjectives"
  ],
  [
    "fr-a1-152",
    "Le musée est fermé tous les mardis.",
    "fermé",
    "The museum is closed every Tuesday.",
    "fermé = closed.",
    "Adjectives"
  ],
  [
    "fr-a1-153",
    "Le café du coin est plein dès huit heures.",
    "plein",
    "The corner café is full starting at eight.",
    "plein = full.",
    "Adjectives"
  ],
  [
    "fr-a1-154",
    "La salle d’attente est presque vide ce matin.",
    "vide",
    "The waiting room is almost empty this morning.",
    "vide = empty.",
    "Adjectives"
  ],
  [
    "fr-a1-155",
    "Je prends un repas léger avant de marcher.",
    "léger",
    "I am having a light meal before walking.",
    "léger = light.",
    "Adjectives"
  ],
  [
    "fr-a1-156",
    "Ce sac de livres est un peu trop lourd.",
    "lourd",
    "This bag of books is a bit too heavy.",
    "lourd = heavy.",
    "Adjectives"
  ],
  [
    "fr-a1-157",
    "Il porte un manteau neuf pour l’hiver.",
    "neuf",
    "He is wearing a brand-new coat for winter.",
    "neuf = brand new.",
    "Adjectives"
  ],
  [
    "fr-a1-158",
    "Nous visitons un vieux pont de pierre en Provence.",
    "vieux",
    "We are visiting an old stone bridge in Provence.",
    "vieux = old.",
    "Adjectives"
  ],
  [
    "fr-a1-159",
    "Une jeune musicienne joue de l’accordéon sur la place.",
    "jeune",
    "A young musician plays the accordion on the square.",
    "jeune = young.",
    "Adjectives"
  ],
  [
    "fr-a1-160",
    "Je suis très content de vous revoir aujourd’hui.",
    "content",
    "I am very happy to see you again today.",
    "content = happy.",
    "Adjectives"
  ],
  [
    "fr-a1-161",
    "Après cette longue journée, je suis un peu fatigué.",
    "fatigué",
    "After this long day, I am a little tired.",
    "fatigué = tired.",
    "Adjectives"
  ],
  [
    "fr-a1-162",
    "Tout est prêt pour le dîner de ce soir.",
    "prêt",
    "Everything is ready for tonight's dinner.",
    "prêt = ready.",
    "Adjectives"
  ],
  [
    "fr-a1-163",
    "Est-ce que cette chaise est libre, s’il vous plaît ?",
    "libre",
    "Is this chair free, please?",
    "libre = free.",
    "Adjectives"
  ],
  [
    "fr-a1-164",
    "Désolé, je suis occupé jusqu’à quinze heures.",
    "occupé",
    "Sorry, I am busy until 3 PM.",
    "occupé = busy.",
    "Adjectives"
  ],
  [
    "fr-a1-165",
    "Notre hôte est vraiment gentil et serviable.",
    "gentil",
    "Our host is truly kind and helpful.",
    "gentil = kind.",
    "Adjectives"
  ],
  [
    "fr-a1-166",
    "Les commerçants de ce marché sont très sympathiques.",
    "sympathique",
    "The vendors at this market are very friendly.",
    "sympathique = friendly.",
    "Adjectives"
  ],
  [
    "fr-a1-167",
    "C’est un détail très important pour le voyage.",
    "important",
    "That is a very important detail for the trip.",
    "important = important.",
    "Adjectives"
  ],
  [
    "fr-a1-168",
    "Ce petit dictionnaire est très utile en déplacement.",
    "utile",
    "This small dictionary is very useful while traveling.",
    "utile = useful.",
    "Adjectives"
  ],
  [
    "fr-a1-169",
    "Est-ce possible de changer de date ?",
    "possible",
    "Is it possible to change the date?",
    "possible = possible.",
    "Adjectives"
  ],
  [
    "fr-a1-170",
    "Une réservation est nécessaire pour samedi soir.",
    "nécessaire",
    "A reservation is necessary for Saturday night.",
    "nécessaire = necessary.",
    "Adjectives"
  ],
  [
    "fr-a1-171",
    "Le Wi-Fi est gratuit dans toute la gare.",
    "gratuit",
    "Wi-Fi is free throughout the station.",
    "gratuit = free.",
    "Adjectives"
  ],
  [
    "fr-a1-172",
    "Ce restaurant près du monument est un peu cher.",
    "cher",
    "This restaurant near the monument is a bit expensive.",
    "cher = expensive.",
    "Adjectives"
  ],
  [
    "fr-a1-173",
    "On trouve des fruits frais et bon marché ici.",
    "bon marché",
    "You can find fresh, inexpensive fruit here.",
    "bon marché = inexpensive.",
    "Adjectives"
  ],
  [
    "fr-a1-174",
    "J’aime un dessert légèrement sucré après le repas.",
    "sucré",
    "I like a lightly sweet dessert after the meal.",
    "sucré = sweet.",
    "Adjectives"
  ],
  [
    "fr-a1-175",
    "En Bretagne, on mange souvent une galette salée.",
    "salé",
    "In Brittany, people often eat a savory galette.",
    "salé = savory / salty.",
    "Adjectives"
  ],
  [
    "fr-a1-176",
    "L’air du matin est très frais dans les montagnes.",
    "frais",
    "The morning air is very cool in the mountains.",
    "frais = fresh / cool.",
    "Adjectives"
  ],
  [
    "fr-a1-177",
    "Le climat est très doux en octobre dans le Sud.",
    "doux",
    "The climate is very mild in October in the South.",
    "doux = mild / soft.",
    "Adjectives"
  ],
  [
    "fr-a1-178",
    "Vos explications sont très claires, merci !",
    "clair",
    "Your explanations are very clear, thank you!",
    "clair = clear / bright.",
    "Adjectives"
  ],
  [
    "fr-a1-179",
    "En décembre, il fait sombre dès dix-sept heures.",
    "sombre",
    "In December it gets dark by 5 PM.",
    "sombre = dark.",
    "Adjectives"
  ],
  [
    "fr-a1-180",
    "Le trajet en train n’est pas très long.",
    "long",
    "The train ride is not very long.",
    "long = long.",
    "Adjectives"
  ],
  [
    "fr-a1-181",
    "Nous faisons une courte pause pour boire un thé.",
    "court",
    "We take a short break to drink tea.",
    "court = short.",
    "Adjectives"
  ],
  [
    "fr-a1-182",
    "La tour offre une vue magnifique depuis le haut.",
    "haut",
    "The tower offers a magnificent view from the top.",
    "haut = high.",
    "Adjectives"
  ],
  [
    "fr-a1-183",
    "Le plafond de cette vieille maison est assez bas.",
    "bas",
    "The ceiling of this old house is fairly low.",
    "bas = low.",
    "Adjectives"
  ],
  [
    "fr-a1-184",
    "Cette avenue large est bordée de grands arbres.",
    "large",
    "This wide avenue is lined with tall trees.",
    "large = wide.",
    "Adjectives"
  ],
  [
    "fr-a1-185",
    "Les ruelles du vieux quartier sont très étroites.",
    "étroit",
    "The lanes of the old quarter are very narrow.",
    "étroit = narrow.",
    "Adjectives"
  ],
  [
    "fr-a1-186",
    "La boulangerie la plus proche est au coin de la rue.",
    "proche",
    "The nearest bakery is on the corner.",
    "proche = near.",
    "Adjectives"
  ],
  [
    "fr-a1-187",
    "On aperçoit les sommets lointains sous le soleil.",
    "lointain",
    "You can make out the distant peaks in the sun.",
    "lointain = distant.",
    "Adjectives"
  ],
  [
    "fr-a1-188",
    "C’est un ancien moulin transformé en maison d’hôtes.",
    "ancien",
    "It is a former mill turned into a guesthouse.",
    "ancien = old / former.",
    "Adjectives"
  ],
  [
    "fr-a1-189",
    "La nouvelle bibliothèque a une architecture très moderne.",
    "moderne",
    "The new library has very modern architecture.",
    "moderne = modern.",
    "Adjectives"
  ],
  [
    "fr-a1-190",
    "Cette place célèbre attire des visiteurs toute l’année.",
    "célèbre",
    "This famous square attracts visitors all year.",
    "célèbre = famous.",
    "Adjectives"
  ],
  [
    "fr-a1-191",
    "Ce petit bistrot est très populaire auprès des locaux.",
    "populaire",
    "This little bistro is very popular with locals.",
    "populaire = popular.",
    "Adjectives"
  ],
  [
    "fr-a1-192",
    "La recette est simple et demande peu d’ingrédients.",
    "simple",
    "The recipe is simple and requires few ingredients.",
    "simple = simple.",
    "Adjectives"
  ],
  [
    "fr-a1-193",
    "Le plan du métro n’est pas compliqué à lire.",
    "compliqué",
    "The metro map is not complicated to read.",
    "compliqué = complicated.",
    "Adjectives"
  ],
  [
    "fr-a1-194",
    "Je suis sûr que le train part à l’heure.",
    "sûr",
    "I am sure the train leaves on time.",
    "sûr = sure / safe.",
    "Adjectives"
  ],
  [
    "fr-a1-195",
    "C’est une histoire vraie qui s’est passée ici.",
    "vrai",
    "It is a true story that happened here.",
    "vrai = true.",
    "Adjectives"
  ],
  [
    "fr-a1-196",
    "Lundi matin, je commence le travail à huit heures.",
    "Lundi",
    "Monday morning I start work at eight o'clock.",
    "Days are lowercase in French.",
    "Days"
  ],
  [
    "fr-a1-197",
    "Mercredi après-midi, les enfants font du sport.",
    "Mercredi",
    "Wednesday afternoon the children play sports.",
    "Faire du sport = play sports.",
    "Days"
  ],
  [
    "fr-a1-198",
    "Jeudi soir, nous dînons chez des amis à Lyon.",
    "Jeudi",
    "Thursday evening we have dinner at friends' in Lyon.",
    "Chez = at someone's place.",
    "Days"
  ],
  [
    "fr-a1-199",
    "Vendredi, toute l’équipe déjeune ensemble.",
    "Vendredi",
    "On Friday the whole team has lunch together.",
    "Déjeuner = to have lunch (FR).",
    "Days"
  ],
  [
    "fr-a1-200",
    "En janvier, il fait souvent très froid au Québec.",
    "janvier",
    "In January it is often very cold in Quebec.",
    "Months are lowercase.",
    "Months"
  ],
  [
    "fr-a1-201",
    "En avril, les parcs de Paris sont pleins de fleurs.",
    "avril",
    "In April the parks of Paris are full of flowers.",
    "En + month.",
    "Months"
  ],
  [
    "fr-a1-202",
    "En août, beaucoup de boutiques ferment deux semaines.",
    "août",
    "In August many shops close for two weeks.",
    "August holiday tradition.",
    "Months"
  ],
  [
    "fr-a1-203",
    "En octobre, nous cueillons des pommes en Normandie.",
    "octobre",
    "In October we pick apples in Normandy.",
    "Cueillir = to pick.",
    "Months"
  ],
  [
    "fr-a1-204",
    "En décembre, les rues brillent de mille lumières.",
    "décembre",
    "In December the streets shine with a thousand lights.",
    "Briller = to shine.",
    "Months"
  ],
  [
    "fr-a1-205",
    "Il y a douze mois dans une année.",
    "douze",
    "There are twelve months in a year.",
    "Douze = 12.",
    "Numbers"
  ],
  [
    "fr-a1-206",
    "J’ai acheté quinze cartes postales au musée.",
    "quinze",
    "I bought fifteen postcards at the museum.",
    "Quinze = 15.",
    "Numbers"
  ],
  [
    "fr-a1-207",
    "Ce livre compte soixante-dix pages faciles à lire.",
    "soixante-dix",
    "This book has seventy easy-to-read pages.",
    "70 = 60 + 10.",
    "Numbers"
  ],
  [
    "fr-a1-208",
    "Le billet coûte quatre-vingts euros en seconde classe.",
    "quatre-vingts",
    "The ticket costs eighty euros in second class.",
    "80 = 4 × 20.",
    "Numbers"
  ],
  [
    "fr-a1-209",
    "Ma grand-mère fête ses quatre-vingt-dix ans dimanche.",
    "quatre-vingt-dix",
    "My grandmother celebrates her ninetieth birthday Sunday.",
    "90 = 4 × 20 + 10.",
    "Numbers"
  ],
  [
    "fr-a1-210",
    "Cent personnes assistent au concert ce soir.",
    "Cent",
    "One hundred people are attending the concert tonight.",
    "Cent = 100.",
    "Numbers"
  ],
  [
    "fr-a1-211",
    "Je porte un pantalon gris et une chemise blanche.",
    "blanche",
    "I am wearing gray pants and a white shirt.",
    "Blanc → blanche (fem.).",
    "Clothing"
  ],
  [
    "fr-a1-212",
    "N’oublie pas ton écharpe et tes gants dehors.",
    "écharpe",
    "Do not forget your scarf and gloves outside.",
    "Une écharpe = scarf.",
    "Clothing"
  ],
  [
    "fr-a1-213",
    "Elle met ses lunettes de soleil sur la terrasse.",
    "lunettes de soleil",
    "She puts on her sunglasses on the terrace.",
    "Always plural: les lunettes.",
    "Clothing"
  ],
  [
    "fr-a1-214",
    "Ce chapeau vert te va vraiment très bien.",
    "te va",
    "This green hat really suits you well.",
    "Aller bien à qqn = to suit.",
    "Clothing"
  ],
  [
    "fr-a1-215",
    "Le ciel rose au coucher du soleil est magnifique.",
    "rose",
    "The pink sky at sunset is magnificent.",
    "Rose = pink.",
    "Colors"
  ],
  [
    "fr-a1-216",
    "La porte jaune de cette maison se voit de loin.",
    "jaune",
    "The yellow door of this house can be seen from afar.",
    "Jaune = yellow.",
    "Colors"
  ],
  [
    "fr-a1-217",
    "J’aime la couleur orange des feuilles d’automne.",
    "orange",
    "I love the orange color of autumn leaves.",
    "Orange is invariable as a color.",
    "Colors"
  ],
  [
    "fr-a1-218",
    "Elle écrit avec un crayon gris dans son carnet.",
    "crayon",
    "She writes with a pencil in her notebook.",
    "Un crayon = pencil.",
    "Everyday"
  ],
  [
    "fr-a1-219",
    "Peux-tu me passer le verre d’eau, s’il te plaît ?",
    "verre",
    "Can you pass me the glass of water, please?",
    "Un verre = glass.",
    "Table"
  ],
  [
    "fr-a1-220",
    "Il y a une fourchette et un couteau à côté de l’assiette.",
    "assiette",
    "There is a fork and a knife next to the plate.",
    "Une assiette = plate.",
    "Table"
  ],
  [
    "fr-a1-221",
    "Je prends une petite cuillère pour mon dessert.",
    "cuillère",
    "I take a small spoon for my dessert.",
    "Une cuillère = spoon.",
    "Table"
  ],
  [
    "fr-a1-222",
    "Le pain est encore tiède quand il sort du four.",
    "tiède",
    "The bread is still warm when it comes out of the oven.",
    "Tiède = lukewarm/warm.",
    "Food"
  ],
  [
    "fr-a1-223",
    "Nous buvons un chocolat chaud après la promenade.",
    "chocolat chaud",
    "We drink hot chocolate after the walk.",
    "Boire (nous) = buvons.",
    "Café"
  ],
  [
    "fr-a1-224",
    "Tu préfères le thé noir ou la tisane le soir ?",
    "tisane",
    "Do you prefer black tea or herbal tea in the evening?",
    "La tisane = herbal tea.",
    "Café"
  ],
  [
    "fr-a1-225",
    "Je lave mes mains avant de passer à table.",
    "mains",
    "I wash my hands before sitting down to eat.",
    "La main = hand.",
    "Body"
  ],
  [
    "fr-a1-226",
    "Elle ferme les yeux pour écouter la musique.",
    "yeux",
    "She closes her eyes to listen to the music.",
    "Un œil → des yeux.",
    "Body"
  ],
  [
    "fr-a1-227",
    "J’ai un peu mal au dos après le long vol.",
    "mal au dos",
    "My back hurts a bit after the long flight.",
    "Le dos = back.",
    "Health"
  ],
  [
    "fr-a1-228",
    "Il faut dormir huit heures pour bien récupérer.",
    "dormir",
    "You need to sleep eight hours to recover well.",
    "Dormir = to sleep.",
    "Health"
  ],
  [
    "fr-a1-229",
    "Le médecin est très attentif et rassurant.",
    "médecin",
    "The doctor is very attentive and reassuring.",
    "Le médecin = doctor.",
    "Health"
  ],
  [
    "fr-a1-230",
    "Mon téléphone n’a presque plus de batterie.",
    "batterie",
    "My phone has almost no battery left.",
    "Ne ... presque plus = almost no longer.",
    "Tech"
  ],
  [
    "fr-a1-231",
    "Quel est le mot de passe du Wi-Fi ici ?",
    "mot de passe",
    "What is the Wi-Fi password here?",
    "Le mot de passe = password.",
    "Tech"
  ],
  [
    "fr-a1-232",
    "J’envoie une photo de la mer à ma famille.",
    "J’envoie",
    "I am sending a photo of the sea to my family.",
    "Envoyer (je) = envoie.",
    "Tech"
  ],
  [
    "fr-a1-233",
    "Nous écoutons les nouvelles à la radio le matin.",
    "nouvelles",
    "We listen to the news on the radio in the morning.",
    "Les nouvelles = the news.",
    "Media"
  ],
  [
    "fr-a1-234",
    "Il lit un article court sur l’histoire de Lyon.",
    "article",
    "He is reading a short article on the history of Lyon.",
    "Un article = article.",
    "Media"
  ],
  [
    "fr-a1-235",
    "J’apprends dix nouveaux mots chaque jour.",
    "nouveaux",
    "I learn ten new words every day.",
    "Nouveau → nouveaux (m. pl.).",
    "Learning"
  ],
  [
    "fr-a1-236",
    "La prononciation devient plus naturelle chaque semaine.",
    "prononciation",
    "Pronunciation becomes more natural every week.",
    "Devenir (elle) = devient.",
    "Learning"
  ],
  [
    "fr-a1-237",
    "Pouvez-vous écrire l’adresse sur ce papier ?",
    "adresse",
    "Can you write the address on this paper?",
    "Une adresse = address.",
    "Travel"
  ],
  [
    "fr-a1-238",
    "Le taxi nous dépose juste devant l’entrée.",
    "devant",
    "The taxi drops us off right in front of the entrance.",
    "Devant = in front of.",
    "Travel"
  ],
  [
    "fr-a1-239",
    "Le jardin est derrière la maison en pierre.",
    "derrière",
    "The garden is behind the stone house.",
    "Derrière = behind.",
    "Directions"
  ],
  [
    "fr-a1-240",
    "La boulangerie se trouve entre la banque et le café.",
    "entre",
    "The bakery is between the bank and the café.",
    "Entre = between.",
    "Directions"
  ],
  [
    "fr-a1-241",
    "Les enfants jouent ensemble sous le grand arbre.",
    "sous",
    "The children are playing together under the big tree.",
    "Sous = under.",
    "Directions"
  ],
  [
    "fr-a1-242",
    "Mon chat aime sauter sur la table de la cuisine.",
    "sur",
    "My cat likes to jump on the kitchen table.",
    "Sur = on.",
    "Animals"
  ],
  [
    "fr-a1-243",
    "Il y a beaucoup de monde au marché aujourd’hui.",
    "beaucoup de monde",
    "There are a lot of people at the market today.",
    "Du monde = people / a crowd.",
    "City"
  ],
  [
    "fr-a1-244",
    "Ce soir, nous restons tranquillement à la maison.",
    "restons",
    "Tonight we are staying quietly at home.",
    "Rester = to stay.",
    "Home"
  ],
  [
    "fr-a1-245",
    "Bon appétit à tout le monde !",
    "Bon appétit",
    "Enjoy your meal, everyone!",
    "Universal mealtime wish.",
    "Politeness"
  ],
  [
    "fr-a1-246",
    "Bonne route et appelez-nous quand vous arrivez !",
    "Bonne route",
    "Have a safe trip and call us when you arrive!",
    "Wish for travelers.",
    "Politeness"
  ],
  [
    "fr-a1-247",
    "Bon courage pour votre examen demain !",
    "Bon courage",
    "Good luck / hang in there for your exam tomorrow!",
    "Encouragement phrase.",
    "Politeness"
  ],
  [
    "fr-a1-248",
    "Félicitations pour cette excellente nouvelle !",
    "Félicitations",
    "Congratulations on this excellent news!",
    "Always plural.",
    "Politeness"
  ],
  [
    "fr-a1-249",
    "À bientôt, j’espère vous revoir très vite !",
    "À bientôt",
    "See you soon, I hope to see you again very quickly!",
    "Warm farewell.",
    "Greetings"
  ],
  [
    "fr-a1-250",
    "Passez une excellente journée à Paris !",
    "excellente journée",
    "Have a wonderful day in Paris!",
    "Journée emphasizes duration.",
    "Greetings"
  ]
];

export const frDeckA1Extra: DeckCard[] = mapFrDeck('A1', 'top-500', ROWS);

import { Story } from '../../types';
import { makeFrStory } from './storiesHelper';

export const frenchStoriesFoundations: Story[] = [
  makeFrStory({
    id: 'fr-st-a1-1',
    level: 'A1',
    title: 'Un matin à Paris',
    subtitle: 'Ordering fresh pastries near the Seine',
    topic: 'Food & Daily Life',
    readingTimeMin: 2,
    sentences: [
      ['Bonjour ! Je suis à Paris ce matin et il fait très beau.', 'Hello! I am in Paris this morning and the weather is very nice.'],
      ['Je vais dans une petite boulangerie près de la Seine.', 'I go into a small bakery near the Seine.'],
      ['« Bonjour ! Je voudrais un croissant et un café crème, s’il vous plaît. »', '“Hello! I would like a croissant and a café crème, please.”'],
      ['La boulangère sourit et dit : « Voilà, monsieur. Bonne journée ! »', 'The baker smiles and says: “Here you go, sir. Have a nice day!”'],
      ['Je m’assieds sur un banc au soleil et je déguste mon croissant chaud.', 'I sit down on a sunny bench and enjoy my warm croissant.']
    ],
    lex: {
      'boulangère': { lemma: 'boulangère', pos: 'n. (f.)', en: 'baker (f.)' },
      'sourit': { lemma: 'sourire', pos: 'v.', en: 'smiles' },
      'banc': { lemma: 'banc', pos: 'n. (m.)', en: 'bench' },
      'soleil': { lemma: 'soleil', pos: 'n. (m.)', en: 'sun' },
      'déguste': { lemma: 'déguster', pos: 'v.', en: 'savor / enjoy' }
    },
    questions: [
      { prompt: 'Where does the narrator go this morning?', options: ['A museum', 'A small bakery near the Seine', 'A train station', 'A hotel'], correctIndex: 1, explanation: '“dans une petite boulangerie près de la Seine.”' },
      { prompt: 'What does the narrator order?', options: ['Tea and bread', 'A croissant and a café crème', 'A glass of orange juice', 'A ham and cheese sandwich'], correctIndex: 1, explanation: '“un croissant et un café crème.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a1-2',
    level: 'A1',
    title: 'Bienvenue au Vieux-Montréal',
    subtitle: 'First afternoon walking along the St. Lawrence',
    topic: 'Travel & Québec',
    readingTimeMin: 2,
    sentences: [
      ['Aujourd’hui, j’arrive à Montréal pour la première fois.', 'Today I arrive in Montreal for the first time.'],
      ['Les rues du Vieux-Port sont pleines de musique et de cafés.', 'The streets of the Old Port are full of music and cafés.'],
      ['J’achète un café filtre et je parle avec un serveur très sympathique.', 'I buy a drip coffee and talk with a very friendly server.'],
      ['Je lui dis merci, et il répond avec un grand sourire : « Bienvenue ! »', 'I tell him thank you, and he replies with a big smile: “You’re welcome!”'],
      ['Au Québec, « bienvenue » veut aussi dire « de rien ».', 'In Quebec, “bienvenue” also means “you’re welcome”.']
    ],
    questions: [
      { prompt: 'What does the server reply after "merci"?', options: ['Au revoir', 'Bienvenue', 'Bonjour', 'Pardon'], correctIndex: 1, explanation: 'In Québec French, “bienvenue” is widely used for “you’re welcome.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a1-3',
    level: 'A1',
    title: 'Le marché du dimanche à Lyon',
    subtitle: 'Buying fruit, cheese, and fresh bread',
    topic: 'Food & Markets',
    readingTimeMin: 2,
    sentences: [
      ['Chaque dimanche matin, Claire va au marché au bord de la Saône.', 'Every Sunday morning, Claire goes to the market along the Saône.'],
      ['Elle achète des fraises rouges, du fromage de chèvre et une baguette.', 'She buys red strawberries, goat cheese, and a baguette.'],
      ['Le marchand demande : « Vous voulez autre chose, madame ? »', 'The vendor asks: “Would you like anything else, ma’am?”'],
      ['Claire répond : « Non merci, c’est tout pour aujourd’hui. Ça fait combien ? »', 'Claire replies: “No thank you, that’s all for today. How much does that come to?”'],
      ['Elle paie douze euros et rentre chez elle avec un grand panier.', 'She pays twelve euros and heads home with a big basket.']
    ],
    questions: [
      { prompt: 'How much does Claire pay at the market?', options: ['Five euros', 'Ten euros', 'Twelve euros', 'Twenty euros'], correctIndex: 2, explanation: '“Elle paie douze euros.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a1-4',
    level: 'A1',
    title: 'Mon voisin musicien',
    subtitle: 'Meeting neighbors in an apartment building',
    topic: 'People & Community',
    readingTimeMin: 2,
    sentences: [
      ['J’habite au troisième étage d’un immeuble calme.', 'I live on the third floor of a quiet building.'],
      ['Mon voisin s’appelle Lucas et il joue du piano chaque soir.', 'My neighbor is named Lucas and he plays the piano every evening.'],
      ['Il ne joue jamais trop tard, seulement de dix-huit heures à vingt heures.', 'He never plays too late, only from six to eight in the evening.'],
      ['Samedi, je prépare une tarte aux pommes et je l’invite à prendre le thé.', 'On Saturday I make an apple tart and invite him over for tea.'],
      ['Maintenant, nous sommes de très bons amis.', 'Now we are very good friends.']
    ],
    questions: [
      { prompt: 'What instrument does Lucas play?', options: ['Guitar', 'Violin', 'Piano', 'Cello'], correctIndex: 2, explanation: '“il joue du piano chaque soir.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a1-5',
    level: 'A1',
    title: 'Le train pour Bordeaux',
    subtitle: 'Catching a morning TGV at the station',
    topic: 'Travel & Transit',
    readingTimeMin: 2,
    sentences: [
      ['Il est sept heures et demie et je suis à la gare Montparnasse.', 'It is seven thirty and I am at Montparnasse station.'],
      ['Mon train pour Bordeaux part à huit heures sur la voie 14.', 'My train to Bordeaux leaves at eight o’clock from track 14.'],
      ['J’achète une bouteille d’eau et un journal avant de monter.', 'I buy a bottle of water and a newspaper before boarding.'],
      ['Ma place est côté fenêtre, près d’une petite table.', 'My seat is by the window, next to a small table.'],
      ['Le TGV est rapide et très silencieux : nous arrivons en deux heures !', 'The TGV is fast and very quiet: we arrive in two hours!']
    ],
    questions: [
      { prompt: 'Which track does the Bordeaux train leave from?', options: ['Track 4', 'Track 8', 'Track 14', 'Track 20'], correctIndex: 2, explanation: '“sur la voie 14.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a1-6',
    level: 'A1',
    title: 'Une journée à Nice',
    subtitle: 'Sunshine and sea breeze on the Côte d’Azur',
    topic: 'Weather & Nature',
    readingTimeMin: 2,
    sentences: [
      ['En mai, il fait doux et il y a beaucoup de soleil à Nice.', 'In May, it is mild and very sunny in Nice.'],
      ['Nous marchons sur la Promenade des Anglais devant la mer bleue.', 'We walk along the Promenade des Anglais in front of the blue sea.'],
      ['À midi, nous déjeunons dans un petit restaurant de la vieille ville.', 'At noon we have lunch in a small restaurant in the old town.'],
      ['Je commande une salade niçoise et un verre d’eau fraîche.', 'I order a Niçoise salad and a glass of cold water.'],
      ['L’après-midi, nous mangeons une glace au citron au bord de l’eau.', 'In the afternoon we eat a lemon ice cream by the water.']
    ],
    questions: [
      { prompt: 'What flavor of ice cream do they eat?', options: ['Chocolate', 'Strawberry', 'Lemon', 'Vanilla'], correctIndex: 2, explanation: '“une glace au citron.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a1-7',
    level: 'A1',
    title: 'La famille de Sophie',
    subtitle: 'Sunday lunch with three generations',
    topic: 'Family',
    readingTimeMin: 2,
    sentences: [
      ['Sophie a une grande famille qui habite près de Toulouse.', 'Sophie has a big family who lives near Toulouse.'],
      ['Son père est boulanger et sa mère est professeure d’histoire.', 'Her father is a baker and her mother is a history teacher.'],
      ['Elle a deux frères plus jeunes et une sœur aînée qui vit à Québec.', 'She has two younger brothers and an older sister who lives in Quebec City.'],
      ['Le dimanche, tout le monde déjeune ensemble dans le jardin.', 'On Sunday everyone has lunch together in the garden.'],
      ['On rit, on parle fort et on reste à table pendant trois heures.', 'People laugh, talk loudly, and stay at the table for three hours.']
    ],
    questions: [
      { prompt: 'Where does Sophie’s older sister live?', options: ['Paris', 'Toulouse', 'Québec', 'Lyon'], correctIndex: 2, explanation: '“une sœur aînée qui vit à Québec.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a1-8',
    level: 'A1',
    title: 'Un samedi pluvieux',
    subtitle: 'Cozy bookstore afternoon when it rains',
    topic: 'Hobbies & Books',
    readingTimeMin: 2,
    sentences: [
      ['Samedi matin, il pleut et il fait un peu froid dehors.', 'Saturday morning it is raining and a little cold outside.'],
      ['Je prends mon parapluie et je vais dans une vieille librairie.', 'I take my umbrella and go into an old bookstore.'],
      ['Il y a des livres partout, du sol jusqu’au plafond.', 'There are books everywhere, from the floor to the ceiling.'],
      ['Je trouve un petit roman policier et un livre de cuisine française.', 'I find a short mystery novel and a French cookbook.'],
      ['Le soir, je bois un thé chaud et je lis tranquillement chez moi.', 'In the evening I drink hot tea and read peacefully at home.']
    ],
    questions: [
      { prompt: 'What two books does the narrator find?', options: ['A dictionary and a map', 'A mystery novel and a cookbook', 'Poetry and history', 'Two comics'], correctIndex: 1, explanation: '“un petit roman policier et un livre de cuisine française.”' }
    ]
  })
];

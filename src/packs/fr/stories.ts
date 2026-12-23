import { Story } from '../../types';
import { makeFrStory } from './storiesHelper';
import { frenchStoriesFoundations } from './storiesFoundations';
import { frenchStoriesIntermediate } from './storiesIntermediate';
import { frenchStoriesAdvanced } from './storiesAdvanced';
import { frenchStoriesMastery } from './storiesMastery';

const frenchStoriesA2: Story[] = [
  makeFrStory({
    id: 'fr-st-a2-1',
    level: 'A2',
    title: 'Un week-end en Bretagne',
    subtitle: 'Crêpes, sea cliffs, and changing coastal weather',
    topic: 'Travel',
    readingTimeMin: 3,
    sentences: [
      ['Vendredi soir, nous sommes partis en train jusqu’à Saint-Malo.', 'Friday evening we left by train for Saint-Malo.'],
      ['Samedi matin, il faisait un peu frais, mais le ciel était bleu.', 'Saturday morning it was a bit chilly, yet the sky was blue.'],
      ['Nous avons marché sur les remparts pendant deux heures devant l’océan.', 'We walked along the ramparts for two hours facing the ocean.'],
      ['À midi, nous sommes entrés dans une crêperie traditionnelle pour manger des galettes au sarrasin.', 'At noon we went into a traditional crêperie to eat buckwheat galettes.'],
      ['Nous avons tellement aimé ce séjour que nous y retournerons l’été prochain.', 'We loved this trip so much that we will go back there next summer.']
    ],
    questions: [
      { prompt: 'What did they eat for lunch in Saint-Malo?', options: ['Butter croissants', 'Buckwheat galettes', 'Cheese pizza', 'Onion soup'], correctIndex: 1, explanation: '“manger des galettes au sarrasin.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a2-2',
    level: 'A2',
    title: 'L’hiver à Québec',
    subtitle: 'Snowy streets and maple taffy on snow',
    topic: 'Culture & Seasons',
    readingTimeMin: 3,
    sentences: [
      ['En février, je suis allé visiter la ville de Québec pendant le Carnaval.', 'In February I went to visit Quebec City during the Carnival.'],
      ['Il avait neigé toute la nuit et les toits du Petit-Champlain étaient tout blancs.', 'It had snowed all night and the roofs of Petit-Champlain were completely white.'],
      ['Malgré le froid, les rues étaient joyeuses et animées.', 'Despite the cold, the streets were cheerful and lively.'],
      ['J’ai goûté la tire d’érable sur la neige : c’était sucré et délicieux !', 'I tasted maple taffy on snow: it was sweet and delicious!'],
      ['Le soir, je me suis réchauffé avec un bon chocolat chaud près du feu.', 'In the evening I warmed up with a good hot chocolate by the fire.']
    ],
    questions: [
      { prompt: 'What local treat did the narrator try?', options: ['Crème brûlée', 'Maple taffy on snow', 'Lemon tart', 'Poutine'], correctIndex: 1, explanation: '“J’ai goûté la tire d’érable sur la neige.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a2-3',
    level: 'A2',
    title: 'La clé oubliée',
    subtitle: 'A small mishap solved by a kind neighbor',
    topic: 'Everyday Life',
    readingTimeMin: 3,
    sentences: [
      ['Mardi soir, je suis rentré du travail très fatigué.', 'Tuesday evening I came home from work very tired.'],
      ['Devant ma porte, j’ai cherché mes clés dans mon sac, mais elles n’y étaient pas.', 'In front of my door I looked for my keys in my bag, but they were not there.'],
      ['Je les avais oubliées sur mon bureau avant de partir !', 'I had forgotten them on my desk before leaving!'],
      ['Heureusement, ma voisine Madame Moreau avait un double de ma clé.', 'Fortunately, my neighbor Madame Moreau had a spare copy of my key.'],
      ['Le lendemain, je lui ai offert un beau bouquet de fleurs pour la remercier.', 'The next day I gave her a nice bouquet of flowers to thank her.']
    ],
    questions: [
      { prompt: 'Where had the narrator left the keys?', options: ['In the car', 'On the office desk', 'At the bakery', 'At the gym'], correctIndex: 1, explanation: '“Je les avais oubliées sur mon bureau.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a2-4',
    level: 'A2',
    title: 'Cours de cuisine à Lyon',
    subtitle: 'Learning to cook a classic French meal',
    topic: 'Food & Learning',
    readingTimeMin: 3,
    sentences: [
      ['Le mois dernier, j’ai suivi un atelier de cuisine française avec six autres élèves.', 'Last month I took a French cooking workshop with six other students.'],
      ['Le chef nous a d’abord montré comment choisir des légumes frais au marché.', 'The chef first showed us how to pick fresh vegetables at the market.'],
      ['Ensuite, nous avons préparé une ratatouille parfumée au thym et au basilic.', 'Next we prepared a ratatouille scented with thyme and basil.'],
      ['Au début, je coupais les courgettes un peu trop lentement, mais j’ai vite pris le rythme.', 'At first I was chopping the zucchini a bit too slowly, but I quickly got the rhythm.'],
      ['À la fin du cours, nous avons tout partagé autour d’une grande table.', 'At the end of class we shared everything around a big table.']
    ],
    questions: [
      { prompt: 'What dish did the class make?', options: ['Quiche lorraine', 'Ratatouille', 'Onion soup', 'Cassoulet'], correctIndex: 1, explanation: '“nous avons préparé une ratatouille.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a2-5',
    level: 'A2',
    title: 'Le nouveau vélo',
    subtitle: 'Commuting by bike along the canal',
    topic: 'City & Health',
    readingTimeMin: 3,
    sentences: [
      ['Depuis deux mois, je vais au bureau à vélo plutôt qu’en voiture.', 'For two months I have been going to the office by bike instead of by car.'],
      ['Mon trajet passe par une piste cyclable calme le long du canal.', 'My route goes along a quiet bike path by the canal.'],
      ['C’est plus rapide aux heures de pointe et cela me réveille bien le matin.', 'It is faster at rush hour and it wakes me up nicely in the morning.'],
      ['Quand il pleut, je mets simplement une veste imperméable et je roule doucement.', 'When it rains, I simply put on a waterproof jacket and ride slowly.'],
      ['Je me sens beaucoup plus en forme qu’avant !', 'I feel much fitter than before!']
    ],
    questions: [
      { prompt: 'Why does the narrator prefer biking to work?', options: ['It is faster at rush hour and energizing', 'The car broke down', 'It is required by the office', 'The canal has ferries'], correctIndex: 0, explanation: '“C’est plus rapide aux heures de pointe et cela me réveille bien.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a2-6',
    level: 'A2',
    title: 'Visite chez le pharmacien',
    subtitle: 'Getting quick help for a travel cold',
    topic: 'Health',
    readingTimeMin: 3,
    sentences: [
      ['Pendant mon voyage à Strasbourg, j’ai attrapé un petit rhume.', 'During my trip to Strasbourg, I caught a mild cold.'],
      ['Je suis entré dans une pharmacie reconnaissable à sa croix verte lumineuse.', 'I walked into a pharmacy recognizable by its glowing green cross.'],
      ['J’ai expliqué que j’avais mal à la gorge et que je toussais un peu.', 'I explained that I had a sore throat and was coughing a little.'],
      ['La pharmacienne m’a conseillé des pastilles au miel et une tisane chaude le soir.', 'The pharmacist recommended honey lozenges and hot herbal tea in the evening.'],
      ['Deux jours plus tard, j’allais déjà beaucoup mieux et j’ai pu visiter la cathédrale.', 'Two days later I was already feeling much better and was able to visit the cathedral.']
    ],
    questions: [
      { prompt: 'What did the pharmacist recommend?', options: ['A course of antibiotics', 'Honey lozenges and hot herbal tea', 'Daily cold showers', 'A short hospital stay'], correctIndex: 1, explanation: '“des pastilles au miel et une tisane chaude.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a2-7',
    level: 'A2',
    title: 'Le vide-grenier du village',
    subtitle: 'Treasure hunting at a Sunday flea market',
    topic: 'Culture',
    readingTimeMin: 3,
    sentences: [
      ['En Provence, les vide-greniers du dimanche rassemblent tout le village.', 'In Provence, Sunday flea markets bring the whole village together.'],
      ['Des familles vendent des livres anciens, de la vaisselle peinte et des vinyles.', 'Families sell old books, painted dishware, and vinyl records.'],
      ['J’ai trouvé une jolie carafe bleue qui coûtait seulement huit euros.', 'I found a pretty blue carafe that cost only eight euros.'],
      ['J’ai discuté dix minutes avec le vendeur, qui connaissait l’histoire de chaque objet.', 'I chatted for ten minutes with the seller, who knew the history of every object.'],
      ['C’est une façon merveilleuse de pratiquer son français en voyageant.', 'It is a wonderful way to practice one’s French while traveling.']
    ],
    questions: [
      { prompt: 'What did the narrator buy at the flea market?', options: ['A vinyl record', 'A blue carafe', 'A bicycle', 'An old clock'], correctIndex: 1, explanation: '“une jolie carafe bleue.”' }
    ]
  }),
  makeFrStory({
    id: 'fr-st-a2-8',
    level: 'A2',
    title: 'Projets d’été',
    subtitle: 'Planning a family road trip across southern France',
    topic: 'Future Plans',
    readingTimeMin: 3,
    sentences: [
      ['Cet été, toute ma famille viendra passer deux semaines en France.', 'This summer my whole family will come spend two weeks in France.'],
      ['Nous commencerons par Paris, puis nous descendrons en train vers Avignon.', 'We will start in Paris, then head south by train toward Avignon.'],
      ['Là-bas, nous louerons une grande maison avec un jardin pour cuisiner ensemble.', 'There we will rent a big house with a garden to cook together.'],
      ['Les enfants veulent absolument voir les champs de lavande et le Pont du Gard.', 'The kids definitely want to see the lavender fields and the Pont du Gard.'],
      ['Je suis sûr que nous reviendrons avec des souvenirs pour toute la vie.', 'I am sure we will come back with memories for a lifetime.']
    ],
    questions: [
      { prompt: 'How will they travel from Paris to Avignon?', options: ['By plane', 'By train', 'By boat', 'By bus'], correctIndex: 1, explanation: '“nous descendrons en train vers Avignon.”' }
    ]
  })
];

export const frenchStories: Story[] = [
  ...frenchStoriesFoundations,
  ...frenchStoriesA2,
  ...frenchStoriesIntermediate,
  ...frenchStoriesAdvanced,
  ...frenchStoriesMastery
];

import { Story } from '../../types';
import { makeFrStory } from './storiesHelper';

export const frenchStoriesIntermediate: Story[] = [
  // B1 (8)
  makeFrStory({
    id: 'fr-st-b1-1', level: 'B1', title: 'Le dernier ferry de Tadoussac',
    subtitle: 'Whale watching where the Saguenay meets the St. Lawrence', topic: 'Nature & Québec', readingTimeMin: 4,
    sentences: [
      ['Lorsque nous sommes arrivés à Tadoussac en septembre, la brume se levait lentement sur le fleuve.', 'When we arrived in Tadoussac in September, mist was slowly lifting over the river.'],
      ['Un biologiste marin nous a expliqué pourquoi les baleines reviennent chaque été dans ce fjord profond.', 'A marine biologist explained to us why whales return every summer to this deep fjord.'],
      ['Nous attendions sur la pointe rocheuse depuis une demi-heure quand un rorqual a percé la surface.', 'We had been waiting on the rocky point for half an hour when a fin whale broke the surface.'],
      ['Tout le monde s’est tu d’un seul coup, émerveillé par la puissance calme de l’animal.', 'Everyone fell silent at once, amazed by the calm power of the animal.'],
      ['Si nous étions repartis dix minutes plus tôt, nous aurions manqué le plus beau moment du voyage.', 'If we had left ten minutes earlier, we would have missed the best moment of the trip.']
    ],
    questions: [{ prompt: 'Why did everyone fall silent on the rocky point?', options: ['A storm started', 'A fin whale surfaced nearby', 'The ferry horn sounded', 'Night fell suddenly'], correctIndex: 1, explanation: '“un rorqual a percé la surface.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b1-2', level: 'B1', title: 'La librairie du passage',
    subtitle: 'Discovering a hidden second-hand bookshop in Paris', topic: 'Culture & Books', readingTimeMin: 4,
    sentences: [
      ['En cherchant un raccourci pour éviter la pluie, je suis entré dans un passage couvert du XIXe siècle.', 'While looking for a shortcut to avoid the rain, I stepped into a 19th-century covered arcade.'],
      ['Au fond de la galerie se cachait une librairie ancienne dont les vitrines débordaient d’éditions rares.', 'At the back of the gallery hid an antique bookshop whose windows overflowed with rare editions.'],
      ['Le libraire, qui travaillait là depuis quarante ans, connaissait l’emplacement exact de chaque volume.', 'The bookseller, who had worked there for forty years, knew the exact spot of every volume.'],
      ['Je lui ai demandé un roman accessible pour progresser en français, et il m’a tendu un recueil de nouvelles.', 'I asked him for an accessible novel to improve my French, and he handed me a collection of short stories.'],
      ['En sortant, la pluie s’était arrêtée, mais j’ai promis de revenir lors de mon prochain passage.', 'When I stepped out, the rain had stopped, yet I promised to return on my next visit.']
    ],
    questions: [{ prompt: 'What did the bookseller recommend?', options: ['A grammar manual', 'A collection of short stories', 'A history atlas', 'A poetry anthology'], correctIndex: 1, explanation: '“il m’a tendu un recueil de nouvelles.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b1-3', level: 'B1', title: 'Travailler autrement',
    subtitle: 'How hybrid work reshaped life in medium-sized French cities', topic: 'Work & Society', readingTimeMin: 4,
    sentences: [
      ['Depuis quelques années, de nombreux cadres choisissent de quitter Paris pour s’installer à Nantes, Bordeaux ou Annecy.', 'Over the past few years, many professionals have chosen to leave Paris to settle in Nantes, Bordeaux, or Annecy.'],
      ['Grâce au télétravail et au réseau TGV, ils peuvent se rendre au siège deux jours par semaine tout en profitant d’un cadre plus calme.', 'Thanks to remote work and the TGV network, they can travel to headquarters two days a week while enjoying a quieter setting.'],
      ['Pourtant, cette tendance pose aussi de nouveaux défis aux communes locales, notamment sur le prix des logements.', 'However, this trend also poses new challenges for local towns, notably regarding housing prices.'],
      ['À mon avis, l’équilibre dépend surtout de la qualité des infrastructures et des transports régionaux.', 'In my opinion, the balance depends above all on the quality of infrastructure and regional transit.'],
      ['De plus en plus d’entreprises adaptent donc leurs horaires pour faciliter cette nouvelle organisation.', 'More and more companies are therefore adapting their schedules to support this new arrangement.']
    ],
    questions: [{ prompt: 'What challenge has this trend created for local towns?', options: ['Empty trains', 'Rising housing prices', 'Fewer cafés', 'Lack of internet'], correctIndex: 1, explanation: '“notamment sur le prix des logements.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b1-4', level: 'B1', title: 'Le secret du levain',
    subtitle: 'An apprentice baker learns patience at 4 AM', topic: 'Craft & Food', readingTimeMin: 4,
    sentences: [
      ['À quatre heures du matin, alors que le quartier dort encore, le fournil de Martin s’illumine.', 'At four in the morning, while the neighborhood is still asleep, Martin’s bakehouse lights up.'],
      ['Contrairement au pain industriel, le pain au levain naturel demande une fermentation lente de dix-huit heures.', 'Unlike industrial bread, natural sourdough bread requires a slow eighteen-hour fermentation.'],
      ['Martin m’a expliqué que la température et l’humidité changent chaque jour le comportement de la pâte.', 'Martin explained to me that temperature and humidity change how the dough behaves every single day.'],
      ['C’est en observant et en touchant la pâte que le boulanger sait exactement quand enfourner.', 'It is by watching and feeling the dough that the baker knows exactly when to put it in the oven.'],
      ['Lorsque les premières miches dorées sortent du four, leur odeur attire déjà les premiers clients.', 'When the first golden loaves come out of the oven, their aroma already draws the first customers.']
    ],
    questions: [{ prompt: 'How long does Martin’s natural sourdough ferment?', options: ['Two hours', 'Six hours', 'Eighteen hours', 'Three days'], correctIndex: 2, explanation: '“une fermentation lente de dix-huit heures.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b1-5', level: 'B1', title: 'Une randonnée dans les Alpes',
    subtitle: 'Crossing a mountain pass near Chamonix', topic: 'Outdoors', readingTimeMin: 4,
    sentences: [
      ['Nous avions préparé nos sacs la veille afin de partir dès l’aube vers le col du Brévent.', 'We had packed our bags the evening before so we could leave at dawn toward the Col du Brévent.'],
      ['Le sentier montait régulièrement à travers les alpages fleuris et les mélèzes.', 'The trail climbed steadily through flowering alpine meadows and larch trees.'],
      ['Vers onze heures, des nuages ont commencé à s’accrocher aux sommets, mais la vue sur le Mont-Blanc restait saisissante.', 'Around eleven, clouds began clinging to the peaks, yet the view of Mont Blanc remained breathtaking.'],
      ['Au refuge, nous avons partagé du comté, du pain de campagne et du thé brûlant avec d’autres marcheurs.', 'At the refuge, we shared Comté cheese, country bread, and piping hot tea with other hikers.'],
      ['Malgré la fatigue dans les jambes, la descente nous a paru beaucoup plus courte que la montée.', 'Despite the fatigue in our legs, the descent felt much shorter than the climb.']
    ],
    questions: [{ prompt: 'What did the hikers eat at the mountain refuge?', options: ['Vegetable soup and pasta', 'Comté cheese, country bread, and hot tea', 'Ham sandwiches and soda', 'Sweet crêpes and cider'], correctIndex: 1, explanation: '“du comté, du pain de campagne et du thé brûlant.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b1-6', level: 'B1', title: 'Le festival de jazz de Montréal',
    subtitle: 'Free outdoor concerts on warm July evenings', topic: 'Music & Québec', readingTimeMin: 4,
    sentences: [
      ['Chaque été, le centre-ville de Montréal se transforme en une immense scène à ciel ouvert.', 'Every summer, downtown Montreal transforms into an enormous open-air stage.'],
      ['Des musiciens venus des quatre coins du monde jouent du jazz, du blues et de la soul jusqu’à minuit.', 'Musicians from the four corners of the globe play jazz, blues, and soul until midnight.'],
      ['Ce que j’aime le plus, c’est que des centaines de concerts extérieurs sont entièrement gratuits.', 'What I like most is that hundreds of outdoor concerts are completely free.'],
      ['Hier soir, un jeune trompettiste québécois a improvisé un solo que la foule a applaudi debout.', 'Last night, a young Quebecois trumpeter improvised a solo that the crowd gave a standing ovation.'],
      ['Si vous visitez le Québec en juillet, ne manquez surtout pas cette ambiance unique.', 'If you visit Quebec in July, do not miss this unique atmosphere.']
    ],
    questions: [{ prompt: 'What does the narrator appreciate most about the festival?', options: ['The comfortable indoor seating', 'Hundreds of free outdoor concerts', 'The winter fireworks display', 'The cheap souvenirs for sale'], correctIndex: 1, explanation: '“des centaines de concerts extérieurs sont entièrement gratuits.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b1-7', level: 'B1', title: 'Apprendre par l’immersion',
    subtitle: 'Why ten minutes a day beats cramming once a month', topic: 'Learning', readingTimeMin: 4,
    sentences: [
      ['Pendant longtemps, j’ai cru qu’il fallait étudier deux heures d’affilée pour retenir une langue étrangère.', 'For a long time I believed one had to study two hours straight to retain a foreign language.'],
      ['Pourtant, dès que mon emploi du temps devenait chargé, j’abandonnais pendant plusieurs semaines.', 'Yet as soon as my schedule got busy, I would give up for several weeks.'],
      ['Tout a changé le jour où j’ai remplacé ces longues séances par quinze minutes de pratique quotidienne.', 'Everything changed the day I replaced those long sessions with fifteen minutes of daily practice.'],
      ['Le matin, je révise mes cartes en buvant mon café, et le soir j’écoute une courte histoire audio.', 'In the morning I review my flashcards while drinking coffee, and in the evening I listen to a short audio story.'],
      ['Au bout de trois mois, je comprenais déjà des conversations entières sans traduire chaque mot.', 'After three months, I could already understand whole conversations without translating every word.']
    ],
    questions: [{ prompt: 'What habit made the narrator’s learning stick?', options: ['Two-hour weekend marathons', 'Fifteen minutes of daily practice', 'Memorizing a dictionary', 'Watching silent films'], correctIndex: 1, explanation: '“quinze minutes de pratique quotidienne.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b1-8', level: 'B1', title: 'Le marché de Noël de Strasbourg',
    subtitle: 'Cinnamon, wooden chalets, and Alsace traditions', topic: 'Traditions', readingTimeMin: 4,
    sentences: [
      ['En décembre, les places historiques de Strasbourg s’illuminent autour de la cathédrale de grès rose.', 'In December, Strasbourg’s historic squares light up around the pink sandstone cathedral.'],
      ['Dans les petits chalets en bois, des artisans proposent des décorations en verre soufflé et du pain d’épices.', 'In the little wooden chalets, artisans offer blown-glass ornaments and gingerbread.'],
      ['L’air glacé sent la cannelle, l’orange chaude et les marrons grillés.', 'The crisp air smells of cinnamon, warm orange, and roasted chestnuts.'],
      ['Nous avons discuté avec une céramiste alsacienne qui perpétue le savoir-faire de sa grand-mère.', 'We chatted with an Alsatian ceramicist who carries on her grandmother’s craftsmanship.'],
      ['C’est une tradition qui rappelle combien l’hiver peut être chaleureux lorsqu’on le partage.', 'It is a tradition that reminds us how warm winter can feel when shared.']
    ],
    questions: [{ prompt: 'What stone is Strasbourg’s cathedral built from?', options: ['White marble', 'Pink sandstone', 'Gray granite', 'Limestone'], correctIndex: 1, explanation: '“la cathédrale de grès rose.”' }]
  }),

  // B2 (8)
  makeFrStory({
    id: 'fr-st-b2-1', level: 'B2', title: 'Les villes qui redonnent place aux piétons',
    subtitle: 'Urban renewal in Lyon, Nantes, and Montreal', topic: 'Urbanism', readingTimeMin: 5,
    sentences: [
      ['Pendant des décennies, l’urbanisme moderne a privilégié la fluidité automobile au détriment de la vie de quartier.', 'For decades, modern urban planning prioritized car flow at the expense of neighborhood life.'],
      ['Aujourd’hui, des métropoles comme Lyon, Nantes ou Montréal inversent cette logique en transformant des quais et des avenues en espaces piétons.', 'Today, metropolises like Lyon, Nantes, and Montreal are reversing that logic by turning riverbanks and avenues into pedestrian spaces.'],
      ['Bien que certains riverains aient d’abord craint une baisse d’activité, les études montrent souvent une hausse de la fréquentation commerciale.', 'Although some residents initially feared a drop in business, studies often show an increase in foot traffic.'],
      ['Encore faut-il que les transports en commun et les pistes cyclables suivent le rythme de ces aménagements.', 'Still, public transit and bike lanes must keep pace with these redesigns.'],
      ['Ce qui séduit surtout les habitants, c’est le retour du silence, de l’ombre et des rencontres spontanées.', 'What appeals most to residents is the return of quiet, shade, and spontaneous encounters.']
    ],
    questions: [{ prompt: 'What condition does the text highlight for pedestrianization to succeed?', options: ['Free parking everywhere', 'Public transit and bike lanes keeping pace', 'Banning delivery trucks permanently', 'Closing downtown shops'], correctIndex: 1, explanation: '“Encore faut-il que les transports en commun et les pistes cyclables suivent le rythme.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b2-2', level: 'B2', title: 'L’imagerie médicale à l’ère de l’intelligence artificielle',
    subtitle: 'How clinicians pair human judgment with diagnostic algorithms', topic: 'Medicine & Tech', readingTimeMin: 5,
    sentences: [
      ['Dans les services de radiologie contemporains, les outils d’aide au diagnostic analysent désormais des milliers d’images en quelques secondes.', 'In contemporary radiology departments, diagnostic support tools now analyze thousands of images in seconds.'],
      ['Loin de remplacer le médecin, ces logiciels agissent comme un second regard capable de signaler une anomalie subtile ou de prioriser les urgences.', 'Far from replacing the physician, this software acts as a second pair of eyes able to flag a subtle abnormality or prioritize emergencies.'],
      ['Néanmoins, les spécialistes rappellent qu’un algorithme ne remplace ni le contexte clinique ni le dialogue avec le patient.', 'Nevertheless, specialists remind us that an algorithm replaces neither clinical context nor dialogue with the patient.'],
      ['Il est donc indispensable que les praticiens comprennent les limites et les biais potentiels des données d’entraînement.', 'It is therefore essential that practitioners understand the limits and potential biases of training data.'],
      ['C’est cette alliance entre rigueur humaine et vitesse numérique qui dessine l’avenir du soin.', 'It is this alliance between human rigor and digital speed that shapes the future of care.']
    ],
    questions: [{ prompt: 'How does the article characterize AI tools in radiology?', options: ['Full replacements for doctors', 'A second pair of eyes paired with clinical judgment', 'Unreliable prototypes', 'Purely billing software'], correctIndex: 1, explanation: '“un second regard capable de signaler une anomalie subtile.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b2-3', level: 'B2', title: 'La renaissance des trains de nuit',
    subtitle: 'Falling asleep in Paris and waking up in the Pyrenees', topic: 'Travel & Climate', readingTimeMin: 5,
    sentences: [
      ['Après avoir failli disparaître au début des années 2000, le train de nuit connaît aujourd’hui un retour remarqué en Europe.', 'After nearly disappearing in the early 2000s, the night train is now enjoying a notable comeback in Europe.'],
      ['Plutôt que de perdre une demi-journée dans les contrôles d’aéroport, les voyageurs embarquent en soirée et se réveillent au cœur d’une autre région.', 'Rather than losing half a day to airport security, travelers board in the evening and wake up in the heart of another region.'],
      ['Bien que le confort des anciennes voitures-couchettes ait longtemps été critiqué, de nouvelles rames modernisées offrent désormais plus d’intimité.', 'Although the comfort of older couchette cars was long criticized, modernized trainsets now offer greater privacy.'],
      ['Si les liaisons transfrontalières étaient mieux coordonnées, le rail nocturne pourrait capter une part bien plus importante des trajets moyens.', 'If cross-border links were better coordinated, night rail could capture a much larger share of medium-distance trips.'],
      ['Au-delà de l’argument écologique, c’est aussi une manière plus poétique de redécouvrir la géographie.', 'Beyond the ecological argument, it is also a more poetic way to rediscover geography.']
    ],
    questions: [{ prompt: 'What would help night trains capture even more medium-distance travel?', options: ['Higher ticket prices', 'Better coordinated cross-border links', 'Shorter routes', 'Eliminating sleeping cars'], correctIndex: 1, explanation: '“Si les liaisons transfrontalières étaient mieux coordonnées...”' }]
  }),
  makeFrStory({
    id: 'fr-st-b2-4', level: 'B2', title: 'L’art de la table à la française',
    subtitle: 'Why UNESCO recognized the French gastronomic meal', topic: 'Gastronomy', readingTimeMin: 5,
    sentences: [
      ['En 2010, l’UNESCO a inscrit le repas gastronomique des Français au patrimoine culturel immatériel de l’humanité.', 'In 2010, UNESCO inscribed the French gastronomic meal on the Intangible Cultural Heritage of Humanity list.'],
      ['Ce qui est célébré, ce n’est pas tant le luxe des ingrédients que le rituel du partage : choisir des produits de saison, accorder les saveurs et prendre le temps de converser.', 'What is celebrated is not so much the luxury of ingredients as the ritual of sharing: choosing seasonal produce, pairing flavors, and taking time to converse.'],
      ['Même un déjeuner simple entre amis obéit souvent à cette progression harmonieuse, de l’entrée au fromage puis au dessert.', 'Even a simple lunch among friends often follows this harmonious progression, from starter to cheese and then dessert.'],
      ['À l’heure où les repas pris devant un écran se multiplient, ce modèle défend la convivialité comme un art de vivre.', 'At a time when meals eaten in front of a screen are multiplying, this model defends conviviality as an art of living.'],
      ['Prendre place autour d’une table devient ainsi une parenthèse où l’on ralentit ensemble.', 'Taking a seat around a table thus becomes an interlude where people slow down together.']
    ],
    questions: [{ prompt: 'What aspect of the French meal did UNESCO primarily celebrate?', options: ['The rise of expensive restaurants', 'The ritual of sharing, seasonal produce, and conversation', 'The fast service in busy bistros', 'The tradition of single-course dining'], correctIndex: 1, explanation: '“le rituel du partage : choisir des produits de saison, accorder les saveurs et prendre le temps de converser.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b2-5', level: 'B2', title: 'Les cabanes à sucre du Québec',
    subtitle: 'Spring thaw, maple sap, and joyful family feasts', topic: 'Québec Culture', readingTimeMin: 5,
    sentences: [
      ['Dès que les journées se réchauffent en mars alors que les nuits restent glaciales, la sève des érables commence à couler au Québec.', 'As soon as days warm up in March while nights remain freezing, maple sap begins to flow in Quebec.'],
      ['C’est le signal attendu tout l’hiver pour ouvrir les cabanes à sucre, où l’on fait bouillir des dizaines de litres d’eau d’érable pour obtenir un seul litre de sirop.', 'It is the signal awaited all winter to open the sugar shacks, where dozens of liters of maple sap are boiled down to yield a single liter of syrup.'],
      ['Les familles s’y retrouvent autour de grandes tables en bois pour savourer des fèves au lard, une omelette soufflée et des crêpes arrosées de sirop chaud.', 'Families gather around long wooden tables to enjoy baked beans, puffy omelets, and pancakes drenched in warm syrup.'],
      ['Quoique les méthodes modernes utilisent souvent des tubulures sous vide, l’esprit festif du temps des sucres demeure intact.', 'Although modern methods often use vacuum tubing, the festive spirit of sugaring-off season remains intact.'],
      ['Pour beaucoup de Québécois, cette sortie marque véritablement la fin du long hiver.', 'For many Quebecers, this outing truly marks the end of the long winter.']
    ],
    questions: [{ prompt: 'What weather triggers maple sap to flow?', options: ['Hot summer nights after dry days', 'Warm March days with freezing nights', 'Heavy autumn rain and strong winds', 'January blizzards and deep snow'], correctIndex: 1, explanation: '“les journées se réchauffent en mars alors que les nuits restent glaciales.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b2-6', level: 'B2', title: 'Bordeaux et le Miroir d’eau',
    subtitle: 'How a stone port city reinvented its riverfront', topic: 'Architecture', readingTimeMin: 5,
    sentences: [
      ['Il y a trente ans, les façades blondes de Bordeaux étaient noircies par la pollution et coupées de la Garonne par une voie rapide.', 'Thirty years ago, Bordeaux’s pale stone façades were blackened by pollution and cut off from the Garonne by an expressway.'],
      ['Grâce à un vaste chantier de nettoyage des pierres et à l’arrivée d’un tramway sans fil aérien, la ville a retrouvé son éclat du XVIIIe siècle.', 'Thanks to a vast stone-cleaning project and the arrival of a wire-free tramway, the city regained its 18th-century radiance.'],
      ['Face à la place de la Bourse, le Miroir d’eau alterne une fine pellicule réfléchissante et un nuage de brume rafraîchissant en été.', 'Facing Place de la Bourse, the Miroir d’eau alternates between a thin reflecting film and a refreshing cloud of mist in summer.'],
      ['Si l’on m’avait décrit cette transformation avant de la voir, j’aurais eu du mal à imaginer un changement aussi radical.', 'If someone had described this transformation to me before I saw it, I would have found it hard to imagine such a radical change.'],
      ['Bordeaux prouve qu’un patrimoine historique peut dialoguer harmonieusement avec l’architecture contemporaine.', 'Bordeaux proves that historic heritage can converse harmoniously with contemporary architecture.']
    ],
    questions: [{ prompt: 'What unusual feature does Bordeaux’s historic-center tramway have?', options: ['It runs underground', 'No overhead wires', 'Wooden wheels', 'Double decks'], correctIndex: 1, explanation: '“un tramway sans fil aérien.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b2-7', level: 'B2', title: 'Les faux amis qui piègent les anglophones',
    subtitle: 'Actuellement, assister, sensible, and other hilarious mix-ups', topic: 'Language', readingTimeMin: 5,
    sentences: [
      ['Parce que le français et l’anglais partagent des milliers de mots d’origine commune, les apprenants avancent vite — jusqu’au jour où un faux ami les fait sourire.', 'Because French and English share thousands of words of common origin, learners advance quickly — until the day a false friend makes them smile.'],
      ['Ainsi, « actuellement » ne signifie pas « actually » mais « en ce moment », et « assister à une conférence » veut dire y être présent, non pas aider l’orateur.', 'Thus, “actuellement” does not mean “actually” but “currently”, and “assister à une conférence” means attending it, not assisting the speaker.'],
      ['De même, une personne « sensible » est touchée facilement par les émotions, alors qu’une personne « sensée » fait preuve de bon sens.', 'Likewise, a “sensible” person is easily moved by emotions, whereas a “sensée” person shows common sense.'],
      ['Je me souviens encore de la fois où j’ai dit que j’étais « excité » par un projet professionnel, avant qu’un ami ne m’explique de préférer « enthousiaste » !', 'I still remember the time I said I was “excité” about a work project, before a friend explained I should prefer “enthousiaste”!'],
      ['Rire de ces maladresses reste d’ailleurs le meilleur moyen de ne plus jamais les commettre.', 'Laughing at these slip-ups remains, moreover, the best way never to make them again.']
    ],
    questions: [{ prompt: 'What does "assister à une réunion" mean in French?', options: ['To organize a meeting', 'To attend a meeting', 'To cancel a meeting', 'To lead a meeting'], correctIndex: 1, explanation: '“assister à une conférence veut dire y être présent.”' }]
  }),
  makeFrStory({
    id: 'fr-st-b2-8', level: 'B2', title: 'Le Mont-Saint-Michel et les grandes marées',
    subtitle: 'Where abbey stone meets Europe’s strongest tides', topic: 'History & Nature', readingTimeMin: 5,
    sentences: [
      ['Situé à la frontière de la Normandie et de la Bretagne, le Mont-Saint-Michel fascine les voyageurs depuis plus d’un millénaire.', 'Located on the border of Normandy and Brittany, Mont-Saint-Michel has fascinated travelers for over a millennium.'],
      ['Lors des grandes marées d’équinoxe, la mer se retire à plusieurs kilomètres avant de revenir à la vitesse d’un cheval au galop, selon le dicton.', 'During spring equinox tides, the sea retreats several kilometers before returning at the speed of a galloping horse, as the saying goes.'],
      ['Afin que le rocher retrouve son caractère insulaire, un pont-passerelle sur pilotis a remplacé l’ancienne digue-route qui ensablait la baie.', 'So that the rock would regain its island character, a bridge on stilts replaced the old causeway that was silting up the bay.'],
      ['Il faut monter les ruelles escarpées tôt le matin pour apprécier le cloître gothique dans le calme, avant l’arrivée des cars.', 'One must climb the steep lanes early in the morning to appreciate the Gothic cloister in peace, before the tour buses arrive.'],
      ['Du haut des terrasses, le contraste entre la pierre millénaire et l’horizon liquide laisse une impression inoubliable.', 'From the top of the terraces, the contrast between thousand-year-old stone and the watery horizon leaves an unforgettable impression.']
    ],
    questions: [{ prompt: 'Why was the old causeway replaced with a bridge on stilts?', options: ['To allow faster cars', 'To stop silting and restore the island character', 'Because of an earthquake', 'To build shops underneath'], correctIndex: 1, explanation: '“Afin que le rocher retrouve son caractère insulaire.”' }]
  })
];

import { Story } from '../../types';
import { makeFrStory } from './storiesHelper';

export const frenchStoriesAdvanced: Story[] = [
  makeFrStory({
    id: 'fr-st-c1-1', level: 'C1', title: 'L’architecture de la mémoire',
    subtitle: 'How historic restoration balances authenticity and living use', topic: 'Architecture & Heritage', readingTimeMin: 6,
    sentences: [
      ['Restaurer un monument historique soulève immanquablement une question délicate : faut-il figer l’édifice dans un état idéal ou assumer les strates du temps ?', 'Restoring a historic monument inevitably raises a delicate question: should one freeze the building in an ideal state or embrace the layers of time?'],
      ['Au XIXe siècle, Eugène Viollet-le-Duc défendait une vision audacieuse qui n’hésitait pas à compléter un édifice selon sa logique stylistique originelle.', 'In the 19th century, Eugène Viollet-le-Duc championed a bold vision that did not hesitate to complete a building according to its original stylistic logic.'],
      ['À l’inverse, les chartes contemporaines privilégient la lisibilité des interventions afin que l’œil averti distingue l’ancien du neuf.', 'Conversely, contemporary charters favor the legibility of interventions so that a trained eye distinguishes old from new.'],
      ['Quelles que soient les écoles de pensée, la restauration de Notre-Dame de Paris a montré qu’un savoir-faire artisanal millénaire demeurait bien vivant.', 'Whatever the schools of thought, the restoration of Notre-Dame de Paris showed that a thousand-year-old artisanal craft remained very much alive.'],
      ['En définitive, un patrimoine ne survit pleinement que s’il continue d’habiter l’imaginaire collectif.', 'Ultimately, heritage survives fully only if it continues to inhabit the collective imagination.']
    ],
    questions: [{ prompt: 'What do contemporary restoration charters prioritize?', options: ['Hiding all modern repairs', 'Legibility between old and new work', 'Demolishing damaged wings', 'Replacing stone with glass'], correctIndex: 1, explanation: '“la lisibilité des interventions afin que l’œil averti distingue l’ancien du neuf.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c1-2', level: 'C1', title: 'La sobriété numérique en entreprise',
    subtitle: 'Rethinking attention, meetings, and deep work', topic: 'Work & Tech', readingTimeMin: 6,
    sentences: [
      ['Force est de constater que la multiplication des messageries instantanées a fragmenté l’attention au travail bien plus qu’elle n’a accéléré la décision.', 'One must acknowledge that the proliferation of instant messaging has fragmented attention at work far more than it has accelerated decision-making.'],
      ['Face à cet essoufflement, plusieurs organisations expérimentent des plages horaires sans notification dédiées à la réflexion de fond.', 'Confronted with this exhaustion, several organizations are experimenting with notification-free blocks dedicated to deep thinking.'],
      ['Certes, la réactivité demeure précieuse en situation d’urgence ; pour autant, confondre vitesse de réponse et qualité d’analyse constitue un piège coûteux.', 'Admittedly responsiveness remains valuable in emergencies; even so, confusing response speed with analytical quality is a costly trap.'],
      ['Les équipes qui ont su formaliser des règles claires — écrits synthétiques, réunions brèves, droit à la déconnexion — observent une nette baisse de la fatigue cognitive.', 'Teams that managed to formalize clear rules — concise memos, brief meetings, right to disconnect — observe a marked drop in cognitive fatigue.'],
      ['Il conviendrait dès lors de mesurer la performance moins au volume d’échanges qu’à la clarté des résultats.', 'It would therefore be advisable to measure performance less by message volume than by clarity of outcomes.']
    ],
    questions: [{ prompt: 'What trap does the essay warn against?', options: ['Using email for any kind of communication', 'Confusing response speed with analytical quality', 'Writing memos that are too short', 'Taking too many lunch breaks at work'], correctIndex: 1, explanation: '“confondre vitesse de réponse et qualité d’analyse constitue un piège coûteux.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c1-3', level: 'C1', title: 'Le fleuve Saint-Laurent, artère d’un continent',
    subtitle: 'Geography, trade, and ecology in Québec', topic: 'Geography & Québec', readingTimeMin: 6,
    sentences: [
      ['Bien plus qu’une simple voie navigable reliant les Grands Lacs à l’Atlantique, le Saint-Laurent façonne depuis quatre siècles l’identité du Québec.', 'Far more than a mere shipping lane linking the Great Lakes to the Atlantic, the St. Lawrence has shaped Quebec’s identity for four centuries.'],
      ['Ses rives abritent à la fois des ports industriels majeurs, des villages agricoles historiques et des sanctuaires marins d’une rare biodiversité.', 'Its shores host major industrial ports, historic farming villages, and marine sanctuaries of rare biodiversity alike.'],
      ['Concilier la vitalité économique du transport maritime et la protection des bélugas exige une gouvernance scientifique rigoureuse.', 'Reconciling the economic vitality of maritime shipping with beluga protection requires rigorous scientific governance.'],
      ['En dépit des tensions d’usage, la réduction volontaire de la vitesse des navires dans certains couloirs a déjà produit des effets mesurables sur le bruit sous-marin.', 'Despite competing uses, voluntary ship speed reductions in certain corridors have already produced measurable effects on underwater noise.'],
      ['Le fleuve rappelle ainsi que la prospérité durable suppose d’écouter les rythmes du vivant.', 'The river thus reminds us that sustainable prosperity entails listening to the rhythms of living ecosystems.']
    ],
    questions: [{ prompt: 'What measure helped reduce underwater noise for belugas?', options: ['Closing all ports to commercial shipping traffic', 'Voluntary ship speed reductions in key corridors', 'Building underwater dams near the shore', 'Banning ferries from the river entirely'], correctIndex: 1, explanation: '“la réduction volontaire de la vitesse des navires dans certains couloirs.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c1-4', level: 'C1', title: 'La médecine préventive et la longévité en bonne santé',
    subtitle: 'Shifting focus from lifespan to healthspan', topic: 'Health & Science', readingTimeMin: 6,
    sentences: [
      ['Si l’espérance de vie a progressé de façon spectaculaire au cours du siècle écoulé, l’enjeu contemporain réside désormais dans l’espérance de vie sans incapacité.', 'While life expectancy progressed dramatically over the past century, the contemporary challenge now lies in disability-free life expectancy.'],
      ['Les études épidémiologiques convergent : le sommeil régulier, la force musculaire, la prévention cardiovasculaire et le lien social pèsent bien davantage qu’on ne l’imaginait.', 'Epidemiological studies converge: regular sleep, muscular strength, cardiovascular prevention, and social ties weigh far more heavily than once imagined.'],
      ['Pourtant, nos systèmes de santé demeurent encore majoritairement structurés autour du traitement curatif plutôt que du dépistage précoce.', 'Yet our health systems still remain predominantly structured around curative treatment rather than early screening.'],
      ['Réorienter une fraction des ressources vers l’éducation thérapeutique permettrait non seulement d’alléger la charge hospitalière, mais aussi de préserver l’autonomie des patients.', 'Redirecting a fraction of resources toward patient education would not only ease hospital burden, but also preserve patient autonomy.'],
      ['Tout bien considéré, la meilleure médecine reste celle qui accompagne les habitudes quotidiennes bien avant l’apparition des symptômes.', 'All things considered, the best medicine remains the one that guides daily habits long before symptoms appear.']
    ],
    questions: [{ prompt: 'What distinction does the essay emphasize?', options: ['Rural clinics vs. urban hospital clinics', 'Total lifespan vs. disability-free life expectancy', 'Surgery vs. pharmacy-based treatment', 'Private labs vs. public research labs'], correctIndex: 1, explanation: '“l’enjeu contemporain réside désormais dans l’espérance de vie sans incapacité.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c1-5', level: 'C1', title: 'La Nouvelle Vague et la liberté de la caméra',
    subtitle: 'How young 1960s directors transformed world cinema', topic: 'Cinema & Arts', readingTimeMin: 6,
    sentences: [
      ['À la fin des années 1950, une génération de jeunes critiques parisiens décida de quitter les studios lourds pour filmer directement dans la rue.', 'At the end of the 1950s, a generation of young Parisian critics decided to leave heavy studios to film directly in the streets.'],
      ['Avec des caméras légères et des budgets modestes, Truffaut, Godard et Agnès Varda réinventèrent le montage, la lumière naturelle et la spontanéité des dialogues.', 'With lightweight cameras and modest budgets, Truffaut, Godard, and Agnès Varda reinvented editing, natural light, and spontaneous dialogue.'],
      ['Ce qui bouleversa le public de l’époque, ce fut cette impression de saisir la vie sur le vif, sans l’artifice des décors construits.', 'What electrified audiences of the era was the impression of capturing life in the raw, without the artifice of built sets.'],
      ['Quoique leurs partis pris esthétiques aient parfois divisé la critique, leur influence irrigue encore le cinéma indépendant d’aujourd’hui.', 'Although their aesthetic stances sometimes divided critics, their influence still nourishes independent cinema today.'],
      ['La contrainte matérielle, loin de brider leur audace, en fut précisément le moteur.', 'Material constraint, far from curbing their boldness, was precisely its engine.']
    ],
    questions: [{ prompt: 'How did material constraints affect the Nouvelle Vague directors?', options: ['They stopped filming', 'They fueled their creative boldness', 'They forced studio shoots', 'They delayed releases by years'], correctIndex: 1, explanation: '“La contrainte matérielle, loin de brider leur audace, en fut précisément le moteur.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c1-6', level: 'C1', title: 'Les terroirs viticoles face au climat',
    subtitle: 'Adapting centuries-old vineyards to warmer summers', topic: 'Environment & Culture', readingTimeMin: 6,
    sentences: [
      ['De la Bourgogne à la vallée du Rhône, les vignerons observent depuis vingt ans des vendanges toujours plus précoces.', 'From Burgundy to the Rhône Valley, winemakers have observed increasingly early harvests over the past twenty years.'],
      ['Pour préserver la fraîcheur aromatique et l’équilibre des vins, certains domaines expérimentent des cépages anciens plus résistants à la sécheresse ou déplacent des parcelles vers des coteaux plus élevés.', 'To preserve aromatic freshness and balance in wines, some estates are testing drought-resistant heritage grape varieties or shifting plots to higher slopes.'],
      ['En parallèle, le travail vivant des sols et l’agroforesterie permettent de mieux retenir l’humidité lors des étés caniculaires.', 'In parallel, living soil management and agroforestry help retain moisture better during heatwave summers.'],
      ['Loin d’être figée dans la nostalgie, la tradition viticole française s’appuie sur une observation patiente de la nature.', 'Far from being frozen in nostalgia, French winemaking tradition rests on patient observation of nature.'],
      ['Savoir innover pour rester fidèle à l’esprit d’un terroir : tel est le paradoxe fécond de cette génération.', 'Knowing how to innovate in order to stay faithful to the spirit of a terroir: such is the fruitful paradox of this generation.']
    ],
    questions: [{ prompt: 'What strategy are estates using to preserve wine freshness?', options: ['Harvesting the grapes in the middle of winter', 'Testing drought-resistant heritage grapes and higher slopes', 'Eliminating oak barrels from the cellars', 'Importing water from cooler regions'], correctIndex: 1, explanation: '“des cépages anciens plus résistants à la sécheresse ou déplacent des parcelles vers des coteaux plus élevés.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c1-7', level: 'C1', title: 'La francophonie créative au XXIe siècle',
    subtitle: 'Literature, music, and innovation across continents', topic: 'Global Culture', readingTimeMin: 6,
    sentences: [
      ['Longtemps perçu principalement à travers le prisme européen, le français connaît aujourd’hui son essor le plus dynamique en Afrique subsaharienne et au Maghreb.', 'Long perceived mainly through a European lens, French is experiencing its most dynamic growth today in Sub-Saharan Africa and the Maghreb.'],
      ['Des romanciers sénégalais, ivoiriens, libanais et québécois renouvellent la langue par leurs rythmes, leurs métaphores et leurs imaginaires.', 'Senegalese, Ivorian, Lebanese, and Quebecois novelists renew the language through their rhythms, metaphors, and imaginaries.'],
      ['Cette vitalité démontre qu’une langue mondiale n’appartient jamais à un seul centre géographique.', 'This vitality demonstrates that a global language never belongs to a single geographic center.'],
      ['Bien au contraire, chaque territoire qui s’en empare l’enrichit de nuances inédites sans en rompre l’intercompréhension.', 'Quite the contrary: every territory that makes it its own enriches it with fresh nuances without breaking mutual intelligibility.'],
      ['Lire la francophonie contemporaine, c’est découvrir un archipel de voix singulières unies par un même outil.', 'Reading contemporary Francophone writing means discovering an archipelago of singular voices united by one shared instrument.']
    ],
    questions: [{ prompt: 'What central point does the essay make about the French language?', options: ['It belongs only to Paris', 'It is enriched globally by diverse Francophone territories', 'It is losing mutual intelligibility', 'It is only used in diplomacy'], correctIndex: 1, explanation: '“chaque territoire qui s’en empare l’enrichit de nuances inédites.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c1-8', level: 'C1', title: 'Le goût de la lenteur dans un monde accéléré',
    subtitle: 'Rediscovering attention through craft and walking', topic: 'Philosophy & Life', readingTimeMin: 6,
    sentences: [
      ['Nos outils numériques promettaient de nous libérer du temps ; ils semblent pourtant avoir comprimé chaque minute disponible.', 'Our digital tools promised to free up time for us; yet they seem to have compressed every available minute.'],
      ['Face à cette accélération permanente, le geste artisanal — cuisiner sans raccourci, marcher sans destination, lire un ouvrage papier — prend des allures de résistance tranquille.', 'Facing this constant acceleration, artisanal gestures — cooking without shortcuts, walking without a destination, reading a print book — take on the air of quiet resistance.'],
      ['Il ne s’agit nullement de rejeter le progrès technique, mais de choisir consciemment les moments où la lenteur devient féconde.', 'It is in no way about rejecting technological progress, but about consciously choosing the moments when slowness becomes fruitful.'],
      ['Quitte à accomplir moins de tâches en une journée, on gagne une profondeur de présence que nul algorithme ne saurait simuler.', 'Even if it means accomplishing fewer tasks in a day, one gains a depth of presence that no algorithm could simulate.'],
      ['Car au fond, ce n’est pas le temps qui nous manque le plus, mais la qualité de notre attention.', 'For deep down, it is not time we lack most, but the quality of our attention.']
    ],
    questions: [{ prompt: 'Does the author argue for rejecting technology?', options: ['Yes, by completely rejecting every new technology', 'No — consciously choosing when slowness is fruitful', 'Only on weekends and public holidays', 'Only for young people who grew up online'], correctIndex: 1, explanation: '“Il ne s’agit nullement de rejeter le progrès technique, mais de choisir consciemment...”' }]
  })
];

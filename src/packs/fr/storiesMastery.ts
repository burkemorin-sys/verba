import { Story } from '../../types';
import { makeFrStory } from './storiesHelper';

export const frenchStoriesMastery: Story[] = [
  makeFrStory({
    id: 'fr-st-c2-1', level: 'C2', title: 'L’éloge de la nuance',
    subtitle: 'Why intellectual precision matters in an era of slogans', topic: 'Rhetoric & Ideas', readingTimeMin: 6,
    sentences: [
      ['Aussi séduisante que soit la formule lapidaire, elle sacrifie presque toujours la complexité du réel sur l’autel de l’efficacité immédiate.', 'As seductive as the pithy slogan may be, it almost always sacrifices the complexity of reality on the altar of immediate impact.'],
      ['Encore faut-il se garder de confondre nuance et indécision : nuancer, ce n’est pas renoncer à trancher, c’est peser avant de juger.', 'Still, one must guard against confusing nuance with indecision: to nuance is not to refuse to decide, it is to weigh before judging.'],
      ['La langue française, par la finesse de ses connecteurs et de ses modes verbaux, offre un laboratoire privilégié pour cette discipline de l’esprit.', 'The French language, through the subtlety of its connectors and verbal moods, offers a privileged laboratory for this discipline of the mind.'],
      ['Peut-être mesure-t-on la maturité d’un débat public à sa capacité de tolérer le doute sans céder au cynisme.', 'Perhaps one measures the maturity of a public debate by its capacity to tolerate doubt without yielding to cynicism.'],
      ['Quoi qu’il en soit, penser avec justesse demeure un acte de civilité autant qu’une exigence intellectuelle.', 'Be that as it may, thinking with precision remains an act of civility as much as an intellectual standard.']
    ],
    questions: [{ prompt: 'How does the author define "nuancer"?', options: ['Avoiding every decision', 'Weighing carefully before judging', 'Speaking as softly as possible', 'Repeating slogans'], correctIndex: 1, explanation: '“nuancer, ce n’est pas renoncer à trancher, c’est peser avant de juger.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c2-2', level: 'C2', title: 'Les carnets d’un géographe',
    subtitle: 'Literary narrative in passé simple and passé antérieur', topic: 'Literature', readingTimeMin: 6,
    sentences: [
      ['À peine eut-il franchi la crête que la vallée entière se dévoila sous une lumière d’ambre.', 'Scarcely had he crossed the ridge than the entire valley unfolded beneath an amber light.'],
      ['Il sortit de sa poche un carnet usé dont les marges portaient déjà les traces de trois saisons de marche.', 'He drew from his pocket a worn notebook whose margins already bore the traces of three seasons of walking.'],
      ['Nulle carte imprimée ne saurait restituer l’odeur des pins mouillés ni la géométrie mouvante des nuages d’automne.', 'No printed map could ever capture the scent of wet pines nor the shifting geometry of autumn clouds.'],
      ['Il nota quelques lignes brèves, conscient que la mémoire trahit vite ce que l’on néglige de nommer avec exactitude.', 'He jotted down a few brief lines, aware that memory soon betrays whatever one neglects to name with exactitude.'],
      ['Puis il referma le carnet et reprit sa descente avant que la nuit ne gagnât les hameaux.', 'Then he closed the notebook and resumed his descent before nightfall overtook the hamlets.']
    ],
    questions: [{ prompt: 'Why does the geographer take brief notes on the ridge?', options: ['To sell the notebook to a local publisher', 'Because memory soon betrays what is not named accurately', 'To pass a test on regional geography', 'To draw a highway across the valley'], correctIndex: 1, explanation: '“la mémoire trahit vite ce que l’on néglige de nommer avec exactitude.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c2-3', level: 'C2', title: 'Traduire, c’est écouter deux musiques',
    subtitle: 'The subtle craft of literary translation', topic: 'Language & Arts', readingTimeMin: 6,
    sentences: [
      ['Loin de se réduire à une simple transposition lexicale, la traduction littéraire exige d’entendre le souffle, les silences et les sous-entendus d’un texte.', 'Far from boiling down to mere lexical transposition, literary translation requires hearing the breath, silences, and undercurrents of a text.'],
      ['Aussi fidèle que se veuille le traducteur, il lui faut sans cesse arbitrer entre la lettre qui fige et l’esprit qui fait vivre.', 'However faithful a translator aims to be, they must constantly arbitrate between the letter that freezes and the spirit that gives life.'],
      ['Tel mot banal dans une langue porte dans une autre une charge historique qui infléchit toute la phrase.', 'A word commonplace in one language carries in another a historical charge that tilts the entire sentence.'],
      ['C’est pourquoi les grandes œuvres méritent d’être retraduites à chaque génération, non parce que les versions anciennes auraient failli, mais parce que notre oreille change.', 'That is why great works deserve retranslation in each generation, not because earlier versions failed, but because our ear changes.'],
      ['Traduire apprend ainsi l’humilité : aucune langue n’épuise à elle seule la richesse du monde.', 'Translating thus teaches humility: no single language alone exhausts the richness of the world.']
    ],
    questions: [{ prompt: 'Why do great works merit retranslation each generation?', options: ['Earlier translators made spelling errors', 'Our cultural ear evolves over time', 'Publishers lose old files', 'Grammar rules disappear'], correctIndex: 1, explanation: '“non parce que les versions anciennes auraient failli, mais parce que notre oreille change.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c2-4', level: 'C2', title: 'L’esprit des cafés parisiens',
    subtitle: 'From Enlightenment salons to modern notebooks', topic: 'History & Culture', readingTimeMin: 6,
    sentences: [
      ['Depuis le XVIIe siècle, le café parisien occupe un espace singulier à mi-chemin entre le foyer intime et la place publique.', 'Since the 17th century, the Parisian café has occupied a singular space halfway between the intimate home and the public square.'],
      ['On y vient certes pour un expresso, mais plus encore pour le droit tacite de demeurer seul au milieu d’un murmure familier.', 'One comes certainly for an espresso, yet even more for the tacit right to remain alone amid a familiar murmur.'],
      ['Combien d’essais, de pièces et de manifestes ont pris forme sur ces minuscules guéridons de marbre, entre deux conversations saisies au vol ?', 'How many essays, plays, and manifestos took shape on those tiny marble bistro tables, between two overheard conversations?'],
      ['Si la ville change à vive allure, le rituel du comptoir et de la terrasse demeure un rempart discret contre l’isolement urbain.', 'Though the city changes at brisk speed, the ritual of counter and terrace remains a discreet bulwark against urban isolation.'],
      ['Car s’asseoir en terrasse, c’est accepter de regarder passer le monde sans chercher à le posséder.', 'For sitting on a terrace means agreeing to watch the world go by without trying to possess it.']
    ],
    questions: [{ prompt: 'What social role does the café terrace still play today?', options: ['A silent library', 'A discreet bulwark against urban isolation', 'A private office', 'A tourist museum only'], correctIndex: 1, explanation: '“un rempart discret contre l’isolement urbain.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c2-5', level: 'C2', title: 'Science et incertitude féconde',
    subtitle: 'Why rigorous doubt drives every breakthrough', topic: 'Science & Philosophy', readingTimeMin: 6,
    sentences: [
      ['Le grand public attend volontiers de la science des certitudes définitives ; or c’est précisément sa méthode de remise en question qui fonde sa solidité.', 'The general public gladly expects definitive certainties from science; yet it is precisely its method of questioning that grounds its solidity.'],
      ['Une hypothèse scientifique ne vaut pas par son prestige, mais par sa capacité à résister aux tentatives honnêtes de la réfuter.', 'A scientific hypothesis is not worth its prestige, but rather its capacity to withstand honest attempts to refute it.'],
      ['Aussi contre-intuitive que paraisse une anomalie expérimentale, c’est souvent en l’examinant sans préjugé que surgit la découverte majeure.', 'However counterintuitive an experimental anomaly may seem, it is often by examining it without prejudice that major discovery emerges.'],
      ['Communiquer la science avec intégrité implique donc d’expliquer les marges d’erreur sans pour autant nourrir le relativisme.', 'Communicating science with integrity thus entails explaining margins of error without thereby fueling relativism.'],
      ['La vérité scientifique n’est pas un dogme figé : c’est un édifice collectif sans cesse consolidé.', 'Scientific truth is not a frozen dogma: it is a collective edifice continually reinforced.']
    ],
    questions: [{ prompt: 'What gives a scientific hypothesis its true value?', options: ['Its popularity among leading scientists', 'Its ability to withstand honest attempts at refutation', 'Its simplicity alone, regardless of evidence', 'Its age and long history of acceptance'], correctIndex: 1, explanation: '“sa capacité à résister aux tentatives honnêtes de la réfuter.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c2-6', level: 'C2', title: 'Le silence des cathédrales',
    subtitle: 'Light, proportion, and acoustic craft in Gothic stone', topic: 'Architecture & Art', readingTimeMin: 6,
    sentences: [
      ['Pénétrer dans une cathédrale gothique par un après-midi d’hiver, c’est éprouver comment la pierre peut se faire lumière.', 'Entering a Gothic cathedral on a winter afternoon means experiencing how stone can turn into light.'],
      ['Grâce à la croisée d’ogives et aux arcs-boutants, les bâtisseurs du Moyen Âge libérèrent les murs pour y enchâsser d’immenses verrières colorées.', 'Through ribbed vaults and flying buttresses, medieval builders freed the walls to set immense stained-glass windows within them.'],
      ['On admire volontiers la hardiesse technique de ces chantiers étalés sur plusieurs siècles, mais leur acoustique mérite tout autant l’attention.', 'One readily admires the technical daring of these worksites spanning centuries, yet their acoustics merit just as much attention.'],
      ['Chaque pilier, chaque voûte prolonge la voix humaine et transforme le moindre chant en une architecture sonore.', 'Each pillar, each vault prolongs the human voice and transforms the slightest chant into sonic architecture.'],
      ['Rares sont les œuvres qui parviennent ainsi à unir mathématique rigoureuse et émotion immédiate.', 'Rare are the works that thus succeed in uniting rigorous mathematics with immediate emotion.']
    ],
    questions: [{ prompt: 'Which architectural innovations allowed immense stained-glass windows?', options: ['Steel beams and reinforced concrete frames', 'Ribbed vaults and flying buttresses', 'Concrete domes built over the nave', 'Wooden trusses and heavy timber roofs'], correctIndex: 1, explanation: '“Grâce à la croisée d’ogives et aux arcs-boutants.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c2-7', level: 'C2', title: 'L’humour et l’art de la litote',
    subtitle: 'Why understatement sharpens French wit', topic: 'Culture & Style', readingTimeMin: 6,
    sentences: [
      ['En français, l’exagération fait parfois sourire, mais c’est l’économie de moyens qui confère à une réplique son véritable tranchant.', 'In French, exaggeration sometimes raises a smile, yet it is economy of means that gives a remark its true edge.'],
      ['Dire d’un chef-d’œuvre qu’il « ne manque pas de mérite » ou d’un désastre qu’il « laisse quelque peu à désirer » invite l’interlocuteur à combler lui-même l’écart.', 'Saying of a masterpiece that it “is not lacking in merit” or of a disaster that it “leaves something to be desired” invites the listener to bridge the gap themselves.'],
      ['Cette complicité implicite transforme la conversation en un jeu d’intelligence où le ton compte autant que le lexique.', 'This implicit complicity transforms conversation into a game of wit where tone matters as much as vocabulary.'],
      ['Mal maîtrisée, l’ironie risque certes de paraître distante ; dosée avec bienveillance, elle allège les situations les plus tendues.', 'Poorly handled, irony admittedly risks seeming aloof; dosed with warmth, it lightens the tensest situations.'],
      ['Maîtriser une langue jusqu’à ses demi-teintes, c’est enfin pouvoir plaisanter sans avoir besoin d’expliquer sa blague.', 'Mastering a language down to its half-tones means finally being able to joke without needing to explain the punchline.']
    ],
    questions: [{ prompt: 'How does litotes (understatement) engage the listener?', options: ['By shouting the main point repeatedly', 'By inviting the listener to bridge the gap themselves', 'By using slang that only locals know', 'By repeating the same words for emphasis'], correctIndex: 1, explanation: '“invite l’interlocuteur à combler lui-même l’écart.”' }]
  }),
  makeFrStory({
    id: 'fr-st-c2-8', level: 'C2', title: 'Habiter une seconde langue',
    subtitle: 'When French stops being a subject and becomes a home', topic: 'Mastery & Reflection', readingTimeMin: 6,
    sentences: [
      ['Il arrive un matin presque imperceptible où l’on cesse de traduire mentalement chaque phrase avant de la prononcer.', 'There comes an almost imperceptible morning when one stops mentally translating every sentence before speaking it.'],
      ['Les mots viennent alors d’eux-mêmes, portés par un rythme, une intonation et des souvenirs qui n’appartiennent qu’à cette langue.', 'Words then arrive of their own accord, carried by a rhythm, an intonation, and memories belonging to that language alone.'],
      ['On découvre qu’apprendre le français ne consiste pas seulement à accumuler des règles, mais à acquérir une seconde manière d’observer le monde.', 'One discovers that learning French does not consist merely in accumulating rules, but in acquiring a second way of observing the world.'],
      ['Aussi long qu’ait pu sembler le chemin depuis le premier « bonjour », chaque détour et chaque hésitation en auront façonné la richesse.', 'However long the road may have seemed since the first “bonjour”, every detour and every hesitation will have shaped its richness.'],
      ['Désormais, la langue n’est plus un obstacle à franchir : elle est devenue un paysage que l’on habite librement.', 'From now on, the language is no longer an obstacle to cross: it has become a landscape one inhabits freely.']
    ],
    questions: [{ prompt: 'What milestone does this final story celebrate?', options: ['Passing a single quiz', 'Thinking and living directly in French without translating', 'Memorizing irregular verbs only', 'Moving permanently'], correctIndex: 1, explanation: '“on cesse de traduire mentalement chaque phrase... un paysage que l’on habite librement.”' }]
  })
];

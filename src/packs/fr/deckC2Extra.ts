import { DeckCard } from '../../types';
import { mapFrDeck, FrDeckTuple } from './deck';

const ROWS: FrDeckTuple[] = [
  [
    "fr-c2-1",
    "Aussi séduisante que paraisse cette hypothèse, elle résiste mal à l’épreuve des faits.",
    "Aussi séduisante que",
    "As appealing as this hypothesis may seem, it holds up poorly against the facts.",
    "Concessive aussi + adj + subjunctive.",
    "Concession"
  ],
  [
    "fr-c2-2",
    "Encore faut-il distinguer l’essentiel de l’accessoire avant de trancher.",
    "Encore faut-il",
    "Still, one must distinguish the essential from the incidental before deciding.",
    "Stylistic inversion.",
    "Inversion"
  ],
  [
    "fr-c2-3",
    "Peut-être aurait-il fallu consulter les riverains dès la première esquisse.",
    "aurait-il fallu",
    "Perhaps residents should have been consulted right from the initial sketch.",
    "Peut-être + inversion.",
    "Inversion"
  ],
  [
    "fr-c2-4",
    "Aussi convient-il d’aborder cette réforme avec méthode et discernement.",
    "Aussi convient-il",
    "Therefore it is advisable to approach this reform with method and discernment.",
    "Sentence-initial aussi = therefore.",
    "Inversion"
  ],
  [
    "fr-c2-5",
    "Sans doute mesure-t-on mieux aujourd’hui la portée historique de ce traité.",
    "mesure-t-on",
    "No doubt we better gauge the historical significance of this treaty today.",
    "Sans doute + inversion.",
    "Inversion"
  ],
  [
    "fr-c2-6",
    "Je crains que ce délai ne suffise pas à convaincre l’ensemble du comité.",
    "ne suffise",
    "I fear that this deadline may not suffice to convince the whole committee.",
    "Craindre que + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-c2-7",
    "Agissons avec lucidité avant qu’il ne soit trop tard.",
    "ne soit",
    "Let us act with lucidity before it is too late.",
    "Avant que + ne explétif + subjunctive.",
    "Ne Explétif"
  ],
  [
    "fr-c2-8",
    "La réalité est bien plus nuancée qu’on ne le laisse parfois entendre.",
    "ne le laisse",
    "Reality is far more nuanced than people sometimes suggest.",
    "Comparative ne explétif.",
    "Ne Explétif"
  ],
  [
    "fr-c2-9",
    "À peine eut-il franchi le seuil que l’orage éclata sur la ville.",
    "eut-il franchi",
    "Scarcely had he crossed the threshold than the storm broke over the city.",
    "Inverted passé antérieur.",
    "Passé Antérieur"
  ],
  [
    "fr-c2-10",
    "Dès qu’elle eut prononcé ces mots, un silence admiratif parcourut l’assemblée.",
    "eut prononcé",
    "As soon as she spoke those words, an admiring silence swept the assembly.",
    "Passé antérieur + passé simple.",
    "Passé Antérieur"
  ],
  [
    "fr-c2-11",
    "Lorsqu’ils eurent atteint la crête, la brume se dissipa d’un seul coup.",
    "eurent atteint",
    "When they had reached the ridge, the mist cleared all at once.",
    "Literary temporal sequence.",
    "Passé Antérieur"
  ],
  [
    "fr-c2-12",
    "Non seulement il maîtrise le dossier, mais encore il anticipe chaque objection.",
    "mais encore",
    "Not only does he master the file, but he also anticipates every objection.",
    "Elevated correlative.",
    "Rhetoric"
  ],
  [
    "fr-c2-13",
    "Loin de clore la controverse, cette publication en renouvelle profondément les termes.",
    "Loin de",
    "Far from closing the controversy, this publication deeply renews its terms.",
    "Loin de + infinitive.",
    "Rhetoric"
  ],
  [
    "fr-c2-14",
    "Il s’agit moins d’opposer rigueur et intuition que de les faire dialoguer.",
    "moins d’opposer",
    "It is less a matter of opposing rigor and intuition than of letting them converse.",
    "Dissertation framing.",
    "Philosophy"
  ],
  [
    "fr-c2-15",
    "Dans quelle mesure la langue façonne-t-elle nos catégories de pensée ?",
    "Dans quelle mesure",
    "To what extent does language shape our categories of thought?",
    "Classic French essay opener.",
    "Philosophy"
  ],
  [
    "fr-c2-16",
    "Quoi qu’il en soit, la clarté de l’argumentation l’emporte toujours sur l’emphase.",
    "Quoi qu’il en soit",
    "Be that as it may, clarity of argument always prevails over bombast.",
    "Fixed C2 idiom.",
    "Rhetoric"
  ],
  [
    "fr-c2-17",
    "Cette mesure vise à pallier le manque de spécialistes dans les zones isolées.",
    "pallier le manque",
    "This measure aims to make up for the shortage of specialists in remote areas.",
    "Pallier is directly transitive (no à!).",
    "Precision"
  ],
  [
    "fr-c2-18",
    "Il convient de ne pas confondre une conjecture brillante avec une certitude établie.",
    "conjecture",
    "One must not confuse a brilliant conjecture with an established certainty.",
    "Conjecture vs. conjoncture.",
    "Precision"
  ],
  [
    "fr-c2-19",
    "Dans une conjoncture incertaine, la prudence budgétaire s’impose naturellement.",
    "conjoncture",
    "In an uncertain economic climate, budgetary prudence naturally imposes itself.",
    "Conjoncture = current climate.",
    "Precision"
  ],
  [
    "fr-c2-20",
    "Son discours n’est pas passé inaperçu, c’est le moins qu’on puisse dire.",
    "c’est le moins qu’on puisse dire",
    "His speech did not go unnoticed, to say the least.",
    "French litotes / understatement.",
    "Litotes"
  ],
  [
    "fr-c2-21",
    "Cet auteur n’est assurément pas dénué d’ironie ni de finesse psychologique.",
    "dénué",
    "This author is certainly not devoid of irony or psychological subtlety.",
    "Litotes = very witty.",
    "Litotes"
  ],
  [
    "fr-c2-22",
    "On devine en filigrane une critique tendre de la précipitation contemporaine.",
    "en filigrane",
    "One senses beneath the surface a tender critique of contemporary haste.",
    "En filigrane = implicitly.",
    "Criticism"
  ],
  [
    "fr-c2-23",
    "C’est un parti pris esthétique audacieux qui confère au film toute sa singularité.",
    "parti pris",
    "It is a bold aesthetic stance that gives the film all its singularity.",
    "Un parti pris = deliberate stance.",
    "Criticism"
  ],
  [
    "fr-c2-24",
    "La mise en scène frappe par une sobriété qui laisse respirer chaque silence.",
    "sobriété",
    "The staging strikes with a restraint that lets every silence breathe.",
    "Arts criticism.",
    "Criticism"
  ],
  [
    "fr-c2-25",
    "Il a fallu mettre les points sur les i dès l’ouverture des pourparlers.",
    "mettre les points sur les i",
    "It was necessary to set the record straight right at the opening of talks.",
    "Idiomatic precision.",
    "Idioms"
  ],
  [
    "fr-c2-26",
    "Aussi complexe que soit ce dossier, une architecture limpide permet d’en dégager les lignes de force.",
    "lignes de force",
    "However complex this file may be, a clear structure lets one extract its main thrusts.",
    "C2 rhetoric mastery.",
    "Rhetoric"
  ],
  [
    "fr-c2-27",
    "Si brillante que soit une théorie, elle demeure stérile tant qu’elle ne se confronte pas au réel.",
    "stérile",
    "However brilliant a theory may be, it remains sterile until it confronts reality.",
    "C2 philosophy mastery.",
    "Philosophy"
  ],
  [
    "fr-c2-28",
    "Quelque séduisant que puisse paraître ce raccourci, il mènerait vite à une impasse.",
    "Quelque séduisant",
    "However tempting this shortcut may appear, it would quickly lead to a dead end.",
    "C2 concession mastery.",
    "Concession"
  ],
  [
    "fr-c2-29",
    "Tout ambitieux qu’il est, ce programme s’appuie sur un calendrier parfaitement réaliste.",
    "Tout ambitieux qu’il est",
    "Ambitious though it is, this program rests on a completely realistic schedule.",
    "C2 concession mastery.",
    "Concession"
  ],
  [
    "fr-c2-30",
    "N’eût été l’intervention décisive du médiateur, l’accord aurait capoté in extremis.",
    "N’eût été",
    "Had it not been for the mediator's decisive intervention, the deal would have collapsed at the last moment.",
    "C2 literary conditional mastery.",
    "Literary Conditional"
  ],
  [
    "fr-c2-31",
    "Dussé-je y consacrer toute la semaine, je tiens à vérifier chaque référence.",
    "Dussé-je",
    "Even if I had to devote the entire week to it, I insist on checking every reference.",
    "C2 literary subjunctive mastery.",
    "Literary Subjunctive"
  ],
  [
    "fr-c2-32",
    "Puissent ces échanges ouvrir une ère de coopération féconde et durable.",
    "Puissent",
    "May these exchanges open an era of fruitful, lasting cooperation.",
    "C2 optative subjunctive mastery.",
    "Optative Subjunctive"
  ],
  [
    "fr-c2-33",
    "Vienne l’automne, et les forêts du Saint-Laurent s’embraseront de rouge et d’or.",
    "Vienne l’automne",
    "Come autumn, and the forests of the St. Lawrence will blaze with red and gold.",
    "C2 literary style mastery.",
    "Literary Style"
  ],
  [
    "fr-c2-34",
    "Tant s’en faut que la question soit définitivement close.",
    "Tant s’en faut",
    "Far from it — the question is nowhere near definitively closed.",
    "C2 idioms mastery.",
    "Idioms"
  ],
  [
    "fr-c2-35",
    "Il s’en faut de beaucoup que tous les paramètres aient été élucidés.",
    "élucidés",
    "All parameters are far from having been elucidated.",
    "C2 academic mastery.",
    "Academic"
  ],
  [
    "fr-c2-36",
    "C’est précisément à la croisée de la contrainte et de l’audace que naissent les chefs-d’œuvre.",
    "à la croisée",
    "It is precisely at the crossroads of constraint and boldness that masterpieces are born.",
    "C2 arts mastery.",
    "Arts"
  ],
  [
    "fr-c2-37",
    "L’ironie bien tempérée désarme la solennité excessive sans blesser l’interlocuteur.",
    "solennité",
    "Well-tempered irony disarms excessive solemnity without wounding the listener.",
    "C2 style mastery.",
    "Style"
  ],
  [
    "fr-c2-38",
    "La formule lapidaire brille un instant mais supporte rarement l’épreuve d’un examen approfondi.",
    "lapidaire",
    "The pithy slogan shines for an instant yet rarely survives close scrutiny.",
    "C2 rhetoric mastery.",
    "Rhetoric"
  ],
  [
    "fr-c2-39",
    "Déconstruire un sophisme exige plus de patience que de véhémence.",
    "sophisme",
    "Dismantling a fallacy demands more patience than vehemence.",
    "C2 philosophy mastery.",
    "Philosophy"
  ],
  [
    "fr-c2-40",
    "La rigueur syllogistique ne suffit pas si les prémisses initiales sont biaisées.",
    "prémisses",
    "Syllogistic rigor is not enough if the initial premises are biased.",
    "C2 philosophy mastery.",
    "Philosophy"
  ],
  [
    "fr-c2-41",
    "L’éthique de la discussion suppose que chaque partie accepte de se laisser convaincre par le meilleur argument.",
    "éthique de la discussion",
    "Discourse ethics presupposes that each party agrees to be swayed by the better argument.",
    "C2 philosophy mastery.",
    "Philosophy"
  ],
  [
    "fr-c2-42",
    "La nuance n’est pas le refuge de la tiédeur : elle est la marque d’un esprit exigeant.",
    "tiédeur",
    "Nuance is not the refuge of lukewarmness: it is the mark of a demanding mind.",
    "C2 philosophy mastery.",
    "Philosophy"
  ],
  [
    "fr-c2-43",
    "Le doute fécond protège la science contre la tentation confortable du dogmatisme.",
    "dogmatisme",
    "Fruitful doubt shields science against the comfortable temptation of dogmatism.",
    "C2 science mastery.",
    "Science"
  ],
  [
    "fr-c2-44",
    "Une anomalie expérimentale, loin d’être un échec, annonce parfois un changement de paradigme.",
    "paradigme",
    "An experimental anomaly, far from being a failure, sometimes heralds a paradigm shift.",
    "C2 science mastery.",
    "Science"
  ],
  [
    "fr-c2-45",
    "La parcimonie explicative invite à préférer l’hypothèse la plus simple compatible avec les faits.",
    "parcimonie",
    "Explanatory parsimony invites us to prefer the simplest hypothesis compatible with the facts.",
    "C2 science mastery.",
    "Science"
  ],
  [
    "fr-c2-46",
    "La sérendipité récompense avant tout les esprits déjà préparés par une longue discipline.",
    "sérendipité",
    "Serendipity rewards above all minds already prepared by long discipline.",
    "C2 science mastery.",
    "Science"
  ],
  [
    "fr-c2-47",
    "La médecine fondée sur les preuves n’efface jamais la singularité irréductible de chaque patient.",
    "irréductible",
    "Evidence-based medicine never erases the irreducible singularity of each patient.",
    "C2 medicine mastery.",
    "Medicine"
  ],
  [
    "fr-c2-48",
    "Le discernement clinique réside dans l’art de relier un signe discret à un tableau d’ensemble.",
    "discernement",
    "Clinical discernment lies in the art of linking a subtle sign to an overall picture.",
    "C2 medicine mastery.",
    "Medicine"
  ],
  [
    "fr-c2-49",
    "La collégialité des décisions complexes renforce autant la sécurité que la sérénité des équipes.",
    "collégialité",
    "Collegiality in complex decisions strengthens both safety and team peace of mind.",
    "C2 medicine mastery.",
    "Medicine"
  ],
  [
    "fr-c2-50",
    "L’éloquence véritable fuit l’enflure et s’attache à la justesse souveraine du propos.",
    "enflure",
    "True eloquence shuns bombast and cleaves to sovereign precision of speech.",
    "C2 rhetoric mastery.",
    "Rhetoric"
  ],
  [
    "fr-c2-51",
    "L’économie de moyens confère à une prose classique sa transparence et sa durée.",
    "économie de moyens",
    "Economy of means gives classical prose its transparency and durability.",
    "C2 literature mastery.",
    "Literature"
  ],
  [
    "fr-c2-52",
    "Chaque traduction est une hospitalité offerte à une voix venue d’ailleurs.",
    "hospitalité",
    "Every translation is hospitality extended to a voice arriving from elsewhere.",
    "C2 literature mastery.",
    "Literature"
  ],
  [
    "fr-c2-53",
    "Les silences d’un texte comptent parfois autant que ce qu’il énonce explicitement.",
    "énonce",
    "The silences of a text sometimes count as much as what it states explicitly.",
    "C2 literature mastery.",
    "Literature"
  ],
  [
    "fr-c2-54",
    "Un style authentique ne s’ajoute pas à la pensée comme un vernis ; il en est la forme même.",
    "vernis",
    "Authentic style is not applied to thought like varnish; it is its very form.",
    "C2 literature mastery.",
    "Literature"
  ],
  [
    "fr-c2-55",
    "La mémoire des pierres survit aux modes pour peu qu’on sache encore en déchiffrer la grammaire.",
    "déchiffrer",
    "The memory of stone outlives fashions provided one can still decipher its grammar.",
    "C2 architecture mastery.",
    "Architecture"
  ],
  [
    "fr-c2-56",
    "La proportion harmonieuse d’une façade procure un apaisement immédiat avant même l’analyse.",
    "apaisement",
    "The harmonious proportion of a façade yields immediate calm even before analysis.",
    "C2 architecture mastery.",
    "Architecture"
  ],
  [
    "fr-c2-57",
    "Le clair-obscur dramatise l’espace tout en guidant le regard vers l’essentiel.",
    "clair-obscur",
    "Chiaroscuro dramatizes space while guiding the eye toward what matters.",
    "C2 arts mastery.",
    "Arts"
  ],
  [
    "fr-c2-58",
    "La virtuosité technique n’émeut vraiment que lorsqu’elle s’efface au service de l’interprétation.",
    "s’efface",
    "Technical virtuosity truly moves us only when it recedes in service of interpretation.",
    "C2 arts mastery.",
    "Arts"
  ],
  [
    "fr-c2-59",
    "L’improvisation réussie suppose paradoxalement une maîtrise intime des formes les plus strictes.",
    "improvisation",
    "Successful improvisation paradoxically presupposes intimate mastery of the strictest forms.",
    "C2 arts mastery.",
    "Arts"
  ],
  [
    "fr-c2-60",
    "Le patrimoine vivant se nourrit d’audace autant que de fidélité.",
    "fidélité",
    "Living heritage is nourished by boldness as much as by fidelity.",
    "C2 culture mastery.",
    "Culture"
  ],
  [
    "fr-c2-61",
    "L’humour français affectionne l’autodérision élégante et le clin d’œil littéraire.",
    "autodérision",
    "French humor is fond of elegant self-deprecation and literary winks.",
    "C2 culture mastery.",
    "Culture"
  ],
  [
    "fr-c2-62",
    "La politesse authentique n’est pas une hypocrisie codifiée, mais une attention à la dignité d’autrui.",
    "dignité",
    "Authentic politeness is not codified hypocrisy, but attentiveness to another's dignity.",
    "C2 ethics mastery.",
    "Ethics"
  ],
  [
    "fr-c2-63",
    "Le contrat social repose sur une confiance réciproque constamment entretenue.",
    "réciproque",
    "The social contract rests on a reciprocal trust continually maintained.",
    "C2 civic mastery.",
    "Civic"
  ],
  [
    "fr-c2-64",
    "La séparation des pouvoirs protège la liberté civique jusque dans les périodes de crise.",
    "liberté civique",
    "The separation of powers protects civic liberty even in periods of crisis.",
    "C2 law mastery.",
    "Law"
  ],
  [
    "fr-c2-65",
    "L’esprit de la loi éclaire toujours ce que sa lettre seule laisserait ambigu.",
    "esprit de la loi",
    "The spirit of the law always illuminates what its letter alone would leave ambiguous.",
    "C2 law mastery.",
    "Law"
  ],
  [
    "fr-c2-66",
    "La souveraineté populaire s’exerce pleinement lorsque le débat public demeure éclairé et pluraliste.",
    "pluraliste",
    "Popular sovereignty is fully exercised when public debate remains informed and pluralistic.",
    "C2 civic mastery.",
    "Civic"
  ],
  [
    "fr-c2-67",
    "La diplomatie patiente obtient souvent ce que la gesticulation bruyante compromet.",
    "gesticulation",
    "Patient diplomacy often achieves what noisy posturing jeopardizes.",
    "C2 diplomacy mastery.",
    "Diplomacy"
  ],
  [
    "fr-c2-68",
    "Un accord durable tient compte de l’honneur autant que des intérêts matériels de chaque partie.",
    "intérêts matériels",
    "A lasting agreement takes account of honor as much as each party's material interests.",
    "C2 diplomacy mastery.",
    "Diplomacy"
  ],
  [
    "fr-c2-69",
    "La prospérité sans équité finit toujours par miner ses propres fondations sociales.",
    "fondations",
    "Prosperity without fairness always ends up undermining its own social foundations.",
    "C2 economy mastery.",
    "Economy"
  ],
  [
    "fr-c2-70",
    "L’allocation judicieuse du capital suppose de distinguer la mode éphémère de la valeur pérenne.",
    "pérenne",
    "Judicious capital allocation entails distinguishing fleeting fashion from enduring value.",
    "C2 economy mastery.",
    "Economy"
  ],
  [
    "fr-c2-71",
    "La confiance monétaire est un bien immatériel d’une fragilité insoupçonnée.",
    "immatériel",
    "Monetary trust is an intangible asset of unsuspected fragility.",
    "C2 economy mastery.",
    "Economy"
  ],
  [
    "fr-c2-72",
    "Les cycles économiques rappellent que l’euphorie collective aveugle presque toujours les mêmes acteurs.",
    "euphorie",
    "Economic cycles remind us that collective euphoria almost always blinds the same actors.",
    "C2 economy mastery.",
    "Economy"
  ],
  [
    "fr-c2-73",
    "La sobriété heureuse remplace la frénésie d’accumulation par la qualité des liens et des expériences.",
    "frénésie",
    "Joyful moderation replaces the frenzy of accumulation with quality of ties and experiences.",
    "C2 society mastery.",
    "Society"
  ],
  [
    "fr-c2-74",
    "Habiter le temps présent demande aujourd’hui une forme de courage tranquille.",
    "courage tranquille",
    "Inhabiting the present moment today demands a form of quiet courage.",
    "C2 philosophy mastery.",
    "Philosophy"
  ],
  [
    "fr-c2-75",
    "La contemplation désintéressée d’un paysage restaure ce que la hâte quotidienne érode.",
    "érode",
    "Disinterested contemplation of a landscape restores what daily haste erodes.",
    "C2 philosophy mastery.",
    "Philosophy"
  ],
  [
    "fr-c2-76",
    "Il a tenu tête à l’assemblée avec un calme qui a forcé le respect de ses détracteurs.",
    "tenu tête",
    "He stood up to the assembly with a calm that commanded the respect of his detractors.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-77",
    "La direction lui a laissé carte blanche pour réinventer entièrement la programmation.",
    "carte blanche",
    "Management gave her free rein to completely reinvent the programming.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-78",
    "Mieux vaut prévenir que guérir : l’adage conserve toute son acuité en santé publique.",
    "acuité",
    "Prevention is better than cure: the adage retains all its sharpness in public health.",
    "C2 proverbs.",
    "Proverbs"
  ],
  [
    "fr-c2-79",
    "Petit à petit, l’oiseau fait son nid — telle est la loi secrète de toute maîtrise durable.",
    "fait son nid",
    "Little by little, the bird builds its nest — such is the secret law of all lasting mastery.",
    "C2 proverbs.",
    "Proverbs"
  ],
  [
    "fr-c2-80",
    "Ne vendons pas la peau de l’ours avant que la signature finale ne soit apposée.",
    "apposée",
    "Let us not count our chickens before the final signature is affixed.",
    "C2 proverbs.",
    "Proverbs"
  ],
  [
    "fr-c2-81",
    "Rien ne sert de courir ; il faut partir à point, écrivait La Fontaine avec malice.",
    "malice",
    "There is no use running; one must start on time, La Fontaine wrote with wit.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-82",
    "Ce revers apparent s’est révélé un mal pour un bien à moyen terme.",
    "mal pour un bien",
    "This apparent setback turned out to be a blessing in disguise in the medium term.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-83",
    "Il a su tirer son épingle du jeu dans une négociation pourtant très mal engagée.",
    "épingle du jeu",
    "He managed to come out ahead in a negotiation that had started very poorly.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-84",
    "Nous avons coupé la poire en deux afin que chacun reparte satisfait.",
    "poire en deux",
    "We split the difference so that everyone could leave satisfied.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-85",
    "Son analyse a mis le doigt sur la contradiction centrale du projet.",
    "mis le doigt",
    "His/her analysis put its finger on the central contradiction of the project.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-86",
    "Il est inutile de chercher midi à quatorze heures quand la cause est limpide.",
    "midi à quatorze heures",
    "There is no point overcomplicating things when the cause is crystal clear.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-87",
    "Cette réforme arrive à point nommé pour moderniser un dispositif vieillissant.",
    "à point nommé",
    "This reform arrives right on cue to modernize an aging system.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-88",
    "Il a pris le taureau par les cornes dès le premier jour de son mandat.",
    "taureau par les cornes",
    "He took the bull by the horns on the very first day of his term.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-89",
    "Gardons la tête froide : les chiffres provisoires méritent d’être recoupés.",
    "recoupés",
    "Let us keep a cool head: provisional figures deserve to be cross-checked.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-90",
    "Cette remarque tombe sous le sens dès lors qu’on examine les données brutes.",
    "tombe sous le sens",
    "This remark is plain common sense once one examines the raw data.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-91",
    "Il n’y va pas par quatre chemins lorsqu’il s’agit de défendre la qualité.",
    "quatre chemins",
    "He does not beat around the bush when it comes to defending quality.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-92",
    "Ce projet est resté lettre morte faute de volonté politique soutenue.",
    "lettre morte",
    "This project remained a dead letter for lack of sustained political will.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-93",
    "Ils ont fait table rase des habitudes anciennes pour bâtir un modèle plus agile.",
    "table rase",
    "They wiped the slate clean of old habits to build a more agile model.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-94",
    "L’orateur a pris le contrepied des idées reçues dès sa phrase d’ouverture.",
    "contrepied",
    "The speaker went straight against conventional wisdom from his opening sentence.",
    "C2 rhetoric.",
    "Rhetoric"
  ],
  [
    "fr-c2-95",
    "La discussion a tourné court dès que les chiffres réels ont été projetés.",
    "tourné court",
    "The discussion was cut short as soon as the real figures were projected.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-96",
    "Cette victoire à la Pyrrhus a coûté plus de ressources qu’elle n’en a rapporté.",
    "Pyrrhus",
    "This Pyrrhic victory cost more resources than it yielded.",
    "C2 history.",
    "History"
  ],
  [
    "fr-c2-97",
    "Nous marchons sur des œufs tant que la médiation internationale suit son cours.",
    "sur des œufs",
    "We are walking on eggshells as long as international mediation runs its course.",
    "C2 diplomacy.",
    "Diplomacy"
  ],
  [
    "fr-c2-98",
    "Ce partenariat repose sur un donnant-donnant parfaitement transparent.",
    "donnant-donnant",
    "This partnership rests on a completely transparent give-and-take.",
    "C2 business.",
    "Business"
  ],
  [
    "fr-c2-99",
    "Elle a su mener sa barque avec adresse malgré une conjoncture houleuse.",
    "houleuse",
    "She managed to steer her course skillfully despite a stormy climate.",
    "C2 idioms.",
    "Idioms"
  ],
  [
    "fr-c2-100",
    "Le dossier a pris une tournure inattendue à la suite de ce témoignage tardif.",
    "tournure",
    "The case took an unexpected turn following this late testimony.",
    "C2 law.",
    "Law"
  ],
  [
    "fr-c2-101",
    "L’acuité de son regard tranche avec la banalité des commentaires habituels.",
    "tranche avec",
    "The sharpness of his/her gaze contrasts sharply with the banality of usual commentary.",
    "C2 style.",
    "Style"
  ],
  [
    "fr-c2-102",
    "Une telle sobriété lexicale confère au récit une intensité dramatique saisissante.",
    "saisissante",
    "Such lexical restraint gives the narrative a gripping dramatic intensity.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-103",
    "L’écrivain cisèle chaque phrase jusqu’à lui donner l’évidence d’une maxime.",
    "cisèle",
    "The writer chisels each sentence until it acquires the self-evidence of a maxim.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-104",
    "La digression apparente éclaire en réalité le cœur secret du roman.",
    "digression",
    "The apparent digression actually illuminates the secret heart of the novel.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-105",
    "L’ellipse narrative invite le lecteur à devenir le complice actif de l’histoire.",
    "ellipse",
    "Narrative ellipsis invites the reader to become an active accomplice in the story.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-106",
    "La cadence ternaire donne à l’oraison classique son ampleur et son équilibre.",
    "ternaire",
    "Ternary cadence gives classical oratory its sweep and balance.",
    "C2 rhetoric.",
    "Rhetoric"
  ],
  [
    "fr-c2-107",
    "L’antithèse vigoureuse grave une idée dans la mémoire mieux qu’un long traité.",
    "antithèse",
    "Vigorous antithesis etches an idea into memory better than a long treatise.",
    "C2 rhetoric.",
    "Rhetoric"
  ],
  [
    "fr-c2-108",
    "L’euphémisme administratif adoucit parfois les mots au prix de la clarté.",
    "euphémisme",
    "Administrative euphemism sometimes softens words at the cost of clarity.",
    "C2 language.",
    "Language"
  ],
  [
    "fr-c2-109",
    "Le néologisme survit lorsqu’il comble avec grâce une véritable lacune lexicale.",
    "lacune",
    "A neologism survives when it gracefully fills a genuine lexical gap.",
    "C2 language.",
    "Language"
  ],
  [
    "fr-c2-110",
    "L’étymologie révèle des parentés souterraines entre des mots que tout semblait séparer.",
    "étymologie",
    "Etymology reveals subterranean kinships between words that seemed wholly unrelated.",
    "C2 language.",
    "Language"
  ],
  [
    "fr-c2-111",
    "La polysémie d’un mot courant témoigne de siècles d’usages métaphoriques accumulés.",
    "polysémie",
    "The polysemy of a common word testifies to centuries of accumulated metaphorical uses.",
    "C2 language.",
    "Language"
  ],
  [
    "fr-c2-112",
    "Le français juridique cultive une précision séculaire qui résiste aux approximations.",
    "approximations",
    "Legal French cultivates a centuries-old precision that resists approximation.",
    "C2 law.",
    "Law"
  ],
  [
    "fr-c2-113",
    "La présomption d’innocence constitue le pilier intangible d’une justice équitable.",
    "intangible",
    "The presumption of innocence constitutes the inviolable pillar of fair justice.",
    "C2 law.",
    "Law"
  ],
  [
    "fr-c2-114",
    "L’équité corrige parfois la rigueur mécanique d’une règle appliquée sans discernement.",
    "équité",
    "Equity sometimes corrects the mechanical rigor of a rule applied without discernment.",
    "C2 law.",
    "Law"
  ],
  [
    "fr-c2-115",
    "La subsidiarité confie chaque décision à l’échelon le plus proche des citoyens concernés.",
    "subsidiarité",
    "Subsidiarity entrusts each decision to the level closest to the citizens affected.",
    "C2 civic.",
    "Civic"
  ],
  [
    "fr-c2-116",
    "La pérennité d’une institution dépend de sa capacité à se réformer avant d’y être contrainte.",
    "contrainte",
    "An institution's longevity depends on its ability to reform before being forced to.",
    "C2 civic.",
    "Civic"
  ],
  [
    "fr-c2-117",
    "L’intérêt général ne se réduit jamais à la simple somme des intérêts particuliers.",
    "intérêt général",
    "The public interest never reduces merely to the sum of private interests.",
    "C2 philosophy.",
    "Philosophy"
  ],
  [
    "fr-c2-118",
    "La tolérance véritable suppose des convictions fermes alliées au respect de l’altérité.",
    "altérité",
    "True tolerance presupposes firm convictions paired with respect for otherness.",
    "C2 philosophy.",
    "Philosophy"
  ],
  [
    "fr-c2-119",
    "La mesure antique demeure un antidote précieux contre tous les fanatismes modernes.",
    "antidote",
    "Ancient moderation remains a precious antidote against all modern fanaticisms.",
    "C2 philosophy.",
    "Philosophy"
  ],
  [
    "fr-c2-120",
    "L’étonnement philosophique commence dès que l’on cesse de tenir le monde pour évident.",
    "étonnement",
    "Philosophical wonder begins the moment one stops taking the world for granted.",
    "C2 philosophy.",
    "Philosophy"
  ],
  [
    "fr-c2-121",
    "La lucidité sans désespoir est peut-être la forme la plus haute du courage intellectuel.",
    "lucidité",
    "Lucidity without despair is perhaps the highest form of intellectual courage.",
    "C2 philosophy.",
    "Philosophy"
  ],
  [
    "fr-c2-122",
    "La beauté d’une démonstration mathématique tient à son économie et à sa nécessité interne.",
    "démonstration",
    "The beauty of a mathematical proof lies in its economy and internal necessity.",
    "C2 science.",
    "Science"
  ],
  [
    "fr-c2-123",
    "L’expérimentation rigoureuse tranche là où l’intuition brillante risque encore de s’égarer.",
    "s’égarer",
    "Rigorous experimentation decides where brilliant intuition still risks going astray.",
    "C2 science.",
    "Science"
  ],
  [
    "fr-c2-124",
    "La modestie scientifique consiste à énoncer clairement ce que l’on sait et ce que l’on ignore.",
    "modestie",
    "Scientific modesty consists of stating clearly what we know and what we do not know.",
    "C2 science.",
    "Science"
  ],
  [
    "fr-c2-125",
    "L’horlogerie de précision illustre l’alliance patiente de la mécanique et de l’esthétique.",
    "horlogerie",
    "Fine watchmaking illustrates the patient alliance of mechanics and aesthetics.",
    "C2 craft.",
    "Craft"
  ],
  [
    "fr-c2-126",
    "La lutherie traditionnelle perpétue une connaissance intime des bois et de leur résonance.",
    "résonance",
    "Traditional violin-making perpetuates an intimate knowledge of woods and their resonance.",
    "C2 craft.",
    "Craft"
  ],
  [
    "fr-c2-127",
    "L’ébénisterie d’art révèle la noblesse cachée d’une essence locale travaillée à la main.",
    "noblesse",
    "Fine cabinetmaking reveals the hidden nobility of local timber worked by hand.",
    "C2 craft.",
    "Craft"
  ],
  [
    "fr-c2-128",
    "La typographie soignée guide l’œil sans jamais attirer l’attention sur elle-même.",
    "typographie",
    "Thoughtful typography guides the eye without ever drawing attention to itself.",
    "C2 design.",
    "Design"
  ],
  [
    "fr-c2-129",
    "L’architecture de lumière d’une bibliothèque invite naturellement au recueillement et à l’étude.",
    "recueillement",
    "The light-filled architecture of a library naturally invites quiet focus and study.",
    "C2 architecture.",
    "Architecture"
  ],
  [
    "fr-c2-130",
    "Les ponts suspendus marient la légèreté visuelle à une tension structurelle calculée au millimètre.",
    "tension",
    "Suspension bridges marry visual lightness with structural tension calculated to the millimeter.",
    "C2 architecture.",
    "Architecture"
  ],
  [
    "fr-c2-131",
    "La topographie d’un vignoble — pente, exposition, sous-sol — s’exprime jusque dans le verre.",
    "exposition",
    "The topography of a vineyard — slope, aspect, subsoil — expresses itself all the way into the glass.",
    "C2 food.",
    "Food"
  ],
  [
    "fr-c2-132",
    "Un grand fromage affiné évolue semaine après semaine comme une œuvre vivante.",
    "œuvre vivante",
    "A great aged cheese evolves week after week like a living work.",
    "C2 food.",
    "Food"
  ],
  [
    "fr-c2-133",
    "La pâtisserie française atteint son sommet lorsqu’elle équilibre croquant, acidité et légèreté.",
    "acidité",
    "French pastry reaches its peak when it balances crispness, acidity, and lightness.",
    "C2 food.",
    "Food"
  ],
  [
    "fr-c2-134",
    "L’art du bouillon longuement mijoté rappelle que la profondeur de goût exige de la patience.",
    "mijoté",
    "The art of slowly simmered broth reminds us that depth of flavor requires patience.",
    "C2 food.",
    "Food"
  ],
  [
    "fr-c2-135",
    "Les grandes randonnées alpines procurent cette clarté singulière que donne l’effort prolongé.",
    "prolongé",
    "Great alpine hikes bring that singular clarity yielded by sustained effort.",
    "C2 outdoors.",
    "Outdoors"
  ],
  [
    "fr-c2-136",
    "La haute montagne impose une attention totale où s’effacent les soucis subalternes.",
    "subalternes",
    "High mountains demand total attention in which trivial worries fade away.",
    "C2 outdoors.",
    "Outdoors"
  ],
  [
    "fr-c2-137",
    "Naviguer par gros temps enseigne l’anticipation calme plutôt que la lutte frontale.",
    "anticipation",
    "Sailing in heavy weather teaches calm anticipation rather than head-on struggle.",
    "C2 outdoors.",
    "Outdoors"
  ],
  [
    "fr-c2-138",
    "Le fleuve en crue rappelle l’humilité nécessaire face aux cycles millénaires de la nature.",
    "en crue",
    "A river in flood recalls the humility required before nature's millennia-old cycles.",
    "C2 nature.",
    "Nature"
  ],
  [
    "fr-c2-139",
    "L’aube sur la Méditerranée teinte les calanques d’une clarté presque irréelle.",
    "calanques",
    "Dawn over the Mediterranean tints the rocky inlets with an almost unreal brightness.",
    "C2 nature.",
    "Nature"
  ],
  [
    "fr-c2-140",
    "L’hiver boréal au Québec sculpte des paysages d’une pureté graphique saisissante.",
    "boréal",
    "Boreal winter in Quebec sculpts landscapes of striking graphic purity.",
    "C2 québec.",
    "Québec"
  ],
  [
    "fr-c2-141",
    "Les vieux quartiers de Québec conjuguent mémoire maritime et vitalité contemporaine.",
    "maritime",
    "The old quarters of Quebec City combine maritime memory with contemporary vitality.",
    "C2 québec.",
    "Québec"
  ],
  [
    "fr-c2-142",
    "Le bilinguisme montréalais nourrit une scène culturelle d’une créativité singulière.",
    "singulière",
    "Montreal bilingualism nourishes a cultural scene of singular creativity.",
    "C2 québec.",
    "Québec"
  ],
  [
    "fr-c2-143",
    "La Suisse romande cultive une tradition éditoriale et horlogère d’une remarquable exigence.",
    "éditoriale",
    "French-speaking Switzerland cultivates a publishing and watchmaking tradition of remarkable rigor.",
    "C2 francophonie.",
    "Francophonie"
  ],
  [
    "fr-c2-144",
    "La Belgique francophone brille par son sens de l’absurde poétique et sa convivialité.",
    "absurde",
    "French-speaking Belgium shines for its sense of poetic absurdity and warmth.",
    "C2 francophonie.",
    "Francophonie"
  ],
  [
    "fr-c2-145",
    "L’Afrique francophone invente aujourd’hui des formes littéraires, musicales et numériques inédites.",
    "inédites",
    "Francophone Africa today invents unprecedented literary, musical, and digital forms.",
    "C2 francophonie.",
    "Francophonie"
  ],
  [
    "fr-c2-146",
    "La vitalité d’une langue se mesure moins à ses décrets qu’au plaisir de ceux qui la parlent.",
    "décrets",
    "A language's vitality is measured less by decrees than by the joy of those who speak it.",
    "C2 language.",
    "Language"
  ],
  [
    "fr-c2-147",
    "Lire Montaigne aujourd’hui surprend par la fraîcheur intacte de sa conversation libre.",
    "fraîcheur",
    "Reading Montaigne today surprises with the intact freshness of his free-ranging conversation.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-148",
    "La brièveté incisive de Pascal continue d’interpeller les lecteurs quatre siècles plus tard.",
    "incisive",
    "Pascal's incisive brevity continues to challenge readers four centuries later.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-149",
    "La prose lumineuse de Camus marie la rigueur morale à la sensualité méditerranéenne.",
    "lumineuse",
    "Camus's luminous prose marries moral rigor with Mediterranean sensuality.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-150",
    "Les fables classiques dissimulent sous leur légèreté une observation impitoyable des passions humaines.",
    "impitoyable",
    "Classical fables conceal beneath their lightness a keen observation of human passions.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-151",
    "Cette nuance subtile infléchit sensiblement la portée juridique de l’alinéa.",
    "infléchit",
    "This subtle nuance noticeably shifts the legal scope of the paragraph.",
    "C2 law.",
    "Law"
  ],
  [
    "fr-c2-152",
    "Le texte gagne en densité dès qu’on élimine les adverbes redondants.",
    "redondants",
    "The text gains density as soon as redundant adverbs are cut.",
    "C2 style.",
    "Style"
  ],
  [
    "fr-c2-153",
    "L’ironie socratique feint l’ignorance afin de faire éclore la réflexion de l’interlocuteur.",
    "feint",
    "Socratic irony feigns ignorance in order to spark the listener's reflection.",
    "C2 philosophy.",
    "Philosophy"
  ],
  [
    "fr-c2-154",
    "La probité intellectuelle se reconnaît à la fidélité avec laquelle on résume la thèse adverse.",
    "probité",
    "Intellectual integrity is recognized by how faithfully one summarizes an opposing thesis.",
    "C2 ethics.",
    "Ethics"
  ],
  [
    "fr-c2-155",
    "L’émerveillement devant le quotidien préserve l’esprit de l’usure du cynisme.",
    "usure",
    "Wonder at everyday life preserves the mind from the wear of cynicism.",
    "C2 philosophy.",
    "Philosophy"
  ],
  [
    "fr-c2-156",
    "La constance silencieuse accomplit davantage que l’enthousiasme éphémère.",
    "éphémère",
    "Quiet consistency accomplishes more than fleeting enthusiasm.",
    "C2 life.",
    "Life"
  ],
  [
    "fr-c2-157",
    "Savoir se taire à propos vaut souvent autant que l’intervention la plus brillante.",
    "à propos",
    "Knowing when to stay silent is often worth as much as the most brilliant remark.",
    "C2 rhetoric.",
    "Rhetoric"
  ],
  [
    "fr-c2-158",
    "La grâce d’un geste maîtrisé dissimule des années d’apprentissage patient.",
    "dissimule",
    "The grace of a mastered gesture conceals years of patient apprenticeship.",
    "C2 craft.",
    "Craft"
  ],
  [
    "fr-c2-159",
    "Une architecture durable vieillit avec dignité parce qu’elle choisit des matériaux sincères.",
    "sincères",
    "Durable architecture ages with dignity because it chooses honest materials.",
    "C2 architecture.",
    "Architecture"
  ],
  [
    "fr-c2-160",
    "La lumière rasante de novembre révèle le relief discret des vieilles façades calcaires.",
    "rasante",
    "November's low-angled light reveals the subtle relief of old limestone façades.",
    "C2 architecture.",
    "Architecture"
  ],
  [
    "fr-c2-161",
    "Les archives familiales relient la petite histoire intime aux grands mouvements du siècle.",
    "intime",
    "Family archives link intimate personal history to the grand movements of the century.",
    "C2 history.",
    "History"
  ],
  [
    "fr-c2-162",
    "Le récit de voyage authentique s’attache moins aux monuments célèbres qu’aux rencontres imprévues.",
    "imprévues",
    "Authentic travel writing dwells less on famous monuments than on unexpected encounters.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-163",
    "La musique polyphonique démontre que plusieurs voix distinctes peuvent s’accorder sans se confondre.",
    "se confondre",
    "Polyphonic music shows that distinct voices can harmonize without merging into one.",
    "C2 arts.",
    "Arts"
  ],
  [
    "fr-c2-164",
    "La gravure sur cuivre exige une sûreté de main qui ne tolère aucune distraction.",
    "sûreté",
    "Copper engraving demands a steadiness of hand that tolerates no distraction.",
    "C2 arts.",
    "Arts"
  ],
  [
    "fr-c2-165",
    "La photographie argentique impose une lenteur réfléchie avant chaque déclenchement.",
    "argentique",
    "Film photography imposes a thoughtful slowness before every shutter release.",
    "C2 arts.",
    "Arts"
  ],
  [
    "fr-c2-166",
    "L’art du jardinier consiste à composer avec les saisons plutôt qu’à les contraindre.",
    "contraindre",
    "The gardener's art consists of composing with the seasons rather than forcing them.",
    "C2 nature.",
    "Nature"
  ],
  [
    "fr-c2-167",
    "La biodiversité des prairies alpines dépend d’un équilibre millénaire entre flore et pastoralisme.",
    "pastoralisme",
    "The biodiversity of alpine meadows depends on a millennia-old balance of flora and grazing.",
    "C2 nature.",
    "Nature"
  ],
  [
    "fr-c2-168",
    "La fonte des glaciers alpins redessine sous nos yeux la carte hydrologique de l’Europe.",
    "hydrologique",
    "The melting of alpine glaciers is redrawing Europe's hydrological map before our eyes.",
    "C2 environment.",
    "Environment"
  ],
  [
    "fr-c2-169",
    "L’économie circulaire repense chaque objet dès sa conception afin d’en prolonger la vie.",
    "circulaire",
    "The circular economy rethinks every object from design onward to extend its lifespan.",
    "C2 environment.",
    "Environment"
  ],
  [
    "fr-c2-170",
    "La sobriété matérielle libère des ressources pour la culture, la science et la solidarité.",
    "solidarité",
    "Material moderation frees resources for culture, science, and solidarity.",
    "C2 society.",
    "Society"
  ],
  [
    "fr-c2-171",
    "L’hospitalité des bibliothèques publiques incarne l’idéal démocratique du savoir partagé.",
    "incarne",
    "The hospitality of public libraries embodies the democratic ideal of shared knowledge.",
    "C2 civic.",
    "Civic"
  ],
  [
    "fr-c2-172",
    "La curiosité désintéressée demeure la source la plus féconde de la recherche fondamentale.",
    "fondamentale",
    "Disinterested curiosity remains the most fruitful source of basic research.",
    "C2 science.",
    "Science"
  ],
  [
    "fr-c2-173",
    "Les découvertes fortuites supposent un regard exercé capable de reconnaître l’inattendu.",
    "fortuites",
    "Fortuitous discoveries presuppose a trained eye capable of recognizing the unexpected.",
    "C2 science.",
    "Science"
  ],
  [
    "fr-c2-174",
    "La précision d’un diagnostic repose autant sur l’écoute du patient que sur la technologie.",
    "technologie",
    "Diagnostic accuracy rests as much on listening to the patient as on technology.",
    "C2 medicine.",
    "Medicine"
  ],
  [
    "fr-c2-175",
    "L’humanisme médical rappelle que derrière chaque cliché se tient une histoire singulière.",
    "cliché",
    "Medical humanism reminds us that behind every scan stands a singular human story.",
    "C2 medicine.",
    "Medicine"
  ],
  [
    "fr-c2-176",
    "La transmission entre pairs entretient la flamme exigeante de chaque métier de soin.",
    "pairs",
    "Peer-to-peer transmission keeps alive the demanding flame of every caring profession.",
    "C2 medicine.",
    "Medicine"
  ],
  [
    "fr-c2-177",
    "L’algorithme le plus sophistiqué demeure un outil dont la responsabilité incombe toujours à l’humain.",
    "incombe",
    "Even the most sophisticated algorithm remains a tool whose responsibility always rests with humans.",
    "C2 ethics.",
    "Ethics"
  ],
  [
    "fr-c2-178",
    "La clarté du code, comme celle d’un essai, reflète le respect dû à ceux qui le liront demain.",
    "reflète",
    "Clarity of code, like that of an essay, reflects respect for those who will read it tomorrow.",
    "C2 tech.",
    "Tech"
  ],
  [
    "fr-c2-179",
    "La sobriété d’un outil bien conçu efface la complexité technique au profit du geste naturel.",
    "geste naturel",
    "The restraint of a well-designed tool erases technical complexity in favor of natural motion.",
    "C2 design.",
    "Design"
  ],
  [
    "fr-c2-180",
    "Les meilleures interfaces respectent l’attention de l’utilisateur au lieu de la capter à tout prix.",
    "capter",
    "The best interfaces respect the user's attention instead of capturing it at any cost.",
    "C2 design.",
    "Design"
  ],
  [
    "fr-c2-181",
    "L’écoute profonde reste la forme la plus rare et la plus généreuse de la présence.",
    "écoute profonde",
    "Deep listening remains the rarest and most generous form of presence.",
    "C2 people.",
    "People"
  ],
  [
    "fr-c2-182",
    "La parole mesurée apaise les tensions là où l’emportement les envenime.",
    "envenime",
    "Measured speech calms tensions where outbursts inflame them.",
    "C2 communication.",
    "Communication"
  ],
  [
    "fr-c2-183",
    "La loyauté envers ses proches s’exprime autant par la sincérité que par la constance.",
    "loyauté",
    "Loyalty toward loved ones is expressed through candor as much as constancy.",
    "C2 people.",
    "People"
  ],
  [
    "fr-c2-184",
    "L’amitié véritable résiste à l’éloignement et reprend son fil comme si la veille n’était qu’hier.",
    "éloignement",
    "True friendship withstands distance and picks up its thread as if time had barely passed.",
    "C2 people.",
    "People"
  ],
  [
    "fr-c2-185",
    "Élever une famille nombreuse développe un sens aigu de l’organisation, de l’humour et de la grâce.",
    "sens aigu",
    "Raising a large family develops a keen sense of organization, humor, and grace.",
    "C2 family.",
    "Family"
  ],
  [
    "fr-c2-186",
    "Les repas partagés sans hâte tissent les souvenirs les plus tenaces de l’enfance.",
    "tenaces",
    "Unhurried shared meals weave the most enduring memories of childhood.",
    "C2 family.",
    "Family"
  ],
  [
    "fr-c2-187",
    "Apprendre ensemble à tout âge montre aux enfants que la curiosité ne connaît pas de limite.",
    "ne connaît pas de limite",
    "Learning together at any age shows children that curiosity knows no bounds.",
    "C2 family.",
    "Family"
  ],
  [
    "fr-c2-188",
    "Voyager en parlant la langue du pays transforme chaque seuil franchi en accueil.",
    "seuil",
    "Traveling while speaking the country's language turns every crossed threshold into a welcome.",
    "C2 travel.",
    "Travel"
  ],
  [
    "fr-c2-189",
    "Le train qui longe la côte au crépuscule offre un théâtre mouvant toujours renouvelé.",
    "crépuscule",
    "The train hugging the coast at dusk offers an ever-renewed moving theater.",
    "C2 travel.",
    "Travel"
  ],
  [
    "fr-c2-190",
    "S’arrêter dans un village hors des itinéraires balisés réserve souvent les plus belles surprises.",
    "balisés",
    "Stopping in a village off the beaten path often holds the finest surprises.",
    "C2 travel.",
    "Travel"
  ],
  [
    "fr-c2-191",
    "La clarté du matin en Provence rend presque palpable le relief des collines lointaines.",
    "palpable",
    "Morning clarity in Provence makes the contours of distant hills almost tangible.",
    "C2 nature.",
    "Nature"
  ],
  [
    "fr-c2-192",
    "Le vent d’automne sur le Saint-Laurent porte déjà la promesse cristalline de l’hiver.",
    "cristalline",
    "Autumn wind on the St. Lawrence already carries the crystalline promise of winter.",
    "C2 québec.",
    "Québec"
  ],
  [
    "fr-c2-193",
    "La pierre dorée du Beaujolais s’illumine d’une chaleur singulière dès le moindre rayon.",
    "rayon",
    "The golden stone of Beaujolais glows with a singular warmth at the slightest sunbeam.",
    "C2 geography.",
    "Geography"
  ],
  [
    "fr-c2-194",
    "Les remparts de Saint-Malo défient depuis des siècles les assauts salés de la Manche.",
    "assauts",
    "The ramparts of Saint-Malo have defied the salty onslaughts of the Channel for centuries.",
    "C2 history.",
    "History"
  ],
  [
    "fr-c2-195",
    "Les quais de la Seine à l’aube appartiennent aux bouquinistes, aux coureurs et aux rêveurs.",
    "bouquinistes",
    "The banks of the Seine at dawn belong to riverside booksellers, runners, and dreamers.",
    "C2 culture.",
    "Culture"
  ],
  [
    "fr-c2-196",
    "La francophonie demeure un espace vivant où dialoguent mémoire ancienne et audace contemporaine.",
    "audace",
    "The Francophone world remains a living space where ancient memory and contemporary boldness converse.",
    "C2 francophonie.",
    "Francophonie"
  ],
  [
    "fr-c2-197",
    "Penser directement en français marque l’aboutissement heureux d’un long compagnonnage.",
    "compagnonnage",
    "Thinking directly in French marks the happy culmination of a long companionship.",
    "C2 learning.",
    "Learning"
  ],
  [
    "fr-c2-198",
    "Chaque nuance désormais saisie enrichit votre lecture, votre parole et votre regard sur le monde.",
    "saisie",
    "Every nuance now grasped enriches your reading, your speech, and your outlook on the world.",
    "C2 learning.",
    "Learning"
  ],
  [
    "fr-c2-199",
    "La maîtrise d’une langue n’est jamais un point final : c’est une porte grande ouverte.",
    "point final",
    "Mastery of a language is never a full stop: it is a wide-open door.",
    "C2 mastery.",
    "Mastery"
  ],
  [
    "fr-c2-200",
    "Bravo pour ce parcours exemplaire du premier « bonjour » jusqu’à la pleine maîtrise du français !",
    "exemplaire",
    "Bravo on this exemplary journey from your first 'bonjour' to full mastery of French!",
    "C2 mastery.",
    "Mastery"
  ],
  [
    "fr-c2-201",
    "Cette réserve formulée avec tact n’enlève rien à la portée de l’hommage.",
    "tact",
    "This tactfully phrased reservation takes nothing away from the tribute's force.",
    "C2 diplomacy.",
    "Diplomacy"
  ],
  [
    "fr-c2-202",
    "Il a su ménager les susceptibilités tout en maintenant intacte son exigence.",
    "susceptibilités",
    "He managed to handle sensitivities gently while keeping his standard intact.",
    "C2 diplomacy.",
    "Diplomacy"
  ],
  [
    "fr-c2-203",
    "La concision souveraine d’un aphorisme tient à ce qu’il laisse deviner.",
    "aphorisme",
    "The sovereign concision of an aphorism lies in what it leaves to be surmised.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-204",
    "L’analyse fine distingue toujours l’accessoire bruyant du facteur déterminant.",
    "déterminant",
    "Fine analysis always distinguishes noisy incidentals from the decisive factor.",
    "C2 rhetoric.",
    "Rhetoric"
  ],
  [
    "fr-c2-205",
    "Le recul historique dissipe bien des emballements qui semblaient irrésistibles sur l’instant.",
    "emballements",
    "Historical perspective dispels many crazes that seemed irresistible at the time.",
    "C2 history.",
    "History"
  ],
  [
    "fr-c2-206",
    "La continuité d’un style n’empêche nullement son renouvellement discret au fil des œuvres.",
    "renouvellement",
    "Continuity of style in no way prevents its quiet renewal across works.",
    "C2 arts.",
    "Arts"
  ],
  [
    "fr-c2-207",
    "L’harmonie d’une place ancienne résulte souvent d’un dialogue patient entre plusieurs siècles.",
    "dialogue patient",
    "The harmony of an old square often results from a patient dialogue across centuries.",
    "C2 architecture.",
    "Architecture"
  ],
  [
    "fr-c2-208",
    "Le goût véritable se reconnaît à son indifférence sereine aux effets de mode.",
    "indifférence",
    "True taste is recognized by its calm indifference to passing fads.",
    "C2 culture.",
    "Culture"
  ],
  [
    "fr-c2-209",
    "La sobriété d’une table bien dressée met d’autant mieux en valeur la générosité du repas.",
    "sobriété",
    "The restraint of a well-set table highlights the generosity of the meal all the better.",
    "C2 food.",
    "Food"
  ],
  [
    "fr-c2-210",
    "L’exactitude d’un souvenir compte parfois moins que la lumière intérieure qu’il conserve.",
    "lumière intérieure",
    "The exactness of a memory sometimes matters less than the inner light it preserves.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-211",
    "Une synthèse limpide éclaire immédiatement les choix stratégiques qui s’offrent au conseil.",
    "limpide",
    "A crystal-clear synthesis immediately illuminates the strategic choices before the board.",
    "C2 work.",
    "Work"
  ],
  [
    "fr-c2-212",
    "La maîtrise du silence dans un débat témoigne d’une assurance qui n’a nul besoin de hausser le ton.",
    "hausser le ton",
    "Mastery of silence in a debate reflects a poise that has no need to raise its voice.",
    "C2 rhetoric.",
    "Rhetoric"
  ],
  [
    "fr-c2-213",
    "La curiosité méthodique transforme un obstacle technique en occasion d’approfondissement.",
    "approfondissement",
    "Methodical curiosity turns a technical obstacle into an occasion for deeper insight.",
    "C2 science.",
    "Science"
  ],
  [
    "fr-c2-214",
    "L’exigence éthique ne se négocie pas au gré des circonstances passagères.",
    "au gré des",
    "Ethical standards are not negotiated at the whim of passing circumstances.",
    "C2 ethics.",
    "Ethics"
  ],
  [
    "fr-c2-215",
    "La rigueur d’un protocole n’exclut jamais l’attention humaine portée à chaque personne.",
    "attention humaine",
    "The rigor of a protocol never excludes human attentiveness to each person.",
    "C2 medicine.",
    "Medicine"
  ],
  [
    "fr-c2-216",
    "Le dialogue intergénérationnel préserve la mémoire vive sans figer l’avenir.",
    "mémoire vive",
    "Intergenerational dialogue preserves living memory without freezing the future.",
    "C2 society.",
    "Society"
  ],
  [
    "fr-c2-217",
    "L’élégance morale consiste à tenir ses promesses même lorsque nul ne les rappelle.",
    "élégance morale",
    "Moral elegance consists of keeping one's promises even when no one reminds you.",
    "C2 ethics.",
    "Ethics"
  ],
  [
    "fr-c2-218",
    "La clarté d’un horizon dégagé invite naturellement à prendre de la hauteur.",
    "prendre de la hauteur",
    "The clarity of an open horizon naturally invites stepping back for perspective.",
    "C2 nature.",
    "Nature"
  ],
  [
    "fr-c2-219",
    "Les grandes œuvres musicales se renouvellent à chaque écoute selon l’âge où on les retrouve.",
    "à chaque écoute",
    "Great musical works renew themselves on every listen depending on the age at which we return to them.",
    "C2 arts.",
    "Arts"
  ],
  [
    "fr-c2-220",
    "La langue devient alors non plus un code appris, mais une seconde respiration.",
    "respiration",
    "Language then becomes no longer a learned code, but a second breath.",
    "C2 mastery.",
    "Mastery"
  ],
  [
    "fr-c2-221",
    "Aussi lointain qu’ait paru le niveau C2 au premier jour, vous y évoluez désormais avec aisance.",
    "évoluez",
    "However distant level C2 seemed on day one, you now move through it with ease.",
    "C2 mastery.",
    "Mastery"
  ],
  [
    "fr-c2-222",
    "La finesse grammaticale libère l’expression au lieu de la contraindre.",
    "libère",
    "Grammatical finesse liberates expression instead of constraining it.",
    "C2 language.",
    "Language"
  ],
  [
    "fr-c2-223",
    "Chaque idiome porte en lui une musique irréductible qui mérite d’être savourée.",
    "idiome",
    "Each language carries within it an irreducible music worthy of being savored.",
    "C2 language.",
    "Language"
  ],
  [
    "fr-c2-224",
    "Savoir passer d’un registre familier à une prose soutenue ouvre toutes les portes de la francophonie.",
    "soutenue",
    "Knowing how to shift from casual speech to elevated prose opens every door in the Francophone world.",
    "C2 style.",
    "Style"
  ],
  [
    "fr-c2-225",
    "Les nuances de temps verbaux sculptent la chronologie d’un récit avec une précision d’orfèvre.",
    "orfèvre",
    "Verb-tense nuances sculpt a narrative's chronology with a goldsmith's precision.",
    "C2 grammar.",
    "Grammar"
  ],
  [
    "fr-c2-226",
    "Le subjonctif exprime toute la richesse du souhait, du doute et de la subjectivité humaine.",
    "subjectivité",
    "The subjunctive expresses all the richness of wish, doubt, and human subjectivity.",
    "C2 grammar.",
    "Grammar"
  ],
  [
    "fr-c2-227",
    "Le conditionnel polit les échanges professionnels et ouvre l’espace fécond de l’hypothèse.",
    "hypothèse",
    "The conditional polishes professional exchanges and opens the fertile space of hypothesis.",
    "C2 grammar.",
    "Grammar"
  ],
  [
    "fr-c2-228",
    "L’inversion élégante rythme la prose d’idées comme un point d’orgue discret.",
    "point d’orgue",
    "Elegant inversion gives rhythm to intellectual prose like a subtle fermata.",
    "C2 grammar.",
    "Grammar"
  ],
  [
    "fr-c2-229",
    "Le gérondif condense avec grâce deux mouvements simultanés en une seule coulée.",
    "coulée",
    "The gerund gracefully condenses two simultaneous movements into one fluid sweep.",
    "C2 grammar.",
    "Grammar"
  ],
  [
    "fr-c2-230",
    "La litote dit moins pour laisser résonner davantage dans l’esprit de l’auditeur.",
    "résonner",
    "Litotes says less so that more may resonate in the listener's mind.",
    "C2 rhetoric.",
    "Rhetoric"
  ],
  [
    "fr-c2-231",
    "La métaphore juste éclaire d’un seul trait ce qu’une définition abstraite peinerait à rendre.",
    "peinerait",
    "An apt metaphor illuminates in a single stroke what an abstract definition would struggle to convey.",
    "C2 literature.",
    "Literature"
  ],
  [
    "fr-c2-232",
    "La ponctuation respire avec la pensée et en révèle l’architecture secrète.",
    "ponctuation",
    "Punctuation breathes with thought and reveals its secret architecture.",
    "C2 style.",
    "Style"
  ],
  [
    "fr-c2-233",
    "Un paragraphe équilibré progresse d’une idée maîtresse vers une ouverture mesurée.",
    "idée maîtresse",
    "A balanced paragraph progresses from a guiding idea toward a measured opening.",
    "C2 style.",
    "Style"
  ],
  [
    "fr-c2-234",
    "La relecture attentive à voix haute débusque immédiatement les lourdeurs involontaires.",
    "débusque",
    "Careful proofreading aloud immediately flushes out unintended clumsiness.",
    "C2 style.",
    "Style"
  ],
  [
    "fr-c2-235",
    "L’art de la synthèse consiste à conserver la substance tout en allégeant le trait.",
    "substance",
    "The art of synthesis consists of keeping the substance while lightening the stroke.",
    "C2 work.",
    "Work"
  ],
  [
    "fr-c2-236",
    "La courtoisie intellectuelle élève le niveau de toute discussion collective.",
    "élève",
    "Intellectual courtesy raises the caliber of every collective discussion.",
    "C2 rhetoric.",
    "Rhetoric"
  ],
  [
    "fr-c2-237",
    "Une conviction solide n’a jamais besoin de caricaturer l’argument qu’elle réfute.",
    "caricaturer",
    "A solid conviction never needs to caricature the argument it refutes.",
    "C2 rhetoric.",
    "Rhetoric"
  ],
  [
    "fr-c2-238",
    "Le sens de la mesure demeure la boussole la plus fiable dans les décisions délicates.",
    "boussole",
    "A sense of proportion remains the most reliable compass in delicate decisions.",
    "C2 ethics.",
    "Ethics"
  ],
  [
    "fr-c2-239",
    "La persévérance tranquille vient à bout des apprentissages les plus ambitieux.",
    "vient à bout",
    "Quiet perseverance masters even the most ambitious undertakings.",
    "C2 learning.",
    "Learning"
  ],
  [
    "fr-c2-240",
    "La curiosité ouverte transforme chaque rencontre en fenêtre sur une autre sensibilité.",
    "sensibilité",
    "Open curiosity turns every encounter into a window onto another sensibility.",
    "C2 people.",
    "People"
  ],
  [
    "fr-c2-241",
    "Le plaisir de lire dans le texte original récompense au centuple chaque heure d’étude.",
    "au centuple",
    "The pleasure of reading in the original rewards every hour of study a hundredfold.",
    "C2 reading.",
    "Reading"
  ],
  [
    "fr-c2-242",
    "La culture générale relie les savoirs épars en un paysage cohérent et vivant.",
    "épars",
    "Broad cultural literacy links scattered knowledge into a coherent, living landscape.",
    "C2 education.",
    "Education"
  ],
  [
    "fr-c2-243",
    "L’humilité devant l’immensité d’une langue nourrit l’envie d’apprendre toute sa vie.",
    "immensité",
    "Humility before the vastness of a language fuels a lifelong desire to learn.",
    "C2 learning.",
    "Learning"
  ],
  [
    "fr-c2-244",
    "Les voyages lents laissent aux lieux le temps de révéler leur rythme véritable.",
    "rythme véritable",
    "Slow travel gives places time to reveal their true rhythm.",
    "C2 travel.",
    "Travel"
  ],
  [
    "fr-c2-245",
    "La mémoire gustative d’un terroir demeure longtemps après le retour chez soi.",
    "gustative",
    "The flavor memory of a region lingers long after returning home.",
    "C2 food.",
    "Food"
  ],
  [
    "fr-c2-246",
    "La lumière d’un matin clair sur la Seine résume à elle seule la grâce de Paris.",
    "résume",
    "The light of a clear morning on the Seine sums up Paris's grace all by itself.",
    "C2 culture.",
    "Culture"
  ],
  [
    "fr-c2-247",
    "Le parfum des érables au printemps évoque aussitôt la chaleur des cabanes québécoises.",
    "évoque",
    "The scent of maples in spring immediately evokes the warmth of Quebec sugar shacks.",
    "C2 québec.",
    "Québec"
  ],
  [
    "fr-c2-248",
    "La diversité des voix francophones fait du français une langue résolument tournée vers demain.",
    "résolument",
    "The diversity of Francophone voices makes French a language resolutely turned toward tomorrow.",
    "C2 francophonie.",
    "Francophonie"
  ],
  [
    "fr-c2-249",
    "Continuez de lire, d’écouter et de converser : le français vous appartient désormais pleinement.",
    "appartient",
    "Keep reading, listening, and conversing: French now fully belongs to you.",
    "C2 mastery.",
    "Mastery"
  ],
  [
    "fr-c2-250",
    "En route vers de nouvelles découvertes, avec toute la richesse du français en partage !",
    "en partage",
    "Onward to new discoveries, with all the richness of French to share!",
    "C2 mastery.",
    "Mastery"
  ]
];

export const frDeckC2Extra: DeckCard[] = mapFrDeck('C2', 'advanced', ROWS);

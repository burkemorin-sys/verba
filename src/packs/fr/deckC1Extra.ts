import { DeckCard } from '../../types';
import { mapFrDeck, FrDeckTuple } from './deck';

const ROWS: FrDeckTuple[] = [
  [
    "fr-c1-1",
    "Force est de constater que cette réforme suscite autant d’espoirs que de réserves.",
    "Force est de constater",
    "One must acknowledge that this reform sparks as much hope as reservations.",
    "C1 rhetorical opener.",
    "Rhetoric"
  ],
  [
    "fr-c1-2",
    "Quelle que soit votre décision, l’équipe vous accompagnera dans sa mise en œuvre.",
    "Quelle que soit",
    "Whatever your decision may be, the team will support you in implementing it.",
    "Feminine singular agreement: quelle que soit.",
    "Concession"
  ],
  [
    "fr-c1-3",
    "Quels que soient les obstacles rencontrés, nous maintiendrons ce niveau d’exigence.",
    "Quels que soient",
    "Whatever obstacles are encountered, we will maintain this standard.",
    "Masculine plural agreement: quels que soient.",
    "Concession"
  ],
  [
    "fr-c1-4",
    "Quoi qu’il en dise, cette étude repose sur des données solides.",
    "Quoi qu’il en dise",
    "Whatever he may say, this study rests on solid data.",
    "Quoi que + subjunctive.",
    "Concession"
  ],
  [
    "fr-c1-5",
    "Certes, ce modèle réduit les délais ; pour autant, il exige un contrôle strict.",
    "Certes",
    "Admittedly this model shortens timelines; even so, it demands strict oversight.",
    "Dialectic concession.",
    "Argumentation"
  ],
  [
    "fr-c1-6",
    "Il conviendrait de nuancer cette conclusion avant toute publication officielle.",
    "Il conviendrait de",
    "It would be advisable to nuance this conclusion before any official publication.",
    "Diplomatic conditional.",
    "Diplomacy"
  ],
  [
    "fr-c1-7",
    "Suite à la mise en place de ce protocole, le taux d’erreur a chuté de moitié.",
    "mise en place",
    "Following the implementation of this protocol, the error rate dropped by half.",
    "Nominalization.",
    "Nominalization"
  ],
  [
    "fr-c1-8",
    "En raison de la hausse des coûts, plusieurs chantiers ont été rééchelonnés.",
    "En raison de",
    "Owing to rising costs, several projects were rescheduled.",
    "Nominalized cause.",
    "Nominalization"
  ],
  [
    "fr-c1-9",
    "Nous avons fait vérifier l’ensemble des comptes par un cabinet indépendant.",
    "fait vérifier",
    "We had the entire set of accounts audited by an independent firm.",
    "Causative faire + infinitive.",
    "Causatives"
  ],
  [
    "fr-c1-10",
    "Elle s’est fait comprendre sans difficulté malgré la complexité technique.",
    "s’est fait comprendre",
    "She made herself understood without difficulty despite the technical complexity.",
    "Invariable fait in se faire + inf.",
    "Causatives"
  ],
  [
    "fr-c1-11",
    "Grâce à son sang-froid, il a su désamorcer la crise dès les premières heures.",
    "a su",
    "Thanks to his composure, he managed to defuse the crisis from the very first hours.",
    "Savoir + inf. = managed to.",
    "C1 Verbs"
  ],
  [
    "fr-c1-12",
    "La porte s’ouvrit lentement et un silence attentif s’installa dans la salle.",
    "s’ouvrit",
    "The door slowly opened and an attentive silence settled over the room.",
    "Literary passé simple.",
    "Passé Simple"
  ],
  [
    "fr-c1-13",
    "Ce fut sans doute le moment le plus marquant de toute sa carrière.",
    "Ce fut",
    "That was undoubtedly the most defining moment of his/her entire career.",
    "Passé simple of être.",
    "Passé Simple"
  ],
  [
    "fr-c1-14",
    "Ils partirent à l’aube avant que la brume ne se dissipât sur la vallée.",
    "partirent",
    "They set off at dawn before the mist lifted over the valley.",
    "Passé simple (ils).",
    "Passé Simple"
  ],
  [
    "fr-c1-15",
    "Dès qu’il eut refermé le dossier, il sut quelle orientation choisir.",
    "sut",
    "As soon as he had closed the file, he knew which direction to choose.",
    "Savoir in passé simple.",
    "Passé Simple"
  ],
  [
    "fr-c1-16",
    "Les arguments qu’elle a avancés se sont révélés particulièrement convaincants.",
    "convaincants",
    "The arguments she put forward proved particularly convincing.",
    "Adjectif verbal (-cant) vs participle (-quant).",
    "Participles"
  ],
  [
    "fr-c1-17",
    "Les chiffres de l’année précédente servent de base à notre comparaison.",
    "précédente",
    "The previous year's figures serve as the basis for our comparison.",
    "Adjectif verbal (-ent) vs participle (-ant).",
    "Participles"
  ],
  [
    "fr-c1-18",
    "Elles se sont écrit pendant vingt ans sans jamais cesser de s’inspirer.",
    "se sont écrit",
    "They wrote to each other for twenty years without ever ceasing to inspire one another.",
    "Indirect reflexive → invariable participle.",
    "Reflexive Agreement"
  ],
  [
    "fr-c1-19",
    "Elles se sont reconnues immédiatement malgré trente années d’absence.",
    "se sont reconnues",
    "They recognized each other immediately despite thirty years apart.",
    "Direct reflexive → agrees (+es).",
    "Reflexive Agreement"
  ],
  [
    "fr-c1-20",
    "Elle s’est rendu compte trop tard de l’ambiguïté de sa formulation.",
    "s’est rendu compte",
    "She realized too late the ambiguity of her wording.",
    "Rendu is always invariable in se rendre compte.",
    "Reflexive Agreement"
  ],
  [
    "fr-c1-21",
    "Un dépistage précoce améliore considérablement le pronostic à long terme.",
    "dépistage",
    "Early screening considerably improves the long-term prognosis.",
    "Clinical French.",
    "Medicine"
  ],
  [
    "fr-c1-22",
    "La prise en charge multidisciplinaire optimise le rétablissement du patient.",
    "prise en charge",
    "Multidisciplinary care optimizes the patient's recovery.",
    "Healthcare staple.",
    "Medicine"
  ],
  [
    "fr-c1-23",
    "L’examen d’imagerie n’a décelé aucune lésion évolutive.",
    "décelé",
    "The imaging study detected no evolving lesion.",
    "Déceler = detect.",
    "Medicine"
  ],
  [
    "fr-c1-24",
    "Il s’efforce de rester parfaitement impartial face aux pressions extérieures.",
    "s’efforce de",
    "He strives to remain completely impartial in the face of outside pressures.",
    "S’efforcer de + inf.",
    "Prepositions"
  ],
  [
    "fr-c1-25",
    "Nous sommes parvenus à dégager un consensus durable après trois séances.",
    "parvenus à",
    "We managed to reach a lasting consensus after three sessions.",
    "Parvenir à + inf.",
    "Prepositions"
  ],
  [
    "fr-c1-26",
    "Il a fini par renoncer à une piste pourtant séduisante au départ.",
    "renoncer à",
    "He ended up giving up on an avenue that had seemed appealing at first.",
    "Renoncer à.",
    "Prepositions"
  ],
  [
    "fr-c1-27",
    "Plutôt que de se contenter d’un compromis mou, ils ont repensé le modèle.",
    "se contenter d’",
    "Rather than settling for a weak compromise, they redesigned the model.",
    "Se contenter de.",
    "Prepositions"
  ],
  [
    "fr-c1-28",
    "En Suisse romande, on emploie couramment septante, huitante et nonante.",
    "septante",
    "In French-speaking Switzerland, people routinely use septante, huitante, and nonante.",
    "Francophonie.",
    "Francophonie"
  ],
  [
    "fr-c1-29",
    "Au Québec, on aime prendre le temps de jaser autour d’un bon café filtre.",
    "jaser",
    "In Quebec, people love taking time to chat over a good drip coffee.",
    "Québec vocabulary.",
    "Francophonie"
  ],
  [
    "fr-c1-30",
    "Savoir moduler son registre selon l’interlocuteur signe une maîtrise réelle.",
    "registre",
    "Knowing how to modulate one's register to the listener signals real mastery.",
    "Register awareness.",
    "Style"
  ],
  [
    "fr-c1-31",
    "En dépit d’un calendrier serré, l’équipe a livré une analyse irréprochable.",
    "en",
    "Despite a tight schedule, the team delivered an impeccable analysis.",
    "Elevated C1 expression: en dépit de.",
    "Concession"
  ],
  [
    "fr-c1-32",
    "Il faut juger cette politique à l’aune de ses résultats concrets sur le terrain.",
    "à l’aune de",
    "This policy must be judged by the yardstick of its concrete results on the ground.",
    "Elevated C1 expression: à l’aune de.",
    "Idioms"
  ],
  [
    "fr-c1-33",
    "Ces garanties sont de nature à rassurer l’ensemble des partenaires.",
    "de nature à",
    "These guarantees are such as to reassure all partners.",
    "Elevated C1 expression: de nature à.",
    "Formal"
  ],
  [
    "fr-c1-34",
    "Le principe est juste ; en l’occurrence, son application demande plus de souplesse.",
    "en l’occurrence",
    "The principle is sound; in this particular case, its application requires more flexibility.",
    "Elevated C1 expression: en l’occurrence.",
    "Discourse"
  ],
  [
    "fr-c1-35",
    "L’ouvrage est dense, au demeurant d’une lecture remarquablement fluide.",
    "au demeurant",
    "The book is dense, yet for all that remarkably smooth to read.",
    "Elevated C1 expression: au demeurant.",
    "Connectors"
  ],
  [
    "fr-c1-36",
    "Cette précaution vaut pour un texte court, à fortiori pour un contrat complexe.",
    "à fortiori",
    "This precaution holds for a short text, and all the more so for a complex contract.",
    "Elevated C1 expression: à fortiori.",
    "Logic"
  ],
  [
    "fr-c1-37",
    "Cette norme technique s’est imposée de facto dans toute l’industrie.",
    "de facto",
    "This technical standard established itself de facto across the entire industry.",
    "Elevated C1 expression: de facto.",
    "Business"
  ],
  [
    "fr-c1-38",
    "A priori, l’hypothèse semble cohérente, mais elle reste à vérifier expérimentalement.",
    "a",
    "At first glance, the hypothesis seems coherent, yet it remains to be tested experimentally.",
    "Elevated C1 expression: a priori.",
    "Science"
  ],
  [
    "fr-c1-39",
    "En définitive, c’est la qualité de l’exécution qui fait toute la différence.",
    "en",
    "Ultimately, it is the quality of execution that makes all the difference.",
    "Elevated C1 expression: en définitive.",
    "Connectors"
  ],
  [
    "fr-c1-40",
    "Tout bien considéré, le maintien du site historique s’avère la voie la plus sage.",
    "Tout bien considéré",
    "All things considered, keeping the historic site proves the wisest path.",
    "Elevated C1 expression: tout bien considéré.",
    "Connectors"
  ],
  [
    "fr-c1-41",
    "L’accord entrera en vigueur lundi, sous réserve de ratification finale.",
    "sous réserve de",
    "The agreement will take effect Monday, subject to final ratification.",
    "Elevated C1 expression: sous réserve de.",
    "Law"
  ],
  [
    "fr-c1-42",
    "À l’instar de Montréal, plusieurs villes nord-américaines piétonnisent leurs rues l’été.",
    "À l’instar de",
    "Following the example of Montreal, several North American cities pedestrianize streets in summer.",
    "Elevated C1 expression: à l’instar de.",
    "Connectors"
  ],
  [
    "fr-c1-43",
    "Eu égard à l’ampleur du chantier, le délai annoncé paraît raisonnable.",
    "eu",
    "In view of the scale of the project, the announced timeline seems reasonable.",
    "Elevated C1 expression: eu égard à.",
    "Formal"
  ],
  [
    "fr-c1-44",
    "Il convient de valider le budget cette semaine, faute de quoi le projet glissera.",
    "faute de quoi",
    "The budget should be approved this week, failing which the project will slip.",
    "Elevated C1 expression: faute de quoi.",
    "Work"
  ],
  [
    "fr-c1-45",
    "Quand bien même les coûts baisseraient, la question écologique resterait centrale.",
    "Quand bien même",
    "Even if costs were to fall, the ecological question would remain central.",
    "Elevated C1 expression: quand bien même.",
    "Conditionals"
  ],
  [
    "fr-c1-46",
    "Cette méthode, soit dit en passant, fonctionne aussi très bien pour la musique.",
    "soit dit en passant",
    "This method, by the way, also works very well for music.",
    "Elevated C1 expression: soit dit en passant.",
    "Discourse"
  ],
  [
    "fr-c1-47",
    "À vrai dire, le consensus apparent masque des priorités très différentes.",
    "À vrai dire",
    "Truth be told, the apparent consensus masks very different priorities.",
    "Elevated C1 expression: à vrai dire.",
    "Discourse"
  ],
  [
    "fr-c1-48",
    "Dans l’ensemble, les indicateurs confirment une reprise plus solide que prévu.",
    "Dans l’ensemble",
    "On the whole, the indicators confirm a stronger recovery than expected.",
    "Elevated C1 expression: dans l’ensemble.",
    "Economy"
  ],
  [
    "fr-c1-49",
    "Une économie à court terme peut parfois engendrer un surcoût durable.",
    "à court terme",
    "A short-term saving can sometimes generate a lasting extra cost.",
    "Elevated C1 expression: à court terme.",
    "Economy"
  ],
  [
    "fr-c1-50",
    "Investir dans la prévention demeure la stratégie la plus rentable à long terme.",
    "à long terme",
    "Investing in prevention remains the most cost-effective strategy in the long run.",
    "Elevated C1 expression: à long terme.",
    "Health"
  ],
  [
    "fr-c1-51",
    "L’analyse comparée met en évidence des écarts significatifs entre les deux cohortes.",
    "met en évidence",
    "Comparative analysis highlights significant gaps between the two cohorts.",
    "C1 science vocabulary.",
    "Science"
  ],
  [
    "fr-c1-52",
    "La reproductibilité d’une expérience constitue le socle de toute démarche scientifique.",
    "socle",
    "Reproducibility of an experiment forms the bedrock of every scientific approach.",
    "C1 science vocabulary.",
    "Science"
  ],
  [
    "fr-c1-53",
    "Un biais de sélection peut fausser silencieusement les conclusions d’une enquête.",
    "biais",
    "Selection bias can silently distort the conclusions of a survey.",
    "C1 science vocabulary.",
    "Science"
  ],
  [
    "fr-c1-54",
    "Les avancées en imagerie haute résolution permettent des diagnostics toujours moins invasifs.",
    "invasifs",
    "Advances in high-resolution imaging enable increasingly less invasive diagnoses.",
    "C1 medicine vocabulary.",
    "Medicine"
  ],
  [
    "fr-c1-55",
    "La standardisation des comptes rendus facilite les échanges entre spécialistes.",
    "comptes rendus",
    "Standardization of reports facilitates exchanges among specialists.",
    "C1 medicine vocabulary.",
    "Medicine"
  ],
  [
    "fr-c1-56",
    "La gouvernance hospitalière doit conjuguer excellence clinique et équilibre budgétaire.",
    "conjuguer",
    "Hospital governance must combine clinical excellence with budget balance.",
    "C1 medicine vocabulary.",
    "Medicine"
  ],
  [
    "fr-c1-57",
    "L’intelligence artificielle générative redéfinit la frontière entre assistance et autonomie.",
    "frontière",
    "Generative AI is redefining the boundary between assistance and autonomy.",
    "C1 tech vocabulary.",
    "Tech"
  ],
  [
    "fr-c1-58",
    "La souveraineté numérique suppose de maîtriser ses infrastructures critiques.",
    "souveraineté",
    "Digital sovereignty presupposes control over one's critical infrastructure.",
    "C1 tech vocabulary.",
    "Tech"
  ],
  [
    "fr-c1-59",
    "La sobriété logicielle consiste à concevoir des applications rapides et peu énergivores.",
    "énergivores",
    "Software frugality consists of designing fast, low-energy applications.",
    "C1 tech vocabulary.",
    "Tech"
  ],
  [
    "fr-c1-60",
    "La régulation financière cherche un équilibre délicat entre innovation et stabilité.",
    "stabilité",
    "Financial regulation seeks a delicate balance between innovation and stability.",
    "C1 economy vocabulary.",
    "Economy"
  ],
  [
    "fr-c1-61",
    "Les taux d’intérêt influencent directement le rythme de l’investissement immobilier.",
    "taux d’intérêt",
    "Interest rates directly influence the pace of real estate investment.",
    "C1 economy vocabulary.",
    "Economy"
  ],
  [
    "fr-c1-62",
    "La diversification d’un portefeuille amortit les chocs conjoncturels imprévisibles.",
    "amortit",
    "Portfolio diversification cushions unpredictable cyclical shocks.",
    "C1 economy vocabulary.",
    "Economy"
  ],
  [
    "fr-c1-63",
    "Une croissance inclusive suppose que les gains de productivité profitent largement.",
    "productivité",
    "Inclusive growth presupposes that productivity gains are broadly shared.",
    "C1 economy vocabulary.",
    "Economy"
  ],
  [
    "fr-c1-64",
    "Le droit d’auteur protège autant l’intégrité morale d’une œuvre que sa valeur marchande.",
    "droit d’auteur",
    "Copyright protects both the moral integrity of a work and its commercial value.",
    "C1 law vocabulary.",
    "Law"
  ],
  [
    "fr-c1-65",
    "La jurisprudence évolue progressivement pour encadrer les usages numériques émergents.",
    "jurisprudence",
    "Case law evolves gradually to govern emerging digital uses.",
    "C1 law vocabulary.",
    "Law"
  ],
  [
    "fr-c1-66",
    "Toute clause ambiguë dans un contrat risque d’alimenter un contentieux ultérieur.",
    "contentieux",
    "Any ambiguous clause in a contract risks fueling later litigation.",
    "C1 law vocabulary.",
    "Law"
  ],
  [
    "fr-c1-67",
    "La médiation offre souvent une issue plus rapide et apaisée que le procès.",
    "médiation",
    "Mediation often offers a faster, calmer outcome than a trial.",
    "C1 law vocabulary.",
    "Law"
  ],
  [
    "fr-c1-68",
    "L’urbanisme résilient intègre la gestion des eaux pluviales dès la conception des rues.",
    "eaux pluviales",
    "Resilient urbanism integrates stormwater management right from street design.",
    "C1 city vocabulary.",
    "City"
  ],
  [
    "fr-c1-69",
    "La densité bien pensée favorise la proximité des services sans sacrifier les espaces verts.",
    "densité",
    "Well-thought-out density promotes proximity to services without sacrificing green space.",
    "C1 city vocabulary.",
    "City"
  ],
  [
    "fr-c1-70",
    "La réhabilitation de friches industrielles crée de nouveaux quartiers mixtes et vivants.",
    "friches",
    "Rehabilitating industrial brownfields creates vibrant new mixed-use districts.",
    "C1 city vocabulary.",
    "City"
  ],
  [
    "fr-c1-71",
    "La mobilité douce transforme durablement la qualité de l’air en centre urbain.",
    "mobilité douce",
    "Active/soft mobility durably transforms air quality in urban centers.",
    "C1 environment vocabulary.",
    "Environment"
  ],
  [
    "fr-c1-72",
    "La transition agricole repose sur la rémunération juste des producteurs engagés.",
    "rémunération",
    "The agricultural transition rests on fair compensation for committed farmers.",
    "C1 environment vocabulary.",
    "Environment"
  ],
  [
    "fr-c1-73",
    "La préservation des corridors écologiques est vitale pour la faune sauvage.",
    "corridors écologiques",
    "Preserving ecological corridors is vital for wildlife.",
    "C1 environment vocabulary.",
    "Environment"
  ],
  [
    "fr-c1-74",
    "Les océans absorbent une part considérable du carbone émis par les activités humaines.",
    "absorbent",
    "Oceans absorb a considerable share of carbon emitted by human activity.",
    "C1 environment vocabulary.",
    "Environment"
  ],
  [
    "fr-c1-75",
    "La diplomatie culturelle tisse des passerelles durables là où la politique hésite.",
    "passerelles",
    "Cultural diplomacy builds lasting bridges where politics hesitates.",
    "C1 diplomacy vocabulary.",
    "Diplomacy"
  ],
  [
    "fr-c1-76",
    "Le multilatéralisme reste l’outil privilégié pour répondre aux défis transfrontaliers.",
    "multilatéralisme",
    "Multilateralism remains the preferred tool for addressing cross-border challenges.",
    "C1 diplomacy vocabulary.",
    "Diplomacy"
  ],
  [
    "fr-c1-77",
    "Une négociation féconde commence toujours par la compréhension des contraintes adverses.",
    "contraintes",
    "A fruitful negotiation always begins with understanding the other side's constraints.",
    "C1 diplomacy vocabulary.",
    "Diplomacy"
  ],
  [
    "fr-c1-78",
    "L’esprit critique ne consiste pas à douter de tout, mais à vérifier ses sources.",
    "vérifier ses sources",
    "Critical thinking does not mean doubting everything, but verifying one's sources.",
    "C1 media vocabulary.",
    "Media"
  ],
  [
    "fr-c1-79",
    "Le journalisme d’investigation demande du temps, de l’indépendance et de la méthode.",
    "investigation",
    "Investigative journalism demands time, independence, and method.",
    "C1 media vocabulary.",
    "Media"
  ],
  [
    "fr-c1-80",
    "La surcharge informationnelle rend plus précieuse encore la capacité de synthèse.",
    "synthèse",
    "Information overload makes the ability to synthesize even more precious.",
    "C1 media vocabulary.",
    "Media"
  ],
  [
    "fr-c1-81",
    "L’essai philosophique français cultive l’art d’interroger les évidences quotidiennes.",
    "évidences",
    "The French philosophical essay cultivates the art of questioning everyday assumptions.",
    "C1 philosophy vocabulary.",
    "Philosophy"
  ],
  [
    "fr-c1-82",
    "La mémoire collective sélectionne, recompose et réinterprète sans cesse le passé.",
    "mémoire collective",
    "Collective memory continually selects, reshapes, and reinterprets the past.",
    "C1 history vocabulary.",
    "History"
  ],
  [
    "fr-c1-83",
    "Les historiens confrontent les archives officielles aux journaux intimes et correspondances.",
    "confrontent",
    "Historians cross-check official archives against diaries and correspondence.",
    "C1 history vocabulary.",
    "History"
  ],
  [
    "fr-c1-84",
    "L’architecture contemporaine dialogue aujourd’hui avec des matériaux biosourcés comme le bois.",
    "biosourcés",
    "Contemporary architecture today converses with bio-based materials such as timber.",
    "C1 architecture vocabulary.",
    "Architecture"
  ],
  [
    "fr-c1-85",
    "La lumière naturelle joue un rôle déterminant dans la perception d’un volume architectural.",
    "volume",
    "Natural light plays a decisive role in how an architectural space is perceived.",
    "C1 architecture vocabulary.",
    "Architecture"
  ],
  [
    "fr-c1-86",
    "La mise en scène dépouillée laisse toute leur résonance aux dialogues.",
    "dépouillée",
    "The stripped-down staging gives the dialogue its full resonance.",
    "C1 arts vocabulary.",
    "Arts"
  ],
  [
    "fr-c1-87",
    "Le roman polyphonique fait entendre plusieurs voix sans jamais imposer un seul verdict.",
    "polyphonique",
    "The polyphonic novel lets several voices be heard without imposing a single verdict.",
    "C1 literature vocabulary.",
    "Literature"
  ],
  [
    "fr-c1-88",
    "La poésie condense en quelques vers une émotion que la prose mettrait des pages à décrire.",
    "condense",
    "Poetry condenses into a few lines an emotion prose would take pages to describe.",
    "C1 literature vocabulary.",
    "Literature"
  ],
  [
    "fr-c1-89",
    "La musique baroque fascine par l’équilibre entre rigueur mathématique et élan expressif.",
    "élan",
    "Baroque music fascinates through its balance of mathematical rigor and expressive sweep.",
    "C1 arts vocabulary.",
    "Arts"
  ],
  [
    "fr-c1-90",
    "Le patrimoine immatériel englobe les savoir-faire, les chants et les traditions culinaires.",
    "immatériel",
    "Intangible heritage encompasses crafts, songs, and culinary traditions.",
    "C1 culture vocabulary.",
    "Culture"
  ],
  [
    "fr-c1-91",
    "Elle a fait preuve d’un discernement remarquable tout au long de la crise.",
    "preuve",
    "She showed remarkable discernment throughout the crisis.",
    "C1 collocation: faire preuve de (demonstrate).",
    "Leadership"
  ],
  [
    "fr-c1-92",
    "Ce modèle tient compte des variations saisonnières observées sur dix ans.",
    "modèle",
    "This model takes into account seasonal variations observed over ten years.",
    "C1 collocation: tenir compte de (take into account).",
    "Science"
  ],
  [
    "fr-c1-93",
    "Ces nouvelles mesures ne remettent nullement en cause les acquis antérieurs.",
    "nouvelles",
    "These new measures in no way call prior achievements into question.",
    "C1 collocation: remettre en cause (call into question).",
    "Civic"
  ],
  [
    "fr-c1-94",
    "Le rapport met l’accent sur la formation continue des praticiens.",
    "rapport",
    "The report emphasizes continuing education for practitioners.",
    "C1 collocation: mettre l’accent sur (emphasize).",
    "Medicine"
  ],
  [
    "fr-c1-95",
    "Il importe de tirer des enseignements concrets de chaque projet achevé.",
    "tirer",
    "It is important to draw concrete lessons from each completed project.",
    "C1 collocation: tirer des enseignements (draw lessons).",
    "Work"
  ],
  [
    "fr-c1-96",
    "Cette percée ouvre la voie à des thérapies nettement mieux ciblées.",
    "Cette",
    "This breakthrough paves the way for much more targeted therapies.",
    "C1 collocation: ouvrir la voie à (pave the way for).",
    "Science"
  ],
  [
    "fr-c1-97",
    "Nulle simplification ne saurait porter atteinte à la confidentialité des dossiers.",
    "porter",
    "No simplification may undermine the confidentiality of records.",
    "C1 collocation: porter atteinte à (undermine / harm).",
    "Law"
  ],
  [
    "fr-c1-98",
    "Les réseaux électriques doivent faire face à des pics de demande inédits.",
    "faire",
    "Power grids must confront unprecedented demand peaks.",
    "C1 collocation: faire face à (confront / face).",
    "Environment"
  ],
  [
    "fr-c1-99",
    "Cette initiative s’inscrit dans une stratégie régionale de longue haleine.",
    "Cette",
    "This initiative fits into a long-term regional strategy.",
    "C1 collocation: s’inscrire dans (fit into / be part of).",
    "Civic"
  ],
  [
    "fr-c1-100",
    "La présentation a donné lieu à un échange d’une rare qualité.",
    "présentation",
    "The presentation gave rise to an exchange of rare quality.",
    "C1 collocation: donner lieu à (give rise to).",
    "Work"
  ],
  [
    "fr-c1-101",
    "Une erreur de calibrage était à l’origine de cet écart statistique.",
    "erreur",
    "A calibration error was behind this statistical discrepancy.",
    "C1 collocation: être à l’origine de (be behind / cause).",
    "Science"
  ],
  [
    "fr-c1-102",
    "Les bibliothèques universitaires jouent un rôle clé dans la science ouverte.",
    "bibliothèques",
    "University libraries play a key role in open science.",
    "C1 collocation: jouer un rôle clé (play a key role).",
    "Education"
  ],
  [
    "fr-c1-103",
    "Le mouvement de réparation des objets prend de l’ampleur dans toute l’Europe.",
    "mouvement",
    "The repair movement is gaining momentum across Europe.",
    "C1 collocation: prendre de l’ampleur (gain momentum/scale).",
    "Society"
  ],
  [
    "fr-c1-104",
    "La clarté du nouveau parcours muséal a immédiatement fait l’unanimité.",
    "clarté",
    "The clarity of the new museum route immediately won unanimous approval.",
    "C1 collocation: faire l’unanimité (win unanimous approval).",
    "Culture"
  ],
  [
    "fr-c1-105",
    "La liberté d’action va nécessairement de pair avec le sens des responsabilités.",
    "liberté",
    "Freedom of action necessarily goes hand in hand with a sense of responsibility.",
    "C1 collocation: aller de pair avec (go hand in hand with).",
    "Ethics"
  ],
  [
    "fr-c1-106",
    "Cet investissement s’est traduit par un gain de temps mesurable.",
    "se",
    "This investment translated into a measurable time saving.",
    "C1 collocation: se traduire par (translate into / result in).",
    "Business"
  ],
  [
    "fr-c1-107",
    "L’ambition initiale s’est heurtée à des contraintes réglementaires strictes.",
    "L’ambition",
    "The initial ambition ran up against strict regulatory constraints.",
    "C1 collocation: se heurter à (run up against).",
    "Civic"
  ],
  [
    "fr-c1-108",
    "Une stratégie durable s’appuie sur l’expertise des équipes opérationnelles.",
    "stratégie",
    "A sustainable strategy builds on the expertise of operational teams.",
    "C1 collocation: s’appuyer sur (rely on / build on).",
    "Work"
  ],
  [
    "fr-c1-109",
    "Des mois de concertation ont abouti à un texte équilibré et applicable.",
    "concertation",
    "Months of consultation led to a balanced, workable text.",
    "C1 collocation: aboutir à (lead to / culminate in).",
    "Diplomacy"
  ],
  [
    "fr-c1-110",
    "La diversité des points de vue contribue à la robustesse des décisions.",
    "diversité",
    "Diversity of viewpoints contributes to the robustness of decisions.",
    "C1 collocation: contribuer à (contribute to).",
    "Work"
  ],
  [
    "fr-c1-111",
    "L’académie récompense chaque automne des travaux qui renouvellent leur discipline.",
    "renouvellent",
    "Each autumn the academy honors works that renew their discipline.",
    "Academic.",
    "Education"
  ],
  [
    "fr-c1-112",
    "La rigueur terminologique évite bien des confusions lors d’un colloque international.",
    "terminologique",
    "Terminological rigor avoids many confusions at an international symposium.",
    "Academic.",
    "Science"
  ],
  [
    "fr-c1-113",
    "Les chercheurs privilégient désormais le partage rapide des prépublications scientifiques.",
    "prépublications",
    "Researchers now favor rapid sharing of scientific preprints.",
    "Science.",
    "Science"
  ],
  [
    "fr-c1-114",
    "L’interdisciplinarité fait jaillir des solutions que chaque domaine isolé ignore.",
    "jaillir",
    "Interdisciplinarity sparks solutions that each isolated field overlooks.",
    "Academic.",
    "Science"
  ],
  [
    "fr-c1-115",
    "La vulgarisation de qualité rend la science accessible sans jamais la trahir.",
    "vulgarisation",
    "Quality science communication makes science accessible without ever betraying it.",
    "Media.",
    "Science"
  ],
  [
    "fr-c1-116",
    "La transition démographique redessine en profondeur l’équilibre des retraites.",
    "démographique",
    "Demographic transition is deeply reshaping pension balance.",
    "Economy.",
    "Society"
  ],
  [
    "fr-c1-117",
    "La vitalité artisanale des régions françaises attire une nouvelle génération d’entrepreneurs.",
    "artisanale",
    "The artisanal vitality of French regions attracts a new generation of entrepreneurs.",
    "Economy.",
    "Culture"
  ],
  [
    "fr-c1-118",
    "Les filières courtes renforcent la résilience alimentaire des territoires ruraux.",
    "filières courtes",
    "Short supply chains strengthen the food resilience of rural territories.",
    "Environment.",
    "Economy"
  ],
  [
    "fr-c1-119",
    "L’architecture vernaculaire témoigne d’une adaptation millénaire au climat local.",
    "vernaculaire",
    "Vernacular architecture testifies to millennia of adaptation to local climate.",
    "Architecture.",
    "Culture"
  ],
  [
    "fr-c1-120",
    "La restauration écologique d’un fleuve exige une coordination à l’échelle du bassin.",
    "bassin",
    "Ecological restoration of a river requires coordination at the watershed scale.",
    "Environment.",
    "Environment"
  ],
  [
    "fr-c1-121",
    "Les parcs naturels régionaux concilient protection des paysages et dynamisme économique.",
    "parcs naturels",
    "Regional nature parks reconcile landscape protection with economic vitality.",
    "Geography.",
    "Environment"
  ],
  [
    "fr-c1-122",
    "La sobriété foncière limite l’étalement urbain au profit des terres agricoles.",
    "étalement urbain",
    "Land-use restraint limits urban sprawl to the benefit of farmland.",
    "City.",
    "Environment"
  ],
  [
    "fr-c1-123",
    "Les transports ferroviaires de fret constituent un levier majeur de décarbonation.",
    "fret",
    "Rail freight transport constitutes a major lever for decarbonization.",
    "Transit.",
    "Environment"
  ],
  [
    "fr-c1-124",
    "L’hydroélectricité québécoise fournit une énergie renouvelable abondante et pilotable.",
    "hydroélectricité",
    "Quebec hydroelectricity provides abundant, dispatchable renewable energy.",
    "Québec.",
    "Environment"
  ],
  [
    "fr-c1-125",
    "Montréal s’est imposée comme un pôle mondial de recherche en apprentissage automatique.",
    "pôle mondial",
    "Montreal has established itself as a global hub for machine learning research.",
    "Québec.",
    "Tech"
  ],
  [
    "fr-c1-126",
    "Le cinéma québécois séduit les festivals internationaux par sa justesse émotionnelle.",
    "justesse",
    "Quebecois cinema charms international festivals with its emotional truth.",
    "Québec.",
    "Arts"
  ],
  [
    "fr-c1-127",
    "Les festivals littéraires d’automne témoignent de la vitalité de l’édition francophone.",
    "édition",
    "Autumn literary festivals testify to the vitality of Francophone publishing.",
    "Literature.",
    "Culture"
  ],
  [
    "fr-c1-128",
    "La critique d’art éclaire les œuvres sans jamais épuiser le mystère qui les anime.",
    "épuiser",
    "Art criticism illuminates works without ever exhausting the mystery that animates them.",
    "Arts.",
    "Arts"
  ],
  [
    "fr-c1-129",
    "Un récit bien charpenté ménage autant les silences que les rebondissements.",
    "charpenté",
    "A well-structured narrative crafts silences just as carefully as plot twists.",
    "Literature.",
    "Arts"
  ],
  [
    "fr-c1-130",
    "La traduction simultanée exige une concentration exceptionnelle et une vaste culture générale.",
    "simultanée",
    "Simultaneous interpretation demands exceptional focus and broad general knowledge.",
    "Language.",
    "Work"
  ],
  [
    "fr-c1-131",
    "Maîtriser les nuances modales du français ouvre l’accès à une pensée plus fine.",
    "modales",
    "Mastering French modal nuances opens access to subtler thought.",
    "Language.",
    "Learning"
  ],
  [
    "fr-c1-132",
    "La précision lexicale reflète souvent la clarté avec laquelle on appréhende un sujet.",
    "appréhende",
    "Lexical precision often reflects how clearly one grasps a subject.",
    "Language.",
    "Rhetoric"
  ],
  [
    "fr-c1-133",
    "La rhétorique classique distinguait déjà la conviction rationnelle de la persuasion affective.",
    "persuasion",
    "Classical rhetoric already distinguished rational conviction from emotional persuasion.",
    "Rhetoric.",
    "Philosophy"
  ],
  [
    "fr-c1-134",
    "Savoir écouter un contradicteur de bonne foi enrichit presque toujours sa propre thèse.",
    "contradicteur",
    "Knowing how to listen to a good-faith opponent almost always enriches one's own thesis.",
    "Debate.",
    "Rhetoric"
  ],
  [
    "fr-c1-135",
    "Une synthèse réussie hiérarchise l’essentiel au lieu de juxtaposer des détails épars.",
    "hiérarchise",
    "A successful synthesis prioritizes what matters instead of stringing together scattered details.",
    "Work.",
    "Rhetoric"
  ],
  [
    "fr-c1-136",
    "La clarté d’un écrit administratif favorise l’égalité réelle des citoyens devant la loi.",
    "administratif",
    "Clarity in administrative writing promotes real equality of citizens before the law.",
    "Civic.",
    "Law"
  ],
  [
    "fr-c1-137",
    "La déontologie médicale encadre strictement le secret professionnel et le consentement éclairé.",
    "déontologie",
    "Medical ethics strictly governs professional confidentiality and informed consent.",
    "Medicine.",
    "Law"
  ],
  [
    "fr-c1-138",
    "L’évaluation par les pairs demeure un garde-fou irremplaçable malgré ses imperfections.",
    "garde-fou",
    "Peer review remains an irreplaceable safeguard despite its imperfections.",
    "Science.",
    "Academic"
  ],
  [
    "fr-c1-139",
    "La pédagogie active transforme l’élève en acteur curieux de son propre savoir.",
    "pédagogie",
    "Active pedagogy transforms the student into a curious actor in their own learning.",
    "Education.",
    "Education"
  ],
  [
    "fr-c1-140",
    "L’apprentissage des langues développe une empathie culturelle précieuse dans un monde connecté.",
    "empathie",
    "Language learning develops a cultural empathy precious in a connected world.",
    "Learning.",
    "Society"
  ],
  [
    "fr-c1-141",
    "Les musées numériques élargissent l’accès aux collections sans remplacer l’émotion de l’original.",
    "collections",
    "Digital museums broaden access to collections without replacing the emotion of the original.",
    "Culture.",
    "Tech"
  ],
  [
    "fr-c1-142",
    "La préservation des langues régionales enrichit le patrimoine linguistique européen.",
    "patrimoine linguistique",
    "Preserving regional languages enriches European linguistic heritage.",
    "Language.",
    "Culture"
  ],
  [
    "fr-c1-143",
    "L’artisanat d’art français rayonne à l’étranger grâce à l’exigence de ses compagnons.",
    "rayonne",
    "French fine craftsmanship shines abroad thanks to the high standards of its guild masters.",
    "Culture.",
    "Culture"
  ],
  [
    "fr-c1-144",
    "La gastronomie de terroir valorise des variétés anciennes menacées d’oubli.",
    "valorise",
    "Regional gastronomy champions heirloom varieties threatened with oblivion.",
    "Food.",
    "Culture"
  ],
  [
    "fr-c1-145",
    "Les bibliothèques tierces-lieux réinventent la sociabilité dans les villes moyennes.",
    "sociabilité",
    "Third-place libraries are reinventing community life in mid-sized cities.",
    "City.",
    "Society"
  ],
  [
    "fr-c1-146",
    "La participation citoyenne aux budgets locaux renforce l’attachement à la commune.",
    "attachement",
    "Citizen participation in local budgets strengthens attachment to the municipality.",
    "Civic.",
    "Civic"
  ],
  [
    "fr-c1-147",
    "Une politique publique efficace prévoit dès l’origine des indicateurs d’évaluation transparents.",
    "indicateurs",
    "Effective public policy builds transparent evaluation indicators in from the outset.",
    "Civic.",
    "Civic"
  ],
  [
    "fr-c1-148",
    "La confiance institutionnelle se bâtit lentement et se fragilise très vite sans exemplarité.",
    "exemplarité",
    "Institutional trust is built slowly and weakens very quickly without leading by example.",
    "Civic.",
    "Ethics"
  ],
  [
    "fr-c1-149",
    "Les coopérations transfrontalières facilitent la vie quotidienne de millions d’Européens.",
    "transfrontalières",
    "Cross-border cooperation eases daily life for millions of Europeans.",
    "Diplomacy.",
    "Civic"
  ],
  [
    "fr-c1-150",
    "L’accès équitable aux soins de spécialité demeure un enjeu majeur dans les territoires ruraux.",
    "spécialité",
    "Equitable access to specialty care remains a major issue in rural areas.",
    "Medicine.",
    "Civic"
  ],
  [
    "fr-c1-151",
    "La téléradiologie permet d’assurer une permanence diagnostique de haute qualité jour et nuit.",
    "téléradiologie",
    "Teleradiology makes it possible to maintain high-quality diagnostic coverage day and night.",
    "Medicine.",
    "Medicine"
  ],
  [
    "fr-c1-152",
    "La double lecture d’examens complexes réduit nettement le risque d’erreur diagnostique.",
    "double lecture",
    "Double reading of complex exams noticeably reduces the risk of diagnostic error.",
    "Medicine.",
    "Medicine"
  ],
  [
    "fr-c1-153",
    "L’essor des biothérapies transforme le pronostic de nombreuses maladies chroniques.",
    "pronostic",
    "The rise of biotherapies is transforming the prognosis of many chronic diseases.",
    "Medicine.",
    "Medicine"
  ],
  [
    "fr-c1-154",
    "La recherche translationnelle accélère le passage du laboratoire jusqu’au lit du patient.",
    "translationnelle",
    "Translational research accelerates the move from laboratory to bedside.",
    "Science.",
    "Medicine"
  ],
  [
    "fr-c1-155",
    "L’éthique de l’intelligence artificielle impose une traçabilité claire des décisions automatisées.",
    "traçabilité",
    "AI ethics requires clear traceability of automated decisions.",
    "Tech.",
    "Ethics"
  ],
  [
    "fr-c1-156",
    "La protection des données de santé requiert des standards cryptographiques exigeants.",
    "exigeants",
    "Protecting health data requires demanding cryptographic standards.",
    "Tech.",
    "Medicine"
  ],
  [
    "fr-c1-157",
    "Les logiciels libres favorisent la transparence, l’auditabilité et la pérennité numérique.",
    "logiciels libres",
    "Open-source software promotes transparency, auditability, and digital longevity.",
    "Tech.",
    "Tech"
  ],
  [
    "fr-c1-158",
    "Une interface sobre et lisible fait gagner un temps précieux à ses utilisateurs quotidiens.",
    "lisible",
    "A clean, legible interface saves precious time for its daily users.",
    "Design.",
    "Tech"
  ],
  [
    "fr-c1-159",
    "L’ergonomie cognitive consiste à alléger la charge mentale superflue dans un outil.",
    "charge mentale",
    "Cognitive ergonomics consists of reducing unnecessary mental load in a tool.",
    "Design.",
    "Tech"
  ],
  [
    "fr-c1-160",
    "Les grandes découvertes naissent souvent d’une observation patiente que d’autres avaient négligée.",
    "négligée",
    "Great discoveries are often born from a patient observation others had overlooked.",
    "Science.",
    "Philosophy"
  ],
  [
    "fr-c1-161",
    "Ce constat appelle une réflexion lucide plutôt qu’une réaction précipitée.",
    "précipitée",
    "This finding calls for lucid reflection rather than a hasty reaction.",
    "C1 rhetoric mastery.",
    "Rhetoric"
  ],
  [
    "fr-c1-162",
    "L’équilibre des pouvoirs constitue une garantie essentielle contre l’arbitraire.",
    "arbitraire",
    "Checks and balances constitute an essential safeguard against arbitrary power.",
    "C1 law mastery.",
    "Law"
  ],
  [
    "fr-c1-163",
    "La liberté d’expression s’accompagne toujours d’une responsabilité vis-à-vis de la vérité.",
    "vis-à-vis de",
    "Freedom of expression is always accompanied by responsibility toward truth.",
    "C1 ethics mastery.",
    "Ethics"
  ],
  [
    "fr-c1-164",
    "Le doute méthodique ouvre la porte à une connaissance plus sûre et mieux fondée.",
    "méthodique",
    "Methodical doubt opens the door to surer, better-grounded knowledge.",
    "C1 philosophy mastery.",
    "Philosophy"
  ],
  [
    "fr-c1-165",
    "L’histoire économique montre que l’innovation fleurit là où le droit est prévisible.",
    "prévisible",
    "Economic history shows that innovation flourishes where law is predictable.",
    "C1 economy mastery.",
    "Economy"
  ],
  [
    "fr-c1-166",
    "La concurrence saine stimule l’ingéniosité à condition que les règles soient équitables.",
    "ingéniosité",
    "Healthy competition stimulates ingenuity provided the rules are fair.",
    "C1 economy mastery.",
    "Economy"
  ],
  [
    "fr-c1-167",
    "Les infrastructures ferroviaires façonnent la géographie économique d’un pays pour un siècle.",
    "façonnent",
    "Rail infrastructure shapes a country's economic geography for a century.",
    "C1 economy mastery.",
    "Economy"
  ],
  [
    "fr-c1-168",
    "L’épargne de long terme finance les grands projets industriels et énergétiques.",
    "épargne",
    "Long-term savings finance major industrial and energy projects.",
    "C1 economy mastery.",
    "Economy"
  ],
  [
    "fr-c1-169",
    "La maîtrise budgétaire exige de hiérarchiser clairement les priorités collectives.",
    "budgétaire",
    "Budget discipline requires clearly prioritizing collective goals.",
    "C1 economy mastery.",
    "Economy"
  ],
  [
    "fr-c1-170",
    "Les petites entreprises familiales forment souvent l’ossature discrète de l’industrie locale.",
    "ossature",
    "Small family businesses often form the quiet backbone of local industry.",
    "C1 economy mastery.",
    "Economy"
  ],
  [
    "fr-c1-171",
    "La transmission des savoir-faire industriels représente un défi crucial pour la prochaine décennie.",
    "transmission",
    "Passing down industrial know-how represents a crucial challenge for the coming decade.",
    "C1 work mastery.",
    "Work"
  ],
  [
    "fr-c1-172",
    "Un leadership serein crée l’espace psychologique nécessaire à l’initiative individuelle.",
    "serein",
    "Calm leadership creates the psychological space needed for individual initiative.",
    "C1 leadership mastery.",
    "Leadership"
  ],
  [
    "fr-c1-173",
    "La délégation réussie repose sur des objectifs limpides et une confiance assumée.",
    "limpides",
    "Successful delegation rests on crystal-clear goals and genuine trust.",
    "C1 leadership mastery.",
    "Leadership"
  ],
  [
    "fr-c1-174",
    "Les entretiens constructifs permettent d’ajuster le cap avant qu’un malaise ne s’installe.",
    "ajuster le cap",
    "Constructive check-ins allow course correction before discomfort sets in.",
    "C1 work mastery.",
    "Work"
  ],
  [
    "fr-c1-175",
    "Une culture de l’écrit concis améliore nettement la qualité des réunions d’équipe.",
    "concis",
    "A culture of concise writing noticeably improves the quality of team meetings.",
    "C1 work mastery.",
    "Work"
  ],
  [
    "fr-c1-176",
    "La résilience organisationnelle se mesure à la capacité d’apprendre vite des imprévus.",
    "imprévus",
    "Organizational resilience is measured by the ability to learn quickly from the unexpected.",
    "C1 work mastery.",
    "Work"
  ],
  [
    "fr-c1-177",
    "Le mentorat accélère l’intégration des jeunes professionnels tout en enrichissant les seniors.",
    "mentorat",
    "Mentoring accelerates the onboarding of junior staff while enriching seniors.",
    "C1 work mastery.",
    "Work"
  ],
  [
    "fr-c1-178",
    "L’équilibre entre exigence et bienveillance demeure le marqueur des meilleures équipes.",
    "marqueur",
    "The balance between high standards and kindness remains the hallmark of the best teams.",
    "C1 leadership mastery.",
    "Leadership"
  ],
  [
    "fr-c1-179",
    "La créativité s’épanouit rarement dans l’urgence permanente et la dispersion.",
    "dispersion",
    "Creativity rarely flourishes amid constant urgency and scattered focus.",
    "C1 work mastery.",
    "Work"
  ],
  [
    "fr-c1-180",
    "Se réserver des plages de travail profond multiplie l’impact réel de chaque semaine.",
    "travail profond",
    "Reserving deep-work blocks multiplies the real impact of every week.",
    "C1 work mastery.",
    "Work"
  ],
  [
    "fr-c1-181",
    "La musique de film oriente subtilement la perception émotionnelle d’une scène muette.",
    "subtilement",
    "Film music subtly guides the emotional perception of a silent scene.",
    "C1 arts mastery.",
    "Arts"
  ],
  [
    "fr-c1-182",
    "L’architecture sacrée joue magistralement sur le contraste entre ombre et clarté.",
    "magistralement",
    "Sacred architecture plays masterfully on the contrast between shadow and light.",
    "C1 architecture mastery.",
    "Architecture"
  ],
  [
    "fr-c1-183",
    "Les jardins botaniques conservent une mémoire vivante de la flore mondiale.",
    "flore",
    "Botanical gardens preserve a living memory of the world's flora.",
    "C1 nature mastery.",
    "Nature"
  ],
  [
    "fr-c1-184",
    "L’observation astronomique rappelle la fragilité précieuse de notre atmosphère.",
    "fragilité",
    "Astronomical observation reminds us of the precious fragility of our atmosphere.",
    "C1 science mastery.",
    "Science"
  ],
  [
    "fr-c1-185",
    "Les cartes anciennes révèlent autant l’imaginaire d’une époque que sa géographie réelle.",
    "imaginaire",
    "Old maps reveal as much about an era's imagination as its actual geography.",
    "C1 history mastery.",
    "History"
  ],
  [
    "fr-c1-186",
    "La correspondance épistolaire offre un accès incomparable à la sensibilité des siècles passés.",
    "épistolaire",
    "Epistolary correspondence offers unmatched access to the sensibility of past centuries.",
    "C1 literature mastery.",
    "Literature"
  ],
  [
    "fr-c1-187",
    "Les grands romans survivent parce que chaque génération y projette ses propres questions.",
    "projette",
    "Great novels endure because each generation projects its own questions onto them.",
    "C1 literature mastery.",
    "Literature"
  ],
  [
    "fr-c1-188",
    "L’art du portrait consiste à saisir derrière les traits une présence intérieure.",
    "traits",
    "The art of portraiture consists of capturing an inner presence behind facial features.",
    "C1 arts mastery.",
    "Arts"
  ],
  [
    "fr-c1-189",
    "La restauration d’un tableau ancien requiert autant de chimie que de sensibilité picturale.",
    "picturale",
    "Restoring an old painting requires as much chemistry as painterly sensibility.",
    "C1 arts mastery.",
    "Arts"
  ],
  [
    "fr-c1-190",
    "Le théâtre vivant rappelle la force irremplaçable d’une parole partagée dans un même lieu.",
    "parole partagée",
    "Live theater reminds us of the irreplaceable power of words shared in one space.",
    "C1 arts mastery.",
    "Arts"
  ],
  [
    "fr-c1-191",
    "La cuisine de saison invite à redécouvrir le rythme naturel des récoltes.",
    "récoltes",
    "Seasonal cooking invites us to rediscover the natural rhythm of harvests.",
    "C1 food mastery.",
    "Food"
  ],
  [
    "fr-c1-192",
    "L’accord mets et vins repose sur l’harmonie des textures autant que des arômes.",
    "arômes",
    "Food and wine pairing rests on harmony of textures as much as aromas.",
    "C1 food mastery.",
    "Food"
  ],
  [
    "fr-c1-193",
    "La fermentation artisanale révèle des saveurs complexes à partir d’ingrédients très simples.",
    "fermentation",
    "Artisanal fermentation reveals complex flavors from very simple ingredients.",
    "C1 food mastery.",
    "Food"
  ],
  [
    "fr-c1-194",
    "Le pain au levain bien conduit se conserve plusieurs jours tout en gagnant en caractère.",
    "caractère",
    "Well-crafted sourdough bread keeps for several days while gaining character.",
    "C1 food mastery.",
    "Food"
  ],
  [
    "fr-c1-195",
    "Les marchés de producteurs tissent un lien direct entre campagnes et centres urbains.",
    "tissent",
    "Farmers' markets weave a direct link between countryside and city centers.",
    "C1 society mastery.",
    "Society"
  ],
  [
    "fr-c1-196",
    "La randonnée au long cours apprend à ne porter que l’indispensable.",
    "au long cours",
    "Long-distance hiking teaches you to carry only what is indispensable.",
    "C1 outdoors mastery.",
    "Outdoors"
  ],
  [
    "fr-c1-197",
    "Le silence des hauts plateaux affine l’écoute des moindres bruissements du vent.",
    "bruissements",
    "The silence of high plateaus sharpens your ear for the faintest rustlings of the wind.",
    "C1 nature mastery.",
    "Nature"
  ],
  [
    "fr-c1-198",
    "Les zones côtières exigent une gestion prudente face à l’érosion naturelle.",
    "érosion",
    "Coastal zones demand prudent management in the face of natural erosion.",
    "C1 environment mastery.",
    "Environment"
  ],
  [
    "fr-c1-199",
    "La neige fraîche transforme en une nuit la topographie sonore de toute la montagne.",
    "topographie",
    "Fresh snow transforms the acoustic landscape of the entire mountain overnight.",
    "C1 nature mastery.",
    "Nature"
  ],
  [
    "fr-c1-200",
    "Les forêts anciennes stockent le carbone tout en abritant des écosystèmes complexes.",
    "écosystèmes",
    "Old-growth forests store carbon while sheltering complex ecosystems.",
    "C1 environment mastery.",
    "Environment"
  ],
  [
    "fr-c1-201",
    "La pratique régulière d’un instrument entretient l’agilité cérébrale à tout âge.",
    "agilité",
    "Regular practice of an instrument maintains mental agility at every age.",
    "C1 health mastery.",
    "Health"
  ],
  [
    "fr-c1-202",
    "Le jeu collectif enseigne aux enfants la coopération, la règle et l’acceptation de l’échec.",
    "coopération",
    "Team play teaches children cooperation, rules, and accepting defeat.",
    "C1 education mastery.",
    "Education"
  ],
  [
    "fr-c1-203",
    "Les voyages en famille forgent des récits communs qui traversent les décennies.",
    "forgent",
    "Family trips forge shared stories that span the decades.",
    "C1 family mastery.",
    "Family"
  ],
  [
    "fr-c1-204",
    "Transmettre le goût de la lecture reste l’un des plus beaux cadeaux éducatifs.",
    "Transmettre",
    "Passing on a love of reading remains one of the finest educational gifts.",
    "C1 family mastery.",
    "Family"
  ],
  [
    "fr-c1-205",
    "La patience bienveillante accompagne mieux les progrès que la pression constante.",
    "bienveillante",
    "Kind patience supports progress far better than constant pressure.",
    "C1 education mastery.",
    "Education"
  ],
  [
    "fr-c1-206",
    "Savoir savourer une conversation sans regarder sa montre devient un luxe rare.",
    "luxe rare",
    "Knowing how to savor a conversation without checking one's watch is becoming a rare luxury.",
    "C1 life mastery.",
    "Life"
  ],
  [
    "fr-c1-207",
    "La gratitude quotidienne déplace doucement le regard vers ce qui fonctionne déjà.",
    "gratitude",
    "Daily gratitude gently shifts one's gaze toward what already works.",
    "C1 life mastery.",
    "Life"
  ],
  [
    "fr-c1-208",
    "L’hospitalité sincère transforme un lieu inconnu en souvenir chaleureux.",
    "hospitalité",
    "Sincere hospitality turns an unfamiliar place into a warm memory.",
    "C1 culture mastery.",
    "Culture"
  ],
  [
    "fr-c1-209",
    "Les petites attentions durables comptent souvent davantage que les grands gestes spectaculaires.",
    "attentions",
    "Lasting small kindnesses often matter more than grand spectacular gestures.",
    "C1 people mastery.",
    "People"
  ],
  [
    "fr-c1-210",
    "Chaque langue apprise élargit discrètement l’espace de notre pensée.",
    "élargit",
    "Every language learned quietly widens the space of our thought.",
    "C1 learning mastery.",
    "Learning"
  ],
  [
    "fr-c1-211",
    "La maîtrise du français C1 vous permet d’intervenir avec assurance dans tout débat exigeant.",
    "assurance",
    "C1 French mastery enables you to contribute with poise in any demanding debate.",
    "C1 learning mastery.",
    "Learning"
  ],
  [
    "fr-c1-212",
    "Vous disposez désormais de tous les outils pour lire, écrire et argumenter avec finesse.",
    "finesse",
    "You now have all the tools to read, write, and argue with finesse.",
    "C1 learning mastery.",
    "Learning"
  ],
  [
    "fr-c1-213",
    "Poursuivre vers le niveau C2 consiste à polir le style, l’ironie et la précision absolue.",
    "polir",
    "Continuing to C2 consists of polishing style, irony, and absolute precision.",
    "C1 learning mastery.",
    "Learning"
  ],
  [
    "fr-c1-214",
    "L’élégance d’une phrase française tient souvent à la justesse d’un seul verbe.",
    "élégance",
    "The elegance of a French sentence often hinges on the exactness of a single verb.",
    "C1 style mastery.",
    "Style"
  ],
  [
    "fr-c1-215",
    "Un vocabulaire riche sert d’abord à penser plus clairement, non à impressionner.",
    "impressionner",
    "A rich vocabulary serves first to think more clearly, not to impress.",
    "C1 style mastery.",
    "Style"
  ],
  [
    "fr-c1-216",
    "La lecture à voix haute révèle immédiatement le rythme naturel d’un paragraphe.",
    "à voix haute",
    "Reading aloud immediately reveals the natural rhythm of a paragraph.",
    "C1 style mastery.",
    "Style"
  ],
  [
    "fr-c1-217",
    "Les bons auteurs réécrivent patiemment jusqu’à ce que chaque mot semble inévitable.",
    "inévitable",
    "Good authors rewrite patiently until every word feels inevitable.",
    "C1 literature mastery.",
    "Literature"
  ],
  [
    "fr-c1-218",
    "S’approprier les nuances d’une langue étrangère est l’une des plus belles aventures intellectuelles.",
    "S’approprier",
    "Making the nuances of a foreign language one's own is one of the finest intellectual adventures.",
    "C1 learning mastery.",
    "Learning"
  ],
  [
    "fr-c1-219",
    "La précision n’enlève rien à la chaleur d’une expression authentique.",
    "authentique",
    "Precision takes nothing away from the warmth of authentic expression.",
    "C1 style mastery.",
    "Style"
  ],
  [
    "fr-c1-220",
    "À force d’écoute et de lecture, le génie propre du français devient familier.",
    "génie propre",
    "Through listening and reading, the distinctive genius of French becomes familiar.",
    "C1 learning mastery.",
    "Learning"
  ],
  [
    "fr-c1-221",
    "Les nuances de prépositions traduisent souvent des manières différentes de découper le réel.",
    "découper",
    "Preposition nuances often reflect different ways of slicing reality.",
    "C1 language mastery.",
    "Language"
  ],
  [
    "fr-c1-222",
    "Chaque dialecte francophone conserve des trésors lexicaux précieux à connaître.",
    "trésors lexicaux",
    "Every Francophone dialect preserves lexical treasures worth knowing.",
    "C1 francophonie mastery.",
    "Francophonie"
  ],
  [
    "fr-c1-223",
    "La francophonie vivante unit la rigueur classique à une inventivité contemporaine remarquable.",
    "inventivité",
    "The living Francophone world unites classical rigor with remarkable contemporary inventiveness.",
    "C1 francophonie mastery.",
    "Francophonie"
  ],
  [
    "fr-c1-224",
    "Comprendre l’humour d’une culture marque l’entrée véritable dans son intimité.",
    "intimité",
    "Understanding a culture's humor marks true entry into its inner life.",
    "C1 culture mastery.",
    "Culture"
  ],
  [
    "fr-c1-225",
    "La subtilité d’un sous-entendu échappe aux traducteurs automatiques mais ravit l’oreille exercée.",
    "sous-entendu",
    "The subtlety of an undertone escapes machine translators yet delights a trained ear.",
    "C1 language mastery.",
    "Language"
  ],
  [
    "fr-c1-226",
    "C’est dans l’échange spontané que les structures les plus complexes deviennent réflexes.",
    "réflexes",
    "It is in spontaneous exchange that the most complex structures become second nature.",
    "C1 learning mastery.",
    "Learning"
  ],
  [
    "fr-c1-227",
    "Un esprit curieux trouve dans chaque voyage une leçon d’histoire, de géographie et d’humilité.",
    "curieux",
    "A curious mind finds in every journey a lesson in history, geography, and humility.",
    "C1 travel mastery.",
    "Travel"
  ],
  [
    "fr-c1-228",
    "Les grandes villes francophones conjuguent mémoire séculaire et création contemporaine.",
    "séculaire",
    "Great Francophone cities combine centuries-old memory with contemporary creation.",
    "C1 culture mastery.",
    "Culture"
  ],
  [
    "fr-c1-229",
    "L’architecture publique reflète l’idée qu’une société se fait du bien commun.",
    "bien commun",
    "Public architecture reflects the idea a society holds of the common good.",
    "C1 architecture mastery.",
    "Architecture"
  ],
  [
    "fr-c1-230",
    "La science progresse par approximations successives, toujours ouvertes à la réfutation.",
    "réfutation",
    "Science advances through successive approximations, always open to refutation.",
    "C1 science mastery.",
    "Science"
  ],
  [
    "fr-c1-231",
    "L’honnêteté intellectuelle commande de reconnaître les limites de sa propre analyse.",
    "honnêteté intellectuelle",
    "Intellectual honesty demands acknowledging the limits of one's own analysis.",
    "C1 ethics mastery.",
    "Ethics"
  ],
  [
    "fr-c1-232",
    "Une conclusion mesurée emporte souvent plus d’adhésion qu’une affirmation péremptoire.",
    "péremptoire",
    "A measured conclusion often wins more agreement than a peremptory claim.",
    "C1 rhetoric mastery.",
    "Rhetoric"
  ],
  [
    "fr-c1-233",
    "Le calme dans la controverse témoigne d’une véritable maîtrise de son sujet.",
    "controverse",
    "Calm amid controversy testifies to genuine mastery of one's subject.",
    "C1 rhetoric mastery.",
    "Rhetoric"
  ],
  [
    "fr-c1-234",
    "Les idées fécondes mûrissent volontiers dans le dialogue patient entre disciplines.",
    "mûrissent",
    "Fruitful ideas gladly mature in patient dialogue across disciplines.",
    "C1 academic mastery.",
    "Academic"
  ],
  [
    "fr-c1-235",
    "Préserver des espaces de silence favorise la clarté du jugement autant que la créativité.",
    "jugement",
    "Preserving spaces of silence fosters clarity of judgment as much as creativity.",
    "C1 life mastery.",
    "Life"
  ],
  [
    "fr-c1-236",
    "La qualité d’une question oriente déjà la fécondité de toute recherche.",
    "fécondité",
    "The quality of a question already shapes the fruitfulness of all research.",
    "C1 science mastery.",
    "Science"
  ],
  [
    "fr-c1-237",
    "Savoir résumer un dossier complexe en une page est un art rare et précieux.",
    "dossier complexe",
    "Knowing how to summarize a complex file on one page is a rare, valuable art.",
    "C1 work mastery.",
    "Work"
  ],
  [
    "fr-c1-238",
    "Les récits de voyage anciens révèlent combien notre regard sur l’ailleurs a évolué.",
    "l’ailleurs",
    "Old travelogues reveal how much our view of distant places has evolved.",
    "C1 literature mastery.",
    "Literature"
  ],
  [
    "fr-c1-239",
    "La musique de chambre exige une écoute réciproque d’une extrême finesse.",
    "réciproque",
    "Chamber music demands reciprocal listening of extreme delicacy.",
    "C1 arts mastery.",
    "Arts"
  ],
  [
    "fr-c1-240",
    "Le cinéma d’auteur continue d’interroger les mutations silencieuses de nos sociétés.",
    "mutations",
    "Auteur cinema continues to examine the quiet transformations of our societies.",
    "C1 arts mastery.",
    "Arts"
  ],
  [
    "fr-c1-241",
    "La gastronomie contemporaine marie technique rigoureuse et respect absolu du produit brut.",
    "produit brut",
    "Contemporary gastronomy marries rigorous technique with absolute respect for raw ingredients.",
    "C1 food mastery.",
    "Food"
  ],
  [
    "fr-c1-242",
    "L’artisanat numérique lui aussi gagne à cultiver le soin du détail invisible.",
    "détail invisible",
    "Digital craftsmanship too gains by cultivating care for invisible details.",
    "C1 design mastery.",
    "Design"
  ],
  [
    "fr-c1-243",
    "La fidélité à ses principes n’exclut nullement la souplesse dans les méthodes.",
    "souplesse",
    "Fidelity to one's principles in no way excludes flexibility in methods.",
    "C1 ethics mastery.",
    "Ethics"
  ],
  [
    "fr-c1-244",
    "Une communauté prospère lorsqu’elle valorise à la fois l’excellence et l’entraide.",
    "entraide",
    "A community thrives when it values both excellence and mutual support.",
    "C1 society mastery.",
    "Society"
  ],
  [
    "fr-c1-245",
    "Le goût du travail bien fait traverse les époques sans jamais se démoder.",
    "se démoder",
    "A taste for work well done spans the ages without ever going out of style.",
    "C1 craft mastery.",
    "Craft"
  ],
  [
    "fr-c1-246",
    "La lecture lente d’un classique offre un contrepoids salutaire au flux continu de l’actualité.",
    "salutaire",
    "Slow reading of a classic offers a salutary counterweight to the nonstop news feed.",
    "C1 reading mastery.",
    "Reading"
  ],
  [
    "fr-c1-247",
    "Chaque rencontre authentique rappelle la richesse inépuisable de la diversité humaine.",
    "inépuisable",
    "Every authentic encounter reminds us of the inexhaustible richness of human diversity.",
    "C1 people mastery.",
    "People"
  ],
  [
    "fr-c1-248",
    "La langue française récompense généreusement ceux qui prennent le temps de l’écouter.",
    "récompense",
    "The French language generously rewards those who take the time to listen to it.",
    "C1 learning mastery.",
    "Learning"
  ],
  [
    "fr-c1-249",
    "Avancer avec constance transforme peu à peu l’effort conscient en plaisir naturel.",
    "constance",
    "Moving forward with consistency gradually turns conscious effort into natural pleasure.",
    "C1 learning mastery.",
    "Learning"
  ],
  [
    "fr-c1-250",
    "Vous voici prêt à explorer les sommets stylistiques du niveau C2.",
    "sommets",
    "Here you are, ready to explore the stylistic peaks of level C2.",
    "C1 learning mastery.",
    "Learning"
  ]
];

export const frDeckC1Extra: DeckCard[] = mapFrDeck('C1', 'advanced', ROWS);

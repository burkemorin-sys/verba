import { DeckCard } from '../../types';
import { mapFrDeck, FrDeckTuple } from './deck';

const ROWS: FrDeckTuple[] = [
  [
    "fr-b2-1",
    "Bien qu’il ait travaillé tard, le rapport comporte encore deux zones d’ombre.",
    "ait travaillé",
    "Although he worked late, the report still has two gray areas.",
    "Bien que + subjonctif passé.",
    "Subjonctif Passé"
  ],
  [
    "fr-b2-2",
    "Je regrette qu’elle n’ait pas pu assister à la présentation finale.",
    "n’ait pas pu",
    "I regret that she could not attend the final presentation.",
    "Regret + subjonctif passé.",
    "Subjonctif Passé"
  ],
  [
    "fr-b2-3",
    "Je suis ravi que votre séjour à Montréal se soit si bien déroulé.",
    "se soit",
    "I am delighted that your stay in Montreal went so well.",
    "Reflexive subjonctif passé.",
    "Subjonctif Passé"
  ],
  [
    "fr-b2-4",
    "Si nous avions réservé plus tôt, nous aurions bénéficié d’un meilleur tarif.",
    "aurions bénéficié",
    "If we had booked earlier, we would have enjoyed a better rate.",
    "Third conditional: plus-que-parfait → cond. passé.",
    "Conditionals"
  ],
  [
    "fr-b2-5",
    "Si tu m’avais prévenu hier, je serais venu te chercher à l’aéroport.",
    "serais venu",
    "If you had warned me yesterday, I would have come pick you up at the airport.",
    "Venir takes être in cond. passé.",
    "Conditionals"
  ],
  [
    "fr-b2-6",
    "Tu aurais dû vérifier les horaires avant de quitter l’hôtel.",
    "aurais dû",
    "You should have checked the schedules before leaving the hotel.",
    "Devoir cond. passé = should have.",
    "Conditionals"
  ],
  [
    "fr-b2-7",
    "Nous aurions pu éviter ce retard en anticipant la livraison.",
    "aurions pu",
    "We could have avoided this delay by anticipating delivery.",
    "Pouvoir cond. passé = could have.",
    "Conditionals"
  ],
  [
    "fr-b2-8",
    "Voici le projet auquel notre équipe consacre l’essentiel de son énergie.",
    "auquel",
    "Here is the project to which our team devotes most of its energy.",
    "Consacrer à + masc. sg. → auquel.",
    "Complex Relatives"
  ],
  [
    "fr-b2-9",
    "La raison pour laquelle j’insiste tient à la sécurité des patients.",
    "pour laquelle",
    "The reason why I insist has to do with patient safety.",
    "Raison (fem. sg.) → pour laquelle.",
    "Complex Relatives"
  ],
  [
    "fr-b2-10",
    "Les enjeux auxquels nous faisons face exigent une vision à long terme.",
    "auxquels",
    "The challenges we face demand a long-term vision.",
    "Faire face à + masc. pl. → auxquels.",
    "Complex Relatives"
  ],
  [
    "fr-b2-11",
    "Les méthodes sur lesquelles repose cette étude sont rigoureusement validées.",
    "sur lesquelles",
    "The methods on which this study rests are rigorously validated.",
    "Méthodes (fem. pl.) → sur lesquelles.",
    "Complex Relatives"
  ],
  [
    "fr-b2-12",
    "C’est une hypothèse dont la pertinence reste à démontrer.",
    "pertinence",
    "It is a hypothesis whose relevance remains to be demonstrated.",
    "La pertinence = relevance.",
    "Academic"
  ],
  [
    "fr-b2-13",
    "Les décisions que la direction a prises hier entreront en vigueur lundi.",
    "prises",
    "The decisions management made yesterday will take effect Monday.",
    "Preceding direct object (fem. pl.) → prises.",
    "Participle Agreement"
  ],
  [
    "fr-b2-14",
    "Les lettres qu’elle m’a écrites témoignent d’une grande finesse.",
    "écrites",
    "The letters she wrote me testify to great subtlety.",
    "Preceding direct object (fem. pl.) → écrites.",
    "Participle Agreement"
  ],
  [
    "fr-b2-15",
    "Combien de pages avez-vous lues depuis le début de la semaine ?",
    "lues",
    "How many pages have you read since the start of the week?",
    "Combien de + fem. pl. precedes avoir → lues.",
    "Participle Agreement"
  ],
  [
    "fr-b2-16",
    "Dès que j’aurai reçu la validation, je lancerai la phase suivante.",
    "j’aurai reçu",
    "As soon as I have received approval, I will launch the next phase.",
    "Dès que + futur antérieur.",
    "Futur Antérieur"
  ],
  [
    "fr-b2-17",
    "Une fois que nous serons arrivés sur place, nous ferons le point.",
    "serons arrivés",
    "Once we have arrived on site, we will take stock.",
    "Une fois que + futur antérieur.",
    "Futur Antérieur"
  ],
  [
    "fr-b2-18",
    "D’ici la fin du trimestre, l’équipe aura doublé sa capacité de traitement.",
    "aura doublé",
    "By the end of the quarter, the team will have doubled its processing capacity.",
    "D’ici + futur antérieur.",
    "Futur Antérieur"
  ],
  [
    "fr-b2-19",
    "Je me permets de vous contacter afin de convenir d’un entretien.",
    "Je me permets de",
    "I am taking the liberty of contacting you to arrange a meeting.",
    "Polite French business opener.",
    "Professional"
  ],
  [
    "fr-b2-20",
    "Veuillez trouver ci-joint la synthèse complète de notre audit.",
    "ci-joint",
    "Please find attached the full summary of our audit.",
    "Standard email phrasing.",
    "Professional"
  ],
  [
    "fr-b2-21",
    "Je vous remercie par avance de bien vouloir nous confirmer votre présence.",
    "par avance",
    "Thank you in advance for kindly confirming your attendance.",
    "Formal business politeness.",
    "Professional"
  ],
  [
    "fr-b2-22",
    "Ce qui distingue ce modèle, c’est sa remarquable simplicité d’usage.",
    "Ce qui distingue",
    "What sets this model apart is its remarkable ease of use.",
    "Cleft emphasis.",
    "Emphasis"
  ],
  [
    "fr-b2-23",
    "Ce dont il faut surtout se méfier, ce sont les conclusions hâtives.",
    "Ce dont",
    "What one must especially beware of are hasty conclusions.",
    "Se méfier de → ce dont.",
    "Emphasis"
  ],
  [
    "fr-b2-24",
    "C’est précisément sur ce point que nos analyses divergent.",
    "divergent",
    "It is precisely on this point that our analyses diverge.",
    "Cleft + academic verb.",
    "Argumentation"
  ],
  [
    "fr-b2-25",
    "Le bilan est encourageant ; toutefois, plusieurs défis demeurent entiers.",
    "toutefois",
    "The assessment is encouraging; however, several challenges remain intact.",
    "Toutefois = however.",
    "Connectors"
  ],
  [
    "fr-b2-26",
    "Néanmoins, cette initiative mérite d’être soutenue dans la durée.",
    "Néanmoins",
    "Nevertheless, this initiative deserves sustained support.",
    "Néanmoins = nevertheless.",
    "Connectors"
  ],
  [
    "fr-b2-27",
    "Faute de financement suffisant, le projet pilote a dû être suspendu.",
    "Faute de",
    "For lack of sufficient funding, the pilot project had to be suspended.",
    "Faute de = for lack of.",
    "Connectors"
  ],
  [
    "fr-b2-28",
    "En dépit des critiques initiales, la réforme a porté ses fruits.",
    "En dépit des",
    "Despite initial criticism, the reform bore fruit.",
    "En dépit de = in spite of.",
    "Connectors"
  ],
  [
    "fr-b2-29",
    "La transition énergétique constitue un enjeu majeur pour la décennie.",
    "enjeu majeur",
    "The energy transition constitutes a major challenge for the decade.",
    "Un enjeu = a stake/issue.",
    "Media"
  ],
  [
    "fr-b2-30",
    "L’hôpital a mis en œuvre un protocole d’imagerie nettement plus rapide.",
    "mis en œuvre",
    "The hospital implemented a noticeably faster imaging protocol.",
    "Mettre en œuvre = implement.",
    "Medicine"
  ],
  [
    "fr-b2-31",
    "Ce rapport dresse un constat lucide sur l’état des infrastructures.",
    "constat",
    "This report draws a clear-eyed assessment of the state of infrastructure.",
    "Dresser un constat.",
    "Media"
  ],
  [
    "fr-b2-32",
    "Une telle démarche suppose une étroite concertation avec les habitants.",
    "démarche",
    "Such an approach presupposes close consultation with residents.",
    "Une démarche = approach/step.",
    "Civic"
  ],
  [
    "fr-b2-33",
    "Les chercheurs explorent plusieurs pistes prometteuses contre cette maladie.",
    "pistes",
    "Researchers are exploring several promising avenues against this disease.",
    "Une piste = lead/avenue.",
    "Science"
  ],
  [
    "fr-b2-34",
    "La fiabilité de ces résultats repose sur un échantillon très large.",
    "fiabilité",
    "The reliability of these results rests on a very large sample.",
    "La fiabilité = reliability.",
    "Science"
  ],
  [
    "fr-b2-35",
    "Il convient de distinguer une corrélation statistique d’un lien de causalité.",
    "causalité",
    "One must distinguish statistical correlation from a causal link.",
    "Il convient de = it is fitting to.",
    "Science"
  ],
  [
    "fr-b2-36",
    "L’essor du numérique a profondément bouleversé les métiers de la presse.",
    "essor",
    "The rise of digital technology has profoundly transformed journalism.",
    "L’essor = boom / rise.",
    "Media"
  ],
  [
    "fr-b2-37",
    "La sobriété énergétique ne signifie pas renoncer au confort quotidien.",
    "sobriété",
    "Energy moderation does not mean giving up everyday comfort.",
    "Environment.",
    "Environment"
  ],
  [
    "fr-b2-38",
    "Les collectivités locales investissent massivement dans les pistes cyclables.",
    "collectivités locales",
    "Local authorities are investing heavily in bike lanes.",
    "Civic vocabulary.",
    "Civic"
  ],
  [
    "fr-b2-39",
    "Au cas où vous auriez besoin d’un délai supplémentaire, faites-le-moi savoir.",
    "Au cas où",
    "In case you should need extra time, let me know.",
    "Au cas où + conditionnel.",
    "Conditionals"
  ],
  [
    "fr-b2-40",
    "À moins qu’il ne change d’avis d’ici demain, l’accord sera signé vendredi.",
    "À moins qu’",
    "Unless he changes his mind by tomorrow, the deal will be signed Friday.",
    "À moins que + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-b2-41",
    "Pourvu que le temps reste dégagé pendant toute la traversée !",
    "Pourvu que",
    "Let's hope the weather stays clear during the entire crossing!",
    "Pourvu que + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-b2-42",
    "Quoique le budget soit restreint, la programmation reste d’un très haut niveau.",
    "Quoique",
    "Although the budget is tight, the lineup remains of very high caliber.",
    "Quoique + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-b2-43",
    "Sans qu’on s’en rende compte, les habitudes de consommation ont muté.",
    "Sans qu’on",
    "Without anyone realizing it, consumption habits have shifted.",
    "Sans que + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-b2-44",
    "Je ne crois pas que cette mesure suffise à régler le problème de fond.",
    "suffise",
    "I do not believe this measure is enough to solve the root problem.",
    "Negated croire que + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-b2-45",
    "Penses-tu que nous ayons suffisamment de recul pour trancher aujourd’hui ?",
    "ayons",
    "Do you think we have enough perspective to decide today?",
    "Inverted penser que + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-b2-46",
    "Il est peu probable que la tendance s’inverse avant le printemps.",
    "s’inverse",
    "It is unlikely that the trend will reverse before spring.",
    "Peu probable que + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-b2-47",
    "C’est le seul candidat qui sache maîtriser à la fois la technique et le terrain.",
    "sache",
    "He is the only candidate who knows how to master both tech and field work.",
    "Superlative/seul + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-b2-48",
    "Nous cherchons un prestataire qui puisse livrer sous quarante-huit heures.",
    "puisse",
    "We are looking for a vendor who can deliver within forty-eight hours.",
    "Uncertain existence + subjunctive.",
    "Subjonctif"
  ],
  [
    "fr-b2-49",
    "J’espère qu’ils auront pris en compte l’ensemble de nos remarques.",
    "auront pris",
    "I hope they will have taken all our comments into account.",
    "Espérer que + indicative!",
    "Indicative Trap"
  ],
  [
    "fr-b2-50",
    "Il est évident que cette stratégie nécessite une coordination étroite.",
    "nécessite",
    "It is obvious that this strategy requires close coordination.",
    "Certainty → indicative.",
    "Indicative Trap"
  ],
  [
    "fr-b2-51",
    "Le ministre aurait annoncé un plan de rénovation pour les hôpitaux régionaux.",
    "aurait annoncé",
    "The minister has reportedly announced a renovation plan for regional hospitals.",
    "Journalistic conditional.",
    "Media"
  ],
  [
    "fr-b2-52",
    "Selon plusieurs sources, l’accord pourrait être finalisé dès cette semaine.",
    "pourrait",
    "According to several sources, the deal could be finalized this week.",
    "Press hedging.",
    "Media"
  ],
  [
    "fr-b2-53",
    "À force de persévérer, elle a décroché le poste dont elle rêvait.",
    "À force de",
    "Through sheer perseverance, she landed the job she dreamed of.",
    "À force de = by dint of.",
    "Idioms"
  ],
  [
    "fr-b2-54",
    "Il s’en est fallu de peu pour que le projet soit abandonné.",
    "s’en est fallu de peu",
    "The project came very close to being abandoned.",
    "Idiomatic B2 phrasing.",
    "Idioms"
  ],
  [
    "fr-b2-55",
    "Nous avons fait d’une pierre deux coups en combinant travail et visite.",
    "d’une pierre deux coups",
    "We killed two birds with one stone by combining work and sightseeing.",
    "Classic French idiom.",
    "Idioms"
  ],
  [
    "fr-b2-56",
    "Il a fini par tourner la page et se lancer dans une nouvelle aventure.",
    "tourner la page",
    "He ended up turning the page and embarking on a new adventure.",
    "Idiomatic metaphor.",
    "Idioms"
  ],
  [
    "fr-b2-57",
    "Cette explication tient parfaitement la route sur le plan logique.",
    "tient parfaitement la route",
    "This explanation holds up perfectly logically.",
    "Tenir la route = hold water.",
    "Idioms"
  ],
  [
    "fr-b2-58",
    "Mieux vaut prendre un peu de recul avant de réagir à chaud.",
    "à chaud",
    "It is better to step back a bit before reacting in the heat of the moment.",
    "À chaud = in the heat of the moment.",
    "Idioms"
  ],
  [
    "fr-b2-59",
    "La négociation a finalement abouti à un compromis satisfaisant pour chacun.",
    "abouti à",
    "The negotiation finally led to a compromise satisfactory to everyone.",
    "Aboutir à = result in.",
    "Work"
  ],
  [
    "fr-b2-60",
    "Le débat a mis en lumière des divergences jusqu’ici passées sous silence.",
    "mis en lumière",
    "The debate brought to light differences previously left unspoken.",
    "Mettre en lumière = highlight.",
    "Media"
  ],
  [
    "fr-b2-61",
    "Cette annonce a suscité de vives réactions dans toute la profession.",
    "suscité",
    "This announcement sparked strong reactions across the profession.",
    "High-leverage B2 verb: susciter (spark).",
    "Media"
  ],
  [
    "fr-b2-62",
    "L’accord vise à renforcer la coopération scientifique entre les deux pays.",
    "renforcer",
    "The agreement aims to strengthen scientific cooperation between the two countries.",
    "High-leverage B2 verb: renforcer (strengthen).",
    "Civic"
  ],
  [
    "fr-b2-63",
    "Il convient de souligner le rôle déterminant des équipes de terrain.",
    "souligner",
    "It is worth underscoring the decisive role of field teams.",
    "High-leverage B2 verb: souligner (underscore).",
    "Work"
  ],
  [
    "fr-b2-64",
    "Ce témoignage permet de nuancer une vision parfois trop simpliste.",
    "nuancer",
    "This testimony helps nuance a sometimes overly simplistic view.",
    "High-leverage B2 verb: nuancer (nuance).",
    "Argumentation"
  ],
  [
    "fr-b2-65",
    "Une bonne gestion consiste d’abord à anticiper les goulots d’étranglement.",
    "anticiper",
    "Good management first consists of anticipating bottlenecks.",
    "High-leverage B2 verb: anticiper (anticipate).",
    "Work"
  ],
  [
    "fr-b2-66",
    "Dans ce contexte, nous préférons privilégier la fiabilité à long terme.",
    "privilégier",
    "In this context, we prefer to prioritize long-term reliability.",
    "High-leverage B2 verb: privilégier (prioritize).",
    "Work"
  ],
  [
    "fr-b2-67",
    "Un plan d’action précis a été adopté pour remédier à ces dysfonctionnements.",
    "remédier",
    "A precise action plan was adopted to remedy these malfunctions.",
    "High-leverage B2 verb: remédier (remedy).",
    "Work"
  ],
  [
    "fr-b2-68",
    "Il n’est pas toujours aisé de concilier croissance économique et sobriété.",
    "concilier",
    "It is not always easy to reconcile economic growth with moderation.",
    "High-leverage B2 verb: concilier (reconcile).",
    "Society"
  ],
  [
    "fr-b2-69",
    "Ce label garantit la traçabilité complète des produits agricoles.",
    "garantit",
    "This label guarantees complete traceability of agricultural products.",
    "High-leverage B2 verb: garantir (guarantee).",
    "Economy"
  ],
  [
    "fr-b2-70",
    "L’aménagement de places ombragées favorise la convivialité en été.",
    "favorise",
    "Creating shaded squares fosters sociability in summer.",
    "High-leverage B2 verb: favoriser (foster).",
    "City"
  ],
  [
    "fr-b2-71",
    "La hausse des coûts a freiné plusieurs chantiers de rénovation.",
    "freiné",
    "Rising costs slowed down several renovation projects.",
    "High-leverage B2 verb: freiner (slow down).",
    "Economy"
  ],
  [
    "fr-b2-72",
    "Les échanges internationaux stimulent la créativité des laboratoires.",
    "stimulent",
    "International exchanges stimulate laboratory creativity.",
    "High-leverage B2 verb: stimuler (stimulate).",
    "Science"
  ],
  [
    "fr-b2-73",
    "Un comité indépendant sera chargé d’évaluer l’impact de la réforme.",
    "d’évaluer",
    "An independent committee will be tasked with evaluating the reform's impact.",
    "High-leverage B2 verb: évaluer (evaluate).",
    "Civic"
  ],
  [
    "fr-b2-74",
    "Les analyses complémentaires confirment le diagnostic initial.",
    "confirment",
    "Follow-up analyses confirm the initial diagnosis.",
    "High-leverage B2 verb: confirmer (confirm).",
    "Medicine"
  ],
  [
    "fr-b2-75",
    "L’examen d’imagerie a permis d’écarter toute complication grave.",
    "d’écarter",
    "The imaging exam made it possible to rule out any serious complication.",
    "High-leverage B2 verb: écarter (rule out).",
    "Medicine"
  ],
  [
    "fr-b2-76",
    "Un suivi régulier permet de dépister certaines pathologies bien plus tôt.",
    "dépister",
    "Regular follow-up allows certain conditions to be screened much earlier.",
    "High-leverage B2 verb: dépister (screen for).",
    "Medicine"
  ],
  [
    "fr-b2-77",
    "La région s’engage à préserver ses zones humides et ses forêts anciennes.",
    "préserver",
    "The region pledges to preserve its wetlands and old-growth forests.",
    "High-leverage B2 verb: préserver (preserve).",
    "Environment"
  ],
  [
    "fr-b2-78",
    "L’arrivée du haut débit a transformé l’attractivité des zones rurales.",
    "transformé",
    "The arrival of broadband transformed the appeal of rural areas.",
    "High-leverage B2 verb: transformer (transform).",
    "Society"
  ],
  [
    "fr-b2-79",
    "Les nouvelles mobilités redessinent peu à peu le visage des métropoles.",
    "redessinent",
    "New mobility options are gradually reshaping the face of big cities.",
    "High-leverage B2 verb: redessiner (reshape).",
    "City"
  ],
  [
    "fr-b2-80",
    "Ce séminaire nous a donné l’occasion d’approfondir un sujet passionnant.",
    "d’approfondir",
    "This seminar gave us the chance to delve deeper into a fascinating topic.",
    "High-leverage B2 verb: approfondir (deepen).",
    "Education"
  ],
  [
    "fr-b2-81",
    "Le comité a validé le budget à l’unanimité après deux heures de discussion.",
    "à l’unanimité",
    "The committee approved the budget unanimously after two hours of discussion.",
    "Formal consensus.",
    "Work"
  ],
  [
    "fr-b2-82",
    "La transparence des données renforce durablement la confiance du public.",
    "transparence",
    "Data transparency durably strengthens public trust.",
    "Civic.",
    "Civic"
  ],
  [
    "fr-b2-83",
    "Cette exposition rétrospective rassemble plus de cent œuvres prêtées par l’étranger.",
    "rétrospective",
    "This retrospective exhibition gathers over a hundred works lent from abroad.",
    "Arts.",
    "Arts"
  ],
  [
    "fr-b2-84",
    "Les artisans d’art perpétuent des techniques transmises depuis des siècles.",
    "perpétuent",
    "Master artisans perpetuate techniques handed down for centuries.",
    "Heritage.",
    "Culture"
  ],
  [
    "fr-b2-85",
    "Le débat public gagne en qualité lorsqu’on s’appuie sur des chiffres vérifiés.",
    "s’appuie sur",
    "Public debate gains in quality when grounded in verified figures.",
    "S’appuyer sur = rely on.",
    "Media"
  ],
  [
    "fr-b2-86",
    "Nous avons dû revoir notre feuille de route afin de respecter l’échéance.",
    "feuille de route",
    "We had to revise our roadmap in order to meet the deadline.",
    "Work vocabulary.",
    "Work"
  ],
  [
    "fr-b2-87",
    "L’échéance approche rapidement, mais l’équipe reste parfaitement mobilisée.",
    "échéance",
    "The deadline is approaching quickly, yet the team remains fully mobilized.",
    "Une échéance = deadline.",
    "Work"
  ],
  [
    "fr-b2-88",
    "Une communication claire en amont évite bien des frictions en aval.",
    "en amont",
    "Clear communication upstream avoids many frictions downstream.",
    "En amont / en aval.",
    "Work"
  ],
  [
    "fr-b2-89",
    "Ce retour d’expérience nous sera précieux pour le prochain lancement.",
    "retour d’expérience",
    "This lessons-learned review will be valuable for the next launch.",
    "Work vocabulary.",
    "Work"
  ],
  [
    "fr-b2-90",
    "Le partenariat repose sur un partage équitable des responsabilités.",
    "équitable",
    "The partnership rests on an equitable sharing of responsibilities.",
    "Business.",
    "Work"
  ],
  [
    "fr-b2-91",
    "L’innovation technologique n’a de sens que si elle répond à un besoin réel.",
    "besoin réel",
    "Technological innovation only makes sense if it answers a real need.",
    "Tech.",
    "Tech"
  ],
  [
    "fr-b2-92",
    "La protection de la vie privée devient un critère décisif pour les utilisateurs.",
    "vie privée",
    "Privacy protection is becoming a decisive criterion for users.",
    "Tech.",
    "Tech"
  ],
  [
    "fr-b2-93",
    "L’intelligence artificielle assiste les chercheurs dans le tri de vastes bases de données.",
    "bases de données",
    "Artificial intelligence assists researchers in sorting vast databases.",
    "Tech.",
    "Tech"
  ],
  [
    "fr-b2-94",
    "Encore faut-il former les équipes à interpréter ces outils avec esprit critique.",
    "esprit critique",
    "Still, teams must be trained to interpret these tools with critical thinking.",
    "Education.",
    "Tech"
  ],
  [
    "fr-b2-95",
    "Le bilinguisme stimule la souplesse cognitive tout au long de la vie.",
    "souplesse cognitive",
    "Bilingualism stimulates cognitive flexibility throughout life.",
    "Science.",
    "Learning"
  ],
  [
    "fr-b2-96",
    "La lecture régulière enrichit le vocabulaire sans effort conscient.",
    "conscient",
    "Regular reading enriches vocabulary without conscious effort.",
    "Learning.",
    "Learning"
  ],
  [
    "fr-b2-97",
    "S’exprimer avec précision demande moins de mots rares que de mots justes.",
    "mots justes",
    "Expressing oneself precisely requires fewer rare words than exact words.",
    "Style.",
    "Learning"
  ],
  [
    "fr-b2-98",
    "Le Québec défend avec vigueur la vitalité du français en Amérique du Nord.",
    "vitalité",
    "Quebec vigorously defends the vitality of French in North America.",
    "Québec.",
    "Culture"
  ],
  [
    "fr-b2-99",
    "Les universités francophones attirent des milliers d’étudiants chercheurs chaque année.",
    "chercheurs",
    "Francophone universities attract thousands of graduate researchers every year.",
    "Education.",
    "Education"
  ],
  [
    "fr-b2-100",
    "La gastronomie durable met l’accent sur les circuits courts et le zéro gaspillage.",
    "circuits courts",
    "Sustainable gastronomy emphasizes short supply chains and zero waste.",
    "Food.",
    "Environment"
  ],
  [
    "fr-b2-101",
    "Les agriculteurs biologiques redonnent vie aux sols épuisés par l’agriculture intensive.",
    "épuisés",
    "Organic farmers restore life to soils depleted by intensive farming.",
    "Environment.",
    "Environment"
  ],
  [
    "fr-b2-102",
    "La reforestation urbaine crée des îlots de fraîcheur précieux durant les canicules.",
    "îlots de fraîcheur",
    "Urban reforestation creates valuable cool islands during heatwaves.",
    "City.",
    "Environment"
  ],
  [
    "fr-b2-103",
    "Les musées gratuits favorisent l’accès à la culture pour tous les publics.",
    "l’accès à la culture",
    "Free museums promote access to culture for all audiences.",
    "Culture.",
    "Culture"
  ],
  [
    "fr-b2-104",
    "Le cinéma documentaire joue un rôle essentiel dans la compréhension du monde.",
    "documentaire",
    "Documentary cinema plays an essential role in understanding the world.",
    "Media.",
    "Arts"
  ],
  [
    "fr-b2-105",
    "Cette critique littéraire salue la maîtrise stylistique d’un premier roman.",
    "salue",
    "This literary review praises the stylistic mastery of a debut novel.",
    "Arts.",
    "Arts"
  ],
  [
    "fr-b2-106",
    "L’orchestre a reçu une ovation debout à l’issue du concerto.",
    "à l’issue du",
    "The orchestra received a standing ovation at the conclusion of the concerto.",
    "À l’issue de = at the end of.",
    "Arts"
  ],
  [
    "fr-b2-107",
    "Le patrimoine gastronomique évolue sans cesse au contact d’influences nouvelles.",
    "au contact d’",
    "Culinary heritage constantly evolves through contact with new influences.",
    "Culture.",
    "Culture"
  ],
  [
    "fr-b2-108",
    "Les voyageurs recherchent désormais des expériences plus lentes et immersives.",
    "immersives",
    "Travelers now seek slower, more immersive experiences.",
    "Travel.",
    "Travel"
  ],
  [
    "fr-b2-109",
    "Le train à grande vitesse relie Paris à Lyon en moins de deux heures.",
    "grande vitesse",
    "The high-speed train links Paris to Lyon in under two hours.",
    "Transit.",
    "Travel"
  ],
  [
    "fr-b2-110",
    "Les compagnies ferroviaires modernisent leurs rames pour accroître le confort.",
    "accroître",
    "Rail companies are modernizing their trainsets to increase comfort.",
    "Accroître = to increase.",
    "Travel"
  ],
  [
    "fr-b2-111",
    "Nous serons en mesure de livrer la version finale dès vendredi.",
    "en mesure de",
    "We will be able to deliver the final version by Friday.",
    "Key B2 connector/locution: en mesure de (able to).",
    "Work"
  ],
  [
    "fr-b2-112",
    "Seule une enquête approfondie sera à même de lever ces doutes.",
    "à même de",
    "Only a thorough inquiry will be capable of clearing up these doubts.",
    "Key B2 connector/locution: à même de (capable of).",
    "Academic"
  ],
  [
    "fr-b2-113",
    "Ce vieux quartier portuaire est en voie de réhabilitation complète.",
    "en voie de",
    "This old harbor district is in the process of complete revitalization.",
    "Key B2 connector/locution: en voie de (in the process of).",
    "City"
  ],
  [
    "fr-b2-114",
    "Plusieurs régions viticoles sont en proie à une sécheresse prolongée.",
    "en proie à",
    "Several wine regions are in the grip of a prolonged drought.",
    "Key B2 connector/locution: en proie à (in the grip of).",
    "Environment"
  ],
  [
    "fr-b2-115",
    "Nulle organisation n’est entièrement à l’abri d’une cyberattaque.",
    "à l’abri d’",
    "No organization is completely sheltered from a cyberattack.",
    "Key B2 connector/locution: à l’abri de (sheltered from).",
    "Tech"
  ],
  [
    "fr-b2-116",
    "La rapidité ne doit jamais primer au détriment de la rigueur clinique.",
    "au détriment de",
    "Speed must never come at the expense of clinical rigor.",
    "Key B2 connector/locution: au détriment de (at the expense of).",
    "Medicine"
  ],
  [
    "fr-b2-117",
    "Le trafic de transit a été dévié au profit des voies piétonnes.",
    "au profit de",
    "Through-traffic was diverted to the benefit of pedestrian streets.",
    "Key B2 connector/locution: au profit de (to the benefit of).",
    "City"
  ],
  [
    "fr-b2-118",
    "En vertu de cet accord, les étudiants peuvent étudier dans deux pays.",
    "en",
    "By virtue of this agreement, students can study in two countries.",
    "Key B2 connector/locution: en vertu de (by virtue of).",
    "Law"
  ],
  [
    "fr-b2-119",
    "Elle fait preuve d’une grande bienveillance à l’égard de ses collègues.",
    "à l’égard de",
    "She shows great goodwill toward her colleagues.",
    "Key B2 connector/locution: à l’égard de (toward / regarding).",
    "Politeness"
  ],
  [
    "fr-b2-120",
    "Quant aux résultats financiers, ils dépassent légèrement nos prévisions.",
    "Quant",
    "As for the financial results, they slightly exceed our forecasts.",
    "Key B2 connector/locution: quant à (as for).",
    "Business"
  ],
  [
    "fr-b2-121",
    "Ce succès est d’autant plus remarquable que le budget était modeste.",
    "d’autant plus",
    "This success is all the more remarkable as the budget was modest.",
    "Key B2 connector/locution: d’autant plus (all the more).",
    "Argumentation"
  ],
  [
    "fr-b2-122",
    "La méthode est rapide, sans pour autant sacrifier la précision.",
    "pour autant",
    "The method is fast, without for all that sacrificing precision.",
    "Key B2 connector/locution: pour autant (even so / for all that).",
    "Argumentation"
  ],
  [
    "fr-b2-123",
    "Les faits sont établis ; dès lors, la décision s’impose naturellement.",
    "dès lors",
    "The facts are established; consequently, the decision follows naturally.",
    "Key B2 connector/locution: dès lors (from then on / consequently).",
    "Argumentation"
  ],
  [
    "fr-b2-124",
    "Les inscriptions ont doublé ; par conséquent, nous ouvrons une seconde salle.",
    "par conséquent",
    "Registrations doubled; consequently, we are opening a second hall.",
    "Key B2 connector/locution: par conséquent (consequently).",
    "Connectors"
  ],
  [
    "fr-b2-125",
    "Ce manuel est clair ; en outre, il propose de nombreux exercices audio.",
    "en outre",
    "This manual is clear; furthermore, it offers many audio exercises.",
    "Key B2 connector/locution: en outre (furthermore).",
    "Connectors"
  ],
  [
    "fr-b2-126",
    "L’hôtel est idéalement situé et, de surcroît, remarquablement calme.",
    "de surcroît",
    "The hotel is ideally located and, moreover, remarkably quiet.",
    "Key B2 connector/locution: de surcroît (moreover / in addition).",
    "Connectors"
  ],
  [
    "fr-b2-127",
    "À cet égard, l’expérience canadienne offre des enseignements précieux.",
    "À cet égard",
    "In this respect, the Canadian experience offers valuable lessons.",
    "Key B2 connector/locution: à cet égard (in this respect).",
    "Academic"
  ],
  [
    "fr-b2-128",
    "En somme, la réforme répond aux attentes majeures du secteur.",
    "en",
    "In short, the reform answers the sector's major expectations.",
    "Key B2 connector/locution: en somme (in short / all in all).",
    "Connectors"
  ],
  [
    "fr-b2-129",
    "Tout compte fait, le report de deux semaines s’est avéré judicieux.",
    "Tout compte fait",
    "All things considered, the two-week postponement proved wise.",
    "Key B2 connector/locution: tout compte fait (all things considered).",
    "Connectors"
  ],
  [
    "fr-b2-130",
    "Nous préférons tout vérifier deux fois, quitte à partir un peu plus tard.",
    "quitte à",
    "We prefer checking everything twice, even if it means leaving a bit later.",
    "Key B2 connector/locution: quitte à (even if it means).",
    "Idioms"
  ],
  [
    "fr-b2-131",
    "Un compromis équilibré permet à chaque partie d’avancer sereinement.",
    "compromis",
    "A balanced compromise allows each party to move forward calmly.",
    "Key B2 noun: un compromis.",
    "Diplomacy"
  ],
  [
    "fr-b2-132",
    "La cohérence de l’argumentation a immédiatement convaincu le jury.",
    "cohérence",
    "The coherence of the argument immediately convinced the jury.",
    "Key B2 noun: la cohérence.",
    "Academic"
  ],
  [
    "fr-b2-133",
    "L’arrivée du train a provoqué un bouleversement durable dans la région.",
    "bouleversement",
    "The arrival of the train caused a lasting upheaval in the region.",
    "Key B2 noun: un bouleversement.",
    "History"
  ],
  [
    "fr-b2-134",
    "Des financements stables sont essentiels à la pérennité du centre culturel.",
    "pérennité",
    "Stable funding is essential to the sustainability of the cultural center.",
    "Key B2 noun: la pérennité.",
    "Economy"
  ],
  [
    "fr-b2-135",
    "La formation reste un levier puissant d’ascension professionnelle.",
    "levier",
    "Training remains a powerful lever for career advancement.",
    "Key B2 noun: un levier.",
    "Work"
  ],
  [
    "fr-b2-136",
    "La consultation citoyenne renforce la légitimité des décisions locales.",
    "légitimité",
    "Citizen consultation strengthens the legitimacy of local decisions.",
    "Key B2 noun: la légitimité.",
    "Civic"
  ],
  [
    "fr-b2-137",
    "C’est un paradoxe fascinant : plus on simplifie, plus le message porte.",
    "paradoxe",
    "It is a fascinating paradox: the more you simplify, the further the message carries.",
    "Key B2 noun: un paradoxe.",
    "Rhetoric"
  ],
  [
    "fr-b2-138",
    "Toute la subtilité de cette règle réside dans le contexte de la phrase.",
    "subtilité",
    "All the subtlety of this rule lies in the context of the sentence.",
    "Key B2 noun: la subtilité.",
    "Language"
  ],
  [
    "fr-b2-139",
    "Au-delà d’un certain seuil, la fatigue nuit gravement à la concentration.",
    "seuil",
    "Beyond a certain threshold, fatigue seriously harms concentration.",
    "Key B2 noun: un seuil.",
    "Health"
  ],
  [
    "fr-b2-140",
    "Sa rigueur analytique fait l’unanimité auprès de ses pairs.",
    "rigueur",
    "His/her analytical rigor earns unanimous praise from peers.",
    "Key B2 noun: la rigueur.",
    "Work"
  ],
  [
    "fr-b2-141",
    "Cette découverte médicale a marqué un tournant décisif au XXe siècle.",
    "tournant",
    "This medical discovery marked a decisive turning point in the 20th century.",
    "Key B2 noun: un tournant.",
    "Science"
  ],
  [
    "fr-b2-142",
    "Les forêts diversifiées montrent une meilleure résilience face aux tempêtes.",
    "résilience",
    "Diverse forests show better resilience in the face of storms.",
    "Key B2 noun: la résilience.",
    "Environment"
  ],
  [
    "fr-b2-143",
    "Voyager longuement aide à déconstruire bien des préjugés culturels.",
    "préjugé",
    "Traveling extensively helps dismantle many cultural prejudices.",
    "Key B2 noun: un préjugé.",
    "Society"
  ],
  [
    "fr-b2-144",
    "Un management fondé sur la bienveillance et l’exigence motive les équipes.",
    "bienveillance",
    "Management based on goodwill and high standards motivates teams.",
    "Key B2 noun: la bienveillance.",
    "Work"
  ],
  [
    "fr-b2-145",
    "Maîtriser le français constitue un atout précieux sur la scène internationale.",
    "atout",
    "Mastering French is a valuable asset on the international stage.",
    "Key B2 noun: un atout.",
    "Career"
  ],
  [
    "fr-b2-146",
    "On mesure rarement sur le moment toute la portée d’une innovation.",
    "portée",
    "One rarely gauges at the moment the full impact of an innovation.",
    "Key B2 noun: la portée.",
    "History"
  ],
  [
    "fr-b2-147",
    "Le sujet suscite un clivage marqué entre générations.",
    "clivage",
    "The topic sparks a marked divide between generations.",
    "Key B2 noun: un clivage.",
    "Society"
  ],
  [
    "fr-b2-148",
    "L’architecte a opté pour une sobriété élégante de pierre et de bois.",
    "sobriété",
    "The architect opted for an elegant restraint of stone and wood.",
    "Key B2 noun: la sobriété.",
    "Architecture"
  ],
  [
    "fr-b2-149",
    "Ces grands principes servent de repère lorsque la situation se complique.",
    "repère",
    "These core principles serve as a reference point when things get complex.",
    "Key B2 noun: un repère.",
    "Reflection"
  ],
  [
    "fr-b2-150",
    "Sa clairvoyance a permis à l’entreprise d’éviter une crise majeure.",
    "clairvoyance",
    "His/her foresight enabled the company to avoid a major crisis.",
    "Key B2 noun: la clairvoyance.",
    "Business"
  ],
  [
    "fr-b2-151",
    "Le bilan annuel témoigne d’une progression constante depuis trois ans.",
    "bilan",
    "The annual review reflects steady growth over the past three years.",
    "Key B2 noun: un bilan.",
    "Business"
  ],
  [
    "fr-b2-152",
    "Les cafés de quartier entretiennent une convivialité précieuse en ville.",
    "convivialité",
    "Neighborhood cafés nurture a precious sociability in the city.",
    "Key B2 noun: la convivialité.",
    "Culture"
  ],
  [
    "fr-b2-153",
    "Le tourisme à vélo connaît un essor remarquable le long de la Loire.",
    "essor",
    "Bike tourism is enjoying a remarkable boom along the Loire.",
    "Key B2 noun: un essor.",
    "Travel"
  ],
  [
    "fr-b2-154",
    "La maîtrise d’une langue s’acquiert par la constance bien plus que par le talent.",
    "maîtrise",
    "Mastery of a language is acquired through consistency far more than talent.",
    "Key B2 noun: la maîtrise.",
    "Learning"
  ],
  [
    "fr-b2-155",
    "Ce constat partagé ouvre la voie à des réformes concrètes.",
    "constat",
    "This shared finding paves the way for concrete reforms.",
    "Key B2 noun: un constat.",
    "Civic"
  ],
  [
    "fr-b2-156",
    "En radiologie, la précision du compte rendu oriente toute la prise en charge.",
    "précision",
    "In radiology, the precision of the report guides the entire care plan.",
    "Key B2 noun: la précision.",
    "Medicine"
  ],
  [
    "fr-b2-157",
    "Ce succès collectif a donné un nouvel élan à toute l’association.",
    "élan",
    "This collective success gave fresh momentum to the whole association.",
    "Key B2 noun: un élan.",
    "Society"
  ],
  [
    "fr-b2-158",
    "La diversité des paysages français étonne toujours les visiteurs étrangers.",
    "diversité",
    "The diversity of French landscapes always amazes foreign visitors.",
    "Key B2 noun: la diversité.",
    "Geography"
  ],
  [
    "fr-b2-159",
    "Réduire les émissions sans freiner l’économie reste un défi stimulant.",
    "défi",
    "Cutting emissions without slowing the economy remains a stimulating challenge.",
    "Key B2 noun: un défi.",
    "Environment"
  ],
  [
    "fr-b2-160",
    "Un commentaire juste fait toujours place à la nuance.",
    "nuance",
    "A fair comment always leaves room for nuance.",
    "Key B2 noun: la nuance.",
    "Rhetoric"
  ],
  [
    "fr-b2-161",
    "Je vous serais très reconnaissant de me transmettre ces chiffres avant midi.",
    "reconnaissant",
    "I would be very grateful if you could send me these figures before noon.",
    "Formal business conditional.",
    "Professional"
  ],
  [
    "fr-b2-162",
    "Il s’avère que la première hypothèse était la plus proche de la réalité.",
    "Il s’avère que",
    "It turns out that the first hypothesis was closest to reality.",
    "S’avérer = turn out to be.",
    "Academic"
  ],
  [
    "fr-b2-163",
    "Les travaux devraient s’achever d’ici la fin du printemps.",
    "devraient",
    "The work should be completed by the end of spring.",
    "Devoir conditional = should/is expected to.",
    "Media"
  ],
  [
    "fr-b2-164",
    "L’équipe a su tirer parti des retours clients pour affiner le produit.",
    "tirer parti des",
    "The team managed to take advantage of customer feedback to refine the product.",
    "Tirer parti de = make good use of.",
    "Work"
  ],
  [
    "fr-b2-165",
    "Nous avons pris le parti de privilégier la clarté sur l’exhaustivité.",
    "pris le parti de",
    "We made the deliberate choice to favor clarity over exhaustiveness.",
    "Prendre le parti de.",
    "Style"
  ],
  [
    "fr-b2-166",
    "Cette décision risque d’entraîner des répercussions imprévues à moyen terme.",
    "répercussions",
    "This decision risks triggering unforeseen repercussions in the medium term.",
    "Business & civic.",
    "Civic"
  ],
  [
    "fr-b2-167",
    "Il importe avant tout de préserver la qualité du dialogue social.",
    "Il importe",
    "Above all, it matters to preserve the quality of social dialogue.",
    "Importer = to matter.",
    "Civic"
  ],
  [
    "fr-b2-168",
    "Le conférencier a su captiver l’auditoire par des exemples concrets.",
    "auditoire",
    "The speaker managed to captivate the audience with concrete examples.",
    "Un auditoire = audience (listeners).",
    "Culture"
  ],
  [
    "fr-b2-169",
    "La région mise sur les énergies marines pour diversifier sa production.",
    "mise sur",
    "The region is betting on marine energy to diversify its output.",
    "Miser sur = bank/bet on.",
    "Environment"
  ],
  [
    "fr-b2-170",
    "Les chercheurs mettent en garde contre une interprétation trop rapide des données.",
    "mettent en garde",
    "Researchers warn against too hasty an interpretation of the data.",
    "Mettre en garde = warn.",
    "Science"
  ],
  [
    "fr-b2-171",
    "L’article passe en revue les principales tendances du marché immobilier.",
    "passe en revue",
    "The article reviews the main trends of the real estate market.",
    "Passer en revue = review.",
    "Economy"
  ],
  [
    "fr-b2-172",
    "Cette mesure entre dans le cadre d’un plan national de prévention.",
    "dans le cadre d’",
    "This measure falls within the framework of a national prevention plan.",
    "Dans le cadre de.",
    "Civic"
  ],
  [
    "fr-b2-173",
    "Nous avons convenu de faire le point chaque lundi matin.",
    "convenu de",
    "We agreed to check in every Monday morning.",
    "Convenir de = agree to.",
    "Work"
  ],
  [
    "fr-b2-174",
    "Il va sans dire que votre participation serait particulièrement appréciée.",
    "Il va sans dire",
    "It goes without saying that your participation would be especially appreciated.",
    "Formal idiom.",
    "Politeness"
  ],
  [
    "fr-b2-175",
    "L’ouvrage s’adresse aussi bien aux spécialistes qu’aux lecteurs curieux.",
    "s’adresse",
    "The book is aimed at specialists as well as curious readers.",
    "S’adresser à = be aimed at.",
    "Arts"
  ],
  [
    "fr-b2-176",
    "La pièce repose sur un malentendu comique habilement orchestré.",
    "malentendu",
    "The play rests on a cleverly orchestrated comic misunderstanding.",
    "Un malentendu = misunderstanding.",
    "Arts"
  ],
  [
    "fr-b2-177",
    "Le réseau de bibliothèques joue un rôle irremplaçable dans les petites communes.",
    "irremplaçable",
    "The library network plays an irreplaceable role in small towns.",
    "Civic.",
    "Culture"
  ],
  [
    "fr-b2-178",
    "Les échanges universitaires ouvrent souvent des horizons insoupçonnés.",
    "insoupçonnés",
    "University exchanges often open up unsuspected horizons.",
    "Education.",
    "Education"
  ],
  [
    "fr-b2-179",
    "La cuisine française contemporaine s’allège tout en restant gourmande.",
    "s’allège",
    "Contemporary French cuisine is getting lighter while staying delicious.",
    "Gastronomy.",
    "Food"
  ],
  [
    "fr-b2-180",
    "Les producteurs locaux s’organisent en coopératives pour vendre directement.",
    "coopératives",
    "Local producers organize into cooperatives to sell directly.",
    "Economy.",
    "Food"
  ],
  [
    "fr-b2-181",
    "La météo clémente a permis de maintenir tous les concerts en extérieur.",
    "clémente",
    "The mild weather allowed all outdoor concerts to go ahead.",
    "Clément(e) = mild (weather).",
    "Weather"
  ],
  [
    "fr-b2-182",
    "Un brouillard épais recouvrait encore la vallée au lever du jour.",
    "recouvrait",
    "Thick fog still blanketed the valley at daybreak.",
    "Descriptive imparfait.",
    "Nature"
  ],
  [
    "fr-b2-183",
    "Le sentier escarpé exige de bonnes chaussures et un peu d’endurance.",
    "escarpé",
    "The steep trail requires good shoes and a bit of endurance.",
    "Outdoors.",
    "Nature"
  ],
  [
    "fr-b2-184",
    "La restauration du théâtre a respecté fidèlement les plans d’origine.",
    "fidèlement",
    "The theater restoration faithfully respected the original plans.",
    "Architecture.",
    "Arts"
  ],
  [
    "fr-b2-185",
    "Les vitraux modernes dialoguent étonnamment bien avec la pierre ancienne.",
    "vitraux",
    "Modern stained-glass windows converse surprisingly well with ancient stone.",
    "Un vitrail → des vitraux.",
    "Architecture"
  ],
  [
    "fr-b2-186",
    "Le festival met à l’honneur chaque année une cinématographie invitée.",
    "cinématographie",
    "Each year the festival showcases a guest national cinema.",
    "Arts.",
    "Arts"
  ],
  [
    "fr-b2-187",
    "L’exposition invite le visiteur à porter un regard neuf sur le quotidien.",
    "regard neuf",
    "The exhibition invites the visitor to cast a fresh eye on everyday life.",
    "Arts.",
    "Arts"
  ],
  [
    "fr-b2-188",
    "Cette biographie éclaire d’un jour nouveau la correspondance de l’écrivain.",
    "éclaire d’un jour nouveau",
    "This biography sheds new light on the writer's correspondence.",
    "Literary idiom.",
    "Arts"
  ],
  [
    "fr-b2-189",
    "Le lecteur se laisse rapidement emporter par le rythme nerveux du récit.",
    "emporter",
    "The reader quickly gets swept away by the brisk pace of the narrative.",
    "Reading.",
    "Arts"
  ],
  [
    "fr-b2-190",
    "Les podcasts francophones offrent un accès précieux à la langue vivante.",
    "langue vivante",
    "Francophone podcasts offer valuable access to the living language.",
    "Learning.",
    "Media"
  ],
  [
    "fr-b2-191",
    "Alterner écoute active et prise de parole consolide rapidement les acquis.",
    "acquis",
    "Alternating active listening and speaking quickly consolidates what you've learned.",
    "Les acquis = acquired skills.",
    "Learning"
  ],
  [
    "fr-b2-192",
    "Il n’est jamais trop tard pour renouer avec une langue étudiée autrefois.",
    "renouer avec",
    "It is never too late to reconnect with a language studied long ago.",
    "Renouer avec = reconnect with.",
    "Learning"
  ],
  [
    "fr-b2-193",
    "La curiosité bienveillante transforme chaque échange en moment mémorable.",
    "bienveillante",
    "Kind curiosity turns every exchange into a memorable moment.",
    "People.",
    "People"
  ],
  [
    "fr-b2-194",
    "Les voyages en train invitent à contempler la lente transition des paysages.",
    "contempler",
    "Train journeys invite you to gaze at the slow transition of landscapes.",
    "Travel.",
    "Travel"
  ],
  [
    "fr-b2-195",
    "À Québec, la neige étouffe les bruits de la ville et crée une atmosphère feutrée.",
    "feutrée",
    "In Quebec City, snow muffles city noise and creates a hushed atmosphere.",
    "Québec.",
    "Nature"
  ],
  [
    "fr-b2-196",
    "Les terrasses montréalaises fleurissent dès les premiers beaux jours de mai.",
    "fleurissent",
    "Montreal terraces bloom at the very first sunny days of May.",
    "Québec.",
    "Culture"
  ],
  [
    "fr-b2-197",
    "En Provence, le chant des cigales annonce immanquablement l’arrivée de l’été.",
    "cigales",
    "In Provence, the song of cicadas unmistakably heralds summer's arrival.",
    "Culture.",
    "Nature"
  ],
  [
    "fr-b2-198",
    "Les halles historiques de Lyon célèbrent le savoir-faire de dizaines d’artisans.",
    "savoir-faire",
    "Lyon's historic food halls celebrate the craftsmanship of dozens of artisans.",
    "Food.",
    "Culture"
  ],
  [
    "fr-b2-199",
    "La côte normande marie plages immenses, vergers et mémoire historique.",
    "vergers",
    "The Normandy coast blends vast beaches, orchards, and historical memory.",
    "Geography.",
    "Travel"
  ],
  [
    "fr-b2-200",
    "Les villages perchés du Luberon dominent des collines couvertes de vignes.",
    "perchés",
    "The hilltop villages of the Luberon overlook vine-covered hills.",
    "Geography.",
    "Travel"
  ],
  [
    "fr-b2-201",
    "L’océan Atlantique façonne depuis toujours le caractère indépendant de la Bretagne.",
    "façonne",
    "The Atlantic Ocean has always shaped Brittany's independent spirit.",
    "Geography.",
    "Culture"
  ],
  [
    "fr-b2-202",
    "Le port de Bordeaux a retrouvé toute sa splendeur grâce à la piétonnisation.",
    "splendeur",
    "Bordeaux's waterfront regained all its splendor thanks to pedestrianization.",
    "City.",
    "Architecture"
  ],
  [
    "fr-b2-203",
    "Les jardins à la française jouent sur la symétrie et la perspective.",
    "symétrie",
    "Formal French gardens play on symmetry and perspective.",
    "Arts.",
    "Culture"
  ],
  [
    "fr-b2-204",
    "La musique de chambre retrouve un public jeune dans des lieux insolites.",
    "insolites",
    "Chamber music is finding a young audience in unusual venues.",
    "Insolite = unusual/unexpected.",
    "Arts"
  ],
  [
    "fr-b2-205",
    "Les librairies indépendantes restent le cœur battant de nombreux quartiers.",
    "cœur battant",
    "Independent bookshops remain the beating heart of many neighborhoods.",
    "Culture.",
    "City"
  ],
  [
    "fr-b2-206",
    "Le bénévolat associatif tisse des liens solides au-delà des générations.",
    "tisse des liens",
    "Community volunteering weaves strong ties across generations.",
    "Tisser des liens = build ties.",
    "Society"
  ],
  [
    "fr-b2-207",
    "La prévention routière a permis de réduire sensiblement le nombre d’accidents.",
    "sensiblement",
    "Road safety prevention noticeably reduced the number of accidents.",
    "Sensiblement = noticeably.",
    "Civic"
  ],
  [
    "fr-b2-208",
    "Les énergies propres deviennent compétitives même sans subvention majeure.",
    "compétitives",
    "Clean energies are becoming competitive even without major subsidies.",
    "Economy.",
    "Environment"
  ],
  [
    "fr-b2-209",
    "La médecine personnalisée adapte les traitements au profil de chaque patient.",
    "profil",
    "Personalized medicine tailors treatments to each patient's profile.",
    "Medicine.",
    "Medicine"
  ],
  [
    "fr-b2-210",
    "La téléconsultation facilite l’accès aux soins dans les zones isolées.",
    "téléconsultation",
    "Teleconsultation facilitates access to care in remote areas.",
    "Medicine.",
    "Medicine"
  ],
  [
    "fr-b2-211",
    "Un sommeil réparateur joue un rôle majeur dans l’équilibre immunitaire.",
    "réparateur",
    "Restorative sleep plays a major role in immune balance.",
    "Health.",
    "Health"
  ],
  [
    "fr-b2-212",
    "L’activité physique modérée mais régulière protège durablement le cœur.",
    "durablement",
    "Moderate yet regular physical activity durably protects the heart.",
    "Health.",
    "Health"
  ],
  [
    "fr-b2-213",
    "La cuisine méditerranéenne associe plaisir gustatif et bienfaits nutritionnels.",
    "bienfaits",
    "Mediterranean cuisine combines culinary pleasure with nutritional benefits.",
    "Health.",
    "Food"
  ],
  [
    "fr-b2-214",
    "Les entreprises responsables intègrent désormais des critères environnementaux.",
    "critères",
    "Responsible companies now integrate environmental criteria.",
    "Business.",
    "Work"
  ],
  [
    "fr-b2-215",
    "La clarté d’un exposé dépend d’abord de la qualité de sa structure.",
    "exposé",
    "The clarity of a presentation depends first on the quality of its structure.",
    "Work.",
    "Work"
  ],
  [
    "fr-b2-216",
    "Savoir écouter attentivement est souvent plus persuasif que parler longtemps.",
    "persuasif",
    "Knowing how to listen attentively is often more persuasive than speaking at length.",
    "Communication.",
    "Work"
  ],
  [
    "fr-b2-217",
    "Un désaccord exprimé avec respect fait souvent émerger de meilleures idées.",
    "émerger",
    "A disagreement expressed respectfully often brings out better ideas.",
    "Work.",
    "Work"
  ],
  [
    "fr-b2-218",
    "La confiance au sein d’une équipe se construit par la fiabilité au quotidien.",
    "au sein d’",
    "Trust within a team is built through day-to-day reliability.",
    "Au sein de = within.",
    "Work"
  ],
  [
    "fr-b2-219",
    "Prendre le temps de célébrer les étapes accomplies entretient l’élan collectif.",
    "entretient",
    "Taking time to celebrate completed milestones sustains collective momentum.",
    "Work.",
    "Work"
  ],
  [
    "fr-b2-220",
    "La formation tout au long de la vie répond à l’évolution rapide des métiers.",
    "tout au long de",
    "Lifelong learning responds to the rapid evolution of professions.",
    "Education.",
    "Work"
  ],
  [
    "fr-b2-221",
    "Les outils numériques doivent rester au service de l’humain et non l’inverse.",
    "l’inverse",
    "Digital tools must remain in service of humans and not the reverse.",
    "Tech.",
    "Tech"
  ],
  [
    "fr-b2-222",
    "La cybersécurité repose autant sur les réflexes humains que sur les logiciels.",
    "réflexes",
    "Cybersecurity rests as much on human habits as on software.",
    "Tech.",
    "Tech"
  ],
  [
    "fr-b2-223",
    "Une sauvegarde automatique épargne bien des déconvenues en cas de panne.",
    "épargne",
    "Automatic backups spare many headaches in the event of a failure.",
    "Tech.",
    "Tech"
  ],
  [
    "fr-b2-224",
    "Les données ouvertes permettent aux citoyens de mieux comprendre les budgets publics.",
    "données ouvertes",
    "Open data allows citizens to better understand public budgets.",
    "Civic.",
    "Tech"
  ],
  [
    "fr-b2-225",
    "L’esprit d’équipe transforme une contrainte technique en défi collectif.",
    "esprit d’équipe",
    "Team spirit turns a technical constraint into a collective challenge.",
    "Work.",
    "Work"
  ],
  [
    "fr-b2-226",
    "Il faut savoir déléguer avec confiance pour permettre à chacun de grandir.",
    "déléguer",
    "One must know how to delegate with trust to let everyone grow.",
    "Management.",
    "Work"
  ],
  [
    "fr-b2-227",
    "La simplicité volontaire séduit ceux qui souhaitent retrouver l’essentiel.",
    "l’essentiel",
    "Voluntary simplicity appeals to those who wish to rediscover what matters.",
    "Society.",
    "Society"
  ],
  [
    "fr-b2-228",
    "Un livre bien choisi accompagne longtemps les réflexions de son lecteur.",
    "accompagne",
    "A well-chosen book long accompanies its reader's reflections.",
    "Reading.",
    "Arts"
  ],
  [
    "fr-b2-229",
    "La photographie de rue saisit la poésie fugace des gestes ordinaires.",
    "fugace",
    "Street photography captures the fleeting poetry of ordinary gestures.",
    "Fugace = fleeting.",
    "Arts"
  ],
  [
    "fr-b2-230",
    "L’architecture bioclimatique tire parti du soleil et de la ventilation naturelle.",
    "bioclimatique",
    "Bioclimatic architecture takes advantage of the sun and natural ventilation.",
    "Architecture.",
    "Environment"
  ],
  [
    "fr-b2-231",
    "Les jardins partagés redonnent une place à la nature au cœur des immeubles.",
    "jardins partagés",
    "Community gardens restore a place for nature amid apartment buildings.",
    "City.",
    "Environment"
  ],
  [
    "fr-b2-232",
    "La biodiversité urbaine surprend souvent par sa richesse insoupçonnée.",
    "biodiversité",
    "Urban biodiversity often surprises with its unsuspected richness.",
    "Environment.",
    "Nature"
  ],
  [
    "fr-b2-233",
    "Observer les oiseaux migrateurs rappelle l’interdépendance des continents.",
    "migrateurs",
    "Watching migratory birds reminds us of the interdependence of continents.",
    "Nature.",
    "Nature"
  ],
  [
    "fr-b2-234",
    "La montagne enseigne l’humilité face aux éléments et le goût de l’effort.",
    "humilité",
    "The mountains teach humility before the elements and a taste for effort.",
    "Outdoors.",
    "Nature"
  ],
  [
    "fr-b2-235",
    "Naviguer à la voile demande une lecture attentive du vent et des courants.",
    "courants",
    "Sailing requires an attentive reading of wind and currents.",
    "Outdoors.",
    "Nature"
  ],
  [
    "fr-b2-236",
    "Le plaisir d’apprendre renaît dès qu’on relie la langue à ses passions.",
    "renaît",
    "The joy of learning is reborn as soon as you link the language to your passions.",
    "Learning.",
    "Learning"
  ],
  [
    "fr-b2-237",
    "À ce stade, vous êtes parfaitement prêt à aborder la presse francophone.",
    "À ce stade",
    "At this stage, you are completely ready to tackle the Francophone press.",
    "Milestone.",
    "Learning"
  ],
  [
    "fr-b2-238",
    "Chaque texte authentique vous rapproche d’une aisance véritablement naturelle.",
    "aisance",
    "Each authentic text brings you closer to truly natural ease.",
    "L’aisance = ease/fluency.",
    "Learning"
  ],
  [
    "fr-b2-239",
    "Félicitations pour la régularité dont vous faites preuve jusqu’ici !",
    "faites preuve",
    "Congratulations on the consistency you have shown so far!",
    "Faire preuve de = demonstrate.",
    "Politeness"
  ],
  [
    "fr-b2-240",
    "La richesse du français se révèle pleinement au fil des lectures et des voyages.",
    "au fil des",
    "The richness of French reveals itself fully over the course of readings and travels.",
    "Au fil de = over the course of.",
    "Culture"
  ],
  [
    "fr-b2-241",
    "Nous avons profité d’une accalmie pour gravir le dernier tronçon du sentier.",
    "accalmie",
    "We took advantage of a lull to climb the final stretch of the trail.",
    "Une accalmie = a lull.",
    "Nature"
  ],
  [
    "fr-b2-242",
    "Le guide a su rendre vivante une période historique pourtant très complexe.",
    "rendre vivante",
    "The guide managed to bring to life a historical period that was nevertheless very complex.",
    "History.",
    "Culture"
  ],
  [
    "fr-b2-243",
    "Les archives municipales conservent des plans de la ville vieux de trois siècles.",
    "archives",
    "The municipal archives preserve city maps three centuries old.",
    "History.",
    "Culture"
  ],
  [
    "fr-b2-244",
    "La restauration de ce moulin à vent a mobilisé des dizaines de bénévoles.",
    "mobilisé",
    "The restoration of this windmill mobilized dozens of volunteers.",
    "Heritage.",
    "Society"
  ],
  [
    "fr-b2-245",
    "Un échange culturel réussi laisse toujours une empreinte durable.",
    "empreinte",
    "A successful cultural exchange always leaves a lasting imprint.",
    "Une empreinte = imprint.",
    "Culture"
  ],
  [
    "fr-b2-246",
    "Les saveurs simples, préparées avec soin, restent souvent les plus mémorables.",
    "avec soin",
    "Simple flavors, prepared with care, often remain the most memorable.",
    "Food.",
    "Food"
  ],
  [
    "fr-b2-247",
    "La courtoisie n’exclut nullement la franchise dans une discussion sérieuse.",
    "franchise",
    "Courtesy in no way excludes candor in a serious discussion.",
    "Communication.",
    "People"
  ],
  [
    "fr-b2-248",
    "Savourez le chemin parcouru : votre français gagne en finesse chaque jour.",
    "finesse",
    "Savor how far you have come: your French gains in finesse every day.",
    "Milestone.",
    "Learning"
  ],
  [
    "fr-b2-249",
    "Une question bien posée contient déjà la moitié de sa réponse.",
    "posée",
    "A well-asked question already contains half of its answer.",
    "Wisdom.",
    "Rhetoric"
  ],
  [
    "fr-b2-250",
    "La clarté de pensée et la clarté d’expression se renforcent mutuellement.",
    "mutuellement",
    "Clarity of thought and clarity of expression reinforce each other.",
    "Style.",
    "Rhetoric"
  ]
];

export const frDeckB2Extra: DeckCard[] = mapFrDeck('B2', 'top-3000', ROWS);

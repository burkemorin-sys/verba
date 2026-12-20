import { RoleplayScenario, ShadowingItem } from '../../types';

export const frenchShadowing: ShadowingItem[] = [
  // A1 (4)
  {
    id: 'fr-sh-1',
    level: 'A1',
    text: 'Bonjour ! Je voudrais un café crème et un croissant, s’il vous plaît.',
    english: 'Hello! I would like a café crème and a croissant, please.',
    focus: 'Polite conditional (je voudrais) & liaison in vous plaît'
  },
  {
    id: 'fr-sh-2',
    level: 'A1',
    text: 'Excusez-moi, où se trouve la station de métro la plus proche ?',
    english: 'Excuse me, where is the nearest metro station?',
    focus: 'Clear rounded u/ou (trouve) & rising question melody'
  },
  {
    id: 'fr-sh-3',
    level: 'A1',
    text: {
      'fr-FR': 'Merci beaucoup, passez un très bon week-end !',
      'fr-CA': 'Merci beaucoup, passez une très belle fin de semaine !'
    },
    english: 'Thank you very much, have a great weekend!',
    focus: 'Warm French cadence & France vs. Québec phrasing'
  },
  {
    id: 'fr-sh-4',
    level: 'A1',
    text: 'J’habite près du parc et j’aime marcher le matin.',
    english: 'I live near the park and I like to walk in the morning.',
    focus: 'Elision (j’habite, j’aime) & silent final consonants'
  },
  // A2 (4)
  {
    id: 'fr-sh-5',
    level: 'A2',
    text: 'Hier matin, nous sommes allés au marché et nous avons acheté des fraises.',
    english: 'Yesterday morning we went to the market and bought strawberries.',
    focus: 'Liaison in sommes allés & nous avons'
  },
  {
    id: 'fr-sh-6',
    level: 'A2',
    text: 'Quand j’étais enfant, je passais toutes mes vacances chez mes grands-parents.',
    english: 'When I was a child, I spent all my vacations at my grandparents’ house.',
    focus: 'Imparfait flow & nasal vowels (enfant, vacances, grands)'
  },
  {
    id: 'fr-sh-7',
    level: 'A2',
    text: {
      'fr-FR': 'Je vais prendre le petit-déjeuner en terrasse avant de partir.',
      'fr-CA': 'Je vais prendre mon déjeuner sur la terrasse avant de partir.'
    },
    english: 'I am going to have breakfast on the terrace before leaving.',
    focus: 'Near future (je vais prendre) & smooth r-linking'
  },
  {
    id: 'fr-sh-8',
    level: 'A2',
    text: 'Pouvez-vous me recommander un bon petit restaurant dans le quartier ?',
    english: 'Can you recommend a good little restaurant in the neighborhood?',
    focus: 'Polite inversion (Pouvez-vous) & nasal -an/-on contrast'
  },
  // B1 (4)
  {
    id: 'fr-sh-9',
    level: 'B1',
    text: 'Si j’avais plus de temps libre, j’apprendrais à jouer du piano et à cuisiner.',
    english: 'If I had more free time, I would learn to play the piano and cook.',
    focus: 'Imparfait + conditionnel rhythm & smooth liaison'
  },
  {
    id: 'fr-sh-10',
    level: 'B1',
    text: 'C’est un livre passionnant dont tout le monde parle depuis sa sortie.',
    english: 'It is a fascinating book that everyone has been talking about since its release.',
    focus: 'Relative pronoun dont & even syllable timing'
  },
  {
    id: 'fr-sh-11',
    level: 'B1',
    text: 'Nous nous sommes perdus dans les ruelles, mais nous avons découvert une place magnifique.',
    english: 'We got lost in the narrow streets, but we discovered a magnificent square.',
    focus: 'Reflexive passé composé & palatal gn (magnifique)'
  },
  {
    id: 'fr-sh-12',
    level: 'B1',
    text: 'À mon avis, apprendre une langue demande surtout de la régularité chaque jour.',
    english: 'In my opinion, learning a language above all requires daily consistency.',
    focus: 'Opinion framing & clear vowel distinctions'
  },
  // B2 (4)
  {
    id: 'fr-sh-13',
    level: 'B2',
    text: 'Il est essentiel que nous prenions en compte les conséquences à long terme.',
    english: 'It is essential that we take the long-term consequences into account.',
    focus: 'Subjunctive phrasing (que nous prenions) & formal stress'
  },
  {
    id: 'fr-sh-14',
    level: 'B2',
    text: 'Bien que le projet ait pris du retard, la qualité finale dépasse nos attentes.',
    english: 'Although the project fell behind schedule, the final quality exceeds our expectations.',
    focus: 'Concessive intonation (Bien que ... ait pris)'
  },
  {
    id: 'fr-sh-15',
    level: 'B2',
    text: 'Si nous avions réservé plus tôt, nous aurions pu profiter du tarif réduit.',
    english: 'If we had booked earlier, we could have taken advantage of the reduced fare.',
    focus: 'Plus-que-parfait + conditionnel passé cadence'
  },
  {
    id: 'fr-sh-16',
    level: 'B2',
    text: 'Ce qui m’a le plus frappé, c’est la chaleur de l’accueil dans cette région.',
    english: 'What struck me most was the warmth of the welcome in that region.',
    focus: 'Cleft emphasis (Ce qui ... c’est)'
  },
  // C1 (4)
  {
    id: 'fr-sh-17',
    level: 'C1',
    text: 'Force est de constater que cette réforme suscite autant d’espoirs que de réserves.',
    english: 'One must acknowledge that this reform sparks as much hope as reservations.',
    focus: 'Executive C1 phrasing & balanced clause rhythm'
  },
  {
    id: 'fr-sh-18',
    level: 'C1',
    text: 'En dépit des obstacles initiaux, l’équipe a su préserver sa cohésion et sa rigueur.',
    english: 'Despite the initial obstacles, the team managed to preserve its cohesion and rigor.',
    focus: 'Elevated connectors & savoir + infinitive ("managed to")'
  },
  {
    id: 'fr-sh-19',
    level: 'C1',
    text: 'Il conviendrait de nuancer cette analyse afin d’éviter toute généralisation hâtive.',
    english: 'It would be advisable to nuance this analysis in order to avoid any hasty generalization.',
    focus: 'Diplomatic conditional (Il conviendrait de) & crisp diction'
  },
  {
    id: 'fr-sh-20',
    level: 'C1',
    text: 'Quitte à revoir notre calendrier, mieux vaut livrer un travail irréprochable.',
    english: 'Even if it means revising our schedule, it is better to deliver impeccable work.',
    focus: 'Idiomatic concession (Quitte à ... mieux vaut)'
  },
  // C2 (4)
  {
    id: 'fr-sh-21',
    level: 'C2',
    text: 'Aussi séduisante que paraisse cette hypothèse, elle résiste mal à l’épreuve des faits.',
    english: 'As appealing as this hypothesis may seem, it holds up poorly against the facts.',
    focus: 'C2 concessive subjunctive & polished rhetorical pacing'
  },
  {
    id: 'fr-sh-22',
    level: 'C2',
    text: 'Encore faut-il distinguer l’essentiel de l’accessoire avant de trancher définitivement.',
    english: 'Still, one must distinguish the essential from the incidental before deciding definitively.',
    focus: 'Stylistic inversion (Encore faut-il) & crisp articulation'
  },
  {
    id: 'fr-sh-23',
    level: 'C2',
    text: 'Quoi qu’il en soit, la clarté de l’argumentation l’emporte toujours sur l’emphase.',
    english: 'Be that as it may, clarity of argument always prevails over bombast.',
    focus: 'High-register idiom (l’emporter sur) & smooth phrasing'
  },
  {
    id: 'fr-sh-24',
    level: 'C2',
    text: 'C’est précisément à la croisée de la rigueur et de l’intuition que naissent les grandes idées.',
    english: 'It is precisely at the crossroads of rigor and intuition that great ideas are born.',
    focus: 'Literary cleft structure & inverted subject (que naissent)'
  }
];

export const frenchRoleplays: RoleplayScenario[] = [
  // A1 (1)
  {
    id: 'fr-rp-cafe',
    title: 'À la boulangerie-café',
    level: 'A1',
    setting: 'A neighborhood bakery-café in Paris or Old Montreal at 8:30 AM.',
    partnerRole: 'Serveur / Serveuse',
    turns: [
      {
        id: 't1',
        partnerLine: 'Bonjour ! Qu’est-ce que je vous sers ce matin ?',
        partnerEnglish: 'Hello! What can I get you this morning?',
        userPrompt: 'Greet them politely and order a café crème and a croissant.',
        hints: ['Bonjour ! Je voudrais...', 'un café crème et un croissant, s’il vous plaît.'],
        quickReplies: ['Bonjour ! Je voudrais un café crème et un croissant, s’il vous plaît.'],
        modelAnswer: 'Bonjour ! Je voudrais un café crème et un croissant au beurre, s’il vous plaît.',
        modelEnglish: 'Hello! I would like a café crème and a butter croissant, please.'
      },
      {
        id: 't2',
        partnerLine: 'Très bien. Ce sera sur place ou à emporter ?',
        partnerEnglish: 'Very well. Will that be for here or to go?',
        userPrompt: 'Say you will have it here and ask for a glass of water too.',
        hints: ['Sur place, s’il vous plaît.', 'Est-ce que je peux avoir un verre d’eau ?'],
        quickReplies: ['Sur place, s’il vous plaît. Je peux aussi avoir un verre d’eau ?'],
        modelAnswer: 'Sur place, merci. Est-ce que je pourrais aussi avoir une carafe d’eau, s’il vous plaît ?',
        modelEnglish: 'For here, thanks. Could I also have a carafe of water, please?'
      },
      {
        id: 't3',
        partnerLine: {
          'fr-FR': 'Tout de suite ! Ça vous fait cinq euros vingt. Vous réglez par carte ?',
          'fr-CA': 'Tout de suite ! Ça vous fait sept dollars cinquante. Vous payez par carte ?'
        },
        partnerEnglish: 'Right away! That comes to 5.20€ / $7.50. Are you paying by card?',
        userPrompt: 'Confirm you will pay by card and thank them.',
        hints: ['Oui, par carte, s’il vous plaît.', 'Merci beaucoup !'],
        quickReplies: ['Oui, par carte, s’il vous plaît. Merci beaucoup !'],
        modelAnswer: 'Oui, je vais payer par carte sans contact. Merci beaucoup et bonne journée !',
        modelEnglish: 'Yes, I will pay by contactless card. Thank you very much and have a good day!'
      }
    ]
  },
  // A2 (2)
  {
    id: 'fr-rp-hotel',
    title: 'Arrivée à l’hôtel',
    level: 'A2',
    setting: 'Front desk of a boutique hotel in Lyon after a late train arrival.',
    partnerRole: 'Réceptionniste',
    turns: [
      {
        id: 't1',
        partnerLine: 'Bonsoir et bienvenue à l’Hôtel Bellecour. Vous avez une réservation ?',
        partnerEnglish: 'Good evening and welcome to Hôtel Bellecour. Do you have a reservation?',
        userPrompt: 'Confirm your reservation for three nights and ask if a quiet room is available.',
        hints: ['Bonsoir, j’ai réservé pour trois nuits.', 'Est-ce possible d’avoir une chambre calme ?'],
        quickReplies: ['Bonsoir ! Oui, j’ai une réservation pour trois nuits. Auriez-vous une chambre calme ?'],
        modelAnswer: 'Bonsoir ! Oui, j’ai réservé une chambre pour trois nuits. Si possible, j’aimerais une chambre côté cour.',
        modelEnglish: 'Good evening! Yes, I booked a room for three nights. If possible, I would like a courtyard room.'
      },
      {
        id: 't2',
        partnerLine: 'Parfait, j’ai justement la chambre 304 côté cour. Voici votre clé. Avez-vous des questions ?',
        partnerEnglish: 'Perfect, I have room 304 facing the courtyard. Here is your key. Do you have any questions?',
        userPrompt: 'Ask what time breakfast is served and for the Wi-Fi password.',
        hints: ['À quelle heure est servi le petit-déjeuner ?', 'Quel est le code du Wi-Fi ?'],
        quickReplies: ['Merci ! À quelle heure est le petit-déjeuner, et quel est le mot de passe du Wi-Fi ?'],
        modelAnswer: 'Merci beaucoup ! À quelle heure sert-on le petit-déjeuner demain matin, et puis-je avoir le code Wi-Fi ?',
        modelEnglish: 'Thank you very much! What time is breakfast served tomorrow morning, and may I have the Wi-Fi code?'
      }
    ]
  },
  {
    id: 'fr-rp-train',
    title: 'À la gare — Changer un billet',
    level: 'A2',
    setting: 'Ticket counter at Gare de Lyon when your earlier train was delayed.',
    partnerRole: 'Agent SNCF',
    turns: [
      {
        id: 't1',
        partnerLine: 'Bonjour, que puis-je faire pour vous ?',
        partnerEnglish: 'Hello, what can I do for you?',
        userPrompt: 'Explain that you missed your connection and ask for the next train to Marseille.',
        hints: ['J’ai raté ma correspondance.', 'Quand part le prochain train pour Marseille ?'],
        quickReplies: ['Bonjour, j’ai raté ma correspondance. Quand part le prochain train pour Marseille ?'],
        modelAnswer: 'Bonjour, mon train précédent avait du retard et j’ai raté ma correspondance. Pourrais-je prendre le prochain TGV pour Marseille ?',
        modelEnglish: 'Hello, my previous train was delayed and I missed my connection. Could I take the next TGV to Marseille?'
      },
      {
        id: 't2',
        partnerLine: 'Aucun souci, il y a un TGV à quatorze heures quinze, voie G. Je vous échange votre billet gratuitement.',
        partnerEnglish: 'No problem, there is a TGV at 2:15 PM, track G. I will exchange your ticket free of charge.',
        userPrompt: 'Thank them and ask for a window seat if one is free.',
        hints: ['Merci beaucoup !', 'Serait-il possible d’avoir une place côté fenêtre ?'],
        quickReplies: ['Merci infiniment ! S’il reste une place côté fenêtre, ce serait parfait.'],
        modelAnswer: 'C’est très aimable à vous, merci ! S’il reste une place côté fenêtre, je la prends volontiers.',
        modelEnglish: 'That is very kind of you, thank you! If there is a window seat left, I will gladly take it.'
      }
    ]
  },
  // B1 (1)
  {
    id: 'fr-rp-doctor',
    title: 'Chez le médecin',
    level: 'B1',
    setting: 'A neighborhood clinic in Bordeaux while traveling.',
    partnerRole: 'Médecin',
    turns: [
      {
        id: 't1',
        partnerLine: 'Bonjour, asseyez-vous. Qu’est-ce qui vous amène aujourd’hui ?',
        partnerEnglish: 'Hello, have a seat. What brings you in today?',
        userPrompt: 'Describe a sore throat and mild fever that started two days ago.',
        hints: ['J’ai mal à la gorge depuis deux jours...', 'et j’ai un peu de fièvre.'],
        quickReplies: ['Bonjour docteur, j’ai mal à la gorge et un peu de fièvre depuis deux jours.'],
        modelAnswer: 'Bonjour docteur. Depuis avant-hier soir, j’ai très mal à la gorge, je tousse un peu et j’avais de la fièvre hier.',
        modelEnglish: 'Hello doctor. Since the night before last, I have a bad sore throat, a slight cough, and I had a fever yesterday.'
      },
      {
        id: 't2',
        partnerLine: 'D’accord, je vais vous examiner. Est-ce que vous avez des allergies aux médicaments ?',
        partnerEnglish: 'Okay, I will examine you. Do you have any medication allergies?',
        userPrompt: 'Say you have no allergies and ask how many days it will take to recover.',
        hints: ['Non, je n’ai aucune allergie.', 'Combien de jours faut-il pour guérir ?'],
        quickReplies: ['Non, aucune allergie connue. Combien de jours faudra-t-il pour que ça passe ?'],
        modelAnswer: 'Non, je n’ai aucune allergie médicamenteuse. Si je me repose bien, dans combien de jours devrais-je me sentir mieux ?',
        modelEnglish: 'No, I have no drug allergies. If I rest well, in how many days should I feel better?'
      }
    ]
  },
  // B2 (1)
  {
    id: 'fr-rp-work',
    title: 'Réunion de projet',
    level: 'B2',
    setting: 'A cross-functional planning meeting with colleagues in Paris and Montreal.',
    partnerRole: 'Directrice de projet',
    turns: [
      {
        id: 't1',
        partnerLine: 'Le client souhaite avancer le lancement de deux semaines. Penses-tu que ce soit réaliste ?',
        partnerEnglish: 'The client wants to move the launch up by two weeks. Do you think that is realistic?',
        userPrompt: 'Give a balanced answer: express caution about quality and propose a phased rollout.',
        hints: ['Bien que je comprenne leur urgence...', 'je propose qu’on lance en deux phases.'],
        quickReplies: ['Bien que je comprenne leur urgence, il vaudrait mieux proposer un lancement en deux étapes.'],
        modelAnswer: 'Je comprends tout à fait leur urgence, mais si nous précipitons les tests, nous risquons des bugs critiques. Je suggère qu’on livre le cœur du produit à temps et les options secondaires deux semaines plus tard.',
        modelEnglish: 'I completely understand their urgency, but if we rush testing, we risk critical bugs. I suggest we deliver the core product on time and secondary options two weeks later.'
      },
      {
        id: 't2',
        partnerLine: 'Bonne idée. Peux-tu préparer une proposition chiffrée d’ici jeudi matin ?',
        partnerEnglish: 'Good idea. Can you prepare a concrete proposal with timelines by Thursday morning?',
        userPrompt: 'Accept, clarify what you need from the design team, and confirm Thursday.',
        hints: ['Oui, à condition que l’équipe design...', 'Je vous envoie ça jeudi matin.'],
        quickReplies: ['Oui, sans problème, à condition que le design valide les maquettes demain.'],
        modelAnswer: 'Oui, je m’en charge dès cet après-midi, à condition que l’équipe design nous confirme ses délais demain midi. Vous aurez le document jeudi à neuf heures.',
        modelEnglish: 'Yes, I will take care of it this afternoon, provided the design team confirms its timeline tomorrow at noon. You will have the document Thursday at nine.'
      }
    ]
  },
  // C1 (1)
  {
    id: 'fr-rp-debate',
    title: 'Débat sur la ville durable',
    level: 'C1',
    setting: 'A civic roundtable in Nantes discussing car-free city centers.',
    partnerRole: 'Modératrice',
    turns: [
      {
        id: 't1',
        partnerLine: 'Certains commerçants craignent que la piétonnisation du centre-ville ne réduise leur clientèle. Quelle est votre position ?',
        partnerEnglish: 'Some shopkeepers fear pedestrianizing the city center will reduce their clientele. What is your position?',
        userPrompt: 'Acknowledge their concern diplomatically, then argue for better transit and long-term foot traffic.',
        hints: ['Leur inquiétude est légitime ; néanmoins...', 'force est de constater que...'],
        quickReplies: ['Leur inquiétude est légitime ; néanmoins, les études montrent que la fréquentation augmente avec des transports fiables.'],
        modelAnswer: 'Leur inquiétude est tout à fait légitime à court terme ; néanmoins, force est de constater que dans les villes où les transports en commun ont été renforcés, la fréquentation piétonne a fini par dynamiser le commerce local.',
        modelEnglish: 'Their concern is quite legitimate in the short term; nevertheless, one must acknowledge that in cities where public transit was strengthened, foot traffic ended up boosting local commerce.'
      }
    ]
  },
  // C2 (1)
  {
    id: 'fr-rp-interview',
    title: 'Entretien radiophonique — IA et création',
    level: 'C2',
    setting: 'Live cultural radio interview on France Inter about AI and human craftsmanship.',
    partnerRole: 'Journaliste',
    turns: [
      {
        id: 't1',
        partnerLine: 'À l’heure où les algorithmes produisent textes et images en quelques secondes, la notion même de style personnel n’est-elle pas menacée ?',
        partnerEnglish: 'At a time when algorithms produce text and images in seconds, isn’t the very notion of personal style threatened?',
        userPrompt: 'Respond with nuance, distinguishing technical imitation from lived perspective and intentionality.',
        hints: ['Aussi impressionnants que soient ces outils...', 'encore faut-il distinguer...'],
        quickReplies: ['Aussi performants que soient ces outils, encore faut-il distinguer la virtuosité statistique d’une véritable voix singulière.'],
        modelAnswer: 'Aussi bluffants que soient ces modèles, encore faut-il distinguer la virtuosité combinatoire d’un véritable regard sur le monde. Un style naît d’un choix assumé, d’une mémoire et d’un risque — précisément ce qu’aucune moyenne statistique ne remplace.',
        modelEnglish: 'As impressive as these models may be, one must still distinguish combinatorial virtuosity from a genuine perspective on the world. A style is born of deliberate choice, memory, and risk — precisely what no statistical average replaces.'
      }
    ]
  }
];

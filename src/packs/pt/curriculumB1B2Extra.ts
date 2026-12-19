import { Lesson } from '../../types';

export const ptCurriculumB1: Lesson[] = [
  {
    id: 'pt-b1-1',
    unit: 'Unit 7 · Intermediate Core',
    level: 'B1',
    title: 'Pretérito Perfeito Composto: Ongoing Recent Actions',
    subtitle: 'Why "tenho estudado" means "have been studying"',
    durationMin: 7,
    concepts: [
      {
        heading: 'Portuguese\'s Crucial Difference from Spanish & English',
        body: 'In Portuguese, ter (present) + past participle does NOT describe a single finished event ("I have eaten lunch today" = Almocei hoje). Instead, it ALWAYS expresses a repeated or continuous action from the recent past up to now.',
        tip: 'Pair it with ultimamente (lately), nos últimos meses, or recentemente.',
        examples: [
          { target: 'Tenho lido muito sobre história do Brasil ultimamente.', english: 'I have been reading a lot about Brazilian history lately.' },
          { target: 'Eles têm trabalhado juntos nesse projeto.', english: 'They have been working together on this project.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "Ela tem viajado bastante este ano" mean?',
        options: ['She traveled once this year.', 'She has been traveling a lot this year.', 'She will travel a lot this year.', 'She had traveled before this year.'],
        correctIndex: 1,
        explanation: 'Ter + particípio expresses repeated/ongoing recent action.'
      },
      {
        type: 'cloze',
        sentence: 'Ultimamente nós ___ estudado português todos os dias.',
        translation: 'Lately we have been studying Portuguese every day.',
        answer: 'temos',
        hint: 'ter (nós, present)',
        explanation: 'Nós temos + particípio.'
      },
      {
        type: 'build',
        english: 'I have been sleeping better lately.',
        tokens: ['Tenho', 'dormido', 'melhor', 'ultimamente.'],
        answer: 'Tenho dormido melhor ultimamente.',
        explanation: 'Tenho dormido = I have been sleeping.'
      }
    ]
  },
  {
    id: 'pt-b1-2',
    unit: 'Unit 7 · Intermediate Core',
    level: 'B1',
    title: 'Futuro do Presente & Futuro do Pretérito (Conditional)',
    subtitle: 'Predictions, promises & polite hypotheticals',
    durationMin: 7,
    concepts: [
      {
        heading: 'Regular Endings & Only 3 Irregular Stems',
        body: 'Add -ei, -á, -emos, -ão (future) or -ia, -íamos, -iam (conditional) directly to the infinitive. Only THREE verbs have shortened stems: fazer → far-, dizer → dir-, trazer → trar-.',
        examples: [
          { target: 'Faremos tudo o possível para ajudar.', english: 'We will do everything possible to help.' },
          { target: 'Eu gostaria de visitar os Açores no verão.', english: 'I would like to visit the Azores in the summer.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'O que você ___ no meu lugar?',
        translation: 'What would you do in my place?',
        answer: 'faria',
        hint: 'fazer (conditional)',
        explanation: 'Fazer has stem far- → faria.'
      },
      {
        type: 'choice',
        prompt: 'Which three verbs have irregular future/conditional stems?',
        options: ['ser, estar, ir', 'fazer, dizer, trazer', 'ter, vir, pôr', 'poder, querer, saber'],
        correctIndex: 1,
        explanation: 'Only fazer (far-), dizer (dir-), and trazer (trar-) are irregular!'
      },
      {
        type: 'build',
        english: 'Tomorrow we will know the result.',
        tokens: ['Amanhã', 'saberemos', 'o', 'resultado.'],
        answer: 'Amanhã saberemos o resultado.',
        explanation: 'Saber is regular in the future: saberemos.'
      }
    ]
  },
  {
    id: 'pt-b1-3',
    unit: 'Unit 7 · Intermediate Core',
    level: 'B1',
    title: 'Presente do Subjuntivo: Forms & Core Triggers',
    subtitle: 'Wishes, doubts, emotions & recommendations',
    durationMin: 8,
    concepts: [
      {
        heading: 'Forming the Presente do Subjuntivo',
        body: 'Take the eu present indicative, drop -o, and swap endings: -AR → -e/-emos/-em; -ER/-IR → -a/-amos/-am. Key irregulars: seja, esteja, vá, dê, saiba, queira, haja.',
        examples: [
          { target: 'Espero que você goste da comida baiana.', english: 'I hope that you like Bahian food.' },
          { target: 'É importante que todos saibam as regras.', english: 'It is important that everyone knows the rules.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Espero que ele ___ pontual hoje.',
        translation: 'I hope he is punctual today.',
        answer: 'seja',
        hint: 'ser (subjunctive)',
        explanation: 'Espero que triggers subjunctive: seja.'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Duvido que eles ___ a tempo."',
        options: ['chegam', 'cheguem', 'chegaram', 'chegavam'],
        correctIndex: 1,
        explanation: 'Duvido que takes subjunctive; chegar → cheguem (g→gu before e).'
      },
      {
        type: 'build',
        english: 'I want you to come with us.',
        tokens: ['Quero', 'que', 'você', 'venha', 'conosco.'],
        answer: 'Quero que você venha conosco.',
        explanation: 'Vir → venho → venha.'
      }
    ]
  },
  {
    id: 'pt-b1-4',
    unit: 'Unit 7 · Intermediate Core',
    level: 'B1',
    title: 'Subjunctive with Conjunctions',
    subtitle: 'Embora, para que, antes que, caso & sem que',
    durationMin: 7,
    concepts: [
      {
        heading: 'Conjunctions That Always Demand Subjunctive',
        body: 'Embora (although), para que / a fim de que (so that), antes que (before), sem que (without), caso (in case), a menos que (unless), até que (until — future).',
        examples: [
          { target: 'Embora esteja frio, o dia está ensolarado.', english: 'Although it is cold, the day is sunny.' },
          { target: 'Leve um casaco caso esfrie à noite.', english: 'Take a jacket in case it gets cold at night.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Vamos sair cedo antes que o trânsito ___ pior.',
        translation: 'Let\'s leave early before traffic gets worse.',
        answer: 'fique',
        hint: 'ficar (subjunctive)',
        explanation: 'Antes que always requires the subjunctive: fique.'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Vou explicar de novo para que você ___ bem."',
        options: ['entende', 'entenda', 'entendeu', 'entenderá'],
        correctIndex: 1,
        explanation: 'Para que triggers presente do subjuntivo: entenda.'
      },
      {
        type: 'build',
        english: 'Although I am tired, I will finish the book.',
        tokens: ['Embora', 'eu', 'esteja', 'cansado,', 'vou', 'terminar', 'o', 'livro.'],
        answer: 'Embora eu esteja cansado, vou terminar o livro.',
        explanation: 'Embora + subjunctive esteja.'
      }
    ]
  },
  {
    id: 'pt-b1-5',
    unit: 'Unit 8 · Signature Portuguese',
    level: 'B1',
    title: 'Futuro do Subjuntivo: Quando, Se & Assim Que',
    subtitle: 'The everyday Portuguese tense Spanish stopped using',
    durationMin: 8,
    concepts: [
      {
        heading: 'How to Build & Use It',
        body: 'Take the 3rd-person plural pretérito perfeito and drop -am: falaram → falar, fizeram → fizer, foram → for, tiver, vier, puder, quiser, souber. Add -mos for nós and -em for eles/vocês.',
        tip: 'Whenever quando, se, assim que, logo que, or enquanto points to a future event, Portuguese uses Futuro do Subjuntivo!',
        examples: [
          { target: 'Quando você vier a São Paulo, vamos jantar.', english: 'When you come to São Paulo, let\'s have dinner.' },
          { target: 'Se puder, traga o documento assinado.', english: 'If you can, bring the signed document.' },
          { target: 'Assim que terminarmos, sairemos para caminhar.', english: 'As soon as we finish, we will go out for a walk.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Quando nós ___ ao Rio, subiremos ao Pão de Açúcar.',
        translation: 'When we go to Rio, we will go up Sugarloaf Mountain.',
        answer: 'formos',
        hint: 'ir (nós, futuro do subjuntivo)',
        explanation: 'Foram → for → nós formos.'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Se você ___ ajuda, pode me chamar."',
        options: ['quer', 'queira', 'quiser', 'quis'],
        correctIndex: 2,
        explanation: 'Se + future condition takes futuro do subjuntivo: quiser.'
      },
      {
        type: 'cloze',
        sentence: 'Assim que eles ___ a resposta, nos avisarão.',
        translation: 'As soon as they find out the answer, they will let us know.',
        answer: 'souberem',
        hint: 'saber (eles, futuro do subjuntivo)',
        explanation: 'Souberam → souber → eles souberem.'
      }
    ]
  },
  {
    id: 'pt-b1-6',
    unit: 'Unit 8 · Signature Portuguese',
    level: 'B1',
    title: 'Infinitivo Pessoal: Conjugating the Infinitive',
    subtitle: 'Portuguese\'s secret weapon for crisp, clear clauses',
    durationMin: 8,
    concepts: [
      {
        heading: 'Forms & Power of the Personal Infinitive',
        body: 'Start from the infinitive (no irregulars!): eu/ele = Ø, tu = -es, nós = -mos, eles/vocês = -em. It lets you replace clunky "que + subjunctive" clauses with sleek preposition + personal infinitive.',
        examples: [
          { target: 'É essencial nós praticarmos todos os dias.', english: 'It is essential that we practice every day.' },
          { target: 'Eles saíram antes de o filme acabar / antes de nós chegarmos.', english: 'They left before the movie ended / before we arrived.' },
          { target: 'Comprei ingressos para vocês assistirem ao concerto.', english: 'I bought tickets for you all to watch the concert.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Antes de vocês ___, confiram as malas.',
        translation: 'Before you all leave, check the suitcases.',
        answer: 'saírem',
        hint: 'sair (vocês, infinitivo pessoal)',
        explanation: 'Sair + -em = saírem.'
      },
      {
        type: 'choice',
        prompt: 'Choose the natural personal infinitive: "Trouxe café para nós ___ acordados."',
        options: ['ficar', 'ficarmos', 'ficamos', 'fiquemos'],
        correctIndex: 1,
        explanation: 'Para + nós + infinitivo pessoal = ficarmos.'
      },
      {
        type: 'build',
        english: 'Despite being tired, they kept going.',
        tokens: ['Apesar', 'de', 'estarem', 'cansados,', 'continuaram.'],
        answer: 'Apesar de estarem cansados, continuaram.',
        explanation: 'Apesar de + infinitivo pessoal estarem.'
      }
    ]
  },
  {
    id: 'pt-b1-7',
    unit: 'Unit 8 · Signature Portuguese',
    level: 'B1',
    title: 'Relative Pronouns: Que, Quem, Onde, O Qual & Cujo',
    subtitle: 'Linking clauses smoothly without choppy sentences',
    durationMin: 7,
    concepts: [
      {
        heading: 'Choosing the Right Relative Pronoun',
        body: 'Que (that/who/which) is the workhorse. Use quem after prepositions for people (a pessoa com quem falei), onde only for physical places, o qual/a qual after multi-syllable prepositions, and cujo/cuja for "whose" (no article after cujo!).',
        examples: [
          { target: 'A cidade onde nasci fica no litoral.', english: 'The city where I was born is on the coast.' },
          { target: 'O colega com quem trabalho é de Coimbra.', english: 'The colleague with whom I work is from Coimbra.' },
          { target: 'Conheci uma escritora cujos livros adoro.', english: 'I met a writer whose books I adore.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'A professora com ___ conversei deu ótimas dicas.',
        translation: 'The teacher with whom I spoke gave great tips.',
        answer: 'quem',
        hint: 'person after preposition',
        explanation: 'After a preposition referring to a person, use quem.'
      },
      {
        type: 'choice',
        prompt: 'Complete: "É um filme ___ trilha sonora ganhou o prêmio."',
        options: ['cuja a', 'cuja', 'que a', 'onde a'],
        correctIndex: 1,
        explanation: 'Cujo/cuja agrees with trilha (fem.) and never takes an article.'
      },
      {
        type: 'build',
        english: 'The café where we met is closed.',
        tokens: ['O', 'café', 'onde', 'nos', 'encontramos', 'está', 'fechado.'],
        answer: 'O café onde nos encontramos está fechado.',
        explanation: 'Onde refers to a physical place.'
      }
    ]
  },
  {
    id: 'pt-b1-8',
    unit: 'Unit 8 · Signature Portuguese',
    level: 'B1',
    title: 'Clitic Placement: Próclise & Ênclise Basics',
    subtitle: 'Where me, te, se, o, a, lhe go in Brazil vs. Portugal',
    durationMin: 7,
    concepts: [
      {
        heading: 'The Golden Triggers of Próclise',
        body: 'In both Brazil and Portugal, certain "magnet" words ALWAYS pull the pronoun before the verb: negation (não me disse), adverbs (já se foi, sempre nos ajuda), relative/subordinating words (que te enviei, quando me ligou), and indefinites (ninguém se lembrou).',
        examples: [
          { target: 'Ele não me respondeu ainda.', english: 'He has not answered me yet.' },
          { target: 'Sempre nos encontramos às sextas.', english: 'We always meet on Fridays.' }
        ]
      },
      {
        heading: 'Ênclise in Formal & European Portuguese',
        body: 'When no magnet word precedes the verb—especially at the start of a sentence—formal standard and European Portuguese attach the clitic after the verb with a hyphen: "Disse-me", "Entregou-nos".',
        examples: [
          { target: 'Disse-me que chegaria antes do jantar.', english: 'He told me that he would arrive before dinner.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which sentence follows standard clitic rules after negation?',
        options: ['Não disse-me nada.', 'Não me disse nada.', 'Disse não me nada.', 'Me não disse nada.'],
        correctIndex: 1,
        explanation: 'Negation (não) always attracts the clitic before the verb.'
      },
      {
        type: 'cloze',
        sentence: 'Alguém ___ contou o que aconteceu ontem?',
        translation: 'Did someone tell you (te) what happened yesterday?',
        answer: 'te',
        hint: 'indefinite alguém triggers próclise',
        explanation: 'Alguém pulls te before contou.'
      },
      {
        type: 'build',
        english: 'She always helps us with the project.',
        tokens: ['Ela', 'sempre', 'nos', 'ajuda', 'com', 'o', 'projeto.'],
        answer: 'Ela sempre nos ajuda com o projeto.',
        explanation: 'Adverb sempre attracts nos.'
      }
    ]
  },
  {
    id: 'pt-b1-9',
    unit: 'Unit 9 · Expanding Expression',
    level: 'B1',
    title: 'Passive Voice: Ser + Particípio & Se-Passive',
    subtitle: 'News, signs & formal descriptions in Portuguese',
    durationMin: 7,
    concepts: [
      {
        heading: 'Analytic Passive (Ser + Particípio)',
        body: 'The participle agrees in gender and number with the subject; the agent uses por: "A ponte foi inaugurada pelos engenheiros."',
        examples: [
          { target: 'O museu foi restaurado no ano passado.', english: 'The museum was restored last year.' },
          { target: 'As cartas foram escritas por Fernando Pessoa.', english: 'The letters were written by Fernando Pessoa.' }
        ]
      },
      {
        heading: 'Synthetic Passive (Se-Passive)',
        body: 'Very common on signs and in journalism! The verb agrees with the plural noun: "Vendem-se apartamentos" (Apartments for sale), "Fala-se português".',
        examples: [
          { target: 'Alugam-se bicicletas perto da lagoa.', english: 'Bicycles are rented near the lagoon.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'A catedral foi ___ no século XVIII.',
        translation: 'The cathedral was built in the 18th century.',
        answer: 'construída',
        hint: 'construir (fem. participle)',
        explanation: 'Catedral is feminine singular → construída.'
      },
      {
        type: 'choice',
        prompt: 'Which sign is grammatically standard for "Houses for sale"?',
        options: ['Vende-se casas.', 'Vendem-se casas.', 'Vende casas-se.', 'Se vende casas.'],
        correctIndex: 1,
        explanation: 'In the synthetic passive, casas is the subject, so the verb is plural: Vendem-se casas.'
      },
      {
        type: 'build',
        english: 'Portuguese is spoken in nine countries.',
        tokens: ['Fala-se', 'português', 'em', 'nove', 'países.'],
        answer: 'Fala-se português em nove países.',
        explanation: 'Fala-se português = Portuguese is spoken.'
      }
    ]
  },
  {
    id: 'pt-b1-10',
    unit: 'Unit 9 · Expanding Expression',
    level: 'B1',
    title: 'Reported Speech (Discurso Indireto)',
    subtitle: 'Retelling what someone said with accurate tense shifts',
    durationMin: 7,
    concepts: [
      {
        heading: 'Backshifting Tenses Naturally',
        body: 'When the reporting verb is past (disse que, contou que, perguntou se): Present → Imperfeito ("Estou bem" → disse que estava bem); Perfeito → Mais-que-perfeito ("Fui" → disse que tinha ido); Futuro → Futuro do Pretérito ("Irei" → disse que iria).',
        examples: [
          { target: 'Ela disse que morava em Belo Horizonte.', english: 'She said that she lived in Belo Horizonte.' },
          { target: 'Ele prometeu que chegaria antes das oito.', english: 'He promised that he would arrive before eight.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Ele disse que ___ voltar no mês seguinte.',
        translation: 'He said that he would return the following month.',
        answer: 'iria',
        hint: 'ir (futuro do pretérito)',
        explanation: 'Future "irei/vou" backshifts to iria.'
      },
      {
        type: 'choice',
        prompt: 'Report: Ana said "Eu já li o livro."',
        options: ['Ana disse que já lê o livro.', 'Ana disse que já tinha lido o livro.', 'Ana disse que já lerá o livro.', 'Ana disse que já lia o livro.'],
        correctIndex: 1,
        explanation: 'Pretérito perfeito backshifts to mais-que-perfeito (tinha lido).'
      },
      {
        type: 'build',
        english: 'She asked whether we were ready.',
        tokens: ['Ela', 'perguntou', 'se', 'estávamos', 'prontos.'],
        answer: 'Ela perguntou se estávamos prontos.',
        explanation: 'Yes/no questions report with se + imperfeito.'
      }
    ]
  },
  {
    id: 'pt-b1-11',
    unit: 'Unit 9 · Expanding Expression',
    level: 'B1',
    title: 'Diminutives, Augmentatives & Emotional Nuance',
    subtitle: 'Cafezinho, devagarinho, pertinho & Brazilian warmth',
    durationMin: 6,
    concepts: [
      {
        heading: 'More Than Size: Warmth, Irony & Softening',
        body: '-inho/-inha (or -zinho/-zinha after stressed vowels/nasals/r) conveys affection (amiguinho), politeness (um minutinho, um cafezinho), or precision (pertinho = right nearby, cedinho = nice and early).',
        examples: [
          { target: 'Espere só um minutinho, por favor.', english: 'Wait just one little minute, please.' },
          { target: 'A praia fica pertinho daqui.', english: 'The beach is right nearby.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "Acordei cedinho hoje" express?',
        options: ['I woke up late', 'I woke up nice and early', 'I barely slept', 'I woke up angry'],
        correctIndex: 1,
        explanation: 'Cedinho intensifies cedo warmly ("nice and early").'
      },
      {
        type: 'cloze',
        sentence: 'Vamos aceitar um ___ depois do almoço?',
        translation: 'Shall we have a little coffee after lunch?',
        answer: 'cafezinho',
        hint: 'diminutive of café',
        explanation: 'Café ends in a stressed vowel → cafezinho.'
      },
      {
        type: 'build',
        english: 'Speak a little bit slower, please.',
        tokens: ['Fale', 'um', 'pouquinho', 'mais', 'devagar,', 'por', 'favor.'],
        answer: 'Fale um pouquinho mais devagar, por favor.',
        explanation: 'Pouco → pouquinho (c→qu before i).'
      }
    ]
  },
  {
    id: 'pt-b1-12',
    unit: 'Unit 9 · Expanding Expression',
    level: 'B1',
    title: 'Work, Housing & Everyday Problem-Solving',
    subtitle: 'Rentals, appointments, workplace emails & negotiations',
    durationMin: 7,
    concepts: [
      {
        heading: 'Practical B1 Discourse Frames',
        body: 'Combine polite conditionals (Gostaria de saber se..., Seria possível...?) with clear connectors (além disso, no entanto, por isso) to handle real-world logistics confidently.',
        examples: [
          { target: 'Gostaria de saber se o apartamento ainda está disponível.', english: 'I would like to know whether the apartment is still available.' },
          { target: 'Tivemos um imprevisto; por isso, precisamos remarcar.', english: 'We had an unforeseen issue; therefore, we need to reschedule.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '___ possível remarcar a consulta para quinta-feira?',
        translation: 'Would it be possible to reschedule the appointment to Thursday?',
        answer: 'Seria',
        hint: 'ser (conditional)',
        explanation: 'Seria possível...? is the go-to polite request frame.'
      },
      {
        type: 'choice',
        prompt: 'Which connector means "however / nevertheless"?',
        options: ['Por isso', 'Além disso', 'No entanto', 'Ou seja'],
        correctIndex: 2,
        explanation: 'No entanto = however.'
      },
      {
        type: 'build',
        english: 'Thank you in advance for your attention.',
        tokens: ['Agradeço', 'desde', 'já', 'a', 'sua', 'atenção.'],
        answer: 'Agradeço desde já a sua atenção.',
        explanation: 'Agradeço desde já is the standard Portuguese email closing.'
      }
    ]
  }
];

export const ptCurriculumB2: Lesson[] = [
  {
    id: 'pt-b2-1',
    unit: 'Unit 10 · Upper-Intermediate Mastery',
    level: 'B2',
    title: 'Pretérito Imperfeito do Subjuntivo (-sse)',
    subtitle: 'Past wishes, doubts & contrary-to-fact scenarios',
    durationMin: 8,
    concepts: [
      {
        heading: 'Built Directly from 3pl Pretérito Perfeito',
        body: 'Drop -ram from the 3pl perfeito and add -sse, -ssemos, -ssem: falaram → falasse, fizeram → fizesse, foram → fosse, tiveram → tivesse, puderam → pudesse. Zero exceptions!',
        examples: [
          { target: 'Eu queria que você conhecesse Ouro Preto.', english: 'I wanted you to get to know Ouro Preto.' },
          { target: 'Ele falou como se soubesse tudo.', english: 'He spoke as if he knew everything.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Embora ___ chovendo, saímos para jantar.',
        translation: 'Although it was raining, we went out for dinner.',
        answer: 'estivesse',
        hint: 'estar (imperfeito do subjuntivo)',
        explanation: 'Estiveram → estivesse.'
      },
      {
        type: 'choice',
        prompt: 'Form the imperfeito do subjuntivo (nós) of fazer:',
        options: ['fazêssemos', 'fizéssemos', 'fazeríamos', 'fazíamos'],
        correctIndex: 1,
        explanation: 'Fizeram → fizéssemos.'
      },
      {
        type: 'build',
        english: 'She acted as if nothing had happened.',
        tokens: ['Ela', 'agiu', 'como', 'se', 'nada', 'tivesse', 'acontecido.'],
        answer: 'Ela agiu como se nada tivesse acontecido.',
        explanation: 'Como se always takes imperfeito or mais-que-perfeito do subjuntivo.'
      }
    ]
  },
  {
    id: 'pt-b2-2',
    unit: 'Unit 10 · Upper-Intermediate Mastery',
    level: 'B2',
    title: 'Conditional Clauses: Real, Hypothetical & Past',
    subtitle: 'Se + Futuro do Subjuntivo vs. Se + Imperfeito do Subjuntivo',
    durationMin: 8,
    concepts: [
      {
        heading: 'The Three Lusophone If-Patterns',
        body: '1) Likely future: Se + Futuro do Subjuntivo → Futuro/Presente ("Se chover, ficamos em casa"). 2) Unlikely/hypothetical present: Se + Imperfeito do Subjuntivo → Futuro do Pretérito ("Se eu tivesse tempo, viajaria"). 3) Unreal past: Se + Mais-que-perfeito do Subjuntivo → Conditional Perfect ("Se tivesse saído cedo, teria chegado").',
        examples: [
          { target: 'Se eu morasse em Lisboa, iria à praia todo domingo.', english: 'If I lived in Lisbon, I would go to the beach every Sunday.' },
          { target: 'Se tivéssemos reservado antes, teríamos economizado.', english: 'If we had booked earlier, we would have saved money.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Se eu ___ mais perto, iria a pé ao trabalho.',
        translation: 'If I lived closer, I would walk to work.',
        answer: 'morasse',
        hint: 'morar (imperfeito do subjuntivo)',
        explanation: 'Hypothetical present condition uses se + imperfeito do subjuntivo.'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Se você tivesse me avisado, eu ___ te buscar."',
        options: ['irei', 'teria ido', 'fui', 'vá'],
        correctIndex: 1,
        explanation: 'Unreal past condition pairs tivesse + pp with teria + pp.'
      },
      {
        type: 'build',
        english: 'If I could, I would learn five languages.',
        tokens: ['Se', 'eu', 'pudesse,', 'aprenderia', 'cinco', 'línguas.'],
        answer: 'Se eu pudesse, aprenderia cinco línguas.',
        explanation: 'Poder → pudesse + aprenderia.'
      }
    ]
  },
  {
    id: 'pt-b2-3',
    unit: 'Unit 10 · Upper-Intermediate Mastery',
    level: 'B2',
    title: 'Pretérito Mais-que-perfeito: Composto & Simples',
    subtitle: 'Had already done: tinha feito vs. literary fizera',
    durationMin: 7,
    concepts: [
      {
        heading: 'Spoken Composto vs. Literary Simples',
        body: 'In everyday speech, use tinha (or havia) + past participle ("Quando cheguei, o trem já tinha partido"). In journalism and literature, Portuguese also preserves a one-word synthetic pluperfect from 3pl perfeito minus -m: partiram → partira, fizeram → fizera.',
        examples: [
          { target: 'Quando abri a porta, eles já tinham saído.', english: 'When I opened the door, they had already left.' },
          { target: 'Ele releu a carta que escrevera na juventude.', english: 'He reread the letter he had written in his youth.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Antes de mudar para o Porto, eu nunca ___ visitado Portugal.',
        translation: 'Before moving to Porto, I had never visited Portugal.',
        answer: 'tinha',
        hint: 'ter (imperfeito)',
        explanation: 'Tinha visitado = had visited.'
      },
      {
        type: 'choice',
        prompt: 'What does the literary form "fizera" mean?',
        options: ['will do', 'had done', 'would do', 'did'],
        correctIndex: 1,
        explanation: 'Fizera is the synthetic mais-que-perfeito (= tinha feito).'
      },
      {
        type: 'build',
        english: 'We had already eaten when she arrived.',
        tokens: ['Já', 'tínhamos', 'comido', 'quando', 'ela', 'chegou.'],
        answer: 'Já tínhamos comido quando ela chegou.',
        explanation: 'Pluperfect sets the earlier past event before chegou.'
      }
    ]
  },
  {
    id: 'pt-b2-4',
    unit: 'Unit 10 · Upper-Intermediate Mastery',
    level: 'B2',
    title: 'Concessive & Adversative Nuances',
    subtitle: 'Ainda que, mesmo que, apesar de & não obstante',
    durationMin: 7,
    concepts: [
      {
        heading: 'Expressing Contrast with Register Control',
        body: 'Pair ainda que / mesmo que / embora with subjunctive; pair apesar de with a noun or personal infinitive; use todavia, contudo, and entretanto for polished written contrast.',
        examples: [
          { target: 'Mesmo que chova amanhã, manteremos o evento.', english: 'Even if it rains tomorrow, we will keep the event.' },
          { target: 'O orçamento era curto; todavia, o resultado surpreendeu.', english: 'The budget was tight; nevertheless, the result surprised everyone.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Ainda que ___ difícil, vale a pena tentar.',
        translation: 'Even though it is difficult, it is worth trying.',
        answer: 'seja',
        hint: 'ser (subjunctive)',
        explanation: 'Ainda que governs the subjunctive: seja.'
      },
      {
        type: 'choice',
        prompt: 'Which structure correctly follows "apesar de"?',
        options: ['apesar de chova', 'apesar de chover', 'apesar de que choveu ontem muito bem', 'apesar de chovia'],
        correctIndex: 1,
        explanation: 'Apesar de takes a noun or (personal) infinitive: apesar de chover.'
      },
      {
        type: 'build',
        english: 'Even if they arrive late, we will wait.',
        tokens: ['Mesmo', 'que', 'cheguem', 'tarde,', 'vamos', 'esperar.'],
        answer: 'Mesmo que cheguem tarde, vamos esperar.',
        explanation: 'Mesmo que + subjunctive cheguem.'
      }
    ]
  },
  {
    id: 'pt-b2-5',
    unit: 'Unit 11 · Idiomatic & Structural Depth',
    level: 'B2',
    title: 'Verb Regência: Mastering Preposition Pairings',
    subtitle: 'Assistir a, obedecer a, aspirar a, implicar & preferir',
    durationMin: 7,
    concepts: [
      {
        heading: 'High-Value Standard Regências',
        body: 'Assistir A (watch), obedecer A (obey), preferir X A Y (never "do que" in formal writing!), visar A (aim at), implicar (entail — direct object, no "em"), lembrar-se DE vs. lembrar (without se = no de).',
        examples: [
          { target: 'Prefiro café a chá.', english: 'I prefer coffee to tea.' },
          { target: 'A mudança implica custos adicionais.', english: 'The change entails additional costs.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Choose the standard formal sentence with preferir:',
        options: ['Prefiro ler do que assistir TV.', 'Prefiro ler a assistir à TV.', 'Prefiro mais ler que TV.', 'Prefiro ler de TV.'],
        correctIndex: 1,
        explanation: 'In standard Portuguese, preferir takes preposition a (never "mais... do que").'
      },
      {
        type: 'cloze',
        sentence: 'Todos devem obedecer ___ regulamento interno.',
        translation: 'Everyone must obey the internal regulation.',
        answer: 'ao',
        hint: 'a + o',
        explanation: 'Obedecer a + o regulamento = ao regulamento.'
      },
      {
        type: 'build',
        english: 'I remember that trip with fondness.',
        tokens: ['Lembro-me', 'daquela', 'viagem', 'com', 'carinho.'],
        answer: 'Lembro-me daquela viagem com carinho.',
        explanation: 'Pronominal lembrar-se takes de (+ aquela = daquela).'
      }
    ]
  },
  {
    id: 'pt-b2-6',
    unit: 'Unit 11 · Idiomatic & Structural Depth',
    level: 'B2',
    title: 'Pronominal & Aspectual Verbs',
    subtitle: 'Tornar-se, dar-se conta, acabar de, deixar de & vir a',
    durationMin: 7,
    concepts: [
      {
        heading: 'Expressing Change & Aspect Precisely',
        body: 'Tornar-se (become), dar-se conta de (realize), acabar de + inf. (just did), deixar de + inf. (stop / fail to), passar a + inf. (start / come to habitually), voltar a + inf. (do again).',
        examples: [
          { target: 'Acabei de receber a confirmação do voo.', english: 'I just received the flight confirmation.' },
          { target: 'Ela passou a estudar duas horas por dia.', english: 'She started studying two hours a day.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Eles ___ de chegar do aeroporto.',
        translation: 'They just arrived from the airport.',
        answer: 'acabaram',
        hint: 'acabar (eles, perfeito)',
        explanation: 'Acabar de + infinitive means "just did".'
      },
      {
        type: 'choice',
        prompt: 'What does "Não deixe de visitar Sintra" mean?',
        options: ['Do not visit Sintra', 'Be sure not to miss visiting Sintra', 'Stop visiting Sintra', 'Leave Sintra early'],
        correctIndex: 1,
        explanation: 'Não deixar de = be sure to / don\'t fail to.'
      },
      {
        type: 'build',
        english: 'The city became a cultural hub.',
        tokens: ['A', 'cidade', 'tornou-se', 'um', 'polo', 'cultural.'],
        answer: 'A cidade tornou-se um polo cultural.',
        explanation: 'Tornar-se = to become.'
      }
    ]
  },
  {
    id: 'pt-b2-7',
    unit: 'Unit 11 · Idiomatic & Structural Depth',
    level: 'B2',
    title: 'Crase (à) Without Guesswork',
    subtitle: 'The simple masculine-swap test that solves 95% of cases',
    durationMin: 7,
    concepts: [
      {
        heading: 'The Golden Test for Crase',
        body: 'Crase (à) is simply preposition a + feminine article a. Replace the feminine noun with a masculine one: if it turns into "ao", use crase (à)! Example: "Vou à praia" ↔ "Vou ao parque" (YES!). "Vou a pé" ↔ masculine already (NO!).',
        tip: 'Always use crase with exact hours (às 14h) and feminine adverbial locutions (à tarde, à noite, às vezes, à medida que).',
        examples: [
          { target: 'Entreguei o formulário à secretária às nove.', english: 'I handed the form to the secretary at nine.' },
          { target: 'Às vezes prefiro trabalhar à noite.', english: 'Sometimes I prefer working at night.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which sentence uses crase correctly?',
        options: ['Comecei à estudar ontem.', 'Fui à pé até a praça.', 'Chegamos à estação às oito horas.', 'Enviei a carta à pessoas amigas.'],
        correctIndex: 2,
        explanation: 'À estação (ao terminal) and às oito horas both require crase.'
      },
      {
        type: 'cloze',
        sentence: 'Vire ___ direita logo depois do semáforo.',
        translation: 'Turn right right after the traffic light.',
        answer: 'à',
        hint: 'feminine direction locution',
        explanation: 'À direita / à esquerda always take crase.'
      },
      {
        type: 'build',
        english: 'I am referring to that article.',
        tokens: ['Refiro-me', 'àquele', 'artigo.'],
        answer: 'Refiro-me àquele artigo.',
        explanation: 'Referir-se a + aquele = àquele.'
      }
    ]
  },
  {
    id: 'pt-b2-8',
    unit: 'Unit 11 · Idiomatic & Structural Depth',
    level: 'B2',
    title: 'Academic & Press Discourse Connectors',
    subtitle: 'Organizing essays, reports & persuasive arguments',
    durationMin: 7,
    concepts: [
      {
        heading: 'Upgrading Beyond "Mas" and "Porque"',
        body: 'Addition: ademais, além disso. Contrast: entretanto, contudo, por outro lado. Cause: visto que, uma vez que, dado que. Conclusion: portanto, logo, sendo assim.',
        examples: [
          { target: 'Uma vez que os dados são claros, podemos avançar.', english: 'Given that the data are clear, we can move forward.' },
          { target: 'O custo inicial é alto; por outro lado, a economia é duradoura.', english: 'The upfront cost is high; on the other hand, the savings are lasting.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which connector introduces a logical conclusion ("therefore")?',
        options: ['Entretanto', 'Portanto', 'Embora', 'Caso'],
        correctIndex: 1,
        explanation: 'Portanto = therefore.'
      },
      {
        type: 'cloze',
        sentence: '___ que a demanda aumentou, ampliamos o atendimento.',
        translation: 'Given that demand increased, we expanded service.',
        answer: 'Visto',
        hint: '___ que (= since / given that)',
        explanation: 'Visto que introduces a factual cause.'
      },
      {
        type: 'build',
        english: 'Moreover, the plan reduces emissions.',
        tokens: ['Além', 'disso,', 'o', 'plano', 'reduz', 'as', 'emissões.'],
        answer: 'Além disso, o plano reduces as emissões.'.replace('reduces', 'reduz'),
        explanation: 'Além disso = furthermore / moreover.'
      }
    ]
  },
  {
    id: 'pt-b2-9',
    unit: 'Unit 12 · Lusophone Worlds',
    level: 'B2',
    title: 'Brazilian vs. European Portuguese: Nuances & False Friends',
    subtitle: 'Navigating Rio, São Paulo, Lisbon & Porto effortlessly',
    durationMin: 7,
    concepts: [
      {
        heading: 'Everyday Lexical & Grammatical Bridges',
        body: 'Breakfast: café da manhã (BR) / pequeno-almoço (PT). Cell phone: celular (BR) / telemóvel (PT). Ice cream: sorvete (BR) / gelado (PT). Line/queue: fila (both), train: trem/comboio, bus: ônibus/autocarro. Grammar: gerund (BR) vs. a + inf. (PT); próclise preference (BR) vs. ênclise default (PT).',
        examples: [
          {
            target: { 'pt-BR': 'Tomei café da manhã e peguei o ônibus.', 'pt-PT': 'Tomei o pequeno-almoço e apanhei o autocarro.' },
            english: 'I had breakfast and caught the bus.'
          }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'In Portugal, what is "pequeno-almoço"?',
        options: ['A small lunch', 'Breakfast', 'An afternoon snack', 'Dinner'],
        correctIndex: 1,
        explanation: 'Pequeno-almoço is European Portuguese for breakfast.'
      },
      {
        type: 'cloze',
        sentence: 'Em Portugal, "celular" chama-se ___.',
        translation: 'In Portugal, a cell phone is called a telemóvel.',
        answer: 'telemóvel',
        hint: 'European Portuguese for mobile phone',
        explanation: 'Telemóvel = cell phone in PT-PT.'
      },
      {
        type: 'build',
        english: 'I am learning both varieties of Portuguese.',
        tokens: ['Estou', 'aprendendo', 'as', 'duas', 'variedades', 'do', 'português.'],
        answer: 'Estou aprendendo as duas variedades do português.',
        explanation: 'Understanding both BR and PT unlocks the entire Lusophone world.'
      }
    ]
  },
  {
    id: 'pt-b2-10',
    unit: 'Unit 12 · Lusophone Worlds',
    level: 'B2',
    title: 'Idiomatic Expressions & Figurative Portuguese',
    subtitle: 'Dar um jeitinho, matar a saudade, cair a ficha & more',
    durationMin: 7,
    concepts: [
      {
        heading: 'Sounding Truly Idiomatic',
        body: 'Matar a saudade (quench longing / catch up warmly), dar certo (work out), valer a pena (be worth it), cair a ficha (for the penny to drop), meter os pés pelas mãos (get flustered), estar com a pulga atrás da orelha (be suspicious).',
        examples: [
          { target: 'Que bom te ver e matar a saudade!', english: 'How great to see you and catch up!' },
          { target: 'Demorou, mas finalmente caiu a ficha.', english: 'It took a while, but the penny finally dropped.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "Vai dar tudo certo" mean?',
        options: ['Everything will cost a lot', 'Everything is going to work out fine', 'Everything is broken', 'Give me the right one'],
        correctIndex: 1,
        explanation: 'Dar certo = to work out / succeed.'
      },
      {
        type: 'cloze',
        sentence: 'A viagem foi longa, mas valeu muito a ___.',
        translation: 'The trip was long, but it was really worth it.',
        answer: 'pena',
        hint: 'valer a ___',
        explanation: 'Valer a pena = to be worth it.'
      },
      {
        type: 'build',
        english: 'I am really missing my family.',
        tokens: ['Estou', 'com', 'muita', 'saudade', 'da', 'minha', 'família.'],
        answer: 'Estou com muita saudade da minha família.',
        explanation: 'Estar com saudade de = to miss someone/something.'
      }
    ]
  },
  {
    id: 'pt-b2-11',
    unit: 'Unit 12 · Lusophone Worlds',
    level: 'B2',
    title: 'Environment, Science & Society Debates',
    subtitle: 'Discussing sustainability, Amazonia, energy & tech',
    durationMin: 7,
    concepts: [
      {
        heading: 'Debate & Analysis Vocabulary',
        body: 'Desenvolvimento sustentável (sustainable development), desmatamento (deforestation), energias renováveis, biodiversidade, inteligência artificial, políticas públicas, impacto ambiental.',
        examples: [
          { target: 'A preservação da Amazônia exige cooperação internacional.', english: 'Preserving the Amazon requires international cooperation.' },
          { target: 'Portugal ampliou rapidamente a geração de energia eólica e solar.', english: 'Portugal rapidly expanded wind and solar power generation.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'O investimento em energias ___ reduz a emissão de carbono.',
        translation: 'Investment in renewable energy reduces carbon emissions.',
        answer: 'renováveis',
        hint: 'renewable (plural)',
        explanation: 'Renovável pluralizes to renováveis.'
      },
      {
        type: 'choice',
        prompt: 'What does "desmatamento" mean?',
        options: ['Reforestation', 'Deforestation', 'Flooding', 'Drought'],
        correctIndex: 1,
        explanation: 'Desmatamento (from mata = forest) means deforestation.'
      },
      {
        type: 'build',
        english: 'Public policies must protect biodiversity.',
        tokens: ['As', 'políticas', 'públicas', 'devem', 'proteger', 'a', 'biodiversidade.'],
        answer: 'As políticas públicas devem proteger a biodiversidade.',
        explanation: 'Clean B2 civic discourse structure.'
      }
    ]
  },
  {
    id: 'pt-b2-12',
    unit: 'Unit 12 · Lusophone Worlds',
    level: 'B2',
    title: 'Structuring Persuasive Arguments in Portuguese',
    subtitle: 'Thesis, concession, rebuttal & synthesis',
    durationMin: 7,
    concepts: [
      {
        heading: 'Four-Step Persuasive Architecture',
        body: '1) Frame: "Convém analisar..." 2) Concede: "Embora se reconheça que..." 3) Rebut: "Não obstante, os dados demonstram que..." 4) Conclude: "Diante desse cenário, impõe-se..."',
        examples: [
          { target: 'Embora haja desafios logísticos, os benefícios superam os custos.', english: 'Although there are logistical challenges, the benefits outweigh the costs.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '___ desse cenário, precisamos repensar nossas prioridades.',
        translation: 'In light of this scenario, we need to rethink our priorities.',
        answer: 'Diante',
        hint: '___ de (= faced with / in light of)',
        explanation: 'Diante desse cenário is a staple persuasive transition.'
      },
      {
        type: 'choice',
        prompt: 'Which opening phrase politely introduces a nuanced point ("It is worth noting that...")?',
        options: ['Convém ressaltar que...', 'Fala aí que...', 'Nunca disse que...', 'De jeito nenhum que...'],
        correctIndex: 0,
        explanation: 'Convém ressaltar que = it is worth highlighting that.'
      },
      {
        type: 'build',
        english: 'The data demonstrate that the measure worked.',
        tokens: ['Os', 'dados', 'demonstram', 'que', 'a', 'medida', 'funcionou.'],
        answer: 'Os dados demonstram que a medida funcionou.',
        explanation: 'Clear evidence-based B2 argumentation.'
      }
    ]
  }
];

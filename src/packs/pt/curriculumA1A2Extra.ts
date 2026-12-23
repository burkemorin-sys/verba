import { Lesson } from '../../types';

export const ptCurriculumA1Extra: Lesson[] = [
  {
    id: 'pt-a1-5',
    unit: 'Unit 2 · Everyday Basics',
    level: 'A1',
    title: 'Numbers, Time & Calendar',
    subtitle: 'Telling time, days of the week & Portuguese feira days',
    durationMin: 6,
    concepts: [
      {
        heading: 'Days of the Week (Feiras)',
        body: 'Portuguese uniquely numbers Monday through Friday as segunda-feira through sexta-feira (originally liturgical market/rest days), alongside sábado and domingo.',
        examples: [
          { target: 'Segunda-feira trabalho no escritório.', english: 'On Monday I work at the office.' },
          { target: 'No sábado vamos à feira de rua.', english: 'On Saturday we go to the street market.' }
        ]
      },
      {
        heading: 'Telling Time with Ser',
        body: 'Use "É uma hora" for 1:00 and "São..." for all other hours. Add "e meia" for :30 and "e quinze" for :15.',
        examples: [
          { target: 'Que horas são? São oito e meia.', english: 'What time is it? It is eight thirty.' },
          { target: 'A aula começa às nove horas.', english: 'Class starts at nine o\'clock.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which day of the week is quarta-feira?',
        options: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        correctIndex: 1,
        explanation: 'Domingo (1), segunda (2), terça (3), quarta-feira (4 = Wednesday).'
      },
      {
        type: 'cloze',
        sentence: 'Agora ___ dez horas da manhã.',
        translation: 'Right now it is ten in the morning.',
        answer: 'são',
        hint: 'ser (plural)',
        explanation: 'Hours other than 1:00 use plural são.'
      },
      {
        type: 'build',
        english: 'The meeting is at two thirty.',
        tokens: ['A', 'reunião', 'é', 'às', 'duas', 'e', 'meia.'],
        answer: 'A reunião é às duas e meia.',
        explanation: 'Horas is feminine, so 2 is duas and "at" is às.'
      }
    ]
  },
  {
    id: 'pt-a1-6',
    unit: 'Unit 2 · Everyday Basics',
    level: 'A1',
    title: 'Family, Friends & Descriptions',
    subtitle: 'Gender agreement, possessives & describing people',
    durationMin: 6,
    concepts: [
      {
        heading: 'Possessives & Gender Agreement',
        body: 'Possessives agree with the noun owned, not the owner: meu pai (my father), minha mãe (my mother), meus irmãos, minhas irmãs.',
        examples: [
          { target: 'Meu irmão mais novo mora em Curitiba.', english: 'My younger brother lives in Curitiba.' },
          { target: 'Minha avó é muito carinhosa e ativa.', english: 'My grandmother is very affectionate and active.' }
        ]
      },
      {
        heading: 'Plurals of -ão Nouns',
        body: 'Nouns ending in -ão can pluralize as -ões (corações), -ãos (irmãos), or -ães (pães).',
        examples: [
          { target: 'Tenho dois irmãos e uma irmã.', english: 'I have two brothers and one sister.' },
          { target: 'Os cães correm no jardim.', english: 'The dogs run in the garden.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '___ mãe cozinha muito bem.',
        translation: 'My mother cooks very well.',
        answer: 'Minha',
        hint: 'feminine possessive "my"',
        explanation: 'Mãe is feminine singular → Minha.'
      },
      {
        type: 'choice',
        prompt: 'What is the plural of irmão (brother)?',
        options: ['irmões', 'irmãos', 'irmães', 'irmãosz'],
        correctIndex: 1,
        explanation: 'Irmão pluralizes to irmãos.'
      },
      {
        type: 'build',
        english: 'My friends are very kind.',
        tokens: ['Meus', 'amigos', 'são', 'muito', 'gentis.'],
        answer: 'Meus amigos são muito gentis.',
        explanation: 'Gentil becomes gentis in the plural.'
      }
    ]
  },
  {
    id: 'pt-a1-7',
    unit: 'Unit 2 · Everyday Basics',
    level: 'A1',
    title: 'At the Padaria & Restaurant',
    subtitle: 'Ordering food, drinks & asking for the bill',
    durationMin: 7,
    concepts: [
      {
        heading: 'Polite Ordering with Queria & Pode Trazer',
        body: 'Using "Eu queria..." (I would like) or "Você pode trazer..." sounds warmer and more polite than a blunt "Eu quero".',
        examples: [
          { target: 'Eu queria um suco de laranja natural, por favor.', english: 'I would like a fresh orange juice, please.' },
          { target: 'A conta, por favor.', english: 'The check, please.' }
        ]
      },
      {
        heading: 'BR vs. PT Café Vocabulary',
        body: 'In Brazil you order a cafezinho or café coado and pão de queijo; in Portugal you order uma bica (Lisbon) or um cimbalino (Porto) and um pastel de nata.',
        examples: [
          { target: 'Quero um cafezinho sem açúcar.', english: 'I want a small coffee without sugar.' },
          { target: 'Em Lisboa, peço uma bica e um pastel de nata.', english: 'In Lisbon, I order an espresso and a custard tart.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Garçom, pode trazer a ___, por favor?',
        translation: 'Waiter, can you bring the check, please?',
        answer: 'conta',
        hint: 'bill / check',
        explanation: 'A conta is the bill at a restaurant.'
      },
      {
        type: 'choice',
        prompt: 'Which is the most polite way to order at a café?',
        options: ['Dá-me um café logo.', 'Eu queria um café com leite, por favor.', 'Café agora mesmo, anda.', 'Quero logo um café aqui.'],
        correctIndex: 1,
        explanation: 'Eu queria... + por favor is polite and natural.'
      },
      {
        type: 'build',
        english: 'A glass of cold water, please.',
        tokens: ['Um', 'copo', 'de', 'água', 'gelada,', 'por', 'favor.'],
        answer: 'Um copo de água gelada, por favor.',
        explanation: 'Água gelada is chilled/ice-cold water.'
      }
    ]
  },
  {
    id: 'pt-a1-8',
    unit: 'Unit 2 · Everyday Basics',
    level: 'A1',
    title: 'Getting Around & Directions',
    subtitle: 'Streets, transit & navigating Brazil and Portugal',
    durationMin: 6,
    concepts: [
      {
        heading: 'Asking & Understanding Directions',
        body: 'Key direction chunks: vire à direita (turn right), vire à esquerda (turn left), siga em frente (go straight ahead), na esquina (on the corner).',
        examples: [
          { target: 'Siga em frente e vire à direita na segunda rua.', english: 'Go straight ahead and turn right on the second street.' },
          { target: 'A farmácia fica em frente ao banco.', english: 'The pharmacy is across from the bank.' }
        ]
      },
      {
        heading: 'Transit Words: Brazil vs. Portugal',
        body: 'Bus = ônibus (BR) / autocarro (PT). Train = trem (BR) / comboio (PT). Both understand each other easily.',
        examples: [
          { target: 'Pego o ônibus na avenida principal.', english: 'I catch the bus on the main avenue.' },
          { target: 'O comboio para o Porto parte às nove.', english: 'The train to Porto departs at nine.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "Vire à esquerda" mean?',
        options: ['Turn right', 'Turn left', 'Go straight', 'Stop here'],
        correctIndex: 1,
        explanation: 'Esquerda = left; direita = right.'
      },
      {
        type: 'cloze',
        sentence: 'Siga em ___ por duas quadras.',
        translation: 'Go straight ahead for two blocks.',
        answer: 'frente',
        hint: 'straight ahead',
        explanation: 'Seguir em frente = to go straight ahead.'
      },
      {
        type: 'build',
        english: 'The station is across from the plaza.',
        tokens: ['A', 'estação', 'fica', 'em', 'frente', 'à', 'praça.'],
        answer: 'A estação fica em frente à praça.',
        explanation: 'Em frente a + a praça = em frente à praça.'
      }
    ]
  },
  {
    id: 'pt-a1-9',
    unit: 'Unit 3 · Daily Life',
    level: 'A1',
    title: 'Daily Routine & Reflexive Verbs',
    subtitle: 'Waking up, getting ready & winding down',
    durationMin: 7,
    concepts: [
      {
        heading: 'Essential Routine Verbs',
        body: 'Many routine verbs are non-reflexive in Portuguese (acordar = wake up, tomar banho = shower), while others use reflexive pronouns (levantar-se, vestir-se, deitar-se).',
        examples: [
          { target: 'Eu acordo às seis e meia e tomo banho.', english: 'I wake up at six thirty and take a shower.' },
          { target: 'Depois do trabalho, eu me deito cedo.', english: 'After work, I go to bed early.' }
        ]
      },
      {
        heading: 'Frequency Adverbs',
        body: 'Anchor your routine with sempre (always), geralmente (usually), às vezes (sometimes), raramente (rarely), and nunca (never).',
        examples: [
          { target: 'Geralmente almoço ao meio-dia.', english: 'I usually have lunch at noon.' },
          { target: 'Às vezes corro no fim da tarde.', english: 'Sometimes I run in the late afternoon.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Todos os dias eu ___ às sete horas.',
        translation: 'Every day I wake up at seven o\'clock.',
        answer: 'acordo',
        hint: 'acordar (eu)',
        explanation: 'Acordar is regular: eu acordo.'
      },
      {
        type: 'choice',
        prompt: 'How do you say "I take a shower"?',
        options: ['Eu faço banho', 'Eu tomo banho', 'Eu bebo banho', 'Eu dou banho'],
        correctIndex: 1,
        explanation: 'Portuguese uses tomar banho for showering or bathing.'
      },
      {
        type: 'build',
        english: 'Sometimes I read before sleeping.',
        tokens: ['Às', 'vezes', 'eu', 'leio', 'antes', 'de', 'dormir.'],
        answer: 'Às vezes eu leio antes de dormir.',
        explanation: 'Ler (eu) = leio; antes de + infinitive = before doing.'
      }
    ]
  },
  {
    id: 'pt-a1-10',
    unit: 'Unit 3 · Daily Life',
    level: 'A1',
    title: 'Shopping, Prices & Colors',
    subtitle: 'Asking costs, sizes & paying smoothly',
    durationMin: 6,
    concepts: [
      {
        heading: 'Asking Prices & Trying On',
        body: 'Use "Quanto custa...?" (singular) and "Quanto custam...?" (plural). To try on clothes, use experimentar.',
        examples: [
          { target: 'Quanto custa esta camisa azul?', english: 'How much does this blue shirt cost?' },
          { target: 'Posso experimentar no tamanho médio?', english: 'May I try it on in size medium?' }
        ]
      },
      {
        heading: 'Payment Vocabulary',
        body: 'Cartão de crédito, cartão de débito, dinheiro (cash), troco (change), and Pix (Brazil\'s instant payment system).',
        examples: [
          { target: 'Vocês aceitam cartão ou Pix?', english: 'Do you accept card or Pix?' },
          { target: 'Aqui está o seu troco.', english: 'Here is your change.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Quanto ___ estes sapatos pretos?',
        translation: 'How much do these black shoes cost?',
        answer: 'custam',
        hint: 'custar (plural)',
        explanation: 'Sapatos is plural → custam.'
      },
      {
        type: 'choice',
        prompt: 'What verb means "to try on" clothes?',
        options: ['tentar', 'experimentar', 'olhar', 'buscar'],
        correctIndex: 1,
        explanation: 'Experimentar is used for trying on clothes or tasting food.'
      },
      {
        type: 'build',
        english: 'I want to pay in cash.',
        tokens: ['Eu', 'quero', 'pagar', 'em', 'dinheiro.'],
        answer: 'Eu quero pagar em dinheiro.',
        explanation: 'Pagar em dinheiro = to pay in cash.'
      }
    ]
  },
  {
    id: 'pt-a1-11',
    unit: 'Unit 3 · Daily Life',
    level: 'A1',
    title: 'Weather, Seasons & Nature',
    subtitle: 'Talking about climate with fazer, estar & chover',
    durationMin: 6,
    concepts: [
      {
        heading: 'Weather Expressions',
        body: 'Use "Está..." + adjective/gerund (Está frio, Está chovendo) or "Faz..." + noun (Faz calor, Faz sol).',
        examples: [
          { target: 'Hoje faz sol e o céu está limpo.', english: 'Today it is sunny and the sky is clear.' },
          { target: 'No inverno faz frio no sul do Brasil.', english: 'In winter it is cold in southern Brazil.' }
        ]
      },
      {
        heading: 'The Four Seasons',
        body: 'A primavera (spring), o verão (summer), o outono (autumn), o inverno (winter). Remember Brazil\'s seasons are Southern Hemisphere!',
        examples: [
          { target: 'Em janeiro é verão no Rio de Janeiro.', english: 'In January it is summer in Rio de Janeiro.' },
          { target: 'Gosto das cores do outono em Lisboa.', english: 'I like the colors of autumn in Lisbon.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Leve o guarda-chuva porque ___ chovendo.',
        translation: 'Take the umbrella because it is raining.',
        answer: 'está',
        hint: 'estar (3sg)',
        explanation: 'Está chovendo = it is raining.'
      },
      {
        type: 'choice',
        prompt: 'Which season is "o verão"?',
        options: ['Spring', 'Summer', 'Autumn', 'Winter'],
        correctIndex: 1,
        explanation: 'Verão = summer.'
      },
      {
        type: 'build',
        english: 'Today it is very hot here.',
        tokens: ['Hoje', 'faz', 'muito', 'calor', 'aqui.'],
        answer: 'Hoje faz muito calor aqui.',
        explanation: 'Fazer calor = to be hot (weather).'
      }
    ]
  },
  {
    id: 'pt-a1-12',
    unit: 'Unit 3 · Daily Life',
    level: 'A1',
    title: 'Near Future (Ir + Infinitive) & Hobbies',
    subtitle: 'Making weekend plans without memorizing a new tense',
    durationMin: 7,
    concepts: [
      {
        heading: 'Ir + Infinitive (No Preposition "a"!)',
        body: 'Unlike Spanish "voy a comer", Portuguese puts NO preposition between ir and the infinitive: "Vou comer", "Vamos viajar".',
        tip: 'Avoid "vou a falar" — just say "vou falar"!',
        examples: [
          { target: 'Amanhã vou visitar o museu de arte.', english: 'Tomorrow I am going to visit the art museum.' },
          { target: 'No fim de semana vamos cozinhar feijoada.', english: 'On the weekend we are going to cook feijoada.' }
        ]
      },
      {
        heading: 'Talking About Hobbies',
        body: 'Use tocar for instruments, jogar for sports/games, and fazer for activities like trilhas (hikes) or yoga.',
        examples: [
          { target: 'Ele toca violão e joga futebol.', english: 'He plays acoustic guitar and plays soccer.' },
          { target: 'Nós vamos fazer uma trilha na serra.', english: 'We are going to do a hike in the mountains.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which sentence correctly says "I am going to study"?',
        options: ['Eu vou a estudar.', 'Eu vou estudar.', 'Eu vou estudando.', 'Eu ir estudar.'],
        correctIndex: 1,
        explanation: 'Portuguese ir + infinitive takes NO preposition a.'
      },
      {
        type: 'cloze',
        sentence: 'Amanhã nós ___ viajar para Minas Gerais.',
        translation: 'Tomorrow we are going to travel to Minas Gerais.',
        answer: 'vamos',
        hint: 'ir (nós)',
        explanation: 'Vamos viajar = we are going to travel.'
      },
      {
        type: 'build',
        english: 'She plays piano very well.',
        tokens: ['Ela', 'toca', 'piano', 'muito', 'bem.'],
        answer: 'Ela toca piano muito bem.',
        explanation: 'Musical instruments use tocar.'
      }
    ]
  }
];

export const ptCurriculumA2: Lesson[] = [
  {
    id: 'pt-a2-1',
    unit: 'Unit 4 · Storytelling in the Past',
    level: 'A2',
    title: 'Pretérito Perfeito: Regular Verbs',
    subtitle: 'Talking about completed actions yesterday and last week',
    durationMin: 7,
    concepts: [
      {
        heading: 'Completed Past Endings',
        body: '-AR: -ei, -ou, -amos, -aram (falei, falou, falamos, falaram). -ER: -i, -eu, -emos, -eram (comi, comeu). -IR: -i, -iu, -imos, -iram (parti, partiu).',
        examples: [
          { target: 'Ontem eu trabalhei até tarde.', english: 'Yesterday I worked until late.' },
          { target: 'Ela comprou um livro e leu três capítulos.', english: 'She bought a book and read three chapters.' }
        ]
      },
      {
        heading: 'Time Markers for Perfeito',
        body: 'Ontem (yesterday), anteontem (day before yesterday), na semana passada (last week), no ano passado (last year), há dois dias (two days ago).',
        examples: [
          { target: 'Na semana passada visitamos nossos amigos.', english: 'Last week we visited our friends.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Ontem eu ___ com minha família pelo telefone.',
        translation: 'Yesterday I spoke with my family on the phone.',
        answer: 'falei',
        hint: 'falar (eu, perfeito)',
        explanation: 'Regular -ar 1sg perfeito ends in -ei.'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Eles ___ um restaurante excelente em Olinda."',
        options: ['encontram', 'encontraram', 'encontrava', 'encontrei'],
        correctIndex: 1,
        explanation: '3pl pretérito perfeito of encontrar is encontraram.'
      },
      {
        type: 'build',
        english: 'Last year she traveled to Portugal.',
        tokens: ['No', 'ano', 'passado', 'ela', 'viajou', 'para', 'Portugal.'],
        answer: 'No ano passado ela viajou para Portugal.',
        explanation: 'Viajar (3sg perfeito) = viajou.'
      }
    ]
  },
  {
    id: 'pt-a2-2',
    unit: 'Unit 4 · Storytelling in the Past',
    level: 'A2',
    title: 'Pretérito Perfeito: High-Frequency Irregulars',
    subtitle: 'Fui, tive, fiz, disse, pude, vim & pus',
    durationMin: 8,
    concepts: [
      {
        heading: 'The Must-Know Irregular Stems',
        body: 'Ser and ir share the exact same perfeito (fui, foi, fomos, foram). Also master ter (tive/teve), fazer (fiz/fez), dizer (disse), poder (pude/pôde), vir (vim/veio), and pôr (pus/pôs).',
        examples: [
          { target: 'Eu fui ao mercado e fiz um bolo.', english: 'I went to the market and made a cake.' },
          { target: 'Ele disse que não pôde vir ontem.', english: 'He said that he could not come yesterday.' }
        ]
      },
      {
        heading: 'Special Meanings in Perfeito',
        body: 'Soube (saber) means "found out"; conheci (conhecer) means "met for the first time".',
        examples: [
          { target: 'Conheci meu marido em Florianópolis.', english: 'I met my husband in Florianópolis.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Ontem nós ___ um passeio de barco na baía.',
        translation: 'Yesterday we took a boat trip in the bay.',
        answer: 'fizemos',
        hint: 'fazer (nós, perfeito)',
        explanation: 'Fazer in nós perfeito is fizemos.'
      },
      {
        type: 'choice',
        prompt: 'Which form is 3sg perfeito of vir (to come)?',
        options: ['vim', 'veio', 'vinha', 'vem'],
        correctIndex: 1,
        explanation: 'Ele/ela/você veio.'
      },
      {
        type: 'cloze',
        sentence: 'Eu ___ a verdade só hoje de manhã.',
        translation: 'I found out the truth only this morning.',
        answer: 'soube',
        hint: 'saber (eu, perfeito)',
        explanation: 'Soube expresses the moment of finding out.'
      }
    ]
  },
  {
    id: 'pt-a2-3',
    unit: 'Unit 4 · Storytelling in the Past',
    level: 'A2',
    title: 'Pretérito Imperfeito: Habits & Descriptions',
    subtitle: 'Painting the backdrop of your memories',
    durationMin: 7,
    concepts: [
      {
        heading: 'Regular & The Only 4 Irregulars',
        body: '-AR verbs take -ava/-ávamos/-avam; -ER/-IR verbs take -ia/-íamos/-iam. Only FOUR verbs are irregular in the imperfeito: ser (era), ter (tinha), vir (vinha), pôr (punha).',
        examples: [
          { target: 'Quando eu era pequeno, morava no interior.', english: 'When I was little, I lived in the countryside.' },
          { target: 'Nós sempre tínhamos frutas frescas na mesa.', english: 'We always had fresh fruit on the table.' }
        ]
      },
      {
        heading: 'Polite Softening with Imperfeito',
        body: 'Portuguese speakers use queria, podia, and gostaria to soften requests politely.',
        examples: [
          { target: 'Eu queria reservar uma mesa para quatro.', english: 'I would like to reserve a table for four.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Antigamente ele ___ violão todas as noites.',
        translation: 'In the past he used to play guitar every night.',
        answer: 'tocava',
        hint: 'tocar (imperfeito)',
        explanation: 'Repeated past habit uses imperfeito: tocava.'
      },
      {
        type: 'choice',
        prompt: 'Which of these is one of the 4 irregular imperfeito verbs?',
        options: ['falar', 'comer', 'ter', 'partir'],
        correctIndex: 2,
        explanation: 'Ter → tinha (along with ser → era, vir → vinha, pôr → punha).'
      },
      {
        type: 'build',
        english: 'It was eight o\'clock and it was raining.',
        tokens: ['Eram', 'oito', 'horas', 'e', 'estava', 'chovendo.'],
        answer: 'Eram oito horas e estava chovendo.',
        explanation: 'Past clock time and ongoing weather both use imperfeito.'
      }
    ]
  },
  {
    id: 'pt-a2-4',
    unit: 'Unit 4 · Storytelling in the Past',
    level: 'A2',
    title: 'Perfeito vs. Imperfeito Together',
    subtitle: 'Weaving background scenes with plot-moving events',
    durationMin: 8,
    concepts: [
      {
        heading: 'The Movie Camera Rule',
        body: 'Imperfeito sets the stage (what was happening, how things looked). Perfeito captures the action that interrupts or moves the story forward.',
        examples: [
          { target: 'Eu lia no jardim quando começou a chover.', english: 'I was reading in the garden when it started to rain.' },
          { target: 'A rua estava cheia, mas encontramos uma mesa.', english: 'The street was crowded, but we found a table.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Complete: "Nós ___ café quando o amigo chegou."',
        options: ['tomamos', 'tomávamos', 'tomaremos', 'tomemos'],
        correctIndex: 1,
        explanation: 'Ongoing action interrupted by chegou takes imperfeito: tomávamos.'
      },
      {
        type: 'cloze',
        sentence: 'Fazia muito sol quando nós ___ à praia.',
        translation: 'It was very sunny when we arrived at the beach.',
        answer: 'chegamos',
        hint: 'chegar (nós, perfeito)',
        explanation: 'Arriving is the punctual completed event: chegamos.'
      },
      {
        type: 'build',
        english: 'She was sleeping when the phone rang.',
        tokens: ['Ela', 'dormia', 'quando', 'o', 'telefone', 'tocou.'],
        answer: 'Ela dormia quando o telefone tocou.',
        explanation: 'Background dormia (imperfeito) + interruption tocou (perfeito).'
      }
    ]
  },
  {
    id: 'pt-a2-5',
    unit: 'Unit 5 · Precision & Connection',
    level: 'A2',
    title: 'Object Pronouns: Me, Te, O, A, Lhe & Nos',
    subtitle: 'Avoiding repetition in natural conversation',
    durationMin: 7,
    concepts: [
      {
        heading: 'Direct & Indirect Object Pronouns',
        body: 'Me (me), te (you), nos (us), o/a/os/as (him/her/it/them — direct), lhe/lhes (to him/her/you — indirect). Note: after verbs ending in -r, -s, -z, o/a becomes -lo/-la (comprá-lo).',
        examples: [
          { target: 'Você me ouve bem?', english: 'Do you hear me well?' },
          { target: 'Comprei o presente e vou entregá-lo hoje.', english: 'I bought the gift and will deliver it today.' },
          { target: 'Eu lhe enviei o endereço por mensagem.', english: 'I sent you/him/her the address by message.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Combine "ver + o" (to see him/it):',
        options: ['ver-o', 'vê-lo', 'ver-lo', 've-o'],
        correctIndex: 1,
        explanation: 'Drop the -r and turn o into -lo: vê-lo.'
      },
      {
        type: 'cloze',
        sentence: 'Eles ___ convidaram para o jantar de sábado.',
        translation: 'They invited us to Saturday\'s dinner.',
        answer: 'nos',
        hint: 'us',
        explanation: 'Nos is the 1pl object pronoun.'
      },
      {
        type: 'build',
        english: 'I will buy it tomorrow.',
        tokens: ['Vou', 'comprá-lo', 'amanhã.'],
        answer: 'Vou comprá-lo amanhã.',
        explanation: 'Comprar + o → comprá-lo.'
      }
    ]
  },
  {
    id: 'pt-a2-6',
    unit: 'Unit 5 · Precision & Connection',
    level: 'A2',
    title: 'Demonstratives & Their Contractions',
    subtitle: 'Este, esse, aquele + neste, nesse, naquele',
    durationMin: 7,
    concepts: [
      {
        heading: 'Three-Way Distance + Neutral Forms',
        body: 'Este/esta/isto (near speaker), esse/essa/isso (near listener or just mentioned), aquele/aquela/aquilo (far from both). In Brazil, esse/isso often covers both near and mid distance in speech.',
        examples: [
          { target: 'Isto aqui é um doce típico de Minas.', english: 'This right here is a typical sweet from Minas.' },
          { target: 'Aquele prédio lá no fundo é o teatro.', english: 'That building way in the back is the theater.' }
        ]
      },
      {
        heading: 'Mandatory Contractions with em and de',
        body: 'em + este = neste, em + esse = nesse, em + aquele = naquele; de + este = deste, de + esse = desse, de + aquele = daquele.',
        examples: [
          { target: 'Neste bairro há muitas livrarias.', english: 'In this neighborhood there are many bookstores.' },
          { target: 'Gosto muito daquela música antiga.', english: 'I really like that old song.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '___ época do ano faz calor na Bahia.',
        translation: 'At this/that time of year it is hot in Bahia.',
        answer: 'Nessa',
        hint: 'em + essa',
        explanation: 'em + essa contracts to nessa.'
      },
      {
        type: 'choice',
        prompt: 'Which invariable demonstrative means "that over there (abstract/unnamed)"?',
        options: ['isto', 'isso', 'aquilo', 'aquele'],
        correctIndex: 2,
        explanation: 'Aquilo is the neuter demonstrative for something distant.'
      },
      {
        type: 'build',
        english: 'I remember that summer in Porto.',
        tokens: ['Eu', 'me', 'lembro', 'daquele', 'verão', 'no', 'Porto.'],
        answer: 'Eu me lembro daquele verão no Porto.',
        explanation: 'Lembrar-se de + aquele = daquele.'
      }
    ]
  },
  {
    id: 'pt-a2-7',
    unit: 'Unit 5 · Precision & Connection',
    level: 'A2',
    title: 'Comparatives & Superlatives',
    subtitle: 'Mais... do que, tão... quanto & -íssimo',
    durationMin: 6,
    concepts: [
      {
        heading: 'Regular & Irregular Comparisons',
        body: 'Use mais/menos + adjective + (do) que and tão + adjective + quanto. Four irregulars: melhor (better), pior (worse), maior (bigger), menor (smaller).',
        examples: [
          { target: 'Lisboa é mais antiga do que Brasília.', english: 'Lisbon is older than Brasília.' },
          { target: 'Este café está melhor do que o de ontem.', english: 'This coffee is better than yesterday\'s.' }
        ]
      },
      {
        heading: 'Expressive Superlatives (-íssimo)',
        body: 'Add -íssimo/-íssima to intensify adjectives: lindíssimo (gorgeous), riquíssimo (extremely rich), facílimo (super easy).',
        examples: [
          { target: 'A vista do Corcovado é lindíssima!', english: 'The view from Corcovado is utterly gorgeous!' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'How do you say "better than"?',
        options: ['mais bom que', 'melhor do que', 'maior que', 'ótimo que'],
        correctIndex: 1,
        explanation: 'Bom → melhor (never "mais bom").'
      },
      {
        type: 'cloze',
        sentence: 'O português é tão expressivo ___ o italiano.',
        translation: 'Portuguese is as expressive as Italian.',
        answer: 'quanto',
        hint: 'tão ... ___',
        explanation: 'Equality uses tão + adjective + quanto (or como).'
      },
      {
        type: 'build',
        english: 'São Paulo is bigger than Rio.',
        tokens: ['São', 'Paulo', 'é', 'maior', 'do', 'que', 'o', 'Rio.'],
        answer: 'São Paulo é maior do que o Rio.',
        explanation: 'Grande → maior.'
      }
    ]
  },
  {
    id: 'pt-a2-8',
    unit: 'Unit 5 · Precision & Connection',
    level: 'A2',
    title: 'Por vs. Para in Practice',
    subtitle: 'Mastering Portuguese\'s two "for" prepositions',
    durationMin: 7,
    concepts: [
      {
        heading: 'Destination & Goal (Para) vs. Route & Cause (Por)',
        body: 'Para points forward toward a destination, recipient, deadline, or goal. Por moves through a space, names a cause/reason, price/exchange, or duration.',
        examples: [
          { target: 'Comprei flores para minha mãe.', english: 'I bought flowers for my mother.' },
          { target: 'Passamos pelo centro histórico por duas horas.', english: 'We passed through the historic center for two hours.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Preciso terminar o trabalho ___ sexta-feira.',
        translation: 'I need to finish the work by Friday.',
        answer: 'para',
        hint: 'deadline',
        explanation: 'Deadlines take para.'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Obrigado ___ convite!"',
        options: ['para o', 'pelo', 'no', 'ao'],
        correctIndex: 1,
        explanation: 'Obrigado por + o convite = pelo convite.'
      },
      {
        type: 'build',
        english: 'I study Portuguese to travel to Brazil.',
        tokens: ['Estudo', 'português', 'para', 'viajar', 'ao', 'Brasil.'],
        answer: 'Estudo português para viajar ao Brasil.',
        explanation: 'Purpose ("in order to") takes para + infinitive.'
      }
    ]
  },
  {
    id: 'pt-a2-9',
    unit: 'Unit 6 · Real-World Fluency',
    level: 'A2',
    title: 'Saber vs. Conhecer & Pedir vs. Perguntar',
    subtitle: 'High-impact lexical pairs that trip up English speakers',
    durationMin: 6,
    concepts: [
      {
        heading: 'Saber vs. Conhecer',
        body: 'Saber = to know facts, information, or how to do something (+ infinitive). Conhecer = to be familiar with people, places, or works of art.',
        examples: [
          { target: 'Eu sei nadar, mas não conheço essa praia.', english: 'I know how to swim, but I don\'t know this beach.' },
          { target: 'Você conhece o trabalho do Oscar Niemeyer?', english: 'Are you familiar with Oscar Niemeyer\'s work?' }
        ]
      },
      {
        heading: 'Pedir vs. Perguntar',
        body: 'Pedir = to ask for / request / order something. Perguntar = to ask a question.',
        examples: [
          { target: 'Vou pedir um café e perguntar o horário do trem.', english: 'I\'m going to order a coffee and ask the train schedule.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Complete: "Você ___ Salvador?" (Have you been to / do you know Salvador?)',
        options: ['sabe', 'conhece', 'pede', 'pergunta'],
        correctIndex: 1,
        explanation: 'Familiarity with cities and places always uses conhecer.'
      },
      {
        type: 'cloze',
        sentence: 'Posso ___ uma informação sobre o museu?',
        translation: 'May I ask for a piece of information about the museum?',
        answer: 'pedir',
        hint: 'ask for / request',
        explanation: 'Pedir uma informação = to ask for information.'
      },
      {
        type: 'build',
        english: 'She knows how to cook very well.',
        tokens: ['Ela', 'sabe', 'cozinhar', 'muito', 'bem.'],
        answer: 'Ela sabe cozinhar muito bem.',
        explanation: 'Saber + infinitive = to know how to.'
      }
    ]
  },
  {
    id: 'pt-a2-10',
    unit: 'Unit 6 · Real-World Fluency',
    level: 'A2',
    title: 'The Imperative: Advice, Recipes & Directions',
    subtitle: 'Giving warm invitations and clear instructions',
    durationMin: 7,
    concepts: [
      {
        heading: 'Forming the Você Imperative',
        body: 'Swap the vowel from the eu present stem: -AR verbs take -e (fale!, espere!), -ER/-IR verbs take -a (coma!, abra!). Irregulars: seja, esteja, vá, dê, venha, diga, faça.',
        examples: [
          { target: 'Entre, fique à vontade!', english: 'Come in, make yourself at home!' },
          { target: 'Não esqueça o passaporte!', english: 'Don\'t forget the passport!' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '___ devagar, por favor, estou aprendendo português.',
        translation: 'Speak slowly, please, I am learning Portuguese.',
        answer: 'Fale',
        hint: 'falar (imperative for você)',
        explanation: '-AR verbs flip to -e in the você imperative: Fale.'
      },
      {
        type: 'choice',
        prompt: 'How do you say "Don\'t worry!" (preocupar-se)?',
        options: ['Não se preocupa!', 'Não se preocupe!', 'Não preocupar!', 'Não preocupou!'],
        correctIndex: 1,
        explanation: 'Negative imperative uses subjunctive vowel swap: Não se preocupe!'
      },
      {
        type: 'build',
        english: 'Come in and make yourself comfortable!',
        tokens: ['Entre', 'e', 'fique', 'à', 'vontade!'],
        answer: 'Entre e fique à vontade!',
        explanation: 'Ficar → fique (c→qu spelling change before e).'
      }
    ]
  },
  {
    id: 'pt-a2-11',
    unit: 'Unit 6 · Real-World Fluency',
    level: 'A2',
    title: 'Progressive Actions: Brazil vs. Portugal',
    subtitle: 'Estou falando (BR) vs. Estou a falar (PT)',
    durationMin: 6,
    concepts: [
      {
        heading: 'Two Ways to Say "-ing"',
        body: 'Brazil uses estar + gerúndio (-ndo: falando, comendo, partindo). Portugal uses estar + a + infinitive (estou a falar, estou a comer). Both mean the exact same thing!',
        examples: [
          {
            target: { 'pt-BR': 'Estou estudando português agora.', 'pt-PT': 'Estou a estudar português agora.' },
            english: 'I am studying Portuguese right now.'
          },
          {
            target: { 'pt-BR': 'Eles estavam preparando o jantar.', 'pt-PT': 'Eles estavam a preparar o jantar.' },
            english: 'They were preparing dinner.'
          }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What is the European Portuguese equivalent of "Estou lendo"?',
        options: ['Estou ler', 'Estou a ler', 'Estou de ler', 'Estou para ler'],
        correctIndex: 1,
        explanation: 'Portugal uses estar a + infinitive: Estou a ler.'
      },
      {
        type: 'cloze',
        sentence: 'Agora mesmo nós estamos ___ música brasileira.',
        translation: 'Right now we are listening to Brazilian music.',
        answer: 'ouvindo',
        hint: 'gerund of ouvir',
        explanation: 'Ouvir → ouvindo.'
      },
      {
        type: 'build',
        english: 'It is raining a lot today.',
        tokens: ['Está', 'chovendo', 'muito', 'hoje.'],
        answer: 'Está chovendo muito hoje.',
        explanation: 'Chover → chovendo.'
      }
    ]
  },
  {
    id: 'pt-a2-12',
    unit: 'Unit 6 · Real-World Fluency',
    level: 'A2',
    title: 'Travel, Health & Practical Problem-Solving',
    subtitle: 'Hotels, pharmacies, symptoms & polite fixes',
    durationMin: 7,
    concepts: [
      {
        heading: 'Describing Symptoms with Estar com',
        body: 'In Portuguese, use "Estou com..." for physical symptoms and states: dor de cabeça (headache), febre (fever), tosse (cough), frio (cold), fome (hunger).',
        examples: [
          { target: 'Estou com dor de garganta desde ontem.', english: 'I have had a sore throat since yesterday.' },
          { target: 'Preciso de um remédio para alergia.', english: 'I need medicine for allergies.' }
        ]
      },
      {
        heading: 'Travel Troubleshooting',
        body: 'Useful chunks: perder o voo (miss the flight), atrasar (be delayed), extraviar a mala (lose luggage), trocar de quarto (change rooms).',
        examples: [
          { target: 'O nosso voo atrasou duas horas.', english: 'Our flight was delayed two hours.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Estou ___ dor de cabeça desde cedo.',
        translation: 'I have had a headache since early today.',
        answer: 'com',
        hint: 'estar ___ + symptom',
        explanation: 'Portuguese uses estar com + symptom.'
      },
      {
        type: 'choice',
        prompt: 'What does "O trem atrasou" mean?',
        options: ['The train arrived early', 'The train was delayed', 'The train was full', 'The train left on time'],
        correctIndex: 1,
        explanation: 'Atrasar = to be delayed / run late.'
      },
      {
        type: 'build',
        english: 'I need to change my reservation.',
        tokens: ['Preciso', 'alterar', 'a', 'minha', 'reserva.'],
        answer: 'Preciso alterar a minha reserva.',
        explanation: 'Precisar + infinitive takes no preposition.'
      }
    ]
  }
];

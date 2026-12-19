import { RoleplayScenario, ShadowingItem } from '../../types';

export const portugueseShadowing: ShadowingItem[] = [
  // A1 (4)
  {
    id: 'pt-sh-1',
    level: 'A1',
    text: {
      'pt-BR': 'Bom dia! Quero um cafezinho e um pão de queijo, por favor.',
      'pt-PT': 'Bom dia! Queria uma bica e um pastel de nata, por favor.'
    },
    english: 'Good morning! I would like a small coffee and a cheese bread / custard tart, please.',
    focus: 'Nasal ão (pão) & warm café greeting'
  },
  {
    id: 'pt-sh-2',
    level: 'A1',
    text: {
      'pt-BR': 'Com licença, onde fica a estação de metrô mais próxima?',
      'pt-PT': 'Com licença, onde fica a estação de metro mais próxima?'
    },
    english: 'Excuse me, where is the nearest subway station?',
    focus: 'Ç sound & nasal ão (estação)'
  },
  {
    id: 'pt-sh-3',
    level: 'A1',
    text: 'Muito obrigado, a comida estava deliciosa!',
    english: 'Thank you very much, the food was delicious!',
    focus: 'Warm Lusophone cadence & open vowels'
  },
  {
    id: 'pt-sh-4',
    level: 'A1',
    text: 'Eu moro perto do parque e gosto de caminhar de manhã cedo.',
    english: 'I live near the park and I like to walk early in the morning.',
    focus: 'Contractions (do) & palatal nh (manhã)'
  },

  // A2 (4)
  {
    id: 'pt-sh-5',
    level: 'A2',
    text: 'Ontem nós fomos ao mercado municipal e compramos frutas frescas.',
    english: 'Yesterday we went to the municipal market and bought fresh fruit.',
    focus: 'Pretérito perfeito (fomos, compramos) rhythm'
  },
  {
    id: 'pt-sh-6',
    level: 'A2',
    text: 'Quando eu era criança, passava as férias na casa dos meus avós.',
    english: 'When I was a child, I used to spend vacations at my grandparents\' house.',
    focus: 'Imperfect narration (era, passava) & open ó in avós'
  },
  {
    id: 'pt-sh-7',
    level: 'A2',
    text: {
      'pt-BR': 'Você pode me passar a senha do wi-fi, por gentileza?',
      'pt-PT': 'Pode dar-me a palavra-passe do wi-fi, se faz favor?'
    },
    english: 'Could you give me the wi-fi password, please?',
    focus: 'Polite requests & BR vs. PT pronoun placement'
  },
  {
    id: 'pt-sh-8',
    level: 'A2',
    text: 'Estou com um pouco de dor de garganta desde ontem à noite.',
    english: 'I have had a bit of a sore throat since last night.',
    focus: 'Estar com + symptom & crase (à noite)'
  },

  // B1 (4)
  {
    id: 'pt-sh-9',
    level: 'B1',
    text: 'Quando você chegar a Lisboa, me mande uma mensagem para combinarmos o jantar.',
    english: 'When you arrive in Lisbon, send me a message so we can arrange dinner.',
    focus: 'Futuro do subjuntivo (chegar) & infinitivo pessoal (combinarmos)'
  },
  {
    id: 'pt-sh-10',
    level: 'B1',
    text: 'Tenho trabalhado bastante neste projeto, mas finalmente estamos vendo resultados.',
    english: 'I have been working hard on this project, and we are finally seeing results.',
    focus: 'Pretérito perfeito composto (tenho trabalhado)'
  },
  {
    id: 'pt-sh-11',
    level: 'B1',
    text: 'Embora o trânsito estivesse pesado, conseguimos chegar antes do início da palestra.',
    english: 'Although traffic was heavy, we managed to arrive before the lecture began.',
    focus: 'Concessive embora + imperfeito do subjuntivo'
  },
  {
    id: 'pt-sh-12',
    level: 'B1',
    text: 'Se eu tivesse mais tempo livre, aprenderia a tocar violão e cozinhar pratos baianos.',
    english: 'If I had more free time, I would learn to play guitar and cook Bahian dishes.',
    focus: 'Conditional clause (tivesse → aprenderia)'
  },

  // B2 (4)
  {
    id: 'pt-sh-13',
    level: 'B2',
    text: 'Vale a pena esclarecer todas as cláusulas do contrato antes de assinarmos o acordo.',
    english: 'It is worth clarifying all clauses of the contract before we sign the agreement.',
    focus: 'Formal lexical precision & personal infinitive'
  },
  {
    id: 'pt-sh-14',
    level: 'B2',
    text: 'Caso surja qualquer imprevisto na entrega, entraremos em contato imediatamente.',
    english: 'Should any unforeseen issue arise in the delivery, we will get in touch immediately.',
    focus: 'Caso + presente do subjuntivo (surja)'
  },
  {
    id: 'pt-sh-15',
    level: 'B2',
    text: 'À medida que a cidade cresce, torna-se indispensável investir em transporte público eficiente.',
    english: 'As the city grows, it becomes indispensable to invest in efficient public transit.',
    focus: 'Crase in à medida que & formal ênclise (torna-se)'
  },
  {
    id: 'pt-sh-16',
    level: 'B2',
    text: 'Não me dei conta de que já haviam encerrado as inscrições para o congresso.',
    english: 'I did not realize that registration for the conference had already closed.',
    focus: 'Dar-se conta de que & pluperfect (haviam encerrado)'
  },

  // C1 (4)
  {
    id: 'pt-sh-17',
    level: 'C1',
    text: 'Ainda que os indicadores macroeconômicos tenham melhorado, persistem assimetrias regionais profundas.',
    english: 'Even though macroeconomic indicators have improved, deep regional asymmetries persist.',
    focus: 'Compound subjunctive (tenham melhorado) & academic cadence'
  },
  {
    id: 'pt-sh-18',
    level: 'C1',
    text: 'Os exames de imagem não revelaram alterações agudas, mas convém manter acompanhamento semestral.',
    english: 'The imaging studies revealed no acute changes, though biannual follow-up remains advisable.',
    focus: 'Clinical register & impersonal convém'
  },
  {
    id: 'pt-sh-19',
    level: 'C1',
    text: 'Dir-se-ia que a arquitetura pombalina antecipou debates contemporâneos sobre resiliência urbana.',
    english: 'One might say that Pombaline architecture anticipated contemporary debates on urban resilience.',
    focus: 'Mesóclise (dir-se-ia) & measured essayistic tone'
  },
  {
    id: 'pt-sh-20',
    level: 'C1',
    text: 'Sem que haja transparência nos critérios de avaliação, dificilmente se construirá consenso duradouro.',
    english: 'Without transparency in the evaluation criteria, lasting consensus will hardly be built.',
    focus: 'Sem que + subjunctive & synthetic passive (se construirá)'
  },

  // C2 (4)
  {
    id: 'pt-sh-21',
    level: 'C2',
    text: 'Malgrado a aparente concisão do texto constitucional, cada inciso suscita interpretações doutrinárias complexas.',
    english: 'Despite the apparent conciseness of the constitutional text, each clause raises complex doctrinal interpretations.',
    focus: 'Erudite malgrado & legal-academic phrasing'
  },
  {
    id: 'pt-sh-22',
    level: 'C2',
    text: 'Cumpre retificar a premissa inicial antes de ratificarmos o parecer definitivo da comissão.',
    english: 'We must rectify the initial premise before we ratify the committee\'s final opinion.',
    focus: 'Paronym contrast (retificar vs. ratificar) & impersonal cumpre'
  },
  {
    id: 'pt-sh-23',
    level: 'C2',
    text: 'Na prosa machadiana, a ironia sutil desarma o leitor justamente quando este supõe dominar a narrativa.',
    english: 'In Machado de Assis\'s prose, subtle irony disarms the reader precisely when they suppose they master the narrative.',
    focus: 'Literary rhythm & demonstrative este'
  },
  {
    id: 'pt-sh-24',
    level: 'C2',
    text: 'Outrossim, importa ponderar se a celeridade tecnológica não estará eclipsando o rigor ético da deliberação.',
    english: 'Furthermore, it is worth weighing whether technological speed may not be eclipsing the ethical rigor of deliberation.',
    focus: 'High-register outrossim & epistemic future (estará eclipsando)'
  }
];

export const portugueseRoleplays: RoleplayScenario[] = [
  {
    id: 'pt-rp-1',
    level: 'A1',
    title: 'At a Padaria in Rio or Lisbon',
    setting: 'Ordering morning coffee and pastries at a neighborhood bakery.',
    partnerRole: 'Attendant',
    turns: [
      {
        id: 't1',
        partnerLine: {
          'pt-BR': 'Bom dia! Tudo bem? O que vai querer hoje?',
          'pt-PT': 'Bom dia! Tudo bem? O que vai desejar hoje?'
        },
        partnerEnglish: 'Good morning! All good? What will you have today?',
        userPrompt: 'Greet them and order a coffee with milk and a pão de queijo (or pastel de nata).',
        hints: ['Bom dia! Quero um café com leite...', 'e um pão de queijo, por favor.'],
        quickReplies: [
          {
            'pt-BR': 'Bom dia, tudo ótimo! Quero um café com leite e um pão de queijo, por favor.',
            'pt-PT': 'Bom dia, tudo ótimo! Queria um galão e um pastel de nata, por favor.'
          }
        ],
        modelAnswer: {
          'pt-BR': 'Bom dia, tudo bem! Eu queria um café com leite e um pão de queijo, por favor.',
          'pt-PT': 'Bom dia, tudo bem! Queria uma meia de leite e um pastel de nata, se faz favor.'
        },
        modelEnglish: 'Good morning, all good! I would like a coffee with milk and a cheese bread / custard tart, please.'
      },
      {
        id: 't2',
        partnerLine: {
          'pt-BR': 'Vai comer aqui ou é para viagem?',
          'pt-PT': 'Vai consumir aqui ou é para levar?'
        },
        partnerEnglish: 'Are you eating here or is it to go?',
        userPrompt: 'Say you will eat here and ask for a glass of water too.',
        hints: ['Vou comer aqui...', 'Pode trazer um copo de água?'],
        quickReplies: [
          'Vou comer aqui mesmo. Pode trazer um copo de água, por favor?'
        ],
        modelAnswer: 'Vou comer aqui mesmo, obrigado. Pode trazer um copo de água sem gás também?',
        modelEnglish: 'I will eat right here, thanks. Could you bring a glass of still water too?'
      },
      {
        id: 't3',
        partnerLine: 'Prontinho! Fica quinze reais. Vai pagar no cartão ou em dinheiro?',
        partnerEnglish: 'All set! That comes to fifteen reais. Are you paying by card or cash?',
        userPrompt: 'Say you will pay by card and thank them warmly.',
        hints: ['Vou pagar no cartão...', 'Muito obrigado!'],
        quickReplies: [
          'Vou pagar no cartão, por favor. Muito obrigado!'
        ],
        modelAnswer: 'Vou pagar no cartão de crédito, por favor. Muito obrigado, tenha um ótimo dia!',
        modelEnglish: 'I will pay by credit card, please. Thank you very much, have a great day!'
      }
    ]
  },
  {
    id: 'pt-rp-hotel',
    level: 'A2',
    title: 'Checking into a Boutique Hotel in Lisbon',
    setting: 'Arriving at the reception desk in Chiado after an overnight flight.',
    partnerRole: 'Receptionist',
    turns: [
      {
        id: 't1',
        partnerLine: 'Boa tarde e bem-vindo ao Hotel Chiado! Tem reserva connosco?',
        partnerEnglish: 'Good afternoon and welcome to Hotel Chiado! Do you have a reservation with us?',
        userPrompt: 'Confirm you have a reservation for three nights under your name and ask if the room is ready.',
        hints: ['Tenho uma reserva para três noites...', 'O quarto já está pronto?'],
        quickReplies: [
          'Boa tarde! Sim, tenho uma reserva para três noites. O quarto já está pronto?'
        ],
        modelAnswer: 'Boa tarde! Sim, fiz uma reserva para três noites no meu nome. O quarto já está disponível?',
        modelEnglish: 'Good afternoon! Yes, I made a reservation for three nights under my name. Is the room available yet?'
      },
      {
        id: 't2',
        partnerLine: 'Sim, já está pronto no quarto andar, com vista para o Tejo. O pequeno-almoço é servido das sete às dez.',
        partnerEnglish: 'Yes, it is ready on the fourth floor, overlooking the Tagus. Breakfast is served from seven to ten.',
        userPrompt: 'Thank them, ask for the wi-fi password, and ask where you can find good dinner nearby.',
        hints: ['Qual é a senha do wi-fi?', 'Você recomenda algum restaurante perto daqui?'],
        quickReplies: [
          'Que maravilha! Qual é a senha do wi-fi e qual restaurante você recomenda por perto?'
        ],
        modelAnswer: 'Perfeito, muito obrigado! Qual é a senha do wi-fi? E você recomenda algum restaurante tradicional aqui perto para o jantar?',
        modelEnglish: 'Perfect, thank you very much! What is the wi-fi password? And do you recommend any traditional restaurant nearby for dinner?'
      }
    ]
  },
  {
    id: 'pt-rp-clinic',
    level: 'A2',
    title: 'At a Pharmacy in São Paulo',
    setting: 'Describing mild travel symptoms to a pharmacist on Avenida Paulista.',
    partnerRole: 'Pharmacist',
    turns: [
      {
        id: 't1',
        partnerLine: 'Olá! Em que posso ajudar hoje?',
        partnerEnglish: 'Hello! How can I help you today?',
        userPrompt: 'Explain that you have had a headache and a mild fever since yesterday.',
        hints: ['Estou com dor de cabeça...', 'e um pouco de febre desde ontem.'],
        quickReplies: [
          'Olá! Estou com dor de cabeça e um pouco de febre desde ontem à noite.'
        ],
        modelAnswer: 'Olá! Desde ontem à noite estou com dor de cabeça, cansaço e uma febre baixa. O que você recomenda?',
        modelEnglish: 'Hello! Since last night I have had a headache, fatigue, and a low fever. What do you recommend?'
      },
      {
        id: 't2',
        partnerLine: 'Você tem alguma alergia a medicamentos? Posso te indicar um analgésico e bastante hidratação.',
        partnerEnglish: 'Do you have any medication allergies? I can recommend an analgesic and plenty of hydration.',
        userPrompt: 'Say you have no allergies and ask how often to take the medicine.',
        hints: ['Não tenho nenhuma alergia.', 'De quantas em quantas horas devo tomar?'],
        quickReplies: [
          'Não tenho nenhuma alergia. De quantas em quantas horas devo tomar este remédio?'
        ],
        modelAnswer: 'Não tenho nenhuma alergia, não. Posso tomar de seis em seis horas depois das refeições?',
        modelEnglish: 'I do not have any allergies. Can I take it every six hours after meals?'
      }
    ]
  },
  {
    id: 'pt-rp-weekend',
    level: 'B1',
    title: 'Planning a Weekend Trip to Paraty',
    setting: 'Coordinating a coastal weekend getaway with a Brazilian friend.',
    partnerRole: 'Friend (Camila)',
    turns: [
      {
        id: 't1',
        partnerLine: 'E aí! Se o tempo estiver bom no sábado, vamos para Paraty bem cedinho?',
        partnerEnglish: 'Hey! If the weather is good on Saturday, shall we head to Paraty really early?',
        userPrompt: 'Agree enthusiastically using a future subjunctive or personal infinitive and suggest leaving at 7 a.m. to avoid traffic.',
        hints: ['Se sairmos às sete...', 'evitamos o trânsito na estrada.'],
        quickReplies: [
          'Com certeza! Se sairmos às sete da manhã, evitamos o trânsito e aproveitamos a praia.'
        ],
        modelAnswer: 'Adorei a ideia! Se sairmos às sete da manhã, chegamos antes do trânsito e ainda dá tempo de fazer um passeio de barco.',
        modelEnglish: 'I loved the idea! If we leave at seven in the morning, we arrive before traffic and still have time for a boat tour.'
      },
      {
        id: 't2',
        partnerLine: 'Ótimo! Você prefere ficar numa pousada no centro histórico ou mais perto da praia?',
        partnerEnglish: 'Great! Do you prefer staying at a guesthouse in the historic center or closer to the beach?',
        userPrompt: 'Say you prefer the historic center so you can walk to restaurants at night, even though it may be slightly livelier.',
        hints: ['Prefiro o centro histórico para podermos...', 'embora seja um pouco mais movimentado.'],
        quickReplies: [
          'Prefiro o centro histórico para podermos ir a pé aos restaurantes, embora seja mais movimentado.'
        ],
        modelAnswer: 'Prefiro uma pousada no centro histórico para podermos caminhar até os restaurantes à noite, embora seja um pouco mais movimentado.',
        modelEnglish: 'I prefer a guesthouse in the historic center so we can walk to restaurants at night, even though it is a bit livelier.'
      }
    ]
  },
  {
    id: 'pt-rp-lease',
    level: 'B2',
    title: 'Negotiating an Apartment Lease in Porto',
    setting: 'Reviewing rental terms with a landlord near Foz do Douro.',
    partnerRole: 'Landlord',
    turns: [
      {
        id: 't1',
        partnerLine: 'O apartamento fica disponível no dia primeiro, com contrato anual e dois meses de caução. O que acha?',
        partnerEnglish: 'The apartment is available on the first, with an annual lease and two months\' security deposit. What do you think?',
        userPrompt: 'Say the apartment is great, but ask whether utilities are included and whether a one-month deposit would be possible.',
        hints: ['As despesas de água e luz estão incluídas?', 'Seria possível reduzirmos a caução para um mês?'],
        quickReplies: [
          'Gostei muito do apartamento. As despesas estão incluídas, e seria possível reduzirmos a caução para um mês?'
        ],
        modelAnswer: 'O apartamento é excelente. Gostaria apenas de confirmar se o condomínio está incluído e se haveria flexibilidade para fecharmos com um mês de caução.',
        modelEnglish: 'The apartment is excellent. I would just like to confirm whether HOA fees are included and whether there would be flexibility to close with one month\'s deposit.'
      },
      {
        id: 't2',
        partnerLine: 'Posso incluir o condomínio se fecharmos até sexta-feira. Caso precise fazer pequenos reparos, eu mesmo assumo o custo.',
        partnerEnglish: 'I can include the building fees if we close by Friday. Should any minor repairs be needed, I will cover the cost myself.',
        userPrompt: 'Agree to the terms and ask to put the repair clause in writing before signing.',
        hints: ['Combinado! Só peço que incluamos essa cláusula...', 'antes de assinarmos o contrato.'],
        quickReplies: [
          'Perfeito! Só peço que incluamos essa cláusula por escrito antes de assinarmos o contrato.'
        ],
        modelAnswer: 'Fechado, parece-me muito justo. Só peço que conste no contrato a cláusula de manutenção antes de assinarmos na sexta.',
        modelEnglish: 'Deal, that seems very fair to me. I only ask that the maintenance clause appear in the contract before we sign on Friday.'
      }
    ]
  },
  {
    id: 'pt-rp-clinical-c1',
    level: 'C1',
    title: 'Clinical Case Briefing in Portuguese',
    setting: 'Discussing an imaging finding and follow-up plan with a colleague at a hospital in São Paulo.',
    partnerRole: 'Colleague (Dr. Silva)',
    turns: [
      {
        id: 't1',
        partnerLine: 'Doutor, o senhor chegou a revisar a tomografia de tórax do paciente da enfermaria quatro? Havia um nódulo subcentimétrico no lobo superior.',
        partnerEnglish: 'Doctor, did you get a chance to review the chest CT of the patient on ward four? There was a subcentimeter nodule in the upper lobe.',
        userPrompt: 'Confirm you reviewed it, note that it has benign-appearing smooth margins and no acute changes, and recommend a 6-month follow-up scan.',
        hints: ['Revisei sim; o nódulo apresenta margens regulares...', 'Convém recomendarmos controle tomográfico em seis meses.'],
        quickReplies: [
          'Revisei sim. O nódulo tem margens regulares e aspecto estável; convém manter controle tomográfico em seis meses.'
        ],
        modelAnswer: 'Revisei, sim. O nódulo mede cinco milímetros, apresenta margens bem definidas e não houve alterações agudas em relação ao exame prévio; recomendo seguimento tomográfico em seis meses.',
        modelEnglish: 'Yes, I reviewed it. The nodule measures five millimeters, shows well-defined margins, and there were no acute changes compared with the prior exam; I recommend a follow-up CT in six months.'
      },
      {
        id: 't2',
        partnerLine: 'Excelente. Vale mencionar no laudo a correlação com o histórico de tabagismo para orientar o pneumologista?',
        partnerEnglish: 'Excellent. Is it worth mentioning correlation with the smoking history in the report to guide the pulmonologist?',
        userPrompt: 'Agree and say you will add a concise clinical correlation note referencing the Fleischner guidelines.',
        hints: ['Sem dúvida. Vou acrescentar uma observação concisa...', 'seguindo as diretrizes de Fleischner.'],
        quickReplies: [
          'Sem dúvida. Vou acrescentar uma nota de correlação clínica seguindo as diretrizes de Fleischner.'
        ],
        modelAnswer: 'Sem dúvida, é fundamental. Vou incluir a recomendação de seguimento conforme as diretrizes de Fleischner, correlacionando com o perfil de risco do paciente.',
        modelEnglish: 'Undoubtedly, that is essential. I will include the follow-up recommendation per the Fleischner guidelines, correlating with the patient\'s risk profile.'
      }
    ]
  },
  {
    id: 'pt-rp-debate-c2',
    level: 'C2',
    title: 'Lusophone Cultural & Policy Panel',
    setting: 'Participating in a Lisbon-São Paulo roundtable on AI, heritage preservation, and linguistic diversity.',
    partnerRole: 'Moderator',
    turns: [
      {
        id: 't1',
        partnerLine: 'Alguns críticos sustentam que a padronização algorítmica ameaça apagar as nuances regionais da língua portuguesa. Qual é a sua leitura?',
        partnerEnglish: 'Some critics maintain that algorithmic standardization threatens to erase the regional nuances of the Portuguese language. What is your reading?',
        userPrompt: 'Give a balanced C2 response acknowledging the risk while arguing that well-curated Lusophone corpora can actually preserve regional richness.',
        hints: ['Embora o risco de homogeneização seja real...', 'desde que os acervos contemplem a pluralidade da CPLP...'],
        quickReplies: [
          'Embora o risco de homogeneização seja real, modelos treinados com acervos plurais da CPLP podem justamente preservar essas nuances.'
        ],
        modelAnswer: 'Ainda que o risco de homogeneização estilística seja real, não o considero inexorável: caso os acervos digitais incorporem deliberadamente as variedades brasileira, europeia e africanas, a tecnologia poderá atuar como guardiã dessa diversidade.',
        modelEnglish: 'Although the risk of stylistic homogenization is real, I do not consider it inexorable: should digital corpora deliberately incorporate Brazilian, European, and African varieties, technology could act as a guardian of that diversity.'
      },
      {
        id: 't2',
        partnerLine: 'E que papel caberia às universidades e academias nesse esforço coletivo?',
        partnerEnglish: 'And what role would fall to universities and academies in this collective effort?',
        userPrompt: 'Propose open-access linguistic archives and joint editorial standards across Lusophone countries using formal C2 syntax.',
        hints: ['Cumpre às universidades fomentar acervos abertos...', 'bem como estabelecer diretrizes éticas compartilhadas.'],
        quickReplies: [
          'Cumpre às universidades fomentar acervos abertos de fala regional e estabelecer diretrizes éticas compartilhadas entre os países lusófonos.'
        ],
        modelAnswer: 'Cumpre-lhes liderar a criação de corpora abertos de oralidade e literatura regional, outrossim definindo critérios transparentes de curadoria que evitem a hegemonia de um único registro.',
        modelEnglish: 'It falls to them to lead the creation of open corpora of regional speech and literature, furthermore defining transparent curation criteria that avoid the hegemony of a single register.'
      }
    ]
  }
];

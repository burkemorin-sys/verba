import { Lesson } from '../../types';

export const ptCurriculumC1: Lesson[] = [
  {
    id: 'pt-c1-1',
    unit: 'Unit 13 · Advanced Architecture',
    level: 'C1',
    title: 'Compound Subjunctive Tenses',
    subtitle: 'Tenha feito, tivesse feito & tiver feito in nuance',
    durationMin: 8,
    concepts: [
      {
        heading: 'Three Compound Subjunctives',
        body: '1) Pretérito Perfeito Composto do Subjuntivo (tenha + pp): doubt/concession about a completed recent action ("Embora tenha chovido"). 2) Mais-que-perfeito do Subjuntivo (tivesse + pp): counterfactual past ("Se tivesse estudado"). 3) Futuro Composto do Subjuntivo (tiver + pp): action completed before another future action ("Quando você tiver lido").',
        examples: [
          { target: 'Embora tenham investido muito, o retorno levou anos.', english: 'Even though they invested heavily, the return took years.' },
          { target: 'Assim que eu tiver revisado o texto, envio a versão final.', english: 'As soon as I have reviewed the text, I will send the final version.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Duvido que eles já ___ recebido a correspondência.',
        translation: 'I doubt that they have already received the mail.',
        answer: 'tenham',
        hint: 'ter (presente do subjuntivo, eles)',
        explanation: 'Duvido que + completed action → tenham recebido.'
      },
      {
        type: 'choice',
        prompt: 'Complete: "Quando você ___ concluído o exame, pode aguardar na sala."',
        options: ['tenha', 'tiver', 'tivesse', 'teve'],
        correctIndex: 1,
        explanation: 'Quando + future completion requires futuro composto do subjuntivo: tiver concluído.'
      },
      {
        type: 'build',
        english: 'Had we known earlier, we would have acted.',
        tokens: ['Se', 'tivéssemos', 'sabido', 'antes,', 'teríamos', 'agido.'],
        answer: 'Se tivéssemos sabido antes, teríamos agido.',
        explanation: 'Counterfactual past condition.'
      }
    ]
  },
  {
    id: 'pt-c1-2',
    unit: 'Unit 13 · Advanced Architecture',
    level: 'C1',
    title: 'Infinitivo Pessoal vs. Subjuntivo at C1',
    subtitle: 'Choosing concision, emphasis & stylistic elegance',
    durationMin: 8,
    concepts: [
      {
        heading: 'When Personal Infinitive Beats Que + Subjunctive',
        body: 'Compare "É fundamental que nós revisemos os dados" with the crisper "É fundamental revisarmos os dados". After prepositions (ao, sem, apesar de, por), personal infinitive avoids repeating que and tightens academic prose.',
        examples: [
          { target: 'Ao analisarmos o gráfico, percebemos uma tendência clara.', english: 'Upon analyzing the chart, we notice a clear trend.' },
          { target: 'Por não terem comparecido, perderam o prazo.', english: 'Because they did not attend, they missed the deadline.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Por ___ investido em pesquisa, o instituto cresceu.',
        translation: 'For having invested in research, the institute grew.',
        answer: 'terem',
        hint: 'ter (infinitivo pessoal, plural)',
        explanation: 'Por + terem + participle expresses causal background cleanly.'
      },
      {
        type: 'choice',
        prompt: 'Which is the sleekest C1 personal infinitive rewrite of "Antes que eles assinem"?',
        options: ['Antes de eles assinar', 'Antes de assinarem', 'Antes que assinarem', 'Antes assinam'],
        correctIndex: 1,
        explanation: 'Antes de assinarem is compact and unambiguous.'
      },
      {
        type: 'build',
        english: 'Upon our arriving at the auditorium, the lecture began.',
        tokens: ['Ao', 'chegarmos', 'ao', 'auditório,', 'a', 'palestra', 'começou.'],
        answer: 'Ao chegarmos ao auditório, a palestra começou.',
        explanation: 'Ao + infinitivo pessoal = upon [subject]\'s doing.'
      }
    ]
  },
  {
    id: 'pt-c1-3',
    unit: 'Unit 13 · Advanced Architecture',
    level: 'C1',
    title: 'Mesóclise & Formal Written Clitics',
    subtitle: 'Dar-lhe-ei, dir-se-ia & far-se-á in formal prose',
    durationMin: 8,
    concepts: [
      {
        heading: 'How Mesóclise Works',
        body: 'In formal standard Portuguese (legal texts, speeches, classic literature, and European Portuguese), when a future or conditional verb has no proclitic magnet before it, the clitic splits the verb between infinitive stem and ending: dizer + se + ia → dir-se-ia; fazer + se + á → far-se-á; dar + lhe + ei → dar-lhe-ei.',
        examples: [
          { target: 'Dir-se-ia que o tempo parou nesta vila.', english: 'One might say that time stood still in this village.' },
          { target: 'Far-se-á uma auditoria independente em junho.', english: 'An independent audit will be conducted in June.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which form is the standard mesóclise of "realizará + se"?',
        options: ['Realizará-se', 'Realizar-se-á', 'Se realizará', 'Realiza-se-rá'],
        correctIndex: 1,
        explanation: 'Split before the future ending -á: Realizar-se-á.'
      },
      {
        type: 'cloze',
        sentence: '___ a resposta assim que o parecer for publicado.',
        translation: 'I will give you (lhe) the answer as soon as the opinion is published.',
        answer: 'Dar-lhe-ei',
        hint: 'dar + lhe + ei (mesóclise)',
        explanation: 'Dar-lhe-ei is formal mesóclise for "I will give to you/him/her".'
      },
      {
        type: 'build',
        english: 'One would say that the hypothesis is solid.',
        tokens: ['Dir-se-ia', 'que', 'a', 'hipótese', 'é', 'sólida.'],
        answer: 'Dir-se-ia que a hipótese é sólida.',
        explanation: 'Dir-se-ia = one might say.'
      }
    ]
  },
  {
    id: 'pt-c1-4',
    unit: 'Unit 13 · Advanced Architecture',
    level: 'C1',
    title: 'Nominalization & Compact Academic Prose',
    subtitle: 'Turning clauses into dense, clear executive & academic nouns',
    durationMin: 7,
    concepts: [
      {
        heading: 'Suffixes That Pack Meaning',
        body: '-ção (implementação, avaliação), -mento (aprimoramento, monitoramento), -dade (viabilidade, sustentabilidade), -ência (abrangência, pertinência).',
        examples: [
          { target: 'A implementação gradual minimizou os impactos operacionais.', english: 'Gradual implementation minimized operational impacts.' },
          { target: 'Questiona-se a viabilidade financeira da proposta.', english: 'The financial viability of the proposal is being questioned.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'O ___ contínuo do processo garantiu maior qualidade.',
        translation: 'Continuous improvement of the process guaranteed higher quality.',
        answer: 'aprimoramento',
        hint: 'noun from aprimorar',
        explanation: 'Aprimorar → aprimoramento (refinement/improvement).'
      },
      {
        type: 'choice',
        prompt: 'What is the nominalization of "abranger" (to encompass / scope)?',
        options: ['abrangência', 'abrangimento', 'abrangidade', 'abrangição'],
        correctIndex: 0,
        explanation: 'Abrangência = scope / comprehensiveness.'
      },
      {
        type: 'build',
        english: 'The evaluation of the results took two weeks.',
        tokens: ['A', 'avaliação', 'dos', 'resultados', 'levou', 'duas', 'semanas.'],
        answer: 'A avaliação dos resultados levou duas semanas.',
        explanation: 'Compact nominal subject.'
      }
    ]
  },
  {
    id: 'pt-c1-5',
    unit: 'Unit 14 · Professional & Institutional Portuguese',
    level: 'C1',
    title: 'Medical, Clinical & Scientific Portuguese',
    subtitle: 'Precision vocabulary for healthcare, imaging & research',
    durationMin: 7,
    concepts: [
      {
        heading: 'Clinical Communication & Reporting',
        body: 'Laudo (medical/imaging report), exame de imagem (imaging study), tomografia computadorizada, ressonância magnética, quadro clínico, acompanhamento (follow-up), achado incidental, diagnóstico diferencial.',
        examples: [
          { target: 'O laudo não evidenciou alterações agudas no parênquima.', english: 'The report showed no acute changes in the parenchyma.' },
          { target: 'Recomenda-se correlação clínica e controle em seis meses.', english: 'Clinical correlation and follow-up in six months are recommended.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What is a "laudo" in Brazilian medical Portuguese?',
        options: ['A prescription', 'A formal diagnostic report', 'A waiting room', 'A surgical consent'],
        correctIndex: 1,
        explanation: 'Laudo is the formal diagnostic report (e.g., laudo radiológico).'
      },
      {
        type: 'cloze',
        sentence: 'Sugere-se ___ clínico e laboratorial.',
        translation: 'Clinical and laboratory follow-up is suggested.',
        answer: 'acompanhamento',
        hint: 'follow-up',
        explanation: 'Acompanhamento (or seguimento) = medical follow-up.'
      },
      {
        type: 'build',
        english: 'The exam did not show acute changes.',
        tokens: ['O', 'exame', 'não', 'evidenciou', 'alterações', 'agudas.'],
        answer: 'O exame não evidenciou alterações agudas.',
        explanation: 'Evidenciar is standard clinical reporting style.'
      }
    ]
  },
  {
    id: 'pt-c1-6',
    unit: 'Unit 14 · Professional & Institutional Portuguese',
    level: 'C1',
    title: 'Epistemic Modality & Hedging',
    subtitle: 'Há de, deve ter, poderá vir a & measured claims',
    durationMin: 7,
    concepts: [
      {
        heading: 'Calibrating Certainty Like a Native Expert',
        body: 'Strong projection: há de + inf. ("O tempo há de mostrar"). Probable past: deve ter + pp ("Deve ter havido um equívoco"). Cautious future: poderá vir a + inf. ("Poderá vir a impactar").',
        examples: [
          { target: 'Deve ter ocorrido um atraso na alfândega.', english: 'A delay must have occurred at customs.' },
          { target: 'A medida poderá vir a reduzir os custos em dez por cento.', english: 'The measure may eventually reduce costs by ten percent.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Ele ___ ter esquecido o documento no escritório.',
        translation: 'He must have forgotten the document at the office.',
        answer: 'deve',
        hint: 'dever (probability)',
        explanation: 'Deve ter + participle expresses strong past inference.'
      },
      {
        type: 'choice',
        prompt: 'What nuance does "Os fatos hão de esclarecer a questão" carry?',
        options: ['The facts failed to clarify', 'The facts are bound to clarify', 'The facts might never clarify', 'The facts used to clarify'],
        correctIndex: 1,
        explanation: 'Haver de + infinitive conveys confident projection.'
      },
      {
        type: 'build',
        english: 'It is plausible that the trend will continue.',
        tokens: ['É', 'plausível', 'que', 'a', 'tendência', 'continue.'],
        answer: 'É plausível que a tendência continue.',
        explanation: 'Epistemic adjective + subjunctive.'
      }
    ]
  },
  {
    id: 'pt-c1-7',
    unit: 'Unit 14 · Professional & Institutional Portuguese',
    level: 'C1',
    title: 'Literary Narrative Tenses & Simple Pluperfect',
    subtitle: 'Reading Lusophone novels, chronicles & journalism',
    durationMin: 7,
    concepts: [
      {
        heading: 'Recognizing Synthetic Pluperfect (-ra) in Print',
        body: 'Brazilian crônicas and Portuguese novels frequently use fora (had been/gone), fizera (had done), dissera (had said), vira (had seen), and pudera (had been able) for narrative elegance.',
        examples: [
          { target: 'Voltou à praça onde brincara na infância.', english: 'He returned to the square where he had played in childhood.' },
          { target: 'Nunca antes vira o Tejo tão sereno ao amanhecer.', english: 'Never before had she seen the Tagus so serene at dawn.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'In "Ele leu o bilhete que ela deixara sobre a mesa", what tense is "deixara"?',
        options: ['Futuro do presente', 'Pretérito mais-que-perfeito simples', 'Presente do subjuntivo', 'Futuro do pretérito'],
        correctIndex: 1,
        explanation: 'Deixara = tinha deixado (had left).'
      },
      {
        type: 'cloze',
        sentence: 'Recordou as palavras que o avô lhe ___ anos antes.',
        translation: 'He recalled the words his grandfather had told him years earlier.',
        answer: 'dissera',
        hint: 'dizer (mais-que-perfeito simples)',
        explanation: 'Disseram → dissera.'
      },
      {
        type: 'build',
        english: 'She had never seen such a clear sky.',
        tokens: ['Nunca', 'vira', 'um', 'céu', 'tão', 'límpido.'],
        answer: 'Nunca vira um céu tão límpido.',
        explanation: 'Viram → vira (had seen).'
      }
    ]
  },
  {
    id: 'pt-c1-8',
    unit: 'Unit 14 · Professional & Institutional Portuguese',
    level: 'C1',
    title: 'Rhetoric, Irony & Understatement in Media',
    subtitle: 'Reading between the lines in Lusophone editorials',
    durationMin: 7,
    concepts: [
      {
        heading: 'Rhetorical Devices in Portuguese Commentary',
        body: 'Litotes ("não é de estranhar que..."), rhetorical concession ("convenhamos que..."), and ironic distance ("ao que tudo indica", "supostamente", "diga-se de passagem").',
        examples: [
          { target: 'Convenhamos que a reforma chegou com uma década de atraso.', english: 'Let us admit that the reform arrived a decade late.' },
          { target: 'Não é de estranhar que o público tenha reagido com ceticismo.', english: 'It is hardly surprising that the public reacted with skepticism.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '___ de passagem, o orçamento original era bem menor.',
        translation: 'By the way / incidentally, the original budget was much smaller.',
        answer: 'Diga-se',
        hint: '___ de passagem',
        explanation: 'Diga-se de passagem = incidentally / it should be noted in passing.'
      },
      {
        type: 'choice',
        prompt: 'What does "Convenhamos que..." invite the listener to do?',
        options: ['Disagree sharply', 'Agree to an evident point', 'Change the topic', 'Leave the room'],
        correctIndex: 1,
        explanation: 'Convenhamos (1pl subjunctive of convir) = "let\'s admit / let\'s agree".'
      },
      {
        type: 'build',
        english: 'It is hardly surprising that the debate grew heated.',
        tokens: ['Não', 'é', 'de', 'estranhar', 'que', 'o', 'debate', 'tenha', 'esquentado.'],
        answer: 'Não é de estranhar que o debate tenha esquentado.',
        explanation: 'Litotes + compound subjunctive.'
      }
    ]
  },
  {
    id: 'pt-c1-9',
    unit: 'Unit 15 · Regional & Global Lusophony',
    level: 'C1',
    title: 'Colloquial Brazilian Portuguese & Regionalisms',
    subtitle: 'A gente, cadê, tá, né, sotaques & regional color',
    durationMin: 7,
    concepts: [
      {
        heading: 'How Brazilians Actually Speak',
        body: 'A gente (= nós, takes 3sg verb: "A gente vai"), cadê (= onde está), tá (= está), pra (= para), né (= não é?), pô / uai (Minas Gerais) / oxente (Northeast) / tchê / bah (Rio Grande do Sul).',
        examples: [
          { target: 'A gente se encontra lá pelas sete, tá?', english: 'We\'ll meet up around seven, okay?' },
          { target: 'Cadê aquela chave que deixei na mesa?', english: 'Where is that key I left on the table?' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which verb form agrees with "a gente" (= we)?',
        options: ['A gente vamos', 'A gente vai', 'A gente ides', 'A gente vão'],
        correctIndex: 1,
        explanation: 'A gente is grammatically 3rd-person singular: A gente vai.'
      },
      {
        type: 'cloze',
        sentence: '___ os meus óculos? Não acho em lugar nenhum!',
        translation: 'Where are my glasses? I can\'t find them anywhere!',
        answer: 'Cadê',
        hint: 'colloquial BR "where is/are"',
        explanation: 'Cadê (historically "que é de") is universal in Brazilian speech.'
      },
      {
        type: 'build',
        english: 'We are going to travel together in July.',
        tokens: ['A', 'gente', 'vai', 'viajar', 'junto', 'em', 'julho.'],
        answer: 'A gente vai viajar junto em julho.',
        explanation: 'Natural colloquial Brazilian phrasing.'
      }
    ]
  },
  {
    id: 'pt-c1-10',
    unit: 'Unit 15 · Regional & Global Lusophony',
    level: 'C1',
    title: 'Portugal & Lusophone Africa (CPLP)',
    subtitle: 'Lisbon, Porto, Luanda, Maputo & Praia',
    durationMin: 7,
    concepts: [
      {
        heading: 'A Pluricentric World Language',
        body: 'Over 260 million people speak Portuguese across the CPLP (Comunidade dos Países de Língua Portuguesa): Brazil, Portugal, Angola, Mozambique, Cabo Verde, Guiné-Bissau, São Tomé e Príncipe, and Timor-Leste. Know key PT-PT & PALOP expressions like fixe (cool), giro (cute/nice), bazar (head out), machimbombo (bus in Mozambique), candongueiro (minibus in Angola).',
        examples: [
          { target: 'Que ideia tão gira, vamos já combinar!', english: 'What a lovely idea, let\'s arrange it right away!' },
          { target: 'A literatura angolana e moçambicana renovou a língua portuguesa.', english: 'Angolan and Mozambican literature renewed the Portuguese language.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'In Portugal, what does "fixe" mean?',
        options: ['Fixed / broken', 'Cool / great', 'Strict / harsh', 'Costly / pricey'],
        correctIndex: 1,
        explanation: 'Fixe (pronounced "feesh") means cool/awesome in Portugal.'
      },
      {
        type: 'cloze',
        sentence: 'A ___ reúne os países de língua oficial portuguesa.',
        translation: 'The CPLP brings together the Portuguese-speaking countries.',
        answer: 'CPLP',
        hint: '4-letter acronym',
        explanation: 'Comunidade dos Países de Língua Portuguesa.'
      },
      {
        type: 'build',
        english: 'Portuguese is a vibrant pluricentric language.',
        tokens: ['O', 'português', 'é', 'uma', 'língua', 'pluricêntrica', 'vibrante.'],
        answer: 'O português é uma língua pluricêntrica vibrante.',
        explanation: 'Pluricêntrica describes a language with multiple standard centers.'
      }
    ]
  },
  {
    id: 'pt-c1-11',
    unit: 'Unit 15 · Regional & Global Lusophony',
    level: 'C1',
    title: 'Executive & Diplomatic Negotiation',
    subtitle: 'Tactful disagreement, counterproposals & consensus building',
    durationMin: 7,
    concepts: [
      {
        heading: 'High-Tact Lusophone Negotiation Frames',
        body: 'Both Brazilian and Portuguese business cultures prize relational warmth alongside clarity: "Compreendo perfeitamente o seu ponto; contudo...", "Que tal explorarmos uma solução intermediária?", "Ficamos alinhados quanto aos próximos passos?"',
        examples: [
          { target: 'Compreendo a preocupação; ainda assim, sugiro mantermos o cronograma.', english: 'I understand the concern; even so, I suggest we keep the timeline.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Ficamos ___ quanto aos próximos passos do projeto?',
        translation: 'Are we aligned regarding the next steps of the project?',
        answer: 'alinhados',
        hint: 'aligned (masc. pl.)',
        explanation: 'Ficar alinhado = to be aligned / on the same page.'
      },
      {
        type: 'choice',
        prompt: 'Which phrase tactfully introduces a counterproposal?',
        options: ['Você está totalmente errado.', 'Permita-me propor uma alternativa equilibrada.', 'Isso não presta.', 'Esqueça tudo isso.'],
        correctIndex: 1,
        explanation: 'Permita-me propor... is diplomatic and authoritative.'
      },
      {
        type: 'build',
        english: 'We reached a mutually advantageous consensus.',
        tokens: ['Alcançamos', 'um', 'consenso', 'mutuamente', 'vantajoso.'],
        answer: 'Alcançamos um consenso mutuamente vantajoso.',
        explanation: 'Polished executive register.'
      }
    ]
  },
  {
    id: 'pt-c1-12',
    unit: 'Unit 15 · Regional & Global Lusophony',
    level: 'C1',
    title: 'Critical Essays & Cultural Criticism',
    subtitle: 'Analyzing architecture, cinema, music & ideas',
    durationMin: 7,
    concepts: [
      {
        heading: 'Analytical Vocabulary for Arts & Culture',
        body: 'Bossa nova, tropicalismo, fado, modernismo, estética, ruptura, síntese, diálogo intertextual, protagonismo, legado.',
        examples: [
          { target: 'O tropicalismo promoveu uma síntese ousada entre tradição e vanguarda.', english: 'Tropicalismo promoted a bold synthesis between tradition and avant-garde.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'A obra estabelece um ___ fértil entre o erudito e o popular.',
        translation: 'The work establishes a fertile dialogue between the erudite and the popular.',
        answer: 'diálogo',
        hint: 'dialogue',
        explanation: 'Estabelecer um diálogo = to establish a dialogue.'
      },
      {
        type: 'choice',
        prompt: 'What does "vanguarda" denote in cultural criticism?',
        options: ['Outdated tradition', 'A pioneering movement', 'Box-office failure', 'Strict censorship'],
        correctIndex: 1,
        explanation: 'Vanguarda = avant-garde.'
      },
      {
        type: 'build',
        english: 'The film reveals a sharp portrait of urban life.',
        tokens: ['O', 'filme', 'revela', 'um', 'retrato', 'agudo', 'da', 'vida', 'urbana.'],
        answer: 'O filme revela um retrato agudo da vida urbana.',
        explanation: 'Agudo = sharp/incisive in criticism.'
      }
    ]
  }
];

export const ptCurriculumC2: Lesson[] = [
  {
    id: 'pt-c2-1',
    unit: 'Unit 16 · C2 Literary & Stylistic Mastery',
    level: 'C2',
    title: 'Masterpieces of Lusophone Prose',
    subtitle: 'Machado de Assis, Fernando Pessoa, Clarice Lispector & Saramago',
    durationMin: 8,
    concepts: [
      {
        heading: 'Signature Voices of the Portuguese Canon',
        body: 'Machado de Assis pioneered unreliable narration and dry irony; Fernando Pessoa fractured identity into heteronyms; Clarice Lispector turned interior epiphany into luminous syntax; José Saramago wove oral cadence into sweeping punctuation-free periods.',
        examples: [
          { target: 'Na ironia machadiana, o narrador seduz o leitor para depois desmentir suas certezas.', english: 'In Machadian irony, the narrator seduces the reader only to later undercut their certainties.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which Portuguese writer is celebrated for creating literary heteronyms such as Álvaro de Campos and Ricardo Reis?',
        options: ['Eça de Queirós', 'Fernando Pessoa', 'Luís de Camões', 'Mia Couto'],
        correctIndex: 1,
        explanation: 'Fernando Pessoa created distinct literary personas (heterônimos) with their own biographies and styles.'
      },
      {
        type: 'cloze',
        sentence: 'A prosa de Clarice Lispector privilegia a ___ interior.',
        translation: 'Clarice Lispector\'s prose privileges interior epiphany.',
        answer: 'epifania',
        hint: 'epiphany',
        explanation: 'Epifania is a hallmark critical term for Lispector.'
      },
      {
        type: 'build',
        english: 'Irony operates as a structural lens in the novel.',
        tokens: ['A', 'ironia', 'opera', 'como', 'lente', 'estrutural', 'no', 'romance.'],
        answer: 'A ironia opera como lente estrutural no romance.',
        explanation: 'Romance in Portuguese means "novel".'
      }
    ]
  },
  {
    id: 'pt-c2-2',
    unit: 'Unit 16 · C2 Literary & Stylistic Mastery',
    level: 'C2',
    title: 'Erudite Conjunctions & High-Register Connectors',
    subtitle: 'Outrossim, porquanto, malgrado, destarte & conquanto',
    durationMin: 8,
    concepts: [
      {
        heading: 'Decoding & Deploying Erudite Portuguese',
        body: 'Malgrado (= apesar de), conquanto (= embora + subj.), porquanto (= visto que / pois), outrossim (= além disso), destarte / dessarte (= portanto / assim), mister (= necessário: "faz-se mister").',
        examples: [
          { target: 'Malgrado as divergências iniciais, firmou-se o tratado.', english: 'Despite initial divergences, the treaty was signed.' },
          { target: 'Faz-se mister preservar a autonomia das instituições.', english: 'It is necessary to preserve institutional autonomy.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: '___ a escassez de recursos, o acervo foi digitalizado.',
        translation: 'Despite the scarcity of resources, the archive was digitized.',
        answer: 'Malgrado',
        hint: 'erudite "despite"',
        explanation: 'Malgrado = despite / notwithstanding.'
      },
      {
        type: 'choice',
        prompt: 'What does "Faz-se mister" mean?',
        options: ['It is a mystery', 'It is necessary', 'It is forbidden', 'It is optional'],
        correctIndex: 1,
        explanation: 'Mister = necessity; faz-se mister = it is necessary.'
      },
      {
        type: 'build',
        english: 'Furthermore, the report recommends immediate audits.',
        tokens: ['Outrossim,', 'o', 'relatório', 'recomenda', 'auditorias', 'imediatas.'],
        answer: 'Outrossim, o relatório recomenda auditorias imediatas.',
        explanation: 'Outrossim = furthermore.'
      }
    ]
  },
  {
    id: 'pt-c2-3',
    unit: 'Unit 16 · C2 Literary & Stylistic Mastery',
    level: 'C2',
    title: 'Paronyms & Subtle Semantic Distinctions',
    subtitle: 'Ratificar/retificar, eminente/iminente, deferir/diferir',
    durationMin: 8,
    concepts: [
      {
        heading: 'Precision That Separates C1 from C2',
        body: 'Ratificar (confirm) vs. retificar (correct); iminente (imminent) vs. eminente (distinguished); deferir (grant) vs. diferir (differ/postpone); infligir (inflict) vs. infringir (violate); prescrição (statute of limitations / prescription) vs. proscrição (banishment).',
        examples: [
          { target: 'Antes de ratificar o texto, convém retificar os números da tabela.', english: 'Before ratifying the text, we should rectify the figures in the table.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Choose the right verb: "O tribunal decidiu ___ o pedido de urgência." (grant)',
        options: ['diferir', 'deferir', 'deteriorar', 'defraudar'],
        correctIndex: 1,
        explanation: 'Deferir = grant/approve.'
      },
      {
        type: 'cloze',
        sentence: 'A multa foi aplicada a quem ___ o regulamento.',
        translation: 'The fine was applied to whoever violated the regulation.',
        answer: 'infringiu',
        hint: 'infringir (perfeito)',
        explanation: 'Infringir = break/violate a rule.'
      },
      {
        type: 'build',
        english: 'An eminent jurist warned of the imminent risk.',
        tokens: ['Um', 'eminente', 'jurista', 'alertou', 'para', 'o', 'risco', 'iminente.'],
        answer: 'Um eminente jurista alertou para o risco iminente.',
        explanation: 'Clean contrast between eminente and iminente.'
      }
    ]
  },
  {
    id: 'pt-c2-4',
    unit: 'Unit 16 · C2 Literary & Stylistic Mastery',
    level: 'C2',
    title: 'Syntactic Inversion, Ellipsis & Periodic Sentences',
    subtitle: 'Controlling cadence, focal stress & prose architecture',
    durationMin: 7,
    concepts: [
      {
        heading: 'Information Structure in High Portuguese',
        body: 'Fronting adverbials or predicates shifts focus dramatically ("Raras vezes se viu tal unanimidade"; "À margem do rio erguia-se o casarão"). Ellipsis avoids mechanical repetition ("Uns buscavam glória; outros, silêncio").',
        examples: [
          { target: 'Raras vezes se presenciou tamanha coesão entre os delegados.', english: 'Rarely has such cohesion been witnessed among the delegates.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Uns preferiam a concisão; outros, ___ detalhada.',
        translation: 'Some preferred concision; others, detailed exposition.',
        answer: 'exposição',
        hint: 'exposition',
        explanation: 'The comma after outros marks zeugma/ellipsis of "preferiam".'
      },
      {
        type: 'choice',
        prompt: 'Why is the comma used in "Uns estudam música; outros, arquitetura"?',
        options: ['It is a typo', 'It marks ellipsis of the verb estudam', 'It separates a vocative', 'It introduces a quote'],
        correctIndex: 1,
        explanation: 'Portuguese marks verbal ellipsis with a comma.'
      },
      {
        type: 'build',
        english: 'Rarely was such unanimity observed.',
        tokens: ['Raras', 'vezes', 'se', 'observou', 'tal', 'unanimidade.'],
        answer: 'Raras vezes se observou tal unanimidade.',
        explanation: 'Fronted adverbial triggers próclise and inversion.'
      }
    ]
  },
  {
    id: 'pt-c2-5',
    unit: 'Unit 17 · Pragmatics & Domain Mastery',
    level: 'C2',
    title: 'Pragmatics of Politeness, Indirectness & Face-Saving',
    subtitle: 'Reading soft refusals & warmth in Brazil vs. directness in Portugal',
    durationMin: 7,
    concepts: [
      {
        heading: 'Intercultural Pragmatics Across the Atlantic',
        body: 'In Brazil, "Vamos combinar!" or "Qualquer coisa eu te aviso" can be a warm social closer rather than a firm appointment, and refusals are cushioned ("Poxa, adoraria, mas..."). In Portugal, feedback tends to be more direct and concise—not rude, simply transparent.',
        examples: [
          { target: 'Adoraria participar, mas infelizmente já assumi outro compromisso.', english: 'I would love to attend, but unfortunately I already made another commitment.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'In Brazilian social pragmatics, what does a casual "A gente vai se falando!" usually signal?',
        options: ['A strict meeting at 5 p.m.', 'A warm, open-ended farewell', 'An angry dismissal', 'A legal contract'],
        correctIndex: 1,
        explanation: 'It is a classic warm Brazilian farewell.'
      },
      {
        type: 'cloze',
        sentence: 'Não me leve a ___, mas prefiro ser franco.',
        translation: 'Don\'t take it the wrong way, but I prefer to be frank.',
        answer: 'mal',
        hint: 'levar a ___',
        explanation: 'Levar a mal = take offense / take it badly.'
      },
      {
        type: 'build',
        english: 'With all due respect, I disagree with that premise.',
        tokens: ['Com', 'o', 'devido', 'respeito,', 'discordo', 'dessa', 'premissa.'],
        answer: 'Com o devido respeito, discordo dessa premissa.',
        explanation: 'Diplomatic yet firm C2 disagreement.'
      }
    ]
  },
  {
    id: 'pt-c2-6',
    unit: 'Unit 17 · Pragmatics & Domain Mastery',
    level: 'C2',
    title: 'Proverbs, Wordplay & Cultural Allusions',
    subtitle: 'Decoding wisdom, humor & historical references',
    durationMin: 7,
    concepts: [
      {
        heading: 'Timeless Lusophone Proverbs',
        body: 'Água mole em pedra dura tanto bate até que fura (persistence wins); Quem não tem cão caça com gato (improvise with what you have); Devagar se vai ao longe (slow and steady); De grão em grão a galinha enche o papo (small steps add up).',
        examples: [
          { target: 'Como diz o ditado, devagar se vai ao longe.', english: 'As the saying goes, slow and steady wins the race.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'What does "Água mole em pedra dura tanto bate até que fura" celebrate?',
        options: ['Choosing speed over patient care', 'Steady persistence overcoming obstacles', 'Avoiding hard work whenever possible', 'Predicting the weather from the clouds'],
        correctIndex: 1,
        explanation: 'Literally: soft water on hard stone strikes so often that it pierces through.'
      },
      {
        type: 'cloze',
        sentence: 'De grão em grão a galinha enche o ___.',
        translation: 'Grain by grain the hen fills her crop.',
        answer: 'papo',
        hint: 'crop / belly',
        explanation: 'A beloved proverb about daily consistency.'
      },
      {
        type: 'build',
        english: 'Slow and steady goes far.',
        tokens: ['Devagar', 'se', 'vai', 'ao', 'longe.'],
        answer: 'Devagar se vai ao longe.',
        explanation: 'Classic Lusophone proverb.'
      }
    ]
  },
  {
    id: 'pt-c2-7',
    unit: 'Unit 17 · Pragmatics & Domain Mastery',
    level: 'C2',
    title: 'Legal, Constitutional & Regulatory Portuguese',
    subtitle: 'Artigos, incisos, parágrafos, jurisprudência & contratos',
    durationMin: 8,
    concepts: [
      {
        heading: 'Structure of Lusophone Legal Texts',
        body: 'Laws divide into Artigos (Art.), Parágrafos (§), Incisos (Roman numerals), and Alíneas (a, b, c). Key terms: ressalvado o disposto em (except as provided in), sem prejuízo de (without prejudice to), transitado em julgado (final and unappealable).',
        examples: [
          { target: 'Aplica-se a regra geral, ressalvado o disposto no parágrafo único.', english: 'The general rule applies, except as provided in the sole paragraph.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Aplica-se a multa, sem ___ das sanções civis.',
        translation: 'The fine applies, without prejudice to civil sanctions.',
        answer: 'prejuízo',
        hint: 'sem ___ de',
        explanation: 'Sem prejuízo de = without prejudice to.'
      },
      {
        type: 'choice',
        prompt: 'What does "sentença transitada em julgado" mean?',
        options: ['A pending appeal', 'A final, unappealable judgment', 'A dismissed witness', 'A draft bill'],
        correctIndex: 1,
        explanation: 'Trânsito em julgado means no further ordinary appeals remain.'
      },
      {
        type: 'build',
        english: 'The contract enters into force on the date of signing.',
        tokens: ['O', 'contrato', 'entra', 'em', 'vigor', 'na', 'data', 'da', 'assinatura.'],
        answer: 'O contrato entra em vigor na data da assinatura.',
        explanation: 'Entrar em vigor = to enter into force.'
      }
    ]
  },
  {
    id: 'pt-c2-8',
    unit: 'Unit 17 · Pragmatics & Domain Mastery',
    level: 'C2',
    title: 'Scientific, Clinical & Policy Writing at C2',
    subtitle: 'Abstracts, peer review & evidence synthesis',
    durationMin: 7,
    concepts: [
      {
        heading: 'Academic Precision in Portuguese',
        body: 'Corroborar (corroborate), refutar (refute), amostra representativa, viés de seleção (selection bias), intervalo de confiança, relevância estatística, delineamento metodológico.',
        examples: [
          { target: 'Os achados corroboram a hipótese inicial, embora o tamanho da amostra limite generalizações.', english: 'The findings corroborate the initial hypothesis, though sample size limits generalizations.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'O estudo controlou possíveis fatores de confusão e ___ de seleção.',
        translation: 'The study controlled for possible confounders and selection bias.',
        answer: 'viés',
        hint: 'bias',
        explanation: 'Viés = bias (plural: vieses).'
      },
      {
        type: 'choice',
        prompt: 'What is "delineamento metodológico"?',
        options: ['Methodological design', 'Budget overrun', 'Editorial layout', 'Literature quote'],
        correctIndex: 0,
        explanation: 'Delineamento = study/research design.'
      },
      {
        type: 'build',
        english: 'The data corroborate the central hypothesis.',
        tokens: ['Os', 'dados', 'corroboram', 'a', 'hipótese', 'central.'],
        answer: 'Os dados corroboram a hipótese central.',
        explanation: 'Corroborar takes a direct object.'
      }
    ]
  },
  {
    id: 'pt-c2-9',
    unit: 'Unit 18 · Full C2 Synthesis',
    level: 'C2',
    title: 'Register Shifting & Simultaneous Paraphrasing',
    subtitle: 'Moving fluidly from street café to parliamentary floor',
    durationMin: 7,
    concepts: [
      {
        heading: 'Same Idea, Three Registers',
        body: 'Colloquial: "A gente não conseguiu fechar o negócio porque faltou grana." Standard: "Não conseguimos concluir o acordo por falta de recursos." High C2: "Malogrou-se a celebração do ajuste em razão da insuficiência orçamentária."',
        examples: [
          { target: 'Dominar o português em nível C2 significa escolher o registro exato para cada interlocutor.', english: 'Mastering Portuguese at C2 means choosing the exact register for each interlocutor.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which is the formal C2 equivalent of "faltou dinheiro para terminar"?',
        options: ['Não sobrou trocado algum no caixa', 'Houve insuficiência orçamentária para a conclusão', 'A grana secou antes do final', 'Ficou caro demais para continuar'],
        correctIndex: 1,
        explanation: 'Insuficiência orçamentária para a conclusão is crisp institutional register.'
      },
      {
        type: 'cloze',
        sentence: 'A escolha do ___ adequado demonstra domínio pragmático.',
        translation: 'Choosing the appropriate register demonstrates pragmatic mastery.',
        answer: 'registro',
        hint: 'register (BR: registro / PT: registo)',
        explanation: 'Registro/registo = stylistic register.'
      },
      {
        type: 'build',
        english: 'Clarity matters more than empty ornament.',
        tokens: ['A', 'clareza', 'importa', 'mais', 'do', 'que', 'o', 'ornamento', 'vazio.'],
        answer: 'A clareza importa mais do que o ornamento vazio.',
        explanation: 'True C2 mastery pairs precision with lucidity.'
      }
    ]
  },
  {
    id: 'pt-c2-10',
    unit: 'Unit 18 · Full C2 Synthesis',
    level: 'C2',
    title: 'Dialectal Fluency Across the CPLP',
    subtitle: 'Comprehending rapid speech from Recife to Lisbon to Maputo',
    durationMin: 7,
    concepts: [
      {
        heading: 'Phonological & Lexical Agility',
        body: 'Recognize vowel reduction in European Portuguese ("excelente" → "sh-lênt"), palatalized s in Rio/Lisbon, retroflex r in interior São Paulo/Minas, and rhythmic openness in Northeastern Brazil and Angola.',
        examples: [
          { target: 'A riqueza fonética da lusofonia amplia o ouvido para qualquer sotaque.', english: 'The phonetic richness of Lusophony trains the ear for any accent.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which phonetic trait is shared by both Carioca (Rio) and European Portuguese?',
        options: ['Rolling every final r', 'Pronouncing syllable-final s like "sh"', 'Dropping all nasal vowels', 'Never using contractions'],
        correctIndex: 1,
        explanation: 'Both Rio de Janeiro and Portugal palatalize syllable-final s into a "sh" sound.'
      },
      {
        type: 'cloze',
        sentence: 'O Acordo ___ unificou grande parte da grafia na CPLP.',
        translation: 'The Orthographic Agreement unified most spelling across the CPLP.',
        answer: 'Ortográfico',
        hint: 'Orthographic',
        explanation: 'Acordo Ortográfico da Língua Portuguesa.'
      },
      {
        type: 'build',
        english: 'Every accent enriches our shared language.',
        tokens: ['Cada', 'sotaque', 'enriquece', 'a', 'nossa', 'língua', 'comum.'],
        answer: 'Cada sotaque enriquece a nossa língua comum.',
        explanation: 'Sotaque = accent.'
      }
    ]
  },
  {
    id: 'pt-c2-11',
    unit: 'Unit 18 · Full C2 Synthesis',
    level: 'C2',
    title: 'Critical Discourse Analysis & Media Framing',
    subtitle: 'Spotting presuppositions, nominalized agency & spin',
    durationMin: 7,
    concepts: [
      {
        heading: 'Deconstructing Headlines & Op-Eds',
        body: 'Compare active agency ("A empresa elevou tarifas") with agentless nominalization ("Houve reajuste tarifário"). Notice hedging verbs (alegar, sustentar, admitir, rebater) that signal journalistic stance.',
        examples: [
          { target: 'O verbo escolhido na manchete já orienta a leitura do fato.', english: 'The verb chosen in the headline already steers how the fact is read.' }
        ]
      }
    ],
    exercises: [
      {
        type: 'choice',
        prompt: 'Which reporting verb signals greater journalistic skepticism?',
        options: ['comprovou', 'alegou', 'demonstrou', 'confirmou'],
        correctIndex: 1,
        explanation: 'Alegar ("to allege/claim") distances the journalist from the claim.'
      },
      {
        type: 'cloze',
        sentence: 'A análise crítica examina os ___ implícitos no discurso.',
        translation: 'Critical analysis examines the presuppositions implicit in discourse.',
        answer: 'pressupostos',
        hint: 'presuppositions / assumptions',
        explanation: 'Pressuposto = underlying assumption/presupposition.'
      },
      {
        type: 'build',
        english: 'Headlines frame facts before the first paragraph.',
        tokens: ['As', 'manchetes', 'enquadram', 'os', 'fatos', 'antes', 'do', 'primeiro', 'parágrafo.'],
        answer: 'As manchetes enquadram os fatos antes do primeiro parágrafo.',
        explanation: 'Enquadrar = to frame.'
      }
    ]
  },
  {
    id: 'pt-c2-12',
    unit: 'Unit 18 · Full C2 Synthesis',
    level: 'C2',
    title: 'Capstone: Publishing, Presenting & Thriving in Portuguese',
    subtitle: 'Synthesizing A1 → C2 into a lifetime of Lusophone fluency',
    durationMin: 8,
    concepts: [
      {
        heading: 'From Learner to Autonomous Lusophone Speaker',
        body: 'At C2 you move seamlessly across contractions, subjunctives, personal infinitives, crase, regional varieties, and high prose—delivering talks, writing reports, reading literature, and forging friendships across Brazil, Portugal, and the entire Lusophone world.',
        examples: [
          { target: 'Parabéns: você percorreu toda a jornada do A1 ao C2 em língua portuguesa!', english: 'Congratulations: you have completed the entire journey from A1 to C2 in Portuguese!' }
        ]
      }
    ],
    exercises: [
      {
        type: 'cloze',
        sentence: 'Quem domina a língua em nível C2 comunica-se com precisão, naturalidade e ___.',
        translation: 'Whoever masters the language at C2 communicates with precision, naturalness, and nuance.',
        answer: 'nuance',
        hint: 'nuance',
        explanation: 'Nuance (or sutileza) is the hallmark of C2 expression.'
      },
      {
        type: 'choice',
        prompt: 'Which combination represents two signature grammatical features unique to Portuguese among major Romance languages?',
        options: ['Articles and plurals', 'Active Future Subjunctive and Personal Infinitive', 'Present tense and adjectives', 'Only regular verbs'],
        correctIndex: 1,
        explanation: 'Futuro do subjuntivo and infinitivo pessoal are Portuguese\'s two most distinctive grammatical superpowers.'
      },
      {
        type: 'build',
        english: 'Now the entire Lusophone world is open to you.',
        tokens: ['Agora', 'todo', 'o', 'mundo', 'lusófono', 'está', 'aberto', 'para', 'você.'],
        answer: 'Agora todo o mundo lusófono está aberto para você.',
        explanation: 'Parabéns pela conquista!'
      }
    ]
  }
];

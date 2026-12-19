import { DeckCard } from '../../types';
import { mapPtDeck, PtDeckTuple } from './deck';

const ROWS: PtDeckTuple[] = [
  [
    "pt-b1-1",
    "Ultimamente tenho estudado português por trinta minutos toda manhã.",
    "tenho estudado",
    "Lately I have been studying Portuguese for thirty minutes every morning.",
    "Ter + particípio = ongoing/repeated recent action.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-2",
    "Ela tem trabalhado num laboratório de genética em Campinas.",
    "tem trabalhado",
    "She has been working at a genetics lab in Campinas.",
    "Ongoing recent activity.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-3",
    "Nós temos cozinhado mais em casa desde janeiro.",
    "temos cozinhado",
    "We have been cooking more at home since January.",
    "Ter (nós) + particípio.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-4",
    "Os pesquisadores têm publicado artigos sobre energia solar.",
    "têm publicado",
    "The researchers have been publishing papers on solar energy.",
    "Ter (3pl) = têm (with circumflex).",
    "Perfeito Composto"
  ],
  [
    "pt-b1-5",
    "Você tem dormido melhor depois de reduzir o café à noite?",
    "tem dormido",
    "Have you been sleeping better after cutting back on evening coffee?",
    "Repeated recent pattern.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-6",
    "Tenho lido crônicas antigas para enriquecer meu estilo.",
    "Tenho lido",
    "I have been reading old chronicles to enrich my style.",
    "Ler → lido.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-7",
    "Eles têm viajado com frequência entre São Paulo e Lisboa.",
    "têm viajado",
    "They have been traveling frequently between São Paulo and Lisbon.",
    "Ongoing repeated travel.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-8",
    "A chuva tem atrasado as obras da nova linha de metrô.",
    "tem atrasado",
    "The rain has been delaying construction on the new subway line.",
    "Atrasar = delay.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-9",
    "Temos recebido mensagens muito gentis dos leitores.",
    "Temos recebido",
    "We have been receiving very kind messages from readers.",
    "Receber → recebido.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-10",
    "Tenho sentido menos cansaço desde que comecei a nadar.",
    "Tenho sentido",
    "I have been feeling less fatigue since I started swimming.",
    "Sentir → sentido.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-11",
    "Meu irmão tem praticado violão todos os fins de semana.",
    "tem praticado",
    "My brother has been practicing guitar every weekend.",
    "Praticar → praticado.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-12",
    "O museu tem atraído visitantes de dezenas de países.",
    "tem atraído",
    "The museum has been attracting visitors from dozens of countries.",
    "Atrair → atraído.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-13",
    "Tenho evitado açúcar refinado nas últimas semanas.",
    "Tenho evitado",
    "I have been avoiding refined sugar over the past weeks.",
    "Evitar → evitado.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-14",
    "Eles têm discutido novas formas de reciclagem no condomínio.",
    "têm discutido",
    "They have been discussing new recycling methods in the building.",
    "Discutir → discutido.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-15",
    "A equipe tem superado todas as metas previstas para o trimestre.",
    "tem superado",
    "The team has been surpassing all targets set for the quarter.",
    "Trimestre = quarter.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-16",
    "Tenho assistido a filmes brasileiros sem legendas em inglês.",
    "Tenho assistido",
    "I have been watching Brazilian films without English subtitles.",
    "Legendas = subtitles.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-17",
    "Nós temos economizado para fazer uma viagem aos Açores.",
    "temos economizado",
    "We have been saving up to take a trip to the Azores.",
    "Economizar = save money.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-18",
    "Você tem acompanhado as notícias sobre o festival literário?",
    "tem acompanhado",
    "Have you been following the news about the literary festival?",
    "Acompanhar = follow/keep up with.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-19",
    "O clima tem mudado bastante nos últimos dez anos.",
    "tem mudado",
    "The climate has been changing quite a bit over the last ten years.",
    "Mudar → mudado.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-20",
    "Tenho feito caminhadas longas ao entardecer para relaxar.",
    "Tenho feito",
    "I have been taking long walks at dusk to unwind.",
    "Irregular participle of fazer: feito.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-21",
    "Ela tem escrito um diário de viagem muito detalhado.",
    "tem escrito",
    "She has been writing a very detailed travel journal.",
    "Irregular participle of escrever: escrito.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-22",
    "Eles têm aberto novas filiais no interior do estado.",
    "têm aberto",
    "They have been opening new branches in the state interior.",
    "Irregular participle of abrir: aberto.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-23",
    "Tenho posto meus planos em prática passo a passo.",
    "Tenho posto",
    "I have been putting my plans into practice step by step.",
    "Irregular participle of pôr: posto.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-24",
    "Nós temos visto uma melhora notável na pronúncia.",
    "temos visto",
    "We have been seeing a remarkable improvement in pronunciation.",
    "Irregular participle of ver: visto.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-25",
    "O projeto tem ganhado apoio de universidades parceiras.",
    "tem ganhado",
    "The project has been gaining support from partner universities.",
    "Regular participle with ter: ganhado.",
    "Perfeito Composto"
  ],
  [
    "pt-b1-26",
    "Amanhã entregaremos o relatório completo à diretoria.",
    "entregaremos",
    "Tomorrow we will deliver the full report to the board.",
    "Futuro do presente (nós): -emos.",
    "Future"
  ],
  [
    "pt-b1-27",
    "Em breve inaugurarão a nova ponte sobre o rio.",
    "inaugurarão",
    "Soon they will inaugurate the new bridge over the river.",
    "3pl future ends in -ão.",
    "Future"
  ],
  [
    "pt-b1-28",
    "Eu farei todo o esforço necessário para cumprir o prazo.",
    "farei",
    "I will make every necessary effort to meet the deadline.",
    "Irregular future stem: fazer → far-.",
    "Future"
  ],
  [
    "pt-b1-29",
    "O que você dirá quando lhe perguntarem sobre o plano?",
    "dirá",
    "What will you say when they ask you about the plan?",
    "Irregular future stem: dizer → dir-.",
    "Future"
  ],
  [
    "pt-b1-30",
    "Eles trarão os equipamentos de som na quinta-feira.",
    "trarão",
    "They will bring the sound equipment on Thursday.",
    "Irregular future stem: trazer → trar-.",
    "Future"
  ],
  [
    "pt-b1-31",
    "Haverá uma cerimônia de abertura no teatro municipal.",
    "Haverá",
    "There will be an opening ceremony at the municipal theater.",
    "Impersonal haver in future: haverá.",
    "Future"
  ],
  [
    "pt-b1-32",
    "Saberemos o resultado do concurso na semana que vem.",
    "Saberemos",
    "We will know the exam result next week.",
    "Saber is regular in future!",
    "Future"
  ],
  [
    "pt-b1-33",
    "Poderemos visitar o palácio se chegarmos antes das quatro.",
    "Poderemos",
    "We will be able to visit the palace if we arrive before four.",
    "Poder is regular in future!",
    "Future"
  ],
  [
    "pt-b1-34",
    "A conferência reunirá especialistas de quatro continentes.",
    "reunirá",
    "The conference will bring together specialists from four continents.",
    "3sg future ends in -á.",
    "Future"
  ],
  [
    "pt-b1-35",
    "Jamais esquecerei a generosidade daquela família baiana.",
    "esquecerei",
    "I will never forget the generosity of that Bahian family.",
    "1sg future ends in -ei.",
    "Future"
  ],
  [
    "pt-b1-36",
    "Eu gostaria de reservar uma mesa perto da janela.",
    "gostaria",
    "I would like to reserve a table near the window.",
    "Polite conditional: gostaria de.",
    "Conditional"
  ],
  [
    "pt-b1-37",
    "Você poderia revisar este parágrafo antes do envio?",
    "poderia",
    "Could you review this paragraph before sending?",
    "Polite conditional: poderia.",
    "Conditional"
  ],
  [
    "pt-b1-38",
    "O que você faria com um ano sabático em Portugal?",
    "faria",
    "What would you do with a sabbatical year in Portugal?",
    "Fazer conditional stem: faria.",
    "Conditional"
  ],
  [
    "pt-b1-39",
    "Eu diria que essa é a alternativa mais sensata.",
    "diria",
    "I would say that this is the most sensible alternative.",
    "Dizer conditional: diria.",
    "Conditional"
  ],
  [
    "pt-b1-40",
    "Nós traríamos mais cadeiras se soubéssemos da lotação.",
    "traríamos",
    "We would bring more chairs if we knew about the turnout.",
    "Trazer conditional: traríamos.",
    "Conditional"
  ],
  [
    "pt-b1-41",
    "Seria ótimo se todos pudessem participar do debate.",
    "Seria",
    "It would be great if everyone could join the debate.",
    "Ser conditional: seria.",
    "Conditional"
  ],
  [
    "pt-b1-42",
    "Eles prefeririam morar numa cidade menor e mais calma.",
    "prefeririam",
    "They would prefer living in a smaller, calmer city.",
    "3pl conditional: -iam.",
    "Conditional"
  ],
  [
    "pt-b1-43",
    "Deveríamos verificar a previsão do tempo antes da trilha.",
    "Deveríamos",
    "We should check the weather forecast before the hike.",
    "Dever in conditional = should.",
    "Conditional"
  ],
  [
    "pt-b1-44",
    "Qual livro você recomendaria a um amigo estrangeiro?",
    "recomendaria",
    "Which book would you recommend to a foreign friend?",
    "Recomendar conditional.",
    "Conditional"
  ],
  [
    "pt-b1-45",
    "Eu adoraria conhecer os lençóis maranhenses no inverno.",
    "adoraria",
    "I would love to visit Lençóis Maranhenses in winter.",
    "Adorar conditional.",
    "Conditional"
  ],
  [
    "pt-b1-46",
    "Não valeria a pena arriscar sem um plano reserva.",
    "valeria",
    "It would not be worth risking without a backup plan.",
    "Valer conditional.",
    "Conditional"
  ],
  [
    "pt-b1-47",
    "Ele prometeu que ligaria assim que desembarcasse.",
    "ligaria",
    "He promised he would call as soon as he landed.",
    "Future-in-the-past uses conditional.",
    "Conditional"
  ],
  [
    "pt-b1-48",
    "Disseram que o conserto ficaria pronto até sexta.",
    "ficaria",
    "They said the repair would be ready by Friday.",
    "Reported future becomes conditional.",
    "Conditional"
  ],
  [
    "pt-b1-49",
    "A viagem de barco duraria apenas quarenta minutos.",
    "duraria",
    "The boat ride would last only forty minutes.",
    "Durar conditional.",
    "Conditional"
  ],
  [
    "pt-b1-50",
    "Sem o seu apoio, jamais alcançaríamos esse resultado.",
    "alcançaríamos",
    "Without your support, we would never reach this result.",
    "1pl conditional: -íamos.",
    "Conditional"
  ],
  [
    "pt-b1-51",
    "Quem diria que nos reencontraríamos em Curitiba!",
    "reencontraríamos",
    "Who would have thought we would run into each other in Curitiba!",
    "Quem diria = who would have thought!",
    "Conditional"
  ],
  [
    "pt-b1-52",
    "A exposição abrirá ao público no primeiro sábado do mês.",
    "abrirá",
    "The exhibition will open to the public on the first Saturday of the month.",
    "Abrir future.",
    "Future"
  ],
  [
    "pt-b1-53",
    "O novo trem de alta velocidade encurtará o trajeto.",
    "encurtará",
    "The new high-speed train will shorten the journey.",
    "Encurtar = to shorten.",
    "Future"
  ],
  [
    "pt-b1-54",
    "Terei grande satisfação em recebê-lo na nossa clínica.",
    "Terei",
    "I will have great pleasure in welcoming you to our clinic.",
    "Ter future: terei.",
    "Future"
  ],
  [
    "pt-b1-55",
    "Em dezembro celebraremos dez anos de amizade.",
    "celebraremos",
    "In December we will celebrate ten years of friendship.",
    "Celebrar future.",
    "Future"
  ],
  [
    "pt-b1-56",
    "Espero que você aproveite cada minuto da viagem.",
    "aproveite",
    "I hope you enjoy every minute of the trip.",
    "Espero que + presente do subjuntivo.",
    "Subjunctive"
  ],
  [
    "pt-b1-57",
    "Quero que vocês conheçam a culinária do Pará.",
    "conheçam",
    "I want you all to get to know the cuisine of Pará.",
    "Conhecer → conheço → conheçam.",
    "Subjunctive"
  ],
  [
    "pt-b1-58",
    "Duvido que ele termine toda a leitura hoje à noite.",
    "termine",
    "I doubt he will finish all the reading tonight.",
    "Duvido que triggers subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-59",
    "É essencial que nós pratiquemos a escuta diariamente.",
    "pratiquemos",
    "It is essential that we practice listening daily.",
    "Praticar → pratique → pratiquemos (c→qu).",
    "Subjunctive"
  ],
  [
    "pt-b1-60",
    "Fico muito feliz que sua família venha nos visitar.",
    "venha",
    "I am very glad that your family is coming to visit us.",
    "Emotion + que + subjunctive (vir → venha).",
    "Subjunctive"
  ],
  [
    "pt-b1-61",
    "Sinto muito que você não possa comparecer ao jantar.",
    "possa",
    "I am very sorry that you cannot attend dinner.",
    "Poder → possa.",
    "Subjunctive"
  ],
  [
    "pt-b1-62",
    "É possível que chova no fim da tarde em São Paulo.",
    "chova",
    "It is possible that it will rain in the late afternoon in São Paulo.",
    "Possibility + que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-63",
    "Recomendo que você experimente o açaí fresco em Belém.",
    "experimente",
    "I recommend that you try fresh açaí in Belém.",
    "Recommendation + que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-64",
    "Peço que mantenham os celulares no modo silencioso.",
    "mantenham",
    "I ask that you keep cell phones on silent mode.",
    "Manter → mantenho → mantenham.",
    "Subjunctive"
  ],
  [
    "pt-b1-65",
    "Talvez nós passemos o feriado na casa de campo.",
    "passemos",
    "Perhaps we will spend the holiday at the country house.",
    "Talvez before verb triggers subjunctive!",
    "Subjunctive"
  ],
  [
    "pt-b1-66",
    "Tomara que o tempo abra antes do passeio de barco!",
    "abra",
    "Hopefully the weather clears up before the boat ride!",
    "Tomara que (\"hopefully\") + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-67",
    "Não acredito que haja vagas livres naquele voo.",
    "haja",
    "I do not believe there are free seats on that flight.",
    "Haver subjunctive: haja.",
    "Subjunctive"
  ],
  [
    "pt-b1-68",
    "É importante que todos saibam seus direitos básicos.",
    "saibam",
    "It is important that everyone knows their basic rights.",
    "Saber irregular subjunctive: saiba.",
    "Subjunctive"
  ],
  [
    "pt-b1-69",
    "Prefiro que a reunião seja na quarta-feira de manhã.",
    "seja",
    "I prefer that the meeting be on Wednesday morning.",
    "Ser irregular subjunctive: seja.",
    "Subjunctive"
  ],
  [
    "pt-b1-70",
    "Espero que eles estejam confortáveis no quarto novo.",
    "estejam",
    "I hope they are comfortable in the new room.",
    "Estar irregular subjunctive: esteja.",
    "Subjunctive"
  ],
  [
    "pt-b1-71",
    "Quero que você vá ao médico se a dor continuar.",
    "vá",
    "I want you to go to the doctor if the pain continues.",
    "Ir irregular subjunctive: vá.",
    "Subjunctive"
  ],
  [
    "pt-b1-72",
    "Duvido que ela dê uma resposta definitiva ainda hoje.",
    "dê",
    "I doubt she will give a final answer today.",
    "Dar irregular subjunctive: dê.",
    "Subjunctive"
  ],
  [
    "pt-b1-73",
    "Não acho que valha a pena comprar sem pesquisar.",
    "valha",
    "I don't think it's worth buying without researching.",
    "Valer → valho → valha.",
    "Subjunctive"
  ],
  [
    "pt-b1-74",
    "É preciso que façamos uma revisão cuidadosa dos dados.",
    "façamos",
    "It is necessary that we do a careful review of the data.",
    "Fazer → faço → façamos.",
    "Subjunctive"
  ],
  [
    "pt-b1-75",
    "Sugiro que vocês tragam roupas leves para o verão.",
    "tragam",
    "I suggest you all bring light clothes for summer.",
    "Trazer → trago → tragam.",
    "Subjunctive"
  ],
  [
    "pt-b1-76",
    "Receio que o trânsito nos atrase um pouco hoje.",
    "atrase",
    "I fear that traffic may delay us a bit today.",
    "Recear que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-77",
    "Lamento que a loja já tenha fechado tão cedo.",
    "tenha",
    "I regret that the store already closed so early.",
    "Lamentar que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-78",
    "Embora o livro seja longo, lê-se com grande fluidez.",
    "seja",
    "Although the book is long, it reads with great fluidity.",
    "Embora always takes subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-79",
    "Embora eles morem longe, mantemos contato semanal.",
    "morem",
    "Although they live far away, we keep weekly contact.",
    "Embora + presente do subjuntivo.",
    "Subjunctive"
  ],
  [
    "pt-b1-80",
    "Fale mais devagar para que os visitantes compreendam.",
    "compreendam",
    "Speak more slowly so that the visitors understand.",
    "Para que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-81",
    "Vou guardar os recibos a fim de que possamos conferir.",
    "possamos",
    "I will keep the receipts so that we can verify.",
    "A fim de que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-82",
    "Saia antes que comece a tempestade de verão.",
    "comece",
    "Leave before the summer storm starts.",
    "Antes que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-83",
    "Leve um mapa impresso caso o sinal de internet caia.",
    "caia",
    "Take a printed map in case the internet signal drops.",
    "Caso + presente do subjuntivo (cair → caia).",
    "Subjunctive"
  ],
  [
    "pt-b1-84",
    "Não faremos o passeio a menos que o vento diminua.",
    "diminua",
    "We won't take the tour unless the wind dies down.",
    "A menos que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-85",
    "Ele saiu sem que ninguém percebesse sua ausência.",
    "percebesse",
    "He left without anyone noticing his absence.",
    "Sem que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-86",
    "Ficarei aqui até que você consiga resolver o problema.",
    "consiga",
    "I will stay here until you manage to solve the problem.",
    "Até que (future) + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-87",
    "Procuro um apartamento que tenha boa iluminação natural.",
    "tenha",
    "I am looking for an apartment that has good natural light.",
    "Indefinite/sought antecedent takes subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-88",
    "Precisamos de um guia que fale português e inglês.",
    "fale",
    "We need a guide who speaks Portuguese and English.",
    "Unspecified person → subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-89",
    "Não conheço ninguém que cozinhe melhor do que minha avó.",
    "cozinhe",
    "I don't know anyone who cooks better than my grandmother.",
    "Negated antecedent → subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-90",
    "Onde quer que você vá, levará essas boas memórias.",
    "vá",
    "Wherever you go, you will carry these good memories.",
    "Onde quer que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-91",
    "Por mais difícil que pareça, continue praticando.",
    "pareça",
    "However difficult it may seem, keep practicing.",
    "Por mais + adj + que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-92",
    "Qualquer dúvida que surja, me envie uma mensagem.",
    "surja",
    "Any question that arises, send me a message.",
    "Surgir → surjo → surja.",
    "Subjunctive"
  ],
  [
    "pt-b1-93",
    "É natural que sintamos nervosismo antes de uma palestra.",
    "sintamos",
    "It is natural that we feel nervous before a talk.",
    "Sentir → sinto → sintamos.",
    "Subjunctive"
  ],
  [
    "pt-b1-94",
    "Exijo que o contrato esclareça todas as taxas.",
    "esclareça",
    "I demand that the contract clarify all fees.",
    "Esclarecer → esclareço → esclareça.",
    "Subjunctive"
  ],
  [
    "pt-b1-95",
    "Deus queira que o voo saia sem nenhum atraso.",
    "saia",
    "Let's hope the flight departs without any delay.",
    "Sair → saio → saia.",
    "Subjunctive"
  ],
  [
    "pt-b1-96",
    "Não convém que deixemos tudo para a última hora.",
    "deixemos",
    "It is not advisable that we leave everything for the last minute.",
    "Não convém que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-97",
    "Basta que você assine o formulário na linha inferior.",
    "assine",
    "It is enough that you sign the form on the bottom line.",
    "Basta que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-98",
    "Importa que ouçamos todos os lados antes de decidir.",
    "ouçamos",
    "It matters that we hear all sides before deciding.",
    "Ouvir → ouço → ouçamos.",
    "Subjunctive"
  ],
  [
    "pt-b1-99",
    "Oxalá essa iniciativa inspire outras cidades brasileiras.",
    "inspire",
    "May this initiative inspire other Brazilian cities.",
    "Oxalá (\"hopefully/may\") + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-100",
    "Não me surpreende que o concerto esteja esgotado.",
    "esteja",
    "It does not surprise me that the concert is sold out.",
    "Reaction + que + subjunctive.",
    "Subjunctive"
  ],
  [
    "pt-b1-101",
    "É provável que o preço das passagens suba em julho.",
    "suba",
    "It is likely that ticket prices will rise in July.",
    "Subir → subo → suba.",
    "Subjunctive"
  ],
  [
    "pt-b1-102",
    "Peça para que ele ponha a mesa antes das oito.",
    "ponha",
    "Ask him to set the table before eight.",
    "Pôr → ponho → ponha.",
    "Subjunctive"
  ],
  [
    "pt-b1-103",
    "Duvido que eles queiram trocar de hotel agora.",
    "queiram",
    "I doubt they want to switch hotels now.",
    "Querer irregular subjunctive: queira.",
    "Subjunctive"
  ],
  [
    "pt-b1-104",
    "Espero que você durma profundamente depois da viagem.",
    "durma",
    "I hope you sleep deeply after the trip.",
    "Dormir → durmo → durma.",
    "Subjunctive"
  ],
  [
    "pt-b1-105",
    "É bom que nós vejamos o problema sob outro ângulo.",
    "vejamos",
    "It is good that we see the problem from another angle.",
    "Ver → vejo → vejamos.",
    "Subjunctive"
  ],
  [
    "pt-b1-106",
    "Quando você chegar ao aeroporto, me mande uma mensagem.",
    "chegar",
    "When you arrive at the airport, send me a message.",
    "Regular futuro do subjuntivo matches infinitive for eu/você.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-107",
    "Quando nós chegarmos ao Porto, vamos almoçar na Ribeira.",
    "chegarmos",
    "When we arrive in Porto, let's have lunch in Ribeira.",
    "Futuro do subjuntivo (nós): -mos.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-108",
    "Quando eles terminarem o curso, celebrarão juntos.",
    "terminarem",
    "When they finish the course, they will celebrate together.",
    "Futuro do subjuntivo (eles): -em.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-109",
    "Se você tiver tempo amanhã, podemos tomar um cafezinho.",
    "tiver",
    "If you have time tomorrow, we can grab a quick coffee.",
    "Ter → tiveram → tiver.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-110",
    "Se nós tivermos sorte, veremos o pôr do sol sem nuvens.",
    "tivermos",
    "If we are lucky, we will see the sunset without clouds.",
    "Ter (nós, fut. subj.): tivermos.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-111",
    "Quando você for a Salvador, visite o Museu de Arte Moderna.",
    "for",
    "When you go to Salvador, visit the Museum of Modern Art.",
    "Ir/ser → foram → for.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-112",
    "Se nós formos cedo, conseguiremos ótimos lugares.",
    "formos",
    "If we go early, we will get great seats.",
    "Ir (nós, fut. subj.): formos.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-113",
    "Assim que eles forem promovidos, mudarão de filial.",
    "forem",
    "As soon as they are promoted, they will change branches.",
    "Ser (eles, fut. subj.): forem.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-114",
    "Se você fizer a reserva hoje, o preço fica mais baixo.",
    "fizer",
    "If you make the reservation today, the price is lower.",
    "Fazer → fizeram → fizer.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-115",
    "Quando nós fizermos o bolo, chamaremos os vizinhos.",
    "fizermos",
    "When we bake the cake, we will call the neighbors.",
    "Fazer (nós, fut. subj.): fizermos.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-116",
    "Se você puder ajudar na mudança, ficarei muito grato.",
    "puder",
    "If you can help with the move, I will be very grateful.",
    "Poder → puderam → puder.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-117",
    "Quando eles puderem viajar, escolherão a Costa Vicentina.",
    "puderem",
    "When they can travel, they will choose the Vicentine Coast.",
    "Poder (eles, fut. subj.): puderem.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-118",
    "Se você quiser provar algo típico, peça bobó de camarão.",
    "quiser",
    "If you want to try something typical, order shrimp bobó.",
    "Querer → quiseram → quiser.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-119",
    "Faça como você quiser, eu apoio totalmente sua decisão.",
    "quiser",
    "Do as you wish, I fully support your decision.",
    "Como + fut. subj. = however you want.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-120",
    "Quando você vier ao Brasil, precisa conhecer Minas Gerais.",
    "vier",
    "When you come to Brazil, you must visit Minas Gerais.",
    "Vir → vieram → vier.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-121",
    "Se eles vierem de carro, podem estacionar na garagem.",
    "vierem",
    "If they come by car, they can park in the garage.",
    "Vir (eles, fut. subj.): vierem.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-122",
    "Assim que eu souber a data exata, aviso toda a turma.",
    "souber",
    "As soon as I find out the exact date, I will let the whole group know.",
    "Saber → souberam → souber.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-123",
    "Se você vir a Ana na faculdade, dê um abraço nela.",
    "vir",
    "If you see Ana at college, give her a hug.",
    "Ver → viram → vir (don't confuse with vier from vir!).",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-124",
    "Quando nós virmos o relatório final, tomaremos a decisão.",
    "virmos",
    "When we see the final report, we will make the decision.",
    "Ver (nós, fut. subj.): virmos.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-125",
    "Se você disser a verdade desde o início, tudo se resolve.",
    "disser",
    "If you tell the truth from the start, everything gets sorted out.",
    "Dizer → disseram → disser.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-126",
    "Se ele trouxer o violão, faremos uma roda de música.",
    "trouxer",
    "If he brings the guitar, we'll have a music circle.",
    "Trazer → trouxeram → trouxer.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-127",
    "Quando você puser os óculos, lerá a placa com nitidez.",
    "puser",
    "When you put on your glasses, you'll read the sign clearly.",
    "Pôr → puseram → puser.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-128",
    "Se houver qualquer imprevisto, entre em contato comigo.",
    "houver",
    "If there is any unforeseen issue, get in touch with me.",
    "Haver → houveram → houver.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-129",
    "Quando eu estiver de férias, vou desligar o celular.",
    "estiver",
    "When I am on vacation, I am going to turn off my phone.",
    "Estar → estiveram → estiver.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-130",
    "Se nós estivermos prontos antes, pegaremos o trem das oito.",
    "estivermos",
    "If we are ready earlier, we will catch the eight o'clock train.",
    "Estar (nós, fut. subj.): estivermos.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-131",
    "Se der tempo, passaremos na livraria antes do jantar.",
    "der",
    "If there is time, we will stop by the bookstore before dinner.",
    "Dar → deram → der (dar tempo = have time).",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-132",
    "Logo que o sol sair, vamos estender as roupas no quintal.",
    "sair",
    "As soon as the sun comes out, we'll hang clothes in the yard.",
    "Logo que + future → fut. subj.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-133",
    "Enquanto você estudar com constância, verá resultados.",
    "estudar",
    "As long as you study consistently, you will see results.",
    "Enquanto (future) + fut. subj.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-134",
    "Quem chegar primeiro garante os melhores assentos.",
    "chegar",
    "Whoever arrives first secures the best seats.",
    "Quem + future → fut. subj.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-135",
    "Comprarei o modelo que couber no meu orçamento.",
    "couber",
    "I will buy the model that fits in my budget.",
    "Caber → couberam → couber.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-136",
    "Se você mantiver a calma, responderá muito melhor.",
    "mantiver",
    "If you keep calm, you will answer much better.",
    "Manter → mantiveram → mantiver.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-137",
    "Quando eles propuserem a nova pauta, analisaremos juntos.",
    "propuserem",
    "When they propose the new agenda, we will analyze it together.",
    "Propor follows pôr: propuserem.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-138",
    "Se você obtiver a bolsa, poderá estudar em Coimbra.",
    "obtiver",
    "If you obtain the scholarship, you will be able to study in Coimbra.",
    "Obter follows ter: obtiver.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-139",
    "Assim que o arquivo carregar, clique em confirmar.",
    "carregar",
    "As soon as the file loads, click confirm.",
    "Assim que + fut. subj.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-140",
    "Se precisarem de tradução, podem contar comigo.",
    "precisarem",
    "If you all need translation, you can count on me.",
    "Precisar (vocês, fut. subj.): precisarem.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-141",
    "Quando a encomenda chegar, o porteiro nos avisará.",
    "chegar",
    "When the parcel arrives, the doorman will notify us.",
    "Quando + fut. subj.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-142",
    "Se você reler o capítulo, notará detalhes que escaparam.",
    "reler",
    "If you reread the chapter, you'll notice details you missed.",
    "Reler (fut. subj.): reler.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-143",
    "Sempre que puder, pratique conversação com nativos.",
    "puder",
    "Whenever you can, practice conversation with native speakers.",
    "Sempre que (future/general) + fut. subj.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-144",
    "Assim que o médico liberar o paciente, iremos buscá-lo.",
    "liberar",
    "As soon as the doctor discharges the patient, we will go pick him up.",
    "Liberar = discharge/release.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-145",
    "Se nós combinarmos tudo hoje, amanhã será tranquilo.",
    "combinarmos",
    "If we arrange everything today, tomorrow will be smooth.",
    "Combinar (nós, fut. subj.): combinarmos.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-146",
    "Quando você provar o pastel de Belém morno, vai amar.",
    "provar",
    "When you taste warm pastel de Belém, you will love it.",
    "Provar = taste/try.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-147",
    "Se a fila estiver muito longa, voltamos depois do almoço.",
    "estiver",
    "If the line is too long, we'll come back after lunch.",
    "Estar fut. subj.: estiver.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-148",
    "Logo que eles assinarem o contrato, entregamos as chaves.",
    "assinarem",
    "As soon as they sign the contract, we hand over the keys.",
    "Assinar (eles, fut. subj.): assinarem.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-149",
    "Se não chover no domingo, faremos um piquenique no parque.",
    "chover",
    "If it doesn't rain on Sunday, we'll have a picnic in the park.",
    "Chover fut. subj.: chover.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-150",
    "Quando o projeto crescer, contrataremos mais designers.",
    "crescer",
    "When the project grows, we will hire more designers.",
    "Crescer fut. subj.: crescer.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-151",
    "Se você decidir mudar de área, pesquise bem o mercado.",
    "decidir",
    "If you decide to switch fields, research the market well.",
    "Decidir fut. subj.: decidir.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-152",
    "Assim que eu receber o comprovante, encaminho por e-mail.",
    "receber",
    "As soon as I receive the receipt, I'll forward it by email.",
    "Encaminhar = forward.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-153",
    "Se eles escolherem o caminho da serra, levará mais tempo.",
    "escolherem",
    "If they choose the mountain route, it will take longer.",
    "Escolher (eles, fut. subj.): escolherem.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-154",
    "Quando nós voltarmos do passeio, jantaremos no terraço.",
    "voltarmos",
    "When we return from the outing, we'll have dinner on the terrace.",
    "Voltar (nós, fut. subj.): voltarmos.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-155",
    "Se você mantiver esse ritmo, chegará ao C2 com segurança.",
    "mantiver",
    "If you keep up this pace, you will reach C2 with confidence.",
    "Manter fut. subj.: mantiver.",
    "Futuro Subjuntivo"
  ],
  [
    "pt-b1-156",
    "É fundamental nós respeitarmos o ritmo de cada aluno.",
    "respeitarmos",
    "It is fundamental that we respect each student's pace.",
    "Infinitivo pessoal (nós): -mos.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-157",
    "Antes de eles partirem, tiramos uma foto na estação.",
    "partirem",
    "Before they departed, we took a photo at the station.",
    "Antes de + explicit subject → infinitivo pessoal.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-158",
    "Trouxe frutas frescas para vocês comerem na viagem.",
    "comerem",
    "I brought fresh fruit for you all to eat on the trip.",
    "Para + vocês → comerem.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-159",
    "Apesar de estarmos cansados, adoramos o concerto inteiro.",
    "estarmos",
    "Despite being tired, we loved the entire concert.",
    "Apesar de + nós → estarmos.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-160",
    "Eles saíram da sala sem avisarem ninguém.",
    "avisarem",
    "They left the room without notifying anyone.",
    "Sem + plural subject → avisarem.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-161",
    "Ao chegarmos ao topo, vimos o mar dos dois lados.",
    "chegarmos",
    "Upon arriving at the summit, we saw the sea on both sides.",
    "Ao + infinitivo pessoal = upon arriving.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-162",
    "Foi uma surpresa os convidados chegarem tão cedo.",
    "chegarem",
    "It was a surprise for the guests to arrive so early.",
    "Explicit subject os convidados → chegarem.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-163",
    "Reservei duas horas para revisarmos o texto com calma.",
    "revisarmos",
    "I set aside two hours for us to review the text calmly.",
    "Para + nós → revisarmos.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-164",
    "Depois de jantarmos, caminhamos pela praça iluminada.",
    "jantarmos",
    "After having dinner, we walked around the lit-up square.",
    "Depois de + nós → jantarmos.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-165",
    "Por morarem perto da praia, eles nadam quase todo dia.",
    "morarem",
    "Because they live near the beach, they swim almost every day.",
    "Por + infinitivo pessoal expresses cause.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-166",
    "Não há motivo para vocês ficarem preocupados.",
    "ficarem",
    "There is no reason for you all to be worried.",
    "Para + vocês → ficarem.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-167",
    "É melhor sairmos agora para não perder o último trem.",
    "sairmos",
    "It is better for us to leave now so as not to miss the last train.",
    "É melhor + infinitivo pessoal.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-168",
    "Sem vocês participarem, o debate fica incompleto.",
    "participarem",
    "Without you all participating, the debate is incomplete.",
    "Sem + vocês → participarem.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-169",
    "O professor pediu para lermos o capítulo até sexta.",
    "lermos",
    "The teacher asked us to read the chapter by Friday.",
    "Ler → lermos.",
    "Infinitivo Pessoal"
  ],
  [
    "pt-b1-170",
    "A cidade onde passei minha infância mudou bastante.",
    "onde",
    "The city where I spent my childhood changed quite a bit.",
    "Onde is for physical places.",
    "Relatives"
  ],
  [
    "pt-b1-171",
    "A colega com quem divido o projeto é muito organizada.",
    "com quem",
    "The colleague with whom I share the project is very organized.",
    "Preposition + quem for people.",
    "Relatives"
  ],
  [
    "pt-b1-172",
    "O livro de que você falou já está esgotado na loja.",
    "de que",
    "The book of which you spoke is already sold out at the store.",
    "Falar de → o livro de que.",
    "Relatives"
  ],
  [
    "pt-b1-173",
    "Conheci um artesão cuja oficina fica no centro de Olinda.",
    "cuja",
    "I met an artisan whose workshop is in downtown Olinda.",
    "Cujo/cuja agrees with oficina (fem.), no article!",
    "Relatives"
  ],
  [
    "pt-b1-174",
    "Este é o restaurante sobre o qual li ótimas resenhas.",
    "sobre o qual",
    "This is the restaurant about which I read great reviews.",
    "Multi-syllable prep sobre + o qual.",
    "Relatives"
  ],
  [
    "pt-b1-175",
    "Os amigos a quem enviei o convite já confirmaram.",
    "a quem",
    "The friends to whom I sent the invitation already confirmed.",
    "Enviar a + quem.",
    "Relatives"
  ],
  [
    "pt-b1-176",
    "A casa cujas janelas dão para o lago foi restaurada.",
    "cujas",
    "The house whose windows face the lake was restored.",
    "Cujas agrees with janelas (fem. pl.).",
    "Relatives"
  ],
  [
    "pt-b1-177",
    "Tudo o que aprendemos na viagem ficou na memória.",
    "o que",
    "Everything that we learned on the trip stayed in memory.",
    "Tudo o que = everything that.",
    "Relatives"
  ],
  [
    "pt-b1-178",
    "Ele não me avisou que o horário tinha mudado.",
    "me",
    "He didn't notify me that the schedule had changed.",
    "Negation não attracts clitic (próclise).",
    "Clitics"
  ],
  [
    "pt-b1-179",
    "Sempre nos encontramos naquela padaria aos sábados.",
    "nos",
    "We always meet at that bakery on Saturdays.",
    "Adverb sempre attracts clitic.",
    "Clitics"
  ],
  [
    "pt-b1-180",
    "Ninguém se lembrou de trazer o guarda-chuva hoje.",
    "se",
    "No one remembered to bring the umbrella today.",
    "Indefinite ninguém triggers próclise.",
    "Clitics"
  ],
  [
    "pt-b1-181",
    "Este é o artigo que te recomendei na semana passada.",
    "te",
    "This is the article that I recommended to you last week.",
    "Relative que triggers próclise.",
    "Clitics"
  ],
  [
    "pt-b1-182",
    "Já lhe entreguei todos os comprovantes assinados.",
    "lhe",
    "I already handed him/her/you all the signed receipts.",
    "Adverb já triggers próclise.",
    "Clitics"
  ],
  [
    "pt-b1-183",
    "Entregou-me o envelope fechado logo pela manhã.",
    "Entregou-me",
    "He handed me the sealed envelope first thing in the morning.",
    "Clause-initial formal ênclise.",
    "Clitics"
  ],
  [
    "pt-b1-184",
    "Sentei-me perto da janela para ver a paisagem passar.",
    "Sentei-me",
    "I sat down near the window to watch the scenery pass.",
    "Formal clause-initial ênclise.",
    "Clitics"
  ],
  [
    "pt-b1-185",
    "Quando me ligaram, eu ainda estava no aeroporto.",
    "me",
    "When they called me, I was still at the airport.",
    "Subordinating quando attracts clitic.",
    "Clitics"
  ],
  [
    "pt-b1-186",
    "A ponte histórica foi inaugurada no século XIX.",
    "foi inaugurada",
    "The historic bridge was inaugurated in the 19th century.",
    "Analytic passive: ser + agreeing participle.",
    "Passive"
  ],
  [
    "pt-b1-187",
    "Os ingressos foram vendidos em menos de duas horas.",
    "foram vendidos",
    "The tickets were sold in less than two hours.",
    "Plural masculine agreement: vendidos.",
    "Passive"
  ],
  [
    "pt-b1-188",
    "As cartas antigas foram descobertas num baú de madeira.",
    "foram descobertas",
    "The old letters were discovered in a wooden chest.",
    "Irregular participle descoberto → descobertas.",
    "Passive"
  ],
  [
    "pt-b1-189",
    "O relatório será revisado pela equipe jurídica amanhã.",
    "pela",
    "The report will be reviewed by the legal team tomorrow.",
    "Passive agent uses por (+ a = pela).",
    "Passive"
  ],
  [
    "pt-b1-190",
    "Vendem-se casas antigas restauradas no centro histórico.",
    "Vendem-se",
    "Restored old houses are sold in the historic center.",
    "Synthetic se-passive agrees with plural casas.",
    "Passive"
  ],
  [
    "pt-b1-191",
    "Fala-se português em vários continentes do planeta.",
    "Fala-se",
    "Portuguese is spoken on several continents of the planet.",
    "Singular synthetic passive.",
    "Passive"
  ],
  [
    "pt-b1-192",
    "Alugam-se apartamentos mobiliados perto da universidade.",
    "Alugam-se",
    "Furnished apartments are rented near the university.",
    "Plural verb agrees with apartamentos.",
    "Passive"
  ],
  [
    "pt-b1-193",
    "Precisa-se de voluntários para a feira de livros.",
    "Precisa-se",
    "Volunteers are needed for the book fair.",
    "Intransitive/prepositional verb stays singular with se!",
    "Passive"
  ],
  [
    "pt-b1-194",
    "Ela disse que morava perto do Parque Ibirapuera.",
    "morava",
    "She said that she lived near Ibirapuera Park.",
    "Reported present backshifts to imperfeito.",
    "Reported Speech"
  ],
  [
    "pt-b1-195",
    "Ele contou que tinha perdido o último ônibus da noite.",
    "tinha perdido",
    "He told us he had missed the last bus of the night.",
    "Reported perfeito backshifts to pluperfect.",
    "Reported Speech"
  ],
  [
    "pt-b1-196",
    "O guia prometeu que nos mostraria um mirante secreto.",
    "mostraria",
    "The guide promised he would show us a secret overlook.",
    "Reported future backshifts to conditional.",
    "Reported Speech"
  ],
  [
    "pt-b1-197",
    "Eles perguntaram se nós já conhecíamos a cidade.",
    "se",
    "They asked whether we already knew the city.",
    "Yes/no reported question uses se.",
    "Reported Speech"
  ],
  [
    "pt-b1-198",
    "A diretora pediu que enviássemos a proposta até sexta.",
    "enviássemos",
    "The director asked that we send the proposal by Friday.",
    "Reported command uses imperfeito do subjuntivo.",
    "Reported Speech"
  ],
  [
    "pt-b1-199",
    "Aceita um cafezinho coado na hora com bolo de milho?",
    "cafezinho",
    "Would you like a freshly brewed little coffee with corn cake?",
    "Warm Brazilian diminutive.",
    "Diminutives"
  ],
  [
    "pt-b1-200",
    "Espere só um minutinho enquanto imprimo o recibo.",
    "minutinho",
    "Wait just one quick minute while I print the receipt.",
    "Softening diminutive.",
    "Diminutives"
  ],
  [
    "pt-b1-201",
    "A praia fica pertinho da pousada, dá para ir a pé.",
    "pertinho",
    "The beach is right near the guesthouse, you can walk.",
    "Pertinho = super close.",
    "Diminutives"
  ],
  [
    "pt-b1-202",
    "Acordamos cedinho para ver os pescadores chegarem.",
    "cedinho",
    "We woke up nice and early to watch the fishermen arrive.",
    "Cedinho = nice and early.",
    "Diminutives"
  ],
  [
    "pt-b1-203",
    "Fale devagarinho para que eu consiga anotar tudo.",
    "devagarinho",
    "Speak nice and slowly so I can write everything down.",
    "Devagarinho = gently/slowly.",
    "Diminutives"
  ],
  [
    "pt-b1-204",
    "A criança tomou um copinho de suco de laranja.",
    "copinho",
    "The child drank a little cup of orange juice.",
    "Copo → copinho.",
    "Diminutives"
  ],
  [
    "pt-b1-205",
    "Precisamos resolver essa pendência antes do fim do mês.",
    "pendência",
    "We need to resolve this pending matter before month's end.",
    "Pendência = pending issue.",
    "Work"
  ],
  [
    "pt-b1-206",
    "Gostaria de agendar uma videochamada para alinharmos os detalhes.",
    "alinharmos",
    "I would like to schedule a video call so we can align on the details.",
    "Alinhar = align/sync.",
    "Work"
  ],
  [
    "pt-b1-207",
    "O contrato de aluguel prevê reajuste anual pelo índice oficial.",
    "reajuste",
    "The lease agreement provides for an annual adjustment by the official index.",
    "Reajuste = adjustment.",
    "Work"
  ],
  [
    "pt-b1-208",
    "Tivemos um imprevisto técnico; por isso, adiamos a entrega.",
    "adiamos",
    "We had a technical hiccup; therefore, we postponed delivery.",
    "Adiar = postpone.",
    "Work"
  ],
  [
    "pt-b1-209",
    "A equipe entregou o protótipo dentro do orçamento previsto.",
    "previsto",
    "The team delivered the prototype within the projected budget.",
    "Previsto = projected/foreseen.",
    "Work"
  ],
  [
    "pt-b1-210",
    "Agradeço desde já a sua disponibilidade e atenção.",
    "desde já",
    "I thank you in advance for your availability and attention.",
    "Polite email formula.",
    "Work"
  ],
  [
    "pt-b1-211",
    "Anexei os comprovantes solicitados no final desta mensagem.",
    "Anexei",
    "I attached the requested receipts at the end of this message.",
    "Anexar = to attach (email).",
    "Work"
  ],
  [
    "pt-b1-212",
    "Fico no aguardo do seu retorno para confirmarmos a data.",
    "retorno",
    "I await your reply so we can confirm the date.",
    "Retorno = reply/feedback.",
    "Work"
  ],
  [
    "pt-b1-213",
    "A garantia cobre defeitos de fabricação por doze meses.",
    "garantia",
    "The warranty covers manufacturing defects for twelve months.",
    "Garantia = warranty.",
    "Everyday"
  ],
  [
    "pt-b1-214",
    "Precisei trocar a fechadura da porta depois de perder a chave.",
    "fechadura",
    "I had to change the door lock after losing the key.",
    "Fechadura = lock.",
    "Everyday"
  ],
  [
    "pt-b1-215",
    "O encanador consertou o vazamento em menos de uma hora.",
    "vazamento",
    "The plumber fixed the leak in less than an hour.",
    "Vazamento = leak.",
    "Everyday"
  ],
  [
    "pt-b1-216",
    "A conta conjunta facilita dividir as despesas da casa.",
    "despesas",
    "The joint account makes it easier to split household expenses.",
    "Despesas = expenses.",
    "Everyday"
  ],
  [
    "pt-b1-217",
    "Sempre comparo os preços antes de assinar qualquer serviço.",
    "assinar",
    "I always compare prices before subscribing to any service.",
    "Assinar = sign / subscribe.",
    "Everyday"
  ],
  [
    "pt-b1-218",
    "O bairro oferece boa infraestrutura de escolas e ciclovias.",
    "infraestrutura",
    "The neighborhood offers good infrastructure of schools and bike lanes.",
    "Infraestrutura = infrastructure.",
    "Everyday"
  ],
  [
    "pt-b1-219",
    "A vizinhança organizou um mutirão para limpar a praça.",
    "mutirão",
    "The neighborhood organized a community work effort to clean the square.",
    "Mutirão = collective community effort (BR).",
    "Culture"
  ],
  [
    "pt-b1-220",
    "O artesanato nordestino valoriza cores vivas e barro moldado.",
    "barro",
    "Northeastern handicrafts prize vivid colors and shaped clay.",
    "Barro = clay/mud.",
    "Culture"
  ],
  [
    "pt-b1-221",
    "No inverno gaúcho é comum tomar chimarrão em roda.",
    "chimarrão",
    "In southern Brazil's winter it is common to drink mate in a circle.",
    "Chimarrão = hot yerba mate (Rio Grande do Sul).",
    "Culture"
  ],
  [
    "pt-b1-222",
    "A gastronomia mineira combina fogão a lenha e acolhimento.",
    "acolhimento",
    "Minas Gerais cuisine combines wood-fired stoves and warm hospitality.",
    "Acolhimento = warm welcome.",
    "Culture"
  ],
  [
    "pt-b1-223",
    "O fado expressa memória, destino e emoção com guitarra portuguesa.",
    "guitarra",
    "Fado expresses memory, destiny, and emotion with Portuguese guitar.",
    "Guitarra portuguesa = 12-string fado instrument.",
    "Culture"
  ],
  [
    "pt-b1-224",
    "Os azulejos narram episódios históricos inteiros nas estações de trem.",
    "narram",
    "The glazed tiles narrate entire historical episodes in train stations.",
    "Narrar = narrate.",
    "Culture"
  ],
  [
    "pt-b1-225",
    "O carnaval de rua em Olinda mistura frevo e bonecos gigantes.",
    "bonecos",
    "Street Carnival in Olinda mixes frevo and giant puppets.",
    "Boneco gigante = giant parade puppet.",
    "Culture"
  ],
  [
    "pt-b1-226",
    "A leitura diária desenvolve intuição natural para o ritmo da língua.",
    "intuição",
    "Daily reading develops natural intuition for the rhythm of the language.",
    "Intuição = intuition.",
    "Learning"
  ],
  [
    "pt-b1-227",
    "Errar faz parte do processo de quem ousa falar outro idioma.",
    "ousa",
    "Making mistakes is part of the process for anyone who dares speak another language.",
    "Ousar = to dare.",
    "Learning"
  ],
  [
    "pt-b1-228",
    "Ouvir sotaques diferentes amplia muito a compreensão auditiva.",
    "compreensão",
    "Listening to different accents greatly expands listening comprehension.",
    "Sotaque = accent.",
    "Learning"
  ],
  [
    "pt-b1-229",
    "Anotar frases inteiras funciona melhor do que palavras isoladas.",
    "isoladas",
    "Writing down full sentences works better than isolated words.",
    "Isolado/a = isolated.",
    "Learning"
  ],
  [
    "pt-b1-230",
    "O silêncio da biblioteca ajuda a manter o foco prolongado.",
    "foco",
    "The silence of the library helps maintain sustained focus.",
    "Foco = focus.",
    "Learning"
  ],
  [
    "pt-b1-231",
    "A prática espaçada fixa o vocabulário na memória de longo prazo.",
    "longo prazo",
    "Spaced practice locks vocabulary into long-term memory.",
    "Longo prazo = long term.",
    "Learning"
  ],
  [
    "pt-b1-232",
    "O parque nacional protege espécies ameaçadas de extinção.",
    "ameaçadas",
    "The national park protects endangered species.",
    "Ameaçado de extinção = endangered.",
    "Nature"
  ],
  [
    "pt-b1-233",
    "A trilha costeira oferece mirantes deslumbrantes sobre as falésias.",
    "falésias",
    "The coastal trail offers breathtaking overlooks over the sea cliffs.",
    "Falésia = coastal cliff.",
    "Nature"
  ],
  [
    "pt-b1-234",
    "Os recifes naturais formam piscinas mornas na maré baixa.",
    "maré baixa",
    "Natural reefs form warm tide pools at low tide.",
    "Maré baixa = low tide.",
    "Nature"
  ],
  [
    "pt-b1-235",
    "A mata ciliar evita a erosão nas margens dos rios.",
    "erosão",
    "Riparian forest prevents erosion along riverbanks.",
    "Margem = riverbank/edge.",
    "Nature"
  ],
  [
    "pt-b1-236",
    "O vento constante no Ceará favorece a prática do kitesurf.",
    "favorece",
    "Steady wind in Ceará favors kitesurfing.",
    "Favorecer = favor.",
    "Nature"
  ],
  [
    "pt-b1-237",
    "A reciclagem correta começa pela separação do lixo orgânico.",
    "lixo",
    "Proper recycling starts with separating organic waste.",
    "Lixo = trash/waste.",
    "Environment"
  ],
  [
    "pt-b1-238",
    "O uso de garrafas reutilizáveis reduz drasticamente o plástico.",
    "reutilizáveis",
    "Using reusable bottles drastically reduces plastic.",
    "Reutilizável → reutilizáveis.",
    "Environment"
  ],
  [
    "pt-b1-239",
    "A energia eólica já responde por grande parte da matriz elétrica.",
    "matriz",
    "Wind power already accounts for a large share of the electrical grid mix.",
    "Matriz energética = energy mix.",
    "Environment"
  ],
  [
    "pt-b1-240",
    "A agricultura familiar abastece boa parte das feiras urbanas.",
    "abastece",
    "Family farming supplies a large share of urban markets.",
    "Abastecer = supply/fuel.",
    "Society"
  ],
  [
    "pt-b1-241",
    "O voluntariado fortalece os laços entre moradores do mesmo bairro.",
    "laços",
    "Volunteering strengthens bonds among residents of the same neighborhood.",
    "Laço = bond/tie.",
    "Society"
  ],
  [
    "pt-b1-242",
    "A mobilidade urbana melhora quando há integração entre metrô e ônibus.",
    "integração",
    "Urban mobility improves when subway and bus are integrated.",
    "Integração = integration.",
    "Society"
  ],
  [
    "pt-b1-243",
    "O acesso à cultura transforma a vida de jovens em qualquer cidade.",
    "transforma",
    "Access to culture transforms the lives of young people in any city.",
    "Acesso à cultura (crase!).",
    "Society"
  ],
  [
    "pt-b1-244",
    "A tecnologia aproxima quem mora em fusos horários distantes.",
    "fusos horários",
    "Technology brings together people living in distant time zones.",
    "Fuso horário = time zone.",
    "Technology"
  ],
  [
    "pt-b1-245",
    "É prudente fazer cópias de segurança dos arquivos importantes.",
    "cópias de segurança",
    "It is wise to make backups of important files.",
    "Cópia de segurança = backup.",
    "Technology"
  ],
  [
    "pt-b1-246",
    "A privacidade digital exige senhas fortes e verificação em duas etapas.",
    "etapas",
    "Digital privacy requires strong passwords and two-step verification.",
    "Etapa = step/stage.",
    "Technology"
  ],
  [
    "pt-b1-247",
    "O aplicativo calcula a rota mais rápida evitando obras na via.",
    "rota",
    "The app calculates the fastest route avoiding roadwork.",
    "Rota = route.",
    "Technology"
  ],
  [
    "pt-b1-248",
    "A telemedicina encurtou distâncias para pacientes em cidades pequenas.",
    "encurtou",
    "Telemedicine shortened distances for patients in small towns.",
    "Encurtar = shorten.",
    "Technology"
  ],
  [
    "pt-b1-249",
    "A curiosidade genuína é o melhor combustível para aprender português.",
    "combustível",
    "Genuine curiosity is the best fuel for learning Portuguese.",
    "Combustível = fuel.",
    "Learning"
  ],
  [
    "pt-b1-250",
    "Chegar ao fim do nível B1 já permite conversar com autonomia real.",
    "autonomia",
    "Reaching the end of B1 already lets you converse with real autonomy.",
    "Autonomia = autonomy.",
    "Learning"
  ]
];

export const ptDeckB1Extra: DeckCard[] = mapPtDeck('B1', 'top-3000', ROWS);

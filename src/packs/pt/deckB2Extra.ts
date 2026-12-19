import { DeckCard } from '../../types';
import { mapPtDeck, PtDeckTuple } from './deck';

const ROWS: PtDeckTuple[] = [
  [
    "pt-b2-1",
    "Se eu morasse no Porto, caminharia pela Foz todos os domingos.",
    "morasse",
    "If I lived in Porto, I would walk along Foz every Sunday.",
    "Se + imperfeito do subjuntivo → conditional.",
    "Conditional"
  ],
  [
    "pt-b2-2",
    "Eu gostaria que você conhecesse a culinária autêntica de Minas Gerais.",
    "conhecesse",
    "I would like you to get to know authentic Minas Gerais cuisine.",
    "Gostaria que + imperfeito do subjuntivo.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-3",
    "Ele falava com tanta segurança como se dominasse todo o assunto.",
    "dominasse",
    "He spoke with such confidence as if he mastered the entire subject.",
    "Como se always takes imp./plup. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-4",
    "Se tivéssemos mais tempo livre, visitaríamos também o Alentejo.",
    "tivéssemos",
    "If we had more free time, we would also visit Alentejo.",
    "Ter (nós, imp. subj.): tivéssemos.",
    "Conditional"
  ],
  [
    "pt-b2-5",
    "Embora chovesse forte naquela tarde, ninguém desistiu do passeio.",
    "chovesse",
    "Although it rained hard that afternoon, no one gave up on the outing.",
    "Embora + past event → imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-6",
    "Se ela pudesse escolher qualquer destino, voltaria aos Açores.",
    "pudesse",
    "If she could choose any destination, she would return to the Azores.",
    "Poder → puderam → pudesse.",
    "Conditional"
  ],
  [
    "pt-b2-7",
    "Meu avô queria que todos os netos aprendessem a tocar um instrumento.",
    "aprendessem",
    "My grandfather wanted all his grandchildren to learn to play an instrument.",
    "Past wish + que + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-8",
    "Se fizesse menos vento, poderíamos navegar até a ilha vizinha.",
    "fizesse",
    "If it were less windy, we could sail to the neighboring island.",
    "Fazer → fizeram → fizesse.",
    "Conditional"
  ],
  [
    "pt-b2-9",
    "Duvidei que eles conseguissem entregar a reforma antes do feriado.",
    "conseguissem",
    "I doubted they would manage to finish the renovation before the holiday.",
    "Past doubt + que + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-10",
    "Se eu fosse você, aceitaria a bolsa de pesquisa em Coimbra.",
    "fosse",
    "If I were you, I would accept the research fellowship in Coimbra.",
    "Ser → foram → fosse.",
    "Conditional"
  ],
  [
    "pt-b2-11",
    "Ela pediu que não comentássemos o resultado antes do anúncio oficial.",
    "comentássemos",
    "She asked that we not comment on the result before the official announcement.",
    "Past request + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-12",
    "Se nós soubéssemos o endereço exato, chegaríamos sem GPS.",
    "soubéssemos",
    "If we knew the exact address, we would arrive without GPS.",
    "Saber → souberam → soubéssemos.",
    "Conditional"
  ],
  [
    "pt-b2-13",
    "Ele agia como se o prazo não estivesse se encerrando na sexta.",
    "estivesse",
    "He acted as if the deadline were not closing on Friday.",
    "Estar → estiveram → estivesse.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-14",
    "Se houvesse voos diretos, viajaríamos com muito mais frequência.",
    "houvesse",
    "If there were direct flights, we would travel much more often.",
    "Haver → houveram → houvesse.",
    "Conditional"
  ],
  [
    "pt-b2-15",
    "Era indispensável que a equipe revisasse cada cláusula com atenção.",
    "revisasse",
    "It was indispensable that the team review each clause carefully.",
    "Past impersonal necessity + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-16",
    "Se eles viessem de trem, desceriam bem no coração da cidade.",
    "viessem",
    "If they came by train, they would get off right in the heart of the city.",
    "Vir → vieram → viessem.",
    "Conditional"
  ],
  [
    "pt-b2-17",
    "Fiquei surpreso que o restaurante ainda estivesse aberto à meia-noite.",
    "estivesse",
    "I was surprised that the restaurant was still open at midnight.",
    "Past emotion + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-18",
    "Se você pusesse um pouco de alecrim, o assado ficaria ainda melhor.",
    "pusesse",
    "If you put a little rosemary, the roast would turn out even better.",
    "Pôr → puseram → pusesse.",
    "Conditional"
  ],
  [
    "pt-b2-19",
    "Mesmo que o orçamento fosse maior, manteríamos a simplicidade do projeto.",
    "fosse",
    "Even if the budget were larger, we would keep the project's simplicity.",
    "Mesmo que + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-20",
    "Se eu trouxesse os livros hoje, você teria espaço na mochila?",
    "trouxesse",
    "If I brought the books today, would you have room in your backpack?",
    "Trazer → trouxeram → trouxesse.",
    "Conditional"
  ],
  [
    "pt-b2-21",
    "Não havia ninguém ali que conhecesse a história daquele casarão.",
    "conhecesse",
    "There was no one there who knew the history of that old mansion.",
    "Negated past antecedent + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-22",
    "Se você dissesse isso na reunião, abriria um debate construtivo.",
    "dissesse",
    "If you said that in the meeting, it would open a constructive debate.",
    "Dizer → disseram → dissesse.",
    "Conditional"
  ],
  [
    "pt-b2-23",
    "Era provável que o navio atrasasse por causa da neblina densa.",
    "atrasasse",
    "It was likely that the ship would be delayed because of the dense fog.",
    "Past probability + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-24",
    "Se nós quiséssemos ampliar a sala, precisaríamos de autorização.",
    "quiséssemos",
    "If we wanted to expand the room, we would need authorization.",
    "Querer → quiseram → quiséssemos.",
    "Conditional"
  ],
  [
    "pt-b2-25",
    "Ela explicou tudo devagar para que nenhum detalhe se perdesse.",
    "perdesse",
    "She explained everything slowly so that no detail would be lost.",
    "Para que (past) + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-26",
    "Se eles dessem mais autonomia ao time, a entrega seria mais ágil.",
    "dessem",
    "If they gave the team more autonomy, delivery would be more agile.",
    "Dar → deram → dessem.",
    "Conditional"
  ],
  [
    "pt-b2-27",
    "Saímos do parque antes que a tempestade atingisse a avenida.",
    "atingisse",
    "We left the park before the storm hit the avenue.",
    "Antes que (past) + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-28",
    "Se você visse a exposição de cerâmica, ficaria encantado.",
    "visse",
    "If you saw the ceramics exhibition, you would be enchanted.",
    "Ver → viram → visse.",
    "Conditional"
  ],
  [
    "pt-b2-29",
    "Convinha que todos chegassem quinze minutos antes da abertura.",
    "chegassem",
    "It was advisable for everyone to arrive fifteen minutes before opening.",
    "Convinha que + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-30",
    "Se o projeto coubesse no cronograma, eu o assumiria com prazer.",
    "coubesse",
    "If the project fit into the schedule, I would take it on gladly.",
    "Caber → couberam → coubesse.",
    "Conditional"
  ],
  [
    "pt-b2-31",
    "Se tivéssemos reservado os bilhetes em março, teríamos pagado metade.",
    "teríamos pagado",
    "If we had booked the tickets in March, we would have paid half.",
    "Unreal past conditional.",
    "Conditional"
  ],
  [
    "pt-b2-32",
    "Se ela tivesse me avisado do atraso, eu teria esperado no café.",
    "tivesse",
    "If she had warned me about the delay, I would have waited at the café.",
    "Se + mais-que-perfeito do subjuntivo.",
    "Conditional"
  ],
  [
    "pt-b2-33",
    "Se eles tivessem seguido o mapa, não teriam perdido a trilha.",
    "teriam perdido",
    "If they had followed the map, they would not have lost the trail.",
    "Conditional perfect result clause.",
    "Conditional"
  ],
  [
    "pt-b2-34",
    "Se você tivesse provado a sobremesa, teria pedido a receita.",
    "teria pedido",
    "If you had tasted the dessert, you would have asked for the recipe.",
    "Unreal past result.",
    "Conditional"
  ],
  [
    "pt-b2-35",
    "Se não houvesse chovido tanto, a colheita teria sido recorde.",
    "houvesse chovido",
    "If it had not rained so much, the harvest would have been a record.",
    "Haver + participle in plup. subjunctive.",
    "Conditional"
  ],
  [
    "pt-b2-36",
    "Ainda que o caminho parecesse longo, ninguém pensou em desistir.",
    "parecesse",
    "Even though the path seemed long, nobody thought of giving up.",
    "Ainda que + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-37",
    "Talvez eles não soubessem que a biblioteca fechava aos domingos.",
    "soubessem",
    "Perhaps they didn't know that the library closed on Sundays.",
    "Talvez + past → imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-38",
    "Seria sensato que reavaliássemos os custos antes da licitação.",
    "reavaliássemos",
    "It would be sensible for us to re-evaluate costs before the tender.",
    "Conditional main + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-39",
    "Ele falou baixinho para que os vizinhos de mesa não ouvissem.",
    "ouvissem",
    "He spoke softly so that the neighboring table wouldn't hear.",
    "Ouvir → ouviram → ouvissem.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-40",
    "Se mantivéssemos a disciplina, alcançaríamos a meta com folga.",
    "mantivéssemos",
    "If we kept up discipline, we would reach the goal with room to spare.",
    "Manter → mantiveram → mantivéssemos.",
    "Conditional"
  ],
  [
    "pt-b2-41",
    "Caso surgisse algum contratempo, o seguro cobriria a remarcação.",
    "surgisse",
    "Should any setback arise, insurance would cover rebooking.",
    "Caso (past) + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-42",
    "Ele me emprestou o casaco sem que eu precisasse pedir.",
    "precisasse",
    "He lent me his coat without my needing to ask.",
    "Sem que (past) + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-43",
    "Quem dera todos os projetos tivessem uma equipe tão dedicada!",
    "tivessem",
    "If only all projects had such a dedicated team!",
    "Quem dera (\"if only\") + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-44",
    "Não acreditava que o vilarejo continuasse tão preservado.",
    "continuasse",
    "I couldn't believe the village remained so well preserved.",
    "Past disbelief + imp. subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-45",
    "Se eu soubesse nadar melhor, faria mergulho em Fernando de Noronha.",
    "mergulho",
    "If I knew how to swim better, I would scuba dive in Fernando de Noronha.",
    "Mergulho = diving.",
    "Conditional"
  ],
  [
    "pt-b2-46",
    "Preferiríamos que a entrega ocorresse na primeira quinzena de maio.",
    "ocorresse",
    "We would prefer that delivery take place in the first half of May.",
    "Quinzena = fortnight / half-month.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-47",
    "Se a ponte fosse mais larga, comportaria duas faixas de ciclovia.",
    "comportaria",
    "If the bridge were wider, it would accommodate two bike lanes.",
    "Comportar = accommodate.",
    "Conditional"
  ],
  [
    "pt-b2-48",
    "Ele sorria como se já tivesse adivinhado a surpresa do aniversário.",
    "tivesse adivinhado",
    "He was smiling as if he had already guessed the birthday surprise.",
    "Como se + pluperfect subjunctive.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-49",
    "Se propuséssemos um horário híbrido, mais pessoas participariam.",
    "propuséssemos",
    "If we proposed a hybrid schedule, more people would participate.",
    "Propor follows pôr: propuséssemos.",
    "Conditional"
  ],
  [
    "pt-b2-50",
    "Ficaria aliviado se eles confirmassem o recebimento hoje mesmo.",
    "confirmassem",
    "I would be relieved if they confirmed receipt today.",
    "Aliviado = relieved.",
    "Conditional"
  ],
  [
    "pt-b2-51",
    "Ainda que custasse um pouco mais, a opção ferroviária seria mais limpa.",
    "ferroviária",
    "Even if it cost a bit more, the rail option would be cleaner.",
    "Ferroviário/a = railway/rail.",
    "Conditional"
  ],
  [
    "pt-b2-52",
    "Era fundamental que ninguém interrompesse a gravação ao vivo.",
    "interrompesse",
    "It was crucial that nobody interrupt the live recording.",
    "Interromper → interrompesse.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-53",
    "Se vocês obtivessem o visto a tempo, embarcariam na próxima semana.",
    "obtivessem",
    "If you all obtained the visa in time, you would board next week.",
    "Obter follows ter: obtivessem.",
    "Conditional"
  ],
  [
    "pt-b2-54",
    "Ele recusou a proposta como se não tivesse interesse em negociar.",
    "recusou",
    "He turned down the offer as if he had no interest in negotiating.",
    "Recusar = turn down/refuse.",
    "Imperfeito Subjuntivo"
  ],
  [
    "pt-b2-55",
    "Se a biblioteca ficasse aberta até mais tarde, eu estudaria lá todo dia.",
    "ficasse",
    "If the library stayed open later, I would study there every day.",
    "Ficar → ficasse.",
    "Conditional"
  ],
  [
    "pt-b2-56",
    "Quando cheguei à estação, o comboio para Braga já tinha partido.",
    "tinha partido",
    "When I reached the station, the train to Braga had already departed.",
    "Spoken pluperfect: tinha + particípio.",
    "Pluperfect"
  ],
  [
    "pt-b2-57",
    "Antes daquela viagem, eu nunca havia experimentado tacacá.",
    "havia experimentado",
    "Before that trip, I had never tried tacacá.",
    "Formal pluperfect: havia + particípio.",
    "Pluperfect"
  ],
  [
    "pt-b2-58",
    "Eles já tinham fechado as malas quando o táxi buzinou na porta.",
    "tinham fechado",
    "They had already closed the suitcases when the taxi honked at the door.",
    "Buzinar = to honk.",
    "Pluperfect"
  ],
  [
    "pt-b2-59",
    "Percebi que tinha esquecido o carregador na tomada do hotel.",
    "tinha esquecido",
    "I realized I had forgotten the charger in the hotel outlet.",
    "Earlier past action.",
    "Pluperfect"
  ],
  [
    "pt-b2-60",
    "Nós já tínhamos lido o roteiro antes de entrar no estúdio.",
    "tínhamos lido",
    "We had already read the script before entering the studio.",
    "Ler → lido.",
    "Pluperfect"
  ],
  [
    "pt-b2-61",
    "Ela me devolveu o livro que eu lhe havia emprestado em abril.",
    "havia emprestado",
    "She returned the book I had lent her in April.",
    "Havia + participle.",
    "Pluperfect"
  ],
  [
    "pt-b2-62",
    "Quando abrimos a janela, a chuva já tinha lavado todas as ruas.",
    "tinha lavado",
    "When we opened the window, the rain had already washed all the streets.",
    "Pluperfect backdrop.",
    "Pluperfect"
  ],
  [
    "pt-b2-63",
    "Ele confessou que nunca tinha visto neve antes daquele inverno.",
    "tinha visto",
    "He confessed he had never seen snow before that winter.",
    "Ver irregular participle: visto.",
    "Pluperfect"
  ],
  [
    "pt-b2-64",
    "O chef preparou o molho exatamente como a avó lhe ensinara.",
    "ensinara",
    "The chef prepared the sauce just as his grandmother had taught him.",
    "Synthetic literary pluperfect (-ra).",
    "Pluperfect"
  ],
  [
    "pt-b2-65",
    "Reencontrou a praça onde passara as tardes da adolescência.",
    "passara",
    "He rediscovered the square where he had spent his teenage afternoons.",
    "Passaram → passara (= tinha passado).",
    "Pluperfect"
  ],
  [
    "pt-b2-66",
    "Ela guardava ainda o bilhete que ele escrevera trinta anos antes.",
    "escrevera",
    "She still kept the note he had written thirty years earlier.",
    "Escreveram → escrevera.",
    "Pluperfect"
  ],
  [
    "pt-b2-67",
    "Ninguém imaginava o esforço que o projeto exigira da equipe.",
    "exigira",
    "Nobody imagined the effort the project had demanded of the team.",
    "Exigiram → exigira.",
    "Pluperfect"
  ],
  [
    "pt-b2-68",
    "Quando liguei, eles já haviam encerrado o expediente na clínica.",
    "haviam encerrado",
    "When I called, they had already closed business hours at the clinic.",
    "Expediente = business hours.",
    "Pluperfect"
  ],
  [
    "pt-b2-69",
    "Eu já tinha feito o cadastro online, então não peguei fila.",
    "tinha feito",
    "I had already registered online, so I didn't stand in line.",
    "Fazer → feito.",
    "Pluperfect"
  ],
  [
    "pt-b2-70",
    "Descobrimos que o museu tinha mudado o horário naquela semana.",
    "tinha mudado",
    "We discovered that the museum had changed its hours that week.",
    "Earlier past change.",
    "Pluperfect"
  ],
  [
    "pt-b2-71",
    "O músico tocou a melodia que compusera durante a travessia.",
    "compusera",
    "The musician played the melody he had composed during the crossing.",
    "Compuseram → compusera.",
    "Pluperfect"
  ],
  [
    "pt-b2-72",
    "Já tínhamos posto a mesa quando os primeiros convidados tocaram a campainha.",
    "tínhamos posto",
    "We had already set the table when the first guests rang the bell.",
    "Pôr → posto.",
    "Pluperfect"
  ],
  [
    "pt-b2-73",
    "Ele tinha dito que voltaria cedo, mas o voo atrasou.",
    "tinha dito",
    "He had said he would return early, but the flight was delayed.",
    "Dizer → dito.",
    "Pluperfect"
  ],
  [
    "pt-b2-74",
    "A livraria onde eu comprara aquele dicionário fechou anos depois.",
    "comprara",
    "The bookstore where I had bought that dictionary closed years later.",
    "Synthetic pluperfect.",
    "Pluperfect"
  ],
  [
    "pt-b2-75",
    "Quando a palestra começou, todos os lugares já haviam sido ocupados.",
    "haviam sido ocupados",
    "When the lecture began, all seats had already been taken.",
    "Pluperfect passive.",
    "Pluperfect"
  ],
  [
    "pt-b2-76",
    "Eu nunca tinha ouvido falar daquela vila histórica no Alentejo.",
    "tinha ouvido",
    "I had never heard of that historic village in Alentejo.",
    "Ouvir falar de = hear about.",
    "Pluperfect"
  ],
  [
    "pt-b2-77",
    "Eles tinham trazido casacos extras, prevendo o frio da serra.",
    "tinham trazido",
    "They had brought extra coats, anticipating the mountain chill.",
    "Trazer → trazido.",
    "Pluperfect"
  ],
  [
    "pt-b2-78",
    "Ela já havia concluído a tese quando recebeu o convite para lecionar.",
    "havia concluído",
    "She had already finished her thesis when she got the invitation to teach.",
    "Lecionar = to teach/lecture.",
    "Pluperfect"
  ],
  [
    "pt-b2-79",
    "A tempestade derrubara dois galhos antigos na entrada do parque.",
    "derrubara",
    "The storm had knocked down two old branches at the park entrance.",
    "Derrubaram → derrubara.",
    "Pluperfect"
  ],
  [
    "pt-b2-80",
    "Só então compreendi o que o diretor quisera dizer na reunião.",
    "quisera",
    "Only then did I understand what the director had meant in the meeting.",
    "Quiseram → quisera.",
    "Pluperfect"
  ],
  [
    "pt-b2-81",
    "Nós já tínhamos visitado o castelo, por isso fomos direto ao mirante.",
    "tínhamos visitado",
    "We had already visited the castle, so we went straight to the overlook.",
    "Pluperfect cause.",
    "Pluperfect"
  ],
  [
    "pt-b2-82",
    "O artesão recuperou uma técnica que quase desaparecera da região.",
    "desaparecera",
    "The artisan revived a technique that had nearly vanished from the region.",
    "Desapareceram → desaparecera.",
    "Pluperfect"
  ],
  [
    "pt-b2-83",
    "Eles haviam prometido enviar o laudo antes do final da tarde.",
    "haviam prometido",
    "They had promised to send the report before late afternoon.",
    "Prometer → prometido.",
    "Pluperfect"
  ],
  [
    "pt-b2-84",
    "Ela notou que tinha deixado os óculos de leitura sobre o balcão.",
    "tinha deixado",
    "She noticed she had left her reading glasses on the counter.",
    "Deixar → deixado.",
    "Pluperfect"
  ],
  [
    "pt-b2-85",
    "Antes da reforma, o prédio fora uma antiga fábrica de tecidos.",
    "fora",
    "Before the renovation, the building had been an old textile factory.",
    "Foram → fora (= tinha sido).",
    "Pluperfect"
  ],
  [
    "pt-b2-86",
    "Prefiro ler o livro original a assistir à adaptação resumida.",
    "a",
    "I prefer reading the original book to watching the abridged adaptation.",
    "Standard regência: preferir X a Y.",
    "Regência"
  ],
  [
    "pt-b2-87",
    "Ontem assistimos a um espetáculo memorável no Teatro Municipal.",
    "a",
    "Yesterday we watched a memorable show at the Municipal Theater.",
    "Assistir (watch) governs preposition a.",
    "Regência"
  ],
  [
    "pt-b2-88",
    "O novo plano de mobilidade visa a reduzir o tempo de deslocamento.",
    "visa a",
    "The new mobility plan aims to reduce commute time.",
    "Visar (aim at) takes a in formal PT.",
    "Regência"
  ],
  [
    "pt-b2-89",
    "A mudança de regulamento implica custos adicionais para a fábrica.",
    "implica",
    "The regulatory change entails additional costs for the factory.",
    "Implicar (entail) is direct transitive (no \"em\").",
    "Regência"
  ],
  [
    "pt-b2-90",
    "Todos os usuários devem obedecer às normas de segurança do prédio.",
    "às",
    "All users must obey the building's safety rules.",
    "Obedecer a + as = às.",
    "Regência"
  ],
  [
    "pt-b2-91",
    "A aprovação do projeto depende da análise técnica do conselho.",
    "depende da",
    "Project approval depends on the council's technical review.",
    "Depender de + a = da.",
    "Regência"
  ],
  [
    "pt-b2-92",
    "Lembro-me perfeitamente da tarde em que conhecemos Ouro Preto.",
    "Lembro-me",
    "I remember perfectly the afternoon we got to know Ouro Preto.",
    "Pronominal lembrar-se requires de.",
    "Regência"
  ],
  [
    "pt-b2-93",
    "Esqueci o guarda-chuva no táxi, mas não me esqueci da pasta.",
    "me esqueci da",
    "I forgot the umbrella in the taxi, but I didn't forget the briefcase.",
    "Esquecer (no se, no de) vs esquecer-se de.",
    "Regência"
  ],
  [
    "pt-b2-94",
    "O médico assistiu o paciente durante toda a recuperação pós-operatória.",
    "assistiu o",
    "The doctor cared for/assisted the patient throughout post-op recovery.",
    "Assistir (help/care for) is direct transitive.",
    "Regência"
  ],
  [
    "pt-b2-95",
    "A pesquisadora aspira ao cargo de coordenação do laboratório.",
    "ao",
    "The researcher aspires to the lab coordination post.",
    "Aspirar a (aspire to) + o = ao.",
    "Regência"
  ],
  [
    "pt-b2-96",
    "Não simpatizei muito com a proposta inicial, mas ouvi os argumentos.",
    "simpatizei",
    "I did not take much to the initial proposal, but I heard the arguments.",
    "Simpatizar com (never reflexive!).",
    "Regência"
  ],
  [
    "pt-b2-97",
    "O resultado final correspondeu plenamente às expectativas da equipe.",
    "às",
    "The final result fully matched the team's expectations.",
    "Corresponder a + as = às.",
    "Regência"
  ],
  [
    "pt-b2-98",
    "Acabei de sair da reunião e já te envio o resumo por escrito.",
    "Acabei de",
    "I just left the meeting and I'm sending you the written summary right now.",
    "Acabar de + inf. = just did.",
    "Aspectual"
  ],
  [
    "pt-b2-99",
    "Ela deixou de beber refrigerante e passou a tomar água com limão.",
    "deixou de",
    "She stopped drinking soda and started drinking lemon water.",
    "Deixar de = stop doing.",
    "Aspectual"
  ],
  [
    "pt-b2-100",
    "Não deixe de provar o queijo da Serra da Estrela quando for lá.",
    "deixe de",
    "Be sure not to miss trying Serra da Estrela cheese when you go there.",
    "Não deixar de = be sure to.",
    "Aspectual"
  ],
  [
    "pt-b2-101",
    "Depois da reforma, o bairro passou a atrair jovens artistas.",
    "passou a",
    "After the renovation, the neighborhood began attracting young artists.",
    "Passar a + inf. = start/come to.",
    "Aspectual"
  ],
  [
    "pt-b2-102",
    "Em poucos meses o projeto tornou-se referência em todo o estado.",
    "tornou-se",
    "In a few months the project became a benchmark across the state.",
    "Tornar-se = to become.",
    "Aspectual"
  ],
  [
    "pt-b2-103",
    "Só me dei conta do horário quando as lojas começaram a fechar.",
    "dei conta",
    "I only realized what time it was when the shops started closing.",
    "Dar-se conta de = realize.",
    "Aspectual"
  ],
  [
    "pt-b2-104",
    "Voltamos a conversar sobre a parceria depois do recesso de janeiro.",
    "Voltamos a",
    "We talked again about the partnership after the January break.",
    "Voltar a + inf. = do again.",
    "Aspectual"
  ],
  [
    "pt-b2-105",
    "Medidas preventivas podem vir a economizar milhões no longo prazo.",
    "vir a",
    "Preventive measures may come to save millions in the long run.",
    "Vir a + inf. = eventually do.",
    "Aspectual"
  ],
  [
    "pt-b2-106",
    "Ele pôs-se a estudar piano aos cinquenta anos com admirável vigor.",
    "pôs-se a",
    "He set about studying piano at fifty with admirable vigor.",
    "Pôr-se a + inf. = set about doing.",
    "Aspectual"
  ],
  [
    "pt-b2-107",
    "A temperatura continuou a cair durante toda a madrugada na serra.",
    "continuou a",
    "The temperature kept dropping throughout the pre-dawn hours in the hills.",
    "Continuar a + inf. = keep doing.",
    "Aspectual"
  ],
  [
    "pt-b2-108",
    "Entreguei a documentação completa à diretora às dez horas.",
    "à",
    "I handed the complete documentation to the director at ten o'clock.",
    "Crase before feminine noun taking article.",
    "Crase"
  ],
  [
    "pt-b2-109",
    "À medida que ampliamos o vocabulário, a leitura torna-se prazerosa.",
    "À medida que",
    "As we expand our vocabulary, reading becomes enjoyable.",
    "Locution à medida que always takes crase.",
    "Crase"
  ],
  [
    "pt-b2-110",
    "Às vezes o caminho mais curto não é o mais tranquilo.",
    "Às vezes",
    "Sometimes the shortest route is not the calmest.",
    "Feminine adverbial locution takes crase.",
    "Crase"
  ],
  [
    "pt-b2-111",
    "À noite, o centro histórico ganha uma iluminação dourada especial.",
    "À noite",
    "At night, the historic center takes on a special golden lighting.",
    "À noite / à tarde take crase.",
    "Crase"
  ],
  [
    "pt-b2-112",
    "Refiro-me àquele estudo publicado pela universidade em setembro.",
    "àquele",
    "I am referring to that study published by the university in September.",
    "a + aquele = àquele.",
    "Crase"
  ],
  [
    "pt-b2-113",
    "O guia caminhou lado a lado conosco e explicou tudo a pé.",
    "a pé",
    "The guide walked side by side with us and explained everything on foot.",
    "No crase before masculine pé or repeated words!",
    "Crase"
  ],
  [
    "pt-b2-114",
    "A exposição permanece aberta de terça a domingo, das nove às dezoito.",
    "das nove às",
    "The exhibition stays open Tuesday to Sunday, from nine to six.",
    "Parallelism: de... a... vs das... às...",
    "Crase"
  ],
  [
    "pt-b2-115",
    "O relatório faz referência a questões levantadas na audiência pública.",
    "a questões",
    "The report refers to issues raised at the public hearing.",
    "Singular a before plural noun NEVER takes crase.",
    "Crase"
  ],
  [
    "pt-b2-116",
    "Ela dedicou-se a pesquisar fontes primárias nos arquivos de Évora.",
    "a pesquisar",
    "She devoted herself to researching primary sources in the Évora archives.",
    "Never use crase before a verb!",
    "Crase"
  ],
  [
    "pt-b2-117",
    "O ônibus parou frente à entrada principal do jardim botânico.",
    "à",
    "The bus stopped facing the main entrance of the botanical garden.",
    "Frente a + a entrada = frente à.",
    "Crase"
  ],
  [
    "pt-b2-118",
    "Fui à Bahia em julho e voltei da Bahia encantado.",
    "à Bahia",
    "I went to Bahia in July and returned from Bahia enchanted.",
    "Test: \"voltar da\" → \"ir à\" (crase!).",
    "Crase"
  ],
  [
    "pt-b2-119",
    "Fui a Brasília a trabalho e voltei de Brasília na sexta-feira.",
    "a Brasília",
    "I went to Brasília for work and returned from Brasília on Friday.",
    "Test: \"voltar de\" (no article) → \"ir a\" (no crase!).",
    "Crase"
  ],
  [
    "pt-b2-120",
    "Escrevi o bilhete à mão para dar um toque mais pessoal.",
    "à mão",
    "I wrote the note by hand to give a more personal touch.",
    "Feminine adverbial locution: à mão.",
    "Crase"
  ],
  [
    "pt-b2-121",
    "Fomos recebidos à moda antiga, com bolo quente e café fresco.",
    "à moda",
    "We were welcomed the old-fashioned way, with warm cake and fresh coffee.",
    "À moda de always takes crase.",
    "Crase"
  ],
  [
    "pt-b2-122",
    "O restaurante oferece pratos à base de frutos do mar frescos.",
    "à base de",
    "The restaurant offers dishes based on fresh seafood.",
    "Locution à base de takes crase.",
    "Crase"
  ],
  [
    "pt-b2-123",
    "Compramos a passagem à vista para obter dez por cento de desconto.",
    "à vista",
    "We bought the ticket upfront/in full to get a ten percent discount.",
    "À vista (paid in full) vs a prazo (installments).",
    "Crase"
  ],
  [
    "pt-b2-124",
    "O hotel fica à beira-mar, a poucos passos da ciclovia.",
    "à beira-mar",
    "The hotel is beachfront, a few steps from the bike path.",
    "À beira-mar = right on the seafront.",
    "Crase"
  ],
  [
    "pt-b2-125",
    "Ele saiu às pressas e deixou o caderno aberto na escrivaninha.",
    "às pressas",
    "He left in a hurry and left his notebook open on the desk.",
    "Às pressas = in a rush.",
    "Crase"
  ],
  [
    "pt-b2-126",
    "Não se deve julgar uma obra à primeira vista sem lê-la com calma.",
    "à primeira vista",
    "One should not judge a work at first glance without reading it calmly.",
    "À primeira vista = at first sight.",
    "Crase"
  ],
  [
    "pt-b2-127",
    "O projeto ficou à disposição de todos os moradores na prefeitura.",
    "à disposição",
    "The plan was made available to all residents at city hall.",
    "À disposição = available/at one's disposal.",
    "Crase"
  ],
  [
    "pt-b2-128",
    "A livraria reabriu graças à mobilização dos leitores do bairro.",
    "à mobilização",
    "The bookstore reopened thanks to the mobilization of neighborhood readers.",
    "Graças a + a = graças à.",
    "Crase"
  ],
  [
    "pt-b2-129",
    "O auditório ficou lotado devido à repercussão do documentário.",
    "à repercussão",
    "The auditorium was packed due to the documentary's buzz.",
    "Devido a + a = devido à.",
    "Crase"
  ],
  [
    "pt-b2-130",
    "Quanto à proposta financeira, prefiro analisar os números amanhã.",
    "à proposta",
    "As for the financial proposal, I prefer to analyze the numbers tomorrow.",
    "Quanto a + a = quanto à.",
    "Crase"
  ],
  [
    "pt-b2-131",
    "O contrato foi redigido conforme às exigências da legislação vigente.",
    "vigente",
    "The contract was drafted in accordance with current legislation.",
    "Vigente = currently in force.",
    "Crase"
  ],
  [
    "pt-b2-132",
    "O técnico chegou a tempo de evitar que o servidor caísse.",
    "a tempo",
    "The technician arrived in time to keep the server from crashing.",
    "Tempo is masculine → no crase.",
    "Crase"
  ],
  [
    "pt-b2-133",
    "Os voluntários distribuíram agasalhos a famílias atingidas pela frente fria.",
    "a famílias",
    "Volunteers distributed warm clothes to families hit by the cold front.",
    "Singular a before plural famílias → no crase.",
    "Crase"
  ],
  [
    "pt-b2-134",
    "Ela respondeu às críticas com dados objetivos e serenidade.",
    "às críticas",
    "She replied to the criticisms with objective data and poise.",
    "Responder a + as = às.",
    "Crase"
  ],
  [
    "pt-b2-135",
    "O navio partiu rumo à ilha da Madeira sob céu límpido.",
    "à ilha",
    "The ship departed bound for Madeira Island under a clear sky.",
    "Rumo a + a = rumo à.",
    "Crase"
  ],
  [
    "pt-b2-136",
    "Em relação à qualidade acústica, a reforma superou o esperado.",
    "à qualidade",
    "Regarding acoustic quality, the renovation exceeded expectations.",
    "Em relação a + a = à.",
    "Crase"
  ],
  [
    "pt-b2-137",
    "Chegamos à conclusão de que o cronograma precisa de mais folga.",
    "à conclusão",
    "We reached the conclusion that the schedule needs more buffer.",
    "Chegar à conclusão = reach the conclusion.",
    "Crase"
  ],
  [
    "pt-b2-138",
    "Ele resistiu à tentação de responder por impulso e refletiu antes.",
    "à tentação",
    "He resisted the temptation to reply impulsively and reflected first.",
    "Resistir a + a = à.",
    "Crase"
  ],
  [
    "pt-b2-139",
    "O artista permaneceu fiel à sua estética ao longo de quatro décadas.",
    "à sua",
    "The artist remained faithful to his aesthetic across four decades.",
    "Crase before feminine possessive is optional/common.",
    "Crase"
  ],
  [
    "pt-b2-140",
    "A nova lei amplia o acesso gratuito à internet em escolas rurais.",
    "à internet",
    "The new law expands free internet access in rural schools.",
    "Acesso a + a = à.",
    "Crase"
  ],
  [
    "pt-b2-141",
    "O museu passou a oferecer visitas guiadas em língua de sinais.",
    "passou a",
    "The museum began offering guided tours in sign language.",
    "Língua de sinais (Libras in Brazil).",
    "Aspectual"
  ],
  [
    "pt-b2-142",
    "Pouco a pouco os moradores foram recuperando a confiança no projeto.",
    "Pouco a pouco",
    "Little by little the residents gradually regained trust in the project.",
    "Repeated words never take crase.",
    "Crase"
  ],
  [
    "pt-b2-143",
    "O vento aumentou de repente e obrigou os barcos a voltar ao porto.",
    "obrigou",
    "The wind suddenly picked up and forced the boats to return to port.",
    "Obrigar a + infinitive.",
    "Regência"
  ],
  [
    "pt-b2-144",
    "A equipe dedicou o prêmio à memória do fundador do instituto.",
    "à memória",
    "The team dedicated the award to the memory of the institute's founder.",
    "Dedicar a + a = à.",
    "Crase"
  ],
  [
    "pt-b2-145",
    "Ele se acostumou rapidamente à rotina agitada da metrópole.",
    "à rotina",
    "He quickly got used to the bustling routine of the metropolis.",
    "Acostumar-se a + a = à.",
    "Regência"
  ],
  [
    "pt-b2-146",
    "A palestra atraiu desde estudantes recém-ingressos até pesquisadores sêniores.",
    "recém-ingressos",
    "The talk attracted everyone from newly enrolled students to senior researchers.",
    "Recém- = newly/recently.",
    "Vocabulary"
  ],
  [
    "pt-b2-147",
    "O contrato protege ambas as partes contra eventuais atrasos na entrega.",
    "eventuais",
    "The contract protects both parties against any potential delivery delays.",
    "Eventual = possible/potential (false friend!).",
    "Vocabulary"
  ],
  [
    "pt-b2-148",
    "Ela pretende cursar mestrado em saúde pública no ano que vem.",
    "pretende",
    "She intends to pursue a master's in public health next year.",
    "Pretender = to intend (false friend for \"pretend\"!).",
    "Vocabulary"
  ],
  [
    "pt-b2-149",
    "Os dados atuais confirmam a tendência registrada no semestre anterior.",
    "atuais",
    "Current data confirm the trend recorded in the previous semester.",
    "Atual = current (false friend for \"actual\"!).",
    "Vocabulary"
  ],
  [
    "pt-b2-150",
    "Precisamos puxar a porta para dentro, não empurrar.",
    "puxar",
    "We need to pull the door inward, not push.",
    "Puxar = pull (false friend for \"push\"!).",
    "Vocabulary"
  ],
  [
    "pt-b2-151",
    "O escritor apresentou um texto lúcido e sem nenhum exagero.",
    "lúcido",
    "The writer presented a lucid text without any exaggeration.",
    "Lúcido = lucid/clear-headed.",
    "Vocabulary"
  ],
  [
    "pt-b2-152",
    "A proposta ganhou apoio unânime durante a assembleia geral.",
    "unânime",
    "The proposal won unanimous support during the general assembly.",
    "Unânime = unanimous.",
    "Vocabulary"
  ],
  [
    "pt-b2-153",
    "O pesquisador explicou a diferença entre correlação e causalidade.",
    "causalidade",
    "The researcher explained the difference between correlation and causality.",
    "Academic vocabulary.",
    "Vocabulary"
  ],
  [
    "pt-b2-154",
    "A transição energética exige investimentos coordenados em redes elétricas.",
    "transição",
    "The energy transition requires coordinated investment in electrical grids.",
    "Transição energética = energy transition.",
    "Environment"
  ],
  [
    "pt-b2-155",
    "A preservação das nascentes garante o abastecimento de toda a bacia.",
    "nascentes",
    "Preserving headwaters/springs secures water supply for the entire watershed.",
    "Nascente = natural spring/source.",
    "Environment"
  ],
  [
    "pt-b2-156",
    "O orçamento era restrito; todavia, a exposição superou todas as metas.",
    "todavia",
    "The budget was tight; nevertheless, the exhibition surpassed all goals.",
    "Formal adversative connector.",
    "Connectors"
  ],
  [
    "pt-b2-157",
    "Visto que os ingressos se esgotaram, abriram uma sessão extra no domingo.",
    "Visto que",
    "Given that tickets sold out, they opened an extra Sunday screening.",
    "Causal connector + indicative.",
    "Connectors"
  ],
  [
    "pt-b2-158",
    "Uma vez que ambos concordamos com o prazo, podemos assinar hoje.",
    "Uma vez que",
    "Once/since we both agree on the deadline, we can sign today.",
    "Causal/conditional connector.",
    "Connectors"
  ],
  [
    "pt-b2-159",
    "O transporte ferroviário reduz emissões; ademais, alivia as rodovias.",
    "ademais",
    "Rail transport cuts emissions; moreover, it relieves highways.",
    "Formal additive connector.",
    "Connectors"
  ],
  [
    "pt-b2-160",
    "Os custos subiram no trimestre; portanto, precisamos rever prioridades.",
    "portanto",
    "Costs rose in the quarter; therefore, we need to review priorities.",
    "Conclusive connector.",
    "Connectors"
  ],
  [
    "pt-b2-161",
    "Ele domina a teoria; contudo, ainda precisa de prática em campo.",
    "contudo",
    "He masters the theory; however, he still needs field practice.",
    "Formal adversative (= porém/entretanto).",
    "Connectors"
  ],
  [
    "pt-b2-162",
    "O aplicativo é gratuito; entretanto, recursos avançados exigem assinatura.",
    "entretanto",
    "The app is free; however, advanced features require a subscription.",
    "Adversative connector.",
    "Connectors"
  ],
  [
    "pt-b2-163",
    "Por outro lado, trabalhar remotamente exige disciplina para desconectar.",
    "Por outro lado",
    "On the other hand, working remotely requires discipline to unplug.",
    "Balancing contrast connector.",
    "Connectors"
  ],
  [
    "pt-b2-164",
    "Em suma, o estudo recomenda cautela antes de ampliar a escala.",
    "Em suma",
    "In short, the study recommends caution before scaling up.",
    "Summarizing connector.",
    "Connectors"
  ],
  [
    "pt-b2-165",
    "Ou seja, a mudança entra em vigor apenas no próximo exercício fiscal.",
    "Ou seja",
    "That is to say, the change takes effect only in the next fiscal year.",
    "Clarifying/reformulating connector.",
    "Connectors"
  ],
  [
    "pt-b2-166",
    "Diante desse cenário, convém diversificar as fontes de financiamento.",
    "Diante desse cenário",
    "In light of this scenario, it is wise to diversify funding sources.",
    "Analytical transition.",
    "Connectors"
  ],
  [
    "pt-b2-167",
    "Apesar das dificuldades iniciais, a cooperativa consolidou-se no mercado.",
    "Apesar das",
    "Despite initial difficulties, the cooperative established itself in the market.",
    "Apesar de + noun phrase.",
    "Connectors"
  ],
  [
    "pt-b2-168",
    "Não só ampliou o acervo, como também digitalizou manuscritos raros.",
    "Não só",
    "It not only expanded the collection, but also digitized rare manuscripts.",
    "Correlative não só... como também.",
    "Connectors"
  ],
  [
    "pt-b2-169",
    "Quanto mais pratico a escuta ativa, mais natural fica a entonação.",
    "Quanto mais",
    "The more I practice active listening, the more natural my intonation becomes.",
    "Proportional quanto mais... mais...",
    "Connectors"
  ],
  [
    "pt-b2-170",
    "Sendo assim, propomos retomar a discussão após a coleta de dados.",
    "Sendo assim",
    "That being the case, we propose resuming discussion after data collection.",
    "Conclusive transition.",
    "Connectors"
  ],
  [
    "pt-b2-171",
    "Que alegria reencontrar velhos amigos e matar a saudade!",
    "matar a saudade",
    "What a joy to reunite with old friends and catch up!",
    "Iconic idiom: quench one's longing.",
    "Idioms"
  ],
  [
    "pt-b2-172",
    "Fique tranquilo, com planejamento e calma vai dar tudo certo.",
    "dar tudo certo",
    "Relax, with planning and calm everything is going to work out.",
    "Dar certo = succeed/work out.",
    "Idioms"
  ],
  [
    "pt-b2-173",
    "A caminhada até o mirante foi puxada, mas valeu muito a pena.",
    "valeu muito a pena",
    "The hike to the overlook was tough, but it was really worth it.",
    "Valer a pena = be worth it.",
    "Idioms"
  ],
  [
    "pt-b2-174",
    "Demorou alguns minutos, mas finalmente caiu a ficha para mim.",
    "caiu a ficha",
    "It took a few minutes, but the penny finally dropped for me.",
    "Cair a ficha = suddenly realize (BR).",
    "Idioms"
  ],
  [
    "pt-b2-175",
    "Fiquei com a pulga atrás da orelha quando mudaram o preço de repente.",
    "pulga atrás da orelha",
    "I got suspicious when they suddenly changed the price.",
    "Idiom for feeling suspicious.",
    "Idioms"
  ],
  [
    "pt-b2-176",
    "Não adianta chorar sobre o leite derramado; vamos buscar soluções.",
    "adianta",
    "There's no use crying over spilled milk; let's look for solutions.",
    "Não adianta = it's no use.",
    "Idioms"
  ],
  [
    "pt-b2-177",
    "Ele tirou de letra a apresentação inteira em português.",
    "tirou de letra",
    "He aced the entire presentation in Portuguese effortlessly.",
    "Tirar de letra = breeze through (BR).",
    "Idioms"
  ],
  [
    "pt-b2-178",
    "Precisamos colocar os pingos nos is antes de fechar a sociedade.",
    "pingos nos is",
    "We need to dot the i's / set the record straight before closing the partnership.",
    "Clarify every detail plainly.",
    "Idioms"
  ],
  [
    "pt-b2-179",
    "Ela meteu a mão na massa e organizou o festival em duas semanas.",
    "mão na massa",
    "She rolled up her sleeves and organized the festival in two weeks.",
    "Pôr/meter a mão na massa = get hands-on.",
    "Idioms"
  ],
  [
    "pt-b2-180",
    "Aquele restaurante simples no beco é uma joia escondida.",
    "joia",
    "That simple restaurant in the alley is a hidden gem.",
    "Joia = gem/jewel.",
    "Idioms"
  ],
  [
    "pt-b2-181",
    "De vez em quando gosto de desconectar totalmente no fim de semana.",
    "De vez em quando",
    "Every now and then I like to completely unplug on the weekend.",
    "De vez em quando = occasionally.",
    "Idioms"
  ],
  [
    "pt-b2-182",
    "Eles se dão super bem desde o primeiro dia de trabalho.",
    "se dão",
    "They have gotten along super well since their first day of work.",
    "Dar-se bem = get along well.",
    "Idioms"
  ],
  [
    "pt-b2-183",
    "Não faz mal se atrasar cinco minutos, eu te espero na livraria.",
    "Não faz mal",
    "It doesn't matter if you're five minutes late, I'll wait in the bookstore.",
    "Não faz mal = no problem/never mind.",
    "Idioms"
  ],
  [
    "pt-b2-184",
    "Por via das dúvidas, levei uma cópia impressa do passaporte.",
    "Por via das dúvidas",
    "Just to be on the safe side, I brought a printed copy of my passport.",
    "Idiom: just in case.",
    "Idioms"
  ],
  [
    "pt-b2-185",
    "Ele falou sem rodeios e apresentou o diagnóstico com honestidade.",
    "sem rodeios",
    "He spoke straight to the point and presented the diagnosis honestly.",
    "Sem rodeios = without beating around the bush.",
    "Idioms"
  ],
  [
    "pt-b2-186",
    "Em Portugal, o café da manhã chama-se pequeno-almoço.",
    "pequeno-almoço",
    "In Portugal, breakfast is called pequeno-almoço.",
    "Key BR/PT lexical pair.",
    "Dialect"
  ],
  [
    "pt-b2-187",
    "No Brasil pegamos o ônibus; em Portugal apanhamos o autocarro.",
    "autocarro",
    "In Brazil we take the ônibus; in Portugal we catch the autocarro.",
    "Key BR/PT transit pair.",
    "Dialect"
  ],
  [
    "pt-b2-188",
    "Um suco de laranja no Brasil equivale a um sumo de laranja em Portugal.",
    "sumo",
    "A suco de laranja in Brazil equals a sumo de laranja in Portugal.",
    "BR suco vs PT sumo.",
    "Dialect"
  ],
  [
    "pt-b2-189",
    "No Brasil dizemos geladeira; em Portugal usa-se frigorífico.",
    "frigorífico",
    "In Brazil we say geladeira; in Portugal frigorífico is used.",
    "BR/PT home appliance pair.",
    "Dialect"
  ],
  [
    "pt-b2-190",
    "A tela do computador no Brasil corresponde ao ecrã em Portugal.",
    "ecrã",
    "The computer tela in Brazil corresponds to ecrã in Portugal.",
    "BR tela vs PT ecrã.",
    "Dialect"
  ],
  [
    "pt-b2-191",
    "No Brasil dizemos trem; em Portugal viaja-se de comboio.",
    "comboio",
    "In Brazil we say trem; in Portugal one travels by comboio.",
    "BR trem vs PT comboio.",
    "Dialect"
  ],
  [
    "pt-b2-192",
    "Um sorvete no calor brasileiro é um gelado no verão português.",
    "gelado",
    "A sorvete in the Brazilian heat is a gelado in the Portuguese summer.",
    "BR sorvete vs PT gelado.",
    "Dialect"
  ],
  [
    "pt-b2-193",
    "No Brasil vestimos terno; em Portugal diz-se fato.",
    "fato",
    "In Brazil we wear a terno (suit); in Portugal it is called a fato.",
    "BR fato = fact; PT fato = suit (facto = fact).",
    "Dialect"
  ],
  [
    "pt-b2-194",
    "O banheiro no Brasil corresponde à casa de banho em Portugal.",
    "casa de banho",
    "The banheiro in Brazil corresponds to casa de banho in Portugal.",
    "Essential travel pair.",
    "Dialect"
  ],
  [
    "pt-b2-195",
    "No Brasil falamos cardápio; em Portugal pede-se a ementa.",
    "ementa",
    "In Brazil we say cardápio; in Portugal one asks for the ementa.",
    "Restaurant vocabulary pair.",
    "Dialect"
  ],
  [
    "pt-b2-196",
    "A biodiversidade da Mata Atlântica abriga espécies únicas no planeta.",
    "abriga",
    "The biodiversity of the Atlantic Forest shelters species unique on Earth.",
    "Abrigar = shelter/house.",
    "Environment"
  ],
  [
    "pt-b2-197",
    "O reflorestamento de áreas degradadas ajuda a regular o ciclo das chuvas.",
    "reflorestamento",
    "Reforesting degraded areas helps regulate the rainfall cycle.",
    "Reflorestamento = reforestation.",
    "Environment"
  ],
  [
    "pt-b2-198",
    "Cidades costeiras precisam adaptar sua drenagem às marés mais elevadas.",
    "drenagem",
    "Coastal cities need to adapt their drainage to higher tides.",
    "Drenagem = drainage.",
    "Environment"
  ],
  [
    "pt-b2-199",
    "A agricultura regenerativa recupera a fertilidade natural do solo.",
    "solo",
    "Regenerative agriculture restores the natural fertility of the soil.",
    "Solo = soil/ground.",
    "Environment"
  ],
  [
    "pt-b2-200",
    "O consumo consciente prioriza durabilidade em vez de descarte rápido.",
    "durabilidade",
    "Conscious consumption prioritizes durability over rapid disposal.",
    "Descarte = disposal.",
    "Environment"
  ],
  [
    "pt-b2-201",
    "A inteligência artificial transforma fluxos de trabalho em múltiplos setores.",
    "fluxos",
    "Artificial intelligence transforms workflows across multiple sectors.",
    "Fluxo de trabalho = workflow.",
    "Technology"
  ],
  [
    "pt-b2-202",
    "A alfabetização midiática ajuda cidadãos a verificar fontes antes de compartilhar.",
    "fontes",
    "Media literacy helps citizens verify sources before sharing.",
    "Fonte = source/fountain/font.",
    "Society"
  ],
  [
    "pt-b2-203",
    "O ensino técnico de qualidade abre oportunidades concretas para jovens.",
    "ensino",
    "Quality technical education opens concrete opportunities for young people.",
    "Ensino = education/teaching.",
    "Society"
  ],
  [
    "pt-b2-204",
    "Bibliotecas comunitárias funcionam como espaços vitais de convivência.",
    "convivência",
    "Community libraries function as vital spaces for social coexistence.",
    "Convivência = living/being together.",
    "Society"
  ],
  [
    "pt-b2-205",
    "O envelhecimento populacional exige planejamento cuidadoso da saúde pública.",
    "envelhecimento",
    "Population aging requires careful public health planning.",
    "Envelhecimento = aging.",
    "Society"
  ],
  [
    "pt-b2-206",
    "Startups brasileiras e portuguesas colaboram cada vez mais em projetos globais.",
    "colaboram",
    "Brazilian and Portuguese startups collaborate increasingly on global projects.",
    "Colaborar = collaborate.",
    "Work"
  ],
  [
    "pt-b2-207",
    "A transparência na comunicação evita ruídos desnecessários entre equipes.",
    "ruídos",
    "Transparency in communication avoids unnecessary noise/misunderstandings between teams.",
    "Ruído = noise/static.",
    "Work"
  ],
  [
    "pt-b2-208",
    "Definir indicadores claros facilita avaliar o impacto real de cada ação.",
    "indicadores",
    "Defining clear indicators makes it easier to assess each action's real impact.",
    "Indicador = indicator/metric.",
    "Work"
  ],
  [
    "pt-b2-209",
    "O equilíbrio entre vida pessoal e trabalho sustenta a criatividade a longo prazo.",
    "equilíbrio",
    "Work-life balance sustains creativity over the long term.",
    "Equilíbrio = balance.",
    "Work"
  ],
  [
    "pt-b2-210",
    "Feedback construtivo foca em comportamentos concretos, não em rótulos.",
    "rótulos",
    "Constructive feedback focuses on concrete behaviors, not labels.",
    "Rótulo = label.",
    "Work"
  ],
  [
    "pt-b2-211",
    "A diversidade de perspectivas fortalece a qualidade das decisões estratégicas.",
    "perspectivas",
    "Diversity of perspectives strengthens the quality of strategic decisions.",
    "Perspectiva = perspective.",
    "Work"
  ],
  [
    "pt-b2-212",
    "O museu promoveu uma retrospectiva emocionante da fotografia modernista.",
    "retrospectiva",
    "The museum held a moving retrospective of modernist photography.",
    "Retrospectiva = retrospective.",
    "Culture"
  ],
  [
    "pt-b2-213",
    "O cinema independente português conquista prêmios constantes na Europa.",
    "conquista",
    "Independent Portuguese cinema consistently wins awards in Europe.",
    "Conquistar = win/conquer.",
    "Culture"
  ],
  [
    "pt-b2-214",
    "A música instrumental brasileira dialoga com o jazz, o choro e o clássico.",
    "choro",
    "Brazilian instrumental music dialogues with jazz, choro, and classical.",
    "Choro = iconic Brazilian instrumental genre.",
    "Culture"
  ],
  [
    "pt-b2-215",
    "O patrimônio arquitetônico exige conservação contínua e uso vivo pela cidade.",
    "patrimônio",
    "Architectural heritage requires ongoing conservation and living use by the city.",
    "Patrimônio = heritage.",
    "Culture"
  ],
  [
    "pt-b2-216",
    "Feiras literárias aproximam autores emergentes de novos públicos leitores.",
    "emergentes",
    "Literary fairs bring emerging authors closer to new reading audiences.",
    "Emergente = emerging.",
    "Culture"
  ],
  [
    "pt-b2-217",
    "A tradução literária exige sensibilidade tanto para o sentido quanto para o ritmo.",
    "sensibilidade",
    "Literary translation demands sensitivity both to meaning and to rhythm.",
    "Tradução = translation.",
    "Culture"
  ],
  [
    "pt-b2-218",
    "O teatro de rua devolve a praça pública à imaginação coletiva.",
    "coletiva",
    "Street theater gives the public square back to the collective imagination.",
    "Coletivo/a = collective.",
    "Culture"
  ],
  [
    "pt-b2-219",
    "A culinária regional preserva histórias de migração, clima e território.",
    "migração",
    "Regional cuisine preserves stories of migration, climate, and territory.",
    "Migração = migration.",
    "Culture"
  ],
  [
    "pt-b2-220",
    "Um bom argumento reconhece objeções legítimas antes de refutá-las.",
    "objeções",
    "A good argument acknowledges legitimate objections before refuting them.",
    "Objeção → objeções.",
    "Persuasion"
  ],
  [
    "pt-b2-221",
    "Convém distinguir fatos verificáveis de opiniões meramente especulativas.",
    "verificáveis",
    "It is advisable to distinguish verifiable facts from merely speculative opinions.",
    "Verificável → verificáveis.",
    "Persuasion"
  ],
  [
    "pt-b2-222",
    "Os dados sugerem uma melhora gradual, embora persistam desigualdades.",
    "persistam",
    "The data suggest a gradual improvement, although inequalities persist.",
    "Embora + subjunctive.",
    "Persuasion"
  ],
  [
    "pt-b2-223",
    "A síntese final deve retomar a tese sem repetir mecanicamente a introdução.",
    "síntese",
    "The final synthesis should revisit the thesis without mechanically repeating the intro.",
    "Síntese = synthesis.",
    "Persuasion"
  ],
  [
    "pt-b2-224",
    "A clareza na exposição revela domínio genuíno do tema debatido.",
    "exposição",
    "Clarity in presentation reveals genuine mastery of the topic debated.",
    "Exposição = exposition/presentation/exhibit.",
    "Persuasion"
  ],
  [
    "pt-b2-225",
    "O debate público enriquece-se quando substituímos slogans por evidências.",
    "evidências",
    "Public debate is enriched when we replace slogans with evidence.",
    "Evidência = evidence.",
    "Persuasion"
  ],
  [
    "pt-b2-226",
    "Ouvir atentamente o interlocutor é o primeiro passo de qualquer negociação.",
    "interlocutor",
    "Listening attentively to the other speaker is the first step of any negotiation.",
    "Interlocutor = conversation partner.",
    "Persuasion"
  ],
  [
    "pt-b2-227",
    "A credibilidade de uma instituição constrói-se com coerência ao longo de anos.",
    "coerência",
    "An institution's credibility is built with consistency over years.",
    "Coerência = consistency/coherence.",
    "Persuasion"
  ],
  [
    "pt-b2-228",
    "Precisamos equilibrar urgência operacional com visão estratégica de futuro.",
    "urgência",
    "We need to balance operational urgency with long-term strategic vision.",
    "Urgência = urgency.",
    "Work"
  ],
  [
    "pt-b2-229",
    "O projeto piloto validou a hipótese antes da expansão para outras regiões.",
    "piloto",
    "The pilot project validated the hypothesis before expanding to other regions.",
    "Projeto piloto = pilot project.",
    "Work"
  ],
  [
    "pt-b2-230",
    "A curadoria cuidadosa transforma excesso de informação em conhecimento útil.",
    "curadoria",
    "Careful curation transforms information overload into useful knowledge.",
    "Curadoria = curation.",
    "Society"
  ],
  [
    "pt-b2-231",
    "O hábito da leitura crítica protege contra simplificações apressadas.",
    "apressadas",
    "The habit of critical reading protects against hasty oversimplifications.",
    "Apressado/a = hasty/rushed.",
    "Persuasion"
  ],
  [
    "pt-b2-232",
    "A pesquisa clínica segue protocolos éticos rigorosos em todas as fases.",
    "protocolos",
    "Clinical research follows strict ethical protocols in all phases.",
    "Protocolo = protocol.",
    "Science"
  ],
  [
    "pt-b2-233",
    "A vacinação em massa continua sendo um dos maiores triunfos da medicina moderna.",
    "triunfos",
    "Mass vaccination remains one of the greatest triumphs of modern medicine.",
    "Triunfo = triumph.",
    "Science"
  ],
  [
    "pt-b2-234",
    "A prevenção cardiovascular combina alimentação equilibrada, sono e movimento.",
    "prevenção",
    "Cardiovascular prevention combines balanced nutrition, sleep, and movement.",
    "Prevenção = prevention.",
    "Science"
  ],
  [
    "pt-b2-235",
    "O diagnóstico precoce aumenta significativamente as chances de recuperação plena.",
    "precoce",
    "Early diagnosis significantly increases the chances of full recovery.",
    "Precoce = early/premature.",
    "Science"
  ],
  [
    "pt-b2-236",
    "A cooperação científica internacional acelerou descobertas em astronomia.",
    "descobertas",
    "International scientific cooperation accelerated discoveries in astronomy.",
    "Descoberta = discovery.",
    "Science"
  ],
  [
    "pt-b2-237",
    "Telescópios modernos revelam exoplanetas a dezenas de anos-luz da Terra.",
    "exoplanetas",
    "Modern telescopes reveal exoplanets dozens of light-years from Earth.",
    "Anos-luz = light-years.",
    "Science"
  ],
  [
    "pt-b2-238",
    "A oceanografia mapeia ecossistemas abissais até recentemente desconhecidos.",
    "abissais",
    "Oceanography maps deep-sea ecosystems until recently unknown.",
    "Abissal → abissais.",
    "Science"
  ],
  [
    "pt-b2-239",
    "A arqueologia urbana descobre vestígios antigos sob obras de metrô.",
    "vestígios",
    "Urban archaeology uncovers ancient traces beneath subway construction.",
    "Vestígio = trace/remnant.",
    "Science"
  ],
  [
    "pt-b2-240",
    "A neurociência confirma que aprender idiomas fortalece a reserva cognitiva.",
    "reserva cognitiva",
    "Neuroscience confirms that learning languages strengthens cognitive reserve.",
    "Reserva cognitiva = cognitive reserve.",
    "Science"
  ],
  [
    "pt-b2-241",
    "O bilinguismo treina o cérebro para alternar sistemas simbólicos com agilidade.",
    "agilidade",
    "Bilingualism trains the brain to switch symbolic systems with agility.",
    "Agilidade = agility.",
    "Science"
  ],
  [
    "pt-b2-242",
    "A empatia intercultural começa quando abandonamos estereótipos prontos.",
    "estereótipos",
    "Intercultural empathy begins when we let go of ready-made stereotypes.",
    "Estereótipo = stereotype.",
    "Society"
  ],
  [
    "pt-b2-243",
    "Cada viagem atenta desfaz preconceitos e multiplica perguntas boas.",
    "preconceitos",
    "Every attentive journey undoes prejudices and multiplies good questions.",
    "Preconceito = prejudice.",
    "Society"
  ],
  [
    "pt-b2-244",
    "A hospitalidade lusófona transforma desconhecidos em convidados à mesa.",
    "desconhecidos",
    "Lusophone hospitality turns strangers into guests at the table.",
    "Desconhecido = stranger/unknown.",
    "Culture"
  ],
  [
    "pt-b2-245",
    "Dominar a língua no nível B2 permite debater ideias complexas com fluidez.",
    "fluidez",
    "Mastering the language at B2 lets you debate complex ideas with fluidity.",
    "Fluidez = fluidity.",
    "Learning"
  ],
  [
    "pt-b2-246",
    "A leitura de jornais de Lisboa e São Paulo amplia a compreensão cultural.",
    "jornais",
    "Reading newspapers from Lisbon and São Paulo broadens cultural understanding.",
    "Jornal → jornais.",
    "Learning"
  ],
  [
    "pt-b2-247",
    "A escrita revisada em voz alta revela imediatamente frases truncadas.",
    "truncadas",
    "Writing reviewed aloud immediately reveals clunky/choppy sentences.",
    "Truncado/a = choppy/truncated.",
    "Learning"
  ],
  [
    "pt-b2-248",
    "O domínio da crase e da regência eleva imediatamente a qualidade do texto.",
    "eleva",
    "Mastery of crase and verb regência immediately elevates writing quality.",
    "Elevar = elevate.",
    "Learning"
  ],
  [
    "pt-b2-249",
    "Com vocabulário B2 consolidado, você está pronto para a precisão do nível C1.",
    "consolidado",
    "With B2 vocabulary consolidated, you are ready for C1 precision.",
    "Consolidado = consolidated.",
    "Learning"
  ],
  [
    "pt-b2-250",
    "Cada conversa profunda em português reforça a confiança para novos desafios.",
    "desafios",
    "Every deep conversation in Portuguese reinforces confidence for new challenges.",
    "Desafio = challenge.",
    "Learning"
  ]
];

export const ptDeckB2Extra: DeckCard[] = mapPtDeck('B2', 'top-3000', ROWS);

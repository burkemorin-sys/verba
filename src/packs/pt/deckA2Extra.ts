import { DeckCard } from '../../types';
import { mapPtDeck, PtDeckTuple } from './deck';

const ROWS: PtDeckTuple[] = [
  [
    "pt-a2-1",
    "Ontem eu visitei o Jardim Botânico do Rio.",
    "visitei",
    "Yesterday I visited the Botanical Garden of Rio.",
    "Regular -ar 1sg preterite: -ei.",
    "Perfeito"
  ],
  [
    "pt-a2-2",
    "Na semana passada compramos café moído na hora.",
    "compramos",
    "Last week we bought freshly ground coffee.",
    "Regular -ar 1pl preterite.",
    "Perfeito"
  ],
  [
    "pt-a2-3",
    "Ela terminou o relatório antes do prazo combinado.",
    "terminou",
    "She finished the report before the agreed deadline.",
    "Regular -ar 3sg preterite: -ou.",
    "Perfeito"
  ],
  [
    "pt-a2-4",
    "Eles viajaram de trem de Lisboa até o Porto.",
    "viajaram",
    "They traveled by train from Lisbon to Porto.",
    "Regular -ar 3pl preterite: -aram.",
    "Perfeito"
  ],
  [
    "pt-a2-5",
    "Eu comi moqueca capixaba pela primeira vez ontem.",
    "comi",
    "I ate Espírito Santo moqueca for the first time yesterday.",
    "Regular -er 1sg preterite: -i.",
    "Perfeito"
  ],
  [
    "pt-a2-6",
    "Você recebeu o pacote que enviei na terça?",
    "recebeu",
    "Did you receive the package I sent on Tuesday?",
    "Regular -er 3sg preterite: -eu.",
    "Perfeito"
  ],
  [
    "pt-a2-7",
    "Nós bebemos suco de caju gelado na praia.",
    "bebemos",
    "We drank ice-cold cashew juice at the beach.",
    "Regular -er 1pl preterite.",
    "Perfeito"
  ],
  [
    "pt-a2-8",
    "Os convidados comeram todo o bolo de chocolate.",
    "comeram",
    "The guests ate the entire chocolate cake.",
    "Regular -er 3pl preterite.",
    "Perfeito"
  ],
  [
    "pt-a2-9",
    "Eu abri as janelas para ventilar o apartamento.",
    "abri",
    "I opened the windows to air out the apartment.",
    "Regular -ir 1sg preterite: -i.",
    "Perfeito"
  ],
  [
    "pt-a2-10",
    "O avião partiu pontualmente às seis da manhã.",
    "partiu",
    "The plane departed punctually at six in the morning.",
    "Regular -ir 3sg preterite: -iu.",
    "Perfeito"
  ],
  [
    "pt-a2-11",
    "Nós assistimos a um documentário sobre a Amazônia.",
    "assistimos",
    "We watched a documentary about the Amazon.",
    "Assistir a = to watch.",
    "Perfeito"
  ],
  [
    "pt-a2-12",
    "Eles decidiram morar mais perto do litoral.",
    "decidiram",
    "They decided to live closer to the coast.",
    "Regular -ir 3pl preterite.",
    "Perfeito"
  ],
  [
    "pt-a2-13",
    "Ontem eu fui ao teatro com minha irmã.",
    "fui",
    "Yesterday I went to the theater with my sister.",
    "Irregular preterite of ir: fui.",
    "Perfeito"
  ],
  [
    "pt-a2-14",
    "A viagem para o Jalapão foi inesquecível.",
    "foi",
    "The trip to Jalapão was unforgettable.",
    "Ser and ir share perfeito forms.",
    "Perfeito"
  ],
  [
    "pt-a2-15",
    "Nós fomos caminhar na serra logo cedo.",
    "fomos",
    "We went walking in the mountains early.",
    "Preterite 1pl of ir: fomos.",
    "Perfeito"
  ],
  [
    "pt-a2-16",
    "Meus pais foram a Sintra no verão passado.",
    "foram",
    "My parents went to Sintra last summer.",
    "Preterite 3pl of ir: foram.",
    "Perfeito"
  ],
  [
    "pt-a2-17",
    "Eu tive uma conversa excelente com o diretor.",
    "tive",
    "I had an excellent conversation with the director.",
    "Ter (eu, perfeito) = tive.",
    "Perfeito"
  ],
  [
    "pt-a2-18",
    "Ela teve sorte e conseguiu o último assento.",
    "teve",
    "She was lucky and got the last seat.",
    "Ter (3sg, perfeito) = teve.",
    "Perfeito"
  ],
  [
    "pt-a2-19",
    "Nós tivemos de esperar vinte minutos na fila.",
    "tivemos",
    "We had to wait twenty minutes in line.",
    "Ter de + inf. = have to.",
    "Perfeito"
  ],
  [
    "pt-a2-20",
    "Eles tiveram dificuldades para encontrar o endereço.",
    "tiveram",
    "They had trouble finding the address.",
    "Ter (3pl, perfeito) = tiveram.",
    "Perfeito"
  ],
  [
    "pt-a2-21",
    "Eu fiz um curso intensivo de culinária baiana.",
    "fiz",
    "I took an intensive course in Bahian cooking.",
    "Fazer (eu, perfeito) = fiz.",
    "Perfeito"
  ],
  [
    "pt-a2-22",
    "O arquiteto fez um projeto luminoso e amplo.",
    "fez",
    "The architect made a bright and spacious design.",
    "Fazer (3sg, perfeito) = fez.",
    "Perfeito"
  ],
  [
    "pt-a2-23",
    "Nós fizemos amizade com os donos da pousada.",
    "fizemos",
    "We made friends with the guesthouse owners.",
    "Fazer (nós, perfeito) = fizemos.",
    "Perfeito"
  ],
  [
    "pt-a2-24",
    "As crianças fizeram castelos enormes na areia.",
    "fizeram",
    "The children built huge castles in the sand.",
    "Fazer (eles, perfeito) = fizeram.",
    "Perfeito"
  ],
  [
    "pt-a2-25",
    "Eu disse a verdade sem hesitar um segundo.",
    "disse",
    "I told the truth without hesitating a second.",
    "Dizer (eu/3sg, perfeito) = disse.",
    "Perfeito"
  ],
  [
    "pt-a2-26",
    "Eles disseram que o museu fecha às segundas.",
    "disseram",
    "They said that the museum closes on Mondays.",
    "Dizer (3pl, perfeito) = disseram.",
    "Perfeito"
  ],
  [
    "pt-a2-27",
    "Infelizmente não pude comparecer à cerimônia.",
    "pude",
    "Unfortunately I could not attend the ceremony.",
    "Poder (eu, perfeito) = pude.",
    "Perfeito"
  ],
  [
    "pt-a2-28",
    "Ela não pôde responder porque estava em voo.",
    "pôde",
    "She could not reply because she was on a flight.",
    "Circumflex distinguishes pôde (past) from pode (present).",
    "Perfeito"
  ],
  [
    "pt-a2-29",
    "Nós pudemos observar baleias perto da costa.",
    "pudemos",
    "We were able to watch whales near the coast.",
    "Poder (nós, perfeito) = pudemos.",
    "Perfeito"
  ],
  [
    "pt-a2-30",
    "Eu vim de metrô para evitar o engarrafamento.",
    "vim",
    "I came by subway to avoid the traffic jam.",
    "Vir (eu, perfeito) = vim.",
    "Perfeito"
  ],
  [
    "pt-a2-31",
    "Meu primo veio de Recife passar o feriado.",
    "veio",
    "My cousin came from Recife to spend the holiday.",
    "Vir (3sg, perfeito) = veio.",
    "Perfeito"
  ],
  [
    "pt-a2-32",
    "Eles vieram trazendo doces caseiros e flores.",
    "vieram",
    "They came bringing homemade sweets and flowers.",
    "Vir (3pl, perfeito) = vieram.",
    "Perfeito"
  ],
  [
    "pt-a2-33",
    "Eu pus os documentos importantes na pasta azul.",
    "pus",
    "I put the important documents in the blue folder.",
    "Pôr (eu, perfeito) = pus.",
    "Perfeito"
  ],
  [
    "pt-a2-34",
    "Ela pôs um pouco de sal marinho no molho.",
    "pôs",
    "She put a bit of sea salt into the sauce.",
    "Pôr (3sg, perfeito) = pôs.",
    "Perfeito"
  ],
  [
    "pt-a2-35",
    "Eu trouxe um presente artesanal de Minas Gerais.",
    "trouxe",
    "I brought a handmade gift from Minas Gerais.",
    "Trazer (eu/3sg, perfeito) = trouxe.",
    "Perfeito"
  ],
  [
    "pt-a2-36",
    "Eles trouxeram violões para animar o encontro.",
    "trouxeram",
    "They brought guitars to liven up the gathering.",
    "Trazer (3pl, perfeito) = trouxeram.",
    "Perfeito"
  ],
  [
    "pt-a2-37",
    "Eu quis experimentar o prato típico da região.",
    "quis",
    "I wanted to try the typical dish of the region.",
    "Querer (eu/3sg, perfeito) = quis.",
    "Perfeito"
  ],
  [
    "pt-a2-38",
    "Ele não quis aceitar nenhum pagamento pela ajuda.",
    "quis",
    "He refused to accept any payment for the help.",
    "Não quis = refused / did not want.",
    "Perfeito"
  ],
  [
    "pt-a2-39",
    "Soube da mudança de horário só ontem à noite.",
    "Soube",
    "I found out about the schedule change only last night.",
    "Saber in perfeito = found out.",
    "Perfeito"
  ],
  [
    "pt-a2-40",
    "Nós soubemos que a exposição foi prorrogada.",
    "soubemos",
    "We learned that the exhibition was extended.",
    "Saber (nós, perfeito) = soubemos.",
    "Perfeito"
  ],
  [
    "pt-a2-41",
    "Eu vi um tucano colorido na árvore do quintal.",
    "vi",
    "I saw a colorful toucan in the backyard tree.",
    "Ver (eu, perfeito) = vi.",
    "Perfeito"
  ],
  [
    "pt-a2-42",
    "Ela viu o pôr do sol do mirante da igreja.",
    "viu",
    "She saw the sunset from the church overlook.",
    "Ver (3sg, perfeito) = viu.",
    "Perfeito"
  ],
  [
    "pt-a2-43",
    "Nós vimos golfinhos nadando junto ao barco.",
    "vimos",
    "We saw dolphins swimming alongside the boat.",
    "Ver (nós, perfeito) = vimos.",
    "Perfeito"
  ],
  [
    "pt-a2-44",
    "Eu dei o meu endereço novo ao carteiro.",
    "dei",
    "I gave my new address to the mail carrier.",
    "Dar (eu, perfeito) = dei.",
    "Perfeito"
  ],
  [
    "pt-a2-45",
    "O concerto deu início às celebrações de verão.",
    "deu",
    "The concert kicked off the summer celebrations.",
    "Dar (3sg, perfeito) = deu.",
    "Perfeito"
  ],
  [
    "pt-a2-46",
    "Eu estive em Coimbra durante três dias chuvosos.",
    "estive",
    "I was in Coimbra for three rainy days.",
    "Estar (eu, perfeito) = estive.",
    "Perfeito"
  ],
  [
    "pt-a2-47",
    "Ele esteve ocupado a semana inteira no laboratório.",
    "esteve",
    "He was busy the entire week in the lab.",
    "Estar (3sg, perfeito) = esteve.",
    "Perfeito"
  ],
  [
    "pt-a2-48",
    "Eu cheguei ao aeroporto duas horas antes do embarque.",
    "cheguei",
    "I arrived at the airport two hours before boarding.",
    "-gar verb spelling change: g→gu before e.",
    "Perfeito"
  ],
  [
    "pt-a2-49",
    "Eu comecei a ler romances em português este ano.",
    "comecei",
    "I started reading novels in Portuguese this year.",
    "-çar verb spelling change: ç→c before e.",
    "Perfeito"
  ],
  [
    "pt-a2-50",
    "Eu fiquei impressionado com a acústica da sala.",
    "fiquei",
    "I was impressed by the acoustics of the hall.",
    "-car verb spelling change: c→qu before e.",
    "Perfeito"
  ],
  [
    "pt-a2-51",
    "Conheci minha melhor amiga numa aula de cerâmica.",
    "Conheci",
    "I met my best friend in a pottery class.",
    "Conhecer in perfeito = met for the first time.",
    "Perfeito"
  ],
  [
    "pt-a2-52",
    "Ele perdeu a carteira no ônibus, mas a recuperou.",
    "perdeu",
    "He lost his wallet on the bus, but recovered it.",
    "Perder (3sg, perfeito) = perdeu.",
    "Perfeito"
  ],
  [
    "pt-a2-53",
    "Nós pagamos o jantar e deixamos boa gorjeta.",
    "gorjeta",
    "We paid for dinner and left a good tip.",
    "Gorjeta = tip.",
    "Perfeito"
  ],
  [
    "pt-a2-54",
    "Ela escolheu um vestido leve para a festa.",
    "escolheu",
    "She chose a light dress for the party.",
    "Escolher (3sg, perfeito) = escolheu.",
    "Perfeito"
  ],
  [
    "pt-a2-55",
    "O fotógrafo captou o instante exato do salto.",
    "captou",
    "The photographer captured the exact moment of the leap.",
    "Captar = to capture.",
    "Perfeito"
  ],
  [
    "pt-a2-56",
    "Eu li dois artigos inteiros durante o voo.",
    "li",
    "I read two whole articles during the flight.",
    "Ler (eu, perfeito) = li.",
    "Perfeito"
  ],
  [
    "pt-a2-57",
    "Ela leu a carta em silêncio e sorriu.",
    "leu",
    "She read the letter in silence and smiled.",
    "Ler (3sg, perfeito) = leu.",
    "Perfeito"
  ],
  [
    "pt-a2-58",
    "Nós ouvimos a notícia pelo rádio do carro.",
    "ouvimos",
    "We heard the news on the car radio.",
    "Ouvir (nós, perfeito) = ouvimos.",
    "Perfeito"
  ],
  [
    "pt-a2-59",
    "Eu pedi licença e saí da sala discretamente.",
    "pedi",
    "I asked to be excused and left the room discreetly.",
    "Pedir (eu, perfeito) = pedi.",
    "Perfeito"
  ],
  [
    "pt-a2-60",
    "O cachorro dormiu o caminho inteiro de volta.",
    "dormiu",
    "The dog slept the entire way back.",
    "Dormir (3sg, perfeito) = dormiu.",
    "Perfeito"
  ],
  [
    "pt-a2-61",
    "Quando eu era criança, brincava na rua até escurecer.",
    "era",
    "When I was a child, I used to play in the street until dark.",
    "Ser (imperfeito) = era.",
    "Imperfeito"
  ],
  [
    "pt-a2-62",
    "Antigamente nós morávamos numa casa com quintal grande.",
    "morávamos",
    "In the past we lived in a house with a big backyard.",
    "-ar imperfeito 1pl: -ávamos.",
    "Imperfeito"
  ],
  [
    "pt-a2-63",
    "Meu avô sempre contava histórias de pescadores.",
    "contava",
    "My grandfather always told fishermen's stories.",
    "Repeated past habit uses imperfeito.",
    "Imperfeito"
  ],
  [
    "pt-a2-64",
    "Naquela época as pessoas escreviam cartas à mão.",
    "escreviam",
    "Back then people used to write letters by hand.",
    "-er imperfeito 3pl: -iam.",
    "Imperfeito"
  ],
  [
    "pt-a2-65",
    "Nós tínhamos um rádio antigo na cozinha.",
    "tínhamos",
    "We had an old radio in the kitchen.",
    "Ter (nós, imperfeito) = tínhamos.",
    "Imperfeito"
  ],
  [
    "pt-a2-66",
    "Ela vinha nos visitar todos os fins de semana.",
    "vinha",
    "She used to come visit us every weekend.",
    "Vir (imperfeito) = vinha.",
    "Imperfeito"
  ],
  [
    "pt-a2-67",
    "Eles punham flores frescas na mesa todo domingo.",
    "punham",
    "They used to put fresh flowers on the table every Sunday.",
    "Pôr (3pl, imperfeito) = punham.",
    "Imperfeito"
  ],
  [
    "pt-a2-68",
    "Eram dez horas da noite quando a chuva parou.",
    "Eram",
    "It was ten at night when the rain stopped.",
    "Past clock time always uses imperfeito.",
    "Imperfeito"
  ],
  [
    "pt-a2-69",
    "Minha irmã tinha quinze anos quando aprendeu a dirigir.",
    "tinha",
    "My sister was fifteen years old when she learned to drive.",
    "Past age uses imperfeito (tinha).",
    "Imperfeito"
  ],
  [
    "pt-a2-70",
    "O céu estava estrelado e a brisa soprava suave.",
    "soprava",
    "The sky was starry and the breeze was blowing gently.",
    "Descriptive past backdrop uses imperfeito.",
    "Imperfeito"
  ],
  [
    "pt-a2-71",
    "Eu lia no sofá quando a campainha tocou.",
    "lia",
    "I was reading on the sofa when the doorbell rang.",
    "Interrupted ongoing action uses imperfeito.",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-72",
    "Nós jantávamos tranquilos quando faltou luz no bairro.",
    "jantávamos",
    "We were having dinner calmly when the neighborhood power went out.",
    "Background jantávamos + event faltou.",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-73",
    "Enquanto ela cozinhava, eu arrumava a mesa.",
    "cozinhava",
    "While she was cooking, I was setting the table.",
    "Simultaneous past actions use imperfeito.",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-74",
    "Chovia fino quando saímos do cinema.",
    "Chovia",
    "It was drizzling when we left the movie theater.",
    "Weather backdrop (chovia) + action (saímos).",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-75",
    "Ele dirigia devagar porque havia neblina na estrada.",
    "havia",
    "He was driving slowly because there was fog on the road.",
    "Havia = there was/were.",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-76",
    "Eu ia ligar para você, mas acabei encontrando-o aqui.",
    "ia",
    "I was going to call you, but ended up running into you here.",
    "Ia + inf. = was going to.",
    "Imperfeito"
  ],
  [
    "pt-a2-77",
    "Nós sabíamos o caminho de cor naquela cidade.",
    "sabíamos",
    "We knew the way by heart in that city.",
    "Saber (imperfeito) = knew (ongoing state).",
    "Imperfeito"
  ],
  [
    "pt-a2-78",
    "Eu queria agendar uma consulta para quarta-feira.",
    "queria",
    "I would like to schedule an appointment for Wednesday.",
    "Polite softening with imperfeito queria.",
    "Imperfeito"
  ],
  [
    "pt-a2-79",
    "Você podia me emprestar o carregador por um instante?",
    "podia",
    "Could you lend me the charger for a moment?",
    "Polite request with imperfeito podia.",
    "Imperfeito"
  ],
  [
    "pt-a2-80",
    "Antes de mudar para o exterior, eu trabalhava num banco.",
    "trabalhava",
    "Before moving abroad, I used to work at a bank.",
    "Past occupation uses imperfeito.",
    "Imperfeito"
  ],
  [
    "pt-a2-81",
    "Todos os verões íamos de carro até o litoral sul.",
    "íamos",
    "Every summer we used to drive to the south coast.",
    "Ir (nós, imperfeito) = íamos.",
    "Imperfeito"
  ],
  [
    "pt-a2-82",
    "A praça ficava lotada durante as festas juninas.",
    "ficava",
    "The square used to get packed during the June festivals.",
    "Festas juninas = traditional Brazilian June festivals.",
    "Imperfeito"
  ],
  [
    "pt-a2-83",
    "Ele parecia cansado, então ofereci um café forte.",
    "parecia",
    "He looked tired, so I offered a strong coffee.",
    "Appearance in the past uses imperfeito.",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-84",
    "A padaria cheirava a pão quente todas as manhãs.",
    "cheirava",
    "The bakery smelled of warm bread every morning.",
    "Cheirar a = to smell of.",
    "Imperfeito"
  ],
  [
    "pt-a2-85",
    "Quando entramos na sala, o professor já explicava o tema.",
    "explicava",
    "When we entered the room, the teacher was already explaining the topic.",
    "Ongoing background action.",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-86",
    "Eu não conhecia ninguém na festa até você chegar.",
    "conhecia",
    "I didn't know anyone at the party until you arrived.",
    "Ongoing state (conhecia) vs event.",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-87",
    "A estrada era sinuosa, mas a paisagem compensava tudo.",
    "sinuosa",
    "The road was winding, but the scenery made up for everything.",
    "Sinuoso/a = winding.",
    "Imperfeito"
  ],
  [
    "pt-a2-88",
    "Ela falava baixo para não acordar o bebê.",
    "baixo",
    "She was speaking softly so as not to wake the baby.",
    "Falar baixo = speak quietly.",
    "Imperfeito"
  ],
  [
    "pt-a2-89",
    "Nós costumávamos almoçar juntos toda sexta-feira.",
    "costumávamos",
    "We used to have lunch together every Friday.",
    "Costumar + inf. = to usually do.",
    "Imperfeito"
  ],
  [
    "pt-a2-90",
    "O relógio da torre batia meio-dia quando chegamos.",
    "batia",
    "The tower clock was striking noon when we arrived.",
    "Background action.",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-91",
    "Eu dormia profundamente quando o despertador tocou.",
    "dormia",
    "I was sleeping deeply when the alarm rang.",
    "Background dormia + event tocou.",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-92",
    "Eles corriam na praia enquanto o sol nascia.",
    "corriam",
    "They were running on the beach while the sun was rising.",
    "Parallel background actions.",
    "Imperfeito"
  ],
  [
    "pt-a2-93",
    "A música vinha da varanda do prédio vizinho.",
    "vinha",
    "The music was coming from the balcony of the next building.",
    "Vir (imperfeito) = vinha.",
    "Imperfeito"
  ],
  [
    "pt-a2-94",
    "Naquele restaurante o atendimento era sempre impecável.",
    "atendimento",
    "At that restaurant the service was always impeccable.",
    "Atendimento = customer service.",
    "Imperfeito"
  ],
  [
    "pt-a2-95",
    "Ele usava óculos redondos e chapéu de feltro.",
    "usava",
    "He used to wear round glasses and a felt hat.",
    "Usar = wear (clothes/glasses).",
    "Imperfeito"
  ],
  [
    "pt-a2-96",
    "Eu gostava de colecionar selos antigos na escola.",
    "colecionar",
    "I used to like collecting old stamps at school.",
    "Colecionar = to collect.",
    "Imperfeito"
  ],
  [
    "pt-a2-97",
    "As ondas batiam forte contra as pedras do cais.",
    "ondas",
    "The waves were crashing hard against the pier rocks.",
    "Onda = wave; cais = pier/quay.",
    "Imperfeito"
  ],
  [
    "pt-a2-98",
    "Ela lia poesia em voz alta todas as noites.",
    "poesia",
    "She used to read poetry aloud every night.",
    "Past routine.",
    "Imperfeito"
  ],
  [
    "pt-a2-99",
    "O trem passava pela ponte metálica ao entardecer.",
    "passava",
    "The train used to cross the metal bridge at dusk.",
    "Ao entardecer = at dusk.",
    "Imperfeito"
  ],
  [
    "pt-a2-100",
    "Nós preferíamos viajar fora da alta temporada.",
    "temporada",
    "We preferred traveling outside peak season.",
    "Alta temporada = high season.",
    "Imperfeito"
  ],
  [
    "pt-a2-101",
    "Meu cachorro latia sempre que ouvia o carteiro.",
    "latia",
    "My dog used to bark whenever he heard the mail carrier.",
    "Latir = to bark.",
    "Imperfeito"
  ],
  [
    "pt-a2-102",
    "A feira vendia temperos raros do Norte do país.",
    "temperos",
    "The market sold rare spices from the North of the country.",
    "Tempero = spice/seasoning.",
    "Imperfeito"
  ],
  [
    "pt-a2-103",
    "Eu pensava em mudar de emprego naquele ano.",
    "pensava",
    "I was thinking about changing jobs that year.",
    "Pensar em = think about.",
    "Imperfeito"
  ],
  [
    "pt-a2-104",
    "Ele caminhava devagar apoiado numa bengala de madeira.",
    "bengala",
    "He walked slowly leaning on a wooden cane.",
    "Bengala = walking cane.",
    "Imperfeito"
  ],
  [
    "pt-a2-105",
    "A biblioteca fechava mais cedo durante o verão.",
    "fechava",
    "The library used to close earlier during summer.",
    "Past schedule.",
    "Imperfeito"
  ],
  [
    "pt-a2-106",
    "Nós ouvíamos discos de vinil na sala de estar.",
    "vinil",
    "We used to listen to vinyl records in the living room.",
    "Sala de estar = living room.",
    "Imperfeito"
  ],
  [
    "pt-a2-107",
    "O mercado antigo tinha azulejos azuis na entrada.",
    "azulejos",
    "The old market had blue tiles at the entrance.",
    "Azulejo = glazed ceramic tile.",
    "Imperfeito"
  ],
  [
    "pt-a2-108",
    "Ela sorria com facilidade para todos os clientes.",
    "sorria",
    "She smiled easily at all the customers.",
    "Sorrir (imperfeito) = sorria.",
    "Imperfeito"
  ],
  [
    "pt-a2-109",
    "Quando abri a cortina, a neve cobria os telhados.",
    "telhados",
    "When I opened the curtain, snow covered the rooftops.",
    "Telhado = roof.",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-110",
    "Ele estudava medicina enquanto trabalhava na clínica.",
    "estudava",
    "He was studying medicine while working at the clinic.",
    "Simultaneous ongoing actions.",
    "Imperfeito"
  ],
  [
    "pt-a2-111",
    "Nós já estávamos na estação quando o aviso soou.",
    "aviso",
    "We were already at the station when the announcement sounded.",
    "Aviso = announcement/notice.",
    "Perfeito vs Imperfeito"
  ],
  [
    "pt-a2-112",
    "A criança segurava um balão vermelho na praça.",
    "balão",
    "The child was holding a red balloon in the square.",
    "Segurar = to hold.",
    "Imperfeito"
  ],
  [
    "pt-a2-113",
    "Eu sentia falta da brisa fresca do oceano.",
    "sentia falta",
    "I missed the cool ocean breeze.",
    "Sentir falta de = to miss.",
    "Imperfeito"
  ],
  [
    "pt-a2-114",
    "Eles cultivavam tomates e ervas numa pequena horta.",
    "horta",
    "They grew tomatoes and herbs in a small vegetable garden.",
    "Horta = vegetable garden.",
    "Imperfeito"
  ],
  [
    "pt-a2-115",
    "O guia explicava a história do castelo com entusiasmo.",
    "entusiasmo",
    "The guide was explaining the castle's history with enthusiasm.",
    "Background narrative.",
    "Imperfeito"
  ],
  [
    "pt-a2-116",
    "Comprei estas flores frescas para a minha mãe.",
    "para",
    "I bought these fresh flowers for my mother.",
    "Recipient takes para.",
    "Por vs Para"
  ],
  [
    "pt-a2-117",
    "Viajamos para Florianópolis no feriado prolongado.",
    "para",
    "We traveled to Florianópolis on the long holiday.",
    "Destination takes para.",
    "Por vs Para"
  ],
  [
    "pt-a2-118",
    "O projeto precisa ficar pronto para quinta-feira.",
    "para",
    "The project needs to be ready by Thursday.",
    "Deadline takes para.",
    "Por vs Para"
  ],
  [
    "pt-a2-119",
    "Estudo meia hora por dia para manter a fluência.",
    "para",
    "I study half an hour a day in order to keep fluency.",
    "Purpose takes para + inf.",
    "Por vs Para"
  ],
  [
    "pt-a2-120",
    "Para mim, o pão de queijo mineiro não tem igual.",
    "Para mim",
    "To me, Minas Gerais cheese bread has no equal.",
    "Personal opinion takes para mim.",
    "Por vs Para"
  ],
  [
    "pt-a2-121",
    "Agradecemos muito pela hospitalidade calorosa.",
    "pela",
    "We thank you very much for the warm hospitality.",
    "Cause/gratitude takes por (+ a = pela).",
    "Por vs Para"
  ],
  [
    "pt-a2-122",
    "Caminhamos pelo centro histórico durante duas horas.",
    "pelo",
    "We walked through the historic center for two hours.",
    "Route through takes por (+ o = pelo).",
    "Por vs Para"
  ],
  [
    "pt-a2-123",
    "Comprei essa jaqueta usada por oitenta reais.",
    "por",
    "I bought that secondhand jacket for eighty reais.",
    "Price/exchange takes por.",
    "Por vs Para"
  ],
  [
    "pt-a2-124",
    "O romance foi traduzido por uma escritora paulista.",
    "por",
    "The novel was translated by a writer from São Paulo.",
    "Passive agent takes por.",
    "Por vs Para"
  ],
  [
    "pt-a2-125",
    "Enviei os bilhetes digitais por correio eletrônico.",
    "por",
    "I sent the digital tickets by email.",
    "Channel/means takes por.",
    "Por vs Para"
  ],
  [
    "pt-a2-126",
    "Pelo menos conseguimos pegar o último barco.",
    "Pelo menos",
    "At least we managed to catch the last boat.",
    "Fixed idiom: pelo menos.",
    "Por vs Para"
  ],
  [
    "pt-a2-127",
    "Por favor, passe o sal que está perto de você.",
    "Por favor",
    "Please pass the salt that is near you.",
    "Fixed polite expression.",
    "Por vs Para"
  ],
  [
    "pt-a2-128",
    "Você me entende quando falo mais rápido?",
    "me",
    "Do you understand me when I speak faster?",
    "Direct object pronoun me.",
    "Pronouns"
  ],
  [
    "pt-a2-129",
    "Eles nos receberam com café quente e sorriso largo.",
    "nos",
    "They welcomed us with hot coffee and a wide smile.",
    "Object pronoun nos.",
    "Pronouns"
  ],
  [
    "pt-a2-130",
    "Comprei o jornal e vou lê-lo no trem.",
    "lê-lo",
    "I bought the newspaper and will read it on the train.",
    "Ler + o → lê-lo.",
    "Pronouns"
  ],
  [
    "pt-a2-131",
    "Fiz a reserva e preciso confirmá-la hoje.",
    "confirmá-la",
    "I made the reservation and need to confirm it today.",
    "Confirmar + a → confirmá-la.",
    "Pronouns"
  ],
  [
    "pt-a2-132",
    "Encontrei seus documentos e vou devolvê-los agora.",
    "devolvê-los",
    "I found your documents and will return them now.",
    "Devolver + os → devolvê-los.",
    "Pronouns"
  ],
  [
    "pt-a2-133",
    "Eu lhe expliquei o caminho com bastante clareza.",
    "lhe",
    "I explained the way to him/her/you very clearly.",
    "Indirect object pronoun lhe.",
    "Pronouns"
  ],
  [
    "pt-a2-134",
    "Este livro aqui na minha mão é excelente.",
    "Este",
    "This book here in my hand is excellent.",
    "Este = near speaker.",
    "Demonstratives"
  ],
  [
    "pt-a2-135",
    "Essa bolsa aí ao seu lado é de couro?",
    "Essa",
    "Is that bag there beside you made of leather?",
    "Essa = near listener.",
    "Demonstratives"
  ],
  [
    "pt-a2-136",
    "Aquele farol lá na ponta da ilha é antigo.",
    "Aquele",
    "That lighthouse way out on the tip of the island is old.",
    "Aquele = distant from both.",
    "Demonstratives"
  ],
  [
    "pt-a2-137",
    "Isto que você disse faz todo sentido agora.",
    "Isto",
    "This thing you said makes complete sense now.",
    "Neuter demonstrative isto.",
    "Demonstratives"
  ],
  [
    "pt-a2-138",
    "Isso aconteceu há muitos anos na minha cidade.",
    "Isso",
    "That happened many years ago in my city.",
    "Neuter demonstrative isso.",
    "Demonstratives"
  ],
  [
    "pt-a2-139",
    "Aquilo lá no horizonte parece um navio cargueiro.",
    "Aquilo",
    "That thing over on the horizon looks like a cargo ship.",
    "Neuter demonstrative aquilo.",
    "Demonstratives"
  ],
  [
    "pt-a2-140",
    "Neste bairro há padarias abertas desde as seis.",
    "Neste",
    "In this neighborhood there are bakeries open since six.",
    "em + este = neste.",
    "Demonstratives"
  ],
  [
    "pt-a2-141",
    "Nesse restaurante servem peixe assado na folha de bananeira.",
    "Nesse",
    "In that restaurant they serve fish roasted in banana leaf.",
    "em + esse = nesse.",
    "Demonstratives"
  ],
  [
    "pt-a2-142",
    "Naquele verão conhecemos todas as praias da região.",
    "Naquele",
    "That summer we got to know all the beaches in the region.",
    "em + aquele = naquele.",
    "Demonstratives"
  ],
  [
    "pt-a2-143",
    "Gosto muito deste clima ameno da primavera.",
    "deste",
    "I really like this mild spring weather.",
    "de + este = deste.",
    "Demonstratives"
  ],
  [
    "pt-a2-144",
    "Não me esqueço daquela tarde chuvosa em Sintra.",
    "daquela",
    "I never forget that rainy afternoon in Sintra.",
    "de + aquela = daquela.",
    "Demonstratives"
  ],
  [
    "pt-a2-145",
    "O verão no Rio é mais úmido do que em Lisboa.",
    "mais úmido do que",
    "Summer in Rio is more humid than in Lisbon.",
    "Comparative of superiority.",
    "Comparatives"
  ],
  [
    "pt-a2-146",
    "Esta estrada nova é muito melhor do que a antiga.",
    "melhor",
    "This new highway is much better than the old one.",
    "Irregular comparative of bom.",
    "Comparatives"
  ],
  [
    "pt-a2-147",
    "O trânsito hoje está pior do que ontem à tarde.",
    "pior",
    "Traffic today is worse than yesterday afternoon.",
    "Irregular comparative of mau/ruim.",
    "Comparatives"
  ],
  [
    "pt-a2-148",
    "O Brasil é maior do que muitos países europeus juntos.",
    "maior",
    "Brazil is bigger than many European countries combined.",
    "Irregular comparative of grande.",
    "Comparatives"
  ],
  [
    "pt-a2-149",
    "Este quarto é menor, porém mais silencioso.",
    "menor",
    "This room is smaller, yet quieter.",
    "Irregular comparative of pequeno.",
    "Comparatives"
  ],
  [
    "pt-a2-150",
    "O café da Colômbia é tão aromático quanto o do Brasil.",
    "tão",
    "Colombian coffee is as aromatic as Brazilian coffee.",
    "Equality: tão + adj + quanto.",
    "Comparatives"
  ],
  [
    "pt-a2-151",
    "A apresentação da orquestra foi lindíssima!",
    "lindíssima",
    "The orchestra's performance was utterly gorgeous!",
    "Absolute superlative -íssimo/a.",
    "Comparatives"
  ],
  [
    "pt-a2-152",
    "Esse exercício de gramática ficou facílimo agora.",
    "facílimo",
    "This grammar exercise became super easy now.",
    "Fácil → facílimo.",
    "Comparatives"
  ],
  [
    "pt-a2-153",
    "O atendimento naquela clínica é rapidíssimo.",
    "rapidíssimo",
    "Service at that clinic is lightning-fast.",
    "Rápido → rapidíssimo.",
    "Comparatives"
  ],
  [
    "pt-a2-154",
    "Você sabe tocar algum instrumento musical?",
    "sabe",
    "Do you know how to play any musical instrument?",
    "Saber + inf. = know how to.",
    "Saber vs Conhecer"
  ],
  [
    "pt-a2-155",
    "Eu não sei onde deixei as chaves de casa.",
    "sei",
    "I don't know where I left the house keys.",
    "Saber (eu) = sei (fact/info).",
    "Saber vs Conhecer"
  ],
  [
    "pt-a2-156",
    "Você conhece as praias de Pernambuco?",
    "conhece",
    "Are you familiar with the beaches of Pernambuco?",
    "Conhecer = be familiar with places.",
    "Saber vs Conhecer"
  ],
  [
    "pt-a2-157",
    "Nós conhecemos um excelente restaurante japonês aqui perto.",
    "conhecemos",
    "We know an excellent Japanese restaurant nearby.",
    "Conhecer for places/people.",
    "Saber vs Conhecer"
  ],
  [
    "pt-a2-158",
    "Vou perguntar ao motorista qual é a nossa parada.",
    "perguntar",
    "I am going to ask the driver which stop is ours.",
    "Perguntar = ask a question.",
    "Pedir vs Perguntar"
  ],
  [
    "pt-a2-159",
    "Vou pedir uma salada verde e uma água tônica.",
    "pedir",
    "I am going to order a green salad and a tonic water.",
    "Pedir = ask for / order.",
    "Pedir vs Perguntar"
  ],
  [
    "pt-a2-160",
    "Entre e fique completamente à vontade!",
    "fique",
    "Come in and make yourself completely at home!",
    "Você imperative of ficar: fique.",
    "Imperative"
  ],
  [
    "pt-a2-161",
    "Fale um pouco mais alto, por favor, há muito vento.",
    "Fale",
    "Speak a little louder, please, there is a lot of wind.",
    "Imperative of falar: fale.",
    "Imperative"
  ],
  [
    "pt-a2-162",
    "Abra a janela para entrar ar fresco.",
    "Abra",
    "Open the window to let fresh air in.",
    "Imperative of abrir: abra.",
    "Imperative"
  ],
  [
    "pt-a2-163",
    "Não esqueça de levar o documento com foto.",
    "esqueça",
    "Don't forget to bring your photo ID.",
    "Negative imperative: não esqueça.",
    "Imperative"
  ],
  [
    "pt-a2-164",
    "Espere um segundo enquanto procuro a chave.",
    "Espere",
    "Wait a second while I look for the key.",
    "Imperative of esperar: espere.",
    "Imperative"
  ],
  [
    "pt-a2-165",
    "Venha conhecer a nossa casa nova no sábado!",
    "Venha",
    "Come see our new house on Saturday!",
    "Irregular imperative of vir: venha.",
    "Imperative"
  ],
  [
    "pt-a2-166",
    "Faça o exercício com calma e revise no final.",
    "Faça",
    "Do the exercise calmly and review at the end.",
    "Irregular imperative of fazer: faça.",
    "Imperative"
  ],
  [
    "pt-a2-167",
    "Diga a ela que chegaremos em dez minutos.",
    "Diga",
    "Tell her that we will arrive in ten minutes.",
    "Irregular imperative of dizer: diga.",
    "Imperative"
  ],
  [
    "pt-a2-168",
    "Seja paciente, aprender leva tempo e constância.",
    "Seja",
    "Be patient, learning takes time and consistency.",
    "Irregular imperative of ser: seja.",
    "Imperative"
  ],
  [
    "pt-a2-169",
    "Não se preocupe, tudo vai dar certo hoje.",
    "preocupe",
    "Don't worry, everything is going to work out today.",
    "Negative reflexive imperative.",
    "Imperative"
  ],
  [
    "pt-a2-170",
    "Traga um agasalho porque vai esfriar à noite.",
    "Traga",
    "Bring a sweater/jacket because it's going to get chilly at night.",
    "Irregular imperative of trazer: traga.",
    "Imperative"
  ],
  [
    "pt-a2-171",
    "Olhe que vista incrível temos desta sacada!",
    "Olhe",
    "Look what an incredible view we have from this balcony!",
    "Imperative of olhar: olhe.",
    "Imperative"
  ],
  [
    "pt-a2-172",
    "Estou preparando o jantar enquanto ouço samba.",
    "preparando",
    "I am preparing dinner while listening to samba.",
    "Estar + gerund (BR progressive).",
    "Progressive"
  ],
  [
    "pt-a2-173",
    "Eles estão construindo uma ciclovia nova no parque.",
    "construindo",
    "They are building a new bike path in the park.",
    "Construir → construindo.",
    "Progressive"
  ],
  [
    "pt-a2-174",
    "Nós estamos planejando uma viagem de carro pelo sul.",
    "planejando",
    "We are planning a road trip through the south.",
    "Planejar → planejando.",
    "Progressive"
  ],
  [
    "pt-a2-175",
    "Ela está escrevendo um artigo sobre arquitetura moderna.",
    "escrevendo",
    "She is writing an article about modern architecture.",
    "Escrever → escrevendo.",
    "Progressive"
  ],
  [
    "pt-a2-176",
    "O bebê está dormindo tranquilo no berço.",
    "dormindo",
    "The baby is sleeping peacefully in the crib.",
    "Dormir → dormindo.",
    "Progressive"
  ],
  [
    "pt-a2-177",
    "Em Portugal dizemos \"estou a trabalhar em casa\".",
    "a trabalhar",
    "In Portugal we say \"I am working from home\".",
    "PT-PT progressive: estar a + inf.",
    "Dialect"
  ],
  [
    "pt-a2-178",
    "Estou com febre baixa e dor no corpo todo.",
    "febre",
    "I have a low fever and body aches all over.",
    "Estar com febre = have a fever.",
    "Health"
  ],
  [
    "pt-a2-179",
    "Tomei um comprimido para aliviar a enxaqueca.",
    "enxaqueca",
    "I took a pill to relieve the migraine.",
    "Enxaqueca = migraine.",
    "Health"
  ],
  [
    "pt-a2-180",
    "O farmacêutico explicou a dosagem correta do xarope.",
    "xarope",
    "The pharmacist explained the right dosage of the syrup.",
    "Xarope = cough syrup.",
    "Health"
  ],
  [
    "pt-a2-181",
    "Preciso marcar uma consulta com o oftalmologista.",
    "oftalmologista",
    "I need to book an appointment with the eye doctor.",
    "Marcar consulta = book an appointment.",
    "Health"
  ],
  [
    "pt-a2-182",
    "Ele torceu o tornozelo jogando futebol no sábado.",
    "tornozelo",
    "He sprained his ankle playing soccer on Saturday.",
    "Torcer o tornozelo = sprain ankle.",
    "Health"
  ],
  [
    "pt-a2-183",
    "A enfermeira mediu a pressão arterial com cuidado.",
    "pressão",
    "The nurse measured the blood pressure carefully.",
    "Pressão arterial = blood pressure.",
    "Health"
  ],
  [
    "pt-a2-184",
    "Tenho alergia a pólen durante a primavera.",
    "alergia",
    "I have a pollen allergy during spring.",
    "Alergia a = allergic to.",
    "Health"
  ],
  [
    "pt-a2-185",
    "O exame de sangue ficou pronto em vinte e quatro horas.",
    "sangue",
    "The blood test was ready in twenty-four hours.",
    "Exame de sangue = blood test.",
    "Health"
  ],
  [
    "pt-a2-186",
    "O nosso voo teve uma escala curta em Lisboa.",
    "escala",
    "Our flight had a short layover in Lisbon.",
    "Escala = layover/stopover.",
    "Travel"
  ],
  [
    "pt-a2-187",
    "A alfândega liberou as malas rapidamente hoje.",
    "alfândega",
    "Customs cleared the suitcases quickly today.",
    "Alfândega = customs.",
    "Travel"
  ],
  [
    "pt-a2-188",
    "Reservei um quarto duplo com café da manhã incluso.",
    "incluso",
    "I booked a double room with breakfast included.",
    "Incluso/incluído = included.",
    "Travel"
  ],
  [
    "pt-a2-189",
    "O recepcionista entregou o cartão magnético do quarto.",
    "recepcionista",
    "The receptionist handed over the room keycard.",
    "Recepcionista = front-desk clerk.",
    "Travel"
  ],
  [
    "pt-a2-190",
    "Pedimos um carro por aplicativo até a rodoviária.",
    "rodoviária",
    "We ordered a rideshare to the bus station.",
    "Rodoviária = intercity bus terminal.",
    "Travel"
  ],
  [
    "pt-a2-191",
    "O trem regional faz paradas em vilarejos pitorescos.",
    "vilarejos",
    "The regional train makes stops in picturesque villages.",
    "Vilarejo = small village.",
    "Travel"
  ],
  [
    "pt-a2-192",
    "Alugamos um carro econômico com câmbio automático.",
    "câmbio",
    "We rented an economy car with automatic transmission.",
    "Câmbio = transmission / currency exchange.",
    "Travel"
  ],
  [
    "pt-a2-193",
    "Preciso trocar dólares por reais na casa de câmbio.",
    "casa de câmbio",
    "I need to exchange dollars for reais at the exchange bureau.",
    "Casa de câmbio = currency exchange.",
    "Travel"
  ],
  [
    "pt-a2-194",
    "A entrada do museu é gratuita às quartas-feiras.",
    "gratuita",
    "Museum admission is free on Wednesdays.",
    "Gratuito/a = free of charge.",
    "Travel"
  ],
  [
    "pt-a2-195",
    "Guardamos as mochilas no guarda-volumes da estação.",
    "guarda-volumes",
    "We stored our backpacks in the station luggage locker.",
    "Guarda-volumes = luggage storage.",
    "Travel"
  ],
  [
    "pt-a2-196",
    "O funcionário imprimiu o cartão de embarque na hora.",
    "imprimiu",
    "The staff member printed the boarding pass right away.",
    "Imprimir = to print.",
    "Travel"
  ],
  [
    "pt-a2-197",
    "A fila da imigração andou mais rápido do que o esperado.",
    "imigração",
    "The immigration line moved faster than expected.",
    "Andar rápido = move quickly.",
    "Travel"
  ],
  [
    "pt-a2-198",
    "Preciso de um adaptador de tomada para o carregador.",
    "tomada",
    "I need a plug adapter for the charger.",
    "Tomada = electrical outlet.",
    "Travel"
  ],
  [
    "pt-a2-199",
    "O ar-condicionado do quarto não está esfriando bem.",
    "esfriando",
    "The room air conditioner is not cooling well.",
    "Esfriar = to cool down.",
    "Travel"
  ],
  [
    "pt-a2-200",
    "Você pode chamar um táxi para as sete da manhã?",
    "chamar",
    "Can you call a taxi for seven in the morning?",
    "Chamar um táxi = call a cab.",
    "Travel"
  ],
  [
    "pt-a2-201",
    "Meu cartão não passou na máquina, vou tentar outro.",
    "máquina",
    "My card didn't go through on the terminal, I'll try another.",
    "Passar o cartão = swipe/tap card.",
    "Everyday"
  ],
  [
    "pt-a2-202",
    "Preciso enviar uma encomenda registrada pelo correio.",
    "encomenda",
    "I need to send a registered parcel through the post.",
    "Encomenda = parcel/package.",
    "Everyday"
  ],
  [
    "pt-a2-203",
    "O supermercado do bairro entrega compras em domicílio.",
    "domicílio",
    "The neighborhood supermarket delivers groceries to your door.",
    "Em domicílio = home delivery.",
    "Everyday"
  ],
  [
    "pt-a2-204",
    "Esqueci o guarda-chuva no cabide perto da porta.",
    "cabide",
    "I forgot the umbrella on the coat rack near the door.",
    "Cabide = hanger/rack.",
    "Everyday"
  ],
  [
    "pt-a2-205",
    "O elevador está em manutenção, então subimos de escada.",
    "manutenção",
    "The elevator is under maintenance, so we took the stairs.",
    "Manutenção = maintenance.",
    "Everyday"
  ],
  [
    "pt-a2-206",
    "A vizinha emprestou uma xícara de açúcar para o bolo.",
    "emprestou",
    "The neighbor lent a cup of sugar for the cake.",
    "Emprestar = to lend.",
    "Everyday"
  ],
  [
    "pt-a2-207",
    "Peguei três romances emprestados na biblioteca municipal.",
    "emprestados",
    "I borrowed three novels from the municipal library.",
    "Pegar emprestado = to borrow.",
    "Everyday"
  ],
  [
    "pt-a2-208",
    "A conta de energia elétrica veio mais baixa este mês.",
    "energia",
    "The electricity bill came lower this month.",
    "Conta de energia/luz = power bill.",
    "Everyday"
  ],
  [
    "pt-a2-209",
    "Consertamos a torneira da cozinha que estava pingando.",
    "torneira",
    "We fixed the kitchen faucet that was dripping.",
    "Torneira = faucet; pingar = drip.",
    "Everyday"
  ],
  [
    "pt-a2-210",
    "O pintor escolheu uma tinta branca lavável para a sala.",
    "tinta",
    "The painter chose a washable white paint for the living room.",
    "Tinta = paint/ink.",
    "Everyday"
  ],
  [
    "pt-a2-211",
    "Coloquei as roupas limpas para secar no varal.",
    "varal",
    "I hung the clean clothes to dry on the clothesline.",
    "Varal = clothesline/drying rack.",
    "Everyday"
  ],
  [
    "pt-a2-212",
    "Preciso passar esta camisa social antes da entrevista.",
    "passar",
    "I need to iron this dress shirt before the interview.",
    "Passar roupa = to iron clothes.",
    "Everyday"
  ],
  [
    "pt-a2-213",
    "O porteiro recebeu a correspondência durante a nossa viagem.",
    "porteiro",
    "The doorman received the mail during our trip.",
    "Porteiro = doorman/concierge.",
    "Everyday"
  ],
  [
    "pt-a2-214",
    "A entrevista de emprego durou quarenta minutos.",
    "entrevista",
    "The job interview lasted forty minutes.",
    "Entrevista de emprego = job interview.",
    "Work"
  ],
  [
    "pt-a2-215",
    "Enviei meu currículo atualizado para a vaga de analista.",
    "currículo",
    "I sent my updated résumé for the analyst opening.",
    "Vaga = job opening / parking spot.",
    "Work"
  ],
  [
    "pt-a2-216",
    "A equipe comemorou a entrega do projeto no restaurante.",
    "comemorou",
    "The team celebrated the project delivery at the restaurant.",
    "Comemorar = to celebrate.",
    "Work"
  ],
  [
    "pt-a2-217",
    "Nosso chefe valoriza ideias claras e prazos realistas.",
    "prazos",
    "Our boss values clear ideas and realistic deadlines.",
    "Prazo = deadline.",
    "Work"
  ],
  [
    "pt-a2-218",
    "Trabalhamos em parceria com designers de Belo Horizonte.",
    "parceria",
    "We work in partnership with designers from Belo Horizonte.",
    "Em parceria com = in partnership with.",
    "Work"
  ],
  [
    "pt-a2-219",
    "A palestra sobre astronomia lotou o auditório inteiro.",
    "palestra",
    "The lecture on astronomy packed the entire auditorium.",
    "Palestra = talk/lecture.",
    "Work"
  ],
  [
    "pt-a2-220",
    "Anotei todas as tarefas urgentes na minha agenda.",
    "tarefas",
    "I wrote down all urgent tasks in my planner.",
    "Tarefa = task/assignment.",
    "Work"
  ],
  [
    "pt-a2-221",
    "Fizemos uma pausa de quinze minutos para o café.",
    "pausa",
    "We took a fifteen-minute break for coffee.",
    "Fazer uma pausa = take a break.",
    "Work"
  ],
  [
    "pt-a2-222",
    "O cliente aprovou o orçamento sem pedir alterações.",
    "orçamento",
    "The client approved the quote/budget without asking for changes.",
    "Orçamento = budget/estimate.",
    "Work"
  ],
  [
    "pt-a2-223",
    "Ela recebeu uma promoção depois de três anos na empresa.",
    "promoção",
    "She received a promotion after three years at the company.",
    "Promoção = promotion or sale.",
    "Work"
  ],
  [
    "pt-a2-224",
    "No domingo fomos a um concerto gratuito no parque.",
    "gratuito",
    "On Sunday we went to a free concert in the park.",
    "Gratuito = free of charge.",
    "Culture"
  ],
  [
    "pt-a2-225",
    "A exposição de fotografia retrata o cotidiano nordestino.",
    "retrata",
    "The photography exhibit portrays Northeastern daily life.",
    "Retratar = to portray.",
    "Culture"
  ],
  [
    "pt-a2-226",
    "Adorei a trilha sonora desse filme português.",
    "trilha sonora",
    "I loved the soundtrack of that Portuguese film.",
    "Trilha sonora = soundtrack.",
    "Culture"
  ],
  [
    "pt-a2-227",
    "O festival gastronômico reuniu cozinheiros de cinco estados.",
    "reuniu",
    "The food festival brought together chefs from five states.",
    "Reunir = to gather/bring together.",
    "Culture"
  ],
  [
    "pt-a2-228",
    "Compramos artesanato em renda na feira de Fortaleza.",
    "renda",
    "We bought handmade lace at the market in Fortaleza.",
    "Renda = lace (also income/rent in PT).",
    "Culture"
  ],
  [
    "pt-a2-229",
    "O coro cantou músicas tradicionais na igreja barroca.",
    "coro",
    "The choir sang traditional songs in the baroque church.",
    "Coro = choir.",
    "Culture"
  ],
  [
    "pt-a2-230",
    "Visitamos a casa onde o poeta passou sua juventude.",
    "juventude",
    "We visited the house where the poet spent his youth.",
    "Juventude = youth.",
    "Culture"
  ],
  [
    "pt-a2-231",
    "O livrinho de receitas da família já tem cinquenta anos.",
    "receitas",
    "The family recipe booklet is already fifty years old.",
    "Receita = recipe / prescription / revenue.",
    "Culture"
  ],
  [
    "pt-a2-232",
    "A biblioteca ganhou uma coleção rara de mapas antigos.",
    "coleção",
    "The library acquired a rare collection of old maps.",
    "Coleção = collection.",
    "Culture"
  ],
  [
    "pt-a2-233",
    "Conversamos com um artesão que talha esculturas em madeira.",
    "artesão",
    "We chatted with an artisan who carves wooden sculptures.",
    "Talhar = to carve.",
    "Culture"
  ],
  [
    "pt-a2-234",
    "No inverno bebemos vinho quente nas festas do interior.",
    "vinho quente",
    "In winter we drink mulled wine at countryside festivals.",
    "Vinho quente = mulled wine.",
    "Culture"
  ],
  [
    "pt-a2-235",
    "A praia deserta era acessível apenas por uma trilha estreita.",
    "deserta",
    "The deserted beach was reachable only by a narrow trail.",
    "Acessível = accessible.",
    "Nature"
  ],
  [
    "pt-a2-236",
    "Observamos tartarugas marinhas perto dos recifes de coral.",
    "tartarugas",
    "We watched sea turtles near the coral reefs.",
    "Tartaruga = turtle.",
    "Nature"
  ],
  [
    "pt-a2-237",
    "A cachoeira tinha água cristalina e muito gelada.",
    "cachoeira",
    "The waterfall had crystal-clear, icy cold water.",
    "Cachoeira = waterfall.",
    "Nature"
  ],
  [
    "pt-a2-238",
    "Acampamos sob um céu limpo cheio de estrelas cadentes.",
    "Acampamos",
    "We camped under a clear sky full of shooting stars.",
    "Acampar = to camp.",
    "Nature"
  ],
  [
    "pt-a2-239",
    "O pôr do sol pintou as dunas de laranja e violeta.",
    "dunas",
    "The sunset painted the dunes orange and violet.",
    "Duna = sand dune.",
    "Nature"
  ],
  [
    "pt-a2-240",
    "Os pescadores consertavam as redes na beira do rio.",
    "redes",
    "The fishermen were mending their nets on the riverbank.",
    "Rede = net / hammock / network.",
    "Nature"
  ],
  [
    "pt-a2-241",
    "Sentimos o perfume dos eucaliptos depois da chuva.",
    "eucaliptos",
    "We smelled the scent of eucalyptus trees after the rain.",
    "Eucalipto = eucalyptus.",
    "Nature"
  ],
  [
    "pt-a2-242",
    "A trilha atravessa uma ponte suspensa sobre o cânion.",
    "cânion",
    "The trail crosses a suspension bridge over the canyon.",
    "Ponte suspensa = suspension bridge.",
    "Nature"
  ],
  [
    "pt-a2-243",
    "Vimos capivaras descansando tranquilamente à beira do lago.",
    "capivaras",
    "We saw capybaras resting peacefully by the lake.",
    "Capivara = capybara!",
    "Nature"
  ],
  [
    "pt-a2-244",
    "O silêncio da madrugada no campo renova as energias.",
    "madrugada",
    "The silence of the pre-dawn hours in the countryside renews one's energy.",
    "Madrugada = early pre-dawn hours.",
    "Nature"
  ],
  [
    "pt-a2-245",
    "Colhemos mexericas doces diretamente do pomar.",
    "pomar",
    "We picked sweet tangerines straight from the orchard.",
    "Pomar = orchard.",
    "Nature"
  ],
  [
    "pt-a2-246",
    "A lua cheia iluminava o mar calmo de Búzios.",
    "lua cheia",
    "The full moon illuminated the calm sea of Búzios.",
    "Lua cheia = full moon.",
    "Nature"
  ],
  [
    "pt-a2-247",
    "Os passarinhos fazem ninho na árvore em frente à janela.",
    "ninho",
    "The little birds build a nest in the tree across from the window.",
    "Ninho = nest.",
    "Nature"
  ],
  [
    "pt-a2-248",
    "O rio corre devagar entre colinas cobertas de vinhedos.",
    "vinhedos",
    "The river flows slowly between vineyard-covered hills.",
    "Vinhedo = vineyard.",
    "Nature"
  ],
  [
    "pt-a2-249",
    "Terminamos o nível A2 com um vocabulário sólido e prático!",
    "sólido",
    "We finished level A2 with a solid and practical vocabulary!",
    "Sólido = solid.",
    "Everyday"
  ],
  [
    "pt-a2-250",
    "As luzes da cidade refletiam nas águas calmas da baía.",
    "baía",
    "The city lights reflected in the calm waters of the bay.",
    "Baía = bay.",
    "Nature"
  ]
];

export const ptDeckA2Extra: DeckCard[] = mapPtDeck('A2', 'top-1500', ROWS);

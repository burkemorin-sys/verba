import { DeckCard } from '../../types';
import { mapPtDeck, PtDeckTuple } from './deck';

const ROWS: PtDeckTuple[] = [
  [
    "pt-a1-21",
    "Boa tarde! Como você está hoje?",
    "Boa tarde",
    "Good afternoon! How are you today?",
    "Afternoon greeting.",
    "Greetings"
  ],
  [
    "pt-a1-22",
    "Boa noite e até amanhã cedo!",
    "até amanhã",
    "Good evening and see you early tomorrow!",
    "Até + time = see you...",
    "Greetings"
  ],
  [
    "pt-a1-23",
    "Muito prazer em conhecer você.",
    "prazer",
    "Very nice to meet you.",
    "Prazer = pleasure.",
    "Greetings"
  ],
  [
    "pt-a1-24",
    "Com licença, posso entrar agora?",
    "Com licença",
    "Excuse me, may I come in now?",
    "Polite permission phrase.",
    "Greetings"
  ],
  [
    "pt-a1-25",
    "Desculpe o atraso, o trânsito estava parado.",
    "Desculpe",
    "Sorry for the delay, traffic was stopped.",
    "Desculpe = sorry/excuse me.",
    "Greetings"
  ],
  [
    "pt-a1-26",
    "De nada, foi um prazer ajudar.",
    "De nada",
    "You are welcome, it was a pleasure to help.",
    "Standard reply to obrigado.",
    "Greetings"
  ],
  [
    "pt-a1-27",
    "Eu sou médico e trabalho num hospital público.",
    "sou",
    "I am a doctor and I work in a public hospital.",
    "Profession takes ser.",
    "Ser/Estar"
  ],
  [
    "pt-a1-28",
    "Ela é engenheira civil na capital.",
    "é",
    "She is a civil engineer in the capital.",
    "Profession takes ser.",
    "Ser/Estar"
  ],
  [
    "pt-a1-29",
    "Nós somos estudantes de música clássica.",
    "somos",
    "We are students of classical music.",
    "Ser (nós) = somos.",
    "Ser/Estar"
  ],
  [
    "pt-a1-30",
    "Vocês são de Portugal ou do Brasil?",
    "são",
    "Are you all from Portugal or from Brazil?",
    "Origin takes ser + de.",
    "Ser/Estar"
  ],
  [
    "pt-a1-31",
    "Meu amigo está gripado e descansa em casa.",
    "está",
    "My friend has the flu and is resting at home.",
    "Temporary illness uses estar.",
    "Ser/Estar"
  ],
  [
    "pt-a1-32",
    "Estamos muito felizes com a sua visita.",
    "Estamos",
    "We are very happy with your visit.",
    "Temporary emotion uses estar.",
    "Ser/Estar"
  ],
  [
    "pt-a1-33",
    "A farmácia fica na esquina da avenida.",
    "fica",
    "The pharmacy is on the corner of the avenue.",
    "Fixed building location uses ficar.",
    "Ser/Estar/Ficar"
  ],
  [
    "pt-a1-34",
    "Onde ficam os banheiros deste museu?",
    "ficam",
    "Where are the restrooms in this museum?",
    "Plural fixed location: ficam.",
    "Ser/Estar/Ficar"
  ],
  [
    "pt-a1-35",
    "O banco fica aberto até às quatro.",
    "fica",
    "The bank stays open until four.",
    "Ficar = stay/remain.",
    "Ser/Estar/Ficar"
  ],
  [
    "pt-a1-36",
    "A chave do carro está em cima da mesa.",
    "do",
    "The car key is on top of the table.",
    "de + o = do.",
    "Contractions"
  ],
  [
    "pt-a1-37",
    "Os livros da professora são interessantes.",
    "da",
    "The teacher's books are interesting.",
    "de + a = da.",
    "Contractions"
  ],
  [
    "pt-a1-38",
    "As praias dos Açores têm areia escura.",
    "dos",
    "The beaches of the Azores have dark sand.",
    "de + os = dos.",
    "Contractions"
  ],
  [
    "pt-a1-39",
    "O aroma das flores enche o quintal.",
    "das",
    "The scent of the flowers fills the backyard.",
    "de + as = das.",
    "Contractions"
  ],
  [
    "pt-a1-40",
    "Eu almoço no restaurante perto do escritório.",
    "no",
    "I have lunch at the restaurant near the office.",
    "em + o = no.",
    "Contractions"
  ],
  [
    "pt-a1-41",
    "Ela lê um jornal na varanda ensolarada.",
    "na",
    "She reads a newspaper on the sunny balcony.",
    "em + a = na.",
    "Contractions"
  ],
  [
    "pt-a1-42",
    "Guardamos os casacos nos armários grandes.",
    "nos",
    "We keep the coats in the big closets.",
    "em + os = nos.",
    "Contractions"
  ],
  [
    "pt-a1-43",
    "Há muitas árvores antigas nas praças.",
    "nas",
    "There are many old trees in the squares.",
    "em + as = nas.",
    "Contractions"
  ],
  [
    "pt-a1-44",
    "Vamos ao teatro assistir a uma peça.",
    "ao",
    "Let's go to the theater to watch a play.",
    "a + o = ao.",
    "Contractions"
  ],
  [
    "pt-a1-45",
    "Ela vai à biblioteca estudar matemática.",
    "à",
    "She goes to the library to study math.",
    "a + a = à (crase).",
    "Contractions"
  ],
  [
    "pt-a1-46",
    "Caminhamos pelo jardim botânico de manhã.",
    "pelo",
    "We walk through the botanical garden in the morning.",
    "por + o = pelo.",
    "Contractions"
  ],
  [
    "pt-a1-47",
    "Passeamos pela orla de Copacabana.",
    "pela",
    "We stroll along the Copacabana waterfront.",
    "por + a = pela.",
    "Contractions"
  ],
  [
    "pt-a1-48",
    "Moro numa rua silenciosa e arborizada.",
    "numa",
    "I live on a quiet, tree-lined street.",
    "em + uma = numa.",
    "Contractions"
  ],
  [
    "pt-a1-49",
    "Ele trabalha num café acolhedor do bairro.",
    "num",
    "He works in a cozy neighborhood café.",
    "em + um = num.",
    "Contractions"
  ],
  [
    "pt-a1-50",
    "Preciso de um caderno novo e duas canetas.",
    "canetas",
    "I need a new notebook and two pens.",
    "A caneta = pen.",
    "Everyday"
  ],
  [
    "pt-a1-51",
    "Qual é o seu número de telefone atual?",
    "número",
    "What is your current phone number?",
    "Qual é = what is.",
    "Questions"
  ],
  [
    "pt-a1-52",
    "Quantos anos tem o seu irmão caçula?",
    "Quantos",
    "How old is your youngest brother?",
    "Age uses ter + anos.",
    "Questions"
  ],
  [
    "pt-a1-53",
    "De onde vêm esses queijos artesanais?",
    "De onde",
    "Where do these artisanal cheeses come from?",
    "Vir (eles) = vêm.",
    "Questions"
  ],
  [
    "pt-a1-54",
    "Por que você estuda línguas estrangeiras?",
    "Por que",
    "Why do you study foreign languages?",
    "Por que (2 words) asks why.",
    "Questions"
  ],
  [
    "pt-a1-55",
    "Quando começa o semestre na universidade?",
    "Quando",
    "When does the semester start at the university?",
    "Quando = when.",
    "Questions"
  ],
  [
    "pt-a1-56",
    "Quem prepara o jantar na sua casa?",
    "Quem",
    "Who prepares dinner at your house?",
    "Quem = who.",
    "Questions"
  ],
  [
    "pt-a1-57",
    "Como se escreve o seu sobrenome?",
    "escreve",
    "How do you spell/write your last name?",
    "Se-passive for \"how is it written\".",
    "Questions"
  ],
  [
    "pt-a1-58",
    "Qual cor você prefere: verde ou amarelo?",
    "prefere",
    "Which color do you prefer: green or yellow?",
    "Preferir (3sg) = prefere.",
    "Questions"
  ],
  [
    "pt-a1-59",
    "A minha mochila preta está muito pesada.",
    "mochila",
    "My black backpack is very heavy.",
    "A mochila = backpack.",
    "Everyday"
  ],
  [
    "pt-a1-60",
    "Os óculos de sol estão dentro da bolsa.",
    "óculos",
    "The sunglasses are inside the purse/bag.",
    "Óculos is always plural.",
    "Everyday"
  ],
  [
    "pt-a1-61",
    "Hoje é segunda-feira e tenho aula cedo.",
    "segunda-feira",
    "Today is Monday and I have class early.",
    "Monday = segunda-feira.",
    "Time"
  ],
  [
    "pt-a1-62",
    "Na terça-feira vamos ao dentista.",
    "terça-feira",
    "On Tuesday we are going to the dentist.",
    "Tuesday = terça-feira.",
    "Time"
  ],
  [
    "pt-a1-63",
    "Quarta-feira é o dia da feira orgânica.",
    "Quarta-feira",
    "Wednesday is the day of the organic market.",
    "Wednesday = quarta-feira.",
    "Time"
  ],
  [
    "pt-a1-64",
    "Na quinta-feira jantamos fora de casa.",
    "quinta-feira",
    "On Thursday we eat dinner out.",
    "Thursday = quinta-feira.",
    "Time"
  ],
  [
    "pt-a1-65",
    "Sexta-feira à noite encontro meus primos.",
    "Sexta-feira",
    "On Friday night I meet my cousins.",
    "Friday = sexta-feira.",
    "Time"
  ],
  [
    "pt-a1-66",
    "No sábado descansamos e lemos jornais.",
    "sábado",
    "On Saturday we rest and read newspapers.",
    "Saturday = sábado.",
    "Time"
  ],
  [
    "pt-a1-67",
    "Domingo é dia de churrasco em família.",
    "Domingo",
    "Sunday is a day for family barbecue.",
    "Sunday = domingo.",
    "Time"
  ],
  [
    "pt-a1-68",
    "Agora é exatamente uma hora da tarde.",
    "é",
    "Right now it is exactly one in the afternoon.",
    "1:00 takes singular é.",
    "Time"
  ],
  [
    "pt-a1-69",
    "São sete e meia da manhã em Brasília.",
    "sete e meia",
    "It is seven thirty in the morning in Brasília.",
    "Meia = half past.",
    "Time"
  ],
  [
    "pt-a1-70",
    "O filme começa às oito e quinze.",
    "às oito",
    "The movie starts at eight fifteen.",
    "Exact hours take crase às.",
    "Time"
  ],
  [
    "pt-a1-71",
    "Faltam dez minutos para o meio-dia.",
    "Faltam",
    "It is ten minutes until noon.",
    "Faltar = to be lacking/remaining.",
    "Time"
  ],
  [
    "pt-a1-72",
    "A padaria fecha às nove da noite.",
    "fecha",
    "The bakery closes at nine at night.",
    "Fechar = to close.",
    "Time"
  ],
  [
    "pt-a1-73",
    "O inverno começa em junho no Brasil.",
    "junho",
    "Winter begins in June in Brazil.",
    "Months are lowercase in Portuguese.",
    "Time"
  ],
  [
    "pt-a1-74",
    "Meu aniversário cai em outubro este ano.",
    "outubro",
    "My birthday falls in October this year.",
    "Aniversário = birthday.",
    "Time"
  ],
  [
    "pt-a1-75",
    "Janeiro é um mês quente e ensolarado.",
    "Janeiro",
    "January is a hot and sunny month.",
    "Southern Hemisphere summer.",
    "Time"
  ],
  [
    "pt-a1-76",
    "Em fevereiro celebramos o Carnaval na rua.",
    "fevereiro",
    "In February we celebrate Carnival in the street.",
    "Fevereiro = February.",
    "Time"
  ],
  [
    "pt-a1-77",
    "Março traz chuvas fortes no fim da tarde.",
    "Março",
    "March brings heavy rain in the late afternoon.",
    "Março = March.",
    "Time"
  ],
  [
    "pt-a1-78",
    "Abril tem feriados prolongados muito bons.",
    "feriados",
    "April has very nice long holidays.",
    "Feriado = public holiday.",
    "Time"
  ],
  [
    "pt-a1-79",
    "Maio é o mês das noivas e das flores.",
    "Maio",
    "May is the month of brides and flowers.",
    "Maio = May.",
    "Time"
  ],
  [
    "pt-a1-80",
    "Em julho as escolas entram em férias.",
    "férias",
    "In July schools go on vacation.",
    "Férias is always plural.",
    "Time"
  ],
  [
    "pt-a1-81",
    "Agosto costuma ser um mês seco e ventoso.",
    "seco",
    "August is usually a dry and windy month.",
    "Seco = dry.",
    "Time"
  ],
  [
    "pt-a1-82",
    "Em setembro começa a primavera no sul.",
    "primavera",
    "In September spring begins in the south.",
    "Primavera = spring.",
    "Time"
  ],
  [
    "pt-a1-83",
    "Novembro marca o início das chuvas de verão.",
    "início",
    "November marks the start of summer rains.",
    "Início = beginning.",
    "Time"
  ],
  [
    "pt-a1-84",
    "Dezembro reúne parentes de várias cidades.",
    "parentes",
    "December brings together relatives from several cities.",
    "Parente = relative (not parent!).",
    "Time"
  ],
  [
    "pt-a1-85",
    "Tenho treze livros novos na minha estante.",
    "treze",
    "I have thirteen new books on my shelf.",
    "13 = treze.",
    "Numbers"
  ],
  [
    "pt-a1-86",
    "Catorze pessoas confirmaram presença hoje.",
    "Catorze",
    "Fourteen people confirmed attendance today.",
    "14 = catorze / quatorze.",
    "Numbers"
  ],
  [
    "pt-a1-87",
    "A viagem de ônibus dura quinze minutos.",
    "quinze",
    "The bus ride lasts fifteen minutes.",
    "15 = quinze.",
    "Numbers"
  ],
  [
    "pt-a1-88",
    "O prédio tem dezesseis andares altos.",
    "dezesseis",
    "The building has sixteen tall floors.",
    "16 = dezesseis (PT: dezasseis).",
    "Numbers"
  ],
  [
    "pt-a1-89",
    "Precisamos de vinte cadeiras para a sala.",
    "vinte",
    "We need twenty chairs for the room.",
    "20 = vinte.",
    "Numbers"
  ],
  [
    "pt-a1-90",
    "O ingresso do concerto custa cinquenta reais.",
    "cinquenta",
    "The concert ticket costs fifty reais.",
    "50 = cinquenta.",
    "Numbers"
  ],
  [
    "pt-a1-91",
    "A distância até a serra é de cem quilômetros.",
    "cem",
    "The distance to the mountains is one hundred kilometers.",
    "Exact 100 = cem.",
    "Numbers"
  ],
  [
    "pt-a1-92",
    "Há duzentos alunos inscritos no curso.",
    "duzentos",
    "There are two hundred students enrolled in the course.",
    "200 = duzentos/duzentas.",
    "Numbers"
  ],
  [
    "pt-a1-93",
    "A ponte tem mais de mil metros de extensão.",
    "mil",
    "The bridge is more than a thousand meters long.",
    "1,000 = mil (never \"um mil\").",
    "Numbers"
  ],
  [
    "pt-a1-94",
    "Moro no segundo andar, porta à esquerda.",
    "segundo",
    "I live on the second floor, door on the left.",
    "Ordinal: segundo.",
    "Numbers"
  ],
  [
    "pt-a1-95",
    "Esta é a terceira vez que visito Recife.",
    "terceira",
    "This is the third time I visit Recife.",
    "Feminine ordinal: terceira.",
    "Numbers"
  ],
  [
    "pt-a1-96",
    "Meu pai cozinha peixe assado aos domingos.",
    "pai",
    "My father cooks roasted fish on Sundays.",
    "O pai = father.",
    "Family"
  ],
  [
    "pt-a1-97",
    "Minha mãe trabalha como arquiteta autônoma.",
    "mãe",
    "My mother works as an independent architect.",
    "A mãe = mother.",
    "Family"
  ],
  [
    "pt-a1-98",
    "Meus avós moram numa chácara tranquila.",
    "avós",
    "My grandparents live on a quiet country house.",
    "Avós (open ó) = grandparents.",
    "Family"
  ],
  [
    "pt-a1-99",
    "Minha avó faz compota de figo caseira.",
    "avó",
    "My grandmother makes homemade fig jam.",
    "Avó (open ó) = grandmother.",
    "Family"
  ],
  [
    "pt-a1-100",
    "Meu avô conserta relógios antigos na oficina.",
    "avô",
    "My grandfather repairs antique clocks in his workshop.",
    "Avô (closed ô) = grandfather.",
    "Family"
  ],
  [
    "pt-a1-101",
    "Minha irmã mais velha estuda biologia.",
    "velha",
    "My older sister studies biology.",
    "Mais velho/a = older.",
    "Family"
  ],
  [
    "pt-a1-102",
    "Meu sobrinho adora desenhar dinossauros.",
    "sobrinho",
    "My nephew loves drawing dinosaurs.",
    "Sobrinho = nephew.",
    "Family"
  ],
  [
    "pt-a1-103",
    "Minha tia traz bolo de cenoura todo sábado.",
    "tia",
    "My aunt brings carrot cake every Saturday.",
    "Tia = aunt.",
    "Family"
  ],
  [
    "pt-a1-104",
    "Meu tio toca violoncelo numa orquestra.",
    "tio",
    "My uncle plays cello in an orchestra.",
    "Tio = uncle.",
    "Family"
  ],
  [
    "pt-a1-105",
    "Nosso filho aprende inglês e espanhol.",
    "filho",
    "Our son is learning English and Spanish.",
    "Lh sounds like \"lli\" in million.",
    "Family"
  ],
  [
    "pt-a1-106",
    "Nossa filha ganhou uma medalha de natação.",
    "filha",
    "Our daughter won a swimming medal.",
    "Filha = daughter.",
    "Family"
  ],
  [
    "pt-a1-107",
    "Meu marido prepara um café forte de manhã.",
    "marido",
    "My husband makes a strong coffee in the morning.",
    "Marido = husband.",
    "Family"
  ],
  [
    "pt-a1-108",
    "Minha esposa gosta de correr no parque.",
    "esposa",
    "My wife likes to run in the park.",
    "Esposa = wife.",
    "Family"
  ],
  [
    "pt-a1-109",
    "Meu vizinho rega as plantas da varanda.",
    "vizinho",
    "My neighbor waters the balcony plants.",
    "Vizinho = neighbor.",
    "Home"
  ],
  [
    "pt-a1-110",
    "A cozinha nova tem fogão elétrico moderno.",
    "cozinha",
    "The new kitchen has a modern electric stove.",
    "A cozinha = kitchen.",
    "Home"
  ],
  [
    "pt-a1-111",
    "O quarto principal possui uma janela ampla.",
    "quarto",
    "The main bedroom has a wide window.",
    "O quarto = bedroom/room.",
    "Home"
  ],
  [
    "pt-a1-112",
    "A sala de jantar comporta oito pessoas.",
    "sala de jantar",
    "The dining room seats eight people.",
    "Comportar = to hold/seat.",
    "Home"
  ],
  [
    "pt-a1-113",
    "O banheiro está limpo e cheio de toalhas.",
    "banheiro",
    "The bathroom is clean and full of towels.",
    "BR banheiro / PT casa de banho.",
    "Home"
  ],
  [
    "pt-a1-114",
    "O sofá cinza é extremamente confortável.",
    "sofá",
    "The gray sofa is extremely comfortable.",
    "O sofá = sofa.",
    "Home"
  ],
  [
    "pt-a1-115",
    "Coloco o despertador na mesa de cabeceira.",
    "despertador",
    "I put the alarm clock on the nightstand.",
    "Despertador = alarm clock.",
    "Home"
  ],
  [
    "pt-a1-116",
    "Preciso lavar a louça depois do almoço.",
    "louça",
    "I need to wash the dishes after lunch.",
    "Lavar a louça = wash dishes.",
    "Home"
  ],
  [
    "pt-a1-117",
    "Ela varre o chão da varanda toda sexta.",
    "varre",
    "She sweeps the balcony floor every Friday.",
    "Varrer = to sweep.",
    "Home"
  ],
  [
    "pt-a1-118",
    "A geladeira está cheia de legumes frescos.",
    "geladeira",
    "The refrigerator is full of fresh vegetables.",
    "BR geladeira / PT frigorífico.",
    "Home"
  ],
  [
    "pt-a1-119",
    "Abrimos as cortinas para deixar o sol entrar.",
    "cortinas",
    "We open the curtains to let the sun in.",
    "A cortina = curtain.",
    "Home"
  ],
  [
    "pt-a1-120",
    "O gato branco dorme em cima do tapete.",
    "tapete",
    "The white cat sleeps on top of the rug.",
    "O tapete = rug/carpet.",
    "Home"
  ],
  [
    "pt-a1-121",
    "Ele é alto, magro e tem olhos castanhos.",
    "castanhos",
    "He is tall, slim, and has brown eyes.",
    "Olhos castanhos = brown eyes.",
    "Descriptions"
  ],
  [
    "pt-a1-122",
    "Ela tem cabelos cacheados e sorriso largo.",
    "cacheados",
    "She has curly hair and a wide smile.",
    "Cacheado = curly.",
    "Descriptions"
  ],
  [
    "pt-a1-123",
    "O cachorro pequeno é dócil e brincalhão.",
    "brincalhão",
    "The small dog is gentle and playful.",
    "Brincalhão = playful.",
    "Descriptions"
  ],
  [
    "pt-a1-124",
    "A bolsa vermelha combina com seus sapatos.",
    "vermelha",
    "The red bag matches your shoes.",
    "Vermelho/a = red.",
    "Descriptions"
  ],
  [
    "pt-a1-125",
    "Prefiro roupas leves de algodão no verão.",
    "algodão",
    "I prefer light cotton clothes in summer.",
    "Algodão = cotton.",
    "Descriptions"
  ],
  [
    "pt-a1-126",
    "O casaco de lã aquece nos dias gelados.",
    "lã",
    "The wool coat keeps warm on freezing days.",
    "Lã = wool (nasal ã).",
    "Descriptions"
  ],
  [
    "pt-a1-127",
    "Esse livro grosso é leve de ler.",
    "grosso",
    "That thick book is light to read.",
    "Grosso = thick.",
    "Descriptions"
  ],
  [
    "pt-a1-128",
    "A escada estreita leva ao terraço antigo.",
    "estreita",
    "The narrow staircase leads to the old terrace.",
    "Estreito/a = narrow.",
    "Descriptions"
  ],
  [
    "pt-a1-129",
    "O corredor comprido tem quadros coloridos.",
    "comprido",
    "The long hallway has colorful paintings.",
    "Comprido = long.",
    "Descriptions"
  ],
  [
    "pt-a1-130",
    "A rua larga tem ciclovia dos dois lados.",
    "ciclovia",
    "The wide street has a bike lane on both sides.",
    "Largo = wide (false friend for \"large\"!).",
    "Descriptions"
  ],
  [
    "pt-a1-131",
    "O chá de hortelã está morno e perfumado.",
    "morno",
    "The mint tea is lukewarm and fragrant.",
    "Morno = lukewarm.",
    "Descriptions"
  ],
  [
    "pt-a1-132",
    "A mala azul é mais leve do que a verde.",
    "leve",
    "The blue suitcase is lighter than the green one.",
    "Leve = light (weight).",
    "Descriptions"
  ],
  [
    "pt-a1-133",
    "O prédio moderno tem fachada de vidro.",
    "vidro",
    "The modern building has a glass facade.",
    "Vidro = glass.",
    "Descriptions"
  ],
  [
    "pt-a1-134",
    "As paredes amarelas deixam o quarto alegre.",
    "paredes",
    "The yellow walls make the room cheerful.",
    "A parede = wall.",
    "Descriptions"
  ],
  [
    "pt-a1-135",
    "O jardim pequeno tem limoeiro e manjericão.",
    "manjericão",
    "The small garden has a lemon tree and basil.",
    "Manjericão = basil.",
    "Descriptions"
  ],
  [
    "pt-a1-136",
    "No café da manhã como frutas com aveia.",
    "aveia",
    "For breakfast I eat fruit with oats.",
    "Aveia = oats.",
    "Food"
  ],
  [
    "pt-a1-137",
    "Gosto de pão integral com manteiga fresca.",
    "manteiga",
    "I like whole-wheat bread with fresh butter.",
    "Manteiga = butter.",
    "Food"
  ],
  [
    "pt-a1-138",
    "O suco de maracujá acalma no calor.",
    "maracujá",
    "Passion fruit juice refreshes in the heat.",
    "Maracujá = passion fruit.",
    "Food"
  ],
  [
    "pt-a1-139",
    "Você prefere água com gás ou sem gás?",
    "com gás",
    "Do you prefer sparkling or still water?",
    "Água com gás = sparkling water.",
    "Food"
  ],
  [
    "pt-a1-140",
    "Pedimos uma salada mista como entrada.",
    "entrada",
    "We order a mixed salad as a starter.",
    "Entrada = appetizer/starter.",
    "Food"
  ],
  [
    "pt-a1-141",
    "O prato principal vem com arroz e feijão.",
    "feijão",
    "The main dish comes with rice and beans.",
    "Staple of Brazilian cuisine.",
    "Food"
  ],
  [
    "pt-a1-142",
    "O peixe grelhado leva azeite e alho.",
    "alho",
    "The grilled fish has olive oil and garlic.",
    "Alho = garlic.",
    "Food"
  ],
  [
    "pt-a1-143",
    "A sopa de legumes está bem temperada.",
    "temperada",
    "The vegetable soup is well seasoned.",
    "Temperar = to season.",
    "Food"
  ],
  [
    "pt-a1-144",
    "Comemos frango assado com batatas douradas.",
    "frango",
    "We eat roast chicken with golden potatoes.",
    "Frango = chicken.",
    "Food"
  ],
  [
    "pt-a1-145",
    "O bolo de fubá combina com café coado.",
    "coado",
    "Cornmeal cake pairs with pour-over coffee.",
    "Café coado = filtered coffee.",
    "Food"
  ],
  [
    "pt-a1-146",
    "A melancia gelada refresca toda a família.",
    "melancia",
    "Chilled watermelon refreshes the whole family.",
    "Melancia = watermelon.",
    "Food"
  ],
  [
    "pt-a1-147",
    "Compro morangos doces e uvas na quitanda.",
    "morangos",
    "I buy sweet strawberries and grapes at the produce shop.",
    "Morango = strawberry.",
    "Food"
  ],
  [
    "pt-a1-148",
    "A cebola roxa dá cor à salada fresca.",
    "cebola",
    "Red onion adds color to the fresh salad.",
    "Cebola = onion.",
    "Food"
  ],
  [
    "pt-a1-149",
    "O queijo curado tem sabor mais intenso.",
    "curado",
    "Aged cheese has a stronger flavor.",
    "Queijo curado = aged cheese.",
    "Food"
  ],
  [
    "pt-a1-150",
    "Preciso comprar farinha, ovos e açúcar.",
    "ovos",
    "I need to buy flour, eggs, and sugar.",
    "Ovo → ovos (open ó in plural!).",
    "Food"
  ],
  [
    "pt-a1-151",
    "A pimenta suave realça o molho de tomate.",
    "molho",
    "Mild pepper enhances the tomato sauce.",
    "Molho = sauce.",
    "Food"
  ],
  [
    "pt-a1-152",
    "O sorvete de coco é o meu favorito.",
    "sorvete",
    "Coconut ice cream is my favorite.",
    "BR sorvete / PT gelado.",
    "Food"
  ],
  [
    "pt-a1-153",
    "A torta de limão tem merengue macio.",
    "torta",
    "The lime pie has soft meringue.",
    "Torta = pie/tart.",
    "Food"
  ],
  [
    "pt-a1-154",
    "Garçom, pode trazer o cardápio, por favor?",
    "cardápio",
    "Waiter, could you bring the menu, please?",
    "BR cardápio / PT ementa.",
    "Restaurant"
  ],
  [
    "pt-a1-155",
    "Nós temos uma reserva em nome de Lucas.",
    "reserva",
    "We have a reservation under the name Lucas.",
    "Reserva = reservation.",
    "Restaurant"
  ],
  [
    "pt-a1-156",
    "A mesa perto da janela está livre?",
    "livre",
    "Is the table near the window free?",
    "Livre = free/available.",
    "Restaurant"
  ],
  [
    "pt-a1-157",
    "Eu sou vegetariano e não como carne.",
    "carne",
    "I am vegetarian and I do not eat meat.",
    "Carne = meat.",
    "Restaurant"
  ],
  [
    "pt-a1-158",
    "Esse prato contém amendoim ou nozes?",
    "nozes",
    "Does this dish contain peanuts or walnuts?",
    "Noz → nozes.",
    "Restaurant"
  ],
  [
    "pt-a1-159",
    "Pode trazer um guardanapo e um garfo?",
    "garfo",
    "Could you bring a napkin and a fork?",
    "Garfo = fork; faca = knife.",
    "Restaurant"
  ],
  [
    "pt-a1-160",
    "A colher de sobremesa está ao lado do prato.",
    "colher",
    "The dessert spoon is beside the plate.",
    "A colher = spoon (feminine!).",
    "Restaurant"
  ],
  [
    "pt-a1-161",
    "O vinho tinto do Alentejo está ótimo.",
    "tinto",
    "The red wine from Alentejo is great.",
    "Vinho tinto = red wine.",
    "Restaurant"
  ],
  [
    "pt-a1-162",
    "A cerveja artesanal vem bem gelada.",
    "cerveja",
    "The craft beer arrives ice-cold.",
    "Cerveja = beer.",
    "Restaurant"
  ],
  [
    "pt-a1-163",
    "O serviço de dez por cento está incluído?",
    "incluído",
    "Is the ten-percent service charge included?",
    "Standard tip in Brazil.",
    "Restaurant"
  ],
  [
    "pt-a1-164",
    "Podemos dividir a conta em duas partes?",
    "dividir",
    "Can we split the bill into two parts?",
    "Dividir a conta = split the check.",
    "Restaurant"
  ],
  [
    "pt-a1-165",
    "Tudo estava excelente, parabéns à cozinha!",
    "parabéns",
    "Everything was excellent, compliments to the kitchen!",
    "Parabéns = congratulations.",
    "Restaurant"
  ],
  [
    "pt-a1-166",
    "Eu bebo bastante água durante o dia.",
    "bastante",
    "I drink plenty of water during the day.",
    "Bastante = plenty/enough.",
    "Food"
  ],
  [
    "pt-a1-167",
    "Ela prepara tapioca recheada com queijo.",
    "recheada",
    "She prepares tapioca stuffed with cheese.",
    "Recheado/a = stuffed/filled.",
    "Food"
  ],
  [
    "pt-a1-168",
    "O pudim de leite tem calda de caramelo.",
    "calda",
    "The milk flan has caramel syrup.",
    "Calda = syrup/sauce.",
    "Food"
  ],
  [
    "pt-a1-169",
    "No inverno adoramos caldo verde bem quente.",
    "caldo verde",
    "In winter we love piping hot kale soup.",
    "Classic Portuguese soup.",
    "Food"
  ],
  [
    "pt-a1-170",
    "O pão de alho vai à grelha por minutos.",
    "grelha",
    "The garlic bread goes on the grill for minutes.",
    "Grelha = grill.",
    "Food"
  ],
  [
    "pt-a1-171",
    "Comemos castanhas assadas nas ruas em novembro.",
    "castanhas",
    "We eat roasted chestnuts in the streets in November.",
    "Lisbon autumn tradition.",
    "Food"
  ],
  [
    "pt-a1-172",
    "A goiaba madura tem perfume inconfundível.",
    "madura",
    "Ripe guava has an unmistakable aroma.",
    "Maduro/a = ripe.",
    "Food"
  ],
  [
    "pt-a1-173",
    "O caju é uma fruta típica do Nordeste.",
    "típica",
    "Cashew apple is a typical fruit of the Northeast.",
    "Típico/a = typical.",
    "Food"
  ],
  [
    "pt-a1-174",
    "Misture o mel no iogurte natural gelado.",
    "mel",
    "Mix the honey into the chilled plain yogurt.",
    "O mel = honey.",
    "Food"
  ],
  [
    "pt-a1-175",
    "O alecrim fresco perfuma as batatas assadas.",
    "alecrim",
    "Fresh rosemary scents the roasted potatoes.",
    "Alecrim = rosemary.",
    "Food"
  ],
  [
    "pt-a1-176",
    "Tomo banho morno antes de ir trabalhar.",
    "Tomo banho",
    "I take a warm shower before going to work.",
    "Tomar banho = shower/bathe.",
    "Daily Routine"
  ],
  [
    "pt-a1-177",
    "Escovo os dentes logo depois do café.",
    "Escovo",
    "I brush my teeth right after breakfast.",
    "Escovar os dentes = brush teeth.",
    "Daily Routine"
  ],
  [
    "pt-a1-178",
    "Pego o metrô às oito horas da manhã.",
    "metrô",
    "I catch the subway at eight in the morning.",
    "BR metrô / PT metro.",
    "Daily Routine"
  ],
  [
    "pt-a1-179",
    "Chego ao escritório antes das nove horas.",
    "Chego",
    "I arrive at the office before nine o'clock.",
    "Chegar a = arrive at.",
    "Daily Routine"
  ],
  [
    "pt-a1-180",
    "Respondo aos e-mails urgentes pela manhã.",
    "Respondo",
    "I reply to urgent emails in the morning.",
    "Responder a = reply to.",
    "Daily Routine"
  ],
  [
    "pt-a1-181",
    "Almoço com meus colegas no refeitório.",
    "colegas",
    "I have lunch with my colleagues in the cafeteria.",
    "Colega = colleague.",
    "Daily Routine"
  ],
  [
    "pt-a1-182",
    "Volto para casa no fim da tarde de bicicleta.",
    "bicicleta",
    "I return home in the late afternoon by bicycle.",
    "De bicicleta = by bike.",
    "Daily Routine"
  ],
  [
    "pt-a1-183",
    "Faço exercícios na academia três vezes por semana.",
    "academia",
    "I work out at the gym three times a week.",
    "BR academia / PT ginásio.",
    "Daily Routine"
  ],
  [
    "pt-a1-184",
    "Preparo a mochila para o dia seguinte.",
    "seguinte",
    "I pack my backpack for the next day.",
    "Dia seguinte = next day.",
    "Daily Routine"
  ],
  [
    "pt-a1-185",
    "Leio vinte páginas antes de apagar a luz.",
    "apagar",
    "I read twenty pages before turning off the light.",
    "Apagar a luz = turn off the light.",
    "Daily Routine"
  ],
  [
    "pt-a1-186",
    "Vire à direita depois da praça central.",
    "direita",
    "Turn right after the central square.",
    "À direita = to the right.",
    "Directions"
  ],
  [
    "pt-a1-187",
    "Vire à esquerda na próxima esquina.",
    "esquerda",
    "Turn left at the next corner.",
    "À esquerda = to the left.",
    "Directions"
  ],
  [
    "pt-a1-188",
    "Siga sempre em frente até ver a igreja.",
    "em frente",
    "Go straight ahead until you see the church.",
    "Seguir em frente = go straight.",
    "Directions"
  ],
  [
    "pt-a1-189",
    "O correio fica ao lado da livraria antiga.",
    "correio",
    "The post office is next to the old bookstore.",
    "Ao lado de = next to.",
    "Directions"
  ],
  [
    "pt-a1-190",
    "A parada de ônibus fica em frente ao parque.",
    "parada",
    "The bus stop is across from the park.",
    "BR parada/ponto / PT paragem.",
    "Directions"
  ],
  [
    "pt-a1-191",
    "Atravesse a ponte com cuidado na faixa.",
    "faixa",
    "Cross the bridge carefully at the crosswalk.",
    "Faixa de pedestres = crosswalk.",
    "Directions"
  ],
  [
    "pt-a1-192",
    "O museu de arte fica a dez minutos a pé.",
    "a pé",
    "The art museum is ten minutes away on foot.",
    "A pé = on foot (no crase!).",
    "Directions"
  ],
  [
    "pt-a1-193",
    "Preciso comprar um bilhete de ida e volta.",
    "ida e volta",
    "I need to buy a round-trip ticket.",
    "Ida e volta = round-trip.",
    "Travel"
  ],
  [
    "pt-a1-194",
    "Qual é o portão de embarque deste voo?",
    "embarque",
    "What is the boarding gate for this flight?",
    "Portão de embarque = boarding gate.",
    "Travel"
  ],
  [
    "pt-a1-195",
    "O passaporte e o cartão estão no bolso.",
    "passaporte",
    "The passport and card are in the pocket.",
    "Bolso = pocket.",
    "Travel"
  ],
  [
    "pt-a1-196",
    "O quarto de hotel tem vista para o mar.",
    "vista",
    "The hotel room has a view of the sea.",
    "Vista para = view of.",
    "Travel"
  ],
  [
    "pt-a1-197",
    "O táxi leva vinte minutos até o centro.",
    "leva",
    "The taxi takes twenty minutes to downtown.",
    "Levar (time) = to take.",
    "Travel"
  ],
  [
    "pt-a1-198",
    "Gosto de tirar fotografias da arquitetura local.",
    "fotografias",
    "I like taking photographs of local architecture.",
    "Tirar foto = take a photo.",
    "Travel"
  ],
  [
    "pt-a1-199",
    "O mapa da cidade ajuda a descobrir becos.",
    "mapa",
    "The city map helps discover alleys.",
    "O mapa is masculine!",
    "Travel"
  ],
  [
    "pt-a1-200",
    "O guia turístico fala três idiomas bem.",
    "idiomas",
    "The tour guide speaks three languages well.",
    "O idioma is masculine!",
    "Travel"
  ],
  [
    "pt-a1-201",
    "Hoje faz muito calor e o céu está azul.",
    "calor",
    "Today it is very hot and the sky is blue.",
    "Fazer calor = be hot.",
    "Weather"
  ],
  [
    "pt-a1-202",
    "Amanhã vai chover forte no litoral norte.",
    "chover",
    "Tomorrow it is going to rain heavily on the north coast.",
    "Ir + infinitive near future.",
    "Weather"
  ],
  [
    "pt-a1-203",
    "O vento fresco sopra do oceano à tarde.",
    "sopra",
    "The cool breeze blows from the ocean in the afternoon.",
    "Soprar = to blow.",
    "Weather"
  ],
  [
    "pt-a1-204",
    "Há muitas nuvens cinzentas sobre a montanha.",
    "nuvens",
    "There are many gray clouds over the mountain.",
    "Nuvem → nuvens.",
    "Weather"
  ],
  [
    "pt-a1-205",
    "Na serra faz frio à noite mesmo no outono.",
    "frio",
    "In the mountains it gets cold at night even in autumn.",
    "Fazer frio = be cold.",
    "Weather"
  ],
  [
    "pt-a1-206",
    "A neblina cobre o vale logo ao amanhecer.",
    "neblina",
    "Mist covers the valley right at dawn.",
    "Amanhecer = dawn.",
    "Weather"
  ],
  [
    "pt-a1-207",
    "Depois da tempestade aparece um arco-íris.",
    "arco-íris",
    "After the storm a rainbow appears.",
    "Arco-íris = rainbow.",
    "Weather"
  ],
  [
    "pt-a1-208",
    "Uso protetor solar sempre que vou à praia.",
    "protetor solar",
    "I wear sunscreen whenever I go to the beach.",
    "Protetor solar = sunscreen.",
    "Weather"
  ],
  [
    "pt-a1-209",
    "No fim de semana vou visitar meus avós.",
    "vou visitar",
    "On the weekend I am going to visit my grandparents.",
    "Near future without \"a\".",
    "Near Future"
  ],
  [
    "pt-a1-210",
    "Nós vamos cozinhar massa caseira hoje.",
    "vamos cozinhar",
    "We are going to cook homemade pasta today.",
    "Massa = pasta.",
    "Near Future"
  ],
  [
    "pt-a1-211",
    "Eles vão alugar bicicletas perto do lago.",
    "vão alugar",
    "They are going to rent bicycles near the lake.",
    "Alugar = to rent.",
    "Near Future"
  ],
  [
    "pt-a1-212",
    "Você vai assistir ao jogo de futebol amanhã?",
    "vai assistir",
    "Are you going to watch the soccer match tomorrow?",
    "Assistir a = to watch.",
    "Near Future"
  ],
  [
    "pt-a1-213",
    "Ela vai começar aulas de violão em março.",
    "violão",
    "She is going to start acoustic guitar lessons in March.",
    "Violão = acoustic guitar (not violin!).",
    "Hobbies"
  ],
  [
    "pt-a1-214",
    "Eu adoro nadar no mar bem cedinho.",
    "nadar",
    "I love swimming in the sea nice and early.",
    "Adorar = to love.",
    "Hobbies"
  ],
  [
    "pt-a1-215",
    "Nós jogamos xadrez na praça aos sábados.",
    "xadrez",
    "We play chess in the square on Saturdays.",
    "Jogar xadrez = play chess.",
    "Hobbies"
  ],
  [
    "pt-a1-216",
    "Ele pinta aquarelas das casas coloridas.",
    "aquarelas",
    "He paints watercolors of the colorful houses.",
    "Aquarela = watercolor.",
    "Hobbies"
  ],
  [
    "pt-a1-217",
    "Minha amiga dança forró e samba muito bem.",
    "dança",
    "My friend dances forró and samba very well.",
    "Forró = Northeastern Brazilian dance.",
    "Hobbies"
  ],
  [
    "pt-a1-218",
    "Gosto de ouvir podcasts em português no carro.",
    "ouvir",
    "I like listening to podcasts in Portuguese in the car.",
    "Ouvir = to listen/hear.",
    "Hobbies"
  ],
  [
    "pt-a1-219",
    "Caminhamos na floresta para observar pássaros.",
    "observar",
    "We walk in the forest to watch birds.",
    "Observar = to observe/watch.",
    "Hobbies"
  ],
  [
    "pt-a1-220",
    "O ingresso do cinema está barato hoje.",
    "barato",
    "The movie ticket is cheap today.",
    "Barato = cheap; caro = expensive.",
    "Shopping"
  ],
  [
    "pt-a1-221",
    "Esta loja vende artesanato de cerâmica.",
    "artesanato",
    "This shop sells ceramic handicrafts.",
    "Artesanato = handicrafts.",
    "Shopping"
  ],
  [
    "pt-a1-222",
    "Quanto custa aquele chapéu de palha?",
    "chapéu",
    "How much does that straw hat cost?",
    "Chapéu = hat.",
    "Shopping"
  ],
  [
    "pt-a1-223",
    "Essa camisa verde serve perfeitamente em você.",
    "serve",
    "That green shirt fits you perfectly.",
    "Servir = to fit (clothes).",
    "Shopping"
  ],
  [
    "pt-a1-224",
    "Preciso de um número maior para este tênis.",
    "tênis",
    "I need a larger size for these sneakers.",
    "Tênis = sneakers (BR).",
    "Shopping"
  ],
  [
    "pt-a1-225",
    "Posso trocar este presente se não servir?",
    "trocar",
    "Can I exchange this gift if it doesn't fit?",
    "Trocar = to exchange.",
    "Shopping"
  ],
  [
    "pt-a1-226",
    "O caixa fica no fundo da livraria.",
    "caixa",
    "The checkout counter is at the back of the bookstore.",
    "O caixa = register/cashier.",
    "Shopping"
  ],
  [
    "pt-a1-227",
    "A promoção termina neste domingo à noite.",
    "promoção",
    "The sale ends this Sunday night.",
    "Promoção = sale/discount.",
    "Shopping"
  ],
  [
    "pt-a1-228",
    "O vendedor embrulhou o livro para presente.",
    "embrulhou",
    "The clerk wrapped the book as a gift.",
    "Embrulhar = to wrap.",
    "Shopping"
  ],
  [
    "pt-a1-229",
    "Estou com dor de cabeça e preciso descansar.",
    "dor de cabeça",
    "I have a headache and need to rest.",
    "Estar com + symptom.",
    "Health"
  ],
  [
    "pt-a1-230",
    "Estou com sede depois dessa caminhada longa.",
    "sede",
    "I am thirsty after this long walk.",
    "Estar com sede = be thirsty.",
    "Health"
  ],
  [
    "pt-a1-231",
    "Estou com fome, vamos almoçar agora?",
    "fome",
    "I am hungry, shall we have lunch now?",
    "Estar com fome = be hungry.",
    "Health"
  ],
  [
    "pt-a1-232",
    "Estou com sono porque dormi pouco ontem.",
    "sono",
    "I am sleepy because I slept little yesterday.",
    "Estar com sono = be sleepy.",
    "Health"
  ],
  [
    "pt-a1-233",
    "O médico recomendou repouso e muito líquido.",
    "repouso",
    "The doctor recommended rest and plenty of fluids.",
    "Repouso = rest.",
    "Health"
  ],
  [
    "pt-a1-234",
    "A receita médica fica na minha carteira.",
    "carteira",
    "The medical prescription is in my wallet.",
    "Carteira = wallet.",
    "Health"
  ],
  [
    "pt-a1-235",
    "Tomo um chá de camomila para dormir melhor.",
    "camomila",
    "I drink chamomile tea to sleep better.",
    "Camomila = chamomile.",
    "Health"
  ],
  [
    "pt-a1-236",
    "O ar puro da montanha faz bem à saúde.",
    "saúde",
    "Pure mountain air is good for one's health.",
    "Saúde = health.",
    "Health"
  ],
  [
    "pt-a1-237",
    "Meu computador novo é rápido e silencioso.",
    "silencioso",
    "My new computer is fast and quiet.",
    "Silencioso = quiet.",
    "Everyday"
  ],
  [
    "pt-a1-238",
    "A bateria do telefone acaba muito depressa.",
    "depressa",
    "The phone battery runs out very quickly.",
    "Depressa = quickly.",
    "Everyday"
  ],
  [
    "pt-a1-239",
    "Mando uma mensagem assim que chegar em casa.",
    "mensagem",
    "I'll send a message as soon as I get home.",
    "A mensagem is feminine!",
    "Everyday"
  ],
  [
    "pt-a1-240",
    "A senha do wi-fi está escrita no quadro.",
    "senha",
    "The wi-fi password is written on the board.",
    "BR senha / PT palavra-passe.",
    "Everyday"
  ],
  [
    "pt-a1-241",
    "Carrego o guarda-chuva na bolsa por precaução.",
    "precaução",
    "I carry the umbrella in my bag as a precaution.",
    "Por precaução = just in case.",
    "Everyday"
  ],
  [
    "pt-a1-242",
    "A biblioteca pública empresta livros de graça.",
    "de graça",
    "The public library lends books for free.",
    "De graça = for free.",
    "Everyday"
  ],
  [
    "pt-a1-243",
    "Escrevo cinco frases novas no meu caderno.",
    "frases",
    "I write five new sentences in my notebook.",
    "A frase = sentence.",
    "Everyday"
  ],
  [
    "pt-a1-244",
    "Repito as palavras em voz alta todos os dias.",
    "em voz alta",
    "I repeat the words aloud every day.",
    "Em voz alta = out loud.",
    "Everyday"
  ],
  [
    "pt-a1-245",
    "A pronúncia nasal melhora com prática diária.",
    "pronúncia",
    "Nasal pronunciation improves with daily practice.",
    "Pronúncia = pronunciation.",
    "Everyday"
  ],
  [
    "pt-a1-246",
    "Meu amigo brasileiro me ensina expressões novas.",
    "ensina",
    "My Brazilian friend teaches me new expressions.",
    "Ensinar = to teach.",
    "Everyday"
  ],
  [
    "pt-a1-247",
    "Entendo quase tudo quando falam com calma.",
    "quase",
    "I understand almost everything when they speak calmly.",
    "Quase = almost.",
    "Everyday"
  ],
  [
    "pt-a1-248",
    "Aprender um idioma abre portas incríveis.",
    "abre",
    "Learning a language opens incredible doors.",
    "Abrir (3sg) = abre.",
    "Everyday"
  ],
  [
    "pt-a1-249",
    "Cada pequeno passo conta nessa jornada.",
    "passo",
    "Every small step counts on this journey.",
    "Passo = step.",
    "Everyday"
  ],
  [
    "pt-a1-250",
    "Parabéns pelo seu progresso em português!",
    "progresso",
    "Congratulations on your progress in Portuguese!",
    "Progresso = progress.",
    "Everyday"
  ],
  ["pt-a1-251", "Levante o braço direito devagar, por favor.", "braço", "Raise your right arm slowly, please.", "O braço = arm.", "Body & Health"],
  ["pt-a1-252", "Minha perna esquerda dói depois da corrida.", "perna", "My left leg hurts after the run.", "A perna = leg.", "Body & Health"],
  ["pt-a1-253", "O médico pediu para abrir a boca devagar.", "boca", "The doctor asked to open the mouth slowly.", "A boca = mouth.", "Body & Health"],
  ["pt-a1-254", "Estou com dor de estômago hoje de manhã.", "estômago", "I have a stomachache this morning.", "O estômago = stomach.", "Body & Health"],
  ["pt-a1-255", "Meu irmão está doente e vai descansar em casa.", "doente", "My brother is sick and is going to rest at home.", "Estar doente = to be sick (invariable for m./f.).", "Body & Health"],
  ["pt-a1-256", "Depois de um dia longo, só quero ir para a cama.", "cama", "After a long day, I just want to go to bed.", "A cama = bed.", "Home"],
  ["pt-a1-257", "O tempo está muito ruim hoje, com chuva forte.", "ruim", "The weather is very bad today, with heavy rain.", "Ruim = bad (common in BR; mau/má also used in PT).", "Adjectives"],
  ["pt-a1-258", "Com prática diária, português fica cada vez mais fácil.", "fácil", "With daily practice, Portuguese gets easier and easier.", "Fácil = easy; difícil = difficult.", "Adjectives"],
  ["pt-a1-259", "Nossa reunião começa exatamente às onze horas.", "onze", "Our meeting starts at exactly eleven o’clock.", "Onze = eleven.", "Numbers"]
];

export const ptDeckA1Extra: DeckCard[] = mapPtDeck('A1', 'top-500', ROWS);

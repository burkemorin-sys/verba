import { DeckCard } from '../../types';
import { mapPtDeck, PtDeckTuple } from './deck';

const ROWS: PtDeckTuple[] = [
  [
    "pt-c2-1",
    "Malgrado os entraves burocráticos iniciais, o consórcio inaugurou o observatório no prazo.",
    "Malgrado",
    "Despite the initial bureaucratic hurdles, the consortium inaugurated the observatory on schedule.",
    "Erudite concessive preposition (= apesar de).",
    "Erudite"
  ],
  [
    "pt-c2-2",
    "Outrossim, cumpre salientar que os dados preliminares exigem replicação independente.",
    "Outrossim",
    "Furthermore, it must be highlighted that preliminary data require independent replication.",
    "High-register additive adverb.",
    "Erudite"
  ],
  [
    "pt-c2-3",
    "Rejeitou-se o recurso interposto, porquanto carecia de embasamento documental sólido.",
    "porquanto",
    "The filed appeal was rejected, inasmuch as it lacked solid documentary grounding.",
    "Erudite causal conjunction.",
    "Erudite"
  ],
  [
    "pt-c2-4",
    "Os ensaios confirmaram a eficácia do composto; destarte, autorizou-se a fase três.",
    "destarte",
    "The trials confirmed the compound's efficacy; consequently, phase three was authorized.",
    "Erudite conclusive adverb (= portanto).",
    "Erudite"
  ],
  [
    "pt-c2-5",
    "Faz-se mister preservar a independência editorial das emissoras públicas de rádio.",
    "Faz-se mister",
    "It is necessary to preserve the editorial independence of public radio broadcasters.",
    "Classic C2 impersonal necessity.",
    "Erudite"
  ],
  [
    "pt-c2-6",
    "Conquanto a redação pareça concisa, cada dispositivo encerra consequências jurídicas vastas.",
    "dispositivo",
    "Although the wording seems concise, each legal provision carries vast legal consequences.",
    "Dispositivo = statutory provision.",
    "Law"
  ],
  [
    "pt-c2-7",
    "Antes de ratificar o tratado, a delegação decidiu retificar duas cláusulas ambíguas.",
    "ratificar",
    "Before ratifying the treaty, the delegation decided to rectify two ambiguous clauses.",
    "Ratificar (confirm) vs retificar (correct).",
    "Paronyms"
  ],
  [
    "pt-c2-8",
    "A comissão precisou retificar o balanço após identificar um erro de arredondamento.",
    "retificar",
    "The committee had to rectify the balance sheet after spotting a rounding error.",
    "Retificar = correct.",
    "Paronyms"
  ],
  [
    "pt-c2-9",
    "Um eminente historiador alertou para o risco iminente de degradação do manuscrito.",
    "iminente",
    "An eminent historian warned of the imminent risk of manuscript degradation.",
    "Eminente (distinguished) vs iminente (imminent).",
    "Paronyms"
  ],
  [
    "pt-c2-10",
    "O tribunal deferiu o pedido liminar de proteção aos arquivos históricos municipais.",
    "deferiu",
    "The court granted the preliminary injunction protecting the municipal historical archives.",
    "Deferir (grant) vs diferir (differ/postpone).",
    "Paronyms"
  ],
  [
    "pt-c2-11",
    "As duas abordagens diferem substancialmente quanto ao método de amostragem.",
    "diferem",
    "The two approaches differ substantially regarding the sampling method.",
    "Diferir = to differ.",
    "Paronyms"
  ],
  [
    "pt-c2-12",
    "A autarquia multou a construtora por infringir o código de proteção costeira.",
    "infringir",
    "The regulatory agency fined the builder for violating the coastal protection code.",
    "Infringir (violate) vs infligir (inflict).",
    "Paronyms"
  ],
  [
    "pt-c2-13",
    "A seca prolongada infligiu perdas severas aos pequenos produtores do semiárido.",
    "infligiu",
    "The prolonged drought inflicted severe losses on smallholders in the semi-arid region.",
    "Infligir = inflict.",
    "Paronyms"
  ],
  [
    "pt-c2-14",
    "A fiscalização atestou o rigoroso cumprimento das normas ambientais vigentes.",
    "cumprimento",
    "Inspectors attested to strict fulfillment of current environmental standards.",
    "Cumprimento (fulfillment/greeting) vs comprimento (length).",
    "Paronyms"
  ],
  [
    "pt-c2-15",
    "O comprimento total da galeria subterrânea ultrapassa três quilômetros.",
    "comprimento",
    "The total length of the underground gallery exceeds three kilometers.",
    "Comprimento = physical length.",
    "Paronyms"
  ],
  [
    "pt-c2-16",
    "Cumpre discriminar com rigor cada rubrica do orçamento anual da fundação.",
    "discriminar",
    "We must itemize/distinguish each line item of the foundation's annual budget rigorously.",
    "Discriminar (distinguish/itemize) vs descriminar (decriminalize).",
    "Paronyms"
  ],
  [
    "pt-c2-17",
    "O debate jurídico analisou os efeitos de descriminar condutas administrativas menores.",
    "descriminar",
    "The legal debate examined the effects of decriminalizing minor administrative offenses.",
    "Descriminar = decriminalize.",
    "Paronyms"
  ],
  [
    "pt-c2-18",
    "O parecerista assinalou a prescrição do prazo para cobrança de débitos antigos.",
    "prescrição",
    "The legal reviewer noted the expiration of the statute of limitations for old debts.",
    "Prescrição (statute of limitations/prescription) vs proscrição (banishment).",
    "Paronyms"
  ],
  [
    "pt-c2-19",
    "Na era digital, a proscrição de livros cedeu lugar a formas sutis de desinformação.",
    "proscrição",
    "In the digital era, the banning of books gave way to subtle forms of disinformation.",
    "Proscrição = proscription/banishment.",
    "Paronyms"
  ],
  [
    "pt-c2-20",
    "O projeto emergiu das ruínas da fábrica como polo exemplar de economia criativa.",
    "emergiu",
    "The project emerged from the factory ruins as an exemplary hub of creative economy.",
    "Emergir (rise/emerge) vs imergir (submerge).",
    "Paronyms"
  ],
  [
    "pt-c2-21",
    "Ao imergir nos arquivos coloniais, a pesquisadora descobriu mapas esquecidos.",
    "imergir",
    "Upon immersing herself in colonial archives, the researcher discovered forgotten maps.",
    "Imergir = immerse/submerge.",
    "Paronyms"
  ],
  [
    "pt-c2-22",
    "O cronista soube captar o espírito incipiente de uma geração prestes a despontar.",
    "incipiente",
    "The chronicler captured the nascent spirit of a generation about to break through.",
    "Incipiente (nascent/beginning) vs insipiente (ignorant).",
    "Paronyms"
  ],
  [
    "pt-c2-23",
    "Raras vezes se presenciou tamanha convergência entre academia e setor produtivo.",
    "Raras vezes",
    "Rarely has such convergence been witnessed between academia and the productive sector.",
    "Fronted adverbial + inversion + próclise.",
    "Syntax"
  ],
  [
    "pt-c2-24",
    "Uns buscavam aplauso imediato; outros, a permanência silenciosa da obra.",
    "outros,",
    "Some sought immediate applause; others, the silent endurance of the work.",
    "Comma marks zeugma/ellipsis of \"buscavam\".",
    "Syntax"
  ],
  [
    "pt-c2-25",
    "À beira do cais erguia-se o sobrado onde o navegador redigira suas cartas.",
    "erguia-se",
    "At the edge of the quay rose the townhouse where the navigator had penned his letters.",
    "Inverted subject-verb literary cadence.",
    "Syntax"
  ],
  [
    "pt-c2-26",
    "Não fora a intervenção tempestiva da equipe, o acervo ter-se-ia perdido.",
    "ter-se-ia",
    "Had it not been for the team's timely intervention, the archive would have been lost.",
    "Literary pluperfect condition + mesóclise.",
    "Syntax"
  ],
  [
    "pt-c2-27",
    "Tal era a limpidez do estilo que o leitor atravessava quinhentas páginas sem fadiga.",
    "limpidez",
    "Such was the clarity of style that the reader crossed five hundred pages without fatigue.",
    "Periodic syntax.",
    "Syntax"
  ],
  [
    "pt-c2-28",
    "Aplica-se a regra geral, ressalvado o disposto no parágrafo único deste artigo.",
    "ressalvado o disposto",
    "The general rule applies, except as provided in the sole paragraph of this article.",
    "Standard Lusophone statutory formula.",
    "Law"
  ],
  [
    "pt-c2-29",
    "O acordo produz efeitos imediatos, sem prejuízo de revisão técnica bienal.",
    "sem prejuízo de",
    "The agreement takes immediate effect, without prejudice to biennial technical review.",
    "Legal formula.",
    "Law"
  ],
  [
    "pt-c2-30",
    "A sentença transitada em julgado consolidou a jurisprudência sobre direito autoral.",
    "transitada em julgado",
    "The final unappealable ruling consolidated case law on copyright.",
    "Legal C2 mastery.",
    "Law"
  ],
  [
    "pt-c2-31",
    "O decreto entrou em vigor na data de sua publicação no Diário Oficial.",
    "em vigor",
    "The decree entered into force on the date of its publication in the Official Gazette.",
    "Entrar em vigor = take effect.",
    "Law"
  ],
  [
    "pt-c2-32",
    "O relator fundamentou seu voto com precisão doutrinária e clareza exemplares.",
    "doutrinária",
    "The rapporteur grounded his vote with exemplary doctrinal precision and clarity.",
    "Relator = judicial/parliamentary rapporteur.",
    "Law"
  ],
  [
    "pt-c2-33",
    "A cláusula leonina foi declarada nula por violar o princípio da boa-fé objetiva.",
    "leonina",
    "The one-sided/unconscionable clause was declared void for breaching objective good faith.",
    "Cláusula leonina = grossly unfair clause.",
    "Law"
  ],
  [
    "pt-c2-34",
    "A petição inicial instruiu os autos com farta documentação comprobatória.",
    "autos",
    "The initial complaint supplied the court record with abundant supporting documentation.",
    "Autos = formal case file/docket.",
    "Law"
  ],
  [
    "pt-c2-35",
    "O ministério público ajuizou ação civil pública em defesa do patrimônio arqueológico.",
    "ajuizou",
    "The public prosecutor's office filed a public civil action defending archaeological heritage.",
    "Ajuizar = file (a lawsuit).",
    "Law"
  ],
  [
    "pt-c2-36",
    "Na prosa machadiana, a digressão irônica desestabiliza o pacto convencional de leitura.",
    "digressão",
    "In Machado de Assis's prose, ironic digression destabilizes the conventional reading pact.",
    "Brazilian literary canon.",
    "Literature"
  ],
  [
    "pt-c2-37",
    "Os heterônimos de Fernando Pessoa encarnam filosofias irreconciliáveis sob uma só assinatura.",
    "irreconciliáveis",
    "Fernando Pessoa's heteronyms embody irreconcilable philosophies under a single signature.",
    "Portuguese literary canon.",
    "Literature"
  ],
  [
    "pt-c2-38",
    "Clarice Lispector converte o instante doméstico em vertigem metafísica e epifania.",
    "vertigem",
    "Clarice Lispector turns the domestic moment into metaphysical vertigo and epiphany.",
    "Brazilian modernist canon.",
    "Literature"
  ],
  [
    "pt-c2-39",
    "José Saramago subverte a pontuação escolar para restituir à escrita o fôlego da voz.",
    "restituir",
    "José Saramago subverts schoolroom punctuation to restore the breath of voice to writing.",
    "Nobel laureate style.",
    "Literature"
  ],
  [
    "pt-c2-40",
    "Guimarães Rosa recriou o sertão mineiro forjando neologismos de rara potência poética.",
    "forjando",
    "Guimarães Rosa recreated the Minas backlands by forging neologisms of rare poetic power.",
    "Grande Sertão: Veredas.",
    "Literature"
  ],
  [
    "pt-c2-41",
    "Eça de Queirós retratou a sociedade oitocentista com ironia cortante e olhar cinematográfico.",
    "oitocentista",
    "Eça de Queirós portrayed 19th-century society with biting irony and a cinematic eye.",
    "Oitocentista = 19th-century.",
    "Literature"
  ],
  [
    "pt-c2-42",
    "Os Lusíadas, de Camões, fundiram epopeia clássica, navegação atlântica e lirismo vernáculo.",
    "vernáculo",
    "Camões's The Lusiads fused classical epic, Atlantic navigation, and vernacular lyricism.",
    "Vernáculo = native/vernacular.",
    "Literature"
  ],
  [
    "pt-c2-43",
    "Cecília Meireles esculpiu versos de musicalidade aérea marcados pela transitoriedade do tempo.",
    "transitoriedade",
    "Cecília Meireles sculpted verses of airy musicality marked by time's transience.",
    "Brazilian poetry.",
    "Literature"
  ],
  [
    "pt-c2-44",
    "Mia Couto demonstra como o português moçambicano inventa palavras onde o dicionário cala.",
    "cala",
    "Mia Couto shows how Mozambican Portuguese invents words where the dictionary falls silent.",
    "Lusophone Africa.",
    "Literature"
  ],
  [
    "pt-c2-45",
    "A poesia de Carlos Drummond de Andrade equilibra pudor mineiro, humor seco e consciência cívica.",
    "pudor",
    "Carlos Drummond de Andrade's poetry balances Minas restraint, dry humor, and civic conscience.",
    "Pudor = restraint/modesty.",
    "Literature"
  ],
  [
    "pt-c2-46",
    "Os achados corroboram a hipótese nula apenas no subgrupo com seguimento inferior a um ano.",
    "corroboram",
    "The findings corroborate the null hypothesis only in the subgroup with under one year follow-up.",
    "Scientific writing.",
    "Science"
  ],
  [
    "pt-c2-47",
    "O estudo controlou fatores de confusão e mitigou o viés de seleção por pareamento.",
    "pareamento",
    "The study controlled confounders and mitigated selection bias through matching.",
    "Epidemiology/biostatistics.",
    "Science"
  ],
  [
    "pt-c2-48",
    "O intervalo de confiança estreito reforça a robustez estatística da estimativa primária.",
    "intervalo de confiança",
    "The narrow confidence interval reinforces the statistical robustness of the primary estimate.",
    "Clinical research.",
    "Science"
  ],
  [
    "pt-c2-49",
    "A heterogeneidade entre centros hospitalares impediu uma meta-análise direta sem estratificação.",
    "estratificação",
    "Heterogeneity across hospital centers prevented direct meta-analysis without stratification.",
    "Clinical methodology.",
    "Science"
  ],
  [
    "pt-c2-50",
    "A validação externa em coortes diversas é indispensável antes de implantar um modelo clínico.",
    "coortes",
    "External validation in diverse cohorts is indispensable before deploying a clinical model.",
    "Coorte = cohort.",
    "Science"
  ],
  [
    "pt-c2-51",
    "A sensibilidade elevada do teste de rastreamento compensa a necessidade de exame confirmatório.",
    "rastreamento",
    "The screening test's high sensitivity offsets the need for a confirmatory exam.",
    "Rastreamento = medical screening.",
    "Clinical"
  ],
  [
    "pt-c2-52",
    "O parecer da comissão de ética condicionou o ensaio à anonimização integral dos prontuários.",
    "anonimização",
    "The ethics committee's opinion conditioned the trial on full anonymization of records.",
    "Clinical governance.",
    "Clinical"
  ],
  [
    "pt-c2-53",
    "A acurácia diagnóstica aumentou quando radiologistas atuaram em sinergia com o algoritmo.",
    "acurácia",
    "Diagnostic accuracy rose when radiologists worked in synergy with the algorithm.",
    "Radiology + AI.",
    "Clinical"
  ],
  [
    "pt-c2-54",
    "Não me leve a mal, mas prefiro explicitar esta divergência antes de firmarmos o pacto.",
    "Não me leve a mal",
    "Don't take it the wrong way, but I prefer to voice this divergence before sealing the pact.",
    "Pragmatic face-saving.",
    "Pragmatics"
  ],
  [
    "pt-c2-55",
    "Com o devido respeito, permito-me dissentir da premissa econômica que sustenta o anexo.",
    "dissentir",
    "With all due respect, allow me to dissent from the economic premise underlying the appendix.",
    "Diplomatic disagreement.",
    "Pragmatics"
  ],
  [
    "pt-c2-56",
    "No trato social brasileiro, o \"vamos combinar\" frequentemente funciona como despedida afetuosa.",
    "afetuosa",
    "In Brazilian social interaction, \"let's plan something\" often functions as a warm farewell.",
    "Intercultural pragmatics.",
    "Pragmatics"
  ],
  [
    "pt-c2-57",
    "A franqueza direta do interlocutor português traduz transparência, jamais descortesia.",
    "descortesia",
    "A Portuguese speaker's direct frankness conveys transparency, never discourtesy.",
    "BR vs PT pragmatics.",
    "Pragmatics"
  ],
  [
    "pt-c2-58",
    "Água mole em pedra dura tanto bate até que fura — eis a lição da constância diária.",
    "fura",
    "Soft water on hard stone strikes until it pierces through — behold the lesson of daily constancy.",
    "Beloved Lusophone proverb.",
    "Proverbs"
  ],
  [
    "pt-c2-59",
    "De grão em grão a galinha enche o papo, lembrava minha avó a cada pequeno avanço.",
    "papo",
    "Grain by grain the hen fills her crop, my grandmother reminded me at each small step.",
    "Proverb on steady accumulation.",
    "Proverbs"
  ],
  [
    "pt-c2-60",
    "Quem não tem cão caça com gato: a criatividade prospera justamente sob escassez.",
    "caça",
    "Who has no dog hunts with a cat: creativity thrives precisely under scarcity.",
    "Proverb on resourcefulness.",
    "Proverbs"
  ],
  [
    "pt-c2-61",
    "Devagar se vai ao longe, sobretudo quando a travessia exige fôlego intelectual.",
    "ao longe",
    "Slow and steady goes far, especially when the crossing demands intellectual stamina.",
    "Proverb on endurance.",
    "Proverbs"
  ],
  [
    "pt-c2-62",
    "Em casa de ferreiro o espeto é de pau, brincou o arquiteto olhando a própria reforma.",
    "ferreiro",
    "In the blacksmith's house the skewer is wooden, joked the architect looking at his own remodel.",
    "Proverb (= cobbler's children have no shoes).",
    "Proverbs"
  ],
  [
    "pt-c2-63",
    "A pressa é inimiga da perfeição, principalmente na revisão final de um laudo.",
    "inimiga",
    "Haste is the enemy of perfection, especially in the final review of a diagnostic report.",
    "Proverb on care.",
    "Proverbs"
  ],
  [
    "pt-c2-64",
    "Onde há fumaça há fogo, mas o jornalismo sério aguarda provas antes de publicar.",
    "fumaça",
    "Where there's smoke there's fire, yet serious journalism waits for proof before publishing.",
    "Proverb + media ethics.",
    "Proverbs"
  ],
  [
    "pt-c2-65",
    "O barato às vezes sai caro quando se sacrifica durabilidade em troca de desconto imediato.",
    "sai caro",
    "Cheap sometimes turns out costly when durability is sacrificed for an immediate discount.",
    "Proverb on value.",
    "Proverbs"
  ],
  [
    "pt-c2-66",
    "A escolha do verbo \"alegar\" na manchete insinua ceticismo editorial antes do primeiro parágrafo.",
    "insinua",
    "Choosing the verb \"allege\" in the headline insinuates editorial skepticism before paragraph one.",
    "Critical discourse analysis.",
    "Media"
  ],
  [
    "pt-c2-67",
    "A nominalização excessiva apaga o agente responsável e naturaliza decisões políticas controversas.",
    "apaga",
    "Excessive nominalization erases the responsible agent and naturalizes controversial policy choices.",
    "Discourse analysis.",
    "Media"
  ],
  [
    "pt-c2-68",
    "Examinar os pressupostos ocultos de uma pergunta evita cair em falsos dilemas.",
    "pressupostos",
    "Examining a question's hidden presuppositions avoids falling into false dilemmas.",
    "Critical thinking.",
    "Media"
  ],
  [
    "pt-c2-69",
    "O enquadramento midiático seleciona quais fatos ganham relevo e quais permanecem na penumbra.",
    "enquadramento",
    "Media framing selects which facts gain prominence and which remain in the shadows.",
    "Penumbra = dim light/shadows.",
    "Media"
  ],
  [
    "pt-c2-70",
    "Malogrou-se a tentativa de consenso em razão da intransigência de setores minoritários.",
    "Malogrou-se",
    "The attempt at consensus failed due to the intransigence of minority factions.",
    "High-register verb malograr-se (= fail).",
    "Register"
  ],
  [
    "pt-c2-71",
    "A clareza cristalina importa infinitamente mais do que o ornamento empolado e vazio.",
    "empolado",
    "Crystal clarity matters infinitely more than pompous, empty ornament.",
    "Empolado = bombastic/pompous.",
    "Register"
  ],
  [
    "pt-c2-72",
    "Alternar com naturalidade do botequim à tribuna é a prova cabal do domínio C2.",
    "prova cabal",
    "Switching naturally from corner bar to lectern is conclusive proof of C2 mastery.",
    "Prova cabal = conclusive proof.",
    "Register"
  ],
  [
    "pt-c2-73",
    "Cumpre zelar pela concisão sem sacrificar a precisão semântica exigida pelo gênero.",
    "zelar",
    "We must watch over concision without sacrificing the semantic precision required by the genre.",
    "Zelar por = look after/guard.",
    "Register"
  ],
  [
    "pt-c2-74",
    "A sutileza pragmática revela-se tanto no que se pronuncia quanto na pausa calculada.",
    "calculada",
    "Pragmatic subtlety reveals itself as much in what is spoken as in the measured pause.",
    "Communication mastery.",
    "Pragmatics"
  ],
  [
    "pt-c2-75",
    "A arquitetura pombalina legou a Lisboa um testemunho pétreo de racionalidade e resiliência.",
    "pétreo",
    "Pombaline architecture bequeathed Lisbon a stone testimony of rationality and resilience.",
    "Pétreo = made of stone / unshakable.",
    "History"
  ],
  [
    "pt-c2-76",
    "A bioeconomia amazônica exige repartição equânime de benefícios com povos guardiões da floresta.",
    "equânime",
    "The Amazonian bioeconomy requires equitable benefit-sharing with forest guardian peoples.",
    "Equânime = fair/even-handed.",
    "Policy"
  ],
  [
    "pt-c2-77",
    "A soberania tecnológica não significa isolamento, mas capacidade autônoma de escolha estratégica.",
    "soberania",
    "Technological sovereignty does not mean isolation, but autonomous capacity for strategic choice.",
    "Policy discourse.",
    "Policy"
  ],
  [
    "pt-c2-78",
    "O escrutínio parlamentar fortalece-se quando amparado por assessorias técnicas independentes.",
    "amparado",
    "Parliamentary scrutiny grows stronger when backed by independent technical advisory bodies.",
    "Amparar = support/back up.",
    "Policy"
  ],
  [
    "pt-c2-79",
    "A desinformação algorítmica corrói o espaço público ao premiar indignação em detrimento da nuance.",
    "em detrimento da",
    "Algorithmic disinformation erodes the public sphere by rewarding outrage at the expense of nuance.",
    "Em detrimento de = at the expense of.",
    "Policy"
  ],
  [
    "pt-c2-80",
    "A diplomacia climática lusófona pode articular florestas tropicais e oceanos sob agenda comum.",
    "articular",
    "Lusophone climate diplomacy can link tropical forests and oceans under a shared agenda.",
    "CPLP diplomacy.",
    "Policy"
  ],
  [
    "pt-c2-81",
    "A transição justa assegura que trabalhadores de setores em declínio não sejam deixados à margem.",
    "à margem",
    "A just transition ensures workers in declining sectors are not left on the margins.",
    "Deixar à margem = marginalize.",
    "Policy"
  ],
  [
    "pt-c2-82",
    "O mecenato cultural privado complementa, mas não substitui, o fomento estatal contínuo.",
    "fomento",
    "Private cultural patronage complements, but does not replace, continuous public funding.",
    "Fomento = promotion/funding.",
    "Policy"
  ],
  [
    "pt-c2-83",
    "A reforma curricular procurou conciliar letramento científico, artes e pensamento computacional.",
    "letramento",
    "The curricular reform sought to reconcile scientific literacy, arts, and computational thinking.",
    "Letramento = functional literacy.",
    "Education"
  ],
  [
    "pt-c2-84",
    "A avaliação formativa diagnostica lacunas a tempo de corrigir a rota pedagógica.",
    "formativa",
    "Formative assessment diagnoses gaps in time to correct the pedagogical course.",
    "Education policy.",
    "Education"
  ],
  [
    "pt-c2-85",
    "O plurilinguismo nas fronteiras sul-americanas constitui riqueza cultural, nunca obstáculo.",
    "plurilinguismo",
    "Multilingualism along South American borders constitutes cultural wealth, never an obstacle.",
    "Language policy.",
    "Language"
  ],
  [
    "pt-c2-86",
    "A vitalidade do galego-português medieval ainda ecoa nas cantigas de amigo e de amor.",
    "cantigas",
    "The vitality of medieval Galician-Portuguese still echoes in the cantigas de amigo and de amor.",
    "Origins of Portuguese literature.",
    "History"
  ],
  [
    "pt-c2-87",
    "O barroco luso-brasileiro dialoga com a luz tropical em curvas que parecem desafiar a gravidade.",
    "luso-brasileiro",
    "Luso-Brazilian Baroque dialogues with tropical light in curves that seem to defy gravity.",
    "Art history.",
    "Culture"
  ],
  [
    "pt-c2-88",
    "A música eletroacústica contemporânea expande o timbre dos instrumentos tradicionais brasileiros.",
    "eletroacústica",
    "Contemporary electroacoustic music expands the timbre of traditional Brazilian instruments.",
    "Music criticism.",
    "Culture"
  ],
  [
    "pt-c2-89",
    "A fotografia autoral recusa o cartão-postal previsível para interrogar as tensões do território.",
    "autoral",
    "Auteur photography rejects the predictable postcard to interrogate territorial tensions.",
    "Art criticism.",
    "Culture"
  ],
  [
    "pt-c2-90",
    "O teatro documental entrelaça depoimentos reais e ficção para iluminar memórias silenciadas.",
    "entrelaça",
    "Documentary theater interweaves real testimony and fiction to illuminate silenced memories.",
    "Entrelaçar = interweave.",
    "Culture"
  ],
  [
    "pt-c2-91",
    "A restauração de filmes em nitrato salvou registros preciosos do cinema silencioso português.",
    "registros",
    "Restoring nitrate films saved precious records of Portuguese silent cinema.",
    "Film preservation.",
    "Culture"
  ],
  [
    "pt-c2-92",
    "A crítica literária rigorosa não decreta sentenças; abre caminhos inesperados de leitura.",
    "decreta",
    "Rigorous literary criticism does not hand down verdicts; it opens unexpected paths of reading.",
    "Literary criticism.",
    "Literature"
  ],
  [
    "pt-c2-93",
    "A tradução de poesia assemelha-se à transcriação musical: exige reinventar a forma sem trair o pulso.",
    "transcriação",
    "Translating poetry resembles musical transcreation: reinventing form without betraying pulse.",
    "Concept coined by Haroldo de Campos!",
    "Literature"
  ],
  [
    "pt-c2-94",
    "O ensaio filosófico em língua portuguesa encontra na clareza estilística sua maior aliada.",
    "aliada",
    "Philosophical essay writing in Portuguese finds its greatest ally in stylistic clarity.",
    "Philosophy register.",
    "Literature"
  ],
  [
    "pt-c2-95",
    "A historiografia recente revisita fontes periféricas que ampliam a compreensão do mundo atlântico.",
    "historiografia",
    "Recent historiography revisits peripheral sources that broaden understanding of the Atlantic world.",
    "History register.",
    "History"
  ],
  [
    "pt-c2-96",
    "A cartografia renascentista portuguesa transformou relatos de navegadores em ciência empírica.",
    "cartografia",
    "Portuguese Renaissance cartography turned navigators' accounts into empirical science.",
    "History of science.",
    "History"
  ],
  [
    "pt-c2-97",
    "A arquitetura vernácula do Nordeste brasileiro oferece lições magistrais de conforto térmico.",
    "vernácula",
    "Vernacular architecture of Northeastern Brazil offers masterly lessons in thermal comfort.",
    "Architecture.",
    "Culture"
  ],
  [
    "pt-c2-98",
    "A gastronomia ancestral indígena legou técnicas sofisticadas de fermentação e manejo da mandioca.",
    "legou",
    "Ancestral Indigenous gastronomy bequeathed sophisticated fermentation and cassava-processing techniques.",
    "Legar = bequeath.",
    "Culture"
  ],
  [
    "pt-c2-99",
    "A conservação de manuscritos raros exige controle estrito de umidade, luminosidade e acidez.",
    "acidez",
    "Conserving rare manuscripts requires strict control of humidity, light, and acidity.",
    "Archival science.",
    "Culture"
  ],
  [
    "pt-c2-100",
    "O equilíbrio entre memória histórica e inovação urbana define as cidades mais inspiradoras.",
    "inspiradoras",
    "The balance between historical memory and urban innovation defines the most inspiring cities.",
    "Urbanism.",
    "Society"
  ],
  [
    "pt-c2-101",
    "A jurisprudência constitucional evoluirá à medida que novas tecnologias redefinam a privacidade.",
    "evoluirá",
    "Constitutional case law will evolve as new technologies redefine privacy.",
    "Law + technology.",
    "Law"
  ],
  [
    "pt-c2-102",
    "A prestação de contas em linguagem cidadã aproxima o orçamento público da compreensão popular.",
    "prestação de contas",
    "Accountability in plain civic language brings the public budget closer to everyday understanding.",
    "Civic transparency.",
    "Policy"
  ],
  [
    "pt-c2-103",
    "A cooperação acadêmica sul-sul multiplica soluções adaptadas a ecossistemas tropicais.",
    "sul-sul",
    "South-South academic cooperation multiplies solutions adapted to tropical ecosystems.",
    "Global science.",
    "Science"
  ],
  [
    "pt-c2-104",
    "O rigor estatístico impede que flutuações aleatórias sejam celebradas como tendências duradouras.",
    "flutuações",
    "Statistical rigor prevents random fluctuations from being celebrated as lasting trends.",
    "Data literacy.",
    "Science"
  ],
  [
    "pt-c2-105",
    "A revisão sistemática sintetiza décadas de evidência clínica para orientar diretrizes médicas.",
    "revisão sistemática",
    "Systematic review synthesizes decades of clinical evidence to guide medical guidelines.",
    "Evidence-based medicine.",
    "Clinical"
  ],
  [
    "pt-c2-106",
    "A medicina centrada na pessoa concilia precisão tecnológica com escuta biográfica atenta.",
    "biográfica",
    "Person-centered medicine reconciles technological precision with attentive biographical listening.",
    "Medical humanities.",
    "Clinical"
  ],
  [
    "pt-c2-107",
    "A bioética contemporânea enfrenta dilemas inéditos diante da convergência entre biologia e computação.",
    "convergência",
    "Contemporary bioethics faces unprecedented dilemmas amid the convergence of biology and computing.",
    "Bioethics.",
    "Science"
  ],
  [
    "pt-c2-108",
    "A comunicação de risco em saúde pública requer transparência sobre incertezas científicas.",
    "incertezas",
    "Risk communication in public health requires transparency about scientific uncertainties.",
    "Public health.",
    "Clinical"
  ],
  [
    "pt-c2-109",
    "O planejamento hídrico de longo prazo precisa contemplar cenários climáticos extremos.",
    "contemplar",
    "Long-term water planning must account for extreme climate scenarios.",
    "Contemplar = account for/include.",
    "Policy"
  ],
  [
    "pt-c2-110",
    "A proteção dos recifes profundos da foz do Amazonas mobilizou oceanógrafos internacionais.",
    "foz",
    "Protecting deep reefs at the mouth of the Amazon mobilized international oceanographers.",
    "Foz = river mouth/estuary.",
    "Environment"
  ],
  [
    "pt-c2-111",
    "A resiliência costeira combina infraestrutura verde, dunas restauradas e alertas precoces.",
    "alertas",
    "Coastal resilience combines green infrastructure, restored dunes, and early warnings.",
    "Climate adaptation.",
    "Environment"
  ],
  [
    "pt-c2-112",
    "A economia de baixo carbono recompensa indústrias que inovam em eficiência desde já.",
    "baixo carbono",
    "The low-carbon economy rewards industries that innovate in efficiency right now.",
    "Green economics.",
    "Economics"
  ],
  [
    "pt-c2-113",
    "A estabilidade institucional reduz prêmios de risco e barateia o financiamento de longo prazo.",
    "prêmios de risco",
    "Institutional stability lowers risk premiums and cheapens long-term financing.",
    "Macroeconomics.",
    "Economics"
  ],
  [
    "pt-c2-114",
    "A concorrência saudável estimula qualidade sem sacrificar direitos básicos do consumidor.",
    "concorrência",
    "Healthy competition stimulates quality without sacrificing basic consumer rights.",
    "Economics.",
    "Economics"
  ],
  [
    "pt-c2-115",
    "O cooperativismo de crédito fortalece economias locais ao reinvestir poupança na própria região.",
    "poupança",
    "Credit unions strengthen local economies by reinvesting savings in the region itself.",
    "Poupança = savings.",
    "Economics"
  ],
  [
    "pt-c2-116",
    "A ética na governança de dados exige minimização de coleta e finalidade explicitamente declarada.",
    "finalidade",
    "Ethics in data governance demands data minimization and explicitly stated purpose.",
    "LGPD / GDPR register.",
    "Technology"
  ],
  [
    "pt-c2-117",
    "A auditabilidade de sistemas decisórios automatizados tornou-se salvaguarda democrática essencial.",
    "salvaguarda",
    "Auditability of automated decision systems has become an essential democratic safeguard.",
    "AI governance.",
    "Technology"
  ],
  [
    "pt-c2-118",
    "O software livre fomentou comunidades globais de engenharia colaborativa também na lusofonia.",
    "colaborativa",
    "Free/open-source software fostered global communities of collaborative engineering across Lusophony too.",
    "Tech culture.",
    "Technology"
  ],
  [
    "pt-c2-119",
    "A acessibilidade digital garante que pessoas com deficiência naveguem com plena autonomia.",
    "acessibilidade",
    "Digital accessibility ensures people with disabilities navigate with full autonomy.",
    "Inclusive design.",
    "Technology"
  ],
  [
    "pt-c2-120",
    "A escrita técnica impecável elimina jargões opacos e privilegia verbos de ação concretos.",
    "opacos",
    "Impeccable technical writing eliminates opaque jargon and favors concrete action verbs.",
    "Style craft.",
    "Register"
  ],
  [
    "pt-c2-121",
    "O domínio da pontuação expressiva confere cadência quase musical a qualquer dissertação.",
    "dissertação",
    "Mastery of expressive punctuation lends an almost musical cadence to any essay.",
    "Writing craft.",
    "Register"
  ],
  [
    "pt-c2-122",
    "A elegância de um argumento mede-se pela economia de meios com que ilumina uma questão complexa.",
    "economia de meios",
    "An argument's elegance is measured by the economy of means with which it illuminates a complex issue.",
    "Rhetoric.",
    "Register"
  ],
  [
    "pt-c2-123",
    "Quem lê com atenção crítica percebe o subtexto irônico sob a superfície aparentemente elogiosa.",
    "subtexto",
    "Whoever reads with critical attention catches the ironic subtext beneath an apparently flattering surface.",
    "Pragmatics.",
    "Pragmatics"
  ],
  [
    "pt-c2-124",
    "A maturidade linguística manifesta-se na serenidade com que se reformula uma ideia sem perder precisão.",
    "serenidade",
    "Linguistic maturity shows in the poise with which one paraphrases an idea without losing precision.",
    "C2 fluency.",
    "Register"
  ],
  [
    "pt-c2-125",
    "A língua portuguesa, pluricêntrica e fecunda, recompensa cada hora dedicada à sua arquitetura.",
    "fecunda",
    "The Portuguese language, pluricentric and fertile, rewards every hour devoted to its architecture.",
    "Capstone reflection.",
    "Culture"
  ],
  [
    "pt-c2-126",
    "A eloquência serena do orador persuadiu até os parlamentares inicialmente refratários.",
    "refratários",
    "The speaker's calm eloquence persuaded even initially resistant lawmakers.",
    "Refratário = resistant/averse.",
    "Rhetoric"
  ],
  [
    "pt-c2-127",
    "O acórdão unânime firmou tese vinculante sobre a proteção de dados biométricos.",
    "acórdão",
    "The unanimous appellate ruling set a binding precedent on biometric data protection.",
    "Acórdão = collegiate court decision.",
    "Law"
  ],
  [
    "pt-c2-128",
    "O parecerista apontou incongruências entre o preâmbulo da norma e seus anexos técnicos.",
    "preâmbulo",
    "The reviewer pointed out inconsistencies between the regulation's preamble and its technical annexes.",
    "Incongruência = inconsistency.",
    "Law"
  ],
  [
    "pt-c2-129",
    "Subjaz ao texto uma concepção de cidadania ancorada na corresponsabilidade comunitária.",
    "Subjaz",
    "Underlying the text is a conception of citizenship anchored in community co-responsibility.",
    "Subjazer = underlie (literary/academic).",
    "Erudite"
  ],
  [
    "pt-c2-130",
    "A resenha elogiou a erudição discreta da obra, jamais ostentada como barreira ao leitor.",
    "erudição",
    "The review praised the work's discreet erudition, never flaunted as a barrier to the reader.",
    "Erudição = erudition/scholarship.",
    "Literature"
  ],
  [
    "pt-c2-131",
    "O ensaísta desmontou o sofisma recorrendo a um único contraexemplo histórico irrefutável.",
    "sofisma",
    "The essayist dismantled the sophism by citing a single irrefutable historical counterexample.",
    "Sofisma = fallacy/sophism.",
    "Rhetoric"
  ],
  [
    "pt-c2-132",
    "A narrativa alterna registro coloquial e solilóquio lírico sem jamais soar artificial.",
    "solilóquio",
    "The narrative alternates colloquial register and lyrical soliloquy without ever sounding artificial.",
    "Literary analysis.",
    "Literature"
  ],
  [
    "pt-c2-133",
    "O prefácio esclarece os critérios filológicos adotados na fixação do texto crítico.",
    "filológicos",
    "The preface clarifies the philological criteria adopted in establishing the critical text.",
    "Filologia = philology.",
    "Literature"
  ],
  [
    "pt-c2-134",
    "A cadência dos períodos longos remete diretamente à tradição sermônica do padre António Vieira.",
    "sermônica",
    "The cadence of the long periods harks directly back to Father António Vieira's sermon tradition.",
    "17th-century Luso-Brazilian prose master.",
    "Literature"
  ],
  [
    "pt-c2-135",
    "Não se olvide que toda estatística agregada pode ocultar disparidades intrarregionais agudas.",
    "Não se olvide",
    "Let it not be forgotten that any aggregate statistic can conceal sharp intraregional disparities.",
    "Olvidar = forget (high register).",
    "Erudite"
  ],
  [
    "pt-c2-136",
    "A análise fatorial revelou três dimensões latentes subjacentes às respostas do questionário.",
    "latentes",
    "Factor analysis revealed three latent dimensions underlying the questionnaire responses.",
    "Psychometrics/statistics.",
    "Science"
  ],
  [
    "pt-c2-137",
    "A farmacovigilância pós-comercialização identifica eventos adversos raros invisíveis na fase clínica.",
    "farmacovigilância",
    "Post-marketing pharmacovigilance identifies rare adverse events invisible in clinical trials.",
    "Clinical pharmacology.",
    "Clinical"
  ],
  [
    "pt-c2-138",
    "O contraste paramagnético evidenciou realce anelar compatível com processo inflamatório subagudo.",
    "realce",
    "Paramagnetic contrast showed ring enhancement compatible with a subacute inflammatory process.",
    "Radiology MRI terminology.",
    "Clinical"
  ],
  [
    "pt-c2-139",
    "A tomografia de alta resolução delimitou com nitidez o espessamento septal interlobular.",
    "nitidez",
    "High-resolution CT sharply delineated interlobular septal thickening.",
    "Thoracic radiology register.",
    "Clinical"
  ],
  [
    "pt-c2-140",
    "A teleconsultoria assíncrona ampliou a resolutividade da atenção primária em municípios remotos.",
    "resolutividade",
    "Asynchronous teleconsultation increased primary-care problem-solving capacity in remote towns.",
    "Health systems vocabulary.",
    "Clinical"
  ],
  [
    "pt-c2-141",
    "O comitê de morbimortalidade revisa cada caso complexo visando aprimoramento sistêmico.",
    "sistêmico",
    "The morbidity and mortality committee reviews each complex case aiming at systemic improvement.",
    "Hospital quality improvement.",
    "Clinical"
  ],
  [
    "pt-c2-142",
    "A biodisponibilidade oral do composto variou significativamente em função da flora intestinal.",
    "biodisponibilidade",
    "The compound's oral bioavailability varied significantly depending on gut flora.",
    "Biomedical prose.",
    "Science"
  ],
  [
    "pt-c2-143",
    "A cristalografia de raios X desvendou a conformação tridimensional da enzima catalítica.",
    "desvendou",
    "X-ray crystallography unveiled the three-dimensional conformation of the catalytic enzyme.",
    "Desvendar = unveil/unravel.",
    "Science"
  ],
  [
    "pt-c2-144",
    "A geofísica marinha mapeia falhas tectônicas submarinas com precisão milimétrica.",
    "tectônicas",
    "Marine geophysics maps submarine tectonic faults with millimeter precision.",
    "Earth sciences.",
    "Science"
  ],
  [
    "pt-c2-145",
    "A paleoclimatologia reconstrói variações milenares de temperatura a partir de testemunhos de gelo.",
    "testemunhos",
    "Paleoclimatology reconstructs millennia-old temperature shifts from ice cores.",
    "Testemunho de gelo = ice core.",
    "Science"
  ],
  [
    "pt-c2-146",
    "O pacto federativo brasileiro distribui competências tributárias complexas entre União, estados e municípios.",
    "federativo",
    "Brazil's federal pact distributes complex tax powers among the Union, states, and municipalities.",
    "Constitutional law.",
    "Law"
  ],
  [
    "pt-c2-147",
    "A cláusula pétrea impede emendas constitucionais tendentes a abolir direitos e garantias individuais.",
    "cláusula pétrea",
    "The entrenched clause bars constitutional amendments tending to abolish individual rights.",
    "Brazilian constitutional law.",
    "Law"
  ],
  [
    "pt-c2-148",
    "O controle difuso de constitucionalidade coexiste com o controle concentrado na corte suprema.",
    "difuso",
    "Diffuse judicial review coexists with concentrated review at the supreme court.",
    "Constitutional law.",
    "Law"
  ],
  [
    "pt-c2-149",
    "A responsabilidade civil objetiva independe da comprovação de culpa em atividades de risco inerente.",
    "inerente",
    "Strict civil liability does not require proof of fault in inherently risky activities.",
    "Civil law.",
    "Law"
  ],
  [
    "pt-c2-150",
    "O princípio da proporcionalidade exige adequação, necessidade e equilíbrio em sentido estrito.",
    "proporcionalidade",
    "The principle of proportionality requires suitability, necessity, and strict balance.",
    "Legal theory.",
    "Law"
  ],
  [
    "pt-c2-151",
    "A liquidez internacional oscila conforme as expectativas quanto à trajetória dos juros básicos.",
    "liquidez",
    "International liquidity fluctuates according to expectations for benchmark interest rates.",
    "Macroeconomics.",
    "Economics"
  ],
  [
    "pt-c2-152",
    "A indexação inercial da economia dificultou durante décadas a ancoragem das expectativas.",
    "ancoragem",
    "Inertial indexation of the economy hindered anchoring expectations for decades.",
    "Monetary policy.",
    "Economics"
  ],
  [
    "pt-c2-153",
    "O superávit primário contribui para estabilizar a razão dívida-PIB em horizontes plurianuais.",
    "plurianuais",
    "A primary surplus helps stabilize the debt-to-GDP ratio over multi-year horizons.",
    "Fiscal policy.",
    "Economics"
  ],
  [
    "pt-c2-154",
    "A assimetria de informação distorce mercados de crédito e seguros na ausência de regulação prudencial.",
    "prudencial",
    "Information asymmetry distorts credit and insurance markets absent prudential regulation.",
    "Economics.",
    "Economics"
  ],
  [
    "pt-c2-155",
    "O dividendo demográfico oferece uma janela irrepetível para acelerar a poupança agregada.",
    "dividendo",
    "The demographic dividend offers an unrepeatable window to accelerate aggregate savings.",
    "Demographics & economics.",
    "Economics"
  ],
  [
    "pt-c2-156",
    "A arquitetura paisagística de Burle Marx elevou a flora nativa brasileira à condição de escultura viva.",
    "paisagística",
    "Burle Marx's landscape architecture elevated native Brazilian flora to living sculpture.",
    "Brazilian modernism.",
    "Culture"
  ],
  [
    "pt-c2-157",
    "A azulejaria contemporânea portuguesa reinterpreta geometrias islâmicas sob linguagem minimalista.",
    "azulejaria",
    "Contemporary Portuguese tile art reinterprets Islamic geometries in a minimalist idiom.",
    "Portuguese art.",
    "Culture"
  ],
  [
    "pt-c2-158",
    "O choro carioca exige virtuosismo contrapontístico que rivaliza com a música de câmara europeia.",
    "contrapontístico",
    "Rio's choro demands contrapuntal virtuosity rivaling European chamber music.",
    "Musicology.",
    "Culture"
  ],
  [
    "pt-c2-159",
    "A xilogravura popular nordestina sintetiza drama e humor em contrastes incisivos de preto e branco.",
    "incisivos",
    "Northeastern folk woodcut synthesizes drama and humor in sharp black-and-white contrasts.",
    "Visual arts.",
    "Culture"
  ],
  [
    "pt-c2-160",
    "O patrimônio geológico dos Açores transforma caldeiras vulcânicas em museus naturais a céu aberto.",
    "caldeiras",
    "The Azores' geological heritage turns volcanic calderas into open-air natural museums.",
    "Portugal geography.",
    "Nature"
  ],
  [
    "pt-c2-161",
    "A transumância sazonal nas serras portuguesas preservou pastagens biodiversas durante séculos.",
    "transumância",
    "Seasonal transhumance in Portuguese highlands preserved biodiverse pastures for centuries.",
    "Rural ecology.",
    "Environment"
  ],
  [
    "pt-c2-162",
    "Os rios voadores gerados pela evapotranspiração amazônica irrigam lavouras a milhares de quilômetros.",
    "rios voadores",
    "Flying rivers generated by Amazonian evapotranspiration irrigate crops thousands of kilometers away.",
    "Climate science.",
    "Environment"
  ],
  [
    "pt-c2-163",
    "O corredor ecológico reconecta fragmentos florestais isolados e restaura o fluxo gênico da fauna.",
    "fluxo gênico",
    "The ecological corridor reconnects isolated forest fragments and restores wildlife gene flow.",
    "Conservation biology.",
    "Environment"
  ],
  [
    "pt-c2-164",
    "A economia da restauração ecológica cria empregos qualificados em viveiros de mudas nativas.",
    "viveiros",
    "The ecological restoration economy creates skilled jobs in native-seedling nurseries.",
    "Viveiro = plant nursery.",
    "Environment"
  ],
  [
    "pt-c2-165",
    "A arquitetura de terra crua reaparece em projetos sustentáveis pela baixíssima pegada de carbono.",
    "pegada",
    "Raw-earth architecture reappears in sustainable projects for its ultra-low carbon footprint.",
    "Pegada de carbono = carbon footprint.",
    "Environment"
  ],
  [
    "pt-c2-166",
    "A diplomacia multilateral enfrenta o desafio de conciliar soberanias nacionais e bens públicos globais.",
    "bens públicos",
    "Multilateral diplomacy faces the challenge of reconciling national sovereignties and global public goods.",
    "International relations.",
    "Diplomacy"
  ],
  [
    "pt-c2-167",
    "O tratado de livre comércio incluiu salvaguardas ambientais e mecanismos de solução de controvérsias.",
    "controvérsias",
    "The free-trade treaty included environmental safeguards and dispute-settlement mechanisms.",
    "Trade diplomacy.",
    "Diplomacy"
  ],
  [
    "pt-c2-168",
    "A cooperação consular facilita a mobilidade estudantil e profissional em todo o espaço lusófono.",
    "consular",
    "Consular cooperation facilitates student and professional mobility across the Lusophone space.",
    "CPLP mobility.",
    "Diplomacy"
  ],
  [
    "pt-c2-169",
    "O comunicado conjunto evitou adjetivações inflamadas, sinalizando disposição genuína para o diálogo.",
    "adjetivações",
    "The joint communiqué avoided inflammatory adjectives, signaling genuine willingness for dialogue.",
    "Diplomatic style.",
    "Diplomacy"
  ],
  [
    "pt-c2-170",
    "A neutralidade ativa permite a países médios atuar como mediadores críveis em crises regionais.",
    "críveis",
    "Active neutrality enables middle powers to act as credible mediators in regional crises.",
    "Crível → críveis.",
    "Diplomacy"
  ],
  [
    "pt-c2-171",
    "O estilo indireto livre funde a voz do narrador aos pensamentos íntimos da personagem sem aspas.",
    "indireto livre",
    "Free indirect discourse blends the narrator's voice with the character's inner thoughts without quotes.",
    "Literary technique.",
    "Literature"
  ],
  [
    "pt-c2-172",
    "A aliteração sutil nos versos reproduz acusticamente o vaivém das ondas contra o molhe.",
    "molhe",
    "Subtle alliteration in the verses acoustically reproduces the sway of waves against the pier.",
    "Molhe = jetty/breakwater.",
    "Literature"
  ],
  [
    "pt-c2-173",
    "O palimpsesto urbano de Lisboa sobrepõe vestígios fenícios, romanos, árabes e pombalinos.",
    "palimpsesto",
    "Lisbon's urban palimpsest layers Phoenician, Roman, Arab, and Pombaline traces.",
    "Palimpsesto = palimpsest.",
    "History"
  ],
  [
    "pt-c2-174",
    "A memória coletiva não é arquivo inerte, mas arena viva de disputas simbólicas no presente.",
    "inerte",
    "Collective memory is no inert archive, but a living arena of symbolic contests in the present.",
    "Cultural theory.",
    "Society"
  ],
  [
    "pt-c2-175",
    "A historiografia oral devolveu protagonismo a trabalhadores e mulheres ausentes das crônicas oficiais.",
    "protagonismo",
    "Oral historiography restored agency to workers and women absent from official chronicles.",
    "History.",
    "History"
  ],
  [
    "pt-c2-176",
    "O ceticismo metodológico distingue-se radicalmente do cinismo estéril que paralisa a investigação.",
    "estéril",
    "Methodological skepticism differs radically from sterile cynicism that paralyzes inquiry.",
    "Epistemology.",
    "Rhetoric"
  ],
  [
    "pt-c2-177",
    "A falácia do espantalho distorce a tese adversária para atacá-la com facilidade enganosa.",
    "espantalho",
    "The straw-man fallacy distorts the opposing thesis to attack it with deceptive ease.",
    "Logic & rhetoric.",
    "Rhetoric"
  ],
  [
    "pt-c2-178",
    "O argumento de autoridade perde força quando dissociado de evidências empiricamente replicáveis.",
    "dissociado",
    "An argument from authority loses force when divorced from empirically replicable evidence.",
    "Critical reasoning.",
    "Rhetoric"
  ],
  [
    "pt-c2-179",
    "A parcimônia explicativa recomenda preferir hipóteses simples que deem conta de todos os fatos.",
    "parcimônia",
    "Explanatory parsimony recommends favoring simple hypotheses that account for all the facts.",
    "Occam's razor in Portuguese.",
    "Science"
  ],
  [
    "pt-c2-180",
    "A heurística intuitiva agiliza decisões cotidianas, mas induz erros sistemáticos em probabilidades.",
    "heurística",
    "Intuitive heuristics speed up everyday decisions, yet induce systematic errors in probabilities.",
    "Cognitive science.",
    "Science"
  ],
  [
    "pt-c2-181",
    "A neuroplasticidade adulta comprova que o aprendizado profundo permanece aberto em qualquer idade.",
    "neuroplasticidade",
    "Adult neuroplasticity proves that deep learning remains open at any age.",
    "Neuroscience.",
    "Science"
  ],
  [
    "pt-c2-182",
    "O sono profundo consolida traços mnêmicos e limpa metabólitos acumulados durante a vigília.",
    "vigília",
    "Deep sleep consolidates memory traces and clears metabolites accumulated during wakefulness.",
    "Vigília = waking state.",
    "Clinical"
  ],
  [
    "pt-c2-183",
    "A cronobiologia investiga como ritmos circadianos regulam hormônios, cognição e imunidade.",
    "circadianos",
    "Chronobiology investigates how circadian rhythms regulate hormones, cognition, and immunity.",
    "Biomedical science.",
    "Science"
  ],
  [
    "pt-c2-184",
    "O microbioma intestinal dialoga continuamente com o sistema imune e o eixo intestino-cérebro.",
    "eixo",
    "The gut microbiome dialogues continuously with the immune system and the gut-brain axis.",
    "Eixo = axis.",
    "Clinical"
  ],
  [
    "pt-c2-185",
    "A medicina de precisão personaliza terapias a partir do perfil molecular de cada tumor.",
    "molecular",
    "Precision medicine personalizes therapies based on each tumor's molecular profile.",
    "Oncology/medicine.",
    "Clinical"
  ],
  [
    "pt-c2-186",
    "A desinformação sanitária prospera nos vazios deixados por comunicação institucional burocrática.",
    "sanitária",
    "Health misinformation thrives in the voids left by bureaucratic institutional communication.",
    "Public health.",
    "Society"
  ],
  [
    "pt-c2-187",
    "O letramento estatístico capacita leitores a distinguir risco relativo de risco absoluto.",
    "risco absoluto",
    "Statistical literacy empowers readers to distinguish relative risk from absolute risk.",
    "Data literacy.",
    "Science"
  ],
  [
    "pt-c2-188",
    "A transparência metodológica inclui publicar igualmente resultados nulos ou inconclusivos.",
    "inconclusivos",
    "Methodological transparency includes equally publishing null or inconclusive results.",
    "Open science.",
    "Science"
  ],
  [
    "pt-c2-189",
    "A inteligência coletiva emerge quando grupos diversos deliberam sem conformismo prematuro.",
    "conformismo",
    "Collective intelligence emerges when diverse groups deliberate without premature conformity.",
    "Decision science.",
    "Society"
  ],
  [
    "pt-c2-190",
    "O desenho institucional criterioso alinha incentivos individuais ao interesse público duradouro.",
    "incentivos",
    "Judicious institutional design aligns individual incentives with lasting public interest.",
    "Political economy.",
    "Policy"
  ],
  [
    "pt-c2-191",
    "A regulação adaptativa acompanha o ritmo da inovação sem sufocar experimentos benéficos.",
    "adaptativa",
    "Adaptive regulation keeps pace with innovation without stifling beneficial experiments.",
    "Tech policy.",
    "Policy"
  ],
  [
    "pt-c2-192",
    "A soberania alimentar combina produtividade sustentável, estoques reguladores e circuitos curtos.",
    "estoques",
    "Food sovereignty combines sustainable productivity, buffer stocks, and short supply chains.",
    "Policy.",
    "Policy"
  ],
  [
    "pt-c2-193",
    "A mobilidade ativa — caminhar e pedalar — gera dividendos simultâneos para saúde e clima.",
    "ativa",
    "Active mobility — walking and cycling — yields simultaneous dividends for health and climate.",
    "Urban policy.",
    "Society"
  ],
  [
    "pt-c2-194",
    "A habitação social bem localizada reduz desigualdades estruturais ao encurtar tempos de deslocamento.",
    "deslocamento",
    "Well-located social housing reduces structural inequalities by shortening commute times.",
    "Urbanism.",
    "Society"
  ],
  [
    "pt-c2-195",
    "A infraestrutura ferroviária de passageiros reconecta cidades médias e revitaliza economias regionais.",
    "cidades médias",
    "Passenger rail infrastructure reconnects mid-sized cities and revitalizes regional economies.",
    "Transport policy.",
    "Society"
  ],
  [
    "pt-c2-196",
    "O saneamento básico universal representa o investimento de maior retorno em saúde preventiva.",
    "saneamento",
    "Universal basic sanitation represents the highest-return investment in preventive health.",
    "Public health.",
    "Society"
  ],
  [
    "pt-c2-197",
    "A preservação das línguas crioulas de Cabo Verde e Guiné-Bissau enriquece o mosaico atlântico.",
    "mosaico",
    "Preserving the Creole languages of Cape Verde and Guinea-Bissau enriches the Atlantic mosaic.",
    "CPLP.",
    "CPLP"
  ],
  [
    "pt-c2-198",
    "O intercâmbio editorial entre São Paulo, Lisboa e Luanda ainda tem vasto potencial inexplorado.",
    "inexplorado",
    "Publishing exchange among São Paulo, Lisbon, and Luanda still holds vast untapped potential.",
    "CPLP culture.",
    "CPLP"
  ],
  [
    "pt-c2-199",
    "A literatura timorense contemporânea tece memória de resistência em português e tétum.",
    "tece",
    "Contemporary Timorese literature weaves memory of resilience in Portuguese and Tetum.",
    "Tecer = weave.",
    "CPLP"
  ],
  [
    "pt-c2-200",
    "Em Macau, placas bilíngues e calçadas portuguesas testemunham séculos de encontro sino-lusófono.",
    "calçadas",
    "In Macau, bilingual signs and Portuguese cobblestones testify to centuries of Sino-Lusophone encounter.",
    "Global Lusophony.",
    "CPLP"
  ],
  [
    "pt-c2-201",
    "A prosódia cantada do português brasileiro contrasta poeticamente com a dicção velada de Lisboa.",
    "dicção",
    "The lilting prosody of Brazilian Portuguese contrasts poetically with Lisbon's veiled diction.",
    "Phonetics & style.",
    "Language"
  ],
  [
    "pt-c2-202",
    "O domínio dos falsos cognatos evita tropeços sutis como confundir \"exquisito\" com \"esquisito\".",
    "esquisito",
    "Mastering false cognates avoids subtle stumbles like confusing Spanish exquisito with PT esquisito (weird).",
    "Esquisito in PT = strange/weird!",
    "Language"
  ],
  [
    "pt-c2-203",
    "Em português, \"puxar\" significa atrair para si, nunca empurrar — armadilha clássica nas portas.",
    "armadilha",
    "In Portuguese, puxar means pull toward oneself, never push — a classic trap on doors.",
    "Armadilha = trap.",
    "Language"
  ],
  [
    "pt-c2-204",
    "A sutileza entre \"acerca de\", \"há cerca de\" e \"a cerca de\" define o revisor verdadeiramente atento.",
    "acerca de",
    "The subtlety among acerca de (about), há cerca de (for about), and a cerca de (about/near) defines a sharp editor.",
    "Classic Portuguese orthography trio.",
    "Language"
  ],
  [
    "pt-c2-205",
    "Empregar corretamente os quatro porquês continua sendo pedra de toque da escrita culta.",
    "pedra de toque",
    "Using the four porquês correctly remains a touchstone of cultivated writing.",
    "Por que / porque / por quê / porquê.",
    "Language"
  ],
  [
    "pt-c2-206",
    "O uso do hífen após o Acordo Ortográfico obedece a regras fonéticas mais sistemáticas.",
    "hífen",
    "Hyphen usage after the Orthographic Agreement follows more systematic phonetic rules.",
    "Orthography.",
    "Language"
  ],
  [
    "pt-c2-207",
    "A concordância atrativa permite flexibilidade estilística quando bem justificada pela eufonia.",
    "eufonia",
    "Attraction agreement allows stylistic flexibility when well justified by euphony.",
    "Eufonia = pleasing sound.",
    "Language"
  ],
  [
    "pt-c2-208",
    "A regência nominal exige atenção equivalente à verbal: \"alheio a\", \"compatível com\", \"ávido de\".",
    "alheio",
    "Nominal government demands attention equal to verbal: alheio a (oblivious to), compatível com, ávido de.",
    "Regência nominal.",
    "Language"
  ],
  [
    "pt-c2-209",
    "A silepse de número ou gênero ocorre quando a concordância privilegia a ideia em vez da forma.",
    "silepse",
    "Syllepsis of number or gender occurs when agreement favors meaning over strict grammatical form.",
    "Stylistics figure.",
    "Language"
  ],
  [
    "pt-c2-210",
    "O pleonasmo vicioso sobrecarrega a frase, mas o pleonasmo literário intensifica o ritmo poético.",
    "pleonasmo",
    "Vicious pleonasm clogs a sentence, whereas literary pleonasm heightens poetic rhythm.",
    "Stylistics.",
    "Language"
  ],
  [
    "pt-c2-211",
    "A antítese barroca contrapõe luz e sombra para dramatizar a condição humana efêmera.",
    "antítese",
    "Baroque antithesis pits light against shadow to dramatize the fleeting human condition.",
    "Rhetorical figure.",
    "Literature"
  ],
  [
    "pt-c2-212",
    "A sinestesia funde sentidos distintos, como em \"uma melodia morna de cor âmbar\".",
    "sinestesia",
    "Synesthesia blends distinct senses, as in \"a warm melody of amber hue\".",
    "Literary figure.",
    "Literature"
  ],
  [
    "pt-c2-213",
    "A metonímia substitui o todo pela parte, permitindo dizer que lemos Machado ou ouvimos Jobim.",
    "metonímia",
    "Metonymy substitutes part for whole or author for work, letting us say we read Machado or hear Jobim.",
    "Rhetorical figure.",
    "Literature"
  ],
  [
    "pt-c2-214",
    "O oxímoro condensa paradoxos fecundos, como o famoso \"silêncio ensurdecedor\" da sala.",
    "oxímoro",
    "Oxymoron condenses fertile paradoxes, such as the room's famous \"deafening silence\".",
    "Rhetorical figure.",
    "Literature"
  ],
  [
    "pt-c2-215",
    "A gradação ascendente conduz o ouvinte do detalhe cotidiano ao clímax argumentativo.",
    "gradação",
    "Ascending gradation leads the listener from everyday detail to argumentative climax.",
    "Rhetoric.",
    "Rhetoric"
  ],
  [
    "pt-c2-216",
    "A anáfora confere cadência oratória ao reiterar um mesmo termo na abertura de períodos sucessivos.",
    "anáfora",
    "Anaphora lends oratorical cadence by repeating a term at the opening of successive clauses.",
    "Rhetoric.",
    "Rhetoric"
  ],
  [
    "pt-c2-217",
    "A elipse inteligente enxuga o texto, confiando na participação ativa da inteligência do leitor.",
    "elipse",
    "Smart ellipsis trims prose, trusting in the active participation of the reader's intelligence.",
    "Style.",
    "Register"
  ],
  [
    "pt-c2-218",
    "O estilo epistolar do século XIX combinava cerimônia formal com intimidade surpreendente.",
    "epistolar",
    "Nineteenth-century epistolary style combined formal ceremony with surprising intimacy.",
    "Literary history.",
    "Literature"
  ],
  [
    "pt-c2-219",
    "A crônica esportiva brasileira transformou o futebol em literatura de altíssima voltagem poética.",
    "voltagem",
    "Brazilian sports chronicles turned soccer into literature of the highest poetic voltage.",
    "Nelson Rodrigues, Armando Nogueira.",
    "Culture"
  ],
  [
    "pt-c2-220",
    "O repente nordestino desafia repentistas a improvisar décimas perfeitas sob pressão imediata.",
    "repentistas",
    "Northeastern repente challenges improvising poets to compose flawless ten-line stanzas on the spot.",
    "Oral poetry.",
    "Culture"
  ],
  [
    "pt-c2-221",
    "A culinária de fusão só convence quando respeita profundamente a integridade de cada tradição.",
    "integridade",
    "Fusion cuisine convinces only when it deeply respects the integrity of each tradition.",
    "Gastronomy.",
    "Culture"
  ],
  [
    "pt-c2-222",
    "O silêncio reverente das bibliotecas antigas convida ao pensamento lento e sustentado.",
    "reverente",
    "The reverent silence of old libraries invites slow, sustained thought.",
    "Culture.",
    "Culture"
  ],
  [
    "pt-c2-223",
    "A curadoria museológica contemporânea busca contextualizar acervos sem silenciar suas origens.",
    "contextualizar",
    "Contemporary museum curation seeks to contextualize collections without silencing their origins.",
    "Museology.",
    "Culture"
  ],
  [
    "pt-c2-224",
    "A preservação de edifícios modernistas enfrenta desafios específicos ligados ao concreto aparente.",
    "concreto aparente",
    "Preserving modernist buildings faces specific challenges tied to exposed concrete.",
    "Architecture.",
    "Culture"
  ],
  [
    "pt-c2-225",
    "O urbanismo tático testa intervenções leves em praças antes de consolidar obras permanentes.",
    "tático",
    "Tactical urbanism tests light interventions in squares before committing to permanent works.",
    "Urban design.",
    "Society"
  ],
  [
    "pt-c2-226",
    "A acústica urbana influencia diretamente a saúde cardiovascular e a qualidade do sono nas metrópoles.",
    "acústica",
    "Urban acoustics directly influences cardiovascular health and sleep quality in metropolises.",
    "Urban health.",
    "Science"
  ],
  [
    "pt-c2-227",
    "O plantio de florestas urbanas atenua ilhas de calor e melhora o bem-estar psicológico cotidiano.",
    "ilhas de calor",
    "Planting urban forests mitigates heat islands and improves everyday psychological well-being.",
    "Urban ecology.",
    "Environment"
  ],
  [
    "pt-c2-228",
    "A gestão transparente de dados públicos permite que cidadãos auditem serviços essenciais.",
    "auditem",
    "Transparent public-data management lets citizens audit essential services.",
    "Civic tech.",
    "Policy"
  ],
  [
    "pt-c2-229",
    "O orçamento baseado em evidências redireciona verbas para programas de eficácia comprovada.",
    "comprovada",
    "Evidence-based budgeting redirects funds to programs of proven effectiveness.",
    "Public policy.",
    "Policy"
  ],
  [
    "pt-c2-230",
    "A cooperação interinstitucional evita sobreposição de esforços em emergências climáticas.",
    "sobreposição",
    "Inter-institutional cooperation avoids duplication of efforts during climate emergencies.",
    "Crisis management.",
    "Policy"
  ],
  [
    "pt-c2-231",
    "A preparação hospitalar para ondas de calor extremo tornou-se prioridade sanitária urgente.",
    "ondas de calor",
    "Hospital preparedness for extreme heat waves has become an urgent public-health priority.",
    "Climate & health.",
    "Clinical"
  ],
  [
    "pt-c2-232",
    "O diagnóstico integrado combina imagem de alta definição, patologia digital e história clínica.",
    "patologia",
    "Integrated diagnostics combines high-definition imaging, digital pathology, and clinical history.",
    "Modern medicine.",
    "Clinical"
  ],
  [
    "pt-c2-233",
    "A comunicação compassiva de más notícias exige clareza, silêncio respeitoso e presença humana.",
    "compassiva",
    "Compassionate delivery of difficult news requires clarity, respectful silence, and human presence.",
    "Clinical ethics.",
    "Clinical"
  ],
  [
    "pt-c2-234",
    "A formação continuada protege o profissional contra a obsolescência em áreas de rápida mutação.",
    "obsolescência",
    "Continuing education shields professionals against obsolescence in fast-changing fields.",
    "Lifelong learning.",
    "Work"
  ],
  [
    "pt-c2-235",
    "A mentoria generosa multiplica talentos e fortalece a cultura ética de qualquer organização.",
    "mentoria",
    "Generous mentorship multiplies talent and strengthens any organization's ethical culture.",
    "Leadership.",
    "Work"
  ],
  [
    "pt-c2-236",
    "A tomada de decisão sob incerteza melhora quando se explicitam premissas e planos de contingência.",
    "contingência",
    "Decision-making under uncertainty improves when assumptions and contingency plans are made explicit.",
    "Strategy.",
    "Work"
  ],
  [
    "pt-c2-237",
    "A negociação baseada em interesses busca ampliar o valor compartilhado antes de repartir ganhos.",
    "repartir",
    "Interest-based negotiation seeks to expand shared value before dividing gains.",
    "Negotiation.",
    "Diplomacy"
  ],
  [
    "pt-c2-238",
    "A leitura atenta de contratos internacionais exige domínio tanto do idioma quanto dos usos comerciais.",
    "usos comerciais",
    "Close reading of international contracts demands mastery of both language and commercial custom.",
    "Business law.",
    "Law"
  ],
  [
    "pt-c2-239",
    "A tradução jurídica requer equivalência funcional entre sistemas normativos distintos.",
    "equivalência",
    "Legal translation requires functional equivalence across distinct normative systems.",
    "Law & language.",
    "Law"
  ],
  [
    "pt-c2-240",
    "A interpretação simultânea em conferências diplomáticas exige fôlego, cultura geral e sangue-frio.",
    "sangue-frio",
    "Simultaneous interpretation at diplomatic conferences demands stamina, broad culture, and cool nerves.",
    "Sangue-frio = composure under pressure.",
    "Language"
  ],
  [
    "pt-c2-241",
    "O humor sutil em língua estrangeira é frequentemente a última fronteira da verdadeira fluência.",
    "fronteira",
    "Subtle humor in a foreign language is often the final frontier of true fluency.",
    "Pragmatics.",
    "Pragmatics"
  ],
  [
    "pt-c2-242",
    "Captar alusões históricas sem precisar de notas de rodapé revela imersão cultural profunda.",
    "alusões",
    "Catching historical allusions without needing footnotes reveals deep cultural immersion.",
    "Cultural mastery.",
    "Culture"
  ],
  [
    "pt-c2-243",
    "Escrever com voz própria em português significa pensar diretamente no ritmo sintático do idioma.",
    "voz própria",
    "Writing with one's own voice in Portuguese means thinking directly in the language's syntactic rhythm.",
    "C2 writing.",
    "Register"
  ],
  [
    "pt-c2-244",
    "A escuta plural acolhe o sotaque baiano, o paulista, o lisboeta e o luandense com igual deleite.",
    "deleite",
    "Plural listening welcomes Bahian, Paulista, Lisbon, and Luanda accents with equal delight.",
    "Deleite = delight.",
    "CPLP"
  ],
  [
    "pt-c2-245",
    "A curiosidade intelectual mantém a língua viva muito além de qualquer certificado ou exame.",
    "certificado",
    "Intellectual curiosity keeps the language alive far beyond any certificate or exam.",
    "Lifelong fluency.",
    "Learning"
  ],
  [
    "pt-c2-246",
    "Revisar um texto no dia seguinte permite enxergar excessos que o entusiasmo imediato ocultara.",
    "ocultara",
    "Reviewing a text the next day lets you spot excesses that immediate enthusiasm had hidden.",
    "Literary pluperfect + writing craft.",
    "Register"
  ],
  [
    "pt-c2-247",
    "A precisão lexical escolhe a palavra exata em vez de empilhar três adjetivos aproximados.",
    "empilhar",
    "Lexical precision chooses the exact word instead of piling up three approximate adjectives.",
    "Style craft.",
    "Register"
  ],
  [
    "pt-c2-248",
    "O diálogo intercultural autêntico transforma diferença em espelho de autoconhecimento.",
    "autoconhecimento",
    "Authentic intercultural dialogue turns difference into a mirror of self-knowledge.",
    "Humanities.",
    "Society"
  ],
  [
    "pt-c2-249",
    "Cada idioma aprendido em profundidade acrescenta uma lente insubstituível sobre o mundo.",
    "lente",
    "Every language learned in depth adds an irreplaceable lens on the world.",
    "Reflection.",
    "Learning"
  ],
  [
    "pt-c2-250",
    "Parabéns pela travessia completa do A1 ao C2: o português agora é casa sua em qualquer latitude.",
    "latitude",
    "Congratulations on the full crossing from A1 to C2: Portuguese is now your home at any latitude.",
    "Capstone C2 card.",
    "Learning"
  ]
];

export const ptDeckC2Extra: DeckCard[] = mapPtDeck('C2', 'advanced', ROWS);

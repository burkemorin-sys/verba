import { Story } from '../../types';
import { makePtStory } from './storiesHelper';

export const ptB2Stories: Story[] = [
  makePtStory('pt-st-b2-1', 'B2', 'A Arquitetura de Brasília ao Entardecer', 'Curves, horizon lines, and modernist ambition', 'Culture', 4, [
    ['Quem visita Brasília pela primeira vez costuma se surpreender com a imensidão do céu do Planalto Central.', 'Anyone visiting Brasília for the first time is usually surprised by the vastness of the Central Plateau sky.'],
    ['O traçado urbano de Lúcio Costa e as curvas de concreto de Oscar Niemeyer criaram uma capital que parece esculpida para a luz.', 'Lúcio Costa\'s urban plan and Oscar Niemeyer\'s concrete curves created a capital that looks sculpted for light.'],
    ['Embora a cidade tenha sido frequentemente criticada por privilegiar o automóvel, suas superquadras arborizadas revelam uma escala humana inesperada.', 'Although the city has often been criticized for prioritizing the automobile, its tree-lined superblocks reveal an unexpected human scale.'],
    ['À medida que o sol se põe, os vitrais da Catedral Metropolitana transformam o interior num espetáculo de azul e branco.', 'As the sun sets, the stained glass of the Metropolitan Cathedral turns the interior into a spectacle of blue and white.'],
    ['Se eu morasse ali, dedicaria os fins de semana a fotografar a interação entre sombra, concreto e cerrado.', 'If I lived there, I would dedicate weekends to photographing the interplay of shadow, concrete, and savanna.'],
    ['Compreender Brasília exige olhar além dos clichês e caminhar por seus espaços com curiosidade aberta.', 'Understanding Brasília requires looking past clichés and walking its spaces with open curiosity.']
  ], {
    'imensidão': { lemma: 'imensidão', pos: 'n. (f.)', en: 'vastness' },
    'traçado': { lemma: 'traçado', pos: 'n. (m.)', en: 'layout / blueprint' },
    'esculpida': { lemma: 'esculpir', pos: 'adj.', en: 'sculpted' },
    'arborizadas': { lemma: 'arborizado', pos: 'adj.', en: 'tree-lined' },
    'vitrais': { lemma: 'vitral', pos: 'n. (m.)', en: 'stained-glass windows' },
    'cerrado': { lemma: 'cerrado', pos: 'n. (m.)', en: 'Brazilian tropical savanna' }
  }),
  makePtStory('pt-st-b2-2', 'B2', 'A Vindima no Vale do Douro', 'Terraced vineyards and centuries-old harvests in northern Portugal', 'Culture', 4, [
    ['Em setembro, os socalcos esculpidos nas encostas do Douro ganham tons de cobre e ouro.', 'In September, the terraces carved into the slopes of the Douro take on shades of copper and gold.'],
    ['Há gerações, famílias inteiras reúnem-se para a vindima, colhendo manualmente os cachos maduros sob o calor do outono.', 'For generations, whole families have gathered for the grape harvest, hand-picking ripe clusters under the autumn warmth.'],
    ['Caso chova nos dias decisivos, o equilíbrio de açúcar das uvas pode alterar-se significativamente.', 'Should it rain on the decisive days, the sugar balance of the grapes can shift significantly.'],
    ['Ao cair da tarde, o trabalho árduo dá lugar a canções tradicionais e a mesas fartas de comida caseira.', 'At dusk, hard labor gives way to traditional songs and tables laden with homemade food.'],
    ['O vinho do Porto que ali nasce carrega não apenas o solo xistoso, mas a memória coletiva da região.', 'The Port wine born there carries not only the schist soil, but the collective memory of the region.'],
    ['Não é por acaso que a paisagem cultural do Alto Douro foi reconhecida como Patrimônio Mundial.', 'It is no accident that the cultural landscape of the Alto Douro was recognized as World Heritage.']
  ], {
    'socalcos': { lemma: 'socalco', pos: 'n. (m.)', en: 'terraced slopes' },
    'vindima': { lemma: 'vindima', pos: 'n. (f.)', en: 'grape harvest' },
    'cachos': { lemma: 'cacho', pos: 'n. (m.)', en: 'clusters / bunches' },
    'árduo': { lemma: 'árduo', pos: 'adj.', en: 'arduous / demanding' },
    'xistoso': { lemma: 'xistoso', pos: 'adj.', en: 'schist (geology)' },
    'patrimônio': { lemma: 'patrimônio', pos: 'n. (m.)', en: 'heritage' }
  }),
  makePtStory('pt-st-b2-3', 'B2', 'A Revolução do Pix e dos Serviços Digitais no Brasil', 'How instant payments reshaped everyday commerce', 'Society', 4, [
    ['Em poucos anos, o sistema Pix transformou radicalmente a maneira como os brasileiros pagam desde um cafezinho até o aluguel.', 'In just a few years, the Pix system radically transformed how Brazilians pay for everything from a small coffee to rent.'],
    ['Antes de sua criação, transferências bancárias costumavam cobrar tarifas altas e demorar horas para compensar.', 'Before its creation, bank transfers used to charge high fees and take hours to clear.'],
    ['Por ser instantâneo, gratuito para pessoas físicas e disponível vinte e quatro horas por dia, o serviço alcançou adesão recorde.', 'Because it is instant, free for individuals, and available twenty-four hours a day, the service achieved record adoption.'],
    ['Pequenos comerciantes e vendedores ambulantes passaram a aceitar pagamentos digitais sem depender de maquininhas caras.', 'Small merchants and street vendors began accepting digital payments without depending on expensive card terminals.'],
    ['Entretanto, a rapidez das transações também exigiu novos protocolos de segurança e educação financeira contra golpes.', 'However, the speed of transactions also required new security protocols and financial education against scams.'],
    ['O caso brasileiro tornou-se referência internacional em infraestrutura pública digital.', 'The Brazilian case became an international benchmark in digital public infrastructure.']
  ], {
    'aluguel': { lemma: 'aluguel', pos: 'n. (m.)', en: 'rent (BR; PT: renda)' },
    'tarifas': { lemma: 'tarifa', pos: 'n. (f.)', en: 'fees / tariffs' },
    'adesão': { lemma: 'adesão', pos: 'n. (f.)', en: 'adoption / uptake' },
    'ambulantes': { lemma: 'ambulante', pos: 'adj.', en: 'itinerant / street (vendor)' },
    'golpes': { lemma: 'golpe', pos: 'n. (m.)', en: 'scams / frauds' }
  }),
  makePtStory('pt-st-b2-4', 'B2', 'Energia Renovável nos Açores', 'Volcanic geothermal heat powering mid-Atlantic islands', 'Science', 4, [
    ['No meio do Atlântico, o arquipélago dos Açores combina paisagens vulcânicas com inovação energética notável.', 'In the middle of the Atlantic, the Azores archipelago combines volcanic landscapes with remarkable energy innovation.'],
    ['Graças à atividade geotérmica do subsolo, ilhas como São Miguel produzem grande parte de sua eletricidade de forma limpa e constante.', 'Thanks to underground geothermal activity, islands like São Miguel produce a large share of their electricity cleanly and steadily.'],
    ['Ao contrário da energia solar ou eólica, a geotermia não depende das variações climáticas diárias.', 'Unlike solar or wind power, geothermal energy does not depend on daily weather variations.'],
    ['Além disso, os moradores utilizam o vapor natural das furnas para cozinhar lentamente o famoso cozido das Furnas debaixo da terra.', 'Moreover, locals use natural steam from the fumaroles to slow-cook the famous Furnas stew underground.'],
    ['Se outras regiões insulares adotassem modelos híbridos semelhantes, reduziriam drasticamente a importação de combustíveis fósseis.', 'If other island regions adopted similar hybrid models, they would drastically reduce fossil fuel imports.'],
    ['Nos Açores, sustentabilidade deixou de ser discurso teórico e tornou-se rotina prática.', 'In the Azores, sustainability ceased to be theoretical rhetoric and became practical routine.']
  ], {
    'arquipélago': { lemma: 'arquipélago', pos: 'n. (m.)', en: 'archipelago' },
    'subsolo': { lemma: 'subsolo', pos: 'n. (m.)', en: 'subsoil / underground' },
    'eólica': { lemma: 'eólico', pos: 'adj.', en: 'wind (energy)' },
    'vapor': { lemma: 'vapor', pos: 'n. (m.)', en: 'steam' },
    'insulares': { lemma: 'insular', pos: 'adj.', en: 'island / insular' }
  }),
  makePtStory('pt-st-b2-5', 'B2', 'O Recife Antigo e o Movimento Manguebeat', 'Bridging crab mangroves, maracatu drums, and electric guitars', 'Culture', 4, [
    ['Na década de noventa, jovens músicos do Recife decidiram fincar uma antena parabólica na lama dos manguezais.', 'In the 1990s, young musicians from Recife decided to plant a satellite dish in the mud of the mangroves.'],
    ['Essa metáfora deu origem ao Manguebeat, um movimento que fundiu o maracatu pernambucano ao rock, ao funk e à música eletrônica.', 'That metaphor gave rise to Manguebeat, a movement that fused Pernambucan maracatu with rock, funk, and electronic music.'],
    ['Em vez de escolher entre tradição local e cultura global, artistas como Chico Science mostraram que ambas se potencializam.', 'Rather than choosing between local tradition and global culture, artists like Chico Science showed that both amplify each other.'],
    ['Ao mesmo tempo, o movimento chamou atenção para a desigualdade urbana e a preservação ecológica dos rios da cidade.', 'At the same time, the movement drew attention to urban inequality and ecological preservation of the city\'s rivers.'],
    ['Ainda hoje, quem caminha pelo Recife Antigo sente o legado criativo dessa geração nos centros culturais e nas rodas de percussão.', 'Even today, anyone walking through Old Recife feels that generation\'s creative legacy in cultural centers and drum circles.'],
    ['A música pernambucana provou que raízes profundas permitem voos ainda mais altos.', 'Pernambucan music proved that deep roots enable even higher flights.']
  ], {
    'lama': { lemma: 'lama', pos: 'n. (f.)', en: 'mud' },
    'manguezais': { lemma: 'manguezal', pos: 'n. (m.)', en: 'mangrove swamps' },
    'fundiu': { lemma: 'fundir', pos: 'v.', en: 'fused / blended' },
    'potencializam': { lemma: 'potencializar', pos: 'v.', en: 'enhance / amplify' },
    'legado': { lemma: 'legado', pos: 'n. (m.)', en: 'legacy' },
    'raízes': { lemma: 'raiz', pos: 'n. (f.)', en: 'roots' }
  }),
  makePtStory('pt-st-b2-6', 'B2', 'A Gastronomia Contemporânea de Belém do Pará', 'Amazonian ingredients conquering global kitchens', 'Food', 4, [
    ['No mercado Ver-o-Peso, em Belém, o visitante descobre aromas e ingredientes que raramente aparecem fora da Amazônia.', 'At the Ver-o-Peso market in Belém, visitors discover aromas and ingredients that rarely appear outside the Amazon.'],
    ['O tucupi amarelo, o jambu que provoca um leve formigamento na língua e o cupuaçu perfumado compõem uma culinária singular.', 'Yellow tucupi broth, jambu leaves that cause a gentle tingling on the tongue, and fragrant cupuaçu compose a singular cuisine.'],
    ['Nos últimos anos, chefs paraenses têm trabalhado em parceria direta com comunidades ribeirinhas para valorizar a floresta em pé.', 'In recent years, chefs from Pará have been working in direct partnership with riverside communities to value the standing forest.'],
    ['Quando a cadeia produtiva remunera justamente quem colhe frutos nativos, a conservação torna-se economicamente viável.', 'When the supply chain fairly compensates those who harvest native fruits, conservation becomes economically viable.'],
    ['Experimentar um tacacá quente sob a chuva rápida da tarde é um ritual inesquecível em Belém.', 'Tasting a hot tacacá soup under the brief afternoon rain is an unforgettable ritual in Belém.'],
    ['A mesa paraense demonstra que biodiversidade e alta gastronomia caminham de mãos dadas.', 'Pará\'s table demonstrates that biodiversity and haute cuisine walk hand in hand.']
  ], {
    'formigamento': { lemma: 'formigamento', pos: 'n. (m.)', en: 'tingling sensation' },
    'ribeirinhas': { lemma: 'ribeirinho', pos: 'adj.', en: 'riverside (communities)' },
    'cadeia': { lemma: 'cadeia', pos: 'n. (f.)', en: 'chain (supply)' },
    'colhe': { lemma: 'colher', pos: 'v.', en: 'harvests' },
    'viável': { lemma: 'viável', pos: 'adj.', en: 'viable' }
  }),
  makePtStory('pt-st-b2-7', 'B2', 'Évora e o Tempo Lento do Alentejo', 'Roman temples, whitewashed walls, and cork oaks', 'Travel', 4, [
    ['No coração do Alentejo, Évora convida o viajante a desacelerar o passo e observar os séculos em silêncio.', 'In the heart of Alentejo, Évora invites the traveler to slow their pace and observe the centuries in silence.'],
    ['Na mesma praça convivem colunas romanas do século I, fachadas caiadas de branco e cafés onde ninguém parece ter pressa.', 'In the same square coexist first-century Roman columns, whitewashed facades, and cafés where no one seems in a hurry.'],
    ['Fora das muralhas estendem-se planícies cobertas de sobreiros, árvores cuja casca fornece grande parte da cortiça mundial.', 'Outside the walls stretch plains covered in cork oaks, trees whose bark supplies much of the world\'s cork.'],
    ['A extração da cortiça ocorre apenas a cada nove anos, sem derrubar a árvore, preservando o ecossistema do montado.', 'Cork harvesting occurs only every nine years, without felling the tree, preserving the montado ecosystem.'],
    ['Ao provar o pão alentejano com azeite e ervas aromáticas, entende-se por que a simplicidade é ali uma arte refinada.', 'Upon tasting Alentejo bread with olive oil and aromatic herbs, one understands why simplicity is a refined art there.'],
    ['Poucos lugares ensinam tão bem o valor de respeitar o ritmo natural das coisas.', 'Few places teach so well the value of respecting the natural rhythm of things.']
  ], {
    'desacelerar': { lemma: 'desacelerar', pos: 'v.', en: 'to slow down' },
    'caiadas': { lemma: 'caiado', pos: 'adj.', en: 'whitewashed' },
    'sobreiros': { lemma: 'sobreiro', pos: 'n. (m.)', en: 'cork oak trees' },
    'cortiça': { lemma: 'cortiça', pos: 'n. (f.)', en: 'cork' },
    'derrubar': { lemma: 'derrubar', pos: 'v.', en: 'to cut down / fell' }
  }),
  makePtStory('pt-st-b2-8', 'B2', 'A Nova Geração do Design Brasileiro', 'Reclaiming native woods, ceramics, and artisanal craft', 'Culture', 4, [
    ['Durante décadas, o design brasileiro ficou associado sobretudo aos grandes mestres modernistas do século XX.', 'For decades, Brazilian design was associated above all with the great modernist masters of the 20th century.'],
    ['Hoje, porém, uma nova geração de estúdios tem unido tecnologia digital ao saber manual de artesãos regionais.', 'Today, however, a new generation of studios has been uniting digital technology with the manual craft of regional artisans.'],
    ['Móveis feitos com madeira certificada, fibras vegetais e cerâmica queimada em pequenos ateliês conquistaram galerias em Milão e Tóquio.', 'Furniture made with certified wood, plant fibers, and pottery fired in small studios has won over galleries in Milan and Tokyo.'],
    ['Em vez de copiar tendências europeias, esses criadores investigam o clima tropical e as histórias locais de cada material.', 'Instead of copying European trends, these creators investigate the tropical climate and the local stories of each material.'],
    ['Não se trata de nostalgia folclórica, mas de inovação sustentável enraizada no território.', 'It is not about folkloric nostalgia, but about sustainable innovation rooted in place.'],
    ['Cada peça conta simultaneamente de onde veio e para onde o futuro aponta.', 'Each piece simultaneously tells where it came from and where the future points.']
  ], {
    'móveis': { lemma: 'móvel', pos: 'n. (m.)', en: 'furniture' },
    'fibras': { lemma: 'fibra', pos: 'n. (f.)', en: 'fibers' },
    'ateliês': { lemma: 'ateliê', pos: 'n. (m.)', en: 'workshops / studios' },
    'enraizada': { lemma: 'enraizar', pos: 'adj.', en: 'rooted' }
  })
];

export const ptC1Stories: Story[] = [
  makePtStory('pt-st-c1-1', 'C1', 'A Reconstrução Pombalina de Lisboa', 'How the 1755 earthquake birthed seismic urban planning', 'History', 5, [
    ['Na manhã de primeiro de novembro de 1755, um terremoto devastador seguido de maremoto e incêndios reduziu a Baixa de Lisboa a escombros.', 'On the morning of November 1, 1755, a devastating earthquake followed by a tsunami and fires reduced downtown Lisbon to rubble.'],
    ['Diante da catástrofe, o Marquês de Pombal rejeitou a mera restauração do traçado medieval e convocou engenheiros militares para conceber uma cidade inteiramente nova.', 'Faced with the catastrophe, the Marquis of Pombal rejected mere restoration of the medieval layout and summoned military engineers to design an entirely new city.'],
    ['Projetou-se uma malha ortogonal de avenidas largas, acompanhada pela célebre gaiola pombalina: uma estrutura interna de madeira flexível capaz de absorver abalos sísmicos.', 'An orthogonal grid of wide avenues was designed, accompanied by the famous Pombaline cage: an internal flexible timber frame capable of absorbing seismic tremors.'],
    ['Para testar a resistência dos protótipos, diz-se que tropas marchavam em cadência ao redor de maquetes em escala real na praça.', 'To test the prototypes\' resilience, troops are said to have marched in cadence around full-scale models in the square.'],
    ['Embora o episódio tenha abalado profundamente o pensamento filosófico europeu, a resposta técnica portuguesa antecipou princípios modernos de engenharia civil.', 'Although the episode deeply shook European philosophical thought, the Portuguese technical response anticipated modern principles of civil engineering.'],
    ['Dir-se-ia que cada fachada sóbria da Baixa ainda guarda a memória daquela ousadia iluminista.', 'One might say that every sober facade in the Baixa still preserves the memory of that Enlightenment boldness.']
  ], {
    'escombros': { lemma: 'escombro', pos: 'n. (m.)', en: 'rubble / debris' },
    'malha': { lemma: 'malha', pos: 'n. (f.)', en: 'grid / network' },
    'gaiola': { lemma: 'gaiola', pos: 'n. (f.)', en: 'cage / frame' },
    'abalos': { lemma: 'abalo', pos: 'n. (m.)', en: 'tremors / shocks' },
    'dir-se-ia': { lemma: 'dizer + se', pos: 'v.', en: 'one might say (mesóclise)' }
  }),
  makePtStory('pt-st-c1-2', 'C1', 'Telemedicina e Diagnóstico por Imagem no Interior do Brasil', 'Connecting remote clinics with radiology specialists', 'Science', 5, [
    ['Em um país de dimensões continentais, garantir acesso equitativo a especialistas em diagnóstico por imagem sempre representou um desafio logístico formidável.', 'In a country of continental dimensions, ensuring equitable access to diagnostic imaging specialists has always posed a formidable logistical challenge.'],
    ['Nos últimos anos, plataformas de telerradiologia têm permitido que tomografias realizadas em hospitais amazônicos sejam laudadas em minutos por médicos em centros de referência.', 'In recent years, teleradiology platforms have enabled CT scans performed in Amazonian hospitals to be reported within minutes by physicians at referral centers.'],
    ['Ainda que a inteligência artificial já auxilie na triagem de achados críticos, o julgamento clínico humano permanece insubstituível na correlação com o quadro do paciente.', 'Even though artificial intelligence already assists in triaging critical findings, human clinical judgment remains irreplaceable in correlating with the patient\'s presentation.'],
    ['Para que o modelo seja sustentável, faz-se necessário investir tanto em conectividade estável quanto na capacitação contínua das equipes locais.', 'For the model to be sustainable, it is necessary to invest both in stable connectivity and in ongoing training of local teams.'],
    ['Sem que haja integração entre o laudo remoto e o acompanhamento presencial, a tecnologia corre o risco de resolver apenas metade da equação.', 'Without integration between remote reporting and in-person follow-up, technology risks solving only half the equation.'],
    ['Quando bem articulada, porém, a telemedicina reduz drasticamente o tempo até o início do tratamento.', 'When well coordinated, however, telemedicine drastically cuts the time until treatment begins.']
  ], {
    'equitativo': { lemma: 'equitativo', pos: 'adj.', en: 'equitable / fair' },
    'laudadas': { lemma: 'laudar', pos: 'v.', en: 'reported / interpreted (med.)' },
    'triagem': { lemma: 'triagem', pos: 'n. (f.)', en: 'triage / screening' },
    'achados': { lemma: 'achado', pos: 'n. (m.)', en: 'findings' },
    'capacitação': { lemma: 'capacitação', pos: 'n. (f.)', en: 'training / capacity building' }
  }),
  makePtStory('pt-st-c1-3', 'C1', 'A Crônica Brasileira: Poesia do Cotidiano', 'Why short newspaper chronicles became a beloved national genre', 'Literature', 5, [
    ['Poucas tradições literárias cultivaram com tanta maestria a crônica de jornal quanto a brasileira.', 'Few literary traditions have cultivated the newspaper chronicle with as much mastery as Brazil\'s.'],
    ['Nascida para comentar o efêmero do dia a dia, a crônica ganhou estatura estética nas mãos de autores como Rubem Braga, Fernando Sabino e Luis Fernando Verissimo.', 'Born to comment on the ephemeral details of everyday life, the chronicle gained aesthetic stature in the hands of authors like Rubem Braga, Fernando Sabino, and Luis Fernando Verissimo.'],
    ['Em poucas páginas, o cronista transforma uma conversa ouvida no ônibus ou uma chuva súbita num espelho irônico e terno da condição humana.', 'In just a few pages, the chronicler transforms a conversation overheard on the bus or a sudden rain shower into an ironic and tender mirror of the human condition.'],
    ['Conquanto adote um tom aparentemente despretensioso, o gênero exige ouvido afiado para o ritmo da oralidade e economia rigorosa de palavras.', 'Although it adopts a seemingly unpretentious tone, the genre demands a sharp ear for the rhythm of speech and rigorous economy of words.'],
    ['Não é de estranhar que muitos leitores tenham descoberto o prazer da literatura justamente pelas colunas de domingo.', 'It is hardly surprising that many readers discovered the pleasure of literature precisely through Sunday columns.'],
    ['A crônica prova que o extraordinário costuma esconder-se nos gestos mais corriqueiros.', 'The chronicle proves that the extraordinary usually hides in the most ordinary gestures.']
  ], {
    'efêmero': { lemma: 'efêmero', pos: 'adj.', en: 'ephemeral / fleeting' },
    'terno': { lemma: 'terno', pos: 'adj.', en: 'tender' },
    'conquanto': { lemma: 'conquanto', pos: 'conj.', en: 'although (formal)' },
    'corriqueiros': { lemma: 'corriqueiro', pos: 'adj.', en: 'everyday / commonplace' }
  }),
  makePtStory('pt-st-c1-4', 'C1', 'Os Oceanos e a Economia Azul em Portugal', 'Marine research, kelp forests, and sustainable ports', 'Science', 5, [
    ['Com uma das maiores zonas econômicas exclusivas da Europa, Portugal volta-se crescentemente para o que especialistas denominam economia azul.', 'With one of Europe\'s largest exclusive economic zones, Portugal is increasingly turning toward what specialists call the blue economy.'],
    ['Centros oceanográficos em Lisboa, Aveiro e nos Açores monitoram correntes profundas e estudam a biotecnologia marinha sem comprometer os ecossistemas.', 'Oceanographic centers in Lisbon, Aveiro, and the Azores monitor deep currents and study marine biotechnology without compromising ecosystems.'],
    ['Caso os países costeiros não estabeleçam metas vinculantes de conservação, a sobrepesca e o aquecimento das águas poderão vir a alterar cadeias inteiras.', 'Should coastal nations fail to establish binding conservation targets, overfishing and ocean warming could eventually alter entire food chains.'],
    ['Por outro lado, a modernização dos portos e o mapeamento por robôs submarinos abrem fronteiras promissoras para pesquisa científica.', 'On the other hand, port modernization and mapping by underwater robots open promising frontiers for scientific research.'],
    ['Visto que o Atlântico moldou a história portuguesa por séculos, nada mais coerente do que liderar sua proteção no século XXI.', 'Given that the Atlantic shaped Portuguese history for centuries, nothing is more fitting than leading its protection in the 21st century.'],
    ['O mar deixou de ser apenas rota de partida para tornar-se laboratório vivo de futuro.', 'The sea has ceased to be merely a departure route to become a living laboratory of the future.']
  ], {
    'vinculantes': { lemma: 'vinculante', pos: 'adj.', en: 'binding' },
    'sobrepesca': { lemma: 'sobrepesca', pos: 'n. (f.)', en: 'overfishing' },
    'coerente': { lemma: 'coerente', pos: 'adj.', en: 'fitting / coherent' }
  }),
  makePtStory('pt-st-c1-5', 'C1', 'A Língua Portuguesa em Movimento: Brasil, Portugal e África', 'How three continents enrich a single shared idiom', 'Culture', 5, [
    ['Falar português hoje significa participar de um diálogo contínuo entre três continentes e mais de duzentos e sessenta milhões de falantes.', 'Speaking Portuguese today means participating in an ongoing dialogue across three continents and more than 260 million speakers.'],
    ['Embora o Acordo Ortográfico tenha aproximado parte da grafia, a verdadeira vitalidade da língua reside na pluralidade de seus sotaques e repertórios.', 'Although the Orthographic Agreement brought part of the spelling closer together, the language\'s true vitality lies in the plurality of its accents and repertoires.'],
    ['Em Luanda, Maputo ou Praia, expressões herdadas de línguas bantas e crioulas injetam cadência e metáforas originais na prosa contemporânea.', 'In Luanda, Maputo, or Praia, expressions inherited from Bantu and Creole languages inject original cadence and metaphors into contemporary prose.'],
    ['Ao lermos Mia Couto, Paulina Chiziane ou Pepetela, percebemos como o português se reinventa sem perder a inteligibilidade mútua.', 'Upon reading Mia Couto, Paulina Chiziane, or Pepetela, we perceive how Portuguese reinvents itself without losing mutual intelligibility.'],
    ['Em vez de tratar variações como desvios, a linguística moderna celebra-as como provas de saúde cultural.', 'Rather than treating variations as deviations, modern linguistics celebrates them as proof of cultural vitality.'],
    ['A língua não pertence a um único centro; pertence a todos que nela pensam, sonham e criam.', 'The language does not belong to a single center; it belongs to all who think, dream, and create in it.']
  ], {
    'grafia': { lemma: 'grafia', pos: 'n. (f.)', en: 'spelling / orthography' },
    'cadência': { lemma: 'cadência', pos: 'n. (f.)', en: 'cadence / rhythm' },
    'desvios': { lemma: 'desvio', pos: 'n. (m.)', en: 'deviations' }
  }),
  makePtStory('pt-st-c1-6', 'C1', 'Urbanismo e Mobilidade: O Legado de Curitiba', 'Bus rapid transit, linear parks, and civic experiments', 'Society', 5, [
    ['Nos anos setenta, quando a maioria das metrópoles apostava em viadutos monumentais, Curitiba optou por um caminho surpreendentemente pragmático.', 'In the 1970s, when most metropolises bet on monumental overpasses, Curitiba opted for a surprisingly pragmatic path.'],
    ['A criação dos corredores exclusivos de ônibus, integrados ao zoneamento urbano, inspirou sistemas de transporte rápido em dezenas de países.', 'The creation of dedicated bus corridors, integrated with urban zoning, inspired bus rapid transit systems in dozens of countries.'],
    ['Simultaneamente, áreas sujeitas a enchentes foram convertidas em parques lineares que retêm a água das chuvas e oferecem lazer gratuito à população.', 'Simultaneously, flood-prone areas were converted into linear parks that retain rainwater and offer free recreation to the public.'],
    ['Não obstante os desafios impostos pelo crescimento demográfico das últimas décadas, o planejamento integrado continua sendo estudado por urbanistas no mundo todo.', 'Notwithstanding the challenges imposed by demographic growth over recent decades, integrated planning continues to be studied by urbanists worldwide.'],
    ['O exemplo demonstra que soluções criativas de baixo custo podem gerar impacto mais duradouro do que obras faraônicas.', 'The example demonstrates that creative low-cost solutions can generate more lasting impact than grandiose projects.'],
    ['Cidades mais humanas nascem menos do concreto em excesso e mais da escuta atenta do cotidiano.', 'More humane cities are born less from excess concrete and more from attentive listening to daily life.']
  ], {
    'viadutos': { lemma: 'viaduto', pos: 'n. (m.)', en: 'overpasses / viaducts' },
    'enchentes': { lemma: 'enchente', pos: 'n. (f.)', en: 'floods' },
    'faraônicas': { lemma: 'faraônico', pos: 'adj.', en: 'grandiose / pharaonic' }
  }),
  makePtStory('pt-st-c1-7', 'C1', 'A Bossa Nova: Quando o Silêncio Virou Música', 'Intimacy, harmonic sophistication, and a quiet revolution in Rio', 'Culture', 5, [
    ['No final dos anos cinquenta, num pequeno apartamento de Copacabana, João Gilberto e Tom Jobim reduziram o volume do samba para revelar sua arquitetura íntima.', 'In the late 1950s, in a small Copacabana apartment, João Gilberto and Tom Jobim turned down the volume of samba to reveal its intimate architecture.'],
    ['Em lugar dos arranjos grandiosos das rádios da época, a batida sincopada do violão e o canto quase sussurrado inauguraram uma estética inteiramente nova.', 'In place of the grandiose radio arrangements of the era, the syncopated guitar strum and nearly whispered vocal inaugurated an entirely new aesthetic.'],
    ['As letras de Vinicius de Moraes celebravam o mar, o amor e a luz carioca com simplicidade enganosa, sustentada por harmonias de altíssima complexidade.', 'Vinicius de Moraes\'s lyrics celebrated the sea, love, and Rio\'s light with deceptive simplicity, sustained by harmonies of the highest complexity.'],
    ['Quando o gênero desembarcou no Carnegie Hall em 1962, músicos de jazz americanos encantaram-se imediatamente com aquele diálogo rítmico.', 'When the genre landed at Carnegie Hall in 1962, American jazz musicians were immediately captivated by that rhythmic dialogue.'],
    ['Ainda que tenham passado mais de seis décadas, uma gravação de bossa nova soa tão contemporânea quanto no dia em que foi registrada.', 'Even though more than six decades have passed, a bossa nova recording sounds as contemporary as the day it was taped.'],
    ['Ela provou que, na arte, a contenção pode ressoar mais alto do que o excesso.', 'It proved that in art, restraint can resonate louder than excess.']
  ], {
    'sussurrado': { lemma: 'sussurrar', pos: 'adj.', en: 'whispered' },
    'enganosa': { lemma: 'enganoso', pos: 'adj.', en: 'deceptive' },
    'contenção': { lemma: 'contenção', pos: 'n. (f.)', en: 'restraint' }
  }),
  makePtStory('pt-st-c1-8', 'C1', 'O Pantanal Entre Cheias e Secas', 'Seasonal rhythms in the world\'s largest tropical wetland', 'Nature', 5, [
    ['O Pantanal não é uma paisagem estática, mas um organismo pulsante governado pelo ciclo anual das águas.', 'The Pantanal is not a static landscape, but a pulsing organism governed by the annual water cycle.'],
    ['Durante a cheia, os rios transbordam suavemente e fertilizam planícies imensas que servem de berçário para peixes, aves e mamíferos.', 'During the flood season, the rivers gently overflow and fertilize vast plains that serve as a nursery for fish, birds, and mammals.'],
    ['Na estação seca, quando as lagoas recuam, araras-azuis, tuiuiús e onças-pintadas concentram-se ao longo dos canais remanescentes.', 'In the dry season, when the lagoons recede, hyacinth macaws, jabiru storks, and jaguars gather along the remaining channels.'],
    ['Contudo, eventos climáticos extremos e queimadas recentes evidenciaram a fragilidade desse equilíbrio milenar.', 'However, extreme weather events and recent wildfires highlighted the fragility of this millennia-old balance.'],
    ['Biólogos, brigadistas e pecuaristas locais têm buscado estratégias conjuntas de manejo para proteger tanto a fauna quanto a economia regional.', 'Biologists, firefighters, and local ranchers have been seeking joint management strategies to protect both wildlife and the regional economy.'],
    ['Preservar o Pantanal significa preservar o pulso hidrológico de toda a bacia sul-americana.', 'Preserving the Pantanal means preserving the hydrological pulse of the entire South American basin.']
  ], {
    'transbordam': { lemma: 'transbordar', pos: 'v.', en: 'overflow' },
    'berçário': { lemma: 'berçário', pos: 'n. (m.)', en: 'nursery' },
    'queimadas': { lemma: 'queimada', pos: 'n. (f.)', en: 'wildfires / burnings' },
    'bacia': { lemma: 'bacia', pos: 'n. (f.)', en: 'basin / watershed' }
  })
];

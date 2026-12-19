import { Story } from '../../types';
import { makePtStory } from './storiesHelper';

export const ptB1Stories: Story[] = [
  makePtStory('pt-st-b1-1', 'B1', 'Um Encontro Inesperado em Sintra', 'Fog, palaces, and future subjunctives in the Portuguese hills', 'Travel', 3, [
    ['Quando você visitar Sintra, convém levar um casaco mesmo no verão.', 'When you visit Sintra, it is wise to bring a jacket even in summer.'],
    ['Na semana passada subi até o Palácio da Pena enquanto uma neblina leve cobria a serra.', 'Last week I climbed up to Pena Palace while a light mist covered the mountain range.'],
    ['Embora a visibilidade estivesse reduzida, as torres amarelas e vermelhas pareciam saídas de um conto.', 'Although visibility was reduced, the yellow and red towers looked straight out of a fairy tale.'],
    ['Na fila do café reencontrei uma colega de faculdade que eu não via fazia seis anos.', 'In the café line I ran into a college classmate whom I had not seen for six years.'],
    ['Conversamos por duas horas sobre viagens, livros e projetos futuros.', 'We talked for two hours about travels, books, and future plans.'],
    ['Combinamos que, assim que ela vier ao Brasil, vamos jantar juntos no Rio.', 'We agreed that as soon as she comes to Brazil, we will have dinner together in Rio.']
  ], {
    'convém': { lemma: 'convir', pos: 'v.', en: 'it is advisable' },
    'neblina': { lemma: 'neblina', pos: 'n. (f.)', en: 'mist / fog' },
    'serra': { lemma: 'serra', pos: 'n. (f.)', en: 'mountain range' },
    'torres': { lemma: 'torre', pos: 'n. (f.)', en: 'towers' },
    'conto': { lemma: 'conto', pos: 'n. (m.)', en: 'tale / short story' },
    'reencontrei': { lemma: 'reencontrar', pos: 'v.', en: 'I ran into again' },
    'faculdade': { lemma: 'faculdade', pos: 'n. (f.)', en: 'college / university' },
    'combinamos': { lemma: 'combinar', pos: 'v.', en: 'we agreed / arranged' },
    'vier': { lemma: 'vir', pos: 'v.', en: 'comes (fut. subj.)' }
  }),
  makePtStory('pt-st-b1-2', 'B1', 'Trabalhando Remotamente de Florianópolis', 'Balancing deep work and Atlantic beaches', 'Work', 3, [
    ['Nos últimos meses tenho trabalhado remotamente a partir de Florianópolis.', 'Over the last few months I have been working remotely from Florianópolis.'],
    ['Acordo cedo para adiantar as reuniões antes de o sol ficar alto demais.', 'I wake up early to get ahead on meetings before the sun gets too high.'],
    ['Para que a rotina funcione bem, escolhi um coworking silencioso com internet estável.', 'So that the routine works well, I chose a quiet coworking space with stable internet.'],
    ['No intervalo do almoço costumo caminhar pela areia para clarear as ideias.', 'During the lunch break I usually walk along the sand to clear my head.'],
    ['Meus colegas dizem que, se pudessem, também fariam um mês na ilha.', 'My colleagues say that if they could, they would also spend a month on the island.'],
    ['Voltar ao trabalho depois de ouvir o mar aumenta muito a minha concentração.', 'Returning to work after hearing the ocean greatly increases my focus.']
  ], {
    'últimos': { lemma: 'último', pos: 'adj.', en: 'last / recent' },
    'trabalhado': { lemma: 'trabalhar', pos: 'v.', en: 'worked (participle)' },
    'adiantar': { lemma: 'adiantar', pos: 'v.', en: 'to get ahead on' },
    'reuniões': { lemma: 'reunião', pos: 'n. (f.)', en: 'meetings' },
    'rotina': { lemma: 'rotina', pos: 'n. (f.)', en: 'routine' },
    'intervalo': { lemma: 'intervalo', pos: 'n. (m.)', en: 'break / interval' },
    'clarear': { lemma: 'clarear', pos: 'v.', en: 'to clear / brighten' },
    'pudessem': { lemma: 'poder', pos: 'v.', en: 'could (imp. subj.)' },
    'concentração': { lemma: 'concentração', pos: 'n. (f.)', en: 'concentration' }
  }),
  makePtStory('pt-st-b1-3', 'B1', 'A Oficina de Azulejos em Lisboa', 'Painting tin-glazed ceramic tiles by hand', 'Culture', 3, [
    ['Sempre admirei os azulejos azuis e brancos que revestem as fachadas de Lisboa.', 'I have always admired the blue-and-white tiles that cover Lisbon\'s facades.'],
    ['Para entender melhor essa tradição, inscrevi-me numa oficina artesanal em Alfama.', 'To better understand this tradition, I signed up for an artisanal workshop in Alfama.'],
    ['A ceramista explicou que cada desenho exige paciência e firmeza no pincel.', 'The ceramicist explained that each pattern requires patience and a steady brush.'],
    ['Antes de pintarmos a peça final, praticamos traços simples no papel.', 'Before we painted the final piece, we practiced simple strokes on paper.'],
    ['Quando a tinta de cobalto vai ao forno, o cinza claro transforma-se num azul profundo.', 'When the cobalt glaze goes into the kiln, the pale gray transforms into a deep blue.'],
    ['Levei meu azulejo para casa como a lembrança mais significativa da viagem.', 'I brought my tile home as the most meaningful souvenir of the trip.']
  ], {
    'azulejos': { lemma: 'azulejo', pos: 'n. (m.)', en: 'glazed ceramic tiles' },
    'fachadas': { lemma: 'fachada', pos: 'n. (f.)', en: 'facades' },
    'oficina': { lemma: 'oficina', pos: 'n. (f.)', en: 'workshop' },
    'pincel': { lemma: 'pincel', pos: 'n. (m.)', en: 'paintbrush' },
    'pintarmos': { lemma: 'pintar', pos: 'v.', en: 'for us to paint (inf. pess.)' },
    'forno': { lemma: 'forno', pos: 'n. (m.)', en: 'kiln / oven' },
    'lembrança': { lemma: 'lembrança', pos: 'n. (f.)', en: 'souvenir / memory' }
  }),
  makePtStory('pt-st-b1-4', 'B1', 'Ouro Preto e a Arquitetura do Barroco', 'Steep cobbled hills and Aleijadinho\'s sculptures', 'History', 3, [
    ['Chegar a Ouro Preto é como abrir um livro vivo sobre o século XVIII brasileiro.', 'Arriving in Ouro Preto is like opening a living book on 18th-century Brazil.'],
    ['As ladeiras íngremes ligam igrejas decoradas em pedra-sabão e talha dourada.', 'Steep hills connect churches decorated in soapstone and gilded woodwork.'],
    ['O guia contou histórias fascinantes sobre Aleijadinho e os artistas da época colonial.', 'The guide told fascinating stories about Aleijadinho and the artists of the colonial era.'],
    ['Embora as subidas deixem qualquer visitante sem fôlego, cada mirante recompensa o esforço.', 'Although the climbs leave any visitor breathless, every overlook rewards the effort.'],
    ['À tarde provamos pão de queijo quentinho com café torrado na própria região.', 'In the afternoon we tasted warm cheese bread with coffee roasted right in the region.'],
    ['Se você tiver oportunidade de conhecer Minas Gerais, reserve pelo menos três dias ali.', 'If you have the chance to get to know Minas Gerais, set aside at least three days there.']
  ], {
    'ladeiras': { lemma: 'ladeira', pos: 'n. (f.)', en: 'steep streets / slopes' },
    'íngremes': { lemma: 'íngreme', pos: 'adj.', en: 'steep' },
    'igrejas': { lemma: 'igreja', pos: 'n. (f.)', en: 'churches' },
    'fôlego': { lemma: 'fôlego', pos: 'n. (m.)', en: 'breath' },
    'mirante': { lemma: 'mirante', pos: 'n. (m.)', en: 'overlook / viewpoint' },
    'esforço': { lemma: 'esforço', pos: 'n. (m.)', en: 'effort' },
    'tiver': { lemma: 'ter', pos: 'v.', en: 'have (fut. subj.)' }
  }),
  makePtStory('pt-st-b1-5', 'B1', 'A Travessia do Rio Negro em Manaus', 'Where two great Amazonian rivers meet', 'Nature', 3, [
    ['Em Manaus embarquei num barco regional para ver o famoso Encontro das Águas.', 'In Manaus I boarded a regional boat to see the famous Meeting of the Waters.'],
    ['Por vários quilômetros, as águas escuras do Rio Negro correm lado a lado com o Solimões barrento sem se misturarem.', 'For several kilometers, the dark waters of the Rio Negro run side by side with the muddy Solimões without mixing.'],
    ['O marinheiro explicou que a diferença de temperatura, velocidade e densidade causa esse fenômeno.', 'The boatman explained that the difference in temperature, speed, and density causes this phenomenon.'],
    ['Ao colocarmos a mão na água, sentimos claramente a mudança de temperatura.', 'Upon putting our hands in the water, we clearly felt the temperature change.'],
    ['No almoço serviram tambaqui assado na brasa com farofa de mandioca.', 'At lunch they served charcoal-grilled tambaqui fish with toasted cassava flour.'],
    ['A dimensão da floresta nos lembra da responsabilidade de protegê-la.', 'The scale of the forest reminds us of the responsibility to protect it.']
  ], {
    'embarquei': { lemma: 'embarcar', pos: 'v.', en: 'I boarded' },
    'escuras': { lemma: 'escuro', pos: 'adj.', en: 'dark' },
    'misturarem': { lemma: 'misturar', pos: 'v.', en: 'mixing (inf. pess.)' },
    'densidade': { lemma: 'densidade', pos: 'n. (f.)', en: 'density' },
    'colocarmos': { lemma: 'colocar', pos: 'v.', en: 'our putting (inf. pess.)' },
    'floresta': { lemma: 'floresta', pos: 'n. (f.)', en: 'forest / rainforest' },
    'protegê-la': { lemma: 'proteger + a', pos: 'v.', en: 'to protect it' }
  }),
  makePtStory('pt-st-b1-6', 'B1', 'O Festival de Cinema em Gramado', 'Winter coats, cinema debates, and hot chocolate in the south', 'Culture', 3, [
    ['Todos os anos em agosto, cineastas de toda a América Latina se reúnem em Gramado.', 'Every year in August, filmmakers from all over Latin America gather in Gramado.'],
    ['As ruas ficam cobertas de hortênsias e o frio da serra convida a tomar chocolate quente.', 'The streets are lined with hydrangeas and the mountain chill invites you to drink hot chocolate.'],
    ['Assisti a três curtas-metragens brasileiros que trataram de memória e identidade urbana.', 'I watched three Brazilian short films that dealt with memory and urban identity.'],
    ['Depois da sessão houve um debate aberto com os diretores e roteiristas.', 'After the screening there was an open Q&A with the directors and screenwriters.'],
    ['Fiquei impressionado com a criatividade de equipes que produzem muito com orçamentos enxutos.', 'I was impressed by the creativity of teams who produce so much with lean budgets.'],
    ['Sair de um festival assim dá vontade de ver o cinema lusófono com novos olhos.', 'Leaving a festival like that makes you want to view Lusophone cinema with fresh eyes.']
  ], {
    'cineastas': { lemma: 'cineasta', pos: 'n.', en: 'filmmakers' },
    'reúnem': { lemma: 'reunir', pos: 'v.', en: 'gather / meet' },
    'curtas-metragens': { lemma: 'curta-metragem', pos: 'n. (m.)', en: 'short films' },
    'roteiristas': { lemma: 'roteirista', pos: 'n.', en: 'screenwriters' },
    'orçamentos': { lemma: 'orçamento', pos: 'n. (m.)', en: 'budgets' },
    'enxutos': { lemma: 'enxuto', pos: 'adj.', en: 'lean / tight' }
  }),
  makePtStory('pt-st-b1-7', 'B1', 'As Levadas da Ilha da Madeira', 'Walking beside historic stone water channels', 'Nature', 3, [
    ['Na Ilha da Madeira existem antigos canais de pedra chamados levadas que levam água das montanhas às aldeias.', 'On Madeira Island there are ancient stone channels called levadas that carry water from the mountains to the villages.'],
    ['Hoje esses caminhos servem como trilhas espetaculares através da floresta Laurissilva.', 'Today those paths serve as spectacular trails through the Laurissilva forest.'],
    ['Caminhamos durante quatro horas ouvindo apenas o som contínuo da água corrente.', 'We walked for four hours hearing only the steady sound of running water.'],
    ['Em alguns trechos o caminho passa por túneis escavados na rocha, então levamos lanternas.', 'In some stretches the path passes through tunnels carved into the rock, so we brought flashlights.'],
    ['Quando o vale se abriu diante de nós, o oceano Atlântico brilhava lá embaixo.', 'When the valley opened up before us, the Atlantic Ocean gleamed far below.'],
    ['Foi uma lição viva de como engenharia tradicional e natureza podem conviver em harmonia.', 'It was a living lesson in how traditional engineering and nature can coexist in harmony.']
  ], {
    'canais': { lemma: 'canal', pos: 'n. (m.)', en: 'channels / canals' },
    'aldeias': { lemma: 'aldeia', pos: 'n. (f.)', en: 'villages' },
    'trechos': { lemma: 'trecho', pos: 'n. (m.)', en: 'stretches / sections' },
    'lanternas': { lemma: 'lanterna', pos: 'n. (f.)', en: 'flashlights' },
    'vale': { lemma: 'vale', pos: 'n. (m.)', en: 'valley' },
    'conviver': { lemma: 'conviver', pos: 'v.', en: 'to coexist' }
  }),
  makePtStory('pt-st-b1-8', 'B1', 'O Clube de Leitura em São Paulo', 'Discussing chronicles over pour-over coffee in Pinheiros', 'Daily Life', 3, [
    ['Há seis meses entrei num clube de leitura em Pinheiros para praticar português com nativos.', 'Six months ago I joined a book club in Pinheiros to practice Portuguese with native speakers.'],
    ['A cada encontro escolhemos uma coletânea de crônicas ou um romance contemporâneo.', 'At each meeting we pick a collection of chronicles or a contemporary novel.'],
    ['No início eu tinha receio de errar as conjugações quando falava diante do grupo.', 'At first I was afraid of getting conjugations wrong when speaking in front of the group.'],
    ['Porém todos me acolheram com tanta paciência que logo passei a opinar sem medo.', 'However, everyone welcomed me with such patience that I soon began sharing opinions without fear.'],
    ['Descobri que discutir literatura amplia o vocabulário muito mais rápido do que decorar listas soltas.', 'I discovered that discussing literature expands vocabulary much faster than memorizing isolated lists.'],
    ['Se você quer destravar a fala, encontre pessoas com quem possa conversar sobre o que ama.', 'If you want to unlock your speaking, find people with whom you can talk about what you love.']
  ], {
    'leitura': { lemma: 'leitura', pos: 'n. (f.)', en: 'reading' },
    'crônicas': { lemma: 'crônica', pos: 'n. (f.)', en: 'literary chronicles / essays' },
    'receio': { lemma: 'receio', pos: 'n. (m.)', en: 'fear / hesitation' },
    'acolheram': { lemma: 'acolher', pos: 'v.', en: 'welcomed warmly' },
    'destravar': { lemma: 'destravar', pos: 'v.', en: 'to unlock / unstick' }
  })
];

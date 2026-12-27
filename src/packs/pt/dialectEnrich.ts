import { DeckCard, DialectText } from '../../types';

interface PtDialectPatch {
  sentence: { 'pt-BR': string; 'pt-PT': string };
  clozeTarget?: DialectText;
  literalNote?: DialectText;
}

/**
 * Genuine Brazilian (pt-BR) <-> European (pt-PT) text variants applied to existing
 * Portuguese deck cards while preserving every card ID.
 */
export const PT_DECK_DIALECT_PATCHES: Record<string, PtDialectPatch> = {
  'pt-11': {
    sentence: { 'pt-BR': 'Tenho dois cachorros muito simpáticos.', 'pt-PT': 'Tenho dois cães muito simpáticos.' },
    clozeTarget: { 'pt-BR': 'cachorros', 'pt-PT': 'cães' },
    literalNote: { 'pt-BR': 'cachorro = dog (Brazil).', 'pt-PT': 'cão / cães = dog / dogs (Portugal; cachorro means puppy).' }
  },
  'pt-a1-87': {
    sentence: { 'pt-BR': 'A viagem de ônibus dura quinze minutos.', 'pt-PT': 'A viagem de autocarro dura quinze minutos.' },
    literalNote: { 'pt-BR': 'ônibus = bus (Brazil).', 'pt-PT': 'autocarro = bus (Portugal).' }
  },
  'pt-a1-113': {
    sentence: { 'pt-BR': 'O banheiro está limpo e cheio de toalhas.', 'pt-PT': 'A casa de banho está limpa e cheia de toalhas.' },
    clozeTarget: { 'pt-BR': 'banheiro', 'pt-PT': 'casa de banho' },
    literalNote: { 'pt-BR': 'o banheiro = bathroom (Brazil).', 'pt-PT': 'a casa de banho = bathroom (Portugal).' }
  },
  'pt-a1-118': {
    sentence: { 'pt-BR': 'A geladeira está cheia de legumes frescos.', 'pt-PT': 'O frigorífico está cheio de legumes frescos.' },
    clozeTarget: { 'pt-BR': 'geladeira', 'pt-PT': 'frigorífico' },
    literalNote: { 'pt-BR': 'a geladeira = fridge (Brazil).', 'pt-PT': 'o frigorífico = fridge (Portugal).' }
  },
  'pt-a1-123': {
    sentence: { 'pt-BR': 'O cachorro pequeno é dócil e brincalhão.', 'pt-PT': 'O cão pequeno é dócil e brincalhão.' },
    literalNote: { 'pt-BR': 'cachorro = dog (Brazil).', 'pt-PT': 'cão = dog (Portugal).' }
  },
  'pt-a1-136': {
    sentence: { 'pt-BR': 'No café da manhã como frutas com aveia.', 'pt-PT': 'No pequeno-almoço como frutas com aveia.' },
    literalNote: { 'pt-BR': 'café da manhã = breakfast (Brazil).', 'pt-PT': 'pequeno-almoço = breakfast (Portugal).' }
  },
  'pt-a1-138': {
    sentence: { 'pt-BR': 'O suco de maracujá acalma no calor.', 'pt-PT': 'O sumo de maracujá acalma no calor.' },
    literalNote: { 'pt-BR': 'suco = juice (Brazil).', 'pt-PT': 'sumo = juice (Portugal).' }
  },
  'pt-a1-152': {
    sentence: { 'pt-BR': 'O sorvete de coco é o meu favorito.', 'pt-PT': 'O gelado de coco é o meu favorito.' },
    clozeTarget: { 'pt-BR': 'sorvete', 'pt-PT': 'gelado' },
    literalNote: { 'pt-BR': 'sorvete = ice cream (Brazil).', 'pt-PT': 'gelado = ice cream (Portugal).' }
  },
  'pt-a1-154': {
    sentence: { 'pt-BR': 'Garçom, pode trazer o cardápio, por favor?', 'pt-PT': 'Desculpe, pode trazer a ementa, por favor?' },
    clozeTarget: { 'pt-BR': 'cardápio', 'pt-PT': 'ementa' },
    literalNote: { 'pt-BR': 'garçom / cardápio (Brazil).', 'pt-PT': 'empregado de mesa / ementa (Portugal).' }
  },
  'pt-a1-178': {
    sentence: { 'pt-BR': 'Pego o metrô às oito horas da manhã.', 'pt-PT': 'Apanho o metro às oito horas da manhã.' },
    clozeTarget: { 'pt-BR': 'metrô', 'pt-PT': 'metro' },
    literalNote: { 'pt-BR': 'pegar o metrô (Brazil).', 'pt-PT': 'apanhar o metro (Portugal).' }
  },
  'pt-a1-183': {
    sentence: { 'pt-BR': 'Faço exercícios na academia três vezes por semana.', 'pt-PT': 'Faço exercício no ginásio três vezes por semana.' },
    clozeTarget: { 'pt-BR': 'academia', 'pt-PT': 'ginásio' },
    literalNote: { 'pt-BR': 'a academia = gym (Brazil).', 'pt-PT': 'o ginásio = gym (Portugal).' }
  },
  'pt-a1-190': {
    sentence: { 'pt-BR': 'O ponto de ônibus fica em frente ao parque.', 'pt-PT': 'A paragem de autocarro fica em frente ao parque.' },
    clozeTarget: { 'pt-BR': 'ponto', 'pt-PT': 'paragem' },
    literalNote: { 'pt-BR': 'ponto de ônibus (Brazil).', 'pt-PT': 'paragem de autocarro (Portugal).' }
  },
  'pt-a2-4': {
    sentence: { 'pt-BR': 'Eles viajaram de trem de Lisboa até o Porto.', 'pt-PT': 'Eles viajaram de comboio de Lisboa até ao Porto.' },
    literalNote: { 'pt-BR': 'trem = train (Brazil).', 'pt-PT': 'comboio = train (Portugal).' }
  },
  'pt-a2-7': {
    sentence: { 'pt-BR': 'Nós bebemos suco de caju gelado na praia.', 'pt-PT': 'Nós bebemos sumo de caju fresco na praia.' },
    literalNote: { 'pt-BR': 'suco gelado (Brazil).', 'pt-PT': 'sumo fresco (Portugal).' }
  },
  'pt-a2-30': {
    sentence: { 'pt-BR': 'Eu vim de metrô para evitar o engarrafamento.', 'pt-PT': 'Eu vim de metro para evitar o trânsito.' },
    literalNote: { 'pt-BR': 'metrô (Brazil).', 'pt-PT': 'metro (Portugal).' }
  },
  'pt-a2-52': {
    sentence: { 'pt-BR': 'Ele perdeu a carteira no ônibus, mas a recuperou.', 'pt-PT': 'Ele perdeu a carteira no autocarro, mas recuperou-a.' },
    literalNote: { 'pt-BR': 'ônibus + proclitic "a recuperou" (Brazil).', 'pt-PT': 'autocarro + enclitic "recuperou-a" (Portugal).' }
  },
  'pt-a2-60': {
    sentence: { 'pt-BR': 'O cachorro dormiu o caminho inteiro de volta.', 'pt-PT': 'O cão dormiu o caminho inteiro de volta.' },
    literalNote: { 'pt-BR': 'cachorro (Brazil).', 'pt-PT': 'cão (Portugal).' }
  },
  'pt-a2-69': {
    sentence: { 'pt-BR': 'Minha irmã tinha quinze anos quando aprendeu a dirigir.', 'pt-PT': 'A minha irmã tinha quinze anos quando aprendeu a conduzir.' },
    literalNote: { 'pt-BR': 'dirigir = to drive (Brazil).', 'pt-PT': 'conduzir = to drive (Portugal).' }
  },
  'pt-a2-99': {
    sentence: { 'pt-BR': 'O trem passava pela ponte metálica ao entardecer.', 'pt-PT': 'O comboio passava pela ponte metálica ao entardecer.' },
    literalNote: { 'pt-BR': 'trem (Brazil).', 'pt-PT': 'comboio (Portugal).' }
  },
  'pt-a2-101': {
    sentence: { 'pt-BR': 'Meu cachorro latia sempre que ouvia o carteiro.', 'pt-PT': 'O meu cão ladrava sempre que ouvia o carteiro.' },
    clozeTarget: { 'pt-BR': 'latia', 'pt-PT': 'ladrava' },
    literalNote: { 'pt-BR': 'latir = to bark (Brazil).', 'pt-PT': 'ladrar = to bark (Portugal).' }
  },
  'pt-a2-130': {
    sentence: { 'pt-BR': 'Comprei o jornal e vou lê-lo no trem.', 'pt-PT': 'Comprei o jornal e vou lê-lo no comboio.' },
    literalNote: { 'pt-BR': 'trem (Brazil).', 'pt-PT': 'comboio (Portugal).' }
  },
  'pt-a2-172': {
    sentence: { 'pt-BR': 'Estou preparando o jantar enquanto ouço samba.', 'pt-PT': 'Estou a preparar o jantar enquanto ouço fado.' },
    clozeTarget: { 'pt-BR': 'preparando', 'pt-PT': 'a preparar' },
    literalNote: { 'pt-BR': 'estar + gerúndio (estou preparando) in Brazil.', 'pt-PT': 'estar a + infinitivo (estou a preparar) in Portugal.' }
  },
  'pt-a2-173': {
    sentence: { 'pt-BR': 'Eles estão construindo uma ciclovia nova no parque.', 'pt-PT': 'Eles estão a construir uma ciclovia nova no parque.' },
    clozeTarget: { 'pt-BR': 'construindo', 'pt-PT': 'a construir' },
    literalNote: { 'pt-BR': 'estão construindo (BR gerund).', 'pt-PT': 'estão a construir (PT a + infinitive).' }
  },
  'pt-a2-174': {
    sentence: { 'pt-BR': 'Nós estamos planejando uma viagem de carro pelo sul.', 'pt-PT': 'Nós estamos a planear uma viagem de carro pelo sul.' },
    clozeTarget: { 'pt-BR': 'planejando', 'pt-PT': 'a planear' },
    literalNote: { 'pt-BR': 'planejar + gerund (Brazil).', 'pt-PT': 'planear + a + infinitive (Portugal).' }
  },
  'pt-a2-175': {
    sentence: { 'pt-BR': 'Ela está escrevendo um artigo sobre arquitetura moderna.', 'pt-PT': 'Ela está a escrever um artigo sobre arquitetura moderna.' },
    clozeTarget: { 'pt-BR': 'escrevendo', 'pt-PT': 'a escrever' },
    literalNote: { 'pt-BR': 'está escrevendo (Brazil).', 'pt-PT': 'está a escrever (Portugal).' }
  },
  'pt-a2-176': {
    sentence: { 'pt-BR': 'O bebê está dormindo tranquilo no berço.', 'pt-PT': 'O bebé está a dormir tranquilo no berço.' },
    clozeTarget: { 'pt-BR': 'dormindo', 'pt-PT': 'a dormir' },
    literalNote: { 'pt-BR': 'bebê + dormindo (Brazil).', 'pt-PT': 'bebé + a dormir (Portugal).' }
  },
  'pt-a2-188': {
    sentence: { 'pt-BR': 'Reservei um quarto duplo com café da manhã incluso.', 'pt-PT': 'Reservei um quarto duplo com pequeno-almoço incluído.' },
    clozeTarget: { 'pt-BR': 'incluso', 'pt-PT': 'incluído' },
    literalNote: { 'pt-BR': 'café da manhã incluso (Brazil).', 'pt-PT': 'pequeno-almoço incluído (Portugal).' }
  },
  'pt-a2-191': {
    sentence: { 'pt-BR': 'O trem regional faz paradas em vilarejos pitorescos.', 'pt-PT': 'O comboio regional faz paragens em aldeias pitorescas.' },
    clozeTarget: { 'pt-BR': 'vilarejos', 'pt-PT': 'aldeias' },
    literalNote: { 'pt-BR': 'trem / paradas (Brazil).', 'pt-PT': 'comboio / paragens (Portugal).' }
  },
  'pt-a2-199': {
    sentence: { 'pt-BR': 'O ar-condicionado do quarto não está esfriando bem.', 'pt-PT': 'O ar condicionado do quarto não está a arrefecer bem.' },
    clozeTarget: { 'pt-BR': 'esfriando', 'pt-PT': 'a arrefecer' },
    literalNote: { 'pt-BR': 'esfriando (Brazil).', 'pt-PT': 'a arrefecer (Portugal).' }
  },
  'pt-a2-206': {
    sentence: { 'pt-BR': 'A vizinha emprestou uma xícara de açúcar para o bolo.', 'pt-PT': 'A vizinha emprestou uma chávena de açúcar para o bolo.' },
    literalNote: { 'pt-BR': 'xícara = cup (Brazil).', 'pt-PT': 'chávena = cup (Portugal).' }
  },
  'pt-a2-209': {
    sentence: { 'pt-BR': 'Consertamos a torneira da cozinha que estava pingando.', 'pt-PT': 'Arranjámos a torneira da cozinha que estava a pingar.' },
    literalNote: { 'pt-BR': 'consertamos / estava pingando (Brazil).', 'pt-PT': 'arranjámos / estava a pingar (Portugal).' }
  },
  'pt-a2-216': {
    sentence: { 'pt-BR': 'A equipe comemorou a entrega do projeto no restaurante.', 'pt-PT': 'A equipa festejou a entrega do projeto no restaurante.' },
    clozeTarget: { 'pt-BR': 'comemorou', 'pt-PT': 'festejou' },
    literalNote: { 'pt-BR': 'equipe (Brazil).', 'pt-PT': 'equipa (Portugal).' }
  },
  'pt-b1-8': {
    sentence: { 'pt-BR': 'A chuva tem atrasado as obras da nova linha de metrô.', 'pt-PT': 'A chuva tem atrasado as obras da nova linha de metro.' },
    literalNote: { 'pt-BR': 'metrô (Brazil).', 'pt-PT': 'metro (Portugal).' }
  },
  'pt-b1-15': {
    sentence: { 'pt-BR': 'A equipe tem superado todas as metas previstas para o trimestre.', 'pt-PT': 'A equipa tem superado todas as metas previstas para o trimestre.' },
    literalNote: { 'pt-BR': 'equipe (Brazil).', 'pt-PT': 'equipa (Portugal).' }
  },
  'pt-b1-53': {
    sentence: { 'pt-BR': 'O novo trem de alta velocidade encurtará o trajeto.', 'pt-PT': 'O novo comboio de alta velocidade encurtará o trajeto.' },
    literalNote: { 'pt-BR': 'trem (Brazil).', 'pt-PT': 'comboio (Portugal).' }
  },
  'pt-b1-129': {
    sentence: { 'pt-BR': 'Quando eu estiver de férias, vou desligar o celular.', 'pt-PT': 'Quando eu estiver de férias, vou desligar o telemóvel.' },
    literalNote: { 'pt-BR': 'celular (Brazil).', 'pt-PT': 'telemóvel (Portugal).' }
  },
  'pt-b1-130': {
    sentence: { 'pt-BR': 'Se nós estivermos prontos antes, pegaremos o trem das oito.', 'pt-PT': 'Se nós estivermos prontos antes, apanharemos o comboio das oito.' },
    literalNote: { 'pt-BR': 'pegar o trem (Brazil).', 'pt-PT': 'apanhar o comboio (Portugal).' }
  },
  'pt-b1-167': {
    sentence: { 'pt-BR': 'É melhor sairmos agora para não perder o último trem.', 'pt-PT': 'É melhor sairmos agora para não perder o último comboio.' },
    literalNote: { 'pt-BR': 'trem (Brazil).', 'pt-PT': 'comboio (Portugal).' }
  },
  'pt-b1-189': {
    sentence: { 'pt-BR': 'O relatório será revisado pela equipe jurídica amanhã.', 'pt-PT': 'O relatório será revisto pela equipa jurídica amanhã.' },
    literalNote: { 'pt-BR': 'revisado pela equipe (Brazil).', 'pt-PT': 'revisto pela equipa (Portugal).' }
  },
  'pt-b1-195': {
    sentence: { 'pt-BR': 'Ele contou que tinha perdido o último ônibus da noite.', 'pt-PT': 'Ele contou que tinha perdido o último autocarro da noite.' },
    literalNote: { 'pt-BR': 'ônibus (Brazil).', 'pt-PT': 'autocarro (Portugal).' }
  },
  'pt-b1-204': {
    sentence: { 'pt-BR': 'A criança tomou um copinho de suco de laranja.', 'pt-PT': 'A criança bebeu um copinho de sumo de laranja.' },
    literalNote: { 'pt-BR': 'suco de laranja (Brazil).', 'pt-PT': 'sumo de laranja (Portugal).' }
  },
  'pt-b1-209': {
    sentence: { 'pt-BR': 'A equipe entregou o protótipo dentro do orçamento previsto.', 'pt-PT': 'A equipa entregou o protótipo dentro do orçamento previsto.' },
    literalNote: { 'pt-BR': 'equipe (Brazil).', 'pt-PT': 'equipa (Portugal).' }
  },
  'pt-b1-224': {
    sentence: { 'pt-BR': 'Os azulejos narram episódios históricos inteiros nas estações de trem.', 'pt-PT': 'Os azulejos narram episódios históricos inteiros nas estações de comboio.' },
    literalNote: { 'pt-BR': 'estações de trem (Brazil).', 'pt-PT': 'estações de comboio (Portugal).' }
  },
  'pt-b1-242': {
    sentence: { 'pt-BR': 'A mobilidade urbana melhora quando há integração entre metrô e ônibus.', 'pt-PT': 'A mobilidade urbana melhora quando há integração entre metro e autocarro.' },
    literalNote: { 'pt-BR': 'metrô e ônibus (Brazil).', 'pt-PT': 'metro e autocarro (Portugal).' }
  },
  'pt-b2-15': {
    sentence: { 'pt-BR': 'Era indispensável que a equipe revisasse cada cláusula com atenção.', 'pt-PT': 'Era indispensável que a equipa revisse cada cláusula com atenção.' },
    clozeTarget: { 'pt-BR': 'revisasse', 'pt-PT': 'revisse' },
    literalNote: { 'pt-BR': 'equipe revisasse (Brazil).', 'pt-PT': 'equipa revisse (Portugal).' }
  },
  'pt-b2-16': {
    sentence: { 'pt-BR': 'Se eles viessem de trem, desceriam bem no coração da cidade.', 'pt-PT': 'Se eles viessem de comboio, sairiam mesmo no coração da cidade.' },
    literalNote: { 'pt-BR': 'trem (Brazil).', 'pt-PT': 'comboio (Portugal).' }
  },
  'pt-b2-26': {
    sentence: { 'pt-BR': 'Se eles dessem mais autonomia ao time, a entrega seria mais ágil.', 'pt-PT': 'Se eles dessem mais autonomia à equipa, a entrega seria mais ágil.' },
    literalNote: { 'pt-BR': 'time = team (Brazil).', 'pt-PT': 'equipa = team (Portugal).' }
  },
  'pt-b2-43': {
    sentence: { 'pt-BR': 'Quem dera todos os projetos tivessem uma equipe tão dedicada!', 'pt-PT': 'Quem dera todos os projetos tivessem uma equipa tão dedicada!' },
    literalNote: { 'pt-BR': 'equipe (Brazil).', 'pt-PT': 'equipa (Portugal).' }
  },
  'pt-b2-67': {
    sentence: { 'pt-BR': 'Ninguém imaginava o esforço que o projeto exigira da equipe.', 'pt-PT': 'Ninguém imaginava o esforço que o projeto exigira da equipa.' },
    literalNote: { 'pt-BR': 'equipe (Brazil).', 'pt-PT': 'equipa (Portugal).' }
  },
  'pt-b2-97': {
    sentence: { 'pt-BR': 'O resultado final correspondeu plenamente às expectativas da equipe.', 'pt-PT': 'O resultado final correspondeu plenamente às expectativas da equipa.' },
    literalNote: { 'pt-BR': 'equipe (Brazil).', 'pt-PT': 'equipa (Portugal).' }
  },
  'pt-b2-117': {
    sentence: { 'pt-BR': 'O ônibus parou frente à entrada principal do jardim botânico.', 'pt-PT': 'O autocarro parou frente à entrada principal do jardim botânico.' },
    literalNote: { 'pt-BR': 'ônibus (Brazil).', 'pt-PT': 'autocarro (Portugal).' }
  },
  'pt-b2-123': {
    sentence: { 'pt-BR': 'Compramos a passagem à vista para obter dez por cento de desconto.', 'pt-PT': 'Comprámos o bilhete a pronto para obter dez por cento de desconto.' },
    clozeTarget: { 'pt-BR': 'à vista', 'pt-PT': 'a pronto' },
    literalNote: { 'pt-BR': 'passagem à vista (Brazil).', 'pt-PT': 'bilhete a pronto (Portugal).' }
  },
  'pt-b2-144': {
    sentence: { 'pt-BR': 'A equipe dedicou o prêmio à memória do fundador do instituto.', 'pt-PT': 'A equipa dedicou o prémio à memória do fundador do instituto.' },
    literalNote: { 'pt-BR': 'equipe / prêmio (Brazil).', 'pt-PT': 'equipa / prémio (Portugal).' }
  },
  'pt-c1-97': {
    sentence: { 'pt-BR': 'Ela releu o rascunho que redigira às pressas durante a viagem de trem.', 'pt-PT': 'Ela releu o rascunho que redigira às pressas durante a viagem de comboio.' },
    literalNote: { 'pt-BR': 'trem (Brazil).', 'pt-PT': 'comboio (Portugal).' }
  },
  'pt-c1-131': {
    sentence: { 'pt-BR': 'O trânsito hoje estava parado demais, né? Ainda bem que vim de metrô.', 'pt-PT': 'O trânsito hoje estava demasiado parado, não é? Ainda bem que vim de metro.' },
    clozeTarget: { 'pt-BR': 'né', 'pt-PT': 'não é' },
    literalNote: { 'pt-BR': 'né? / metrô (Brazil).', 'pt-PT': 'não é? / metro (Portugal).' }
  }
};

/**
 * Additional high-frequency Brazil (pt-BR) <-> Portugal (pt-PT) dialect contrast cards.
 */
export const PT_EXTRA_DIALECT_CARDS: DeckCard[] = [
  {
    id: 'pt-dia-01', level: 'A1', freqBand: 'top-500',
    sentence: { 'pt-BR': 'Que filme legal! Vamos assistir juntos hoje à noite?', 'pt-PT': 'Que filme fixe! Vamos ver juntos hoje à noite?' },
    clozeTarget: { 'pt-BR': 'legal', 'pt-PT': 'fixe' },
    translation: 'What a cool movie! Shall we watch it together tonight?',
    literalNote: { 'pt-BR': 'legal = cool / great (Brazil).', 'pt-PT': 'fixe = cool / great (Portugal).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'pt-dia-02', level: 'A1', freqBand: 'top-500',
    sentence: { 'pt-BR': 'Você está falando português muito bem!', 'pt-PT': 'Tu estás a falar português muito bem!' },
    clozeTarget: { 'pt-BR': 'falando', 'pt-PT': 'a falar' },
    translation: 'You are speaking Portuguese very well!',
    literalNote: { 'pt-BR': 'você + gerúndio (Brazil).', 'pt-PT': 'tu + estar a + infinitivo (Portugal).' },
    grammarTag: 'Dialect & Grammar'
  },
  {
    id: 'pt-dia-03', level: 'A1', freqBand: 'top-500',
    sentence: { 'pt-BR': 'Onde fica o banheiro, por favor?', 'pt-PT': 'Onde fica a casa de banho, por favor?' },
    clozeTarget: { 'pt-BR': 'o banheiro', 'pt-PT': 'a casa de banho' },
    translation: 'Where is the bathroom, please?',
    literalNote: { 'pt-BR': 'banheiro (Brazil).', 'pt-PT': 'casa de banho (Portugal).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'pt-dia-04', level: 'A1', freqBand: 'top-500',
    sentence: { 'pt-BR': 'Adoro suco de abacaxi bem gelado no verão.', 'pt-PT': 'Adoro sumo de ananás bem fresco no verão.' },
    clozeTarget: { 'pt-BR': 'abacaxi', 'pt-PT': 'ananás' },
    translation: 'I love ice-cold pineapple juice in the summer.',
    literalNote: { 'pt-BR': 'suco de abacaxi (Brazil).', 'pt-PT': 'sumo de ananás (Portugal).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'pt-dia-05', level: 'A1', freqBand: 'top-500',
    sentence: { 'pt-BR': 'Meu celular está sem bateria agora.', 'pt-PT': 'O meu telemóvel está sem bateria agora.' },
    clozeTarget: { 'pt-BR': 'celular', 'pt-PT': 'telemóvel' },
    translation: 'My cell phone is out of battery right now.',
    literalNote: { 'pt-BR': 'celular (Brazil).', 'pt-PT': 'telemóvel (Portugal).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'pt-dia-06', level: 'A1', freqBand: 'top-500',
    sentence: { 'pt-BR': 'Tomo café da manhã às sete todos os dias.', 'pt-PT': 'Tomo o pequeno-almoço às sete todos os dias.' },
    clozeTarget: { 'pt-BR': 'café da manhã', 'pt-PT': 'pequeno-almoço' },
    translation: 'I eat breakfast at seven every day.',
    literalNote: { 'pt-BR': 'café da manhã (Brazil).', 'pt-PT': 'pequeno-almoço (Portugal).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'pt-dia-07', level: 'A2', freqBand: 'top-1500',
    sentence: { 'pt-BR': 'Você está trabalhando em casa hoje?', 'pt-PT': 'Estás a trabalhar em casa hoje?' },
    clozeTarget: { 'pt-BR': 'trabalhando', 'pt-PT': 'a trabalhar' },
    translation: 'Are you working from home today?',
    literalNote: { 'pt-BR': 'está trabalhando (Brazil).', 'pt-PT': 'estás a trabalhar (Portugal).' },
    grammarTag: 'Dialect & Grammar'
  },
  {
    id: 'pt-dia-08', level: 'A2', freqBand: 'top-1500',
    sentence: { 'pt-BR': 'Ele comprou um terno escuro para o casamento.', 'pt-PT': 'Ele comprou um fato escuro para o casamento.' },
    clozeTarget: { 'pt-BR': 'terno', 'pt-PT': 'fato' },
    translation: 'He bought a dark suit for the wedding.',
    literalNote: { 'pt-BR': 'terno = suit (Brazil).', 'pt-PT': 'fato = suit (Portugal).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'pt-dia-09', level: 'A2', freqBand: 'top-1500',
    sentence: { 'pt-BR': 'Qual é o seu esporte favorito no inverno?', 'pt-PT': 'Qual é o teu desporto favorito no inverno?' },
    clozeTarget: { 'pt-BR': 'esporte', 'pt-PT': 'desporto' },
    translation: 'What is your favorite winter sport?',
    literalNote: { 'pt-BR': 'esporte (Brazil).', 'pt-PT': 'desporto (Portugal).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'pt-dia-10', level: 'A2', freqBand: 'top-1500',
    sentence: { 'pt-BR': 'Vou pegar o ônibus para o centro depois do almoço.', 'pt-PT': 'Vou apanhar o autocarro para o centro depois do almoço.' },
    clozeTarget: { 'pt-BR': 'ônibus', 'pt-PT': 'autocarro' },
    translation: 'I am going to catch the bus downtown after lunch.',
    literalNote: { 'pt-BR': 'pegar o ônibus (Brazil).', 'pt-PT': 'apanhar o autocarro (Portugal).' },
    grammarTag: 'Dialect Vocab'
  },
  {
    id: 'pt-dia-11', level: 'B1', freqBand: 'top-1500',
    sentence: { 'pt-BR': 'Me diga quando você chegar ao aeroporto.', 'pt-PT': 'Diz-me quando chegares ao aeroporto.' },
    clozeTarget: { 'pt-BR': 'Me diga', 'pt-PT': 'Diz-me' },
    translation: 'Tell me when you arrive at the airport.',
    literalNote: { 'pt-BR': 'Spoken Brazil starts sentences with proclitic "Me diga".', 'pt-PT': 'Portugal places clitic after verb: "Diz-me" + tu future subjunctive (chegares).' },
    grammarTag: 'Dialect & Grammar'
  },
  {
    id: 'pt-dia-12', level: 'B1', freqBand: 'top-1500',
    sentence: { 'pt-BR': 'Guardei o leite e o suco na geladeira nova.', 'pt-PT': 'Guardei o leite e o sumo no frigorífico novo.' },
    clozeTarget: { 'pt-BR': 'na geladeira', 'pt-PT': 'no frigorífico' },
    translation: 'I put the milk and juice away in the new fridge.',
    literalNote: { 'pt-BR': 'suco / na geladeira (Brazil).', 'pt-PT': 'sumo / no frigorífico (Portugal).' },
    grammarTag: 'Dialect Vocab'
  }
];

export function applyPortugueseDialectEnrichment(cards: DeckCard[]): DeckCard[] {
  const enriched = cards.map((card) => {
    const patch = PT_DECK_DIALECT_PATCHES[card.id];
    if (!patch) return card;
    return {
      ...card,
      sentence: patch.sentence,
      clozeTarget: patch.clozeTarget ?? card.clozeTarget,
      literalNote: patch.literalNote ?? card.literalNote,
      dialectVariants: {
        'pt-BR': {
          target: patch.sentence['pt-BR'],
          answer: typeof patch.clozeTarget === 'object' ? patch.clozeTarget['pt-BR'] : undefined,
          note: typeof patch.literalNote === 'object' ? patch.literalNote['pt-BR'] : undefined
        },
        'pt-PT': {
          target: patch.sentence['pt-PT'],
          answer: typeof patch.clozeTarget === 'object' ? patch.clozeTarget['pt-PT'] : undefined,
          note: typeof patch.literalNote === 'object' ? patch.literalNote['pt-PT'] : undefined
        }
      }
    };
  });
  return [...enriched, ...PT_EXTRA_DIALECT_CARDS];
}

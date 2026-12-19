import { applyPortugueseDialectEnrichment } from './dialectEnrich';
import { DeckCard, DialectText } from '../../types';
import { ptDeckA1Extra } from './deckA1Extra';
import { ptDeckA2Extra } from './deckA2Extra';
import { ptDeckB1Extra } from './deckB1Extra';
import { ptDeckB2Extra } from './deckB2Extra';
import { ptDeckC1Extra } from './deckC1Extra';
import { ptDeckC2Extra } from './deckC2Extra';

export type PtDeckTuple = [
  id: string,
  sentence: DialectText,
  clozeTarget: DialectText,
  translation: string,
  literalNote: string,
  grammarTag: string
];

export function mapPtDeck(
  level: DeckCard['level'],
  freqBand: DeckCard['freqBand'],
  rows: PtDeckTuple[]
): DeckCard[] {
  return rows.map(([id, sentence, clozeTarget, translation, literalNote, grammarTag]) => ({
    id,
    level,
    freqBand,
    sentence,
    clozeTarget,
    translation,
    literalNote,
    grammarTag
  }));
}

const ptDeckCoreA1: DeckCard[] = mapPtDeck('A1', 'top-500', [
  ['pt-1', 'Bom dia! Tudo bem com você?', 'Tudo bem', 'Good morning! Is everything good with you?', 'Universal warm Portuguese greeting.', 'Greetings'],
  ['pt-2', { 'pt-BR': 'Estou aprendendo português todos os dias.', 'pt-PT': 'Estou a aprender português todos os dias.' }, { 'pt-BR': 'aprendendo', 'pt-PT': 'a aprender' }, 'I am learning Portuguese every day.', 'Brazil uses gerund; Portugal uses a + infinitive.', 'Dialect'],
  ['pt-3', 'Eu gosto muito de café com leite.', 'gosto muito de', 'I really like coffee with milk.', 'Gostar always takes de.', 'Gostar'],
  ['pt-4', 'Onde fica o restaurante mais próximo?', 'fica', 'Where is the nearest restaurant?', 'Ficar expresses permanent location.', 'Ser/Estar/Ficar'],
  ['pt-5', 'Moro perto da praia e trabalho no centro.', 'da', 'I live near the beach and work downtown.', 'de + a = da; em + o = no.', 'Contractions'],
  ['pt-6', 'Quero um pão de queijo e um cafezinho, por favor.', 'pão de queijo', 'I would like a cheese bread and a small coffee, please.', 'Iconic Brazilian café order.', 'Café'],
  ['pt-7', { 'pt-BR': 'Esqueci meu celular no carro.', 'pt-PT': 'Esqueci-me do meu telemóvel no carro.' }, { 'pt-BR': 'celular', 'pt-PT': 'telemóvel' }, 'I forgot my cell phone in the car.', 'BR celular vs PT telemóvel.', 'Dialect'],
  ['pt-8', 'Pode falar um pouco mais devagar, por favor?', 'devagar', 'Could you speak a little more slowly, please?', 'Devagar = slowly.', 'Everyday'],
  ['pt-9', 'A conta, por favor. Aceitam cartão?', 'cartão', 'The check, please. Do you accept card?', 'O cartão = card.', 'Restaurant'],
  ['pt-10', 'Ontem fomos jantar com nossos amigos.', 'fomos', 'Yesterday we went to dinner with our friends.', 'Preterite of ir: fomos.', 'Past Tense'],
  ['pt-11', 'Tenho dois cachorros muito simpáticos.', 'cachorros', 'I have two very friendly dogs.', 'Cachorro (BR) / cão (PT) = dog.', 'Family'],
  ['pt-12', 'O mar está calmo e o sol brilha hoje.', 'está', 'The sea is calm and the sun is shining today.', 'Current condition takes estar.', 'Ser/Estar'],
  ['pt-13', 'Eu acordo cedo mesmo nos fins de semana.', 'acordo', 'I wake up early even on weekends.', 'Acordar = to wake up.', 'Daily Routine'],
  ['pt-14', 'Muito obrigado pela sua ajuda!', 'pela', 'Thank you very much for your help!', 'por + a = pela.', 'Contractions'],
  ['pt-15', 'Vou viajar para Lisboa no mês que vem.', 'Vou viajar', 'I am going to travel to Lisbon next month.', 'Ir + infinitive (no "a" needed in Portuguese!).', 'Near Future'],
  ['pt-16', 'Não entendi bem essa palavra.', 'entendi', 'I did not understand that word well.', 'Preterite of entender: entendi.', 'Everyday'],
  ['pt-17', 'Que horas são agora?', 'Que horas', 'What time is it right now?', 'Standard way to ask the time.', 'Time'],
  ['pt-18', 'A comida portuguesa é deliciosa.', 'é', 'Portuguese food is delicious.', 'General characteristic uses ser.', 'Ser/Estar'],
  ['pt-19', 'Vamos ao mercado comprar frutas frescas.', 'ao', 'Let us go to the market to buy fresh fruit.', 'a + o = ao.', 'Contractions'],
  ['pt-20', 'Espero que você tenha um ótimo dia.', 'tenha', 'I hope you have a great day.', 'Subjunctive after esperar que.', 'Subjunctive']
]);

export const portugueseDeck: DeckCard[] = applyPortugueseDialectEnrichment([
  ...ptDeckCoreA1,
  ...ptDeckA1Extra,
  ...ptDeckA2Extra,
  ...ptDeckB1Extra,
  ...ptDeckB2Extra,
  ...ptDeckC1Extra,
  ...ptDeckC2Extra
]);

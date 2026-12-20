import { DeckCard, DialectText } from '../../types';
import { frDeckA1Extra } from './deckA1Extra';
import { frDeckA2Extra } from './deckA2Extra';
import { frDeckB1Extra } from './deckB1Extra';
import { frDeckB2Extra } from './deckB2Extra';
import { frDeckC1Extra } from './deckC1Extra';
import { frDeckC2Extra } from './deckC2Extra';

export type FrDeckTuple = [
  id: string,
  sentence: DialectText,
  clozeTarget: DialectText,
  translation: string,
  literalNote: string,
  grammarTag: string
];

export function mapFrDeck(
  level: DeckCard['level'],
  freqBand: DeckCard['freqBand'],
  rows: FrDeckTuple[]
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

const frDeckCoreA1: DeckCard[] = mapFrDeck('A1', 'top-500', [
  ['fr-1', 'Bonjour, je voudrais un café crème, s’il vous plaît.', 'je voudrais', 'Hello, I would like a café crème, please.', 'Polite conditional of vouloir.', 'Café'],
  ['fr-2', 'Excusez-moi, où est la gare la plus proche ?', 'la gare', 'Excuse me, where is the nearest train station?', 'La gare = train station.', 'Travel'],
  ['fr-3', 'Pouvez-vous parler un peu plus lentement ?', 'lentement', 'Can you speak a little more slowly?', 'Lentement = slowly.', 'Everyday'],
  ['fr-4', 'Je suis médecin et j’habite aux États-Unis.', 'suis', 'I am a doctor and I live in the United States.', 'Professions after être drop un/une.', 'Identity'],
  ['fr-5', 'Il fait très beau aujourd’hui à Paris.', 'fait', 'The weather is very nice today in Paris.', 'Weather uses "il fait + adjective".', 'Weather'],
  ['fr-6', { 'fr-FR': 'L’addition, s’il vous plaît. Puis-je payer par carte ?', 'fr-CA': 'La facture, s’il vous plaît. Puis-je payer par carte ?' }, { 'fr-FR': 'L’addition', 'fr-CA': 'La facture' }, 'The check, please. May I pay by card?', 'France: l’addition · Québec: la facture.', 'Restaurant'],
  ['fr-7', { 'fr-FR': 'Bon week-end à vous !', 'fr-CA': 'Bonne fin de semaine à vous !' }, { 'fr-FR': 'week-end', 'fr-CA': 'fin de semaine' }, 'Have a nice weekend!', 'France: week-end · Québec: fin de semaine.', 'Dialect'],
  ['fr-8', 'J’ai faim et j’ai très soif après la promenade.', 'J’ai faim', 'I am hungry and very thirsty after the walk.', 'Avoir expresses hunger, thirst, cold, heat, and age.', 'Avoir Idioms'],
  ['fr-9', 'Nous allons voyager en France cet été.', 'allons', 'We are going to travel to France this summer.', 'Aller + infinitive = near future.', 'Near Future'],
  ['fr-10', 'Hier, j’ai acheté du pain frais à la boulangerie.', 'j’ai acheté', 'Yesterday I bought fresh bread at the bakery.', 'Passé composé with avoir.', 'Passé Composé'],
  ['fr-11', 'Elle est arrivée tôt ce matin.', 'est arrivée', 'She arrived early this morning.', 'Arriver takes être + feminine agreement (-e).', 'Passé Composé'],
  ['fr-12', 'Je ne comprends pas encore ce mot.', 'ne comprends pas', 'I do not understand this word yet.', 'Negation wraps around the verb: ne ... pas.', 'Negation'],
  ['fr-13', 'Nous prenons le métro pour aller au centre-ville.', 'prenons', 'We take the subway to go downtown.', 'Prendre (nous) = prenons.', 'Transit'],
  ['fr-14', 'Il y a une très bonne librairie dans cette rue.', 'Il y a', 'There is a very good bookstore on this street.', 'Il y a = there is / there are.', 'City'],
  ['fr-15', 'À quelle heure ouvre le musée demain ?', 'À quelle heure', 'What time does the museum open tomorrow?', 'Heure is feminine → quelle heure.', 'Time'],
  ['fr-16', 'Je préfère boire de l’eau fraîche avec le repas.', 'de l’eau', 'I prefer to drink cold water with the meal.', 'Partitive before a vowel: de l’eau.', 'Food'],
  ['fr-17', { 'fr-FR': 'J’ai oublié mon portable dans la voiture.', 'fr-CA': 'J’ai oublié mon cellulaire dans le char.' }, { 'fr-FR': 'portable', 'fr-CA': 'cellulaire' }, 'I forgot my cell phone in the car.', 'France: portable · Québec: cellulaire.', 'Dialect'],
  ['fr-18', 'Mon frère habite à Lyon avec sa famille.', 'habite', 'My brother lives in Lyon with his family.', 'Regular -er verb: il habite.', 'Family'],
  ['fr-19', 'Est-ce que vous acceptez les cartes bancaires ?', 'Est-ce que', 'Do you accept bank cards?', 'Est-ce que forms clear yes/no questions.', 'Questions'],
  ['fr-20', { 'fr-FR': 'Merci beaucoup pour votre aide ! — De rien.', 'fr-CA': 'Merci beaucoup pour votre aide ! — Bienvenue.' }, { 'fr-FR': 'De rien', 'fr-CA': 'Bienvenue' }, 'Thank you very much for your help! — You’re welcome.', 'France: de rien · Québec: bienvenue.', 'Politeness']
]);

export const frenchDeck: DeckCard[] = [
  ...frDeckCoreA1,
  ...frDeckA1Extra,
  ...frDeckA2Extra,
  ...frDeckB1Extra,
  ...frDeckB2Extra,
  ...frDeckC1Extra,
  ...frDeckC2Extra
];

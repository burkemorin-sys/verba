import { DeckCard } from '../../types';
import { germanA1ExtraDeck } from './deckA1Extra';
import { germanA2ExtraDeck } from './deckA2Extra';
import { germanB1ExtraDeck } from './deckB1Extra';
import { germanB2ExtraDeck } from './deckB2Extra';
import { germanC1ExtraDeck } from './deckC1Extra';
import { germanC2ExtraDeck } from './deckC2Extra';

const coreA1Deck: DeckCard[] = (
  [
    ['de-1', 'A1', 'top-500', 'Guten Morgen, wie geht es Ihnen?', 'wie geht', 'Good morning, how are you? (formal)', 'Literally: "how goes it to you?" (dative).', 'Greetings'],
    ['de-2', 'A1', 'top-500', 'Ich heiße Lukas und wohne in Utah.', 'heiße', 'My name is Lukas and I live in Utah.', 'Heißen = to be called.', 'Introductions'],
    ['de-3', 'A1', 'top-500', 'Ich hätte gern einen Kaffee mit Milch.', 'einen Kaffee', 'I would like a coffee with milk.', 'Masculine accusative: ein → einen.', 'Café'],
    ['de-4', 'A1', 'top-500', 'Wo ist der Bahnhof, bitte?', 'Bahnhof', 'Where is the train station, please?', 'Der Bahnhof (masculine).', 'Travel'],
    ['de-5', 'A1', 'top-500', 'Heute lerne ich zwanzig Minuten Deutsch.', 'lerne ich', 'Today I am studying German for twenty minutes.', 'V2 rule: verb stays in position 2.', 'Word Order'],
    ['de-6', 'A1', 'top-500', 'Ich fahre jeden Morgen mit dem Zug.', 'mit dem', 'I take the train every morning.', 'Mit always requires dative: der → dem.', 'Dative'],
    ['de-7', 'A1', 'top-500', 'Wir haben zwei freundliche Hunde.', 'haben', 'We have two friendly dogs.', 'Plural of der Hund is die Hunde.', 'Family'],
    ['de-8', 'A1', 'top-500', 'Kannst du bitte etwas langsamer sprechen?', 'langsamer', 'Can you please speak a bit more slowly?', 'Modal verb (kannst) sends infinitive (sprechen) to the end!', 'Modals'],
    ['de-9', 'A1', 'top-500', 'Ich verstehe dieses Wort noch nicht.', 'verstehe', 'I do not understand this word yet.', 'Noch nicht = not yet.', 'Everyday'],
    ['de-10', 'A1', 'top-500', 'Das Wetter ist heute sonnig und kühl.', 'Das Wetter', 'The weather is sunny and cool today.', 'Neuter noun: das Wetter.', 'Weather'],
    ['de-11', 'A1', 'top-500', 'Die Rechnung, bitte. Kann ich mit Karte zahlen?', 'mit Karte', 'The check, please. Can I pay by card?', 'Zahlen = to pay.', 'Restaurant'],
    ['de-12', 'A1', 'top-500', 'Mein Bruder arbeitet als Arzt in Berlin.', 'arbeitet', 'My brother works as a doctor in Berlin.', 'Professions after als drop the article.', 'Work'],
    ['de-13', 'A1', 'top-500', 'Ich möchte ein Zimmer für drei Nächte buchen.', 'möchte', 'I would like to book a room for three nights.', 'Möchten + infinitive at the end.', 'Travel'],
    ['de-14', 'A1', 'top-500', 'Es tut mir leid, ich bin zu spät.', 'tut mir leid', 'I am sorry, I am too late.', 'Idiom: es tut mir leid.', 'Politeness'],
    ['de-15', 'A1', 'top-500', 'Ich gehe am Samstag auf den Markt.', 'auf den Markt', 'I go to the market on Saturday.', 'Motion toward takes accusative (den Markt).', 'Daily Life'],
    ['de-16', 'A1', 'top-500', 'Das Brötchen aus der Bäckerei ist warm.', 'Das Brötchen', 'The bread roll from the bakery is warm.', '-chen nouns are always neuter (das).', 'Gender'],
    ['de-17', 'A1', 'top-500', 'Wir wandern oft in den Bergen.', 'in den Bergen', 'We often hike in the mountains.', 'Static location uses dative plural (den + -n).', 'Dative'],
    ['de-18', 'A1', 'top-500', 'Ich trinke lieber Wasser ohne Kohlensäure.', 'ohne', 'I prefer drinking still water (without carbonation).', 'Lieber = preferably.', 'Restaurant'],
    ['de-19', 'A1', 'top-500', 'Wann fährt der nächste Zug nach Wien ab?', 'fährt', 'When does the next train to Vienna depart?', 'Separable verb abfahren splits: fährt ... ab.', 'Separable Verbs'],
    ['de-20', 'A1', 'top-500', 'Ich mache jeden Tag einen kurzen Spaziergang.', 'einen', 'I take a short walk every day.', 'Der Spaziergang → accusative einen.', 'Daily Life'],
    ['de-21', 'A1', 'top-500', 'Hast du morgen Abend Zeit?', 'Hast du', 'Do you have time tomorrow evening?', 'Yes/no questions put the verb in slot 1.', 'Questions'],
    ['de-22', 'A1', 'top-500', 'Das Buch liegt auf dem Tisch.', 'auf dem', 'The book is lying on the table.', 'Static position → dative (dem Tisch).', 'Dative'],
    ['de-23', 'A1', 'top-500', 'Ich lege das Buch auf den Tisch.', 'auf den', 'I put the book onto the table.', 'Movement onto → accusative (den Tisch).', 'Accusative'],
    ['de-24', 'A1', 'top-500', 'Vielen Dank für deine schnelle Hilfe.', 'für deine', 'Many thanks for your quick help.', 'Für always takes accusative.', 'Politeness'],
    ['de-25', 'A1', 'top-500', 'Ich brauche eine warme Jacke für den Winter.', 'eine warme', 'I need a warm jacket for winter.', 'Die Jacke (feminine).', 'Clothing'],
    ['de-26', 'A1', 'top-500', 'Wie viel kostet eine Fahrkarte?', 'Wie viel', 'How much does a transit ticket cost?', 'Die Fahrkarte = ticket.', 'Travel'],
    ['de-27', 'A1', 'top-500', 'Gestern habe ich meine Eltern angerufen.', 'habe', 'Yesterday I called my parents.', 'Perfekt past: haben + past participle at end.', 'Perfekt'],
    ['de-28', 'A1', 'top-500', 'Letztes Jahr sind wir nach Österreich gereist.', 'sind', 'Last year we traveled to Austria.', 'Motion verbs form Perfekt with sein (sind gereist).', 'Perfekt'],
    ['de-29', 'A1', 'top-500', 'Es gibt hier einen schönen Park.', 'Es gibt', 'There is a beautiful park here.', 'Es gibt always takes the accusative (einen Park)!', 'Accusative'],
    ['de-30', 'A1', 'top-500', 'Ich freue mich sehr auf das Wochenende.', 'freue mich', 'I am really looking forward to the weekend.', 'Sich freuen auf = to look forward to.', 'Reflexives']
  ] as const
).map(([id, level, freqBand, sentence, clozeTarget, translation, literalNote, grammarTag]) => ({
  id, level, freqBand, sentence, clozeTarget, translation, literalNote, grammarTag
}));

export const germanDeck: DeckCard[] = [
  ...coreA1Deck,
  ...germanA1ExtraDeck,
  ...germanA2ExtraDeck,
  ...germanB1ExtraDeck,
  ...germanB2ExtraDeck,
  ...germanC1ExtraDeck,
  ...germanC2ExtraDeck
];

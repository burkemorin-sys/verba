import { Story } from '../../types';
import { DE_CORE_LEX, LexEntry, germanA1ExtraStories, germanA2ExtraStories, makeStory, tokenizeDe } from './storiesFoundations';
import { germanB1ExtraStories, germanB2ExtraStories } from './storiesIntermediate';
import { germanC1ExtraStories } from './storiesAdvanced';
import { germanC2ExtraStories } from './storiesMastery';

export { DE_CORE_LEX, tokenizeDe };
export type { LexEntry };

const ORIG_LEX: Record<string, LexEntry> = {
  'heiße': { lemma: 'heißen', pos: 'v.', en: 'am called' },
  'wohne': { lemma: 'wohnen', pos: 'v.', en: 'I live' },
  'jeden': { lemma: 'jeder', pos: 'adj.', en: 'every (m. acc.)' },
  'bäckerei': { lemma: 'Bäckerei', pos: 'n. (f.)', en: 'bakery' },
  'ecke': { lemma: 'Ecke', pos: 'n. (f.)', en: 'corner' },
  'kaufe': { lemma: 'kaufen', pos: 'v.', en: 'I buy' },
  'frisches': { lemma: 'frisch', pos: 'adj.', en: 'fresh (n.)' },
  'brötchen': { lemma: 'Brötchen', pos: 'n. (n.)', en: 'bread roll' },
  'milch': { lemma: 'Milch', pos: 'n. (f.)', en: 'milk' },
  'bäcker': { lemma: 'Bäcker', pos: 'n. (m.)', en: 'baker' },
  'freundlich': { lemma: 'freundlich', pos: 'adj.', en: 'friendly' },
  'wochenende': { lemma: 'Wochenende', pos: 'n. (n.)', en: 'weekend' },
  'berge': { lemma: 'Berg', pos: 'n. (m., pl.)', en: 'mountains' },
  'klar': { lemma: 'klar', pos: 'adj.', en: 'clear' },
  'kühl': { lemma: 'kühl', pos: 'adj.', en: 'cool' },
  'schwester': { lemma: 'Schwester', pos: 'n. (f.)', en: 'sister' },
  'nimmt': { lemma: 'nehmen', pos: 'v.', en: 'takes', note: 'Stem-changing verb: nehmen → nimmt.' },
  'warme': { lemma: 'warm', pos: 'adj.', en: 'warm' },
  'jacke': { lemma: 'Jacke', pos: 'n. (f.)', en: 'jacket' },
  'wandern': { lemma: 'wandern', pos: 'v.', en: 'we hike' },
  'zwei': { lemma: 'zwei', pos: 'num.', en: 'two' },
  'stunden': { lemma: 'Stunde', pos: 'n. (f., pl.)', en: 'hours' },
  'essen': { lemma: 'essen', pos: 'v.', en: 'we eat' },
  'suppe': { lemma: 'Suppe', pos: 'n. (f.)', en: 'soup' },
  'hütte': { lemma: 'Hütte', pos: 'n. (f.)', en: 'mountain hut' }
};

const coreA1Stories: Story[] = [
  makeStory('de-st-1', 'A1', 'Ein Morgen in München', 'Coffee, fresh rolls, and the morning train to work', 'Everyday Life', 2, [
    { text: 'Guten Morgen! Ich heiße Lukas und wohne in München.', english: 'Good morning! My name is Lukas and I live in Munich.' },
    { text: 'Jeden Tag gehe ich zur Bäckerei um die Ecke.', english: 'Every day I walk to the bakery around the corner.' },
    { text: 'Dort kaufe ich ein frisches Brötchen und einen Kaffee mit Milch.', english: 'There I buy a fresh bread roll and a coffee with milk.' },
    { text: 'Der Bäcker ist immer sehr freundlich.', english: 'The baker is always very friendly.' },
    { text: 'Danach fahre ich mit dem Zug zur Arbeit.', english: 'Afterward I take the train to work.' }
  ], ORIG_LEX),
  makeStory('de-st-2', 'A1', 'Wochenende in den Bergen', 'A crisp hike in the Bavarian Alps with soup at a mountain hut', 'Outdoors', 2, [
    { text: 'Am Wochenende fahren wir oft in die Berge.', english: 'On the weekend we often drive to the mountains.' },
    { text: 'Das Wetter ist heute klar und kühl.', english: 'The weather is clear and cool today.' },
    { text: 'Meine Schwester nimmt eine warme Jacke mit.', english: 'My sister takes a warm jacket along.' },
    { text: 'Wir wandern zwei Stunden und essen später Suppe in einer Hütte.', english: 'We hike for two hours and eat soup later in a mountain hut.' }
  ], ORIG_LEX)
];

export const germanStories: Story[] = [
  ...coreA1Stories,
  ...germanA1ExtraStories,
  ...germanA2ExtraStories,
  ...germanB1ExtraStories,
  ...germanB2ExtraStories,
  ...germanC1ExtraStories,
  ...germanC2ExtraStories
];

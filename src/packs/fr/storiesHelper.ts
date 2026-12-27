import { CEFRLevel, Story, StorySentence, StoryToken } from '../../types';
import { FR_STORY_GLOSSES } from './storyGlosses';

export interface LexEntry {
  lemma: string;
  pos: string;
  en: string;
  note?: string;
}

export const FR_LEX: Record<string, LexEntry> = {
  // Core function words & pronouns
  'le': { lemma: 'le', pos: 'art.', en: 'the (m.)' },
  'la': { lemma: 'la', pos: 'art.', en: 'the (f.)' },
  'les': { lemma: 'les', pos: 'art.', en: 'the (pl.)' },
  'un': { lemma: 'un', pos: 'art.', en: 'a / one (m.)' },
  'une': { lemma: 'un', pos: 'art.', en: 'a / one (f.)' },
  'des': { lemma: 'des', pos: 'art.', en: 'some / of the' },
  'du': { lemma: 'du', pos: 'art.', en: 'some / of the (m.)' },
  'au': { lemma: 'au', pos: 'prep.', en: 'to / at the (m.)' },
  'aux': { lemma: 'aux', pos: 'prep.', en: 'to / at the (pl.)' },
  'de': { lemma: 'de', pos: 'prep.', en: 'of / from' },
  'à': { lemma: 'à', pos: 'prep.', en: 'to / at / in' },
  'en': { lemma: 'en', pos: 'prep./pron.', en: 'in / of it' },
  'dans': { lemma: 'dans', pos: 'prep.', en: 'in / inside' },
  'sur': { lemma: 'sur', pos: 'prep.', en: 'on / about' },
  'sous': { lemma: 'sous', pos: 'prep.', en: 'under' },
  'avec': { lemma: 'avec', pos: 'prep.', en: 'with' },
  'sans': { lemma: 'sans', pos: 'prep.', en: 'without' },
  'pour': { lemma: 'pour', pos: 'prep.', en: 'for / in order to' },
  'par': { lemma: 'par', pos: 'prep.', en: 'by / through' },
  'chez': { lemma: 'chez', pos: 'prep.', en: 'at the home/place of' },
  'près': { lemma: 'près', pos: 'adv.', en: 'near' },
  'loin': { lemma: 'loin', pos: 'adv.', en: 'far' },
  'vers': { lemma: 'vers', pos: 'prep.', en: 'toward / around' },
  'entre': { lemma: 'entre', pos: 'prep.', en: 'between' },
  'avant': { lemma: 'avant', pos: 'prep.', en: 'before' },
  'après': { lemma: 'après', pos: 'prep.', en: 'after' },
  'pendant': { lemma: 'pendant', pos: 'prep.', en: 'during / for' },
  'depuis': { lemma: 'depuis', pos: 'prep.', en: 'since / for' },
  'malgré': { lemma: 'malgré', pos: 'prep.', en: 'despite' },
  'et': { lemma: 'et', pos: 'conj.', en: 'and' },
  'ou': { lemma: 'ou', pos: 'conj.', en: 'or' },
  'où': { lemma: 'où', pos: 'adv./pron.', en: 'where' },
  'mais': { lemma: 'mais', pos: 'conj.', en: 'but' },
  'donc': { lemma: 'donc', pos: 'conj.', en: 'so / therefore' },
  'car': { lemma: 'car', pos: 'conj.', en: 'for / because' },
  'que': { lemma: 'que', pos: 'conj./pron.', en: 'that / whom / which' },
  'qui': { lemma: 'qui', pos: 'pron.', en: 'who / which' },
  'dont': { lemma: 'dont', pos: 'pron.', en: 'whose / of which' },
  'quand': { lemma: 'quand', pos: 'conj.', en: 'when' },
  'si': { lemma: 'si', pos: 'conj.', en: 'if / so' },
  'comme': { lemma: 'comme', pos: 'conj.', en: 'as / like' },
  'puis': { lemma: 'puis', pos: 'adv.', en: 'then' },
  'alors': { lemma: 'alors', pos: 'adv.', en: 'then / so' },
  'pourtant': { lemma: 'pourtant', pos: 'adv.', en: 'yet / however' },
  'néanmoins': { lemma: 'néanmoins', pos: 'adv.', en: 'nevertheless' },
  'toutefois': { lemma: 'toutefois', pos: 'adv.', en: 'however' },
  'certes': { lemma: 'certes', pos: 'adv.', en: 'admittedly' },
  'je': { lemma: 'je', pos: 'pron.', en: 'I' },
  'tu': { lemma: 'tu', pos: 'pron.', en: 'you (informal)' },
  'il': { lemma: 'il', pos: 'pron.', en: 'he / it' },
  'elle': { lemma: 'elle', pos: 'pron.', en: 'she / it' },
  'on': { lemma: 'on', pos: 'pron.', en: 'we / one' },
  'nous': { lemma: 'nous', pos: 'pron.', en: 'we / us' },
  'vous': { lemma: 'vous', pos: 'pron.', en: 'you (formal/pl.)' },
  'ils': { lemma: 'ils', pos: 'pron.', en: 'they (m.)' },
  'elles': { lemma: 'elles', pos: 'pron.', en: 'they (f.)' },
  'me': { lemma: 'me', pos: 'pron.', en: 'me / myself' },
  'te': { lemma: 'te', pos: 'pron.', en: 'you / yourself' },
  'se': { lemma: 'se', pos: 'pron.', en: 'oneself / each other' },
  'lui': { lemma: 'lui', pos: 'pron.', en: 'him / to him / to her' },
  'leur': { lemma: 'leur', pos: 'pron./poss.', en: 'to them / their' },
  'y': { lemma: 'y', pos: 'pron.', en: 'there / about it' },
  'ce': { lemma: 'ce', pos: 'dem.', en: 'this / that (m.)' },
  'cet': { lemma: 'ce', pos: 'dem.', en: 'this / that (m. vowel)' },
  'cette': { lemma: 'ce', pos: 'dem.', en: 'this / that (f.)' },
  'ces': { lemma: 'ce', pos: 'dem.', en: 'these / those' },
  'mon': { lemma: 'mon', pos: 'poss.', en: 'my (m.)' },
  'ma': { lemma: 'mon', pos: 'poss.', en: 'my (f.)' },
  'mes': { lemma: 'mon', pos: 'poss.', en: 'my (pl.)' },
  'ton': { lemma: 'ton', pos: 'poss.', en: 'your (m.)' },
  'ta': { lemma: 'ton', pos: 'poss.', en: 'your (f.)' },
  'son': { lemma: 'son', pos: 'poss.', en: 'his / her (m.)' },
  'sa': { lemma: 'son', pos: 'poss.', en: 'his / her (f.)' },
  'ses': { lemma: 'son', pos: 'poss.', en: 'his / her (pl.)' },
  'notre': { lemma: 'notre', pos: 'poss.', en: 'our' },
  'nos': { lemma: 'notre', pos: 'poss.', en: 'our (pl.)' },
  'votre': { lemma: 'votre', pos: 'poss.', en: 'your (formal)' },
  'ne': { lemma: 'ne', pos: 'adv.', en: 'not (with pas)' },
  'pas': { lemma: 'pas', pos: 'adv.', en: 'not / step' },
  'plus': { lemma: 'plus', pos: 'adv.', en: 'more / no longer' },
  'moins': { lemma: 'moins', pos: 'adv.', en: 'less' },
  'très': { lemma: 'très', pos: 'adv.', en: 'very' },
  'bien': { lemma: 'bien', pos: 'adv.', en: 'well / indeed' },
  'toujours': { lemma: 'toujours', pos: 'adv.', en: 'always / still' },
  'souvent': { lemma: 'souvent', pos: 'adv.', en: 'often' },
  'jamais': { lemma: 'jamais', pos: 'adv.', en: 'never / ever' },
  'encore': { lemma: 'encore', pos: 'adv.', en: 'still / again' },
  'déjà': { lemma: 'déjà', pos: 'adv.', en: 'already' },
  'beaucoup': { lemma: 'beaucoup', pos: 'adv.', en: 'much / a lot' },
  'peu': { lemma: 'peu', pos: 'adv.', en: 'little / few' },
  'tout': { lemma: 'tout', pos: 'adj./pron.', en: 'all / everything' },
  'tous': { lemma: 'tout', pos: 'adj./pron.', en: 'all (m. pl.)' },
  'toute': { lemma: 'tout', pos: 'adj.', en: 'all / whole (f.)' },
  'toutes': { lemma: 'tout', pos: 'adj.', en: 'all (f. pl.)' },
  'aussi': { lemma: 'aussi', pos: 'adv.', en: 'also / therefore' },
  'ici': { lemma: 'ici', pos: 'adv.', en: 'here' },
  'maintenant': { lemma: 'maintenant', pos: 'adv.', en: 'now' },
  'aujourd': { lemma: "aujourd'hui", pos: 'adv.', en: 'today' },
  'hier': { lemma: 'hier', pos: 'adv.', en: 'yesterday' },
  'demain': { lemma: 'demain', pos: 'adv.', en: 'tomorrow' },
  // High-frequency verbs
  'suis': { lemma: 'être', pos: 'v.', en: 'am' },
  'es': { lemma: 'être', pos: 'v.', en: 'are' },
  'est': { lemma: 'être', pos: 'v.', en: 'is' },
  'sommes': { lemma: 'être', pos: 'v.', en: 'are (we)' },
  'êtes': { lemma: 'être', pos: 'v.', en: 'are (you)' },
  'sont': { lemma: 'être', pos: 'v.', en: 'are (they)' },
  'étais': { lemma: 'être', pos: 'v. (imp.)', en: 'was' },
  'était': { lemma: 'être', pos: 'v. (imp.)', en: 'was' },
  'étaient': { lemma: 'être', pos: 'v. (imp.)', en: 'were' },
  'été': { lemma: 'être', pos: 'p.p.', en: 'been' },
  'fut': { lemma: 'être', pos: 'v. (p.s.)', en: 'was' },
  'soit': { lemma: 'être', pos: 'v. (subj.)', en: 'be' },
  'ai': { lemma: 'avoir', pos: 'v.', en: 'have' },
  'as': { lemma: 'avoir', pos: 'v.', en: 'have' },
  'a': { lemma: 'avoir', pos: 'v.', en: 'has' },
  'avons': { lemma: 'avoir', pos: 'v.', en: 'have (we)' },
  'avez': { lemma: 'avoir', pos: 'v.', en: 'have (you)' },
  'ont': { lemma: 'avoir', pos: 'v.', en: 'have (they)' },
  'avait': { lemma: 'avoir', pos: 'v. (imp.)', en: 'had' },
  'avaient': { lemma: 'avoir', pos: 'v. (imp.)', en: 'had (they)' },
  'eu': { lemma: 'avoir', pos: 'p.p.', en: 'had' },
  'vais': { lemma: 'aller', pos: 'v.', en: 'go' },
  'va': { lemma: 'aller', pos: 'v.', en: 'goes' },
  'allons': { lemma: 'aller', pos: 'v.', en: 'go (we)' },
  'allez': { lemma: 'aller', pos: 'v.', en: 'go (you)' },
  'vont': { lemma: 'aller', pos: 'v.', en: 'go (they)' },
  'fait': { lemma: 'faire', pos: 'v.', en: 'does / makes / is (weather)' },
  'faisait': { lemma: 'faire', pos: 'v. (imp.)', en: 'was doing / was (weather)' },
  'peut': { lemma: 'pouvoir', pos: 'v.', en: 'can' },
  'pouvons': { lemma: 'pouvoir', pos: 'v.', en: 'can (we)' },
  'pouvez': { lemma: 'pouvoir', pos: 'v.', en: 'can (you)' },
  'voudrais': { lemma: 'vouloir', pos: 'v. (cond.)', en: 'would like' },
  'veut': { lemma: 'vouloir', pos: 'v.', en: 'wants' },
  'faut': { lemma: 'falloir', pos: 'v.', en: 'must / is necessary' },
  'prend': { lemma: 'prendre', pos: 'v.', en: 'takes' },
  'prends': { lemma: 'prendre', pos: 'v.', en: 'take' },
  'pris': { lemma: 'prendre', pos: 'p.p.', en: 'taken' },
  'dit': { lemma: 'dire', pos: 'v.', en: 'says / said' },
  'parle': { lemma: 'parler', pos: 'v.', en: 'speaks' },
  'aime': { lemma: 'aimer', pos: 'v.', en: 'likes / loves' },
  // Common nouns & adjectives
  'bonjour': { lemma: 'bonjour', pos: 'interj.', en: 'hello / good day' },
  'merci': { lemma: 'merci', pos: 'interj.', en: 'thank you' },
  'matin': { lemma: 'matin', pos: 'n. (m.)', en: 'morning' },
  'soir': { lemma: 'soir', pos: 'n. (m.)', en: 'evening' },
  'jour': { lemma: 'jour', pos: 'n. (m.)', en: 'day' },
  'temps': { lemma: 'temps', pos: 'n. (m.)', en: 'time / weather' },
  'ville': { lemma: 'ville', pos: 'n. (f.)', en: 'city' },
  'rue': { lemma: 'rue', pos: 'n. (f.)', en: 'street' },
  'maison': { lemma: 'maison', pos: 'n. (f.)', en: 'house / home' },
  'café': { lemma: 'café', pos: 'n. (m.)', en: 'coffee / café' },
  'pain': { lemma: 'pain', pos: 'n. (m.)', en: 'bread' },
  'eau': { lemma: 'eau', pos: 'n. (f.)', en: 'water' },
  'train': { lemma: 'train', pos: 'n. (m.)', en: 'train' },
  'gare': { lemma: 'gare', pos: 'n. (f.)', en: 'train station' },
  'marché': { lemma: 'marché', pos: 'n. (m.)', en: 'market' },
  'boulangerie': { lemma: 'boulangerie', pos: 'n. (f.)', en: 'bakery' },
  'croissant': { lemma: 'croissant', pos: 'n. (m.)', en: 'croissant' },
  'livre': { lemma: 'livre', pos: 'n. (m.)', en: 'book' },
  'monde': { lemma: 'monde', pos: 'n. (m.)', en: 'world / people' },
  'vie': { lemma: 'vie', pos: 'n. (f.)', en: 'life' },
  'histoire': { lemma: 'histoire', pos: 'n. (f.)', en: 'story / history' },
  'beau': { lemma: 'beau', pos: 'adj.', en: 'beautiful / nice' },
  'belle': { lemma: 'beau', pos: 'adj.', en: 'beautiful (f.)' },
  'bon': { lemma: 'bon', pos: 'adj.', en: 'good (m.)' },
  'bonne': { lemma: 'bon', pos: 'adj.', en: 'good (f.)' },
  'grand': { lemma: 'grand', pos: 'adj.', en: 'big / great' },
  'grande': { lemma: 'grand', pos: 'adj.', en: 'big / great (f.)' },
  'petit': { lemma: 'petit', pos: 'adj.', en: 'small (m.)' },
  'petite': { lemma: 'petit', pos: 'adj.', en: 'small (f.)' },
  'nouveau': { lemma: 'nouveau', pos: 'adj.', en: 'new (m.)' },
  'nouvelle': { lemma: 'nouveau', pos: 'adj.', en: 'new (f.)' },
  'vieux': { lemma: 'vieux', pos: 'adj.', en: 'old' },
  'jeune': { lemma: 'jeune', pos: 'adj.', en: 'young' },
  'français': { lemma: 'français', pos: 'adj./n.', en: 'French' },
  'française': { lemma: 'français', pos: 'adj./n.', en: 'French (f.)' }
};

export function tokenizeFr(
  sentence: string,
  extraLex?: Record<string, LexEntry>
): StoryToken[] {
  const parts = sentence.match(/[A-Za-zÀ-ÿœŒæÆ]+(?:['’][A-Za-zÀ-ÿœŒæÆ]+)?|[^A-Za-zÀ-ÿœŒæÆs]+/g) || [];
  return parts.map((raw) => {
    if (!/[A-Za-zÀ-ÿœŒæÆ]/.test(raw)) {
      return { text: raw, punct: true };
    }
    const lower = raw.toLowerCase();
    const afterApos = lower.includes('’') ? lower.split('’').pop()! : lower.includes("'") ? lower.split("'").pop()! : lower;
    const norm = lower.replace(/'/g, '’');
    const curated = FR_STORY_GLOSSES[norm];
    const exact = extraLex?.[lower] || FR_LEX[lower];
    // A curated full-form gloss wins over an elision fallback (l’été must not inherit été = been).
    if (curated && (!exact || norm === 'l’été')) {
      return { text: raw, lemma: curated.lemma, pos: curated.pos, en: curated.en };
    }
    const hit =
      extraLex?.[lower] ||
      extraLex?.[afterApos] ||
      FR_LEX[lower] ||
      FR_LEX[afterApos];
    if (hit) {
      return { text: raw, lemma: hit.lemma, pos: hit.pos, en: hit.en, note: hit.note };
    }
    return { text: raw };
  });
}

export interface SimpleStorySpec {
  id: string;
  level: CEFRLevel;
  title: string;
  subtitle: string;
  topic: string;
  readingTimeMin: number;
  sentences: [string, string][];
  lex?: Record<string, LexEntry>;
  questions: { prompt: string; options: string[]; correctIndex: number; explanation: string }[];
}

export function makeFrStory(spec: SimpleStorySpec): Story {
  const sentences: StorySentence[] = spec.sentences.map(([text, english], i) => ({
    id: `${spec.id}-s${i + 1}`,
    text,
    english,
    tokens: tokenizeFr(text, spec.lex)
  }));
  return {
    id: spec.id,
    level: spec.level,
    title: spec.title,
    subtitle: spec.subtitle,
    category: spec.topic,
    readingMin: spec.readingTimeMin,
    sentences
  };
}

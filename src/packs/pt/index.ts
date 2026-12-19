import { LanguagePack } from '../../types';
import { portugueseMeta, portuguesePlacement } from './meta';
import { portugueseCurriculum } from './curriculum';
import { portugueseDeck } from './deck';
import { portugueseStories } from './stories';
import { portugueseConjugation, portugueseGrammarDrills } from './grammar';
import { portugueseRoleplays, portugueseShadowing } from './roleplays';

export const portuguesePack: LanguagePack = {
  meta: portugueseMeta,
  placement: portuguesePlacement,
  curriculum: portugueseCurriculum,
  deck: portugueseDeck,
  stories: portugueseStories,
  conjugation: portugueseConjugation,
  grammarDrills: portugueseGrammarDrills,
  shadowing: portugueseShadowing,
  roleplays: portugueseRoleplays
};

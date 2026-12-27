import { withGrammarEnglish } from '../../engine/grammarEnglish';
import { LanguagePack } from '../../types';
import { frenchMeta, frenchPlacement } from './meta';
import { frenchCurriculum } from './curriculum';
import { frenchDeck } from './deck';
import { frenchStories } from './stories';
import { frenchConjugation, frenchGrammarDrills } from './grammar';
import { frenchShadowing, frenchRoleplays } from './roleplays';

export const frenchPack: LanguagePack = {
  meta: frenchMeta,
  placement: frenchPlacement,
  curriculum: frenchCurriculum,
  deck: frenchDeck,
  stories: frenchStories,
  conjugation: frenchConjugation,
  grammarDrills: withGrammarEnglish('fr', frenchGrammarDrills),
  shadowing: frenchShadowing,
  roleplays: frenchRoleplays
};

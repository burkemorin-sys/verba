import { withGrammarEnglish } from '../../engine/grammarEnglish';
import { enrichCurriculumExercises } from '../../engine/lessonEnrich';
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
  curriculum: enrichCurriculumExercises(portugueseCurriculum, portugueseDeck, 'pt-BR'),
  deck: portugueseDeck,
  stories: portugueseStories,
  conjugation: portugueseConjugation,
  grammarDrills: withGrammarEnglish('pt', portugueseGrammarDrills),
  shadowing: portugueseShadowing,
  roleplays: portugueseRoleplays
};

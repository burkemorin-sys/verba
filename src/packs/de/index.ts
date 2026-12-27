import { withGrammarEnglish } from '../../engine/grammarEnglish';
import { enrichCurriculumExercises } from '../../engine/lessonEnrich';
import { LanguagePack } from '../../types';
import { germanMeta, germanPlacement } from './meta';
import { germanCurriculum } from './curriculum';
import { germanDeck } from './deck';
import { germanStories } from './stories';
import { germanConjugation, germanGrammarDrills } from './grammar';
import { germanRoleplays, germanShadowing } from './roleplays';

export const germanPack: LanguagePack = {
  meta: germanMeta,
  placement: germanPlacement,
  curriculum: enrichCurriculumExercises(germanCurriculum, germanDeck, 'de-DE'),
  deck: germanDeck,
  stories: germanStories,
  conjugation: germanConjugation,
  grammarDrills: withGrammarEnglish('de', germanGrammarDrills),
  shadowing: germanShadowing,
  roleplays: germanRoleplays
};

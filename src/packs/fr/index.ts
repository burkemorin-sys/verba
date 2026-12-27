import { withGrammarEnglish } from '../../engine/grammarEnglish';
import { applyLessonBanks } from '../../engine/lessonBankBuilder';
import { enrichCurriculumExercises } from '../../engine/lessonEnrich';
import { frenchLessonBanks } from './lessonBanks';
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
  curriculum: enrichCurriculumExercises(
    applyLessonBanks(frenchCurriculum, frenchLessonBanks, frenchDeck, 'fr-FR', frenchMeta.dialects.map((d) => d.id), 'latin'),
    frenchDeck,
    'fr-FR'
  ),
  deck: frenchDeck,
  stories: frenchStories,
  conjugation: frenchConjugation,
  grammarDrills: withGrammarEnglish('fr', frenchGrammarDrills),
  shadowing: frenchShadowing,
  roleplays: frenchRoleplays
};

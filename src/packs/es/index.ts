import { withGrammarEnglish } from '../../engine/grammarEnglish';
import { applyLessonBanks } from '../../engine/lessonBankBuilder';
import { enrichCurriculumExercises } from '../../engine/lessonEnrich';
import { spanishLessonBanks } from './lessonBanks';
import { LanguagePack } from '../../types';
import { spanishMeta, spanishPlacement } from './meta';
import { spanishCurriculum } from './curriculum';
import { spanishDeck } from './deck';
import { spanishStories } from './stories';
import { spanishConjugation, spanishGrammarDrills } from './grammar';
import { spanishRoleplays, spanishShadowing } from './roleplays';

export const spanishPack: LanguagePack = {
  meta: spanishMeta,
  placement: spanishPlacement,
  curriculum: enrichCurriculumExercises(
    applyLessonBanks(spanishCurriculum, spanishLessonBanks, spanishDeck, 'es-419', spanishMeta.dialects.map((d) => d.id), 'latin'),
    spanishDeck,
    'es-419'
  ),
  deck: spanishDeck,
  stories: spanishStories,
  conjugation: spanishConjugation,
  grammarDrills: withGrammarEnglish('es', spanishGrammarDrills),
  shadowing: spanishShadowing,
  roleplays: spanishRoleplays
};

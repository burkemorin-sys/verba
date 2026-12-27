import { withGrammarEnglish } from '../../engine/grammarEnglish';
import { applyLessonBanks } from '../../engine/lessonBankBuilder';
import { enrichCurriculumExercises } from '../../engine/lessonEnrich';
import { mandarinLessonBanks } from './lessonBanks';
import { LanguagePack } from '../../types';
import { mandarinMeta, mandarinPlacement } from './meta';
import { mandarinCurriculum } from './curriculum';
import { zhCurriculumA1Extra, zhCurriculumA2 } from './curriculumA1A2Extra';
import { zhCurriculumB1, zhCurriculumB2 } from './curriculumB1B2Extra';
import { zhCurriculumC1, zhCurriculumC2 } from './curriculumC1C2Extra';
import { mandarinDeck } from './deck';
import { mandarinStories } from './stories';
import { mandarinStoriesFoundations } from './storiesFoundations';
import { mandarinStoriesIntermediate } from './storiesIntermediate';
import { mandarinStoriesAdvanced } from './storiesAdvanced';
import { mandarinStoriesMastery } from './storiesMastery';
import { mandarinConjugation, mandarinGrammarDrills } from './grammar';
import { mandarinShadowing, mandarinRoleplays } from './roleplays';

export const mandarinPack: LanguagePack = {
  meta: mandarinMeta,
  placement: mandarinPlacement,
  curriculum: enrichCurriculumExercises(
    applyLessonBanks(
      [
        ...mandarinCurriculum,
        ...zhCurriculumA1Extra,
        ...zhCurriculumA2,
        ...zhCurriculumB1,
        ...zhCurriculumB2,
        ...zhCurriculumC1,
        ...zhCurriculumC2
      ],
      mandarinLessonBanks,
      mandarinDeck,
      'zh-CN',
      mandarinMeta.dialects.map((d) => d.id),
      'hanzi'
    ),
    mandarinDeck,
    'zh-CN'
  ),
  deck: mandarinDeck,
  stories: [
    ...mandarinStories,
    ...mandarinStoriesFoundations,
    ...mandarinStoriesIntermediate,
    ...mandarinStoriesAdvanced,
    ...mandarinStoriesMastery
  ],
  conjugation: mandarinConjugation,
  grammarDrills: withGrammarEnglish('zh', mandarinGrammarDrills),
  shadowing: mandarinShadowing,
  roleplays: mandarinRoleplays
};

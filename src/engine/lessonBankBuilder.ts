import {
  CEFRLevel,
  DeckCard,
  DialectText,
  DialectVariantMap,
  Lesson,
  LessonExercise,
  ScriptType
} from '../types';
import { buildChoiceOptions, DistractorCandidate, stripGlossNote } from './distractors';
import { getExercisePhraseGroup } from './lessonSession';
import { resolveDialectText } from './text';

export type LessonBankSlotType = 'choice' | 'cloze' | 'build' | 'listen' | 'speak' | 'translate';

export interface LessonBankSlot {
  /** Curated DeckCard id from this language pack's deck. */
  cardId: string;
  /** Exercise modality to render from this card. */
  type: LessonBankSlotType;
  /** Optional choice direction: 'toEn' asks English meaning of target; 'toTarget' asks target for English. */
  choiceDir?: 'toEn' | 'toTarget';
  /** Optional pre-segmented build tokens (used for Hanzi or multi-word punctuation hygiene). */
  tokens?: string[];
}

export type LanguageLessonBankMap = Record<string, LessonBankSlot[]>;

function allDialectValues(v: DialectText | undefined, variants?: DialectVariantMap, field: 'target' | 'answer' = 'target'): string[] {
  const out = new Set<string>();
  if (typeof v === 'string' && v.trim()) out.add(v.trim());
  else if (v && typeof v === 'object') {
    for (const val of Object.values(v)) if (val && val.trim()) out.add(val.trim());
  }
  if (variants) {
    for (const dv of Object.values(variants)) {
      const val = dv?.[field];
      if (val && val.trim()) out.add(val.trim());
    }
  }
  return Array.from(out);
}

function cleanText(s: string): string {
  return s.replace(/^—\s*/, '').trim();
}

function translateHint(primary: string): string {
  const text = primary.trim();
  if (/\s/.test(text)) return text.split(/\s+/).slice(0, 2).join(' ') + '…';
  const chars = Array.from(text.replace(/[\p{P}\p{S}]/gu, ''));
  return chars.slice(0, Math.min(2, Math.max(1, chars.length - 1))).join('') + '…';
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function makeClozeBlank(sentence: string, target: string): string {
  if (!target) return sentence;
  const re = new RegExp(escapeRegExp(target), 'i');
  if (re.test(sentence)) return sentence.replace(re, '___');
  return sentence;
}

/** Splits a Latin-script sentence into clean word tokens that rejoin with spaces to the exact answer. */
export function splitLatinBuildTokens(sentence: string): string[] {
  return sentence.trim().split(/\s+/).filter(Boolean);
}

/**
 * Materializes curated 3x lesson banks for a language pack.
 * Preserves every existing hand-authored lesson exercise and appends the curated per-lesson bank slots
 * with stable exercise IDs, phraseGroups, dialect-clean cloze blanks, and shape-matched MCQ distractors.
 */
export function applyLessonBanks(
  lessons: Lesson[],
  bankMap: LanguageLessonBankMap,
  deck: DeckCard[],
  defaultDialect: string,
  dialects: string[],
  scriptType: ScriptType
): Lesson[] {
  const deckById = new Map<string, DeckCard>();
  for (const c of deck) deckById.set(c.id, c);

  // Build shape-matched distractor pools from deck translations and primary target sentences
  const enCandidates: DistractorCandidate[] = deck
    .filter((c) => Boolean(c.translation))
    .map((c) => ({ text: stripGlossNote(c.translation), level: c.level }));

  const targetCandidates: DistractorCandidate[] = deck
    .map((c) => ({
      text: cleanText(resolveDialectText(c.sentence, defaultDialect, c.dialectVariants, 'target')),
      level: c.level
    }))
    .filter((x) => Boolean(x.text));

  return lessons.map((lesson) => {
    const slots = bankMap[lesson.id];
    if (!slots || slots.length === 0) return lesson;

    // Preserve existing authored exercises with deterministic IDs & phraseGroups
    const materialized: LessonExercise[] = lesson.exercises.map((ex, idx) => ({
      ...ex,
      id: ex.id ?? `${lesson.id}:b${idx}`,
      phraseGroup: ex.phraseGroup ?? getExercisePhraseGroup(ex, defaultDialect)
    }));

    for (let sIdx = 0; sIdx < slots.length; sIdx++) {
      const slot = slots[sIdx];
      const card = deckById.get(slot.cardId);
      if (!card) continue;

      const exId = `${lesson.id}:k${sIdx}`;
      const primaryTarget = cleanText(resolveDialectText(card.sentence, defaultDialect, card.dialectVariants, 'target'));
      const cleanEn = stripGlossNote(card.translation);
      const phraseGroup = primaryTarget;
      const seedBase = `${lesson.id}:${slot.cardId}:${slot.type}`;

      if (slot.type === 'choice') {
        if (slot.choiceDir === 'toTarget') {
          const { options, correctIndex } = buildChoiceOptions(primaryTarget, targetCandidates, 3, {
            seed: seedBase,
            level: lesson.level
          });
          materialized.push({
            id: exId,
            phraseGroup,
            type: 'choice',
            prompt: `Choose the best match for: “${card.translation}”`,
            options,
            correctIndex,
            explanation: `“${primaryTarget}” means “${card.translation}”.` + (card.literalNote ? ` (${resolveDialectText(card.literalNote, defaultDialect)})` : '')
          });
        } else {
          const { options, correctIndex } = buildChoiceOptions(cleanEn, enCandidates, 3, {
            seed: seedBase,
            level: lesson.level
          });
          const prompt: DialectText =
            typeof card.sentence === 'object' || card.dialectVariants
              ? Object.fromEntries(
                  dialects.map((d) => {
                    const txt = cleanText(resolveDialectText(card.sentence, d, card.dialectVariants, 'target'));
                    return [d, `What does “${txt}” mean?`];
                  })
                )
              : `What does “${primaryTarget}” mean?`;
          materialized.push({
            id: exId,
            phraseGroup,
            type: 'choice',
            prompt,
            ...(card.pinyin ? { context: card.pinyin } : {}),
            options,
            correctIndex,
            explanation: `“${primaryTarget}” means “${card.translation}”.`
          });
        }
      } else if (slot.type === 'cloze') {
        const hasVariants = typeof card.sentence === 'object' || typeof card.clozeTarget === 'object' || Boolean(card.dialectVariants);
        let sentenceVal: DialectText;
        let answerVal: DialectText;
        if (hasVariants) {
          const sentMap: Record<string, string> = {};
          const ansMap: Record<string, string> = {};
          for (const d of dialects) {
            const s = cleanText(resolveDialectText(card.sentence, d, card.dialectVariants, 'target'));
            const t = cleanText(resolveDialectText(card.clozeTarget, d, card.dialectVariants, 'answer'));
            sentMap[d] = makeClozeBlank(s, t);
            ansMap[d] = t;
          }
          sentenceVal = sentMap;
          answerVal = ansMap;
        } else {
          const t = cleanText(resolveDialectText(card.clozeTarget, defaultDialect, card.dialectVariants, 'answer'));
          sentenceVal = makeClozeBlank(primaryTarget, t);
          answerVal = t;
        }
        const allAns = allDialectValues(card.clozeTarget, card.dialectVariants, 'answer').map(cleanText);
        materialized.push({
          id: exId,
          phraseGroup,
          type: 'cloze',
          sentence: sentenceVal,
          translation: card.translation,
          answer: answerVal,
          acceptedAnswers: allAns,
          hint: card.grammarTag ? `Topic: ${card.grammarTag}` : undefined,
          explanation: `Full sentence: “${primaryTarget}” (${card.translation}).`
        });
      } else if (slot.type === 'build') {
        const tokens =
          slot.tokens && slot.tokens.length >= 2
            ? slot.tokens
            : scriptType === 'hanzi'
            ? Array.from(primaryTarget)
            : splitLatinBuildTokens(primaryTarget);
        const answer = scriptType === 'hanzi' ? tokens.join('') : tokens.join(' ');
        materialized.push({
          id: exId,
          phraseGroup,
          type: 'build',
          english: card.translation,
          tokens,
          answer,
          acceptedAnswers: allDialectValues(card.sentence, card.dialectVariants, 'target').map(cleanText),
          explanation: `“${answer}” means “${card.translation}”.`
        });
      } else if (slot.type === 'listen') {
        const { options, correctIndex } = buildChoiceOptions(cleanEn, enCandidates, 3, {
          seed: seedBase,
          level: lesson.level
        });
        materialized.push({
          id: exId,
          phraseGroup,
          type: 'listen',
          audioText: card.sentence,
          translation: card.translation,
          prompt: 'Audio-only listening: what did you hear?',
          options,
          correctIndex,
          explanation: `“${primaryTarget}” means “${card.translation}”.`,
          ...(card.dialectVariants ? { dialectVariants: card.dialectVariants } : {})
        });
      } else if (slot.type === 'speak') {
        materialized.push({
          id: exId,
          phraseGroup,
          type: 'speak',
          prompt: 'Listen to the native rhythm, then say this phrase aloud:',
          target: card.sentence,
          ...(card.pinyin ? { pinyin: card.pinyin } : {}),
          english: card.translation,
          acceptedAnswers: allDialectValues(card.sentence, card.dialectVariants, 'target').map(cleanText),
          explanation: `Great speaking rep! “${primaryTarget}” = “${card.translation}”.`,
          ...(card.dialectVariants ? { dialectVariants: card.dialectVariants } : {})
        });
      } else if (slot.type === 'translate') {
        const allAlts = allDialectValues(card.sentence, card.dialectVariants, 'target').map(cleanText);
        materialized.push({
          id: exId,
          phraseGroup,
          type: 'translate',
          prompt: 'Active recall — type this sentence in the target language:',
          english: card.translation,
          answer: card.sentence,
          acceptedAnswers: allAlts,
          hint: translateHint(primaryTarget),
          explanation: `Model translation: “${primaryTarget}”.`,
          ...(card.dialectVariants ? { dialectVariants: card.dialectVariants } : {})
        });
      }
    }

    return {
      ...lesson,
      exercises: materialized
    };
  });
}

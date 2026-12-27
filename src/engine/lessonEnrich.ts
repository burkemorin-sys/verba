import { DeckCard, DialectText, Lesson, LessonExample, LessonExercise } from '../types';
import { buildChoiceOptions, DistractorCandidate, stripGlossNote } from './distractors';
import { FOUNDATIONS_CURRICULUM } from './foundations';

function resolvePrimary(v: DialectText | undefined, defaultDialect: string): string {
  if (!v) return '';
  if (typeof v === 'string') return v;
  return v[defaultDialect] ?? Object.values(v)[0] ?? '';
}

function allDialectValues(v: DialectText | undefined): string[] {
  if (!v) return [];
  if (typeof v === 'string') return [v];
  return Array.from(new Set(Object.values(v).filter(Boolean)));
}

function cleanTranslateAnswer(s: string): string {
  return s.replace(/^—\s*/, '').trim();
}

/** Short opening hint for typed recall: first two words, or (for space-less scripts like Mandarin) the first two characters. */
function translateHint(primary: string): string {
  const text = primary.trim();
  if (/\s/.test(text)) return text.split(/\s+/).slice(0, 2).join(' ') + '…';
  const chars = Array.from(text.replace(/[\p{P}\p{S}]/gu, ''));
  return chars.slice(0, Math.min(2, Math.max(1, chars.length - 1))).join('') + '…';
}

/** Deck translations tagged with CEFR level, used as shape-matched listening distractors. */
function translationCandidates(deck: DeckCard[]): DistractorCandidate[] {
  return deck.filter((c) => Boolean(c.translation)).map((c) => ({ text: stripGlossNote(c.translation), level: c.level }));
}

/**
 * Expands every lesson in a full course pack to 5-6 varied exercises by adding
 * tailored 'listen' (audio-only), 'speak' (pronunciation), and 'translate' (active typed recall)
 * exercises derived directly from each lesson's own concepts and examples, while preserving
 * every existing lesson ID and every existing exercise.
 */
export function enrichCurriculumExercises(
  lessons: Lesson[],
  deck: DeckCard[],
  defaultDialect: string
): Lesson[] {
  // Short English glosses from lesson examples across the course (e.g. "the speed limit"), so a
  // listening question about a single word or short phrase gets distractors of the same shape.
  const langKey = (lessons[0]?.id ?? deck[0]?.id ?? '').split('-')[0] as keyof typeof FOUNDATIONS_CURRICULUM;
  const foundationsGlosses: DistractorCandidate[] = (FOUNDATIONS_CURRICULUM[langKey] ?? [])
    .flatMap((day) => day.words.map((w) => ({ text: stripGlossNote(w.english), level: 'A1' })));
  const glossCandidates: DistractorCandidate[] = [...foundationsGlosses, ...lessons.flatMap((l) =>
    l.concepts.flatMap((c) => c.examples.filter((ex) => Boolean(ex.english)).map((ex) => ({ text: stripGlossNote(ex.english), level: l.level })))
  )];
  return lessons.map((lesson, lessonIdx) => {
    // Full authored 3x lesson banks (>= 15 exercises) do not need concept-example recycling or 6-item capping.
    if (lesson.exercises.length >= 15) return lesson;
    const base = [...lesson.exercises];
    const hasListen = base.some((e) => e.type === 'listen');
    const hasSpeak = base.some((e) => e.type === 'speak');
    const hasTranslate = base.some((e) => e.type === 'translate');

    const examples: LessonExample[] = lesson.concepts
      .flatMap((c) => c.examples)
      .filter((ex) => {
        const t = resolvePrimary(ex.target, defaultDialect);
        return Boolean(t && ex.english && !t.includes(' / ') && !t.includes(', der ') && !t.includes(', die ') && !t.includes(', das '));
      });

    const fallbackCard = deck.find((c) => c.level === lesson.level) ?? deck[0];
    const getEx = (idx: number): LessonExample => {
      if (examples.length > 0) return examples[idx % examples.length];
      return {
        target: fallbackCard.sentence,
        english: fallbackCard.translation,
        dialectVariants: fallbackCard.dialectVariants
      };
    };

    const added: LessonExercise[] = [];

    // 1. Audio-only 'listen' exercise (every lesson)
    if (!hasListen) {
      const ex0 = getEx(0);
      const t0 = resolvePrimary(ex0.target, defaultDialect);
      const exampleCands: DistractorCandidate[] = examples
        .filter((other) => other !== ex0)
        .map((other) => ({ text: stripGlossNote(other.english), level: lesson.level }));
      const { options: opts, correctIndex } = buildChoiceOptions(
        stripGlossNote(ex0.english),
        [...exampleCands, ...translationCandidates(deck), ...glossCandidates],
        3,
        { seed: lesson.id + ':listen:' + lessonIdx, level: lesson.level }
      );

      added.push({
        type: 'listen',
        audioText: ex0.target,
        translation: ex0.english,
        prompt: 'Audio-only listening: what did you hear?',
        options: opts,
        correctIndex,
        explanation:
          typeof ex0.target === 'object'
            ? Object.fromEntries(
                Object.entries(ex0.target).map(([d, txt]) => [d, `“${txt}” means “${ex0.english}”.`])
              )
            : `“${t0}” means “${ex0.english}”.`,
        ...(ex0.dialectVariants ? { dialectVariants: ex0.dialectVariants } : {})
      });
    }

    // 2. Spoken pronunciation 'speak' exercise (every lesson)
    if (!hasSpeak) {
      const ex1 = getEx(examples.length > 1 ? 1 : 0);
      const t1 = resolvePrimary(ex1.target, defaultDialect);
      added.push({
        type: 'speak',
        prompt: 'Listen to the native rhythm, then say this phrase aloud:',
        target: ex1.target,
        english: ex1.english,
        acceptedAnswers: allDialectValues(ex1.target).map(cleanTranslateAnswer),
        explanation:
          typeof ex1.target === 'object'
            ? Object.fromEntries(
                Object.entries(ex1.target).map(([d, txt]) => [d, `Great speaking rep! “${txt}” = “${ex1.english}”.`])
              )
            : `Great speaking rep! “${t1}” = “${ex1.english}”.`,
        ...(ex1.dialectVariants ? { dialectVariants: ex1.dialectVariants } : {})
      });
    }

    // 3. Active typed 'translate' exercise (A2-C2, or any lesson still under 5 exercises)
    const targetCount = lesson.level === 'A1' ? 5 : 6;
    if (!hasTranslate && base.length + added.length < targetCount) {
      // Pick the shortest clean example (ideally <= 12 words) for crisp typed recall
      const sortedByLen = [...examples].sort(
        (a, b) => resolvePrimary(a.target, defaultDialect).length - resolvePrimary(b.target, defaultDialect).length
      );
      const ex2 = sortedByLen.find((e) => e !== getEx(0)) ?? getEx(2);
      const primary = cleanTranslateAnswer(resolvePrimary(ex2.target, defaultDialect));
      const allAlts = allDialectValues(ex2.target).map(cleanTranslateAnswer);
      const answerVal: DialectText =
        typeof ex2.target === 'object'
          ? Object.fromEntries(Object.entries(ex2.target).map(([d, txt]) => [d, cleanTranslateAnswer(txt)]))
          : primary;

      added.push({
        type: 'translate',
        prompt: 'Active recall — type this sentence in the target language:',
        english: ex2.english,
        answer: answerVal,
        acceptedAnswers: allAlts,
        hint: translateHint(primary),
        explanation:
          typeof answerVal === 'object'
            ? Object.fromEntries(
                Object.entries(answerVal).map(([d, txt]) => [d, `Model translation: “${txt}”.`])
              )
            : `Model translation: “${primary}”.`,
        ...(ex2.dialectVariants ? { dialectVariants: ex2.dialectVariants } : {})
      });
    }

    // If a lesson still has < 5 exercises (e.g. a 1-exercise or 2-exercise lesson), add one more listening rep
    if (base.length + added.length < 5) {
      const exExtra = getEx(examples.length > 2 ? 2 : 0);
      const tExtra = resolvePrimary(exExtra.target, defaultDialect);
      const exampleCands2: DistractorCandidate[] = examples
        .filter((other) => other !== exExtra)
        .map((other) => ({ text: stripGlossNote(other.english), level: lesson.level }));
      const { options: opts, correctIndex } = buildChoiceOptions(
        stripGlossNote(exExtra.english),
        [...exampleCands2, ...translationCandidates(deck), ...glossCandidates],
        3,
        { seed: lesson.id + ':listen2', level: lesson.level }
      );
      added.push({
        type: 'listen',
        audioText: exExtra.target,
        translation: exExtra.english,
        prompt: 'Listening check: pick the matching meaning.',
        options: opts,
        correctIndex,
        explanation: `“${tExtra}” means “${exExtra.english}”.`
      });
    }

    // Cap at 6 exercises so lessons stay crisp and finite (5-6 exercises every time)
    const combined = [...base, ...added].slice(0, 6);
    return { ...lesson, exercises: combined };
  });
}

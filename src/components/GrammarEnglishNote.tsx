import React from 'react';
import { GrammarQuestion } from '../types';
import { resolveDialect } from '../engine/text';
import { completedGrammarSentence, englishAlreadyShown } from '../engine/grammarCompleted';

/**
 * Post-answer note for Lab grammar questions: the completed target-language sentence
 * plus its natural English translation. Rendered only inside the feedback card,
 * after the learner has picked an answer.
 */
export const GrammarEnglishNote: React.FC<{ q: GrammarQuestion; dialectId: string; langId: string }> = ({
  q,
  dialectId,
  langId
}) => {
  const english = q.english ? resolveDialect(q.english, dialectId) : '';
  if (!english) return null;
  const completed = completedGrammarSentence(q, dialectId, langId);
  const hideEnglish = englishAlreadyShown(q, dialectId, english);
  const sentenceShown = completed && !(langId === 'zh' ? false : false);
  if (!completed && hideEnglish) return null;
  const cjk = langId === 'zh';
  return (
    <div className="grammar-en-note" data-testid="grammar-english">
      {sentenceShown && (
        <div className="grammar-en-sentence" style={cjk ? { fontFamily: 'var(--font-cjk)' } : undefined}>
          {completed}
        </div>
      )}
      {!hideEnglish && <div className="grammar-en-translation">{english}</div>}
    </div>
  );
};

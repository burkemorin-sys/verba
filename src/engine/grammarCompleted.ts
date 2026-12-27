import { GrammarQuestion } from '../types';
import { resolveDialect } from './text';

const BLANK_RE = /_{2,}/;
const HAN = /[\u4e00-\u9fff]/;

/** Questions whose completed sentence is written out explicitly (pronoun pairs, elision, etc.). */
const COMPLETED_OVERRIDES: Record<string, string | Record<string, string>> = {
  op2: 'Voy a dar el libro a Marta → Voy a dárselo. / Se lo voy a dar.',
  op4: '¿Me prestas tus notas? Claro, te las presto ahora.',
  op6: 'El médico explicó el tratamiento a los pacientes → Se lo explicó.',
  op8: '¿Compraste las entradas para nosotros? Sí, nos las compré.',
  op10: 'Envié las fotos a mi hermana → Se las envié.',
  op12: '¿Puedes enviarme el archivo? Sí, puedo enviártelo.',
  'zh-g-aspect-q5': '我没买。',
  'fr-gd-si-q2': 'Si j’avais plus de vacances, j’irais au Québec cet hiver.',
  'zh-g-babei-q6': '我把苹果吃掉了。',
  'zh-g-register-q1': '将',
  'fr-gd-c2-style-q1': 'Peut-être a-t-il finalement renoncé à ce projet risqué.',
  'fr-gd-c2-style-q3': 'Encore faut-il vérifier la fiabilité de ces sources.',
  'fr-gd-c2-style-q7': 'À peine eut-il ouvert la porte que le téléphone sonna.'
};

function fillBlanks(text: string, pieces: string[]): string {
  let i = 0;
  return text.replace(/_{2,}/g, () => {
    const p = (pieces[i++] ?? '').trim();
    if (p === '—' || p === '-' || p === '–') return '';
    // Adjective endings such as "-en" attach directly to the stem: drop the leading hyphen.
    return p.startsWith('-') ? p.slice(1) : p;
  });
}

function tidy(text: string, langId: string): string {
  let t = text;
  // Adjective endings such as "-en" attach directly to the stem.
  t = t.replace(/\s+-(\p{L})/gu, '$1');
  // Elided forms: "L' eau" → "L'eau", "t' inquiète" → "t'inquiète", "Quoiqu' il" → "Quoiqu'il".
  t = t.replace(/(\p{L}['’])\s+(?=\p{L})/gu, '$1');
  // Drop learner hints in parentheses, e.g. "(der Hund)", "(ser)", "(das Sofa, Wo?)".
  if (langId !== 'zh') t = t.replace(/\s*\([^)]*\)/g, '');
  t = t.replace(/[ \t]{2,}/g, ' ').replace(/\s+([.,;:?!])/g, '$1').trim();
  return t;
}

/**
 * Rebuild the full target-language sentence of a grammar question with the correct answer
 * filled in, so the post-answer feedback can show the completed sentence next to its English.
 * Returns null when there is no target-language sentence to show.
 */
export function completedGrammarSentence(q: GrammarQuestion, dialectId: string, langId: string): string | null {
  const override = COMPLETED_OVERRIDES[q.id];
  if (override) return typeof override === 'string' ? override : resolveDialect(override, dialectId);

  const sentence = q.sentence ? resolveDialect(q.sentence, dialectId) : '';
  const prompt = resolveDialect(q.prompt, dialectId);
  const correct = q.options[q.correctIndex] ?? '';
  const sentenceIsEnglish = Boolean(sentence) && !BLANK_RE.test(sentence) && (langId === 'zh' ? !HAN.test(sentence) : false);

  let text = '';
  if (sentence && BLANK_RE.test(sentence)) text = sentence;
  else if (BLANK_RE.test(prompt)) {
    const quoted = prompt.match(/["“]([^"”]*_{2,}[^"”]*)["”]/);
    text = quoted ? quoted[1] : prompt;
  } else if (sentence && !sentenceIsEnglish && !(langId !== 'zh' && /^(I |If I were you)/.test(sentence))) {
    text = sentence;
  } else if (!sentence && langId !== 'zh') {
    text = prompt;
  } else {
    // Production-style question: the correct option is the target-language answer.
    return correct || null;
  }

  const blanks = (text.match(/_{2,}/g) || []).length;
  if (blanks > 0) {
    let pieces: string[];
    if (correct.includes('……')) {
      pieces = correct.split('……').map((s) => s.trim());
    } else if (correct.includes(' / ')) {
      pieces = correct.split(' / ').map((s) => s.trim());
    } else if (blanks > 1) {
      const words = correct.split(/\s+/);
      pieces = words.length === blanks ? words : Array(blanks).fill(correct);
    } else {
      pieces = [correct];
    }
    if (pieces.length !== blanks && blanks === 1 && pieces.length > 1) {
      // Dialect pair in one blank, e.g. "Entren / Entrad" or "há / tem".
      if (q.id === 'imp8') pieces = [dialectId === 'es-ES' ? pieces[1] : pieces[0]];
      else if (q.id === 'pth3') pieces = [dialectId === 'pt-PT' ? pieces[0] : pieces[1]];
      else pieces = [pieces[0]];
    }
    if (pieces.length !== blanks && correct.includes('……')) {
      // fall through
    }
    text = fillBlanks(text, pieces);
  }
  text = tidy(text, langId);
  return text || null;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * True when the English meaning is already visible on the question before answering
 * (e.g. an English prompt like "Put the keys on the desk:"), so repeating it in the
 * feedback would be redundant.
 */
export function englishAlreadyShown(q: GrammarQuestion, dialectId: string, english: string): boolean {
  const e = norm(english.replace(/^[^—]*—\s*/, ''));
  if (!e) return true;
  const prompt = resolveDialect(q.prompt, dialectId);
  const sentence = q.sentence ? resolveDialect(q.sentence, dialectId) : '';
  const visible = norm(prompt + ' ' + sentence);
  if (visible.includes(e)) return true;
  // Options that are English meanings (idiom-meaning questions).
  if (q.options.some((o) => norm(o) === e)) return true;
  return false;
}

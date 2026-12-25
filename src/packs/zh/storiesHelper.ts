import { CEFRLevel, Story, StorySentence, StoryToken } from '../../types';

/**
 * Compact authored token tuple for Mandarin stories:
 * - string: punctuation token (e.g. '。', '，', '！', '？', '“', '”', '、', '：', '；')
 * - [text, pinyin, tone, en, pos?, note?]: lexical word token with exact contextual pinyin & tone (1-5)
 */
export type ZhTokInput =
  | string
  | [text: string, pinyin: string, tone: number, en: string, pos?: string, note?: string];

const PUNCT_RE = /^[。，！？、：；“”‘’（）—…·《》.!?,;:'"()\-\s]+$/;

export function buildZhSentence(id: string, tokens: ZhTokInput[], english: string, speaker?: string): StorySentence {
  const mapped: StoryToken[] = tokens.map((tok) => {
    if (typeof tok === 'string') {
      return { text: tok, punct: PUNCT_RE.test(tok) || true };
    }
    const [text, pinyin, tone, en, pos, note] = tok;
    return {
      text,
      lemma: text,
      pinyin,
      tone,
      en,
      pos: pos || 'word',
      ...(note ? { note } : {})
    };
  });
  return {
    id,
    ...(speaker ? { speaker } : {}),
    text: mapped.map((t) => t.text).join(''),
    english,
    tokens: mapped
  };
}

export interface ZhStoryInput {
  id: string;
  level: CEFRLevel;
  title: string;
  subtitle: string;
  topic: string;
  readingTimeMin: number;
  sentences: [tokens: ZhTokInput[], english: string, speaker?: string][];
  questions: { prompt: string; options: string[]; correctIndex: number; explanation: string }[];
}

export function makeZhStory(input: ZhStoryInput): Story {
  return {
    id: input.id,
    level: input.level,
    title: input.title,
    subtitle: input.subtitle,
    category: input.topic,
    readingMin: input.readingTimeMin,
    sentences: input.sentences.map(([toks, en, sp], i) =>
      buildZhSentence(`${input.id}-s${i + 1}`, toks, en, sp)
    ),
  };
}

/**
 * Parse compact annotated string: "词/py/tone/en 词/py/tone/en 。"
 * Use underscores in multi-word English glosses or Pinyin spaces (converted to spaces).
 */
export function zhSeg(spec: string): ZhTokInput[] {
  return spec.trim().split(/\s+/).filter(Boolean).map((part) => {
    const pieces = part.split('/');
    if (pieces.length < 4) return part;
    const [text, py, toneStr, en, pos] = pieces;
    return [
      text,
      py.replace(/_/g, ' '),
      Number(toneStr) || 5,
      en.replace(/_/g, ' '),
      pos || 'word'
    ] as ZhTokInput;
  });
}

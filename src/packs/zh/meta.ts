import { LanguageMeta, PlacementQuestion } from '../../types';

export const mandarinMeta: LanguageMeta = {
  id: 'zh',
  name: 'Mandarin',
  nativeName: '中文',
  flag: '🇨🇳',
  accentColor: '#B5352B',
  accentSoftDark: 'rgba(242, 122, 110, 0.18)',
  accentSoftLight: 'rgba(181, 53, 43, 0.12)',
  scriptType: 'hanzi',
  defaultDialect: 'zh-CN',
  dialects: [
    {
      id: 'zh-CN',
      label: 'Mainland Mandarin',
      shortLabel: 'Mainland',
      bcp47: 'zh-CN',
      voicePrefs: ['zh-CN', 'zh'],
      note: 'Standard Mainland Mandarin (Putonghua) with Simplified characters and tone-colored Pinyin.'
    }
  ],
  specialChars: ['ā', 'á', 'ǎ', 'à', 'ē', 'é', 'ě', 'è', 'ī', 'í', 'ǐ', 'ì', 'ō', 'ó', 'ǒ', 'ò', 'ū', 'ú', 'ǔ', 'ù', 'ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü'],
  phonetics: [
    {
      symbol: '1–4 + 5',
      name: 'The Four Tones & Neutral Tone',
      guide: 'Tone is part of every syllable: 1st high flat (mā), 2nd rising (má), 3rd low dipping (mǎ), 4th sharp falling (mà), neutral light (ma).',
      examples: [
        { word: '妈', meaning: 'mother', pinyin: 'mā', note: '1st tone' },
        { word: '麻', meaning: 'hemp', pinyin: 'má', note: '2nd tone' },
        { word: '马', meaning: 'horse', pinyin: 'mǎ', note: '3rd tone' },
        { word: '骂', meaning: 'scold', pinyin: 'mà', note: '4th tone' },
        { word: '吗', meaning: 'question marker', pinyin: 'ma', note: 'neutral' }
      ]
    },
    {
      symbol: 'j / q / x',
      name: 'Palatal Initials',
      guide: 'Keep the tongue tip flat behind the lower teeth and smile gently. Always followed by i or ü (written u after j/q/x).',
      examples: [
        { word: '家', meaning: 'home', pinyin: 'jiā' },
        { word: '茶', meaning: 'tea', pinyin: 'chá', note: 'contrast ch vs q' },
        { word: '七', meaning: 'seven', pinyin: 'qī' },
        { word: '谢谢', meaning: 'thank you', pinyin: 'xièxie' }
      ]
    },
    {
      symbol: 'zh / ch / sh / r',
      name: 'Retroflex Initials',
      guide: 'Curl the tongue tip slightly back toward the ridge behind your upper teeth. Contrast with flat z / c / s.',
      examples: [
        { word: '中国', meaning: 'China', pinyin: 'Zhōngguó' },
        { word: '吃饭', meaning: 'eat a meal', pinyin: 'chīfàn' },
        { word: '书', meaning: 'book', pinyin: 'shū' },
        { word: '人', meaning: 'person', pinyin: 'rén' }
      ]
    },
    {
      symbol: 'z / c / s',
      name: 'Flat Alveolar Initials',
      guide: 'Tongue flat right behind the upper teeth: z = "dz" (suds), c = "ts" (cats), s = crisp "s".',
      examples: [
        { word: '早', meaning: 'early / morning', pinyin: 'zǎo' },
        { word: '菜', meaning: 'dish / vegetable', pinyin: 'cài' },
        { word: '三', meaning: 'three', pinyin: 'sān' }
      ]
    },
    {
      symbol: 'ü',
      name: 'Rounded Front Vowel',
      guide: 'Say "ee" while rounding your lips like "oo" (similar to German ü or French u). Written ü after l/n, plain u after j/q/x/y.',
      examples: [
        { word: '女', meaning: 'female', pinyin: 'nǚ' },
        { word: '绿茶', meaning: 'green tea', pinyin: 'lǜchá' },
        { word: '去', meaning: 'to go', pinyin: 'qù' },
        { word: '雨', meaning: 'rain', pinyin: 'yǔ' }
      ]
    },
    {
      symbol: 'Sandhi',
      name: 'Tone Sandhi (你好, 不, 一)',
      guide: 'Two 3rd tones turn the first into 2nd (nǐ hǎo → ní hǎo). 不 becomes bú before 4th tone; 一 becomes yí before 4th, yì before 1–3.',
      examples: [
        { word: '你好', meaning: 'hello', pinyin: 'nǐ hǎo', note: 'spoken ní hǎo' },
        { word: '不是', meaning: 'is not', pinyin: 'bú shì' },
        { word: '一个', meaning: 'one (item)', pinyin: 'yí gè' },
        { word: '一杯', meaning: 'one cup', pinyin: 'yì bēi' }
      ]
    }
  ]
};

export const mandarinPlacement: PlacementQuestion[] = [
  // A1 (2)
  {
    id: 'zh-p1',
    level: 'A1',
    prompt: 'Complete the sentence: 我___美国人。(I am American.)',
    options: ['是', '有', '在', '去'],
    correctIndex: 0,
    explanation: 'Use 是 (shì) to link nouns: 我是美国人。'
  },
  {
    id: 'zh-p2',
    level: 'A1',
    prompt: 'Choose the right measure word: 我想喝一___热茶。',
    options: ['本', '张', '杯', '辆'],
    correctIndex: 2,
    explanation: '杯 (bēi) is the measure word for cups and glasses of drinks.'
  },
  // A2 (2)
  {
    id: 'zh-p3',
    level: 'A2',
    prompt: 'How do you say "I have been to Beijing before"?',
    options: ['我去了北京。', '我去过北京。', '我在去北京。', '我要去北京。'],
    correctIndex: 1,
    explanation: 'Verb + 过 (guo) expresses past life experience.'
  },
  {
    id: 'zh-p4',
    level: 'A2',
    prompt: 'Choose the natural negation: 昨天我___去上班。',
    options: ['不', '没', '别', '非'],
    correctIndex: 1,
    explanation: 'Negate completed past actions with 没 (méi), not 不 (bù).'
  },
  // B1 (2)
  {
    id: 'zh-p5',
    level: 'B1',
    prompt: 'Pick the correct "de" particle: 他中文说___非常流利。',
    options: ['的', '得', '地', '着'],
    correctIndex: 1,
    explanation: 'Use 得 (de) after a verb to introduce a degree/result complement.'
  },
  {
    id: 'zh-p6',
    level: 'B1',
    prompt: 'Which sentence uses the 把 (bǎ) structure correctly?',
    options: ['请你把门关上。', '请你关上把门。', '把你请门关上。', '请门把你关上。'],
    correctIndex: 0,
    explanation: '把 pattern: Subject + 把 + Object + Verb + result/complement.'
  },
  // B2 (2)
  {
    id: 'zh-p7',
    level: 'B2',
    prompt: 'Choose the best pair: ___天气不好，我们___决定按时出发。',
    options: ['因为……所以', '尽管……还是', '不但……而且', '只要……就'],
    correctIndex: 1,
    explanation: '尽管……还是 (even though… still) conveys contrast.'
  },
  {
    id: 'zh-p8',
    level: 'B2',
    prompt: 'Pick the word meaning "efficient" in a workplace report.',
    options: ['高效', '热闹', '随便', '熟悉'],
    correctIndex: 0,
    explanation: '高效 (gāoxiào) means highly efficient.'
  },
  // C1 (2)
  {
    id: 'zh-p9',
    level: 'C1',
    prompt: 'Which idiom means "kill two birds with one stone"?',
    options: ['画蛇添足', '一举两得', '半途而废', '对牛弹琴'],
    correctIndex: 1,
    explanation: '一举两得 (yì jǔ liǎng dé) literally means "one action, two gains."'
  },
  {
    id: 'zh-p10',
    level: 'C1',
    prompt: 'In formal writing, which connector means "nevertheless / nonetheless"?',
    options: ['然而', '并且', '例如', '除非'],
    correctIndex: 0,
    explanation: '然而 (rán’ér) introduces a formal contrast, akin to "however / nevertheless."'
  },
  // C2 (2)
  {
    id: 'zh-p11',
    level: 'C2',
    prompt: 'Which register-appropriate phrase introduces a nuanced caveat in an essay?',
    options: ['不可否认的是，……', '反正我觉得，……', '怎么说呢，……', '顺便提一下，……'],
    correctIndex: 0,
    explanation: '不可否认的是 (bùkě fǒurèn de shì, "it is undeniable that…") fits formal academic/editorial prose.'
  },
  {
    id: 'zh-p12',
    level: 'C2',
    prompt: 'What does 潜移默化 (qiányí mòhuà) describe?',
    options: ['A sudden, dramatic reversal of policy', 'A subtle, imperceptible influence over time', 'An outspoken confrontation in public', 'A hastily patched short-term compromise'],
    correctIndex: 1,
    explanation: '潜移默化 refers to quiet, gradual influence shaping habits, culture, or character.'
  }
];

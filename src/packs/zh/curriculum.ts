import { Lesson } from '../../types';

export const mandarinCurriculum: Lesson[] = [
  {
    id: 'zh-l1',
    unit: 'Unit 1 · Sounds & First Words',
    level: 'A1',
    title: 'The Four Tones & Everyday Greetings',
    subtitle: 'Master pitch contours, tone sandhi, and warm first introductions',
    durationMin: 7,
    concepts: [
      {
        heading: 'Pitch Is Meaning in Mandarin',
        body: 'Every syllable carries one of four main tones (high flat ¯, rising ˊ, low dipping ˇ, falling ˋ) plus a light neutral tone. Two 3rd tones in a row shift the first to a 2nd tone: 你好 (nǐ hǎo) sounds like ní hǎo.',
        tip: 'Keep tones relaxed and musical rather than shouting them. Use 很 (hěn) between a subject and an adjective.',
        examples: [
          { target: '你好！很高兴认识你。', pinyin: 'Nǐ hǎo! Hěn gāoxìng rènshi nǐ.', english: 'Hello! Very glad to meet you.' },
          { target: '谢谢你，不客气！', pinyin: 'Xièxie nǐ, bú kèqi!', english: 'Thank you — you are welcome!' },
          { target: '请问，您贵姓？', pinyin: 'Qǐngwèn, nín guìxìng?', english: 'Excuse me, may I ask your surname?' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'In natural speech, how is 你好 (nǐ hǎo) pronounced?', options: ['nī hǎo', 'ní hǎo', 'nì hǎo', 'ni hǎo'], correctIndex: 1, explanation: 'Two 3rd tones trigger sandhi: the first rises to a 2nd tone (ní hǎo).' },
      { type: 'cloze', sentence: '谢谢你，不___！', translation: 'Thank you, you are welcome!', answer: '客气', hint: 'polite (kèqi)', explanation: '不客气 (bú kèqi) is the classic response to 谢谢.' },
      { type: 'build', english: 'Very glad to meet you.', tokens: ['很', '高兴', '认识', '你。'], answer: '很高兴认识你。', explanation: 'Adjectives link naturally with 很.' },
      { type: 'speak', target: '你好！很高兴认识你。', pinyin: 'Nǐ hǎo! Hěn gāoxìng rènshi nǐ.', english: 'Hello! Very glad to meet you.', explanation: 'Focus on rising ní in 你好 and neutral xi in 认识.' }
    ]
  },
  {
    id: 'zh-l2',
    unit: 'Unit 1 · Sounds & First Words',
    level: 'A1',
    title: 'Identity, 是 & Pronouns',
    subtitle: 'Introduce your name, nationality, and profession cleanly',
    durationMin: 7,
    concepts: [
      {
        heading: 'No Articles, No Conjugation',
        body: '是 (shì) never changes for person or tense and works directly before nouns with no "a/an": 我是医生 (I am [a] doctor). Add 们 (men) to pronouns to make them plural: 我们, 你们, 他们.',
        examples: [
          { target: '我是医生，每天学中文。', pinyin: 'Wǒ shì yīshēng, měitiān xué Zhōngwén.', english: 'I am a doctor and study Chinese every day.' },
          { target: '她不是老师，她是工程师。', pinyin: 'Tā bú shì lǎoshī, tā shì gōngchéngshī.', english: 'She is not a teacher; she is an engineer.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'How do you negate 是 (to be)?', options: ['没是', '不是', '别是', '无是'], correctIndex: 1, explanation: 'Negate 是 with 不 (pronounced bú shì before 4th tone).' },
      { type: 'cloze', sentence: '我___美国人。', translation: 'I am American.', answer: '是', hint: 'to be (shì)', explanation: '是 links subject to nationality nouns.' },
      { type: 'build', english: 'She is not a teacher.', tokens: ['她', '不', '是', '老师。'], answer: '她不是老师。', explanation: 'Subject + 不是 + Noun.' },
      { type: 'speak', target: '我是医生，每天学中文。', pinyin: 'Wǒ shì yīshēng, měitiān xué Zhōngwén.', english: 'I am a doctor and study Chinese every day.', explanation: 'Keep 医生 (yīshēng) level on the high first tone.' }
    ]
  },
  {
    id: 'zh-l3',
    unit: 'Unit 1 · Sounds & First Words',
    level: 'A1',
    title: 'Measure Words & Ordering Drinks',
    subtitle: 'Pair numbers with 个, 杯, 本, and 张 naturally',
    durationMin: 8,
    concepts: [
      {
        heading: 'Number + Measure Word + Noun',
        body: 'In Mandarin you cannot say "one tea" directly — insert a measure word (量词): 杯 (cup), 个 (general), 本 (book), 张 (flat object). Before any measure word, "two" is 两 (liǎng), never 二.',
        tip: '一 shifts tone to yí before 4th tone (一个) and yì before tones 1–3 (一杯).',
        examples: [
          { target: '请问，我要一杯热咖啡。', pinyin: 'Qǐngwèn, wǒ yào yì bēi rè kāfēi.', english: 'Excuse me, I would like a cup of hot coffee.' },
          { target: '我买了两本书。', pinyin: 'Wǒ mǎi le liǎng běn shū.', english: 'I bought two books.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Pick the measure word for cups of tea or coffee:', options: ['本', '张', '杯', '只'], correctIndex: 2, explanation: '杯 (bēi) is the classifier for cups and glasses.' },
      { type: 'cloze', sentence: '我要___杯绿茶。', translation: 'I want two cups of green tea.', answer: '两', hint: 'two before a measure word', explanation: 'Always use 两 (liǎng) before measure words.' },
      { type: 'build', english: 'Excuse me, I want one cup of tea.', tokens: ['请问，', '我', '要', '一杯', '茶。'], answer: '请问，我要一杯茶。', explanation: 'Subject + 要 + Number + Measure Word + Noun.' },
      { type: 'speak', target: '请问，我要一杯热咖啡。', pinyin: 'Qǐngwèn, wǒ yào yì bēi rè kāfēi.', english: 'Excuse me, I would like a cup of hot coffee.', explanation: 'Watch the crisp 4th tone on rè (热).' }
    ]
  },
  {
    id: 'zh-l4',
    unit: 'Unit 1 · Sounds & First Words',
    level: 'A1',
    title: 'Core Aspect: 在, 了 & 过',
    subtitle: 'Express ongoing, completed, and experienced actions without tenses',
    durationMin: 8,
    concepts: [
      {
        heading: 'Three Tiny Words Do All the Heavy Lifting',
        body: '在 (zài) before a verb = right now ("am -ing"). 了 (le) after a verb = completed. 过 (guò) after a verb = have experienced before ("have ever").',
        examples: [
          { target: '我在看书。', pinyin: 'Wǒ zài kànshū.', english: 'I am reading a book right now.' },
          { target: '我买了两杯茶。', pinyin: 'Wǒ mǎi le liǎng bēi chá.', english: 'I bought two cups of tea.' },
          { target: '我去过北京。', pinyin: 'Wǒ qù guò Běijīng.', english: 'I have been to Beijing.' }
        ]
      }
    ],
    exercises: [
      { type: 'choice', prompt: 'Which particle means "have experienced before"?', options: ['在 (zài)', '过 (guo)', '吗 (ma)', '的 (de)'], correctIndex: 1, explanation: 'Verb + 过 expresses past life experience.' },
      { type: 'cloze', sentence: '我___看书呢。', translation: 'I am reading a book right now.', answer: '在', hint: 'progressive marker', explanation: '在 before a verb marks an ongoing action.' },
      { type: 'build', english: 'I have been to Beijing.', tokens: ['我', '去', '过', '北京。'], answer: '我去过北京。', explanation: 'Place 过 right after the verb 去.' },
      { type: 'speak', target: '我去过北京。', pinyin: 'Wǒ qù guò Běijīng.', english: 'I have been to Beijing.', explanation: 'Keep 过 light and neutral.' }
    ]
  }
];

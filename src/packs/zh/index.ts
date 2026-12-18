import { LanguagePack, StoryToken } from '../../types';

const z = (text: string, pinyin: string, tone: number, en: string, pos = 'word', note?: string): StoryToken => ({
  text, lemma: text, pinyin, tone, en, pos, note
});
const p = (text: string): StoryToken => ({ text, punct: true });

export const mandarinPack: LanguagePack = {
  meta: {
    id: 'zh',
    name: 'Mandarin',
    nativeName: '中文',
    flag: '🇨🇳',
    accentColor: '#C84B52',
    accentSoftDark: 'rgba(200, 75, 82, 0.17)',
    accentSoftLight: 'rgba(200, 75, 82, 0.11)',
    scriptType: 'hanzi',
    defaultDialect: 'zh-CN',
    dialects: [
      {
        id: 'zh-CN',
        label: 'Simplified + Pinyin',
        shortLabel: 'Simplified',
        bcp47: 'zh-CN',
        voicePrefs: ['zh-CN', 'zh-TW', 'zh-HK'],
        note: 'Standard Mandarin (Putonghua) in Simplified characters with toggleable Pinyin & 4-tone colors.'
      }
    ],
    specialChars: ['ā', 'á', 'ǎ', 'à', 'ē', 'é', 'ě', 'è', 'ī', 'í', 'ǐ', 'ì', 'ō', 'ó', 'ǒ', 'ò', 'ū', 'ú', 'ǔ', 'ù'],
    phonetics: [
      {
        symbol: '1st · mā (high flat)',
        name: 'First Tone — High & Steady',
        guide: 'Keep your pitch high and level, like singing a steady note. Shown in warm coral when tone colors are enabled.',
        examples: [{ word: '妈', pinyin: 'mā', meaning: 'mother' }, { word: '咖啡', pinyin: 'kāfēi', meaning: 'coffee' }]
      },
      {
        symbol: '2nd · má (rising)',
        name: 'Second Tone — Crisp Rise',
        guide: 'Rises briskly from mid to high, like asking "Huh?" in English. Shown in emerald.',
        examples: [{ word: '茶', pinyin: 'chá', meaning: 'tea' }, { word: '学', pinyin: 'xué', meaning: 'to study' }]
      },
      {
        symbol: '3rd · mǎ (low dipping)',
        name: 'Third Tone — Low Dip',
        guide: 'Drops low into your vocal register. Before another 3rd tone, the first flips to a 2nd tone (nǐ hǎo → ní hǎo!). Shown in cobalt.',
        examples: [{ word: '你好', pinyin: 'nǐ hǎo', meaning: 'hello' }, { word: '我', pinyin: 'wǒ', meaning: 'I / me' }]
      },
      {
        symbol: '4th · mà (falling)',
        name: 'Fourth Tone — Sharp Drop',
        guide: 'Starts high and drops sharply and decisively, like saying "No!". Shown in violet.',
        examples: [{ word: '谢谢', pinyin: 'xièxie', meaning: 'thank you' }, { word: '是', pinyin: 'shì', meaning: 'to be' }]
      }
    ]
  },
  placement: [
    { id: 'zh-p1', level: 'A1', prompt: 'Which measure word goes with "一 ___ 咖啡" (a cup of coffee)?', options: ['个 (gè)', '杯 (bēi)', '本 (běn)', '只 (zhī)'], correctIndex: 1, explanation: '杯 (bēi) is the measure word for cups/glasses of drinks.' },
    { id: 'zh-p2', level: 'A1', prompt: 'Which measure word goes with "一 ___ 书" (a book)?', options: ['杯 (bēi)', '本 (běn)', '张 (zhāng)', '只 (zhī)'], correctIndex: 1, explanation: '本 (běn) is used for bound books and magazines.' },
    { id: 'zh-p3', level: 'A1', prompt: 'How do you say "I am a doctor" in Mandarin?', options: ['我是医生。', '我医生是。', '我有医生。', '我在医生。'], correctIndex: 0, explanation: 'Mandarin uses clean S-V-O order: 我是医生 (Wǒ shì yīshēng).' },
    { id: 'zh-p4', level: 'A2', prompt: 'Which particle marks a completed action: "我喝 ___ 一杯茶" (I drank a cup of tea)?', options: ['在 (zài)', '了 (le)', '吗 (ma)', '的 (de)'], correctIndex: 1, explanation: '了 (le) after a verb marks completion.' },
    { id: 'zh-p5', level: 'A2', prompt: 'Which particle marks an ongoing action: "我 ___ 学中文" (I am studying Chinese)?', options: ['在 (zài)', '过 (guò)', '了 (le)', '吗 (ma)'], correctIndex: 0, explanation: '在 (zài) before a verb marks an action in progress.' }
  ],
  curriculum: [
    {
      id: 'zh-l1', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'The Four Tones & First Greetings',
      subtitle: 'Pitch changes meaning—and sentences have zero verb conjugation!',
      durationMin: 7,
      concepts: [
        {
          heading: 'Zero Verb Conjugation, Clean Word Order',
          body: 'Good news: Mandarin verbs NEVER conjugate for person or tense! Focus your energy on the 4 tones and clean Subject + Time + Verb + Object order.',
          examples: [
            { target: '你好！我叫马库斯。', pinyin: 'Nǐ hǎo! Wǒ jiào Mǎkùsī.', english: 'Hello! My name is Marcus.' },
            { target: '我是医生，我每天学中文。', pinyin: 'Wǒ shì yīshēng, wǒ měitiān xué Zhōngwén.', english: 'I am a doctor, I study Chinese every day.' }
          ]
        }
      ],
      exercises: [
        { type: 'choice', prompt: 'What happens when two 3rd tones meet, like 你好 (nǐ hǎo)?', options: ['Both stay low', 'The first rises to 2nd tone (ní hǎo)', 'The second drops to 4th tone', 'Both become neutral'], correctIndex: 1, explanation: 'Tone sandhi: 3rd + 3rd smoothly becomes 2nd + 3rd (ní hǎo).' },
        { type: 'choice', prompt: 'How do you turn a statement into a yes/no question in Mandarin?', options: ['Swap subject and verb', 'Add 吗 (ma) at the end', 'Add 了 (le) at the end', 'Change the tone'], correctIndex: 1, explanation: 'Simply place 吗 (ma) at the end: 你喝茶吗？(Do you drink tea?)' }
      ]
    },
    {
      id: 'zh-l2', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Measure Words (量词): 个, 杯, 本, 只',
      subtitle: 'Numbers always pair with a classifier before a noun',
      durationMin: 7,
      concepts: [
        {
          heading: 'Number + Measure Word + Noun',
          body: 'Just like English says "a cup of coffee", Mandarin puts a measure word between every number and noun: 一杯咖啡 (one cup of coffee), 一本书 (one book), 两只狗 (two dogs), 一个人 (one person).',
          examples: [
            { target: '我要一杯热咖啡。', pinyin: 'Wǒ yào yì bēi rè kāfēi.', english: 'I want a cup of hot coffee.' },
            { target: '我有两只狗。', pinyin: 'Wǒ yǒu liǎng zhī gǒu.', english: 'I have two dogs.', note: 'Use 两 (liǎng) instead of 二 (èr) before measure words!' }
          ]
        }
      ],
      exercises: [
        { type: 'choice', prompt: 'Choose the measure word for dogs: "两 ___ 狗"', options: ['本 (běn)', '杯 (bēi)', '只 (zhī)', '张 (zhāng)'], correctIndex: 2, explanation: '只 (zhī) is the classifier for most animals, including dogs.' }
      ]
    },
    {
      id: 'zh-l3', unit: 'Unit 1 · Foundations', level: 'A1',
      title: 'Aspect Particles: 在, 了, 过',
      subtitle: 'Expressing ongoing, completed, and experienced actions without tenses',
      durationMin: 8,
      concepts: [
        {
          heading: 'Three Tiny Words Do All the Heavy Lifting',
          body: '在 (zài) before a verb = right now ("am -ing"). 了 (le) after a verb = completed. 过 (guò) after a verb = have experienced before ("have ever").',
          examples: [
            { target: '我在看书。', pinyin: 'Wǒ zài kànshū.', english: 'I am reading a book (right now).' },
            { target: '我买了两杯茶。', pinyin: 'Wǒ mǎi le liǎng bēi chá.', english: 'I bought two cups of tea.' },
            { target: '我去过北京。', pinyin: 'Wǒ qù guò Běijīng.', english: 'I have been to Beijing.' }
          ]
        }
      ],
      exercises: [
        { type: 'choice', prompt: 'Which particle means "have experienced before" (e.g. I have been to Shanghai)?', options: ['在 (zài)', '过 (guò)', '吗 (ma)', '的 (de)'], correctIndex: 1, explanation: 'Verb + 过 (guò) expresses past life experience.' }
      ]
    }
  ],
  deck: [
    ['zh-1', 'A1', 'top-500', '你好！很高兴认识你。', '很高兴', 'Hello! Very glad to meet you.', '很 (hěn) links subjects to adjectives naturally.', 'Greetings', 'Nǐ hǎo! Hěn gāoxìng rènshi nǐ.'],
    ['zh-2', 'A1', 'top-500', '我是医生，每天学中文。', '是医生', 'I am a doctor and study Chinese every day.', 'No articles ("a/an") needed before professions.', 'Identity', 'Wǒ shì yīshēng, měitiān xué Zhōngwén.'],
    ['zh-3', 'A1', 'top-500', '请问，我要一杯热咖啡。', '一杯', 'Excuse me, I would like a cup of hot coffee.', '杯 (bēi) = measure word for cups.', 'Café', 'Qǐngwèn, wǒ yào yì bēi rè kāfēi.'],
    ['zh-4', 'A1', 'top-500', '谢谢你，不用谢！', '谢谢', 'Thank you — you are welcome!', '4th + neutral tone: xièxie.', 'Politeness', 'Xièxie nǐ, bú yòng xiè!'],
    ['zh-5', 'A1', 'top-500', '请问，火车站在哪里？', '在哪里', 'Excuse me, where is the train station?', '在 (zài) = to be located at.', 'Travel', 'Qǐngwèn, huǒchēzhàn zài nǎlǐ?'],
    ['zh-6', 'A1', 'top-500', '请说慢一点，好吗？', '慢一点', 'Please speak a little slower, okay?', 'Adjective + 一点 (yìdiǎn) = a little more [adj].', 'Everyday', 'Qǐng shuō màn yìdiǎn, hǎo ma?'],
    ['zh-7', 'A1', 'top-500', '我喜欢喝绿茶和看书。', '喜欢', 'I like drinking green tea and reading books.', '喜欢 (xǐhuan) = to like.', 'Hobbies', 'Wǒ xǐhuan hē lǜchá hé kànshū.'],
    ['zh-8', 'A1', 'top-500', '我有两只很可爱的狗。', '两只', 'I have two very cute dogs.', 'Use 两 (liǎng) + measure word 只 (zhī).', 'Measure Words', 'Wǒ yǒu liǎng zhī hěn kěài de gǒu.'],
    ['zh-9', 'A1', 'top-500', '今天的天气很暖和。', '天气', 'Today’s weather is very warm.', '的 (de) links modifier to noun.', 'Weather', 'Jīntiān de tiānqì hěn nuǎnhuo.'],
    ['zh-10', 'A1', 'top-500', '买单，可以刷卡吗？', '刷卡', 'Check please, can I pay by card?', '刷卡 (shuākǎ) = swipe/tap a card.', 'Restaurant', 'Mǎidān, kěyǐ shuākǎ ma?'],
    ['zh-11', 'A1', 'top-500', '我现在正在学汉语。', '正在', 'I am currently studying Mandarin.', '正在 (zhèngzài) = in the middle of doing.', 'Aspect', 'Wǒ xiànzài zhèngzài xué Hànyǔ.'],
    ['zh-12', 'A1', 'top-500', '昨天我买了两本新书。', '两本', 'Yesterday I bought two new books.', '本 (běn) = measure word for books; 了 marks completion.', 'Measure Words', 'Zuótiān wǒ mǎi le liǎng běn xīn shū.'],
    ['zh-13', 'A1', 'top-500', '我去过上海，那里很美。', '去过', 'I have been to Shanghai; it is very beautiful there.', '过 (guò) = past experience.', 'Aspect', 'Wǒ qù guò Shànghǎi, nàlǐ hěn měi.'],
    ['zh-14', 'A1', 'top-500', '这个菜真好吃！', '好吃', 'This dish is really delicious!', '好吃 (hǎochī) = tasty (lit. good-eat).', 'Food', 'Zhège cài zhēn hǎochī!'],
    ['zh-15', 'A1', 'top-500', '请问，这个多少钱？', '多少钱', 'Excuse me, how much does this cost?', '多少 (duōshao) = how much/many.', 'Shopping', 'Qǐngwèn, zhège duōshao qián?'],
    ['zh-16', 'A1', 'top-500', '明天早上七点见。', '明天早上', 'See you tomorrow morning at seven.', 'Time goes from big to small: tomorrow → morning → 7:00.', 'Time', 'Míngtiān zǎoshang qī diǎn jiàn.'],
    ['zh-17', 'A1', 'top-500', '对不起，我来晚了。', '对不起', 'I am sorry, I arrived late.', '了 at sentence end marks a new situation.', 'Politeness', 'Duìbuqǐ, wǒ lái wǎn le.'],
    ['zh-18', 'A1', 'top-500', '你想去哪里旅游？', '旅游', 'Where would you like to travel?', '想 (xiǎng) = would like to / want to.', 'Travel', 'Nǐ xiǎng qù nǎlǐ lǚyóu?'],
    ['zh-19', 'A1', 'top-500', '我每天早上都散步。', '每天', 'I take a walk every morning.', '每天...都... = every day [all]...', 'Daily Routine', 'Wǒ měitiān zǎoshang dōu sànbù.'],
    ['zh-20', 'A1', 'top-500', '祝你周末愉快！', '周末愉快', 'Wishing you a pleasant weekend!', 'Warm sign-off phrase.', 'Greetings', 'Zhù nǐ zhōumò yúkuài!']
  ].map(([id, level, freqBand, sentence, clozeTarget, translation, literalNote, grammarTag, pinyin]) => ({
    id, level: level as 'A1', freqBand: freqBand as 'top-500', sentence, clozeTarget, translation, literalNote, grammarTag, pinyin
  })),
  stories: [
    {
      id: 'zh-st-1', level: 'A1', title: '早上的咖啡馆', subtitle: 'A quiet morning coffee and book in a neighborhood café', category: 'Everyday Life', readingMin: 2,
      sentences: [
        {
          id: 'z1', text: '今天早上天气很好。', english: 'The weather is very nice this morning.',
          tokens: [z('今天', 'jīntiān', 1, 'today', 'n.'), z('早上', 'zǎoshang', 3, 'morning', 'n.'), z('天气', 'tiānqì', 1, 'weather', 'n.'), z('很', 'hěn', 3, 'very', 'adv.'), z('好', 'hǎo', 3, 'good / nice', 'adj.'), p('。')]
        },
        {
          id: 'z2', text: '我去街角的咖啡馆。', english: 'I go to the coffee shop on the corner.',
          tokens: [z('我', 'wǒ', 3, 'I / me', 'pron.'), z('去', 'qù', 4, 'to go', 'v.'), z('街角', 'jiējiǎo', 1, 'street corner', 'n.'), z('的', 'de', 5, 'possessive particle', 'part.'), z('咖啡馆', 'kāfēiguǎn', 1, 'coffee shop', 'n.'), p('。')]
        },
        {
          id: 'z3', text: '我买了一杯热咖啡和一块面包。', english: 'I bought a cup of hot coffee and a piece of bread.',
          tokens: [z('我', 'wǒ', 3, 'I', 'pron.'), z('买', 'mǎi', 3, 'to buy', 'v.'), z('了', 'le', 5, 'completed-action particle', 'part.'), z('一', 'yì', 4, 'one', 'num.'), z('杯', 'bēi', 1, 'cup (measure word)', 'mw.'), z('热', 'rè', 4, 'hot', 'adj.'), z('咖啡', 'kāfēi', 1, 'coffee', 'n.'), z('和', 'hé', 2, 'and', 'conj.'), z('一', 'yí', 2, 'one', 'num.'), z('块', 'kuài', 4, 'piece (measure word)', 'mw.'), z('面包', 'miànbāo', 4, 'bread', 'n.'), p('。')]
        },
        {
          id: 'z4', text: '我坐在窗边看一本中文书。', english: 'I sit by the window reading a Chinese book.',
          tokens: [z('我', 'wǒ', 3, 'I', 'pron.'), z('坐', 'zuò', 4, 'to sit', 'v.'), z('在', 'zài', 4, 'at / by', 'prep.'), z('窗边', 'chuāngbiān', 1, 'by the window', 'n.'), z('看', 'kàn', 4, 'to read / look at', 'v.'), z('一', 'yì', 4, 'one', 'num.'), z('本', 'běn', 3, 'book (measure word)', 'mw.'), z('中文', 'Zhōngwén', 1, 'Chinese language', 'n.'), z('书', 'shū', 1, 'book', 'n.'), p('。')]
        },
        {
          id: 'z5', text: '这里很安静，我非常喜欢。', english: 'It is very quiet here; I like it very much.',
          tokens: [z('这里', 'zhèlǐ', 4, 'here', 'pron.'), z('很', 'hěn', 3, 'very', 'adv.'), z('安静', 'ānjìng', 1, 'quiet / peaceful', 'adj.'), p('，'), z('我', 'wǒ', 3, 'I', 'pron.'), z('非常', 'fēicháng', 1, 'extremely / very', 'adv.'), z('喜欢', 'xǐhuan', 3, 'to like', 'v.'), p('。')]
        }
      ]
    }
  ],
  conjugation: {
    supported: false,
    tenseLabels: {},
    pronounsByDialect: {},
    verbs: []
  },
  grammarDrills: [
    {
      id: 'zh-gd-mw', title: 'Measure Words (个 / 本 / 杯 / 只 / 张)', subtitle: 'Pair numbers with the right classifier', level: 'A1',
      cheatSheet: {
        title: 'Essential Classifiers',
        points: [
          '个 (gè): general fallback, people, ideas · 杯 (bēi): cups & drinks',
          '本 (běn): books & notebooks · 只 (zhī): animals (dogs, cats, birds) · 张 (zhāng): flat objects (tables, tickets, paper).'
        ]
      },
      questions: [
        { id: 'zm1', prompt: 'A cup of tea:', sentence: '一 ___ 绿茶', options: ['个 (gè)', '杯 (bēi)', '本 (běn)', '只 (zhī)'], correctIndex: 1, explanation: 'Drinks in cups/glasses use 杯 (bēi).' },
        { id: 'zm2', prompt: 'Two books:', sentence: '两 ___ 书', options: ['杯 (bēi)', '本 (běn)', '只 (zhī)', '张 (zhāng)'], correctIndex: 1, explanation: 'Bound books always use 本 (běn).' },
        { id: 'zm3', prompt: 'Two dogs:', sentence: '两 ___ 狗', options: ['个 (gè)', '本 (běn)', '只 (zhī)', '杯 (bēi)'], correctIndex: 2, explanation: 'Animals take 只 (zhī).' },
        { id: 'zm4', prompt: 'One train ticket (flat):', sentence: '一 ___ 火车票', options: ['张 (zhāng)', '杯 (bēi)', '只 (zhī)', '本 (běn)'], correctIndex: 0, explanation: 'Flat objects like tickets and paper take 张 (zhāng).' },
        { id: 'zm5', prompt: 'One friend:', sentence: '一 ___ 朋友', options: ['杯 (bēi)', '本 (běn)', '个 (gè)', '张 (zhāng)'], correctIndex: 2, explanation: 'People commonly take 个 (gè) or polite 位 (wèi).' }
      ]
    },
    {
      id: 'zh-gd-aspect', title: 'Aspect Particles (在 / 了 / 过) & Tones', subtitle: 'Ongoing, completed, and experienced actions', level: 'A1',
      cheatSheet: {
        title: 'Mandarin Time & Aspect',
        points: [
          '在 (zài) + Verb = right now ("am -ing")',
          'Verb + 了 (le) = completed action · Verb + 过 (guò) = have experienced before.'
        ]
      },
      questions: [
        { id: 'za1', prompt: 'I am reading right now:', sentence: '我 ___ 看书。', options: ['在 (zài)', '了 (le)', '过 (guò)', '吗 (ma)'], correctIndex: 0, explanation: '在 before the verb marks ongoing action.' },
        { id: 'za2', prompt: 'I have been to Beijing:', sentence: '我去 ___ 北京。', options: ['在 (zài)', '过 (guò)', '吗 (ma)', '的 (de)'], correctIndex: 1, explanation: 'Verb + 过 expresses past life experience.' },
        { id: 'za3', prompt: 'Yesterday I bought coffee:', sentence: '昨天我买 ___ 一杯咖啡。', options: ['了 (le)', '在 (zài)', '吗 (ma)', '的 (de)'], correctIndex: 0, explanation: '了 after the verb marks a completed event.' },
        { id: 'za4', prompt: 'Which tone is 妈 (mā — mother)?', options: ['1st (high flat)', '2nd (rising)', '3rd (low dipping)', '4th (sharp falling)'], correctIndex: 0, explanation: 'The macron (ā) marks the 1st high flat tone.' }
      ]
    }
  ],
  shadowing: [
    { id: 'zh-sh-1', level: 'A1', text: '你好！请问，我要一杯热咖啡。', pinyin: 'Nǐ hǎo! Qǐngwèn, wǒ yào yì bēi rè kāfēi.', english: 'Hello! Excuse me, I would like a cup of hot coffee.', focus: '3rd-tone sandhi (ní hǎo) & 1st tone (kāfēi)' },
    { id: 'zh-sh-2', level: 'A1', text: '请说慢一点，我正在学中文。', pinyin: 'Qǐng shuō màn yìdiǎn, wǒ zhèngzài xué Zhōngwén.', english: 'Please speak a little slower, I am learning Chinese.', focus: '4th-tone drop (màn, zhèngzài) & 2nd-tone rise (xué)' },
    { id: 'zh-sh-3', level: 'A1', text: '这个菜真好吃，谢谢你！', pinyin: 'Zhège cài zhēn hǎochī, xièxie nǐ!', english: 'This dish is really delicious, thank you!', focus: 'Natural tone contrasts & neutral tone' }
  ],
  roleplays: [
    {
      id: 'zh-rp-1', level: 'A1', title: 'Ordering Tea & Coffee in Shanghai', setting: 'Ordering at a calm modern tea house.', partnerRole: 'Barista',
      turns: [
        {
          id: 't1', partnerLine: '你好！欢迎光临，今天想喝点什么？', partnerPinyin: 'Nǐ hǎo! Huānyíng guānglín, jīntiān xiǎng hē diǎn shénme?', partnerEnglish: 'Hello! Welcome, what would you like to drink today?',
          userPrompt: 'Greet them and ask for one cup of hot green tea or coffee.',
          hints: ['你好！我要一杯热绿茶 / 热咖啡。'],
          quickReplies: ['你好！请问，我要一杯热咖啡，谢谢。'],
          modelAnswer: '你好！我要一杯热绿茶，少糖，谢谢。',
          modelPinyin: 'Nǐ hǎo! Wǒ yào yì bēi rè lǜchá, shǎo táng, xièxie.',
          modelEnglish: 'Hello! I would like a cup of hot green tea, less sugar, thank you.'
        }
      ]
    }
  ]
};

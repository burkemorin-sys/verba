import type { FoundationsDay, FoundationsChartForm } from './foundations';

const zf = (stem: string, end: string, speak?: string): FoundationsChartForm => ({ stem, end, speak: speak ?? stem + end });

export const ZH_DAYS: FoundationsDay[] = [
  {
    day: 1,
    shortTitle: 'Tones & Hello',
    title: 'Greetings, Pronouns & the 4 Tones',
    subtitle: 'Your first polite phrases, core pronouns, and Mandarin’s four pitch contours.',
    words: [
      { target: '你好', english: 'hello', note: 'nǐ hǎo · spoken ní hǎo' },
      { target: '您好', english: 'hello (polite)', note: 'nín hǎo · respectful' },
      { target: '早上好', english: 'good morning', note: 'zǎoshang hǎo' },
      { target: '晚上好', english: 'good evening', note: 'wǎnshang hǎo' },
      { target: '再见', english: 'goodbye', note: 'zàijiàn · lit. see again' },
      { target: '谢谢', english: 'thank you', note: 'xièxie' },
      { target: '不客气', english: "you're welcome", note: 'bú kèqi' },
      { target: '请', english: 'please', note: 'qǐng' },
      { target: '对不起', english: 'sorry', note: 'duìbuqǐ' },
      { target: '没关系', english: 'no problem / never mind', note: 'méi guānxi' },
      { target: '请问', english: 'excuse me (to ask)', note: 'qǐngwèn' },
      { target: '是', english: 'yes / to be', note: 'shì' },
      { target: '不是', english: 'no / is not', note: 'bú shì' },
      { target: '我', english: 'I / me', note: 'wǒ' },
      { target: '你', english: 'you', note: 'nǐ' },
      { target: '他', english: 'he / him', note: 'tā' },
      { target: '她', english: 'she / her', note: 'tā' },
      { target: '我们', english: 'we / us', note: 'wǒmen' },
      { target: '你们', english: 'you (plural)', note: 'nǐmen' },
      { target: '他们', english: 'they / them', note: 'tāmen' }
    ],
    chart: {
      title: 'The 4 Tones + Neutral Tone',
      subtitle: 'Pitch changes meaning completely. Tap each syllable to hear the contour.',
      columns: [
        { label: 'Example', model: 'ma' },
        { label: 'Contour', model: 'Pitch' }
      ],
      rows: [
        { person: '1st tone (¯)', personNote: 'High & flat', forms: [zf('mā ', '妈', '妈'), zf('mother', ' · 5-5')] },
        { person: '2nd tone (ˊ)', personNote: 'Rising sharply', forms: [zf('má ', '麻', '麻'), zf('hemp', ' · 3-5')] },
        { person: '3rd tone (ˇ)', personNote: 'Low & dipping', forms: [zf('mǎ ', '马', '马'), zf('horse', ' · 2-1-4')] },
        { person: '4th tone (ˋ)', personNote: 'Sharp falling', forms: [zf('mà ', '骂', '骂'), zf('scold', ' · 5-1')] },
        { person: 'Neutral (·)', personNote: 'Light & short', forms: [zf('ma ', '吗', '吗'), zf('question', ' · soft')] }
      ]
    },
    verbCheck: [
      { prompt: 'Which tone is high and flat like holding a singing note?', options: ['1st tone (mā)', '2nd tone (má)', '3rd tone (mǎ)', '4th tone (mà)'], correctIndex: 0, explanation: '1st tone (¯) stays high and flat.' },
      { prompt: 'How do you say "thank you" in Mandarin?', options: ['再见 (zàijiàn)', '谢谢 (xièxie)', '你好 (nǐ hǎo)', '请问 (qǐngwèn)'], correctIndex: 1, explanation: '谢谢 (xièxie) means thank you.' },
      { prompt: 'What is the plural suffix added to 我, 你, 他?', options: ['吗 (ma)', '的 (de)', '们 (men)', '了 (le)'], correctIndex: 2, explanation: 'Adding 们 makes pronouns plural: 我们, 你们, 他们.' },
      { prompt: 'Which phrase means "you are welcome"?', options: ['对不起', '早上好', '不客气', '不是'], correctIndex: 2, explanation: '不客气 (bú kèqi) = literally "don’t stand on ceremony."' }
    ]
  },
  {
    day: 2,
    shortTitle: 'Numbers & Basics',
    title: 'Numbers 0–100 & Everyday Nouns',
    subtitle: 'Count effortlessly, tell ages and prices, and use the core measure word 个.',
    extraStrip: {
      label: 'Numbers 0–10, 100',
      items: [
        { target: '零', english: '0' },
        { target: '一', english: '1' },
        { target: '二', english: '2' },
        { target: '三', english: '3' },
        { target: '四', english: '4' },
        { target: '五', english: '5' },
        { target: '六', english: '6' },
        { target: '七', english: '7' },
        { target: '八', english: '8' },
        { target: '九', english: '9' },
        { target: '十', english: '10' },
        { target: '百', english: '100' }
      ]
    },
    words: [
      { target: '人', english: 'person', note: 'rén' },
      { target: '朋友', english: 'friend', note: 'péngyou' },
      { target: '家人', english: 'family', note: 'jiārén' },
      { target: '名字', english: 'name', note: 'míngzi' },
      { target: '老师', english: 'teacher', note: 'lǎoshī' },
      { target: '学生', english: 'student', note: 'xuésheng' },
      { target: '医生', english: 'doctor', note: 'yīshēng' },
      { target: '中国', english: 'China', note: 'Zhōngguó' },
      { target: '美国', english: 'United States', note: 'Měiguó' },
      { target: '中文', english: 'Chinese language', note: 'Zhōngwén' },
      { target: '英语', english: 'English language', note: 'Yīngyǔ' },
      { target: '个', english: 'general measure word', note: 'gè' },
      { target: '两', english: 'two (before classifier)', note: 'liǎng' },
      { target: '有', english: 'to have / there is', note: 'yǒu' },
      { target: '没有', english: 'do not have', note: 'méiyǒu' },
      { target: '很多', english: 'many / a lot', note: 'hěn duō' },
      { target: '少', english: 'few / little', note: 'shǎo' },
      { target: '钱', english: 'money', note: 'qián' }
    ],
    chart: {
      title: 'Pinyin Tricky Initials',
      subtitle: 'Six letters whose Mandarin sound differs sharply from English.',
      columns: [
        { label: 'Sound', model: 'Pinyin' },
        { label: 'Example', model: 'Tap to hear' }
      ],
      rows: [
        { person: 'q', personNote: 'ch + smile', forms: [zf('qī ', '七', '七'), zf('seven', '')] },
        { person: 'x', personNote: 'sh + smile', forms: [zf('xiè ', '谢', '谢'), zf('thank', '')] },
        { person: 'j', personNote: 'j + smile', forms: [zf('jiā ', '家', '家'), zf('home', '')] },
        { person: 'zh', personNote: 'retroflex j', forms: [zf('Zhōng ', '中', '中'), zf('middle', '')] },
        { person: 'c', personNote: 'ts like "cats"', forms: [zf('cài ', '菜', '菜'), zf('dish', '')] },
        { person: 'r', personNote: 'curled tongue r', forms: [zf('rén ', '人', '人'), zf('person', '')] }
      ]
    },
    verbCheck: [
      { prompt: 'How do you say "two friends" with the measure word 个?', options: ['二个朋友', '两个朋友', '二朋友', '两朋友'], correctIndex: 1, explanation: 'Use 两 (liǎng) before measure words: 两个朋友.' },
      { prompt: 'How do you negate 有 (to have)?', options: ['不有', '没有', '不是有', '无有'], correctIndex: 1, explanation: '有 is ALWAYS negated with 没: 没有 (méiyǒu).' },
      { prompt: 'What number is 八 (bā)?', options: ['6', '7', '8', '9'], correctIndex: 2, explanation: '八 = 8.' },
      { prompt: 'How do you say "teacher"?', options: ['学生', '医生', '老师', '朋友'], correctIndex: 2, explanation: '老师 (lǎoshī) = teacher.' }
    ]
  },
  {
    day: 3,
    shortTitle: 'Questions',
    title: 'Questions & Core Locations',
    subtitle: 'Ask who, what, where, when, why, and how much — right in natural word order.',
    words: [
      { target: '什么', english: 'what', note: 'shénme' },
      { target: '谁', english: 'who', note: 'shéi / shuí' },
      { target: '哪儿', english: 'where', note: 'nǎr' },
      { target: '哪里', english: 'where (polite / standard)', note: 'nǎlǐ' },
      { target: '什么时候', english: 'when', note: 'shénme shíhou' },
      { target: '为什么', english: 'why', note: 'wèishénme' },
      { target: '怎么', english: 'how', note: 'zěnme' },
      { target: '多少钱', english: 'how much money', note: 'duōshao qián' },
      { target: '几', english: 'how many (under 10)', note: 'jǐ' },
      { target: '吗', english: 'yes/no question particle', note: 'ma' },
      { target: '呢', english: 'and you? / what about?', note: 'ne' },
      { target: '这', english: 'this', note: 'zhè' },
      { target: '那', english: 'that', note: 'nà' },
      { target: '这里', english: 'here', note: 'zhèlǐ' },
      { target: '那里', english: 'there', note: 'nàlǐ' },
      { target: '在', english: 'to be at / in', note: 'zài' },
      { target: '去', english: 'to go', note: 'qù' },
      { target: '来', english: 'to come', note: 'lái' }
    ],
    chart: {
      title: 'Question Words Stay In Place',
      subtitle: 'Do not scramble word order — replace the unknown answer with the question word.',
      columns: [
        { label: 'Statement', model: 'Answer' },
        { label: 'Question', model: 'Tap to hear' }
      ],
      rows: [
        { person: 'What', personNote: '什么', forms: [zf('你喝茶。', '', '你喝茶。'), zf('你喝|什么|？', '', '你喝什么？')] },
        { person: 'Who', personNote: '谁', forms: [zf('他是老师。', '', '他是老师。'), zf('他是|谁|？', '', '他是谁？')] },
        { person: 'Where', personNote: '哪儿', forms: [zf('我在北京。', '', '我在北京。'), zf('你在|哪儿|？', '', '你在哪儿？')] },
        { person: 'When', personNote: '什么时候', forms: [zf('我明天去。', '', '我明天去。'), zf('你|什么时候|去？', '', '你什么时候去？')] }
      ]
    },
    verbCheck: [
      { prompt: 'Which question means "Where are you?"', options: ['你是谁？', '你在哪儿？', '你叫什么？', '你去吗？'], correctIndex: 1, explanation: '哪儿 (nǎr) means where.' },
      { prompt: 'How do you ask "How much does it cost?"', options: ['几岁？', '什么时候？', '多少钱？', '为什么？'], correctIndex: 2, explanation: '多少钱 (duōshao qián) = how much money.' },
      { prompt: 'Where does 吗 go in a yes/no question?', options: ['Start of sentence', 'Before the verb', 'After the subject', 'End of sentence'], correctIndex: 3, explanation: '吗 always attaches to the very end.' },
      { prompt: 'What does 呢 mean in "我很好，你呢？"?', options: ['never', 'and you?', 'always', 'yesterday'], correctIndex: 1, explanation: '呢 bounces a question back: "and you?"' }
    ]
  },
  {
    day: 4,
    shortTitle: 'Time & Days',
    title: 'Time Words, Days & Daily Rhythm',
    subtitle: 'Talk about yesterday, today, tomorrow, clock times, and everyday routines.',
    words: [
      { target: '今天', english: 'today', note: 'jīntiān' },
      { target: '明天', english: 'tomorrow', note: 'míngtiān' },
      { target: '昨天', english: 'yesterday', note: 'zuótiān' },
      { target: '现在', english: 'now', note: 'xiànzài' },
      { target: '早上', english: 'morning', note: 'zǎoshang' },
      { target: '下午', english: 'afternoon', note: 'xiàwǔ' },
      { target: '晚上', english: 'evening / night', note: 'wǎnshang' },
      { target: '点', english: "o'clock", note: 'diǎn' },
      { target: '分', english: 'minute', note: 'fēn' },
      { target: '半', english: 'half (past)', note: 'bàn' },
      { target: '星期', english: 'week / weekday', note: 'xīngqī' },
      { target: '周末', english: 'weekend', note: 'zhōumò' },
      { target: '每天', english: 'every day', note: 'měitiān' },
      { target: '吃', english: 'to eat', note: 'chī' },
      { target: '喝', english: 'to drink', note: 'hē' },
      { target: '睡觉', english: 'to sleep', note: 'shuìjiào' },
      { target: '工作', english: 'to work', note: 'gōngzuò' },
      { target: '学习', english: 'to study', note: 'xuéxí' }
    ],
    chart: {
      title: 'Time-Before-Verb Word Order',
      subtitle: 'Put when right after (or before) the subject — never at the end.',
      columns: [
        { label: 'Phrase', model: 'Pattern' },
        { label: 'Example', model: 'Tap to hear' }
      ],
      rows: [
        { person: 'Today', personNote: '今天', forms: [zf('S + |今天| + V', ''), zf('我|今天|学习中文。', '', '我今天学习中文。')] },
        { person: 'Tomorrow', personNote: '明天', forms: [zf('S + |明天| + V', ''), zf('他|明天|去北京。', '', '他明天去北京。')] },
        { person: 'Yesterday', personNote: '昨天', forms: [zf('S + |昨天| + V', ''), zf('我|昨天|喝了茶。', '', '我昨天喝了茶。')] },
        { person: 'Clock time', personNote: '八点', forms: [zf('S + |八点| + V', ''), zf('我们|八点|吃饭。', '', '我们八点吃饭。')] }
      ]
    },
    verbCheck: [
      { prompt: 'Which word means "tomorrow"?', options: ['昨天', '今天', '明天', '现在'], correctIndex: 2, explanation: '明天 (míngtiān) = tomorrow.' },
      { prompt: 'How do you say "half past three"?', options: ['三点十', '三点半', '半三点', '三点零'], correctIndex: 1, explanation: '三点半 (sān diǎn bàn) = 3:30.' },
      { prompt: 'Which sentence has natural Mandarin word order?', options: ['我学习明天。', '我明天学习。', '学习我明天。', '明天学习我。'], correctIndex: 1, explanation: 'Time comes before the verb: 我明天学习。' },
      { prompt: 'What does 周末 (zhōumò) mean?', options: ['morning', 'weekday', 'weekend', 'midnight'], correctIndex: 2, explanation: '周末 = weekend.' }
    ]
  },
  {
    day: 5,
    shortTitle: 'Food & Café',
    title: 'Ordering Food, Drinks & Survival Wants',
    subtitle: 'Order confidently in restaurants, teahouses, and cafés using 要, 想, and 杯.',
    words: [
      { target: '水', english: 'water', note: 'shuǐ' },
      { target: '茶', english: 'tea', note: 'chá' },
      { target: '咖啡', english: 'coffee', note: 'kāfēi' },
      { target: '米饭', english: 'cooked rice', note: 'mǐfàn' },
      { target: '面条', english: 'noodles', note: 'miàntiáo' },
      { target: '菜单', english: 'menu', note: 'càidān' },
      { target: '杯', english: 'cup (measure word)', note: 'bēi' },
      { target: '碗', english: 'bowl (measure word)', note: 'wǎn' },
      { target: '好吃', english: 'delicious', note: 'hǎochī' },
      { target: '热', english: 'hot', note: 'rè' },
      { target: '冰', english: 'iced / cold', note: 'bīng' },
      { target: '买单', english: 'pay the bill', note: 'mǎidān' },
      { target: '要', english: 'want / would like', note: 'yào' },
      { target: '想', english: 'would like / think', note: 'xiǎng' },
      { target: '可以', english: 'may / can', note: 'kěyǐ' },
      { target: '喜欢', english: 'to like', note: 'xǐhuan' },
      { target: '买', english: 'to buy', note: 'mǎi' },
      { target: '太好了', english: 'great / wonderful', note: 'tài hǎo le' }
    ],
    chart: {
      title: 'Ordering Patterns',
      subtitle: 'Polite, natural Mandarin for cafés and restaurants.',
      columns: [
        { label: 'Intent', model: 'Function' },
        { label: 'Phrase', model: 'Tap to hear' }
      ],
      rows: [
        { person: 'Order', personNote: '我要', forms: [zf('I would like…', ''), zf('我|要|一杯热茶。', '', '我要一杯热茶。')] },
        { person: 'Menu', personNote: '可以吗', forms: [zf('May I see…', ''), zf('|可以|给我菜单吗？', '', '可以给我菜单吗？')] },
        { person: 'Praise', personNote: '真好吃', forms: [zf('So delicious!', ''), zf('这个菜真|好吃|！', '', '这个菜真好吃！')] },
        { person: 'Check', personNote: '买单', forms: [zf('Check please!', ''), zf('服务员，|买单|。', '', '服务员，买单。')] }
      ]
    },
    verbCheck: [
      { prompt: 'Which measure word goes with tea or coffee?', options: ['本 (běn)', '张 (zhāng)', '杯 (bēi)', '辆 (liàng)'], correctIndex: 2, explanation: '杯 (bēi) is for cups and glasses.' },
      { prompt: 'How do you ask for the bill?', options: ['菜单', '买单', '好吃', '谢谢'], correctIndex: 1, explanation: '买单 (mǎidān) means to pay the bill.' },
      { prompt: 'What does 一碗面条 mean?', options: ['one cup of tea', 'one bowl of noodles', 'one plate of rice', 'one bottle of water'], correctIndex: 1, explanation: '碗 = bowl, 面条 = noodles.' },
      { prompt: 'How do you say "delicious"?', options: ['很好看', '很好吃', '很便宜', '很高兴'], correctIndex: 1, explanation: '好吃 (hǎochī) = delicious.' }
    ]
  },
  {
    day: 6,
    shortTitle: 'Descriptions',
    title: 'Everyday Adjectives & Linking with 很',
    subtitle: 'Describe people, prices, weather, and places — without wrongly inserting 是.',
    words: [
      { target: '大', english: 'big', note: 'dà' },
      { target: '小', english: 'small', note: 'xiǎo' },
      { target: '多', english: 'many / much', note: 'duō' },
      { target: '贵', english: 'expensive', note: 'guì' },
      { target: '便宜', english: 'cheap / affordable', note: 'piányi' },
      { target: '快', english: 'fast', note: 'kuài' },
      { target: '慢', english: 'slow', note: 'màn' },
      { target: '新', english: 'new', note: 'xīn' },
      { target: '好', english: 'good', note: 'hǎo' },
      { target: '坏', english: 'bad', note: 'huài' },
      { target: '高兴', english: 'happy / glad', note: 'gāoxìng' },
      { target: '累', english: 'tired', note: 'lèi' },
      { target: '忙', english: 'busy', note: 'máng' },
      { target: '冷', english: 'cold', note: 'lěng' },
      { target: '很', english: 'very (natural linker)', note: 'hěn' },
      { target: '太', english: 'too / extremely', note: 'tài' },
      { target: '一点儿', english: 'a little bit', note: 'yìdiǎnr' },
      { target: '非常', english: 'extremely / very', note: 'fēicháng' }
    ],
    chart: {
      title: 'Subject + 很 + Adjective',
      subtitle: 'Adjectives act like verbs in Mandarin — link them with 很, not 是.',
      columns: [
        { label: 'Positive', model: '很' },
        { label: 'Negative', model: '不' }
      ],
      rows: [
        { person: 'Busy', personNote: '忙', forms: [zf('我|很|忙。', '', '我很忙。'), zf('我|不|忙。', '', '我不忙。')] },
        { person: 'Expensive', personNote: '贵', forms: [zf('这个|很|贵。', '', '这个很贵。'), zf('这个|不|贵。', '', '这个不贵。')] },
        { person: 'Cold', personNote: '冷', forms: [zf('今天|很|冷。', '', '今天很冷。'), zf('今天|不|冷。', '', '今天不冷。')] },
        { person: 'Happy', personNote: '高兴', forms: [zf('我|很|高兴。', '', '我很高兴。'), zf('我|不|高兴。', '', '我不高兴。')] }
      ]
    },
    verbCheck: [
      { prompt: 'How do you say "I am very busy"?', options: ['我是很忙。', '我很忙。', '我忙是。', '我有忙。'], correctIndex: 1, explanation: 'Never put 是 before a simple adjective; use Subject + 很 + Adj.' },
      { prompt: 'What is the opposite of 贵 (expensive)?', options: ['慢', '冷', '便宜', '累'], correctIndex: 2, explanation: '便宜 (piányi) = cheap / inexpensive.' },
      { prompt: 'How do you say "a little cold"?', options: ['一点儿冷', '冷太了', '不冷了', '非常冷'], correctIndex: 0, explanation: '一点儿 (yìdiǎnr) = a little bit.' },
      { prompt: 'Which word means "tired"?', options: ['快', '忙', '累', '新'], correctIndex: 2, explanation: '累 (lèi) = tired.' }
    ]
  },
  {
    day: 7,
    shortTitle: 'Aspect Recap',
    title: 'Putting It All Together: Aspect & Flow',
    subtitle: 'Combine pronouns, time, measure words, and 在/了/过 to build real Mandarin sentences.',
    words: [
      { target: '了', english: 'completed action marker', note: 'le' },
      { target: '过', english: 'past experience marker', note: 'guo' },
      { target: '着', english: 'ongoing state marker', note: 'zhe' },
      { target: '正在', english: 'right now (-ing)', note: 'zhèngzài' },
      { target: '的', english: 'possessive / modifier', note: 'de' },
      { target: '会', english: 'know how to / will', note: 'huì' },
      { target: '能', english: 'can / be able', note: 'néng' },
      { target: '说', english: 'to speak / say', note: 'shuō' },
      { target: '听', english: 'to listen / hear', note: 'tīng' },
      { target: '看', english: 'to look / read / watch', note: 'kàn' },
      { target: '写', english: 'to write', note: 'xiě' },
      { target: '知道', english: 'to know (a fact)', note: 'zhīdào' },
      { target: '认识', english: 'to know (a person)', note: 'rènshi' },
      { target: '觉得', english: 'to feel / think', note: 'juéde' },
      { target: '帮助', english: 'to help', note: 'bāngzhù' },
      { target: '加油', english: 'keep going! / you got this!', note: 'jiāyóu' }
    ],
    chart: {
      title: 'One Verb, Three Time Frames',
      subtitle: 'Watch how 去 (to go) never changes spelling.',
      columns: [
        { label: 'Aspect', model: 'Marker' },
        { label: 'Sentence', model: 'Tap to hear' }
      ],
      rows: [
        { person: 'Ongoing', personNote: '在', forms: [zf('right now', ''), zf('我|在|去机场的路上。', '', '我在去机场的路上。')] },
        { person: 'Completed', personNote: '了', forms: [zf('finished', ''), zf('我昨天去|了|上海。', '', '我昨天去了上海。')] },
        { person: 'Experienced', personNote: '过', forms: [zf('have ever', ''), zf('我去|过|北京。', '', '我去过北京。')] },
        { person: 'Future', personNote: '会 / 要', forms: [zf('will / plan', ''), zf('我明天|要|去长城。', '', '我明天要去长城。')] }
      ]
    },
    verbCheck: [
      { prompt: 'Day 1 recap — "hello" (respectful) is:', options: ['您好', '再见', '谢谢', '请问'], correctIndex: 0, explanation: '您好 (nín hǎo) uses the polite pronoun 您.' },
      { prompt: 'Day 2 recap — "two books" uses:', options: ['二本书', '两本书', '两个书', '二个书'], correctIndex: 1, explanation: '两 (liǎng) + 本 (books measure word).' },
      { prompt: 'Day 3 recap — "who is he?" is:', options: ['他在哪儿？', '他是什么？', '他是谁？', '他去吗？'], correctIndex: 2, explanation: '谁 (shéi) = who.' },
      { prompt: 'Day 4–5 recap — "I bought a cup of tea":', options: ['我买一杯茶。', '我买了一杯茶。', '我买过一杯茶。', '我在买一杯茶。'], correctIndex: 1, explanation: '了 after the verb marks a completed past action.' },
      { prompt: 'Day 6–7 recap — "I have been to Xi’an":', options: ['我去西安了。', '我在去西安。', '我去过西安。', '我会去西安。'], correctIndex: 2, explanation: 'Verb + 过 expresses past life experience.' }
    ]
  }
];

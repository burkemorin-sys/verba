import type { VerbRulesPack } from './verbRules';

const zf = (spec: string, say?: string) => {
  const parts = spec.split('|');
  return { parts, say: say ?? parts.join('') };
};

export const zhVerbRules: VerbRulesPack = {
  lang: 'zh',
  title: 'Mandarin Rules & Charts',
  dialectSummary: {
    'zh-CN': 'Mainland Mandarin (Simplified characters, Putonghua). Verbs never change for person or tense — aspect particles, modal verbs, and context do all the work.'
  },
  tenses: [
    {
      id: 'aspect',
      label: 'Aspect Particles',
      pill: '了 · 过 · 着 · 在',
      intro: {
        all: 'Instead of verb conjugation, Mandarin places compact aspect markers right after (or before) the verb to show whether an action is completed, experienced, ongoing, or in progress.'
      },
      columns: [
        { label: 'Pattern', model: 'Structure' },
        { label: 'Example', model: 'Tap to hear' },
        { label: 'Meaning', model: 'Nuance' }
      ],
      rows: [
        {
          person: '了 (le)',
          personNote: 'Completed / change',
          forms: [
            zf('Verb + |了| + Obj', '了'),
            zf('我买|了|两杯茶。', '我买了两杯茶。'),
            zf('I bought two cups of tea.', '我买了两杯茶。')
          ]
        },
        {
          person: '过 (guo)',
          personNote: 'Past experience',
          forms: [
            zf('Verb + |过| + Obj', '过'),
            zf('我去|过|北京。', '我去过北京。'),
            zf('I have been to Beijing.', '我去过北京。')
          ]
        },
        {
          person: '着 (zhe)',
          personNote: 'Continuous state',
          forms: [
            zf('Verb + |着| + Obj', '着'),
            zf('门开|着|呢。', '门开着呢。'),
            zf('The door is standing open.', '门开着呢。')
          ]
        },
        {
          person: '在 / 正在',
          personNote: 'Right now (-ing)',
          forms: [
            zf('|正在| + Verb', '正在'),
            zf('我|在|看书。', '我在看书。'),
            zf('I am reading right now.', '我在看书。')
          ]
        },
        {
          person: '没 + V',
          personNote: 'Negate past',
          forms: [
            zf('|没| + Verb (drop 了)', '没'),
            zf('我|没|去北京。', '我没去北京。'),
            zf('I did not go to Beijing.', '我没去北京。')
          ]
        }
      ],
      notes: [
        { all: 'Never combine 没 (méi) with 了 (le) for a simple past negation: say 我没买 (not 我没买了). Keep 没 + V + 过 for "have never done": 我没去过.' },
        { all: 'Sentence-final 了 signals a new state or change of situation: 下雨了 (it started raining), 我懂了 (now I understand!).' }
      ]
    },
    {
      id: 'modals',
      label: 'Modals',
      pill: '会 · 要 · 能 · 可以',
      intro: {
        all: 'Modal verbs sit directly before the main verb and never conjugate. Choosing between 会, 能, and 可以 depends on whether you mean learned skill, physical ability, or permission.'
      },
      columns: [
        { label: 'Modal', model: 'Pinyin' },
        { label: 'Example', model: 'Tap to hear' },
        { label: 'Negation', model: 'Not…' }
      ],
      rows: [
        {
          person: '会',
          personNote: 'Learned skill / will',
          forms: [
            zf('|会| (huì)', '会'),
            zf('我|会|说中文。', '我会说中文。'),
            zf('|不会|', '不会')
          ]
        },
        {
          person: '要',
          personNote: 'Want / be going to',
          forms: [
            zf('|要| (yào)', '要'),
            zf('我|要|一杯茶。', '我要一杯茶。'),
            zf('|不要 / 不想|', '不要')
          ]
        },
        {
          person: '想',
          personNote: 'Would like / wish',
          forms: [
            zf('|想| (xiǎng)', '想'),
            zf('我|想|去上海。', '我想去上海。'),
            zf('|不想|', '不想')
          ]
        },
        {
          person: '能',
          personNote: 'Can / physically able',
          forms: [
            zf('|能| (néng)', '能'),
            zf('今天我|能|来。', '今天我能来。'),
            zf('|不能|', '不能')
          ]
        },
        {
          person: '可以',
          personNote: 'May / permitted',
          forms: [
            zf('|可以| (kěyǐ)', '可以'),
            zf('|可以|坐这里吗？', '可以坐这里吗？'),
            zf('|不可以 / 不能|', '不可以')
          ]
        }
      ],
      notes: [
        { all: '想 (xiǎng) is softer and more polite than 要 (yào) when stating desires. For polite refusal ("needn’t"), use 不用 (búyòng).' },
        { all: '会 also marks likely future events: 明天会下雨 (it will probably rain tomorrow).' }
      ]
    },
    {
      id: 'babei',
      label: '把 & 被',
      pill: 'Disposal & Passive',
      intro: {
        all: '把 (bǎ) highlights what happens to a specific object (disposal). 被 (bèi) marks passive voice, especially for unexpected or completed events.'
      },
      columns: [
        { label: 'Structure', model: 'Word order' },
        { label: 'Example', model: 'Tap to hear' },
        { label: 'Translation', model: 'Meaning' }
      ],
      rows: [
        {
          person: '把 (bǎ)',
          personNote: 'Object-first disposal',
          forms: [
            zf('S + |把| + O + V + result', '把'),
            zf('请|把|门关上。', '请把门关上。'),
            zf('Please close the door.', '请把门关上。')
          ]
        },
        {
          person: '把 + 放',
          personNote: 'Put somewhere',
          forms: [
            zf('S + |把| + O + 放 + place', '放'),
            zf('我|把|书放在桌子上。', '我把书放在桌子上。'),
            zf('I put the book on the table.', '我把书放在桌子上。')
          ]
        },
        {
          person: '被 (bèi)',
          personNote: 'Passive with agent',
          forms: [
            zf('O + |被| + Agent + V + result', '被'),
            zf('蛋糕|被|弟弟吃掉了。', '蛋糕被弟弟吃掉了。'),
            zf('The cake was eaten by my brother.', '蛋糕被弟弟吃掉了。')
          ]
        },
        {
          person: '被 (no agent)',
          personNote: 'Agent omitted',
          forms: [
            zf('O + |被| + V + result', '被'),
            zf('我的手机|被|偷了。', '我的手机被偷了。'),
            zf('My phone was stolen.', '我的手机被偷了。')
          ]
        }
      ],
      notes: [
        { all: 'A 把 sentence must end with a result, direction, 了, or complement — you cannot leave a bare verb at the end (say 把水喝完, not 把水喝).' }
      ]
    },
    {
      id: 'dedede',
      label: '的 · 得 · 地',
      pill: 'Three "de" particles',
      intro: {
        all: 'All three are pronounced neutral "de", yet each plays a distinct grammatical role in written Mandarin.'
      },
      columns: [
        { label: 'Particle', model: 'Role' },
        { label: 'Pattern', model: 'Formula' },
        { label: 'Example', model: 'Tap to hear' }
      ],
      rows: [
        {
          person: '的 (de)',
          personNote: 'Possession / adjective',
          forms: [
            zf('Modifies |noun|', '的'),
            zf('Adj / N + |的| + Noun', '我的书'),
            zf('一本很有趣|的|书', '一本很有趣的书')
          ]
        },
        {
          person: '得 (de)',
          personNote: 'Degree / result',
          forms: [
            zf('Follows |verb|', '得'),
            zf('Verb + |得| + Complement', '说得很好'),
            zf('你说中文说|得|很快。', '你说中文说得很快。')
          ]
        },
        {
          person: '地 (de)',
          personNote: 'Adverbial manner',
          forms: [
            zf('Precedes |verb|', '地'),
            zf('Adj + |地| + Verb', '慢慢地走'),
            zf('他认真|地|听老师说。', '他认真地听老师说。')
          ]
        }
      ],
      notes: [
        { all: 'Memory trick: 的 comes before a noun (white-spoon "de" for things), 地 sits before a verb (earth-ground "de" for how you act), and 得 comes after a verb (obtain "de" for how well it turned out).' }
      ]
    },
    {
      id: 'measures',
      label: 'Measure Words',
      pill: '量词 (liàngcí)',
      intro: {
        all: 'Numbers and demonstratives (这/那) require a classifier (measure word) before a noun: Number + Measure Word + Noun.'
      },
      columns: [
        { label: 'Classifier', model: 'Use for' },
        { label: 'Example', model: 'Tap to hear' },
        { label: 'Meaning', model: 'Gloss' }
      ],
      rows: [
        { person: '个 (gè)', personNote: 'General default', forms: [zf('People, things', '个'), zf('一|个|朋友', '一个朋友'), zf('one friend', '一个朋友')] },
        { person: '位 (wèi)', personNote: 'Polite people', forms: [zf('Guests, teachers', '位'), zf('两|位|医生', '两位医生'), zf('two doctors (polite)', '两位医生')] },
        { person: '本 (běn)', personNote: 'Bound volumes', forms: [zf('Books, notebooks', '本'), zf('三|本|书', '三本书'), zf('three books', '三本书')] },
        { person: '张 (zhāng)', personNote: 'Flat objects', forms: [zf('Tickets, tables, paper', '张'), zf('一|张|车票', '一张车票'), zf('one train ticket', '一张车票')] },
        { person: '杯 (bēi)', personNote: 'Cups / glasses', forms: [zf('Tea, coffee, water', '杯'), zf('两|杯|热茶', '两杯热茶'), zf('two cups of hot tea', '两杯热茶')] },
        { person: '只 (zhī)', personNote: 'Animals / one of pair', forms: [zf('Cats, birds, hands', '只'), zf('一|只|熊猫', '一只熊猫'), zf('one panda', '一只熊猫')] },
        { person: '件 (jiàn)', personNote: 'Tops / matters', forms: [zf('Shirts, luggage, tasks', '件'), zf('一|件|外套', '一件外套'), zf('one jacket', '一件外套')] },
        { person: '辆 (liàng)', personNote: 'Wheeled vehicles', forms: [zf('Cars, bikes, buses', '辆'), zf('一|辆|车', '一辆车'), zf('one car', '一辆车')] },
        { person: '条 (tiáo)', personNote: 'Long narrow things', forms: [zf('Roads, rivers, fish', '条'), zf('一|条|河', '一条河'), zf('one river', '一条河')] },
        { person: '块 (kuài)', personNote: 'Pieces / yuan', forms: [zf('Cake, money (spoken)', '块'), zf('十|块|钱', '十块钱'), zf('ten yuan', '十块钱')] }
      ],
      notes: [
        { all: 'Before a measure word, use 两 (liǎng) instead of 二 (èr) for "two": 两个人, 两杯茶, 两本书.' }
      ]
    }
  ],
  rules: [
    {
      title: 'Time-Before-Place Word Order',
      body: ['Mandarin strictly follows: Subject + Time + Place + Verb + Object. Time words can also open the sentence for emphasis, but never trail at the end like English.'],
      examples: [
        { text: '我明天在家吃饭。', note: 'Wǒ míngtiān zài jiā chīfàn. — Tomorrow I will eat at home.' },
        { text: '昨天下午他在公司开会。', note: 'Zuótiān xiàwǔ tā zài gōngsī kāihuì. — Yesterday afternoon he had a meeting at the office.' }
      ]
    },
    {
      title: 'No Verb Tense — Context & Aspect Only',
      body: ['Verbs keep one form forever: 我去 (I go / went / will go). Time phrases (昨天, 现在, 明天) anchor when; particles (了, 过, 着, 在) anchor completion or flow.'],
      table: {
        headers: ['Time / Marker', 'Sentence', 'English'],
        rows: [
          ['每天', '我每天喝茶。', 'I drink tea every day.'],
          ['正在', '我正在喝茶。', 'I am drinking tea right now.'],
          ['了', '我喝了一杯茶。', 'I drank a cup of tea.'],
          ['过', '我喝过龙井茶。', 'I have tried Longjing tea before.'],
          ['明天', '我明天去喝茶。', 'I will go drink tea tomorrow.']
        ]
      }
    },
    {
      title: 'Yes/No Questions: 吗 & A-not-A',
      body: ['Add 吗 (ma) to any statement to turn it into a yes/no question, or repeat the verb/adjective positively and negatively (是不是, 去不去, 好不好). Never combine both!'],
      examples: [
        { text: '你喝咖啡吗？', note: 'Nǐ hē kāfēi ma? — Do you drink coffee?' },
        { text: '你是不是医生？', note: 'Nǐ shì bu shì yīshēng? — Are you a doctor?' }
      ]
    },
    {
      title: 'Third-Tone Sandhi & 不 / 一 Changes',
      body: ['In natural speech, two 3rd tones in a row turn the first into a 2nd tone (你好 nǐ hǎo → ní hǎo). 不 (bù) shifts to bú before a 4th tone (不是 bú shì). 一 (yī) shifts to yí before a 4th tone (一个 yí gè) and yì before tones 1–3 (一杯 yì bēi).'],
      examples: [
        { text: '你好！', note: 'Written nǐ hǎo · spoken ní hǎo.' },
        { text: '不是', note: 'Written bù shì · spoken bú shì.' },
        { text: '一个 / 一杯', note: 'yí gè (before 4th) · yì bēi (before 1st).' }
      ]
    },
    {
      title: '是 vs. 很 vs. 有',
      body: ['Use 是 (shì) to link nouns (我是医生). Link adjectives with 很 (hěn), not 是 (我很高兴 — NOT 我是高兴). Use 有 (yǒu) for "have" and "there is/are" (桌子上有一本书).']
    }
  ]
};

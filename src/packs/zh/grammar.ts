import { CEFRLevel, ConjugationConfig, GrammarDrillModule } from '../../types';

export const mandarinConjugation: ConjugationConfig = {
  supported: false,
  tenseLabels: {},
  pronounsByDialect: {
    'zh-CN': ['我', '你', '他/她', '我们', '你们', '他们']
  },
  verbs: []
};

interface RawDrill {
  id: string;
  level: CEFRLevel;
  title: string;
  subtitle: string;
  cheatTitle: string;
  points: string[];
  qs: [string, string, string[], number, string][];
}

const RAW: RawDrill[] = [
  {
    id: 'zh-g-shi-hen',
    level: 'A1',
    title: '是 vs. 很 vs. 有',
    subtitle: 'Linking nouns, describing adjectives, and expressing possession',
    cheatTitle: 'Never use 是 before a simple adjective',
    points: [
      '是 (shì) links two nouns: 我是医生。',
      '很 (hěn) links a subject to an adjective: 我很高兴。',
      '有 (yǒu) means "have" or "there is", negated with 没: 没有。',
      'Negate 是 with 不 (不是); negate adjectives with 不 (不忙).'
    ],
    qs: [
      ['Complete: 我___老师。', '我___老师。', ['是', '很', '有', '在'], 0, '是 links subject to a noun profession.'],
      ['Complete: 今天天气___冷。', '今天天气___冷。', ['是', '有', '很', '在'], 2, 'Use 很 before adjectives like 冷 (cold).'],
      ['Complete: 我___两个哥哥。', '我___两个哥哥。', ['是', '很', '有', '去'], 2, '有 expresses possession ("have").'],
      ['Negate possession: 我___现金。', '我___现金。', ['不是', '没有', '不去', '不要'], 1, 'Always negate 有 with 没 → 没有.'],
      ['Complete: 桌子上___一本书。', '桌子上___一本书。', ['是', '有', '很', '叫'], 1, 'Location + 有 expresses "there is/are".'],
      ['Pick the natural sentence:', 'Choose the correct Mandarin sentence.', ['她是很漂亮。', '她很漂亮。', '她有漂亮。', '她在漂亮。'], 1, 'Simple adjectives take 很, never 是.'],
      ['Complete: 她___我的朋友。', '她___我的朋友。', ['是', '很', '有', '在'], 0, '是 links two nouns: 她是我的朋友。'],
      ['Complete: 这个菜___好吃。', '这个菜___好吃。', ['是', '很', '有', '在'], 1, 'Use 很 before an adjective like 好吃.'],
      ['Complete: 我们___很多时间。', '我们___很多时间。', ['是', '很', '有', '去'], 2, '有 expresses possession ("have").'],
      ['Negate identity: 我___学生。', '我___学生。', ['不是', '没有', '不很', '不在'], 0, 'Negate 是 with 不 → 不是.'],
    ]
  },
  {
    id: 'zh-g-measure',
    level: 'A1',
    title: 'Measure Words (量词)',
    subtitle: 'Counting people, books, drinks, tickets, animals, and clothes',
    cheatTitle: 'Number + Measure Word + Noun',
    points: [
      '个 (gè) general · 位 (wèi) polite people · 本 (běn) books.',
      '杯 (bēi) cups · 张 (zhāng) flat things · 只 (zhī) animals.',
      '件 (jiàn) clothing/matters · 辆 (liàng) vehicles · 条 (tiáo) long narrow things.',
      'Use 两 (liǎng), NOT 二 (èr), before measure words for "two".'
    ],
    qs: [
      ['Pick the measure word: 三___书', '三___书', ['个', '本', '杯', '辆'], 1, '本 is used for bound books and magazines.'],
      ['Pick the measure word: 两___热咖啡', '两___热咖啡', ['杯', '张', '条', '只'], 0, '杯 is used for cups and glasses.'],
      ['Pick the measure word: 一___火车票', '一___火车票', ['本', '张', '件', '碗'], 1, '张 is used for flat objects like tickets and paper.'],
      ['Pick the measure word: 一___熊猫', '一___熊猫', ['辆', '本', '只', '条'], 2, '只 is used for many animals including pandas and cats.'],
      ['Pick the measure word: 两___外套', '两___外套', ['件', '杯', '张', '条'], 0, '件 is used for tops, coats, and luggage.'],
      ['Say "two people" naturally:', 'Two people =', ['二个人', '两个人', '二位人', '两本'], 1, 'Use 两 before measure words: 两个人.'],
      ['Pick the measure word: 一___猫', '一___猫', ['只', '本', '张', '杯'], 0, '只 is the measure word for many animals.'],
      ['Pick the measure word: 三___椅子', '三___椅子', ['把', '条', '杯', '本'], 0, '把 is used for chairs and objects with handles.'],
      ['Pick the measure word: 一___河', '一___河', ['条', '张', '杯', '只'], 0, '条 is used for long, narrow things like rivers.'],
      ['Pick the measure word: 两___飞机', '两___飞机', ['架', '本', '杯', '张'], 0, '架 is the measure word for airplanes.'],
    ]
  },
  {
    id: 'zh-g-questions',
    level: 'A2',
    title: 'Questions: 吗, 呢 & A-not-A',
    subtitle: 'Forming yes/no, follow-up, and question-word sentences naturally',
    cheatTitle: 'Keep Mandarin word order flat',
    points: [
      'Statement + 吗 = yes/no question (never use 吗 with question words).',
      'A-not-A (是不是, 去不去, 好不好) also asks yes/no — never add 吗!',
      'Topic + 呢 = "What about…?" / "Where is…?"',
      '谁, 什么, 哪儿, 什么时候 stay where the answer would go.'
    ],
    qs: [
      ['Pick the correct yes/no question:', 'Do you speak Chinese?', ['你说中文吗？', '你什么说中文？', '你呢说中文？', '你说吗中文？'], 0, '吗 attaches to the end of the statement.'],
      ['Which question is grammatical?', 'Are you going tomorrow?', ['你明天去不去吗？', '你明天去不去？', '你去不明天去？', '你明天不去吗去？'], 1, 'Never combine A-not-A with 吗.'],
      ['Bounce the question back: 我很好，你___？', '我很好，你___？', ['吗', '吧', '呢', '啊'], 2, '呢 asks "and you? / how about you?"'],
      ['Ask "What are you eating?": 你在吃___？', '你在吃___？', ['谁', '哪儿', '什么', '几'], 2, '什么 replaces the object noun.'],
      ['Ask "When do we leave?": 我们___出发？', '我们___出发？', ['什么时候', '多少', '为什么', '哪里'], 0, '什么时候 means "when" and sits before the verb.'],
      ['Choose the natural suggestion: 我们一起去喝茶___！', '我们一起去喝茶___！', ['吗', '吧', '呢', '了'], 1, 'Sentence-final 吧 softens suggestions ("let’s…").'],
      ['Ask "Who is he?": 他是___？', '他是___？', ['谁', '什么', '哪儿', '几'], 0, '谁 (shéi) asks "who".'],
      ['Ask "Where is the train station?": 火车站在___？', '火车站在___？', ['哪儿', '谁', '什么', '怎么'], 0, '哪儿 (nǎr) asks "where".'],
      ['Pick the correct A-not-A question: 你___这本书？', '你___这本书？', ['喜不喜欢', '喜欢吗不', '不喜欢喜', '喜欢不吗'], 0, 'A-not-A repeats the verb around 不: 喜不喜欢.'],
      ['Soften a guess ("…, right?"): 他是老师___？', '他是老师___？', ['吧', '吗', '呢', '了'], 0, '吧 turns a statement into a gentle guess.'],
    ]
  },
  {
    id: 'zh-g-aspect',
    level: 'A2',
    title: 'Aspect: 了, 过, 着 & 在',
    subtitle: 'Mastering time and flow without verb conjugation',
    cheatTitle: 'Four tiny markers express every nuance',
    points: [
      '在 / 正在 + V = happening right now ("am -ing").',
      'V + 了 = completed action; sentence-final 了 = change of state.',
      'V + 过 = past life experience ("have ever").',
      'V + 着 = continuous state (开着 = open, 穿着 = wearing).',
      'Negate past with 没 + V (drop 了).'
    ],
    qs: [
      ['I am reading right now: 我___看书。', '我___看书。', ['了', '过', '在', '着'], 2, '在 before a verb marks progressive action.'],
      ['I bought two books: 我买___两本书。', '我买___两本书。', ['在', '了', '过', '着'], 1, 'Verb + 了 marks completion.'],
      ['I have been to Shanghai: 我去___上海。', '我去___上海。', ['着', '在', '过', '吗'], 2, 'Verb + 过 marks past life experience.'],
      ['The door is open: 门开___。', '门开___。', ['着', '过', '在', '吗'], 0, 'Verb + 着 marks a continuous resulting state.'],
      ['I did NOT buy it: 我___买。', '我___买。', ['不买了', '没买', '没买了', '在买'], 1, 'Simple past negation uses 没 and drops 了.'],
      ['It started raining! (change of state)', 'It started raining!', ['下雨了。', '下雨过。', '下雨着。', '下雨吗。'], 0, 'Sentence-final 了 signals a new state.'],
      ['She is wearing a red coat (ongoing state): 她穿___一件红外套。', '她穿___一件红外套。', ['着', '过', '在', '吗'], 0, '着 marks a continuing state: 穿着.'],
      ['We are eating right now: 我们___吃饭。', '我们___吃饭。', ['在', '了', '过', '着'], 0, '在 before the verb marks an action in progress.'],
      ['Have you ever eaten Peking duck? 你吃___北京烤鸭吗？', '你吃___北京烤鸭吗？', ['过', '了', '着', '在'], 0, '过 marks a past experience: 吃过.'],
      ['I have never been to Japan: 我___去过日本。', '我___去过日本。', ['没', '不', '别', '在'], 0, 'Negate experience 过 with 没: 没去过.'],
    ]
  },
  {
    id: 'zh-g-dedede',
    level: 'B1',
    title: 'The Three "de": 的, 得, 地',
    subtitle: 'Separating noun modifiers, degree complements, and manner adverbs',
    cheatTitle: 'Three writings, one neutral pronunciation',
    points: [
      '的 (bái-sháo de): modifier + 的 + NOUN (我的书, 漂亮的画).',
      '地 (tǔ-yě de): adjective + 地 + VERB (慢慢地说, 认真地听).',
      '得 (shuāng-rén de): VERB + 得 + degree/result (跑得很快, 写得好).'
    ],
    qs: [
      ['他跑___非常快。', '他跑___非常快。', ['的', '得', '地', '着'], 1, 'After the verb 跑 to express degree, use 得.'],
      ['她高兴___笑了。', '她高兴___笑了。', ['的', '得', '地', '了'], 2, 'Before the verb 笑了 to describe manner, use 地.'],
      ['这是一本很有趣___书。', '这是一本很有趣___书。', ['的', '得', '地', '过'], 0, 'Before the noun 书, use 的.'],
      ['你中文说___真标准！', '你中文说___真标准！', ['的', '得', '地', '呢'], 1, 'Degree complement after 说 takes 得.'],
      ['请大家安静___坐好。', '请大家安静___坐好。', ['的', '得', '地', '把'], 2, 'Manner adverb before 坐好 takes 地.'],
      ['昨天我买___水果很甜。', '昨天我买___水果很甜。', ['的', '得', '地', '着'], 0, 'Relative clause modifying 水果 ends with 的.'],
      ['这是我___好朋友。', '这是我___好朋友。', ['的', '得', '地', '着'], 0, '的 links a possessor or modifier to a noun.'],
      ['她说___很流利。', '她说___很流利。', ['的', '得', '地', '了'], 1, '得 follows a verb and introduces a complement of degree.'],
      ['请慢慢___说。', '请慢慢___说。', ['的', '得', '地', '把'], 2, '地 turns an adjective into an adverb before a verb.'],
      ['这是老师___办公室。', '这是老师___办公室。', ['的', '得', '地', '过'], 0, '的 marks possession: 老师的办公室.'],
    ]
  },
  {
    id: 'zh-g-modals',
    level: 'B1',
    title: 'Modal Verbs: 会, 能, 可以, 要, 想',
    subtitle: 'Distinguishing learned skill, ability, permission, and desire',
    cheatTitle: 'Pick the modal that matches the nuance',
    points: [
      '会 (huì): learned skill ("know how to") or likely future.',
      '能 (néng): physical ability or circumstantial possibility.',
      '可以 (kěyǐ): permission ("may / allowed to").',
      '想 (xiǎng): polite wish ("would like"); 要 (yào): firm want / plan.'
    ],
    qs: [
      ['I know how to swim (learned skill): 我___游泳。', '我___游泳。', ['会', '要', '想', '得'], 0, 'Learned skills take 会.'],
      ['May I sit here? 我___坐这儿吗？', '我___坐这儿吗？', ['会', '可以', '想', '要'], 1, 'Asking permission uses 可以.'],
      ['My leg hurts, I cannot walk: 我不___走。', '我不___走。', ['会', '想', '能', '用'], 2, 'Physical/circumstantial ability uses 能.'],
      ['It will probably rain tomorrow: 明天___下雨。', '明天___下雨。', ['会', '想', '得', '爱'], 0, 'Likely future weather uses 会.'],
      ['Polite wish: 我___去成都看熊猫。', '我___去成都看熊猫。', ['想', '能', '须', '被'], 0, '想 expresses a polite desire ("would like to").'],
      ['Polite refusal ("no need"): ___客气！', '___客气！', ['不用', '不能', '不会', '不想'], 0, '不用 = no need / needn’t.'],
      ['I\'d like to drink tea: 我___喝茶。', '我___喝茶。', ['想', '会', '能', '被'], 0, '想 expresses a wish ("would like to").'],
      ['You must finish your homework: 你___做完作业。', '你___做完作业。', ['得', '会', '想', '可以'], 0, '得 (děi) means "must / have to".'],
      ['Can you come tomorrow? 你明天___来吗？', '你明天___来吗？', ['能', '想', '要', '爱'], 0, '能 asks about ability or possibility.'],
      ['Running is not allowed here: 这里___跑步。', '这里___跑步。', ['不可以', '不会', '不想', '不用'], 0, '不可以 means "not allowed".'],
    ]
  },
  {
    id: 'zh-g-babei',
    level: 'B1',
    title: 'Disposal 把 & Passive 被',
    subtitle: 'Handling object-fronting and passive events cleanly',
    cheatTitle: 'Always finish with a result or complement',
    points: [
      '把 (bǎ): S + 把 + specific O + V + result/direction/了.',
      'Never leave a bare verb at the end of a 把 sentence.',
      '被 (bèi): O + 被 + (Agent) + V + result (marks passive voice).',
      'Negation goes BEFORE 把 or 被: 没把作业做完。'
    ],
    qs: [
      ['Please finish the water: 请___水喝完。', '请___水喝完。', ['把', '被', '给', '让'], 0, 'Disposal of a specific object uses 把.'],
      ['My bike was stolen: 我的自行车___偷了。', '我的自行车___偷了。', ['把', '被', '向', '对'], 1, 'Passive voice uses 被.'],
      ['Put the keys on the desk:', 'Put the keys on the desk.', ['把钥匙放在桌子上。', '把钥匙放桌子上。', '钥匙把放在桌子上。', '放把钥匙桌子上。'], 0, 'Include 在 + location after 放.'],
      ['Where does 没 go with 把?', 'I did not finish the book.', ['我把书没看完。', '我没把书看完。', '我把没书看完。', '把书我没看完。'], 1, 'Negation precedes 把.'],
      ['The cake was eaten by my brother:', 'The cake was eaten by my brother.', ['蛋糕被弟弟吃了。', '蛋糕把弟弟吃了。', '弟弟被蛋糕吃了。', '蛋糕弟弟被吃了。'], 0, 'Patient + 被 + Agent + Verb + result.'],
      ['Which 把 sentence is valid?', 'Pick the complete 把 sentence.', ['我把苹果吃。', '我把苹果吃掉了。', '把苹果我吃。', '我吃把苹果。'], 1, '把 requires a result complement like 掉了.'],
      ['Please close the door: 请___门关上。', '请___门关上。', ['把', '被', '给', '向'], 0, '把 moves the object before the verb: 把门关上.'],
      ['The window was blown open by the wind: 窗户___风吹开了。', '窗户___风吹开了。', ['被', '把', '对', '给'], 0, '被 marks the passive: 窗户被风吹开了.'],
      ['He put the book on the shelf:', 'He put the book on the shelf.', ['他把书放在书架上。', '他被书放在书架上。', '他把书放书架。', '书他把放在书架上。'], 0, '把 + object + verb + 在 + place.'],
      ['I haven\'t finished my homework: 我___把作业写完。', '我___把作业写完。', ['没', '不', '别', '没有了'], 0, 'Negation goes before 把: 没把作业写完.'],
    ]
  },
  {
    id: 'zh-g-comp',
    level: 'B2',
    title: 'Comparisons: 比, 没有 & 一样',
    subtitle: 'Comparing qualities, distances, and degrees without "更" traps',
    cheatTitle: 'Never say 比 + 很',
    points: [
      'A + 比 + B + Adj (+ 一点儿 / 得多 / number).',
      'NEVER insert 很 or 非常 between 比 and the adjective.',
      'A + 没有 + B + (那么) + Adj = A is not as Adj as B.',
      'A + 跟/和 + B + 一样 + Adj = A is as Adj as B.'
    ],
    qs: [
      ['Beijing is colder than Shanghai:', 'Beijing is colder than Shanghai.', ['北京比上海冷得多。', '北京比上海很冷。', '北京非常比上海冷。', '北京冷比上海。'], 0, 'Use 得多 after the adjective, never 很 before it.'],
      ['He is not as tall as his brother: 他___哥哥高。', '他___哥哥高。', ['不比', '没有', '一样', '比'], 1, '没有 means "not as … as".'],
      ['This book is just as interesting as that one:', 'This book is just as interesting.', ['这本书跟那本书一样有趣。', '这本书比那本书一样有趣。', '这本书有那本书一样有趣。', '这本书很那本书一样有趣。'], 0, 'A 跟 B 一样 + Adj.'],
      ['A little bit faster: 快___', '快___', ['一点儿', '很', '非常', '真'], 0, 'Add 一点儿 after the adjective in comparisons.'],
      ['Even better with 比: 这个方案比那个___好。', '这个方案比那个___好。', ['更', '很', '太', '真'], 0, 'Use 更 (even more) — never 很 — in 比 clauses.'],
      ['In what way are two cities similar?', 'The climate is roughly the same.', ['两座城市的气候差不多。', '两座城市的气候不比。', '两座城市的气候没有。', '两座城市的气候比得多。'], 0, '差不多 means "about the same / roughly similar".'],
      ['She is a little taller than me: 她比我高___。', '她比我高___。', ['一点儿', '很', '非常', '真'], 0, '一点儿 after the adjective means "a little".'],
      ['Today is much hotter than yesterday:', 'Today is much hotter than yesterday.', ['今天比昨天热多了。', '今天比昨天很热。', '今天非常比昨天热。', '今天热比昨天。'], 0, '多了 after the adjective means "much more".'],
      ['This one is not as expensive as that one: 这个___那个贵。', '这个___那个贵。', ['没有', '不比', '一样', '比'], 0, '没有 + noun + adjective = "not as … as".'],
      ['We are the same age: 我们___大。', '我们___大。', ['一样', '比', '没有', '更'], 0, '一样 + adjective = "equally …".'],
    ]
  },
  {
    id: 'zh-g-conj',
    level: 'B2',
    title: 'Paired Connectors (关联词)',
    subtitle: 'Building complex arguments with 虽然…但是, 不仅…而且, 只要…就',
    cheatTitle: 'Mandarin pairs connectors cleanly',
    points: [
      '虽然……但是 / 尽管……还是 = although… still.',
      '不仅……而且 / 不但……而且 = not only… but also.',
      '只要……就 = as long as… then; 只有……才 = only if… then.',
      '无论……都 = no matter what… always.'
    ],
    qs: [
      ['___工作很忙，他每天还是坚持锻炼。', '___工作很忙，他每天还是坚持锻炼。', ['尽管', '只要', '既然', '除非'], 0, '尽管……还是 = even though… still.'],
      ['___提前准备，我们___能顺利完成。', '___提前准备，我们___能顺利完成。', ['只有……才', '虽然……但', '不但……而', '即使……也'], 0, '只有……才 expresses a necessary condition.'],
      ['___遇到什么困难，团队___不会放弃。', '___遇到什么困难，团队___不会放弃。', ['无论……都', '因为……所', '宁可……也', '与其……不'], 0, '无论……都 = no matter what… always.'],
      ['这家餐厅___菜好吃，___服务很周到。', '这家餐厅___菜好吃，___服务很周到。', ['不仅……而且', '虽然……但是', '即使……还是', '除非……才'], 0, '不仅……而且 adds a positive point.'],
      ['___你愿意尝试，___一定有收获。', '___你愿意尝试，___一定有收获。', ['只要……就', '只有……却', '尽管……因', '既然……难'], 0, '只要……就 = as long as… then.'],
      ['___已经决定了，我们就立刻行动吧。', '___已经决定了，我们就立刻行动吧。', ['既然', '除非', '无论', '哪怕'], 0, '既然 = since / now that (known premise).'],
      ['___下雨，我们___去公园。', '___下雨，我们___去公园。', ['即使……也', '因为……但', '只有……就', '只要……才'], 0, '即使……也 = "even if … still".'],
      ['___他很累，___他还在工作。', '___他很累，___他还在工作。', ['虽然……但是', '只要……就', '除非……才', '因为……所以'], 0, '虽然……但是 = "although … yet".'],
      ['___在家等，___出去走走。', '___在家等，___出去走走。', ['与其……不如', '虽然……但是', '不但……而且', '无论……都'], 0, '与其……不如 = "rather than …, better to …".'],
      ['___你不说，我___不知道。', '___你不说，我___不知道。', ['如果……就', '虽然……但是', '即使……也', '除非……才'], 0, '如果……就 = "if … then".'],
    ]
  },
  {
    id: 'zh-g-compl',
    level: 'C1',
    title: 'Potential Complements (V得/不+R)',
    subtitle: 'Saying whether an action can realistically be achieved',
    cheatTitle: 'Insert 得 (can) or 不 (cannot) between V and result',
    points: [
      '听得懂 (can understand listening) vs. 听不懂 (cannot).',
      '看得见 (can see) vs. 看不见 (cannot see).',
      '买得起 (can afford) vs. 买不起 (cannot afford).',
      '来得及 (can make it in time) vs. 来不及 (too late).'
    ],
    qs: [
      ['Too fast to understand by ear: 你说得太快，我___。', '你说得太快，我___。', ['听不懂', '听不完', '听不着', '听不走'], 0, '听不懂 = cannot understand spoken language.'],
      ['Too expensive to afford: 这套房子我们___。', '这套房子我们___。', ['买不起', '买不到', '买不完', '买不着'], 0, '买不起 = cannot afford.'],
      ['There is still time to catch the train: 别急，还___！', '别急，还___！', ['来得及', '来不及', '看得见', '走得动'], 0, '来得及 = can make it in time.'],
      ['So much food we cannot finish: 菜太多了，我们___。', '菜太多了，我们___。', ['吃不完', '吃不到', '吃不起', '吃不着'], 0, '吃不完 = cannot finish eating.'],
      ['Sold out — couldn’t manage to buy one:', 'Could not buy a ticket.', ['票卖光了，我买不到。', '票卖光了，我买不起。', '票卖光了，我买不完。', '票卖光了，我买不清。'], 0, '买不到 means unable to obtain/buy.'],
      ['Pick the potential question form:', 'Can you read that line?', ['那一行字你看得清吗？', '那一行字你看清得吗？', '那一行字你得看清吗？', '那一行字你看不得清？'], 0, 'V + 得 + Result + 吗 forms the question.'],
      ['The music is too loud to sleep: 音乐太吵，我___。', '音乐太吵，我___。', ['睡不着', '睡不完', '睡不起', '睡不懂'], 0, '睡不着 = cannot fall asleep.'],
      ['The blackboard is too far away to see clearly: 黑板太远，我___。', '黑板太远，我___。', ['看不清', '看不起', '看不完', '看不着'], 0, '看不清 = cannot see clearly.'],
      ['I can finish reading this book today: 这本书我今天___。', '这本书我今天___。', ['看得完', '看不完', '看不起', '看不懂'], 0, '看得完 = can finish reading.'],
      ['The suitcase is too heavy to carry: 箱子太重，我___。', '箱子太重，我___。', ['拿不动', '拿不起', '拿不完', '拿不懂'], 0, '拿不动 = cannot move/carry (too heavy).'],
    ]
  },
  {
    id: 'zh-g-chengyu',
    level: 'C1',
    title: 'Four-Character Idioms (成语)',
    subtitle: 'Using classic chéngyǔ accurately in formal and spoken discourse',
    cheatTitle: 'Compact wisdom in four characters',
    points: [
      '一举两得 — one move, two gains (two birds, one stone).',
      '半途而废 — give up halfway.',
      '循序渐进 — advance step by step in proper order.',
      '画蛇添足 — ruin something by overdoing it.'
    ],
    qs: [
      ['Learning a language requires steady progress:', 'Advance step by step.', ['循序渐进', '半途而废', '画蛇添足', '对牛弹琴'], 0, '循序渐进 means orderly, gradual progress.'],
      ['Don’t add unnecessary bells and whistles to a clean design:', 'Overdoing ruins it.', ['画蛇添足', '一举两得', '实事求是', '异口同声'], 0, '画蛇添足 = "add legs to a drawn snake."'],
      ['Everyone agreed instantly in unison:', 'Spoke with one voice.', ['异口同声', '自相矛盾', '水落石出', '胸有成竹'], 0, '异口同声 = different mouths, same voice.'],
      ['The truth finally came to light:', 'Truth revealed.', ['水落石出', '半途而废', '井底之蛙', '守株待兔'], 0, '水落石出 = when the water falls, the stones appear.'],
      ['His argument contradicts itself:', 'Self-contradictory.', ['自相矛盾', '一举两得', '胸有成竹', '实事求是'], 0, '自相矛盾 = spear vs. shield contradiction.'],
      ['She went into the presentation completely prepared and confident:', 'Well-prepared plan.', ['胸有成竹', '对牛弹琴', '画蛇添足', '井底之蛙'], 0, '胸有成竹 = bamboo already painted in mind.'],
      ['He gave up halfway and never finished the course:', 'Gave up halfway.', ['半途而废', '循序渐进', '一举两得', '水落石出'], 0, '半途而废 = to give up halfway.'],
      ['One trip solved two problems at once:', 'Two gains, one action.', ['一举两得', '画蛇添足', '井底之蛙', '对牛弹琴'], 0, '一举两得 = to achieve two things with one action.'],
      ['Explaining jazz to him is pointless; he has no interest at all:', 'Wasted effort on the wrong audience.', ['对牛弹琴', '胸有成竹', '异口同声', '实事求是'], 0, '对牛弹琴 = to play the lute to a cow; to address the wrong audience.'],
      ['He only knows his small world and has never seen the bigger picture:', 'Narrow view.', ['井底之蛙', '守株待兔', '一举两得', '自相矛盾'], 0, '井底之蛙 = a frog at the bottom of a well; a person with a narrow view.'],
    ]
  },
  {
    id: 'zh-g-register',
    level: 'C2',
    title: 'Formal Written Register (书面语)',
    subtitle: 'Switching smoothly from spoken Mandarin to editorial and academic style',
    cheatTitle: 'Prefer classical monosyllables and framing clauses',
    points: [
      'Spoken 给/用/因为/但是 → Formal 予以/加以/鉴于/然而.',
      '鉴于 (in view of), 由此可见 (hence it is clear), 毋庸置疑 (beyond doubt).',
      '以……为…… ("take X as Y") and 将 (formal equivalent of 把).',
      'Avoid stacking spoken fillers like 挺/蛮/反正 in formal essays.'
    ],
    qs: [
      ['Formal equivalent of 把 in policy texts:', '将 replaces 把.', ['将', '给', '让', '叫'], 0, 'Formal prose uses 将 (jiāng) instead of 把.'],
      ['Introduce an indisputable premise:', 'Beyond any doubt.', ['毋庸置疑的是，', '反正我觉得，', '说实话嘛，', '随便说说，'], 0, '毋庸置疑 = beyond doubt.'],
      ['Formal connector meaning "in light of / given that":', 'Given that…', ['鉴于', '管他', '要不', '顺便'], 0, '鉴于 (jiànyú) formally states a basis or context.'],
      ['Conclude logically from preceding evidence:', 'From this we can see.', ['由此可见，', '话说回来，', '说白了，', '反正呢，'], 0, '由此可见 neatly introduces an analytical conclusion.'],
      ['Formal phrasing for "give careful consideration to":', 'Consider carefully.', ['予以充分考量', '挺认真想想', '随便看一眼', '蛮值得琢磨'], 0, '予以 + formal noun is classic administrative/academic style.'],
      ['Which describes an understated, gradual cultural shift?', 'Subtle transformation.', ['潜移默化', '雷厉风行', '大刀阔斧', '立竿见影'], 0, '潜移默化 captures quiet, gradual influence.'],
      ['Formal verb meaning "to carry out / implement" a policy:', 'Implement.', ['实施', '搞一下', '弄弄', '试试看'], 0, '实施 is the formal verb for implementing policies or plans.'],
      ['Formal way to say "according to / on the basis of":', 'According to…', ['根据', '反正', '要不', '顺便'], 0, '根据 formally introduces the basis of a statement.'],
      ['Formal expression meaning "in summary / to sum up":', 'To sum up…', ['综上所述，', '说白了，', '反正吧，', '随便啦，'], 0, '综上所述 closes a formal argument with a summary.'],
      ['Formal phrasing for "to attach great importance to":', 'Attach importance to.', ['高度重视', '挺看重的', '蛮在乎', '随便看看'], 0, '高度重视 is standard formal phrasing in reports and speeches.'],
    ]
  }
];

export const mandarinGrammarDrills: GrammarDrillModule[] = RAW.map((m) => ({
  id: m.id,
  title: m.title,
  subtitle: m.subtitle,
  level: m.level,
  cheatSheet: { title: m.cheatTitle, points: m.points },
  questions: m.qs.map(([prompt, sentence, options, correctIndex, explanation], idx) => ({
    id: m.id + '-q' + (idx + 1),
    prompt,
    sentence,
    options,
    correctIndex,
    explanation
  }))
}));

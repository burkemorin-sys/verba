import { Lesson } from '../../types';
import { mkZhLesson } from './curriculumA1A2Extra';

export const zhCurriculumB1: Lesson[] = [
  mkZhLesson({
    id: 'zh-l25', unit: 'Unit 7 · Everyday Fluency (HSK 3)', level: 'B1',
    title: 'Disposal with 把 (bǎ)',
    subtitle: 'Highlight what happens to a specific object with precision',
    heading: 'S + 把 + Specific O + Verb + Result',
    body: '把 moves the object before the verb to emphasize handling, moving, or transforming it. Never leave a bare verb at the end — finish with a result (完, 掉, 好), direction (上, 进来), or 在 + place.',
    examples: [
      { target: '请你把窗户关上。', pinyin: 'Qǐng nǐ bǎ chuānghu guānshàng.', english: 'Please close the window.' },
      { target: '我把护照放在包里了。', pinyin: 'Wǒ bǎ hùzhào fàng zài bāo lǐ le.', english: 'I put my passport inside the bag.' }
    ],
    choice: { prompt: 'Which 把 sentence is grammatically complete?', options: ['我把水喝。', '我把水喝完了。', '把水我喝完。', '我喝把水完。'], correctIndex: 1, explanation: 'A 把 sentence must end with a result or complement like 完了.' },
    cloze: { sentence: '别忘了___门锁好。', translation: 'Don’t forget to lock the door.', answer: '把', hint: 'disposal marker', explanation: '把 moves 门 before 锁好.' },
    build: { english: 'Please put the book on the table.', tokens: ['请', '把书', '放在', '桌子上。'], answer: '请把书放在桌子上。', explanation: '把 + Object + 放在 + Location.' },
    speak: { target: '请你把窗户关上。', pinyin: 'Qǐng nǐ bǎ chuānghu guānshàng.', english: 'Please close the window.', explanation: 'Watch neutral hu in chuānghu.' }
  }),
  mkZhLesson({
    id: 'zh-l26', unit: 'Unit 7 · Everyday Fluency (HSK 3)', level: 'B1',
    title: 'Passive Voice with 被 (bèi)',
    subtitle: 'Report unexpected outcomes and formal passives naturally',
    heading: 'Patient + 被 + (Agent) + Verb + Result',
    body: '被 emphasizes who/what was affected. Spoken Mandarin also allows 让 or 叫 when the agent is named; 被 works with or without an explicit agent.',
    examples: [
      { target: '我的伞被风吹坏了。', pinyin: 'Wǒ de sǎn bèi fēng chuīhuài le.', english: 'My umbrella was blown broken by the wind.' },
      { target: '这本小说被翻译成十种语言。', pinyin: 'Zhè běn xiǎoshuō bèi fānyì chéng shí zhǒng yǔyán.', english: 'This novel was translated into ten languages.' }
    ],
    choice: { prompt: 'Where does 没 go in a passive sentence?', options: ['被没', '没被', '把没', '被了没'], correctIndex: 1, explanation: 'Negation always precedes 被: 没被发现.' },
    cloze: { sentence: '蛋糕___弟弟吃掉了。', translation: 'The cake was eaten by my younger brother.', answer: '被', hint: 'passive marker', explanation: '被 marks the passive patient-first structure.' },
    build: { english: 'My wallet was stolen.', tokens: ['我的', '钱包', '被', '偷了。'], answer: '我的钱包被偷了。', explanation: 'Agent can be omitted after 被.' },
    speak: { target: '我的伞被风吹坏了。', pinyin: 'Wǒ de sǎn bèi fēng chuīhuài le.', english: 'My umbrella was blown broken by the wind.', explanation: 'Sharp falling tone on bèi and huài.' }
  }),
  mkZhLesson({
    id: 'zh-l27', unit: 'Unit 7 · Everyday Fluency (HSK 3)', level: 'B1',
    title: 'The Three "de": 的, 得 & 地',
    subtitle: 'Write noun modifiers, degree complements, and adverbs accurately',
    heading: 'Before Noun (的) · Before Verb (地) · After Verb (得)',
    body: 'In speech all three sound like neutral "de", so train your eye on position: 的 precedes nouns, 地 precedes verbs (manner), 得 follows verbs (degree/result).',
    examples: [
      { target: '他认真地准备了明天的演讲。', pinyin: 'Tā rènzhēn de zhǔnbèi le míngtiān de yǎnjiǎng.', english: 'He carefully prepared tomorrow’s speech.' },
      { target: '她钢琴弹得非常动听。', pinyin: 'Tā gāngqín tán de fēicháng dòngtīng.', english: 'She plays the piano extraordinarily beautifully.' }
    ],
    choice: { prompt: 'Pick the right character: 孩子开心___跑了出去。', options: ['的', '得', '地', '着'], correctIndex: 2, explanation: 'Manner adverb before the verb 跑 takes 地.' },
    cloze: { sentence: '这次比赛他表现___很出色。', translation: 'He performed remarkably well in this match.', answer: '得', hint: 'after verb', explanation: 'Degree complement after 表现 takes 得.' },
    build: { english: 'This is a very useful book.', tokens: ['这是', '一本', '很有用的', '书。'], answer: '这是一本很有用的书。', explanation: 'Modifier + 的 + noun 书.' },
    speak: { target: '他认真地准备了明天的演讲。', pinyin: 'Tā rènzhēn de zhǔnbèi le míngtiān de yǎnjiǎng.', english: 'He carefully prepared tomorrow’s speech.', explanation: 'Keep both de particles unstressed.' }
  }),
  mkZhLesson({
    id: 'zh-l28', unit: 'Unit 7 · Everyday Fluency (HSK 3)', level: 'B1',
    title: 'Directional Complements (上来, 下去, 进来)',
    subtitle: 'Track movement relative to the speaker with effortless precision',
    heading: 'Verb + Direction + 来 (toward) / 去 (away)',
    body: 'Pair 上/下/进/出/回/过 with 来 (toward speaker) or 去 (away from speaker): 进来 (come in), 出去 (go out), 带回来 (bring back).',
    examples: [
      { target: '请进来坐，外面风很大。', pinyin: 'Qǐng jìnlái zuò, wàimiàn fēng hěn dà.', english: 'Please come in and sit; it is windy outside.' },
      { target: '他从北京带回来一盒点心。', pinyin: 'Tā cóng Běijīng dài huílái yì hé diǎnxin.', english: 'He brought back a box of pastries from Beijing.' }
    ],
    choice: { prompt: 'Standing INSIDE a room, what do you say to someone outside?', options: ['请进来。', '请进去。', '请出去。', '请回来去。'], correctIndex: 0, explanation: 'Use 来 when motion is toward the speaker.' },
    cloze: { sentence: '别站在门口，快进___吧。', translation: 'Don’t stand at the door, come on in.', answer: '来', hint: 'toward speaker', explanation: '进来 = come inside.' },
    build: { english: 'Please bring the notebook out.', tokens: ['请把', '本子', '拿', '出来。'], answer: '请把本子拿出来。', explanation: '拿出来 = take out (toward speaker).' },
    speak: { target: '请进来坐，外面风很大。', pinyin: 'Qǐng jìnlái zuò, wàimiàn fēng hěn dà.', english: 'Please come in and sit; it is windy outside.', explanation: 'Keep warm invitation intonation.' }
  }),
  mkZhLesson({
    id: 'zh-l29', unit: 'Unit 8 · Nuance & Logic (HSK 3)', level: 'B1',
    title: 'Time Durations & 了……了',
    subtitle: 'Distinguish finished durations from actions still continuing',
    heading: 'Double 了 = Still Happening Now!',
    body: 'Single 了 (我学了两年中文) means a past block. Adding sentence-final 了 (我学了两年中文了) means "I have studied for two years — and still am!"',
    examples: [
      { target: '我在上海住了三年了。', pinyin: 'Wǒ zài Shànghǎi zhù le sān nián le.', english: 'I have lived in Shanghai for three years (and still do).' },
      { target: '他每天晚上锻炼一个小时。', pinyin: 'Tā měitiān wǎnshang duànliàn yígè xiǎoshí.', english: 'He exercises for one hour every evening.' }
    ],
    choice: { prompt: 'What does sentence-final 了 add in 我等了半个小时了?', options: ['I stopped waiting', 'I am still waiting', 'I will wait tomorrow', 'I never waited'], correctIndex: 1, explanation: 'Double 了 shows the action continues into the present.' },
    cloze: { sentence: '我学中文学___一年了。', translation: 'I have been studying Chinese for a year.', answer: '了', hint: 'duration marker', explanation: 'V + O + V + 了 + duration + 了.' },
    build: { english: 'She slept for eight hours.', tokens: ['她', '睡了', '八个', '小时。'], answer: '她睡了八个小时。', explanation: 'Duration follows the verb + 了.' },
    speak: { target: '我在上海住了三年了。', pinyin: 'Wǒ zài Shànghǎi zhù le sān nián le.', english: 'I have lived in Shanghai for three years.', explanation: 'Stress sān nián gently.' }
  }),
  mkZhLesson({
    id: 'zh-l30', unit: 'Unit 8 · Nuance & Logic (HSK 3)', level: 'B1',
    title: 'Sequential Actions: 先……再……然后',
    subtitle: 'Narrate recipes, errands, and travel itineraries smoothly',
    heading: 'Natural Flow Markers',
    body: 'Anchor steps cleanly with 先 (first), 再 (then, for future/instructions) or 又 (again, past), 然后 (after that), and 最后 (finally).',
    examples: [
      { target: '我们先买票，再进去参观吧。', pinyin: 'Wǒmen xiān mǎipiào, zài jìnqù cānguān ba.', english: 'Let’s buy tickets first, then go inside to tour.' },
      { target: '他昨天来了，今天又来了。', pinyin: 'Tā zuótiān lái le, jīntiān yòu lái le.', english: 'He came yesterday, and came again today.' }
    ],
    choice: { prompt: 'Use 又 for PAST repetition, 再 for FUTURE repetition. Which fits "Let’s meet again tomorrow"?', options: ['明天又见', '明天再见', '昨天再见', '昨天又来'], correctIndex: 1, explanation: '再 (zài) refers to repeating an action in the future.' },
    cloze: { sentence: '你___洗手，然后吃饭。', translation: 'Wash your hands first, then eat.', answer: '先', hint: 'first', explanation: '先 introduces the opening step.' },
    build: { english: 'Let’s buy coffee first, then go.', tokens: ['我们先', '买咖啡，', '再', '出发。'], answer: '我们先买咖啡，再出发。', explanation: '先……再 links planned steps.' },
    speak: { target: '我们先买票，再进去参观吧。', pinyin: 'Wǒmen xiān mǎipiào, zài jìnqù cānguān ba.', english: 'Let’s buy tickets first, then go inside to tour.', explanation: 'Keep clear separation between mǎipiào and cānguān.' }
  }),
  mkZhLesson({
    id: 'zh-l31', unit: 'Unit 8 · Nuance & Logic (HSK 3)', level: 'B1',
    title: 'Modal Nuance: 会, 能, 可以 & 应该',
    subtitle: 'Give advice, ask favors, and explain ability accurately',
    heading: 'Match Context to Modal',
    body: 'Use 应该 (should) for sensible advice, 必须 / 得 (děi) for necessity, 会 for learned skills, 能 for physical possibility, 可以 for permission.',
    examples: [
      { target: '你感冒了，应该早点儿休息。', pinyin: 'Nǐ gǎnmào le, yīnggāi zǎodiǎnr xiūxi.', english: 'You caught a cold; you should rest earlier.' },
      { target: '明天开会，我得提前准备。', pinyin: 'Míngtiān kāihuì, wǒ děi tíqián zhǔnbèi.', english: 'There is a meeting tomorrow; I must prepare in advance.' }
    ],
    choice: { prompt: 'Which reading of 得 means "must / have to"?', options: ['de', 'dé', 'děi', 'dē'], correctIndex: 2, explanation: '得 is pronounced děi when meaning "must / have to."' },
    cloze: { sentence: '你___多喝温水。', translation: 'You should drink more warm water.', answer: '应该', hint: 'should', explanation: '应该 gives friendly advice.' },
    build: { english: 'May I take a photo here?', tokens: ['我', '可以', '在这里', '拍照吗？'], answer: '我可以在这里拍照吗？', explanation: '可以 asks permission.' },
    speak: { target: '你感冒了，应该早点儿休息。', pinyin: 'Nǐ gǎnmào le, yīnggāi zǎodiǎnr xiūxi.', english: 'You caught a cold; you should rest earlier.', explanation: 'High 1st tone on yīnggāi.' }
  }),
  mkZhLesson({
    id: 'zh-l32', unit: 'Unit 8 · Nuance & Logic (HSK 3)', level: 'B1',
    title: 'Progressive Change: 越来越 & 越……越',
    subtitle: 'Express trends and shifting correlations fluently',
    heading: 'Notice the Word Order Difference',
    body: '越来越 + Adj ("more and more…") takes NO verb. 越 + A + 越 + B ("the more A, the more B") connects two rising actions or traits.',
    examples: [
      { target: '你的汉语越来越流利了！', pinyin: 'Nǐ de Hànyǔ yuè lái yuè liúlì le!', english: 'Your Chinese is getting more and more fluent!' },
      { target: '雨越下越大，我们打车回去吧。', pinyin: 'Yǔ yuè xià yuè dà, wǒmen dǎchē huíqù ba.', english: 'The rain is coming down harder and harder; let’s grab a taxi back.' }
    ],
    choice: { prompt: 'Say "The more I practice, the easier it gets":', options: ['我越来越练容易。', '越练越容易。', '练越容易越。', '容易越来越练。'], correctIndex: 1, explanation: '越 + V + 越 + Adj expresses correlation.' },
    cloze: { sentence: '天气越___越暖和了。', translation: 'The weather is getting warmer and warmer.', answer: '来', hint: 'yuè lái yuè', explanation: '越来越 + adjective.' },
    build: { english: 'It is getting hotter and hotter.', tokens: ['天气', '越来越', '热', '了。'], answer: '天气越来越热了。', explanation: 'Topic + 越来越 + Adj + 了.' },
    speak: { target: '你的汉语越来越流利了！', pinyin: 'Nǐ de Hànyǔ yuè lái yuè liúlì le!', english: 'Your Chinese is getting more and more fluent!', explanation: 'Keep liúlì smooth and warm.' }
  }),
  mkZhLesson({
    id: 'zh-l33', unit: 'Unit 9 · Work & Storytelling (HSK 3)', level: 'B1',
    title: 'Expressing Opinions: 觉得, 认为 & 对……感兴趣',
    subtitle: 'Frame personal views, impressions, and interests tactfully',
    heading: 'Soft 觉得 vs. Reasoned 认为',
    body: '觉得 (juéde) works in everyday chat ("I feel/think"). 认为 (rènwéi) sounds firmer and fits debates or essays. Pair 对 with 感兴趣 (interested in).',
    examples: [
      { target: '我对中国茶文化非常感兴趣。', pinyin: 'Wǒ duì Zhōngguó chá wénhuà fēicháng gǎn xìngqù.', english: 'I am very interested in Chinese tea culture.' },
      { target: '我觉得这个方案既省钱又高效。', pinyin: 'Wǒ juéde zhège fāng’àn jì shěngqián yòu gāoxiào.', english: 'I think this plan is both economical and efficient.' }
    ],
    choice: { prompt: 'Which preposition pairs with 感兴趣?', options: ['对', '被', '把', '离'], correctIndex: 0, explanation: '对 + topic + 感兴趣.' },
    cloze: { sentence: '他___音乐特别感兴趣。', translation: 'He is especially interested in music.', answer: '对', hint: 'toward / in', explanation: '对 marks the object of interest.' },
    build: { english: 'I think this movie is wonderful.', tokens: ['我觉得', '这部', '电影', '很精彩。'], answer: '我觉得这部电影很精彩。', explanation: '部 is the classifier for films.' },
    speak: { target: '我对中国茶文化非常感兴趣。', pinyin: 'Wǒ duì Zhōngguó chá wénhuà fēicháng gǎn xìngqù.', english: 'I am very interested in Chinese tea culture.', explanation: 'Watch 4th tones in xìngqù.' }
  }),
  mkZhLesson({
    id: 'zh-l34', unit: 'Unit 9 · Work & Storytelling (HSK 3)', level: 'B1',
    title: 'Relative Clauses with 的',
    subtitle: 'Stack descriptions cleanly BEFORE the head noun',
    heading: 'Descriptor Clause + 的 + Noun',
    body: 'In English, relative clauses follow the noun ("the book that I bought yesterday"). In Mandarin, they ALWAYS precede the noun: 我昨天买的那本书.',
    examples: [
      { target: '正在打电话的那位是王经理。', pinyin: 'Zhèngzài dǎ diànhuà de nà wèi shì Wáng jīnglǐ.', english: 'The person making a phone call is Manager Wang.' },
      { target: '你推荐的那家面馆真不错。', pinyin: 'Nǐ tuījiàn de nà jiā miànguǎn zhēn búcuò.', english: 'That noodle shop you recommended is really great.' }
    ],
    choice: { prompt: 'Translate "the friend who lives in Beijing":', options: ['朋友住在的北京', '住在北京的朋友', '的住北京朋友', '朋友北京住的'], correctIndex: 1, explanation: 'Relative clause + 的 + head noun.' },
    cloze: { sentence: '我昨天买___水果特别甜。', translation: 'The fruit I bought yesterday is very sweet.', answer: '的', hint: 'relative clause marker', explanation: '的 links the clause to 水果.' },
    build: { english: 'The tea he brewed smells great.', tokens: ['他泡的', '茶', '很', '香。'], answer: '他泡的茶很香。', explanation: 'Clause + 的 before 茶.' },
    speak: { target: '你推荐的那家面馆真不错。', pinyin: 'Nǐ tuījiàn de nà jiā miànguǎn zhēn búcuò.', english: 'That noodle shop you recommended is really great.', explanation: 'Note jiā is the classifier for shops/restaurants.' }
  }),
  mkZhLesson({
    id: 'zh-l35', unit: 'Unit 9 · Work & Storytelling (HSK 3)', level: 'B1',
    title: 'Paired Addition: 既……又 & 除了……以外',
    subtitle: 'Weigh multiple qualities and add exceptions cleanly',
    heading: 'Inclusive vs. Exclusive 除了',
    body: '除了 A 以外，还/也 B = "besides A, also B" (inclusive). 除了 A 以外，都 B = "except A, all B" (exclusive).',
    examples: [
      { target: '除了中文以外，她还会说日语。', pinyin: 'Chúle Zhōngwén yǐwài, tā hái huì shuō Rìyǔ.', english: 'Besides Chinese, she also speaks Japanese.' },
      { target: '除了小李以外，大家都准时到了。', pinyin: 'Chúle Xiǎo Lǐ yǐwài, dàjiā dōu zhǔnshí dào le.', english: 'Everyone arrived on time except Xiao Li.' }
    ],
    choice: { prompt: 'Which word makes 除了……以外 mean "EXCEPT"?', options: ['还', '也', '都', '又'], correctIndex: 2, explanation: '都 (all) signals exclusion of the item after 除了.' },
    cloze: { sentence: '这家店___便宜又好吃。', translation: 'This shop is both cheap and tasty.', answer: '既', hint: 'both… and…', explanation: '既……又 pairs two positive qualities.' },
    build: { english: 'Besides coffee, I also drink tea.', tokens: ['除了', '咖啡，', '我也', '喝茶。'], answer: '除了咖啡，我也喝茶。', explanation: '也 marks inclusive addition.' },
    speak: { target: '除了中文以外，她还会说日语。', pinyin: 'Chúle Zhōngwén yǐwài, tā hái huì shuō Rìyǔ.', english: 'Besides Chinese, she also speaks Japanese.', explanation: 'Pause naturally at the comma.' }
  }),
  mkZhLesson({
    id: 'zh-l36', unit: 'Unit 9 · Work & Storytelling (HSK 3)', level: 'B1',
    title: 'Workplace Calls, Emails & Scheduling',
    subtitle: 'Confirm meetings, reschedule politely, and summarize next steps',
    heading: 'Crisp Professional Courtesy',
    body: 'Frame requests gently with 方便吗 ("is it convenient?"), 麻烦您 ("sorry to trouble you"), and 改期 ("reschedule").',
    examples: [
      { target: '麻烦您把最新文档发我一下，谢谢！', pinyin: 'Máfan nín bǎ zuìxīn wéndàng fā wǒ yíxià, xièxie!', english: 'Could you please send me the latest document? Thanks!' },
      { target: '我们把会议改到周四下午两点方便吗？', pinyin: 'Wǒmen bǎ huìyì gǎi dào Zhōusì xiàwǔ liǎng diǎn fāngbiàn ma?', english: 'Would it work to move the meeting to Thursday at 2 PM?' }
    ],
    choice: { prompt: 'Which phrase politely asks "Is this time convenient?"', options: ['方便吗？', '可以吗买？', '快点儿吧？', '随便吧？'], correctIndex: 0, explanation: '方便吗 is the polite standard in workplace scheduling.' },
    cloze: { sentence: '___您再检查一遍数据。', translation: 'Could I trouble you to check the data once more?', answer: '麻烦', hint: 'sorry to trouble', explanation: '麻烦您 softens professional requests.' },
    build: { english: 'Let’s move the meeting to tomorrow.', tokens: ['我们把', '会议', '改到', '明天。'], answer: '我们把会议改到明天。', explanation: '把 + 会议 + 改到 + time.' },
    speak: { target: '我们把会议改到周四下午两点方便吗？', pinyin: 'Wǒmen bǎ huìyì gǎi dào Zhōusì xiàwǔ liǎng diǎn fāngbiàn ma?', english: 'Would it work to move the meeting to Thursday at 2 PM?', explanation: 'Keep polite rising cadence at 方便吗.' }
  })
];

export const zhCurriculumB2: Lesson[] = [
  mkZhLesson({
    id: 'zh-l37', unit: 'Unit 10 · Debate & Nuance (HSK 4)', level: 'B2',
    title: 'Conditionals: 只要……就 vs. 只有……才',
    subtitle: 'Distinguish sufficient from necessary conditions sharply',
    heading: 'Easy vs. Strict Requirements',
    body: '只要……就 = "as long as X, Y easily follows." 只有……才 = "only if X (strict requirement) will Y happen."',
    examples: [
      { target: '只要坚持每天练习，就会看到进步。', pinyin: 'Zhǐyào jiānchí měitiān liànxí, jiù huì kàndào jìnbù.', english: 'As long as you keep practicing daily, you will see progress.' },
      { target: '只有深入了解用户，才能做出好产品。', pinyin: 'Zhǐyǒu shēnrù liǎojiě yònghù, cái néng zuòchū hǎo chǎnpǐn.', english: 'Only by deeply understanding users can we build great products.' }
    ],
    choice: { prompt: 'Which pair expresses a STRICT necessary condition?', options: ['只要……就', '只有……才', '虽然……但', '因为……所'], correctIndex: 1, explanation: '只有……才 conveys "only if / only by."' },
    cloze: { sentence: '___通过考核，才能获得证书。', translation: 'Only by passing the exam can you earn the certificate.', answer: '只有', hint: 'only if', explanation: 'Pair 只有 with 才.' },
    build: { english: 'As long as you try, you can succeed.', tokens: ['只要', '努力，', '就一定', '能成功。'], answer: '只要努力，就一定能成功。', explanation: '只要……就 marks a sufficient condition.' },
    speak: { target: '只要坚持每天练习，就会看到进步。', pinyin: 'Zhǐyào jiānchí měitiān liànxí, jiù huì kàndào jìnbù.', english: 'As long as you keep practicing daily, you will see progress.', explanation: 'Stress jiānchí and jìnbù.' }
  }),
  mkZhLesson({
    id: 'zh-l38', unit: 'Unit 10 · Debate & Nuance (HSK 4)', level: 'B2',
    title: 'Concessive Clauses: 即使……也 & 尽管……还是',
    subtitle: 'Argue gracefully against hypothetical or real obstacles',
    heading: 'Hypothetical vs. Factual Contrast',
    body: '尽管……还是 states a REAL fact ("even though it rained…"). 即使……也 introduces a HYPOTHETICAL ("even if it rains tomorrow…").',
    examples: [
      { target: '即使任务再紧，我们也要保证质量。', pinyin: 'Jíshǐ rènwu zài jǐn, wǒmen yě yào bǎozhèng zhìliàng.', english: 'Even if the deadline is tight, we must still guarantee quality.' },
      { target: '尽管意见不同，大家还是保持尊重。', pinyin: 'Jǐnguǎn yìjiàn bùtóng, dàjiā háishi bǎochí zūnzhòng.', english: 'Even though opinions differed, everyone stayed respectful.' }
    ],
    choice: { prompt: 'Which fits a HYPOTHETICAL "even if"?', options: ['尽管', '即使', '既然', '因此'], correctIndex: 1, explanation: '即使……也 introduces hypothetical concessions.' },
    cloze: { sentence: '___下雨，我们也要准时出发。', translation: 'Even if it rains, we will still depart on time.', answer: '即使', hint: 'even if', explanation: '即使 pairs with 也.' },
    build: { english: 'Even though it is hard, he persists.', tokens: ['尽管', '很难，', '他还是', '坚持了。'], answer: '尽管很难，他还是坚持了。', explanation: '尽管 pairs with 还是.' },
    speak: { target: '即使任务再紧，我们也要保证质量。', pinyin: 'Jíshǐ rènwu zài jǐn, wǒmen yě yào bǎozhèng zhìliàng.', english: 'Even if the deadline is tight, we must still guarantee quality.', explanation: 'Keep tone firm on bǎozhèng zhìliàng.' }
  }),
  mkZhLesson({
    id: 'zh-l39', unit: 'Unit 10 · Debate & Nuance (HSK 4)', level: 'B2',
    title: 'Rhetorical Questions: 难道 & 不是……吗',
    subtitle: 'Express disbelief, gentle reminders, and persuasive emphasis',
    heading: 'Questions That Assert the Opposite',
    body: '难道……吗 means "surely not / don’t tell me…?" 不是……吗 gently reminds the listener of a shared fact ("isn’t it true that…?").',
    examples: [
      { target: '难道你忘了今天的约会吗？', pinyin: 'Nándào nǐ wàng le jīntiān de yuēhuì ma?', english: 'Don’t tell me you forgot today’s appointment?' },
      { target: '你不是说过周末要去爬山吗？', pinyin: 'Nǐ bú shì shuō guo zhōumò qù páshān ma?', english: 'Didn’t you say you were going hiking this weekend?' }
    ],
    choice: { prompt: 'What tone does 难道 convey?', options: ['Casual indifference', 'Surprised disbelief', 'Polite gratitude', 'Neutral timing'], correctIndex: 1, explanation: '难道 conveys incredulity or persuasive challenge.' },
    cloze: { sentence: '你___不是医生吗？', translation: 'Wait — aren’t you a doctor?', answer: '难道', hint: 'don’t tell me', explanation: '难道 intensifies rhetorical questions.' },
    build: { english: 'Didn’t you promise to come?', tokens: ['你不是', '答应过', '要来', '吗？'], answer: '你不是答应过要来吗？', explanation: '不是……吗 asks for confirmation.' },
    speak: { target: '你不是说过周末要去爬山吗？', pinyin: 'Nǐ bú shì shuō guo zhōumò qù páshān ma?', english: 'Didn’t you say you were going hiking this weekend?', explanation: 'Rise slightly at the end.' }
  }),
  mkZhLesson({
    id: 'zh-l40', unit: 'Unit 10 · Debate & Nuance (HSK 4)', level: 'B2',
    title: 'Universal Inclusion: 无论……都 & 不管',
    subtitle: 'Express "no matter who / when / where / how"',
    heading: 'Combine with Question Words + 都',
    body: '无论 (formal) and 不管 (spoken) wrap any question word (谁, 什么, 哪儿, 多忙) followed by 都/也 in the main clause.',
    examples: [
      { target: '无论遇到什么挫折，都不要失去信心。', pinyin: 'Wúlùn yùdào shénme cuòzhé, dōu búyào shīqù xìnxīn.', english: 'No matter what setbacks you meet, never lose confidence.' },
      { target: '不管多忙，他都会抽时间陪家人。', pinyin: 'Bùguǎn duō máng, tā dōu huì chōu shíjiān péi jiārén.', english: 'No matter how busy he is, he makes time for family.' }
    ],
    choice: { prompt: 'Which adverb follows 无论 / 不管 in the second clause?', options: ['都', '却', '就', '才'], correctIndex: 0, explanation: '无论……都 (or 也) closes the universal statement.' },
    cloze: { sentence: '___结果如何，我们都感谢你的付出。', translation: 'Regardless of the outcome, we appreciate your effort.', answer: '无论', hint: 'no matter', explanation: '无论 fits formal appreciation.' },
    build: { english: 'No matter where you go, I support you.', tokens: ['无论', '你去哪儿，', '我都', '支持你。'], answer: '无论你去哪儿，我都支持你。', explanation: '无论 + Q-word + 都.' },
    speak: { target: '不管多忙，他都会抽时间陪家人。', pinyin: 'Bùguǎn duō máng, tā dōu huì chōu shíjiān péi jiārén.', english: 'No matter how busy he is, he makes time for family.', explanation: 'Keep clear pause after máng.' }
  }),
  mkZhLesson({
    id: 'zh-l41', unit: 'Unit 11 · Society & Ideas (HSK 4)', level: 'B2',
    title: 'Abstract Nouns & Media Literacy',
    subtitle: 'Discuss trends, sustainability, privacy, and digital habits',
    heading: 'High-Frequency Society Terms',
    body: 'Build fluency on real news topics with 可持续发展 (sustainability), 效率 (efficiency), 隐私 (privacy), 观点 (viewpoint), and 影响 (impact).',
    examples: [
      { target: '如何在便利与隐私之间取得平衡？', pinyin: 'Rúhé zài biànlì yǔ yǐnsī zhījiān qǔdé pínghéng?', english: 'How do we strike a balance between convenience and privacy?' },
      { target: '这篇报道引发了广泛的社会讨论。', pinyin: 'Zhè piān bàodào yǐnfā le guǎngfàn de shèhuì tǎolùn.', english: 'This report sparked widespread public discussion.' }
    ],
    choice: { prompt: 'Which measure word counts articles and news reports?', options: ['篇', '辆', '双', '碗'], correctIndex: 0, explanation: '篇 (piān) classifies essays, papers, and reports.' },
    cloze: { sentence: '我们对环保有共同的___。', translation: 'We share a common viewpoint on environmental protection.', answer: '观点', hint: 'viewpoint', explanation: '观点 = perspective / viewpoint.' },
    build: { english: 'Technology changed our lifestyle.', tokens: ['科技', '改变了', '我们的', '生活方式。'], answer: '科技改变了我们的生活方式。', explanation: '科技 = science & technology.' },
    speak: { target: '如何在便利与隐私之间取得平衡？', pinyin: 'Rúhé zài biànlì yǔ yǐnsī zhījiān qǔdé pínghéng?', english: 'How do we strike a balance between convenience and privacy?', explanation: 'Articulate yǐnsī and pínghéng cleanly.' }
  }),
  mkZhLesson({
    id: 'zh-l42', unit: 'Unit 11 · Society & Ideas (HSK 4)', level: 'B2',
    title: 'Linking Discourse: 然而, 因此 & 与此同时',
    subtitle: 'Upgrade essays and presentations past basic 但是 and 所以',
    heading: 'Smooth Transitions Win Credibility',
    body: 'Swap casual connectors for crisp B2/HSK 4 transitions: 然而 (however), 因此 (consequently), 此外 (moreover), 与此同时 (meanwhile).',
    examples: [
      { target: '市场需求上升，与此同时竞争也加剧了。', pinyin: 'Shìchǎng xūqiú shàngshēng, yǔcǐ tóngshí jìngzhēng yě jiājù le.', english: 'Market demand rose; meanwhile, competition intensified.' },
      { target: '计划存在风险，因此需要提前演练。', pinyin: 'Jìhuà cúnzài fēngxiǎn, yīncǐ xūyào tíqián yǎnliàn.', english: 'The plan carries risk; therefore, advance rehearsal is needed.' }
    ],
    choice: { prompt: 'Which connector means "meanwhile / at the same time"?', options: ['与此同时', '反而', '否则', '哪怕'], correctIndex: 0, explanation: '与此同时 links parallel developments.' },
    cloze: { sentence: '预算有限，___我们必须集中资源。', translation: 'The budget is limited; therefore we must focus resources.', answer: '因此', hint: 'therefore (formal)', explanation: '因此 introduces a logical consequence.' },
    build: { english: 'However, the data tells another story.', tokens: ['然而，', '数据', '说明了', '另一面。'], answer: '然而，数据说明了另一面。', explanation: '然而 is ideal for crisp contrast.' },
    speak: { target: '市场需求上升，与此同时竞争也加剧了。', pinyin: 'Shìchǎng xūqiú shàngshēng, yǔcǐ tóngshí jìngzhēng yě jiājù le.', english: 'Market demand rose; meanwhile, competition intensified.', explanation: 'Watch 2nd tone on shàngshēng? No: 4th+1st!' }
  }),
  mkZhLesson({
    id: 'zh-l43', unit: 'Unit 11 · Society & Ideas (HSK 4)', level: 'B2',
    title: 'Highlighting Focus: 是……的 & 连……都',
    subtitle: 'Emphasize when, where, how, and surprising extremes',
    heading: '连……都 = "Even…!"',
    body: 'Wrap a known past event in 是……的 to spotlight its time/place/method. Wrap an extreme example in 连 + X + 都/也 to mean "even X!"',
    examples: [
      { target: '我们是去年夏天在杭州认识的。', pinyin: 'Wǒmen shì qùnián xiàtiān zài Hángzhōu rènshi de.', english: 'It was last summer in Hangzhou that we met.' },
      { target: '他忙得连午饭都忘了吃。', pinyin: 'Tā máng de lián wǔfàn dōu wàng le chī.', english: 'He was so busy he even forgot to eat lunch.' }
    ],
    choice: { prompt: 'What does 连他都不知道 mean?', options: ['Only he knows', 'Even he doesn’t know', 'Neither of them knows', 'He always knows'], correctIndex: 1, explanation: '连……都 highlights a surprising extreme.' },
    cloze: { sentence: '连这么简单的问题他___答错了。', translation: 'He even got such a simple question wrong.', answer: '都', hint: '连…都', explanation: '都 completes the 连 focus frame.' },
    build: { english: 'I flew here from Shanghai.', tokens: ['我是', '从上海', '坐飞机', '来的。'], answer: '我是从上海坐飞机来的。', explanation: '是……的 highlights mode and origin.' },
    speak: { target: '他忙得连午饭都忘了吃。', pinyin: 'Tā máng de lián wǔfàn dōu wàng le chī.', english: 'He was so busy he even forgot to eat lunch.', explanation: 'Stress lián wǔfàn for surprise.' }
  }),
  mkZhLesson({
    id: 'zh-l44', unit: 'Unit 11 · Society & Ideas (HSK 4)', level: 'B2',
    title: 'Contrast of Expectations: 却, 反而 & 反而',
    subtitle: 'Show surprising turns with 却 ("yet") and 反而 ("on the contrary")',
    heading: '却 Sits AFTER the Subject',
    body: 'Unlike 但是 (which can open a clause), 却 ALWAYS sits after the subject and before the verb! 反而 expresses the opposite of what you expected.',
    examples: [
      { target: '他年纪不大，想法却很成熟。', pinyin: 'Tā niánjì bú dà, xiǎngfǎ què hěn chéngshú.', english: 'He is not old, yet his thinking is remarkably mature.' },
      { target: '吃了药以后，病情反而加重了。', pinyin: 'Chī le yào yǐhòu, bìngqíng fǎn’ér jiāzhòng le.', english: 'After taking the medicine, the condition got worse instead.' }
    ],
    choice: { prompt: 'Where does 却 sit in a clause?', options: ['Before the subject', 'After the subject, before the verb', 'At the very end after 了', 'Before a noun modifier'], correctIndex: 1, explanation: 'Subject + 却 + Verb/Adjective.' },
    cloze: { sentence: '雨停了，温度___下降了。', translation: 'The rain stopped, yet on the contrary the temperature dropped.', answer: '反而', hint: 'on the contrary', explanation: '反而 marks an outcome opposite to expectation.' },
    build: { english: 'It looks simple, yet it is hard.', tokens: ['看起来', '简单，', '做起来', '却很难。'], answer: '看起来简单，做起来却很难。', explanation: '却 sits right before 很难.' },
    speak: { target: '他年纪不大，想法却很成熟。', pinyin: 'Tā niánjì bú dà, xiǎngfǎ què hěn chéngshú.', english: 'He is not old, yet his thinking is remarkably mature.', explanation: 'Sharp 4th tone on què.' }
  }),
  mkZhLesson({
    id: 'zh-l45', unit: 'Unit 12 · Culture & Persuasion (HSK 4)', level: 'B2',
    title: 'Medical & Professional Conversations',
    subtitle: 'Discuss symptoms, imaging, follow-ups, and care plans clearly',
    heading: 'Clear Clinical Precision',
    body: 'Practice high-utility medical terms: 症状 (symptom), 检查结果 (test result), 复查 (follow-up check), 建议 (recommendation), 过敏 (allergy).',
    examples: [
      { target: '请问您对哪种药物过敏吗？', pinyin: 'Qǐngwèn nín duì nǎ zhǒng yàowù guòmǐn ma?', english: 'Excuse me, are you allergic to any medications?' },
      { target: '检查结果正常，建议三个月后复查。', pinyin: 'Jiǎnchá jiéguǒ zhèngcháng, jiànyì sān gè yuè hòu fùchá.', english: 'The exam results are normal; a follow-up in three months is recommended.' }
    ],
    choice: { prompt: 'Which term means "follow-up examination"?', options: ['复查', '退房', '预约', '感冒'], correctIndex: 0, explanation: '复查 = repeat/follow-up medical exam.' },
    cloze: { sentence: '请把之前的检查___带来。', translation: 'Please bring your previous exam report.', answer: '报告', hint: 'report', explanation: '检查报告 = diagnostic/exam report.' },
    build: { english: 'The symptoms are gradually improving.', tokens: ['症状', '正在', '逐渐', '好转。'], answer: '症状正在逐渐好转。', explanation: '好转 = improve / turn for the better.' },
    speak: { target: '检查结果正常，建议三个月后复查。', pinyin: 'Jiǎnchá jiéguǒ zhèngcháng, jiànyì sān gè yuè hòu fùchá.', english: 'The exam results are normal; a follow-up in three months is recommended.', explanation: 'Calm, reassuring clinical tone.' }
  }),
  mkZhLesson({
    id: 'zh-l46', unit: 'Unit 12 · Culture & Persuasion (HSK 4)', level: 'B2',
    title: 'Diplomacy, Feedback & Saving Face',
    subtitle: 'Offer constructive criticism softly with 不太, 也许, and 建议',
    heading: 'Indirect Tact in Chinese',
    body: 'Direct "no" can feel blunt. Cushion feedback with 可能不太合适 ("might not be ideal"), 我个人觉得 ("personally I feel"), and 也许可以考虑 ("perhaps consider").',
    examples: [
      { target: '这个想法很有创意，但时间上可能不太够。', pinyin: 'Zhège xiǎngfǎ hěn yǒu chuàngyì, dàn shíjiān shàng kěnéng bú tài gòu.', english: 'This idea is very creative, though timewise it may be a bit tight.' },
      { target: '如果能补充一些数据，说服力会更强。', pinyin: 'Rúguǒ néng bǔchōng yìxiē shùjù, shuōfúlì huì gèng qiáng.', english: 'If we can add some data, the argument will be even stronger.' }
    ],
    choice: { prompt: 'Which phrasing politely pushes back on an idea?', options: ['这个绝对不行。', '这个可能不太合适。', '你完全想错了。', '别再说这个了。'], correctIndex: 1, explanation: '可能不太合适 softens disagreement diplomatically.' },
    cloze: { sentence: '也许我们可以___另一种思路。', translation: 'Perhaps we can try another approach.', answer: '换', hint: 'switch / try', explanation: '换一种思路 = shift perspective.' },
    build: { english: 'This part might need adjustment.', tokens: ['这部分', '可能', '需要', '调整。'], answer: '这部分可能需要调整。', explanation: '可能 cushions professional feedback.' },
    speak: { target: '这个想法很有创意，但时间上可能不太够。', pinyin: 'Zhège xiǎngfǎ hěn yǒu chuàngyì, dàn shíjiān shàng kěnéng bú tài gòu.', english: 'This idea is very creative, though timewise it may be a bit tight.', explanation: 'Praise warmly before softening.' }
  }),
  mkZhLesson({
    id: 'zh-l47', unit: 'Unit 12 · Culture & Persuasion (HSK 4)', level: 'B2',
    title: 'Separable Verbs (离合词) Done Right',
    subtitle: 'Why you say 见了面 and 散了步 instead of 见面了 and 散步了',
    heading: 'Split Verb + Object Compounds',
    body: 'Common verbs like 见面, 散步, 睡觉, 结婚, 帮忙 are actually Verb+Object pairs. Insert 了, 过, or durations INSIDE them: 睡了八小时觉, 见了一面.',
    examples: [
      { target: '我们昨天下午在公园散了半小时步。', pinyin: 'Wǒmen zuótiān xiàwǔ zài gōngyuán sàn le bàn xiǎoshí bù.', english: 'We took a half-hour walk in the park yesterday afternoon.' },
      { target: '他去年秋天在上海结的婚。', pinyin: 'Tā qùnián qiūtiān zài Shànghǎi jié de hūn.', english: 'It was last autumn in Shanghai that he got married.' }
    ],
    choice: { prompt: 'How do you say "I slept for seven hours"?', options: ['我睡觉了七小时。', '我睡了七小时觉。', '我七小时睡觉。', '我睡七了小时觉。'], correctIndex: 1, explanation: 'Split 睡觉 and place duration inside: 睡了七小时觉.' },
    cloze: { sentence: '谢谢你帮了我一个大___！', translation: 'Thank you for doing me a huge favor!', answer: '忙', hint: 'bāngmáng', explanation: '帮忙 splits: 帮了我一个大忙.' },
    build: { english: 'We met once yesterday.', tokens: ['我们', '昨天', '见了', '一面。'], answer: '我们昨天见了一面。', explanation: 'Split 见面 to insert 了 + 一.' },
    speak: { target: '我们昨天下午在公园散了半小时步。', pinyin: 'Wǒmen zuótiān xiàwǔ zài gōngyuán sàn le bàn xiǎoshí bù.', english: 'We took a half-hour walk in the park yesterday afternoon.', explanation: 'Watch falling tone on sàn and bù.' }
  }),
  mkZhLesson({
    id: 'zh-l48', unit: 'Unit 12 · Culture & Persuasion (HSK 4)', level: 'B2',
    title: 'Negotiation, Compromise & Consensus',
    subtitle: 'Weigh trade-offs and close agreements cleanly',
    heading: 'Structuring Win-Win Proposals',
    body: 'Use 各退一步 (meet halfway), 达成共识 (reach consensus), 权衡利弊 (weigh pros and cons), and 长期合作 (long-term partnership).',
    examples: [
      { target: '经过充分沟通，双方最终达成了共识。', pinyin: 'Jīngguò chōngfèn gōutōng, shuāngfāng zuìzhōng dáchéng le gòngshí.', english: 'After thorough discussion, both sides finally reached consensus.' },
      { target: '我们不妨先权衡一下各方案的利弊。', pinyin: 'Wǒmen bùfáng xiān quánhéng yíxià gè fāng’àn de lìbì.', english: 'We might as well weigh the pros and cons of each option first.' }
    ],
    choice: { prompt: 'What does 达成共识 mean?', options: ['Break off talks', 'Reach consensus', 'Delay payment', 'File an appeal'], correctIndex: 1, explanation: '达成共识 = arrive at mutual consensus.' },
    cloze: { sentence: '在做决定前需要权衡___。', translation: 'We must weigh the pros and cons before deciding.', answer: '利弊', hint: 'pros & cons', explanation: '利 (benefits) + 弊 (drawbacks).' },
    build: { english: 'Both sides met halfway.', tokens: ['双方', '决定', '各退', '一步。'], answer: '双方决定各退一步。', explanation: '各退一步 = each takes one step back.' },
    speak: { target: '经过充分沟通，双方最终达成了共识。', pinyin: 'Jīngguò chōngfèn gōutōng, shuāngfāng zuìzhōng dáchéng le gòngshí.', english: 'After thorough discussion, both sides finally reached consensus.', explanation: 'Measured executive pacing.' }
  })
];

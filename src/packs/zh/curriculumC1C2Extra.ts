import { Lesson } from '../../types';
import { mkZhLesson } from './curriculumA1A2Extra';

export const zhCurriculumC1: Lesson[] = [
  mkZhLesson({
    id: 'zh-l49', unit: 'Unit 13 · Precision & Idioms (HSK 5)', level: 'C1',
    title: 'Potential Complements: 得 / 不 + Result',
    subtitle: 'Express feasibility, capacity, and limits in crisp natural speech',
    heading: 'Verb + 得 / 不 + Result',
    body: 'Insert 得 (achievable) or 不 (unachievable) inside a verb-result compound: 听得懂 / 听不懂, 买得起 / 买不起, 来得及 / 来不及, 受得了 / 受不了.',
    examples: [
      { target: '时间还来得及，咱们别太着急。', pinyin: 'Shíjiān hái láidejí, zánmen bié tài zháojí.', english: 'There is still time to make it; let’s not rush too much.' },
      { target: '这么多工作一天之内根本做不完。', pinyin: 'Zhème duō gōngzuò yì tiān zhīnèi gēnběn zuòbuwán.', english: 'That much work simply cannot be finished within one day.' }
    ],
    choice: { prompt: 'Which means "cannot afford to buy"?', options: ['买不起', '买不懂', '买不清', '买不掉'], correctIndex: 0, explanation: '起 indicates financial or emotional capacity: 买不起.' },
    cloze: { sentence: '黑板上的小字我实在看不___。', translation: 'I really cannot see the small writing on the blackboard clearly.', answer: '清', hint: 'clearly (qīng)', explanation: '看不清 = cannot make out clearly.' },
    build: { english: 'We cannot finish eating all these dishes.', tokens: ['这些菜', '我们', '根本', '吃不完。'], answer: '这些菜我们根本吃不完。', explanation: '根本 strengthens negative potential complements.' },
    speak: { target: '时间还来得及，咱们别太着急。', pinyin: 'Shíjiān hái láidejí, zánmen bié tài zháojí.', english: 'There is still time to make it; let’s not rush too much.', explanation: 'Keep 得 light in láidejí.' }
  }),
  mkZhLesson({
    id: 'zh-l50', unit: 'Unit 13 · Precision & Idioms (HSK 5)', level: 'C1',
    title: 'Everyday Four-Character Idioms (成语)',
    subtitle: 'Elevate speaking naturally with classic high-frequency chéngyǔ',
    heading: 'Four Characters, Vivid Imagery',
    body: 'Choose idioms that fit the exact register: 一举两得 (two birds, one stone), 半途而废 (give up halfway), 循序渐进 (step by step), 画蛇添足 (overdo it).',
    examples: [
      { target: '骑车上班既省钱又锻炼身体，真是一举两得。', pinyin: 'Qíchē shàngbān jì shěngqián yòu duànliàn shēntǐ, zhēn shì yì jǔ liǎng dé.', english: 'Biking to work saves money and builds fitness — truly two birds with one stone.' },
      { target: '学习汉语贵在坚持，切忌半途而废。', pinyin: 'Xuéxí Hànyǔ guì zài jiānchí, qièjì bàntú érfèi.', english: 'Learning Chinese hinges on persistence; never give up halfway.' }
    ],
    choice: { prompt: 'Which idiom means "ruin by adding unnecessary extras"?', options: ['画蛇添足', '一举两得', '水落石出', '异口同声'], correctIndex: 0, explanation: '画蛇添足 = "add feet to a snake you drew."' },
    cloze: { sentence: '打好基础要讲究___渐进。', translation: 'Building a solid foundation calls for steady, orderly progress.', answer: '循序', hint: 'in sequence (xúnxù)', explanation: '循序渐进 = step by step.' },
    build: { english: 'The truth finally came out.', tokens: ['事情', '终于', '水落', '石出。'], answer: '事情终于水落石出。', explanation: '水落石出 = reveal the whole truth.' },
    speak: { target: '学习汉语贵在坚持，切忌半途而废。', pinyin: 'Xuéxí Hànyǔ guì zài jiānchí, qièjì bàntú érfèi.', english: 'Learning Chinese hinges on persistence; never give up halfway.', explanation: 'Cadence 2-2 across the four-character idiom.' }
  }),
  mkZhLesson({
    id: 'zh-l51', unit: 'Unit 13 · Precision & Idioms (HSK 5)', level: 'C1',
    title: 'Economics, Strategy & Business Fluency',
    subtitle: 'Discuss markets, margins, cycles, and long-term positioning',
    heading: 'Boardroom Vocabulary',
    body: 'Anchor analysis with 周期 (cycle), 盈利 (profitability), 竞争优势 (competitive edge), 投入产出比 (ROI), and 转型 (transformation).',
    examples: [
      { target: '公司正在加快数字化转型，以提升长期盈利能力。', pinyin: 'Gōngsī zhèngzài jiākuài shùzìhuà zhuǎnxíng, yǐ tíshēng chángqī yínglì nénglì.', english: 'The company is accelerating digital transformation to lift long-term profitability.' },
      { target: '在行业低谷期，现金流管理尤为关键。', pinyin: 'Zài hángyè dīgǔqī, xiànjīnliú guǎnlǐ yóuwéi guānjiàn.', english: 'During an industry downturn, cash-flow management is especially critical.' }
    ],
    choice: { prompt: 'What does 尤为关键 mean?', options: ['Hardly relevant', 'Especially critical', 'Slightly delayed', 'Roughly equal'], correctIndex: 1, explanation: '尤为 (especially) + 关键 (critical).' },
    cloze: { sentence: '我们需要提升核心___优势。', translation: 'We need to strengthen our core competitive advantage.', answer: '竞争', hint: 'competitive', explanation: '竞争优势 = competitive edge.' },
    build: { english: 'Cash flow is especially critical.', tokens: ['现金流', '管理', '尤为', '关键。'], answer: '现金流管理尤为关键。', explanation: 'Formal concise business syntax.' },
    speak: { target: '在行业低谷期，现金流管理尤为关键。', pinyin: 'Zài hángyè dīgǔqī, xiànjīnliú guǎnlǐ yóuwéi guānjiàn.', english: 'During an industry downturn, cash-flow management is especially critical.', explanation: 'Keep yóuwéi crisp and confident.' }
  }),
  mkZhLesson({
    id: 'zh-l52', unit: 'Unit 13 · Precision & Idioms (HSK 5)', level: 'C1',
    title: 'Nuance Between Near-Synonyms',
    subtitle: 'Distinguish 突然/忽然, 必须/必需, 了解/理解, and 适合/合适',
    heading: 'Subtle Collocation Precision',
    body: '合适 is an adjective (很合适) while 适合 is a verb taking an object (适合你). 了解 = know facts/background; 理解 = deeply comprehend/empathize.',
    examples: [
      { target: '这个时间安排非常合适，也很适合我。', pinyin: 'Zhège shíjiān ānpái fēicháng héshì, yě hěn shìhé wǒ.', english: 'This schedule is very suitable, and suits me well too.' },
      { target: '我虽然了解情况，但未必完全理解他的决定。', pinyin: 'Wǒ suīrán liǎojiě qíngkuàng, dàn wèibì wánquán lǐjiě tā de juédìng.', english: 'Though I know the facts, I don’t necessarily fully understand his decision.' }
    ],
    choice: { prompt: 'Which fits before a direct object: 这件外套很___你。', options: ['合适', '适合', '符合', '联合'], correctIndex: 1, explanation: '适合 takes an object directly: 适合你.' },
    cloze: { sentence: '谢谢你的___与支持。', translation: 'Thank you for your understanding and support.', answer: '理解', hint: 'empathy / understanding', explanation: '理解 conveys deep comprehension and empathy.' },
    build: { english: 'This plan suits our team.', tokens: ['这个', '方案', '很适合', '我们团队。'], answer: '这个方案很适合我们团队。', explanation: '适合 + direct object.' },
    speak: { target: '这个时间安排非常合适，也很适合我。', pinyin: 'Zhège shíjiān ānpái fēicháng héshì, yě hěn shìhé wǒ.', english: 'This schedule is very suitable, and suits me well too.', explanation: 'Contrast héshì vs. shìhé cleanly!' }
  }),
  mkZhLesson({
    id: 'zh-l53', unit: 'Unit 14 · Register & Rhetoric (HSK 5)', level: 'C1',
    title: 'Subtle Concession: 固然……但是 & 宁可……也不',
    subtitle: 'Acknowledge a rival point gracefully before advancing your thesis',
    heading: 'Academic & Debate Framing',
    body: '固然 concedes a valid point ("admittedly…") before introducing a sharper counterweight (但是/然而). 宁可 A 也不 B expresses firm principle ("would rather A than B").',
    examples: [
      { target: '速度固然重要，然而可靠性才是根本。', pinyin: 'Sùdù gùrán zhòngyào, rán’ér kěkàoxìng cái shì gēnběn.', english: 'Speed is admittedly important; however, reliability is fundamental.' },
      { target: '他宁可慢一点，也不愿牺牲质量。', pinyin: 'Tā nìngkě màn yìdiǎn, yě búyuàn xīshēng zhìliàng.', english: 'He would rather go a bit slower than sacrifice quality.' }
    ],
    choice: { prompt: 'What does 固然 signal?', options: ['Total rejection', 'Measured concession ("admittedly")', 'Sudden surprise', 'Past completion'], correctIndex: 1, explanation: '固然 grants a point before refining it.' },
    cloze: { sentence: '他___多花时间，也要把细节做好。', translation: 'He would rather spend extra time to get the details right.', answer: '宁可', hint: 'would rather', explanation: '宁可……也要 expresses firm preference.' },
    build: { english: 'Price is admittedly a factor.', tokens: ['价格', '固然是', '一个', '因素。'], answer: '价格固然是一个因素。', explanation: '固然 sits after the subject.' },
    speak: { target: '速度固然重要，然而可靠性才是根本。', pinyin: 'Sùdù gùrán zhòngyào, rán’ér kěkàoxìng cái shì gēnběn.', english: 'Speed is admittedly important; however, reliability is fundamental.', explanation: 'Stress cái shì gēnběn.' }
  }),
  mkZhLesson({
    id: 'zh-l54', unit: 'Unit 14 · Register & Rhetoric (HSK 5)', level: 'C1',
    title: 'Formal Framing: 以……为, 予以 & 加以',
    subtitle: 'Read newspapers, policy briefs, and academic abstracts effortlessly',
    heading: 'Compact Written Power Verbs',
    body: '以 A 为 B ("take A as B / focus on A"). 予以 and 加以 act as formal light verbs introducing abstract nouns (予以重视, 加以改进).',
    examples: [
      { target: '本项目以可持续发展为核心目标。', pinyin: 'Běn xiàngmù yǐ kě chíxù fāzhǎn wéi héxīn mùbiāo.', english: 'This project takes sustainable development as its core objective.' },
      { target: '对于用户反馈的问题，团队会尽快加以改进。', pinyin: 'Duìyú yònghù fǎnkuì de wèntí, tuánduì huì jǐnkuài jiāyǐ gǎijìn.', english: 'The team will promptly address and improve the issues raised by users.' }
    ],
    choice: { prompt: 'Which phrase means "pay close attention to" in formal writing?', options: ['予以高度重视', '随便看一看', '挺在意的啊', '管不了那么多'], correctIndex: 0, explanation: '予以 + abstract noun creates crisp institutional prose.' },
    cloze: { sentence: '这家医院___患者为中心。', translation: 'This hospital puts the patient at the center.', answer: '以', hint: '以…为…', explanation: '以 X 为 Y = regard/use X as Y.' },
    build: { english: 'We should improve this step promptly.', tokens: ['我们', '应当', '及时', '加以改进。'], answer: '我们应当及时加以改进。', explanation: '加以 + formal two-character verb.' },
    speak: { target: '本项目以可持续发展为核心目标。', pinyin: 'Běn xiàngmù yǐ kě chíxù fāzhǎn wéi héxīn mùbiāo.', english: 'This project takes sustainable development as its core objective.', explanation: 'Formal, measured news-anchor cadence.' }
  }),
  mkZhLesson({
    id: 'zh-l55', unit: 'Unit 14 · Register & Rhetoric (HSK 5)', level: 'C1',
    title: 'Urban Architecture, History & Heritage',
    subtitle: 'Talk fluently about hutongs, courtyards, silk roads, and renewal',
    heading: 'Cultural Precision Beyond Tour-Book Words',
    body: 'Discuss 四合院 (courtyard houses), 文化遗产 (cultural heritage), 肌理 (urban fabric), 保护与开发 (preservation and development), and 烟火气 (warm everyday life).',
    examples: [
      { target: '改造老街区时，应当保留当地独有的烟火气。', pinyin: 'Gǎizào lǎo jiēqū shí, yīngdāng bǎoliú dāngdì dúyǒu de yānhuǒqì.', english: 'When renovating old districts, we should preserve their unique everyday warmth.' },
      { target: '西安是丝绸之路的起点之一。', pinyin: 'Xī’ān shì Sīchóu zhī Lù de qǐdiǎn zhī yī.', english: 'Xi’an is one of the starting points of the Silk Road.' }
    ],
    choice: { prompt: 'What does 烟火气 fondly describe in modern Mandarin?', options: ['Air pollution', 'Warm, lively neighborhood atmosphere', 'Empty silence', 'Industrial factories'], correctIndex: 1, explanation: '烟火气 evokes cozy street food, neighbors chatting, and living culture.' },
    cloze: { sentence: '保护历史___是城市的责任。', translation: 'Protecting historic heritage is a city’s responsibility.', answer: '遗产', hint: 'heritage', explanation: '历史遗产 = historical heritage.' },
    build: { english: 'Xi’an preserves abundant historical heritage.', tokens: ['西安', '保留了', '丰富的', '历史遗产。'], answer: '西安保留了丰富的历史遗产。', explanation: '保留 = preserve / retain.' },
    speak: { target: '改造老街区时，应当保留当地独有的烟火气。', pinyin: 'Gǎizào lǎo jiēqū shí, yīngdāng bǎoliú dāngdì dúyǒu de yānhuǒqì.', english: 'When renovating old districts, we should preserve their unique everyday warmth.', explanation: 'Warm reflective emphasis on yānhuǒqì.' }
  }),
  mkZhLesson({
    id: 'zh-l56', unit: 'Unit 14 · Register & Rhetoric (HSK 5)', level: 'C1',
    title: 'Science, Medicine & AI Discourse',
    subtitle: 'Read and explain research findings accurately without jargon blur',
    heading: 'Evidence-Based Mandarin',
    body: 'Frame studies with 数据表明 (data indicates), 临床验证 (clinical validation), 相关性 (correlation), 局限性 (limitations), and 突破 (breakthrough).',
    examples: [
      { target: '初步数据表明，该方法显著降低了误诊率。', pinyin: 'Chūbù shùjù biǎomíng, gāi fāngfǎ xiǎnzhù jiàngdī le wùzhěnlǜ.', english: 'Preliminary data shows this method markedly reduced the misdiagnosis rate.' },
      { target: '在推广之前，仍需更大规模的临床验证。', pinyin: 'Zài tuīguǎng zhīqián, réng xū gèng dà guīmó de línchuáng yànzhèng.', english: 'Before wider adoption, larger-scale clinical validation is still needed.' }
    ],
    choice: { prompt: 'Which word means "limitations" of a study?', options: ['突破', '局限性', '相关性', '准确率'], correctIndex: 1, explanation: '局限性 = methodological or practical limitations.' },
    cloze: { sentence: '初步数据___这个假设成立。', translation: 'Preliminary data indicates this hypothesis holds.', answer: '表明', hint: 'indicates', explanation: '数据表明 = the data shows/indicates.' },
    build: { english: 'Clinical validation takes time.', tokens: ['临床', '验证', '需要', '时间。'], answer: '临床验证需要时间。', explanation: 'Crisp research phrasing.' },
    speak: { target: '初步数据表明，该方法显著降低了误诊率。', pinyin: 'Chūbù shùjù biǎomíng, gāi fāngfǎ xiǎnzhù jiàngdī le wùzhěnlǜ.', english: 'Preliminary data shows this method markedly reduced the misdiagnosis rate.', explanation: 'Notice formal 该 meaning "this/the said."' }
  }),
  mkZhLesson({
    id: 'zh-l57', unit: 'Unit 15 · Mastery Expression (HSK 5)', level: 'C1',
    title: 'Cause & Attribution: 由于, 鉴于 & 归功于',
    subtitle: 'Assign credit, blame, and context with editorial clarity',
    heading: 'Formal Causality Beyond 因为',
    body: '由于 (owing to — neutral/formal), 鉴于 (in view of a known situation), 归功于 (credit to), 归咎于 (attribute blame to).',
    examples: [
      { target: '此次成功很大程度上归功于团队的紧密协作。', pinyin: 'Cǐcì chénggōng hěn dà chéngdù shàng guīgōng yú tuánduì de jǐnmì xiézuò.', english: 'This success is largely credited to tight team collaboration.' },
      { target: '鉴于天气恶劣，航班已推迟至明天上午。', pinyin: 'Jiànyú tiānqì èliè, hángbān yǐ tuīchí zhì míngtiān shàngwǔ.', english: 'In view of severe weather, the flight has been postponed until tomorrow morning.' }
    ],
    choice: { prompt: 'Which phrase credits someone positively for a success?', options: ['归功于', '归咎于', '受限于', '屈服于'], correctIndex: 0, explanation: '归功于 = attribute merit/success to.' },
    cloze: { sentence: '___近期变化，我们更新了计划。', translation: 'In view of recent changes, we updated the plan.', answer: '鉴于', hint: 'in view of', explanation: '鉴于 opens a formal contextual reason.' },
    build: { english: 'Success owes much to teamwork.', tokens: ['成功', '归功于', '大家的', '协作。'], answer: '成功归功于大家的协作。', explanation: 'X 归功于 Y.' },
    speak: { target: '鉴于天气恶劣，航班已推迟至明天上午。', pinyin: 'Jiànyú tiānqì èliè, hángbān yǐ tuīchí zhì míngtiān shàngwǔ.', english: 'In view of severe weather, the flight has been postponed until tomorrow morning.', explanation: 'Watch crisp falling tones in èliè.' }
  }),
  mkZhLesson({
    id: 'zh-l58', unit: 'Unit 15 · Mastery Expression (HSK 5)', level: 'C1',
    title: 'Storytelling Flow, Pacing & Flashbacks',
    subtitle: 'Weave vivid anecdotes using 当时, 原来, 结果, and 谁知',
    heading: 'Turning Events Into Compelling Narrative',
    body: 'Use 当时 (at the time), 原来 (it turned out!), 谁知 / 没想到 (little did anyone expect), and 至今 (to this day) to give stories heartbeat.',
    examples: [
      { target: '我以为错过了末班车，谁知它正好晚点了五分钟。', pinyin: 'Wǒ yǐwéi cuòguò le mòbānchē, shéi zhī tā zhènghǎo wǎndiǎn le wǔ fēnzhōng.', english: 'I thought I missed the last train; little did I know it was five minutes late.' },
      { target: '原来他早就搬回杭州住了。', pinyin: 'Yuánlái tā zǎo jiù bān huí Hángzhōu zhù le.', english: 'It turns out he moved back to Hangzhou a long time ago!' }
    ],
    choice: { prompt: 'Which phrase marks a mistaken prior assumption ("I mistakenly thought…")?', options: ['以为', '认为', '确认', '希望'], correctIndex: 0, explanation: '以为 implies the belief turned out to be wrong.' },
    cloze: { sentence: '___她才是这个项目的负责人！', translation: 'It turns out she is actually the project lead!', answer: '原来', hint: 'it turns out', explanation: '原来 marks a sudden realization.' },
    build: { english: 'I mistakenly thought it was closed.', tokens: ['我', '以为', '今天', '关门了。'], answer: '我以为今天关门了。', explanation: '以为 sets up the twist.' },
    speak: { target: '原来他早就搬回杭州住了。', pinyin: 'Yuánlái tā zǎo jiù bān huí Hángzhōu zhù le.', english: 'It turns out he moved back to Hangzhou a long time ago!', explanation: 'Bright realization tone on yuánlái.' }
  }),
  mkZhLesson({
    id: 'zh-l59', unit: 'Unit 15 · Mastery Expression (HSK 5)', level: 'C1',
    title: 'Evaluating Evidence & Expressing Skepticism',
    subtitle: 'Say "not necessarily", "arguably", and "it remains to be seen"',
    heading: 'Measured Intellectual Caution',
    body: 'Avoid overstating with 未必 (not necessarily), 尚待观察 (remains to be seen), 不可否认 (undeniably), and 片面 (one-sided).',
    examples: [
      { target: '短期波动未必代表长期趋势发生了改变。', pinyin: 'Duǎnqī bōdòng wèibì dàibiǎo chángqī qūshì fāshēng le gǎibiàn.', english: 'Short-term volatility does not necessarily mean the long-term trend has changed.' },
      { target: '这一政策的长期效果尚待观察。', pinyin: 'Zhè yī zhèngcè de chángqī xiàoguǒ shàngdài guānchá.', english: 'The long-term effect of this policy remains to be seen.' }
    ],
    choice: { prompt: 'What does 未必 mean?', options: ['Certainly must', 'Not necessarily', 'Never again', 'Always true'], correctIndex: 1, explanation: '未必 = might not / not necessarily.' },
    cloze: { sentence: '这种说法未免有些___。', translation: 'That claim is somewhat one-sided.', answer: '片面', hint: 'one-sided', explanation: '片面 = partial / one-sided.' },
    build: { english: 'The outcome remains to be seen.', tokens: ['最终', '结果', '尚待', '观察。'], answer: '最终结果尚待观察。', explanation: '尚待 = still awaits.' },
    speak: { target: '短期波动未必代表长期趋势发生了改变。', pinyin: 'Duǎnqī bōdòng wèibì dàibiǎo chángqī qūshì fāshēng le gǎibiàn.', english: 'Short-term volatility does not necessarily mean the long-term trend has changed.', explanation: 'Calm analytical cadence.' }
  }),
  mkZhLesson({
    id: 'zh-l60', unit: 'Unit 15 · Mastery Expression (HSK 5)', level: 'C1',
    title: 'Giving Polished Presentations & Q&A',
    subtitle: 'Open strongly, signpost transitions, and handle tough questions',
    heading: 'Stage Presence in Mandarin',
    body: 'Signpost smoothly with 首先……其次……最后……, pivot with 换言之 (in other words), and summarize with 综上所述 (to sum up).',
    examples: [
      { target: '换言之，真正的瓶颈在于执行而非构想。', pinyin: 'Huànyánzhī, zhēnzhèng de píngjǐng zàiyú zhíxíng ér fēi gòuxiǎng.', english: 'In other words, the real bottleneck lies in execution rather than conception.' },
      { target: '综上所述，分阶段推进是最稳妥的选择。', pinyin: 'Zōngshàng suǒshù, fēn jiēduàn tuījìn shì zuì wěntuǒ de xuǎnzé.', english: 'To sum up, advancing in phases is the safest choice.' }
    ],
    choice: { prompt: 'Which phrase cleanly introduces a recap ("In summary")?', options: ['综上所述', '顺便问下', '话说回来', '顺理成章'], correctIndex: 0, explanation: '综上所述 = based on all stated above.' },
    cloze: { sentence: '___，我们需要兼顾速度与安全。', translation: 'In other words, we must balance speed and safety.', answer: '换言之', hint: 'in other words', explanation: '换言之 = put another way.' },
    build: { english: 'We should advance in phases.', tokens: ['我们', '应当', '分阶段', '推进。'], answer: '我们应当分阶段推进。', explanation: 'Crisp keynote wording.' },
    speak: { target: '综上所述，分阶段推进是最稳妥的选择。', pinyin: 'Zōngshàng suǒshù, fēn jiēduàn tuījìn shì zuì wěntuǒ de xuǎnzé.', english: 'To sum up, advancing in phases is the safest choice.', explanation: 'Pause gently after 综上所述.' }
  })
];

export const zhCurriculumC2: Lesson[] = [
  mkZhLesson({
    id: 'zh-l61', unit: 'Unit 16 · Literary & Classical Echoes (HSK 6)', level: 'C2',
    title: 'Classical Grammar Inside Modern Prose (文言虚词)',
    subtitle: 'Wield 之, 其, 而, 与, and 以 naturally in elevated Mandarin',
    heading: 'Why Modern Editors Still Borrow from Classical Chinese',
    body: '之 (formal 的), 其 (his/its/that), 而 (contrastive "yet" or linking), and 非 (not) give modern Chinese remarkable compression and elegance.',
    examples: [
      { target: '其意义之深远，远超当时的预料。', pinyin: 'Qí yìyì zhī shēnyuǎn, yuǎn chāo dāngshí de yùliào.', english: 'The depth of its significance far exceeded expectations at the time.' },
      { target: '简而精，远胜繁而空。', pinyin: 'Jiǎn ér jīng, yuǎn shèng fán ér kōng.', english: 'Brief yet refined far surpasses wordy yet hollow.' }
    ],
    choice: { prompt: 'In elevated prose, what is the closest modern match for 其?', options: ['它的', '我的', '是否', '为什么'], correctIndex: 0, explanation: '其 functions as a crisp 3rd-person possessive or demonstrative.' },
    cloze: { sentence: '此举___偶然，而是长期积累的结果。', translation: 'This move is not accidental, but the result of long accumulation.', answer: '非', hint: 'classical not', explanation: '非……而是 = not X, rather Y.' },
    build: { english: 'Simple yet refined wins out.', tokens: ['简而精，', '远胜', '繁而空。'], answer: '简而精，远胜繁而空。', explanation: 'Parallel classical symmetry.' },
    speak: { target: '简而精，远胜繁而空。', pinyin: 'Jiǎn ér jīng, yuǎn shèng fán ér kōng.', english: 'Brief yet refined far surpasses wordy yet hollow.', explanation: 'Rhythmic pause at the comma.' }
  }),
  mkZhLesson({
    id: 'zh-l62', unit: 'Unit 16 · Literary & Classical Echoes (HSK 6)', level: 'C2',
    title: 'Rhetorical Antithesis: 不在于……而在于',
    subtitle: 'Craft memorable theses with balanced contrast',
    heading: 'High-Impact Editorial Structure',
    body: 'Contrast a surface view with the deeper truth using 不在于 A，而在于 B ("does not lie in A, but in B") or 非关 A，实乃 B.',
    examples: [
      { target: '真正的富足不在于拥有多少，而在于内心笃定。', pinyin: 'Zhēnzhèng de fùzú bú zàiyú yōngyǒu duōshao, ér zàiyú nèixīn dǔdìng.', english: 'True abundance lies not in how much one owns, but in inner steadiness.' },
      { target: '沟通的难点不在于表达，而在于倾听。', pinyin: 'Gōutōng de nándiǎn bú zàiyú biǎodá, ér zàiyú qīngtīng.', english: 'The hardest part of communication lies not in speaking, but in listening.' }
    ],
    choice: { prompt: 'Which phrase completes 不在于……___……?', options: ['而在于', '因为', '所以', '并且'], correctIndex: 0, explanation: '不在于……而在于 creates balanced antithesis.' },
    cloze: { sentence: '关键___速度，而在于方向。', translation: 'The key lies not in speed, but in direction.', answer: '不在于', hint: 'does not lie in', explanation: 'Pair 不在于 with 而在于.' },
    build: { english: 'Strength lies not in loudness, but in clarity.', tokens: ['力量', '不在于', '声大，', '而在于', '清晰。'], answer: '力量不在于声大，而在于清晰。', explanation: 'Symmetric phrasing sticks.' },
    speak: { target: '沟通的难点不在于表达，而在于倾听。', pinyin: 'Gōutōng de nándiǎn bú zàiyú biǎodá, ér zàiyú qīngtīng.', english: 'The hardest part of communication lies not in speaking, but in listening.', explanation: 'Contrast biǎodá and qīngtīng calmly.' }
  }),
  mkZhLesson({
    id: 'zh-l63', unit: 'Unit 16 · Literary & Classical Echoes (HSK 6)', level: 'C2',
    title: 'Subtle Change & Influence Idioms',
    subtitle: 'Master 潜移默化, 润物无声, 兼容并蓄 & 行稳致远',
    heading: 'Abstract Idioms of Mature Chinese',
    body: 'These idioms appear daily in essays, speeches, and commentary: 潜移默化 (subtle shaping), 润物无声 (quiet nourishment), 兼容并蓄 (inclusive synthesis).',
    examples: [
      { target: '好的教育往往润物无声，却影响一生。', pinyin: 'Hǎo de jiàoyù wǎngwǎng rùnwù wúshēng, què yǐngxiǎng yìshēng.', english: 'Great education often nourishes quietly, yet shapes a lifetime.' },
      { target: '文化因交流而多彩，因兼容并蓄而长青。', pinyin: 'Wénhuà yīn jiāoliú ér duōcǎi, yīn jiānróng bìngxù ér chángqīng.', english: 'Culture grows rich through exchange and endures through inclusive openness.' }
    ],
    choice: { prompt: 'Which idiom describes quiet, unannounced positive influence?', options: ['润物无声', '雷厉风行', '大刀阔斧', '咄咄逼人'], correctIndex: 0, explanation: 'From Du Fu’s rain poem: moistens all things silently.' },
    cloze: { sentence: '环境对人的影响常常是___默化。', translation: 'An environment’s influence is often subtle and imperceptible.', answer: '潜移', hint: 'qiányí', explanation: '潜移默化 = imperceptible gradual influence.' },
    build: { english: 'Keep steady to travel far.', tokens: ['唯有', '定力，', '方能', '行稳致远。'], answer: '唯有定力，方能行稳致远。', explanation: '唯有……方能 = only… can.' },
    speak: { target: '好的教育往往润物无声，却影响一生。', pinyin: 'Hǎo de jiàoyù wǎngwǎng rùnwù wúshēng, què yǐngxiǎng yìshēng.', english: 'Great education often nourishes quietly, yet shapes a lifetime.', explanation: 'Soft lyrical pacing.' }
  }),
  mkZhLesson({
    id: 'zh-l64', unit: 'Unit 16 · Literary & Classical Echoes (HSK 6)', level: 'C2',
    title: 'Legal, Policy & Institutional Reading',
    subtitle: 'Decode regulations, white papers, and executive statements swiftly',
    heading: 'Institutional Precision',
    body: 'Recognize key frames: 严禁 (strictly prohibit), 拟于 (scheduled to), 履行职责 (fulfill duties), 统筹兼顾 (coordinate holistically).',
    examples: [
      { target: '相关部门须统筹兼顾效率与公平原则。', pinyin: 'Xiāngguān bùmén xū tǒngchóu jiāngù xiàolǜ yǔ gōngpíng yuánzé.', english: 'Relevant departments must balance efficiency and fairness holistically.' },
      { target: '新规拟于明年一月起正式施行。', pinyin: 'Xīnguī nǐ yú míngnián yīyuè qǐ zhèngshì shīxíng.', english: 'The new regulation is slated to take effect formally starting next January.' }
    ],
    choice: { prompt: 'What does 拟于 mean in announcements?', options: ['Refuses to', 'Is planned/slated to', 'Already canceled', 'Secretly hopes'], correctIndex: 1, explanation: '拟于 = intends/is scheduled to (on date).' },
    cloze: { sentence: '团队必须认真___自身职责。', translation: 'The team must earnestly fulfill its duties.', answer: '履行', hint: 'fulfill', explanation: '履行职责 = fulfill obligations/duties.' },
    build: { english: 'Coordinate both quality and pace.', tokens: ['必须', '统筹', '兼顾', '质量与进度。'], answer: '必须统筹兼顾质量与进度。', explanation: '统筹兼顾 = plan holistically.' },
    speak: { target: '新规拟于明年一月起正式施行。', pinyin: 'Xīnguī nǐ yú míngnián yīyuè qǐ zhèngshì shīxíng.', english: 'The new regulation is slated to take effect formally starting next January.', explanation: 'Neutral broadcast clarity.' }
  }),
  mkZhLesson({
    id: 'zh-l65', unit: 'Unit 17 · Style, Wit & Nuance (HSK 6)', level: 'C2',
    title: 'Understatement, Irony & Conversational Wit',
    subtitle: 'Catch dry humor, playful hedging, and polite sarcasm',
    heading: 'Reading Between the Characters',
    body: 'Native Mandarin softens barbs or jokes with 倒也不是 ("well, not exactly"), 可不是嘛 ("isn’t that the truth!"), and 哪里哪里 (humble deflection of praise).',
    examples: [
      { target: '倒也不是不行，只是得再斟酌一下。', pinyin: 'Dào yě bú shì bùxíng, zhǐshì děi zài zhēnzhuó yíxià.', english: 'It’s not that it’s impossible — we just need to mull it over a bit more.' },
      { target: '可不是嘛，今年冬天冷得出奇。', pinyin: 'Kě bú shì ma, jīnnián dōngtiān lěng de chūqí.', english: 'Tell me about it — this winter has been unusually cold!' }
    ],
    choice: { prompt: 'What does 可不是嘛 express in warm conversation?', options: ['Strong disagreement', 'Wholehearted agreement', 'Confusion', 'Goodbye'], correctIndex: 1, explanation: '可不是嘛 = "You can say that again / exactly!"' },
    cloze: { sentence: '这件事还需要仔细___一下。', translation: 'This matter still needs careful weighing.', answer: '斟酌', hint: 'deliberate (zhēnzhuó)', explanation: '斟酌 = weigh wording or choices carefully.' },
    build: { english: 'Well, it is not impossible.', tokens: ['倒也', '不是', '完全', '不行。'], answer: '倒也不是完全不行。', explanation: '倒也 gives subtle wry concession.' },
    speak: { target: '倒也不是不行，只是得再斟酌一下。', pinyin: 'Dào yě bú shì bùxíng, zhǐshì děi zài zhēnzhuó yíxià.', english: 'It’s not that it’s impossible — we just need to mull it over a bit more.', explanation: 'Relaxed conversational cadence.' }
  }),
  mkZhLesson({
    id: 'zh-l66', unit: 'Unit 17 · Style, Wit & Nuance (HSK 6)', level: 'C2',
    title: 'Translation Craft: 信, 达, 雅',
    subtitle: 'Move beyond literal calques to natural English ↔ Mandarin rhythm',
    heading: 'Faithfulness, Clarity & Elegance',
    body: 'Yan Fu’s classic triad guides mastery: 信 (faithful to meaning), 达 (smooth & lucid), 雅 (aptly refined in register). Avoid clumsy translationese (翻译腔).',
    examples: [
      { target: '好译文读起来应当浑然天成，不留翻译腔。', pinyin: 'Hǎo yìwén dú qǐlái yīngdāng húnrán tiānchéng, bù liú fānyìqiāng.', english: 'A fine translation should read seamlessly, free of awkward translationese.' },
      { target: '意译往往比死板的直译更能传递神韵。', pinyin: 'Yìyì wǎngwǎng bǐ sǐbǎn de zhíyì gèng néng chuándì shényùn.', english: 'Free sense-for-sense translation often conveys spirit better than stiff literalism.' }
    ],
    choice: { prompt: 'What does 翻译腔 criticize?', options: ['Fast typing', 'Stiff unnatural "translationese"', 'Poetic rhyming', 'Regional accents'], correctIndex: 1, explanation: '翻译腔 refers to awkward phrasing borrowed literally from a source language.' },
    cloze: { sentence: '译文既要忠实原意，又须力求浑然___。', translation: 'A translation must stay faithful and feel effortlessly natural.', answer: '天成', hint: 'húnrán tiānchéng', explanation: '浑然天成 = seamless, as if formed by nature.' },
    build: { english: 'Good writing conveys spirit, not just words.', tokens: ['好文字', '重在', '传神', '达意。'], answer: '好文字重在传神达意。', explanation: '传神达意 = capture spirit and meaning.' },
    speak: { target: '好译文读起来应当浑然天成，不留翻译腔。', pinyin: 'Hǎo yìwén dú qǐlái yīngdāng húnrán tiānchéng, bù liú fānyìqiāng.', english: 'A fine translation should read seamlessly, free of awkward translationese.', explanation: 'Balanced crisp editorial phrasing.' }
  }),
  mkZhLesson({
    id: 'zh-l67', unit: 'Unit 17 · Style, Wit & Nuance (HSK 6)', level: 'C2',
    title: 'Philosophy, Aesthetics & Traditional Arts',
    subtitle: 'Discuss calligraphy, ink painting, tea ceremony, and minimalism',
    heading: 'The Art of Negative Space (留白)',
    body: 'Key aesthetic concepts unlock deep cultural conversation: 留白 (intentional empty space), 意境 (poetic atmosphere), 匠心 (craftsmanship), 张弛有度 (balanced tension & ease).',
    examples: [
      { target: '中国山水画讲究留白，少即是多。', pinyin: 'Zhōngguó shānshuǐhuà jiǎngjiu liúbái, shǎo jí shì duō.', english: 'Chinese landscape painting prizes negative space: less is more.' },
      { target: '好的作品往往在克制中显出意境。', pinyin: 'Hǎo de zuòpǐn wǎngwǎng zài kèzhì zhōng xiǎnchū yìjìng.', english: 'Great works often reveal poetic atmosphere through restraint.' }
    ],
    choice: { prompt: 'What does 留白 mean in Chinese ink painting and design?', options: ['Paint completely black', 'Leave intentional blank space', 'Frame in bright gold', 'Add extra signatures'], correctIndex: 1, explanation: '留白 invites the viewer’s imagination to fill quiet empty space.' },
    cloze: { sentence: '这件陶瓷处处体现出匠___独运。', translation: 'This ceramic piece shows original craftsmanship throughout.', answer: '心', hint: 'jiàngxīn', explanation: '匠心独运 = ingenious artistry.' },
    build: { english: 'Restraint reveals poetic depth.', tokens: ['克制', '之中', '方显', '意境。'], answer: '克制之中方显意境。', explanation: 'Compact literary statement.' },
    speak: { target: '中国山水画讲究留白，少即是多。', pinyin: 'Zhōngguó shānshuǐhuà jiǎngjiu liúbái, shǎo jí shì duō.', english: 'Chinese landscape painting prizes negative space: less is more.', explanation: 'Calm reflective delivery.' }
  }),
  mkZhLesson({
    id: 'zh-l68', unit: 'Unit 17 · Style, Wit & Nuance (HSK 6)', level: 'C2',
    title: 'Psychology, Reflection & Emotional Granularity',
    subtitle: 'Name complex feelings beyond 高兴 and 难过',
    heading: 'Nuanced Inner Vocabulary',
    body: 'Upgrade emotional precision with 释怀 (make peace with), 笃定 (quietly certain), 焦灼 (anxious/uneasy), 怅然 (wistful), and 共情 (empathy).',
    examples: [
      { target: '时间会让人慢慢学会与过去释怀。', pinyin: 'Shíjiān huì ràng rén mànmàn xuéhuì yǔ guòqù shìhuái.', english: 'Time teaches people slowly to make peace with the past.' },
      { target: '真正的共情不是评判，而是安安静静地陪伴。', pinyin: 'Zhēnzhèng de gòngqíng bú shì píngpàn, ér shì ān’ān jìngjìng de péibàn.', english: 'True empathy is not judging, but quietly accompanying.' }
    ],
    choice: { prompt: 'Which word describes finally letting go and making peace with the past?', options: ['释怀', '焦灼', '执迷', '怨恨'], correctIndex: 0, explanation: '释怀 = release lingering hurt and find peace.' },
    cloze: { sentence: '面对未知，她依然保持内心___。', translation: 'Facing the unknown, she stayed quietly steady inside.', answer: '笃定', hint: 'dǔdìng', explanation: '笃定 = serene conviction.' },
    build: { english: 'Empathy listens without judging.', tokens: ['共情', '就是', '不带评判地', '倾听。'], answer: '共情就是不带评判地倾听。', explanation: 'Clear reflective definition.' },
    speak: { target: '时间会让人慢慢学会与过去释怀。', pinyin: 'Shíjiān huì ràng rén mànmàn xuéhuì yǔ guòqù shìhuái.', english: 'Time teaches people slowly to make peace with the past.', explanation: 'Soft gentle cadence.' }
  }),
  mkZhLesson({
    id: 'zh-l69', unit: 'Unit 18 · Native Command (HSK 6+)', level: 'C2',
    title: 'Geopolitics, Global Trade & Diplomacy',
    subtitle: 'Parse calm diplomatic phrasing and mutual-interest frameworks',
    heading: 'Measured Multilateral Language',
    body: 'Track nuances of 互利共赢 (mutual benefit), 求同存异 (seek common ground while reserving differences), 审慎 (prudent), and 博弈 (strategic interplay).',
    examples: [
      { target: '各方应在求同存异的基础上保持建设性对话。', pinyin: 'Gèfāng yīng zài qiútóng cúnyì de jīchǔ shàng bǎochí jiànshèxìng duìhuà.', english: 'All sides should sustain constructive dialogue by seeking common ground while respecting differences.' },
      { target: '在全球化退潮之际，供应链韧性显得尤为珍贵。', pinyin: 'Zài quánqiúhuà tuìcháo zhī jì, gōngyìngliàn rènxìng xiǎnde yóuwéi zhēnguì.', english: 'As globalization ebbs, supply-chain resilience looks especially valuable.' }
    ],
    choice: { prompt: 'What does 求同存异 mean?', options: ['Demand full uniformity', 'Seek common ground, reserve differences', 'Freeze all talks', 'Withdraw abruptly'], correctIndex: 1, explanation: 'Classic diplomatic maxim for pragmatic cooperation.' },
    cloze: { sentence: '当前决策需要保持高度___。', translation: 'Current decisions demand high prudence.', answer: '审慎', hint: 'prudent', explanation: '审慎 = careful and circumspect.' },
    build: { english: 'Build resilience in uncertain times.', tokens: ['在变局中', '筑牢', '长期', '韧性。'], answer: '在变局中筑牢长期韧性。', explanation: 'Crisp policy tone.' },
    speak: { target: '各方应在求同存异的基础上保持建设性对话。', pinyin: 'Gèfāng yīng zài qiútóng cúnyì de jīchǔ shàng bǎochí jiànshèxìng duìhuà.', english: 'All sides should sustain constructive dialogue by seeking common ground while respecting differences.', explanation: 'Steady diplomatic pace.' }
  }),
  mkZhLesson({
    id: 'zh-l70', unit: 'Unit 18 · Native Command (HSK 6+)', level: 'C2',
    title: 'Keynote Storytelling & Memorable Closings',
    subtitle: 'Structure talks with tension, metaphor, and resonant endings',
    heading: 'Rhythm of Great Mandarin Speeches',
    body: 'Vary sentence length deliberately: pair a sweeping complex clause with a crisp four-character punchline so listeners remember the line days later.',
    examples: [
      { target: '与其在原地担忧风暴，不如学会在雨中稳步前行。', pinyin: 'Yǔqí zài yuándì dānyōu fēngbào, bùrú xuéhuì zài yǔ zhōng wěnbù qiánxíng.', english: 'Rather than dread the storm standing still, learn to stride steadily through the rain.' },
      { target: '每一步微小而笃定的选择，终将汇聚成远方的答案。', pinyin: 'Měi yí bù wēixiǎo ér dǔdìng de xuǎnzé, zhōngjiāng huìjù chéng yuǎnfāng de dá’àn.', english: 'Every small, steady choice eventually gathers into the answer ahead.' }
    ],
    choice: { prompt: 'Which pair means "rather than X, it is better to Y"?', options: ['与其……不如', '虽然……但是', '即使……也', '既然……就'], correctIndex: 0, explanation: '与其……不如 frames crisp persuasive comparisons.' },
    cloze: { sentence: '___空谈理想，不如脚踏实地行动。', translation: 'Rather than talk vaguely of ideals, act steadily on the ground.', answer: '与其', hint: 'rather than', explanation: '与其 opens the rejected option.' },
    build: { english: 'Every steady step gathers into answers.', tokens: ['每一步', '积累，', '终将', '成答案。'], answer: '每一步积累，终将成答案。', explanation: '终将 = will ultimately.' },
    speak: { target: '与其在原地担忧风暴，不如学会在雨中稳步前行。', pinyin: 'Yǔqí zài yuándì dānyōu fēngbào, bùrú xuéhuì zài yǔ zhōng wěnbù qiánxíng.', english: 'Rather than dread the storm standing still, learn to stride steadily through the rain.', explanation: 'Deliver with warm conviction.' }
  }),
  mkZhLesson({
    id: 'zh-l71', unit: 'Unit 18 · Native Command (HSK 6+)', level: 'C2',
    title: 'Colloquial Fluency, Particles & Regional Flavor',
    subtitle: 'Sound effortlessly natural with 嘛, 呗, 呢, and crisp idioms',
    heading: 'Mastery Means Switching Down Too',
    body: 'C2 speakers command BOTH formal prose and relaxed chat: 嘛 (obviously/gentle), 呗 (casual "well, just…"), 行啊 (sounds good!), 算了吧 (never mind/let it go).',
    examples: [
      { target: '多大点儿事嘛，别往心里去！', pinyin: 'Duō dà diǎnr shì ma, bié wǎng xīn lǐ qù!', english: 'Oh, it’s no big deal at all — don’t take it to heart!' },
      { target: '既然赶不上这趟，就等下一班呗。', pinyin: 'Jìrán gǎn bu shàng zhè tàng, jiù děng xià yì bān bei.', english: 'Since we can’t catch this one, we’ll just wait for the next one!' }
    ],
    choice: { prompt: 'What warmth does 别往心里去 convey?', options: ['Stay angry longer', 'Don’t take it to heart', 'Remember every detail', 'Leave right now'], correctIndex: 1, explanation: 'Kind everyday reassurance to let something go.' },
    cloze: { sentence: '算了___，明天再说。', translation: 'Forget it, let’s deal with it tomorrow.', answer: '吧', hint: 'soft resigning particle', explanation: '算了吧 = never mind / leave it.' },
    build: { english: 'Oh, it is really no big deal!', tokens: ['多大', '点儿事', '嘛，', '别在意！'], answer: '多大点儿事嘛，别在意！', explanation: 'Natural relaxed Beijing/northern cadence.' },
    speak: { target: '多大点儿事嘛，别往心里去！', pinyin: 'Duō dà diǎnr shì ma, bié wǎng xīn lǐ qù!', english: 'Oh, it’s no big deal at all — don’t take it to heart!', explanation: 'Bouncy comforting tone.' }
  }),
  mkZhLesson({
    id: 'zh-l72', unit: 'Unit 18 · Native Command (HSK 6+)', level: 'C2',
    title: 'Capstone: Register Switching in Real Time',
    subtitle: 'Say the same idea as a friend, a colleague, and an essayist',
    heading: 'One Core Thought, Three Voices',
    body: 'True mastery is effortless agility: Casual (这事得慢慢来), Professional (建议分阶段推进), Literary (冰冻三尺非一日之寒，唯有循序渐进方能成事).',
    examples: [
      { target: '口语：学语言急不得，得一点一点磨。', pinyin: 'Kǒuyǔ: Xué yǔyán jí bu dé, děi yìdiǎn yìdiǎn mó.', english: 'Spoken: You can’t rush a language; you chip away bit by bit.' },
      { target: '书面：语言习得贵在持之以恒，不可一蹴而就。', pinyin: 'Shūmiàn: Yǔyán xídé guì zài chí zhī yǐ héng, bùkě yícù érjiù.', english: 'Written: Language acquisition prizes perseverance and cannot be achieved overnight.' }
    ],
    choice: { prompt: 'What does 一蹴而就 mean?', options: ['Accomplish in one easy bound', 'Fail after ten tries', 'Travel by foot', 'Work slowly in teams'], correctIndex: 0, explanation: '不可一蹴而就 = cannot succeed overnight.' },
    cloze: { sentence: '任何卓越的能力都需要持之以___。', translation: 'Every remarkable skill requires unwavering persistence.', answer: '恒', hint: 'chéngyǔ chí zhī yǐ héng', explanation: '持之以恒 = persevere steadily.' },
    build: { english: 'Language cannot be mastered overnight.', tokens: ['语言', '习得', '不可', '一蹴而就。'], answer: '语言习得不可一蹴而就。', explanation: 'Capstone C2 synthesis.' },
    speak: { target: '语言习得贵在持之以恒，不可一蹴而就。', pinyin: 'Yǔyán xídé guì zài chí zhī yǐ héng, bùkě yícù érjiù.', english: 'Language acquisition prizes perseverance and cannot be achieved overnight.', explanation: 'Deliver cleanly as your C2 milestone!' }
  })
];

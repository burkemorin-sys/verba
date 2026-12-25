import { Lesson } from '../../types';

interface Spec {
  id: string;
  unit: string;
  level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  title: string;
  subtitle: string;
  durationMin?: number;
  heading: string;
  body: string;
  tip?: string;
  examples: { target: string; pinyin: string; english: string }[];
  choice: { prompt: string; options: string[]; correctIndex: number; explanation: string };
  cloze: { sentence: string; translation: string; answer: string; hint?: string; explanation: string };
  build: { english: string; tokens: string[]; answer: string; explanation: string };
  speak: { target: string; pinyin: string; english: string; explanation: string };
}

export function mkZhLesson(s: Spec): Lesson {
  return {
    id: s.id,
    unit: s.unit,
    level: s.level,
    title: s.title,
    subtitle: s.subtitle,
    durationMin: s.durationMin ?? 7,
    concepts: [{ heading: s.heading, body: s.body, tip: s.tip, examples: s.examples }],
    exercises: [
      { type: 'choice', ...s.choice },
      { type: 'cloze', ...s.cloze },
      { type: 'build', ...s.build },
      { type: 'speak', ...s.speak }
    ]
  };
}

export const zhCurriculumA1Extra: Lesson[] = [
  mkZhLesson({
    id: 'zh-l5', unit: 'Unit 2 · Everyday Life (HSK 1)', level: 'A1',
    title: 'Numbers 0–100, Prices & Phone Numbers',
    subtitle: 'Count effortlessly, read room/phone numbers, and ask prices',
    heading: 'Zero to One Hundred in Seconds',
    body: 'Mandarin numbers are completely regular: 11 is 十一 (10-1), 25 is 二十五 (2-10-5). In phone numbers and room numbers, 1 is often read yāo (幺) so it never gets confused with 7 (qī).',
    tip: 'Ask prices with 多少钱 (duōshao qián) and answer with 块 (kuài) in daily speech.',
    examples: [
      { target: '这个杯子三十五块钱。', pinyin: 'Zhège bēizi sānshíwǔ kuài qián.', english: 'This cup costs thirty-five yuan.' },
      { target: '我的房间号是三零幺。', pinyin: 'Wǒ de fángjiān hào shì sān líng yāo.', english: 'My room number is 301.' }
    ],
    choice: { prompt: 'How do you say 48 in Mandarin?', options: ['四十八', '八十四', '四十零', '四八十'], correctIndex: 0, explanation: '48 = 四 (4) + 十 (10) + 八 (8).' },
    cloze: { sentence: '请问，这个___钱？', translation: 'Excuse me, how much is this?', answer: '多少', hint: 'how much', explanation: '多少钱 asks for prices.' },
    build: { english: 'This cup is twenty yuan.', tokens: ['这个', '杯子', '二十', '块钱。'], answer: '这个杯子二十块钱。', explanation: 'Numbers + 块钱 directly follow the noun.' },
    speak: { target: '请问，这个多少钱？', pinyin: 'Qǐngwèn, zhège duōshao qián?', english: 'Excuse me, how much is this?', explanation: 'Keep shao neutral in duōshao.' }
  }),
  mkZhLesson({
    id: 'zh-l6', unit: 'Unit 2 · Everyday Life (HSK 1)', level: 'A1',
    title: 'Family, Possession & 有 / 没有',
    subtitle: 'Introduce relatives and say what you have or do not have',
    heading: '的 Shows Ownership, 没 Negates 有',
    body: 'Use 的 (de) for possession (我的家 = my home), though close family terms often drop it (我妈妈).有 (have) is uniquely negated with 没: 没有 (never 不有).',
    examples: [
      { target: '我家有四口人。', pinyin: 'Wǒ jiā yǒu sì kǒu rén.', english: 'There are four people in my family.' },
      { target: '我没有弟弟，只有一个姐姐。', pinyin: 'Wǒ méiyǒu dìdi, zhǐyǒu yígè jiějie.', english: 'I do not have a younger brother, only an older sister.' }
    ],
    choice: { prompt: 'Which measure word is traditional for family members?', options: ['口', '本', '张', '杯'], correctIndex: 0, explanation: '口 (kǒu, lit. mouth) counts people in a household.' },
    cloze: { sentence: '今天我___时间。', translation: 'Today I do not have time.', answer: '没有', hint: 'negation of 有', explanation: 'Always negate 有 with 没 → 没有.' },
    build: { english: 'I have an older sister.', tokens: ['我', '有', '一个', '姐姐。'], answer: '我有一个姐姐。', explanation: 'Subject + 有 + number + classifier + noun.' },
    speak: { target: '我家有四口人。', pinyin: 'Wǒ jiā yǒu sì kǒu rén.', english: 'There are four people in my family.', explanation: 'Watch crisp 4th tone on sì.' }
  }),
  mkZhLesson({
    id: 'zh-l7', unit: 'Unit 2 · Everyday Life (HSK 1)', level: 'A1',
    title: 'Telling Time, Dates & Weekdays',
    subtitle: 'Big-to-small order for dates and simple clock times',
    heading: 'Year → Month → Day → Time',
    body: 'Mandarin always orders time from largest unit to smallest: 2026年12月25日早上八点. Weekdays are simply 星期一 (Monday) through 星期六 (Saturday), plus 星期天 / 星期日 (Sunday).',
    examples: [
      { target: '现在是下午三点半。', pinyin: 'Xiànzài shì xiàwǔ sān diǎn bàn.', english: 'It is 3:30 PM right now.' },
      { target: '明天是星期五。', pinyin: 'Míngtiān shì xīngqīwǔ.', english: 'Tomorrow is Friday.' }
    ],
    choice: { prompt: 'How do you say Wednesday?', options: ['星期二', '星期三', '星期四', '星期五'], correctIndex: 1, explanation: 'Monday = 星期一, so Wednesday = 星期三.' },
    cloze: { sentence: '我们晚上七___吃饭。', translation: 'We eat dinner at 7:00 PM.', answer: '点', hint: "o'clock", explanation: '点 marks hours on the clock.' },
    build: { english: 'Tomorrow morning I will go to work.', tokens: ['明天', '早上', '我', '去', '上班。'], answer: '明天早上我去上班。', explanation: 'Big time unit before small unit, before the verb.' },
    speak: { target: '现在是下午三点半。', pinyin: 'Xiànzài shì xiàwǔ sān diǎn bàn.', english: 'It is 3:30 PM right now.', explanation: 'Notice the crisp falling tones in xiàwǔ and bàn.' }
  }),
  mkZhLesson({
    id: 'zh-l8', unit: 'Unit 2 · Everyday Life (HSK 1)', level: 'A1',
    title: 'Locations with 在 & Position Words',
    subtitle: 'Say where people, buildings, and objects sit',
    heading: 'Place Words Come After the Noun',
    body: 'Unlike English prepositions ("on the table"), Mandarin puts position words after the noun: 桌子上 (table-top), 房间里 (room-inside), 学校旁边 (school-beside).',
    examples: [
      { target: '我的手机在桌子上。', pinyin: 'Wǒ de shǒujī zài zhuōzi shàng.', english: 'My phone is on the table.' },
      { target: '医院在地铁站旁边。', pinyin: 'Yīyuàn zài dìtiězhàn pángbiān.', english: 'The hospital is next to the subway station.' }
    ],
    choice: { prompt: 'How do you say "inside the bag"?', options: ['里包', '包里', '包上', '下包'], correctIndex: 1, explanation: 'Noun + 里 = inside the noun.' },
    cloze: { sentence: '猫在椅子___睡觉。', translation: 'The cat is sleeping under the chair.', answer: '下面', hint: 'under / below', explanation: '椅子下面 = under the chair.' },
    build: { english: 'The book is on the table.', tokens: ['书', '在', '桌子', '上。'], answer: '书在桌子上。', explanation: 'Subject + 在 + Noun + position.' },
    speak: { target: '医院在地铁站旁边。', pinyin: 'Yīyuàn zài dìtiězhàn pángbiān.', english: 'The hospital is next to the subway station.', explanation: 'Blend dìtiězhàn smoothly.' }
  }),
  mkZhLesson({
    id: 'zh-l9', unit: 'Unit 3 · Food & City (HSK 1)', level: 'A1',
    title: 'Yes/No Questions: 吗, 呢 & A-not-A',
    subtitle: 'Ask clear questions without rearranging word order',
    heading: 'Three Effortless Question Shapes',
    body: 'Append 吗 to any statement, bounce a topic back with 呢 ("and you?"), or repeat a verb positively and negatively (去不去 = going or not?). Never combine A-not-A with 吗.',
    examples: [
      { target: '你喝咖啡还是喝茶？', pinyin: 'Nǐ hē kāfēi háishi hē chá?', english: 'Do you drink coffee or tea?' },
      { target: '我很好，你呢？', pinyin: 'Wǒ hěn hǎo, nǐ ne?', english: 'I am doing well — and you?' }
    ],
    choice: { prompt: 'Use 还是 in questions for "or": 你喜欢红茶___绿茶？', options: ['或者', '还是', '而且', '所以'], correctIndex: 1, explanation: '还是 (háishi) means "or" inside questions.' },
    cloze: { sentence: '你明天去___去北京？', translation: 'Are you going to Beijing tomorrow?', answer: '不', hint: 'A-not-A question', explanation: '去不去 = go or not go.' },
    build: { english: 'Do you drink coffee?', tokens: ['你', '喝', '咖啡', '吗？'], answer: '你喝咖啡吗？', explanation: 'Place 吗 at the end of the statement.' },
    speak: { target: '你喝咖啡还是喝茶？', pinyin: 'Nǐ hē kāfēi háishi hē chá?', english: 'Do you drink coffee or tea?', explanation: 'Keep shi neutral in háishi.' }
  }),
  mkZhLesson({
    id: 'zh-l10', unit: 'Unit 3 · Food & City (HSK 1)', level: 'A1',
    title: 'Describing People & Places with 很',
    subtitle: 'Pair everyday adjectives with 很, 太……了, and 一点儿',
    heading: 'Adjectives Don’t Take 是',
    body: 'Use Subject + 很 + Adjective for neutral statements (今天很热). Use 太 + Adj + 了 for enthusiasm ("so great!"), and 一点儿 for mild degree.',
    examples: [
      { target: '这里的风景太美了！', pinyin: 'Zhèlǐ de fēngjǐng tài měi le!', english: 'The scenery here is so gorgeous!' },
      { target: '这件衣服有点儿大。', pinyin: 'Zhè jiàn yīfu yǒudiǎnr dà.', english: 'This piece of clothing is a little big.' }
    ],
    choice: { prompt: 'Which phrase expresses "a bit expensive"?', options: ['有点儿贵', '很一点儿', '贵非常了', '太不贵了'], correctIndex: 0, explanation: '有点儿 + adj expresses a slight complaint ("a bit…").' },
    cloze: { sentence: '太好___！', translation: 'That is so great!', answer: '了', hint: 'exclamatory particle', explanation: '太……了 wraps adjectives for exclamation.' },
    build: { english: 'The weather today is very cold.', tokens: ['今天', '天气', '很', '冷。'], answer: '今天天气很冷。', explanation: 'Topic + 很 + adjective.' },
    speak: { target: '这里的风景太美了！', pinyin: 'Zhèlǐ de fēngjǐng tài měi le!', english: 'The scenery here is so gorgeous!', explanation: 'Smile on tài měi le!' }
  }),
  mkZhLesson({
    id: 'zh-l11', unit: 'Unit 3 · Food & City (HSK 1)', level: 'A1',
    title: 'Core Verbs: 去, 来, 回 & Transportation',
    subtitle: 'Talk about commuting, arriving, and heading home',
    heading: 'Method Before Destination',
    body: 'Put the mode of transport BEFORE going to a place: 坐地铁去公司 (take subway to office), 骑自行车去学校 (ride bike to school).',
    examples: [
      { target: '我每天坐地铁去上班。', pinyin: 'Wǒ měitiān zuò dìtiě qù shàngbān.', english: 'I take the subway to work every day.' },
      { target: '我们晚上八点回家。', pinyin: 'Wǒmen wǎnshang bā diǎn huíjiā.', english: 'We return home at eight in the evening.' }
    ],
    choice: { prompt: 'Which verb pairs with 地铁 (subway) or 飞机 (airplane)?', options: ['骑', '坐', '走', '开'], correctIndex: 1, explanation: 'Use 坐 (zuò, sit) for public transit you ride inside.' },
    cloze: { sentence: '我开车___机场。', translation: 'I drive to the airport.', answer: '去', hint: 'to go', explanation: '开车去 + destination.' },
    build: { english: 'I take the subway to work.', tokens: ['我', '坐', '地铁', '去', '上班。'], answer: '我坐地铁去上班。', explanation: 'Transport phrase sits right before 去.' },
    speak: { target: '我每天坐地铁去上班。', pinyin: 'Wǒ měitiān zuò dìtiě qù shàngbān.', english: 'I take the subway to work every day.', explanation: 'Keep rhythmic grouping: 我每天 | 坐地铁 | 去上班.' }
  }),
  mkZhLesson({
    id: 'zh-l12', unit: 'Unit 3 · Food & City (HSK 1)', level: 'A1',
    title: 'Everyday Weather & Making Plans',
    subtitle: 'Combine 会, 下雨, and 吧 to make casual weekend plans',
    heading: 'Friendly Suggestions with 吧',
    body: 'Add 吧 (ba) at the end of a suggestion to sound warm and collaborative: 我们走吧 (Let’s go!). Use 会 to predict weather.',
    examples: [
      { target: '明天会下雨，带一把伞吧。', pinyin: 'Míngtiān huì xiàyǔ, dài yì bǎ sǎn ba.', english: 'It will rain tomorrow; bring an umbrella.' },
      { target: '周末我们一起去公园吧！', pinyin: 'Zhōumò wǒmen yìqǐ qù gōngyuán ba!', english: 'Let’s go to the park together this weekend!' }
    ],
    choice: { prompt: 'What measure word is used for umbrellas (伞)?', options: ['把', '杯', '张', '本'], correctIndex: 0, explanation: '把 (bǎ) classifies objects with handles like umbrellas and chairs.' },
    cloze: { sentence: '我们走___！', translation: 'Let’s go!', answer: '吧', hint: 'suggestion particle', explanation: 'Sentence-final 吧 softens proposals.' },
    build: { english: 'It will probably rain tomorrow.', tokens: ['明天', '会', '下', '雨。'], answer: '明天会下雨。', explanation: '会 predicts likely future events.' },
    speak: { target: '周末我们一起去公园吧！', pinyin: 'Zhōumò wǒmen yìqǐ qù gōngyuán ba!', english: 'Let’s go to the park together this weekend!', explanation: 'Watch yìqǐ tone shift before 3rd tone (yìqǐ).' }
  })
];

export const zhCurriculumA2: Lesson[] = [
  mkZhLesson({
    id: 'zh-l13', unit: 'Unit 4 · Moving & Describing (HSK 2)', level: 'A2',
    title: 'Completed Actions & Negating Past (了 vs. 没)',
    subtitle: 'Tell crisp stories about yesterday without doubling 了',
    heading: 'One Past Marker, Never Two',
    body: 'Affirm completion with V + 了 (+ quantity + O). Negate completed past with 没 (or 没有) + V — and drop 了 completely!',
    examples: [
      { target: '昨天我买了一件新外套。', pinyin: 'Zuótiān wǒ mǎi le yí jiàn xīn wàitào.', english: 'Yesterday I bought a new jacket.' },
      { target: '我昨天没去咖啡馆。', pinyin: 'Wǒ zuótiān méi qù kāfēiguǎn.', english: 'I did not go to the café yesterday.' }
    ],
    choice: { prompt: 'Pick the natural negative past sentence:', options: ['我没买到了。', '我没买。', '我不买了昨天。', '我买没了。'], correctIndex: 1, explanation: 'Drop 了 when negating simple past with 没.' },
    cloze: { sentence: '你吃早饭___吗？', translation: 'Have you eaten breakfast?', answer: '了', hint: 'completion marker', explanation: 'Verb + O + 了吗 asks if something happened.' },
    build: { english: 'Yesterday I drank two cups of tea.', tokens: ['昨天', '我', '喝了', '两杯', '茶。'], answer: '昨天我喝了两杯茶。', explanation: '了 attaches right after the verb 喝.' },
    speak: { target: '昨天我买了一件新外套。', pinyin: 'Zuótiān wǒ mǎi le yí jiàn xīn wàitào.', english: 'Yesterday I bought a new jacket.', explanation: 'Shift 一 to yí before 4th tone jiàn.' }
  }),
  mkZhLesson({
    id: 'zh-l14', unit: 'Unit 4 · Moving & Describing (HSK 2)', level: 'A2',
    title: 'Life Experience with 过 & 从来没',
    subtitle: 'Share travel stories and bucket-list experiences',
    heading: 'Have You Ever Done It?',
    body: 'Verb + 过 highlights past experience that still feels distant or finished ("have been to / have tried"). Negate with 没 + V + 过 (keep 过!).',
    examples: [
      { target: '我吃过地道的四川火锅。', pinyin: 'Wǒ chī guo dìdào de Sìchuān huǒguō.', english: 'I have tried authentic Sichuan hotpot.' },
      { target: '她从来没见过雪。', pinyin: 'Tā cónglái méi jiàn guo xuě.', english: 'She has never seen snow.' }
    ],
    choice: { prompt: 'Say "I have never been to Xi’an":', options: ['我没去过西安。', '我不去过西安。', '我没去西安了。', '我不在去西安。'], correctIndex: 0, explanation: 'Keep 过 when negating experience with 没.' },
    cloze: { sentence: '你读___这本书吗？', translation: 'Have you read this book before?', answer: '过', hint: 'experience particle', explanation: '读过 = have read before.' },
    build: { english: 'I have seen pandas in Chengdu.', tokens: ['我', '在成都', '看过', '熊猫。'], answer: '我在成都看过熊猫。', explanation: 'Location phrase before verb + 过.' },
    speak: { target: '我吃过地道的四川火锅。', pinyin: 'Wǒ chī guo dìdào de Sìchuān huǒguō.', english: 'I have tried authentic Sichuan hotpot.', explanation: 'Keep guo soft and crisp.' }
  }),
  mkZhLesson({
    id: 'zh-l15', unit: 'Unit 4 · Moving & Describing (HSK 2)', level: 'A2',
    title: 'Continuous States with 着 & 正在',
    subtitle: 'Paint scenes of open doors, outfits, and background actions',
    heading: 'Action vs. Resulting State',
    body: '在/正在 emphasizes an action happening right now (我正在喝茶). Verb + 着 describes a held posture or lingering state (门开着, 他穿着红衣服).',
    examples: [
      { target: '窗户开着，风很凉快。', pinyin: 'Chuānghu kāi zhe, fēng hěn liángkuai.', english: 'The window is open and the breeze feels cool.' },
      { target: '她戴着一副眼镜。', pinyin: 'Tā dài zhe yí fù yǎnjìng.', english: 'She is wearing a pair of glasses.' }
    ],
    choice: { prompt: 'Which fits "He is sitting on the sofa"?', options: ['他坐着在沙发。', '他坐在沙发上。', '他坐过沙发。', '他坐了沙发着。'], correctIndex: 1, explanation: 'Posture verb + 在 + location expresses seated state; 着 highlights wearing/holding.' },
    cloze: { sentence: '外面的灯还亮___呢。', translation: 'The outside light is still on.', answer: '着', hint: 'continuous state', explanation: '亮着 = staying lit.' },
    build: { english: 'She is wearing a white shirt.', tokens: ['她', '穿着', '一件', '白衬衫。'], answer: '她穿着一件白衬衫。', explanation: '穿着 describes the state of wearing clothes.' },
    speak: { target: '窗户开着，风很凉快。', pinyin: 'Chuānghu kāi zhe, fēng hěn liángkuai.', english: 'The window is open and the breeze feels cool.', explanation: 'Glide through neutral zhe and kuai.' }
  }),
  mkZhLesson({
    id: 'zh-l16', unit: 'Unit 4 · Moving & Describing (HSK 2)', level: 'A2',
    title: 'Simple Comparisons with 比 & 没有',
    subtitle: 'Compare weather, prices, and commute times naturally',
    heading: 'Never Put 很 After 比',
    body: 'Use A + 比 + B + Adj (+ 一点儿 / 得多). Saying 比…很 is a classic learner mistake — use 更 or a quantity after the adjective instead.',
    examples: [
      { target: '坐高铁比坐飞机更方便。', pinyin: 'Zuò gāotiě bǐ zuò fēijī gèng fāngbiàn.', english: 'Taking high-speed rail is even more convenient than flying.' },
      { target: '今天没有昨天那么冷。', pinyin: 'Jīntiān méiyǒu zuótiān nàme lěng.', english: 'Today is not as cold as yesterday.' }
    ],
    choice: { prompt: 'Choose the grammatical comparison:', options: ['西瓜比苹果很甜。', '西瓜比苹果甜得多。', '西瓜很比苹果甜。', '西瓜甜比苹果多。'], correctIndex: 1, explanation: 'Use 得多 after the adjective to mean "much more."' },
    cloze: { sentence: '我比他早到十分___。', translation: 'I arrived ten minutes earlier than him.', answer: '钟', hint: 'minutes (fēnzhōng)', explanation: 'Exact differences follow the adjective.' },
    build: { english: 'Shanghai is bigger than Hangzhou.', tokens: ['上海', '比', '杭州', '大。'], answer: '上海比杭州大。', explanation: 'A + 比 + B + adjective.' },
    speak: { target: '坐高铁比坐飞机更方便。', pinyin: 'Zuò gāotiě bǐ zuò fēijī gèng fāngbiàn.', english: 'Taking high-speed rail is even more convenient than flying.', explanation: 'Stress gèng fāngbiàn slightly.' }
  }),
  mkZhLesson({
    id: 'zh-l17', unit: 'Unit 5 · Plans & Daily Friction (HSK 2)', level: 'A2',
    title: 'Asking Directions & City Navigation',
    subtitle: 'Find exits, turns, crosswalks, and distances with 往 and 离',
    heading: '离 Measures Distance, 往 Points Direction',
    body: 'Use A + 离 + B + 很近/很远 for distance. Use 往 + direction + 走 (往左拐 = turn left, 往前走 = go straight).',
    examples: [
      { target: '往前走两百米，然后往右拐。', pinyin: 'Wǎng qián zǒu liǎngbǎi mǐ, ránhòu wǎng yòu guǎi.', english: 'Walk straight 200 meters, then turn right.' },
      { target: '酒店离地铁站很近。', pinyin: 'Jiǔdiàn lí dìtiězhàn hěn jìn.', english: 'The hotel is very close to the subway station.' }
    ],
    choice: { prompt: 'Which preposition means "distance from"?', options: ['往', '离', '从', '向'], correctIndex: 1, explanation: 'A 离 B + distance word.' },
    cloze: { sentence: '在路口往左___。', translation: 'Turn left at the intersection.', answer: '拐', hint: 'to turn (guǎi)', explanation: '往左拐 = turn left.' },
    build: { english: 'The airport is far from downtown.', tokens: ['机场', '离', '市中心', '很远。'], answer: '机场离市中心很远。', explanation: 'A + 离 + B + 很远.' },
    speak: { target: '往前走两百米，然后往右拐。', pinyin: 'Wǎng qián zǒu liǎngbǎi mǐ, ránhòu wǎng yòu guǎi.', english: 'Walk straight 200 meters, then turn right.', explanation: 'Watch crisp retroflex zh in zǒu? No, flat z in zǒu!' }
  }),
  mkZhLesson({
    id: 'zh-l18', unit: 'Unit 5 · Plans & Daily Friction (HSK 2)', level: 'A2',
    title: 'Health, Symptoms & Pharmacy Visits',
    subtitle: 'Describe fevers, headaches, allergies, and rest advice',
    heading: 'Simple Body + 疼 Pattern',
    body: 'Say what hurts with body part + 疼 (头疼, 肚子疼, 嗓子疼). Use 多 + verb for friendly advice: 多喝温水, 多休息.',
    examples: [
      { target: '我有点儿发烧，嗓子也很疼。', pinyin: 'Wǒ yǒudiǎnr fāshāo, sǎngzi yě hěn téng.', english: 'I have a slight fever and a sore throat too.' },
      { target: '医生让我多喝水、好好休息。', pinyin: 'Yīshēng ràng wǒ duō hē shuǐ, hǎohāo xiūxi.', english: 'The doctor told me to drink more water and rest well.' }
    ],
    choice: { prompt: 'How do you say "rest more"?', options: ['休息多', '多休息', '很休息', '太休息'], correctIndex: 1, explanation: '多 before a verb means "do more of…"' },
    cloze: { sentence: '我今天有点___头疼。', translation: 'I have a bit of a headache today.', answer: '儿', hint: 'yǒudiǎnr', explanation: '有点儿 expresses slight discomfort.' },
    build: { english: 'Drink more warm water.', tokens: ['请', '多', '喝', '温水。'], answer: '请多喝温水。', explanation: '多 precedes the verb 喝.' },
    speak: { target: '我有点儿发烧，嗓子也很疼。', pinyin: 'Wǒ yǒudiǎnr fāshāo, sǎngzi yě hěn téng.', english: 'I have a slight fever and a sore throat too.', explanation: 'Keep neutral zi in sǎngzi.' }
  }),
  mkZhLesson({
    id: 'zh-l19', unit: 'Unit 5 · Plans & Daily Friction (HSK 2)', level: 'A2',
    title: 'Cause & Effect: 因为……所以',
    subtitle: 'Connect reasons and outcomes smoothly in one sentence',
    heading: 'Paired Connectors Carry Logic',
    body: 'In Mandarin it is completely normal to use BOTH 因为 (because) and 所以 (so/therefore) in the same sentence — unlike English!',
    examples: [
      { target: '因为今天下雨，所以我没去跑步。', pinyin: 'Yīnwèi jīntiān xiàyǔ, suǒyǐ wǒ méi qù pǎobù.', english: 'Because it rained today, I did not go running.' },
      { target: '他工作很忙，所以常常加班。', pinyin: 'Tā gōngzuò hěn máng, suǒyǐ chángcháng jiābān.', english: 'He is very busy at work, so he often works overtime.' }
    ],
    choice: { prompt: 'Which word pairs with 因为 in a cause-effect sentence?', options: ['但是', '所以', '而且', '或者'], correctIndex: 1, explanation: '因为……所以 means "because… therefore."' },
    cloze: { sentence: '___路上堵车，所以我们晚到了。', translation: 'Because of traffic, we arrived late.', answer: '因为', hint: 'because', explanation: '因为 introduces the reason clause.' },
    build: { english: 'Because it is cold, I drank hot tea.', tokens: ['因为', '很冷，', '所以', '我喝了', '热茶。'], answer: '因为很冷，所以我喝了热茶。', explanation: '因为 clause first, 所以 clause second.' },
    speak: { target: '因为今天下雨，所以我没去跑步。', pinyin: 'Yīnwèi jīntiān xiàyǔ, suǒyǐ wǒ méi qù pǎobù.', english: 'Because it rained today, I did not go running.', explanation: 'Tone sandhi turns suǒyǐ into suóyǐ.' }
  }),
  mkZhLesson({
    id: 'zh-l20', unit: 'Unit 5 · Plans & Daily Friction (HSK 2)', level: 'A2',
    title: 'Contrast: 虽然……但是',
    subtitle: 'Make balanced observations with "although… still"',
    heading: 'Contrast Always Needs 但是 or 还是',
    body: 'Just like 因为……所以, Mandarin loves pairing 虽然 (although) with 但是 (but) or 可是 (however).',
    examples: [
      { target: '虽然中文有点难，但是非常有趣。', pinyin: 'Suīrán Zhōngwén yǒudiǎn nán, dànshì fēicháng yǒuqù.', english: 'Although Chinese is a bit hard, it is very interesting.' },
      { target: '这家店虽然小，可是味道真不错。', pinyin: 'Zhè jiā diàn suīrán xiǎo, kěshì wèidào zhēn búcuò.', english: 'Although this shop is small, the food tastes really good.' }
    ],
    choice: { prompt: 'Which pairs naturally with 虽然?', options: ['所以', '但是', '因为', '而且'], correctIndex: 1, explanation: '虽然……但是 expresses contrast ("although… still").' },
    cloze: { sentence: '___很贵，但是质量非常好。', translation: 'Although it is expensive, the quality is great.', answer: '虽然', hint: 'although', explanation: '虽然 opens a concessive clause.' },
    build: { english: 'Although he is busy, he still studies.', tokens: ['虽然', '他很忙，', '但是', '还是', '学习。'], answer: '虽然他很忙，但是还是学习。', explanation: 'Pair 虽然 with 但是.' },
    speak: { target: '虽然中文有点难，但是非常有趣。', pinyin: 'Suīrán Zhōngwén yǒudiǎn nán, dànshì fēicháng yǒuqù.', english: 'Although Chinese is a bit hard, it is very interesting.', explanation: 'Pause briefly at the comma.' }
  }),
  mkZhLesson({
    id: 'zh-l21', unit: 'Unit 6 · Travel & Dining (HSK 2)', level: 'A2',
    title: 'Result Complements: 完, 到, 懂 & 见',
    subtitle: 'Tell listeners whether you finished, found, or understood',
    heading: 'Action Verb + Outcome',
    body: 'Attach a result right onto a verb: 看完 (finish reading), 听懂 (understand by hearing), 找到 (succeed in finding), 看见 (catch sight of).',
    examples: [
      { target: '我终于找到了我的护照。', pinyin: 'Wǒ zhōngyú zhǎodào le wǒ de hùzhào.', english: 'I finally found my passport.' },
      { target: '你听懂老师说的话了吗？', pinyin: 'Nǐ tīngdǒng lǎoshī shuō de huà le ma?', english: 'Did you understand what the teacher said?' }
    ],
    choice: { prompt: 'How do you say "finish eating"?', options: ['吃见', '吃完', '吃懂', '吃到'], correctIndex: 1, explanation: '完 (wán) indicates completion/finishing.' },
    cloze: { sentence: '这本书我看___了。', translation: 'I finished reading this book.', answer: '完', hint: 'finished', explanation: '看完 = finished reading.' },
    build: { english: 'I finally found my key.', tokens: ['我', '终于', '找到', '了', '钥匙。'], answer: '我终于找到了钥匙。', explanation: '找到 expresses successful result.' },
    speak: { target: '我终于找到了我的护照。', pinyin: 'Wǒ zhōngyú zhǎodào le wǒ de hùzhào.', english: 'I finally found my passport.', explanation: 'Hit the falling tones in zhào and hùzhào.' }
  }),
  mkZhLesson({
    id: 'zh-l22', unit: 'Unit 6 · Travel & Dining (HSK 2)', level: 'A2',
    title: 'Shopping, Sizes & Bargaining Politely',
    subtitle: 'Ask to try things on, switch sizes, and check discounts',
    heading: '试试, 换一号 & 打折',
    body: 'Repeat short verbs to soften them ("try a little"): 试试 (try on), 看看 (take a look). Chinese discounts invert English: 打八折 = 20% off (you pay 80%)!',
    examples: [
      { target: '请问我可以试一下这件吗？', pinyin: 'Qǐngwèn wǒ kěyǐ shì yíxià zhè jiàn ma?', english: 'Excuse me, may I try this one on?' },
      { target: '周末全场打八折。', pinyin: 'Zhōumò quánchǎng dǎ bā zhé.', english: 'Everything is 20% off this weekend.' }
    ],
    choice: { prompt: 'If a coat is 打七折, how much do you pay?', options: ['30% of the price', '70% of the price', '17% off', '7% off'], correctIndex: 1, explanation: '打七折 means you pay 70% (30% off).' },
    cloze: { sentence: '能帮我换一___小一点的吗？', translation: 'Could you swap for a smaller size?', answer: '件', hint: 'clothing classifier', explanation: '件 is the measure word for coats/shirts.' },
    build: { english: 'Can you give a little discount?', tokens: ['能', '便宜', '一点儿', '吗？'], answer: '能便宜一点儿吗？', explanation: 'Polite everyday bargaining phrase.' },
    speak: { target: '请问我可以试一下这件吗？', pinyin: 'Qǐngwèn wǒ kěyǐ shì yíxià zhè jiàn ma?', english: 'Excuse me, may I try this one on?', explanation: 'Shift 一 to yí before 4th tone xià.' }
  }),
  mkZhLesson({
    id: 'zh-l23', unit: 'Unit 6 · Travel & Dining (HSK 2)', level: 'A2',
    title: 'Degree Complements with 得',
    subtitle: 'Comment on how well someone speaks, drives, or cooks',
    heading: 'Verb + 得 + Comment',
    body: 'To comment on how an action is performed, follow the verb with 得 (de). If the verb has an object (说中文), repeat the verb: 说中文说得很好.',
    examples: [
      { target: '她做中国菜做得真好吃。', pinyin: 'Tā zuò Zhōngguó cài zuò de zhēn hǎochī.', english: 'She cooks Chinese food really deliciously.' },
      { target: '你今天起得很早啊！', pinyin: 'Nǐ jīntiān qǐ de hěn zǎo a!', english: 'You woke up really early today!' }
    ],
    choice: { prompt: 'Fill the blank: 他写汉字写___很漂亮。', options: ['的', '得', '地', '着'], correctIndex: 1, explanation: 'Use 得 right after a verb before an evaluation.' },
    cloze: { sentence: '你跑___真快！', translation: 'You run really fast!', answer: '得', hint: 'degree particle', explanation: 'Verb + 得 + adverbial evaluation.' },
    build: { english: 'He speaks Chinese very well.', tokens: ['他', '中文', '说得', '很好。'], answer: '他中文说得很好。', explanation: 'Topic-comment avoids repeating the verb.' },
    speak: { target: '你今天起得很早啊！', pinyin: 'Nǐ jīntiān qǐ de hěn zǎo a!', english: 'You woke up really early today!', explanation: 'Keep 得 light and neutral.' }
  }),
  mkZhLesson({
    id: 'zh-l24', unit: 'Unit 6 · Travel & Dining (HSK 2)', level: 'A2',
    title: 'Booking Hotels & High-Speed Rail',
    subtitle: 'Check in smoothly, request quiet rooms, and read seat tickets',
    heading: 'Key Travel Nouns & Confirmation',
    body: 'Know 高铁 (high-speed rail), 护照 (passport), 退房 (check out), 靠窗 (window seat). Confirm reservations with 我预订了一个房间.',
    examples: [
      { target: '你好，我预订了一间安静的大床房。', pinyin: 'Nǐ hǎo, wǒ yùdìng le yì jiān ānjìng de dàchuángfáng.', english: 'Hello, I booked a quiet king-bed room.' },
      { target: '请问二号检票口在几楼？', pinyin: 'Qǐngwèn èr hào jiǎnpiàokǒu zài jǐ lóu?', english: 'Excuse me, which floor is ticket gate 2 on?' }
    ],
    choice: { prompt: 'Which measure word counts rooms (房间)?', options: ['间', '本', '杯', '辆'], correctIndex: 0, explanation: '间 (jiān) classifies rooms.' },
    cloze: { sentence: '我想买一张靠___的高铁票。', translation: 'I want a window-seat bullet train ticket.', answer: '窗', hint: 'window (chuāng)', explanation: '靠窗 = window seat; 靠过道 = aisle.' },
    build: { english: 'I booked one room.', tokens: ['我', '预订了', '一间', '房间。'], answer: '我预订了一间房间。', explanation: '预订 + 了 + classifier + noun.' },
    speak: { target: '你好，我预订了一间安静的大床房。', pinyin: 'Nǐ hǎo, wǒ yùdìng le yì jiān ānjìng de dàchuángfáng.', english: 'Hello, I booked a quiet king-bed room.', explanation: 'Watch crisp flat first tone in ānjìng.' }
  })
];

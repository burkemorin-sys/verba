import { Story } from '../../types';
import { makeZhStory } from './storiesHelper';

export const mandarinStories: Story[] = [
  makeZhStory({
    id: 'zh-st-a2-1',
    level: 'A2',
    title: '周末去杭州',
    subtitle: 'High-speed rail, West Lake mist, and Longjing tea',
    topic: 'Travel',
    readingTimeMin: 3,
    sentences: [
      [[['星期五', 'Xīngqīwǔ', 1, 'Friday', 'n.'], ['晚上', 'wǎnshang', 3, 'evening', 'n.'], '，', ['我们', 'wǒmen', 3, 'we', 'pron.'], ['从', 'cóng', 2, 'from', 'prep.'], ['上海', 'Shànghǎi', 4, 'Shanghai', 'n.'], ['坐', 'zuò', 4, 'take', 'v.'], ['高铁', 'gāotiě', 1, 'high-speed train', 'n.'], ['去', 'qù', 4, 'go to', 'v.'], ['杭州', 'Hángzhōu', 2, 'Hangzhou', 'n.'], '。'], 'Friday evening we took the high-speed train from Shanghai to Hangzhou.'],
      [[['车程', 'chēchéng', 1, 'ride duration', 'n.'], ['不到', 'búdào', 2, 'less than', 'adv.'], ['一', 'yì', 4, 'one', 'num.'], ['个', 'gè', 4, 'mw.', 'mw.'], ['小时', 'xiǎoshí', 3, 'hour', 'n.'], '，', ['又', 'yòu', 4, 'both', 'conj.'], ['快', 'kuài', 4, 'fast', 'adj.'], ['又', 'yòu', 4, 'and', 'conj.'], ['舒服', 'shūfu', 1, 'comfortable', 'adj.'], '。'], 'The ride took under an hour — fast and comfortable.'],
      [[['第二天', 'dì-èr tiān', 4, 'the next day', 'n.'], ['早晨', 'zǎochén', 3, 'morning', 'n.'], '，', ['西湖', 'Xīhú', 1, 'West Lake', 'n.'], ['边', 'biān', 1, 'shore/side', 'n.'], ['飘着', 'piāo zhe', 1, 'drifting', 'v.'], ['薄雾', 'báowù', 2, 'thin mist', 'n.'], '，', ['美极了', 'měi jí le', 3, 'gorgeous', 'phr.'], '。'], 'Next morning thin mist drifted across West Lake — breathtaking.'],
      [[['中午', 'zhōngwǔ', 1, 'noon', 'n.'], ['我们', 'wǒmen', 3, 'we', 'pron.'], ['在', 'zài', 4, 'at', 'prep.'], ['茶村', 'chácūn', 2, 'tea village', 'n.'], ['喝了', 'hē le', 1, 'drank', 'v.'], ['一壶', 'yì hú', 4, 'a pot of', 'mw.'], ['新采的', 'xīn cǎi de', 1, 'freshly picked', 'phr.'], ['龙井茶', 'Lóngjǐngchá', 2, 'Longjing tea', 'n.'], '。'], 'At noon we drank a pot of freshly picked Longjing tea in a tea village.']
    ],
    questions: [
      { prompt: 'How long was the high-speed train ride from Shanghai to Hangzhou?', options: ['Under an hour', 'Two hours', 'Three hours', 'Half a day'], correctIndex: 0, explanation: '“车程不到一个小时” — under an hour.' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a2-2',
    level: 'A2',
    title: '胡同里的早餐',
    subtitle: 'Waking early for soy milk and crisp crullers',
    topic: 'Food & Culture',
    readingTimeMin: 2,
    sentences: [
      [[['北京', 'Běijīng', 3, 'Beijing', 'n.'], ['的', 'de', 5, 'of', 'part.'], ['清晨', 'qīngchén', 1, 'early morning', 'n.'], ['非常', 'fēicháng', 1, 'very', 'adv.'], ['热闹', 'rènao', 4, 'lively', 'adj.'], '。'], 'Beijing mornings are delightfully lively.'],
      [[['老街', 'lǎojiē', 3, 'old street', 'n.'], ['拐角', 'guǎijiǎo', 3, 'corner', 'n.'], ['的', 'de', 5, 'part.', 'part.'], ['早餐店', 'zǎocāndiàn', 3, 'breakfast shop', 'n.'], ['已经', 'yǐjīng', 3, 'already', 'adv.'], ['排起', 'páiqǐ', 2, 'lined up', 'v.'], ['长队', 'chángduì', 2, 'long line', 'n.'], '。'], 'A long queue already curled outside the corner breakfast shop.'],
      [[['我', 'wǒ', 3, 'I', 'pron.'], ['点了', 'diǎn le', 3, 'ordered', 'v.'], ['一碗', 'yì wǎn', 4, 'a bowl of', 'mw.'], ['热豆浆', 'rè dòujiāng', 4, 'hot soy milk', 'n.'], '和', ['两根', 'liǎng gēn', 3, 'two sticks of', 'mw.'], ['油条', 'yóutiáo', 2, 'fried dough', 'n.'], '。'], 'I ordered a bowl of hot soy milk and two crisp youtiao.'],
      [[['热气', 'rèqì', 4, 'steam', 'n.'], ['熏暖了', 'xūnnuǎn le', 1, 'warmed', 'v.'], ['双手', 'shuāngshǒu', 1, 'both hands', 'n.'], '，', ['一天', 'yì tiān', 4, 'the whole day', 'n.'], ['都', 'dōu', 1, 'all', 'adv.'], ['精神满满', 'jīngshén mǎnmǎn', 1, 'full of energy', 'phr.'], '。'], 'Steam warmed both hands, kicking off the day full of energy.']
    ].map(([toks, en], i) => [ (toks as any[]).map(t => t === '和' ? ['和', 'hé', 2, 'and', 'conj.'] : t), en ]) as any,
    questions: [
      { prompt: 'What did the narrator order for breakfast?', options: ['Hot soy milk and fried dough', 'Green tea and mooncakes', 'Iced coffee and toast', 'Steamed fish and rice'], correctIndex: 0, explanation: '“一碗热豆浆和两根油条。”' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a2-3',
    level: 'A2',
    title: '忘了带钥匙',
    subtitle: 'A kind neighbor saves a rainy evening',
    topic: 'Everyday Life',
    readingTimeMin: 2,
    sentences: [
      [[['昨天下班', 'zuótiān xiàbān', 2, 'after work yesterday', 'phr.'], '，', ['外面', 'wàimiàn', 4, 'outside', 'n.'], ['正下着', 'zhèng xià zhe', 4, 'was pouring', 'v.'], ['大雨', 'dàyǔ', 4, 'heavy rain', 'n.'], '。'], 'Yesterday after work, heavy rain was falling outside.'],
      [[['走到', 'zǒudào', 3, 'walked to', 'v.'], ['家门口', 'jiā ménkǒu', 1, 'front door', 'n.'], '，', ['我', 'wǒ', 3, 'I', 'pron.'], ['才发现', 'cái fāxiàn', 2, 'only then realized', 'v.'], ['钥匙', 'yàoshi', 4, 'keys', 'n.'], ['忘在', 'wàng zài', 4, 'left in', 'v.'], ['办公室了', 'bàngōngshì le', 4, 'the office', 'n.'], '。'], 'At my front door I suddenly realized my keys were back at the office.'],
      [[['幸好', 'xìnghǎo', 4, 'fortunately', 'adv.'], ['对门', 'duìmén', 4, 'across-the-hall', 'adj.'], ['阿姨', 'āyí', 1, 'neighbor auntie', 'n.'], ['请', 'qǐng', 3, 'invited', 'v.'], ['我', 'wǒ', 3, 'me', 'pron.'], ['进去', 'jìnqù', 4, 'inside', 'v.'], ['喝', 'hē', 1, 'drink', 'v.'], ['姜茶', 'jiāngchá', 1, 'ginger tea', 'n.'], '。'], 'Luckily my neighbor invited me inside for hot ginger tea.'],
      [[['半小时后', 'bàn xiǎoshí hòu', 4, 'half an hour later', 'phr.'], '，', ['室友', 'shìyǒu', 4, 'roommate', 'n.'], ['回来', 'huílái', 2, 'came back', 'v.'], ['把门', 'bǎ mén', 3, 'the door', 'phr.'], ['打开了', 'dǎkāi le', 3, 'opened', 'v.'], '。'], 'Half an hour later my roommate got home and unlocked the door.']
    ],
    questions: [
      { prompt: 'Who helped the narrator while waiting in the rain?', options: ['A coworker', 'A taxi driver', 'A neighbor across the hall', 'A delivery rider'], correctIndex: 2, explanation: '“对门阿姨请我进去喝姜茶。”' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a2-4',
    level: 'A2',
    title: '看大熊猫',
    subtitle: 'A lazy bamboo morning in Chengdu',
    topic: 'Travel',
    readingTimeMin: 2,
    sentences: [
      [[['来', 'lái', 2, 'coming to', 'v.'], ['成都', 'Chéngdū', 2, 'Chengdu', 'n.'], ['旅游', 'lǚyóu', 3, 'travel', 'v.'], '，', ['当然', 'dāngrán', 1, 'of course', 'adv.'], ['要', 'yào', 4, 'must', 'v.'], ['早起', 'zǎoqǐ', 3, 'wake early', 'v.'], ['看', 'kàn', 4, 'see', 'v.'], ['大熊猫', 'dàxióngmāo', 4, 'giant pandas', 'n.'], '。'], 'Visiting Chengdu naturally means rising early to see giant pandas.'],
      [[['早上', 'zǎoshang', 3, 'morning', 'n.'], ['八点', 'bā diǎn', 1, '8 o’clock', 'n.'], '，', ['天气', 'tiānqì', 1, 'weather', 'n.'], ['凉爽', 'liángshuǎng', 3, 'cool', 'adj.'], '，', ['熊猫们', 'xióngmāo men', 2, 'pandas', 'n.'], ['最', 'zuì', 4, 'most', 'adv.'], ['活泼', 'huópō', 2, 'playful', 'adj.'], '。'], 'At eight a.m. the cool air makes the pandas most active.'],
      [[['一只', 'yì zhī', 4, 'one', 'mw.'], ['圆滚滚的', 'yuángǔngǔn de', 2, 'roly-poly', 'adj.'], ['熊猫', 'xióngmāo', 2, 'panda', 'n.'], ['坐着', 'zuò zhe', 4, 'sitting', 'v.'], ['认真', 'rènzhēn', 4, 'earnestly', 'adv.'], ['啃', 'kěn', 3, 'munching', 'v.'], ['竹笋', 'zhúsǔn', 2, 'bamboo shoots', 'n.'], '。'], 'One chubby panda sat earnestly munching bamboo shoots.'],
      [[['大家', 'dàjiā', 4, 'everyone', 'pron.'], ['都', 'dōu', 1, 'all', 'adv.'], ['安静地', 'ānjìng de', 1, 'quietly', 'adv.'], ['笑着', 'xiào zhe', 4, 'smiling', 'v.'], '，', ['生怕', 'shēngpà', 1, 'afraid to', 'v.'], ['打扰', 'dǎrǎo', 3, 'disturb', 'v.'], ['它', 'tā', 1, 'it', 'pron.'], '。'], 'Everyone smiled quietly, careful not to disturb it.']
    ],
    questions: [
      { prompt: 'Why did the narrator go early in the morning?', options: ['Tickets are free then', 'Pandas are liveliest in cool air', 'The park closes at noon', 'Buses only run early'], correctIndex: 1, explanation: '“早上八点，天气凉爽，熊猫们最活泼。”' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a2-5',
    level: 'A2',
    title: '第一次包饺子',
    subtitle: 'Flour on noses during Spring Festival',
    topic: 'Culture',
    readingTimeMin: 3,
    sentences: [
      [[['除夕', 'chúxī', 2, 'New Year’s Eve', 'n.'], ['晚上', 'wǎnshang', 3, 'evening', 'n.'], '，', ['全家人', 'quánjiārén', 2, 'the whole family', 'n.'], ['围在', 'wéi zài', 2, 'gathered around', 'v.'], ['餐桌', 'cānzhuō', 1, 'dining table', 'n.'], ['旁', 'páng', 2, 'beside', 'n.'], ['包饺子', 'bāo jiǎozi', 1, 'wrap dumplings', 'v.'], '。'], 'On Lunar New Year’s Eve the family gathered around the table to wrap dumplings.'],
      [[['妈妈', 'māma', 1, 'Mom', 'n.'], ['手把手', 'shǒubǎshǒu', 3, 'hand by hand', 'adv.'], ['教', 'jiāo', 1, 'taught', 'v.'], ['我', 'wǒ', 3, 'me', 'pron.'], ['擀皮儿', 'gǎn pí’er', 3, 'roll wrappers', 'v.'], '和', ['捏褶子', 'niē zhězi', 1, 'pleat edges', 'v.'], '。'], 'Mom patiently showed me how to roll wrappers and pleat edges.'],
      [[['我', 'wǒ', 3, 'I', 'pron.'], ['包的', 'bāo de', 1, 'wrapped', 'phr.'], ['饺子', 'jiǎozi', 3, 'dumplings', 'n.'], ['虽然', 'suīrán', 1, 'although', 'conj.'], ['胖胖的', 'pàngpàng de', 4, 'chubby', 'adj.'], '，', ['但是', 'dànshì', 4, 'but', 'conj.'], ['煮熟后', 'zhǔshú hòu', 3, 'after boiling', 'phr.'], ['一个', 'yígè', 2, 'not a single', 'num.'], ['没破', 'méi pò', 2, 'broke open', 'v.'], '。'], 'Mine looked plump and funny, yet not one split open in the pot.'],
      [[['蘸点', 'zhàn diǎn', 4, 'dip a bit of', 'v.'], ['香醋', 'xiāngcù', 1, 'black vinegar', 'n.'], '，', ['真香', 'zhēn xiāng', 1, 'so fragrant', 'adj.'], '！'], 'Dipped in black vinegar, they tasted amazing!']
    ].map(([toks, en]) => [ (toks as any[]).map(t => t === '和' ? ['和', 'hé', 2, 'and', 'conj.'] : t), en ]) as any,
    questions: [
      { prompt: 'How did the narrator’s dumplings turn out after boiling?', options: ['All burst open', 'Stayed whole intact', 'Too salty to eat', 'Still raw inside'], correctIndex: 1, explanation: '“一个没破” — not a single one broke.' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a2-6',
    level: 'A2',
    title: '骑行西安城墙',
    subtitle: 'Golden dusk along ancient brick ramparts',
    topic: 'Travel',
    readingTimeMin: 2,
    sentences: [
      [[['下午', 'xiàwǔ', 4, 'afternoon', 'n.'], ['五点', 'wǔ diǎn', 3, '5 p.m.', 'n.'], '，', ['我们', 'wǒmen', 3, 'we', 'pron.'], ['在', 'zài', 4, 'at', 'prep.'], ['南门', 'Nánmén', 2, 'South Gate', 'n.'], ['租了', 'zū le', 1, 'rented', 'v.'], ['两辆', 'liǎng liàng', 3, 'two', 'mw.'], ['自行车', 'zìxíngchē', 4, 'bicycles', 'n.'], '。'], 'At five in the afternoon we rented two bikes at the South Gate.'],
      [[['古城墙', 'gǔ chéngqiáng', 3, 'old city wall', 'n.'], ['全长', 'quáncháng', 2, 'total length', 'n.'], ['将近', 'jiāngjìn', 1, 'nearly', 'adv.'], ['十四', 'shísì', 2, 'fourteen', 'num.'], ['公里', 'gōnglǐ', 1, 'kilometers', 'mw.'], '。'], 'The full loop runs nearly fourteen kilometers.'],
      [[['夕阳', 'xīyáng', 1, 'setting sun', 'n.'], ['把', 'bǎ', 3, 'ba marker', 'prep.'], ['青砖', 'qīngzhuān', 1, 'gray bricks', 'n.'], ['染成', 'rǎnchéng', 3, 'dyed into', 'v.'], ['暖橘色', 'nuǎn júsè', 3, 'warm amber', 'n.'], '，', ['城外', 'chéngwài', 2, 'outside the wall', 'n.'], ['红灯笼', 'hóng dēnglong', 2, 'red lanterns', 'n.'], ['亮起来了', 'liàng qǐlái le', 4, 'lit up', 'v.'], '。'], 'Sunset dyed the bricks warm amber as red lanterns glowed along the wall.'],
      [[['微风', 'wēifēng', 1, 'gentle breeze', 'n.'], ['吹在', 'chuī zài', 1, 'blowing on', 'v.'], ['脸上', 'liǎnshàng', 3, 'our faces', 'n.'], '，', ['像', 'xiàng', 4, 'like', 'v.'], ['骑进了', 'qí jìn le', 2, 'riding into', 'v.'], ['历史里', 'lìshǐ lǐ', 4, 'history', 'n.'], '。'], 'A gentle breeze felt like cycling straight into history.']
    ],
    questions: [
      { prompt: 'How long is the Xi’an City Wall loop mentioned?', options: ['Nearly 5 km', 'Nearly 14 km', 'Nearly 25 km', 'Nearly 40 km'], correctIndex: 1, explanation: '“全长将近十四公里。”' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a2-7',
    level: 'A2',
    title: '感冒去看病',
    subtitle: 'Visiting a neighborhood clinic',
    topic: 'Health',
    readingTimeMin: 2,
    sentences: [
      [[['这两天', 'zhè liǎng tiān', 4, 'these past two days', 'phr.'], ['早晚', 'zǎowǎn', 3, 'morning and night', 'n.'], ['温差', 'wēnchā', 1, 'temp swing', 'n.'], ['大', 'dà', 4, 'large', 'adj.'], '，', ['我', 'wǒ', 3, 'I', 'pron.'], ['不小心', 'bù xiǎoxīn', 4, 'carelessly', 'adv.'], ['着凉了', 'zháoliáng le', 2, 'caught a chill', 'v.'], '。'], 'With big morning-to-night swings, I caught a chill.'],
      [[['嗓子', 'sǎngzi', 3, 'throat', 'n.'], ['有点', 'yǒudiǎn', 3, 'a little', 'adv.'], ['疼', 'téng', 2, 'sore', 'adj.'], '，', ['所以', 'suǒyǐ', 3, 'so', 'conj.'], ['去了', 'qù le', 4, 'went to', 'v.'], ['楼下的', 'lóuxià de', 2, 'downstairs', 'adj.'], ['社区医院', 'shèqū yīyuàn', 4, 'community clinic', 'n.'], '。'], 'My throat hurt a bit, so I walked down to the community clinic.'],
      [[['医生', 'yīshēng', 1, 'doctor', 'n.'], ['给我', 'gěi wǒ', 3, 'gave me', 'phr.'], ['开了', 'kāi le', 1, 'prescribed', 'v.'], ['感冒药', 'gǎnmàoyào', 3, 'cold medicine', 'n.'], '，', ['叮嘱', 'dīngzhǔ', 1, 'reminded', 'v.'], ['我', 'wǒ', 3, 'me', 'pron.'], ['多喝', 'duō hē', 1, 'drink plenty of', 'v.'], ['温水', 'wēnshuǐ', 1, 'warm water', 'n.'], '。'], 'The doctor prescribed cold medicine and advised lots of warm water.'],
      [[['早睡', 'zǎoshuì', 3, 'sleeping early', 'v.'], ['两晚', 'liǎng wǎn', 3, 'two nights', 'n.'], ['后', 'hòu', 4, 'after', 'n.'], '，', ['精神', 'jīngshén', 1, 'energy', 'n.'], ['终于', 'zhōngyú', 1, 'finally', 'adv.'], ['恢复了', 'huīfù le', 1, 'recovered', 'v.'], '。'], 'After two early nights, my energy finally bounced back.']
    ],
    questions: [
      { prompt: 'What did the doctor remind the speaker to drink?', options: ['Iced juice', 'Warm water', 'Black coffee', 'Cold milk'], correctIndex: 1, explanation: '“叮嘱我多喝温水。”' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a2-8',
    level: 'A2',
    title: '旧书店淘书',
    subtitle: 'Finding a forgotten map between pages',
    topic: 'Hobbies',
    readingTimeMin: 3,
    sentences: [
      [[['下雨的', 'xiàyǔ de', 4, 'rainy', 'adj.'], ['星期六', 'Xīngqīliù', 1, 'Saturday', 'n.'], '，', ['我', 'wǒ', 3, 'I', 'pron.'], ['躲进', 'duǒjìn', 3, 'ducked into', 'v.'], ['一家', 'yì jiā', 4, 'a', 'mw.'], ['二手书店', 'èrshǒu shūdiàn', 4, 'used bookstore', 'n.'], '。'], 'On a rainy Saturday I ducked into a used bookstore.'],
      [[['店里', 'diànlǐ', 4, 'inside', 'n.'], ['飘着', 'piāo zhe', 1, 'wafted', 'v.'], ['淡淡的', 'dàndàn de', 4, 'faint', 'adj.'], ['旧纸香', 'jiùzhǐ xiāng', 4, 'old-paper scent', 'n.'], '，', ['木头', 'mùtou', 4, 'wooden', 'n.'], ['书架', 'shūjià', 4, 'shelves', 'n.'], ['挤到', 'jǐ dào', 3, 'packed to', 'v.'], ['天花板', 'tiānhuābǎn', 1, 'the ceiling', 'n.'], '。'], 'Faint paper scent filled the air as wooden shelves climbed to the ceiling.'],
      [[['翻开', 'fānkāi', 1, 'flipping open', 'v.'], ['一本', 'yì běn', 4, 'a', 'mw.'], ['旧游记', 'jiù yóujì', 4, 'old travelogue', 'n.'], '，', ['里面', 'lǐmiàn', 3, 'inside', 'n.'], ['竟然', 'jìngrán', 4, 'surprisingly', 'adv.'], ['夹着', 'jiā zhe', 1, 'tucked', 'v.'], ['一张', 'yì zhāng', 4, 'a', 'mw.'], ['手绘地图', 'shǒuhuì dìtú', 3, 'hand-drawn map', 'n.'], '。'], 'Flipping open an old travelogue revealed a hand-drawn map tucked inside.'],
      [[['这', 'zhè', 4, 'this', 'pron.'], ['大概', 'dàgài', 4, 'probably', 'adv.'], ['就是', 'jiùshì', 4, 'is precisely', 'v.'], ['逛旧书店', 'guàng jiù shūdiàn', 4, 'browsing used books', 'phr.'], ['最棒的', 'zuì bàng de', 4, 'the best', 'adj.'], ['惊喜', 'jīngxǐ', 1, 'surprise', 'n.'], '。'], 'That is probably the very best surprise of browsing used bookshops.']
    ],
    questions: [
      { prompt: 'What surprise was tucked inside the old travelogue?', options: ['A train ticket', 'A hand-drawn map', 'A silver coin', 'A dry leaf'], correctIndex: 1, explanation: '“里面竟然夹着一张手绘地图。”' }
    ]
  })
];

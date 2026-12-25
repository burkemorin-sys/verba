import { Story } from '../../types';
import { makeZhStory } from './storiesHelper';

export const mandarinStoriesFoundations: Story[] = [
  makeZhStory({
    id: 'zh-st-a1-1',
    level: 'A1',
    title: '早上好！',
    subtitle: 'A bright greeting in the morning',
    topic: 'Greetings',
    readingTimeMin: 1,
    sentences: [
      [[['早上好', 'zǎoshang hǎo', 3, 'good morning', 'phr.'], '！', ['我', 'wǒ', 3, 'I / me', 'pron.'], ['叫', 'jiào', 4, 'to be called', 'v.'], ['林小梅', 'Lín Xiǎoméi', 2, 'Lin Xiaomei (name)', 'n.'], '。'], 'Good morning! My name is Lin Xiaomei.'],
      [[['今天', 'jīntiān', 1, 'today', 'n.'], ['天气', 'tiānqì', 1, 'weather', 'n.'], ['很', 'hěn', 3, 'very (linking adv.)', 'adv.'], ['好', 'hǎo', 3, 'good / nice', 'adj.'], '，', ['我', 'wǒ', 3, 'I', 'pron.'], ['很', 'hěn', 3, 'very', 'adv.'], ['高兴', 'gāoxìng', 1, 'happy', 'adj.'], '。'], 'Today the weather is very nice, and I am very happy.'],
      [[['我', 'wǒ', 3, 'I', 'pron.'], ['住', 'zhù', 4, 'to live', 'v.'], ['在', 'zài', 4, 'in / at', 'prep.'], ['北京', 'Běijīng', 3, 'Beijing', 'n.'], '。'], 'I live in Beijing.'],
      [[['你', 'nǐ', 3, 'you', 'pron.'], ['住', 'zhù', 4, 'to live', 'v.'], ['在', 'zài', 4, 'in', 'prep.'], ['哪儿', 'nǎr', 3, 'where', 'pron.'], '？'], 'Where do you live?']
    ],
    questions: [
      { prompt: 'Where does Lin Xiaomei live?', options: ['Shanghai', 'Beijing', 'Chengdu', 'Hangzhou'], correctIndex: 1, explanation: '“我住在北京。” — I live in Beijing.' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a1-2',
    level: 'A1',
    title: '一杯热茶',
    subtitle: 'Ordering a cup of hot tea',
    topic: 'Café',
    readingTimeMin: 1,
    sentences: [
      [[['你好', 'nǐ hǎo', 3, 'hello', 'phr.'], '！', ['我', 'wǒ', 3, 'I', 'pron.'], ['想', 'xiǎng', 3, 'would like', 'v.'], ['喝', 'hē', 1, 'to drink', 'v.'], ['茶', 'chá', 2, 'tea', 'n.'], '。'], 'Hello! I would like to drink tea.'],
      [[['请', 'qǐng', 3, 'please', 'v.'], ['给', 'gěi', 3, 'give', 'v.'], ['我', 'wǒ', 3, 'me', 'pron.'], ['一', 'yì', 4, 'one (sandhi)', 'num.'], ['杯', 'bēi', 1, 'cup (mw.)', 'mw.'], ['热', 'rè', 4, 'hot', 'adj.'], ['绿茶', 'lǜchá', 4, 'green tea', 'n.'], '。'], 'Please give me one cup of hot green tea.'],
      [[['这', 'zhè', 4, 'this', 'pron.'], ['杯', 'bēi', 1, 'cup', 'mw.'], ['茶', 'chá', 2, 'tea', 'n.'], ['多少', 'duōshao', 1, 'how much', 'pron.'], ['钱', 'qián', 2, 'money', 'n.'], '？'], 'How much is this cup of tea?'],
      [[['十', 'shí', 2, 'ten', 'num.'], ['块', 'kuài', 4, 'yuan (mw.)', 'mw.'], ['钱', 'qián', 2, 'money', 'n.'], '，', ['谢谢', 'xièxie', 4, 'thank you', 'phr.'], '！'], 'Ten yuan, thank you!']
    ],
    questions: [
      { prompt: 'How much does the green tea cost?', options: ['Five yuan', 'Eight yuan', 'Ten yuan', 'Twelve yuan'], correctIndex: 2, explanation: '“十块钱” means ten yuan.' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a1-3',
    level: 'A1',
    title: '我的家',
    subtitle: 'Introducing family members',
    topic: 'Family',
    readingTimeMin: 1,
    sentences: [
      [[['我', 'wǒ', 3, 'my', 'pron.'], ['家', 'jiā', 1, 'family / home', 'n.'], ['有', 'yǒu', 3, 'to have', 'v.'], ['四', 'sì', 4, 'four', 'num.'], ['口', 'kǒu', 3, 'mouth (mw. family)', 'mw.'], ['人', 'rén', 2, 'people', 'n.'], '。'], 'There are four people in my family.'],
      [[['爸爸', 'bàba', 4, 'dad', 'n.'], ['是', 'shì', 4, 'is', 'v.'], ['医生', 'yīshēng', 1, 'doctor', 'n.'], '，', ['妈妈', 'māma', 1, 'mom', 'n.'], ['是', 'shì', 4, 'is', 'v.'], ['老师', 'lǎoshī', 3, 'teacher', 'n.'], '。'], 'Dad is a doctor, and Mom is a teacher.'],
      [[['我', 'wǒ', 3, 'I', 'pron.'], ['有', 'yǒu', 3, 'have', 'v.'], ['一', 'yí', 2, 'one (sandhi)', 'num.'], ['个', 'gè', 4, 'general mw.', 'mw.'], ['妹妹', 'mèimei', 4, 'younger sister', 'n.'], '。'], 'I have one younger sister.'],
      [[['她', 'tā', 1, 'she', 'pron.'], ['今年', 'jīnnián', 1, 'this year', 'n.'], ['十', 'shí', 2, 'ten', 'num.'], ['岁', 'suì', 4, 'years old', 'mw.'], '。'], 'She is ten years old this year.']
    ],
    questions: [
      { prompt: 'What is the mother’s job?', options: ['A doctor', 'A teacher', 'A chef', 'A driver'], correctIndex: 1, explanation: '“妈妈是老师。” — Mom is a teacher.' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a1-4',
    level: 'A1',
    title: '买水果',
    subtitle: 'Shopping for apples at a stall',
    topic: 'Shopping',
    readingTimeMin: 1,
    sentences: [
      [[['我', 'wǒ', 3, 'I', 'pron.'], ['去', 'qù', 4, 'to go', 'v.'], ['商店', 'shāngdiàn', 1, 'shop', 'n.'], ['买', 'mǎi', 3, 'to buy', 'v.'], ['水果', 'shuǐguǒ', 3, 'fruit', 'n.'], '。'], 'I go to the shop to buy fruit.'],
      [[['这些', 'zhèxiē', 4, 'these', 'pron.'], ['苹果', 'píngguǒ', 2, 'apples', 'n.'], ['很', 'hěn', 3, 'very', 'adv.'], ['大', 'dà', 4, 'big', 'adj.'], '，', ['也', 'yě', 3, 'also', 'adv.'], ['很', 'hěn', 3, 'very', 'adv.'], ['红', 'hóng', 2, 'red', 'adj.'], '。'], 'These apples are very big and also very red.'],
      [[['我', 'wǒ', 3, 'I', 'pron.'], ['买', 'mǎi', 3, 'buy', 'v.'], ['了', 'le', 5, 'completed marker', 'part.'], ['三', 'sān', 1, 'three', 'num.'], ['个', 'gè', 4, 'mw.', 'mw.'], ['苹果', 'píngguǒ', 2, 'apples', 'n.'], '。'], 'I bought three apples.'],
      [[['它们', 'tāmen', 1, 'they (things)', 'pron.'], ['真', 'zhēn', 1, 'really', 'adv.'], ['好吃', 'hǎochī', 3, 'delicious', 'adj.'], '！'], 'They are really delicious!']
    ],
    questions: [
      { prompt: 'How many apples did the speaker buy?', options: ['Two apples', 'Three apples', 'Four apples', 'Five apples'], correctIndex: 1, explanation: '“我买了三个苹果。” — I bought three apples.' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a1-5',
    level: 'A1',
    title: '几点了？',
    subtitle: 'Checking the clock for class',
    topic: 'Time',
    readingTimeMin: 1,
    sentences: [
      [[['现在', 'xiànzài', 4, 'now', 'n.'], ['几', 'jǐ', 3, 'what / how many', 'pron.'], ['点', 'diǎn', 3, 'o’clock', 'mw.'], ['了', 'le', 5, 'now / change', 'part.'], '？'], 'What time is it now?'],
      [[['现在', 'xiànzài', 4, 'now', 'n.'], ['早上', 'zǎoshang', 3, 'morning', 'n.'], ['八', 'bā', 1, 'eight', 'num.'], ['点', 'diǎn', 3, 'o’clock', 'mw.'], ['半', 'bàn', 4, 'half past', 'num.'], '。'], 'It is 8:30 in the morning.'],
      [[['我', 'wǒ', 3, 'I', 'pron.'], ['九', 'jiǔ', 3, 'nine', 'num.'], ['点', 'diǎn', 3, 'o’clock', 'mw.'], ['去', 'qù', 4, 'go', 'v.'], ['学校', 'xuéxiào', 2, 'school', 'n.'], ['学', 'xué', 2, 'study', 'v.'], ['中文', 'Zhōngwén', 1, 'Chinese', 'n.'], '。'], 'At nine o’clock I go to school to study Chinese.'],
      [[['时间', 'shíjiān', 2, 'time', 'n.'], ['不', 'bù', 4, 'not', 'adv.'], ['早', 'zǎo', 3, 'early', 'adj.'], ['了', 'le', 5, 'change marker', 'part.'], '，', ['快', 'kuài', 4, 'quickly', 'adv.'], ['走', 'zǒu', 3, 'go / walk', 'v.'], ['吧', 'ba', 5, 'suggestion part.', 'part.'], '！'], 'It is getting late — let’s hurry!']
    ],
    questions: [
      { prompt: 'What time does the speaker go to school?', options: ['Eight o’clock', 'Eight thirty', 'Nine o’clock', 'Ten o’clock'], correctIndex: 2, explanation: '“我九点去学校。” — I go to school at nine.' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a1-6',
    level: 'A1',
    title: '小黑猫',
    subtitle: 'A sleepy cat on the sofa',
    topic: 'Pets',
    readingTimeMin: 1,
    sentences: [
      [[['我', 'wǒ', 3, 'I', 'pron.'], ['有', 'yǒu', 3, 'have', 'v.'], ['一', 'yì', 4, 'one', 'num.'], ['只', 'zhī', 1, 'mw. animals', 'mw.'], ['小', 'xiǎo', 3, 'little', 'adj.'], ['黑猫', 'hēimāo', 1, 'black cat', 'n.'], '。'], 'I have a little black cat.'],
      [[['它', 'tā', 1, 'it', 'pron.'], ['叫', 'jiào', 4, 'is named', 'v.'], ['咪咪', 'Mīmī', 1, 'Mimi', 'n.'], '，', ['很', 'hěn', 3, 'very', 'adv.'], ['可爱', 'kě’ài', 3, 'cute', 'adj.'], '。'], 'It is named Mimi and is very cute.'],
      [[['它', 'tā', 1, 'it', 'pron.'], ['喜欢', 'xǐhuan', 3, 'likes', 'v.'], ['在', 'zài', 4, 'on', 'prep.'], ['沙发', 'shāfā', 1, 'sofa', 'n.'], ['上', 'shàng', 4, 'on top', 'n.'], ['睡觉', 'shuìjiào', 4, 'to sleep', 'v.'], '。'], 'It likes to sleep on the sofa.'],
      [[['晚上', 'wǎnshang', 3, 'evening', 'n.'], ['我', 'wǒ', 3, 'I', 'pron.'], ['给', 'gěi', 3, 'give', 'v.'], ['它', 'tā', 1, 'it', 'pron.'], ['吃', 'chī', 1, 'eat', 'v.'], ['鱼', 'yú', 2, 'fish', 'n.'], '。'], 'In the evening I feed it fish.']
    ],
    questions: [
      { prompt: 'Where does Mimi like to sleep?', options: ['Under the bed', 'On the sofa', 'Near the door', 'On the desk'], correctIndex: 1, explanation: '“它喜欢在沙发上睡觉。” — It likes sleeping on the sofa.' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a1-7',
    level: 'A1',
    title: '去公园',
    subtitle: 'A sunny walk with a friend',
    topic: 'Daily Life',
    readingTimeMin: 1,
    sentences: [
      [[['星期天', 'Xīngqītiān', 1, 'Sunday', 'n.'], ['我', 'wǒ', 3, 'I', 'pron.'], ['和', 'hé', 2, 'with / and', 'prep.'], ['朋友', 'péngyou', 2, 'friend', 'n.'], ['去', 'qù', 4, 'go', 'v.'], ['公园', 'gōngyuán', 1, 'park', 'n.'], '。'], 'On Sunday I go to the park with a friend.'],
      [[['我们', 'wǒmen', 3, 'we', 'pron.'], ['坐', 'zuò', 4, 'take / sit', 'v.'], ['地铁', 'dìtiě', 4, 'subway', 'n.'], ['去', 'qù', 4, 'go', 'v.'], '，', ['很', 'hěn', 3, 'very', 'adv.'], ['快', 'kuài', 4, 'fast', 'adj.'], '。'], 'We take the subway; it is very fast.'],
      [[['公园', 'gōngyuán', 1, 'park', 'n.'], ['里', 'lǐ', 3, 'inside', 'n.'], ['有', 'yǒu', 3, 'have / there are', 'v.'], ['很', 'hěn', 3, 'very', 'adv.'], ['多', 'duō', 1, 'many', 'adj.'], ['花', 'huā', 1, 'flowers', 'n.'], ['和', 'hé', 2, 'and', 'conj.'], ['树', 'shù', 4, 'trees', 'n.'], '。'], 'Inside the park there are many flowers and trees.'],
      [[['我们', 'wǒmen', 3, 'we', 'pron.'], ['拍', 'pāi', 1, 'take (photo)', 'v.'], ['了', 'le', 5, 'completed', 'part.'], ['很多', 'hěnduō', 3, 'many', 'adj.'], ['照片', 'zhàopiàn', 4, 'photos', 'n.'], '。'], 'We took lots of photos.']
    ],
    questions: [
      { prompt: 'How did they get to the park?', options: ['By bus', 'By subway', 'By bike', 'On foot'], correctIndex: 1, explanation: '“我们坐地铁去” — We went by subway.' }
    ]
  }),
  makeZhStory({
    id: 'zh-st-a1-8',
    level: 'A1',
    title: '谢谢你！',
    subtitle: 'A polite birthday dinner',
    topic: 'Social',
    readingTimeMin: 1,
    sentences: [
      [[['今天', 'jīntiān', 1, 'today', 'n.'], ['是', 'shì', 4, 'is', 'v.'], ['我', 'wǒ', 3, 'my', 'pron.'], ['的', 'de', 5, 'possessive part.', 'part.'], ['生日', 'shēngrì', 1, 'birthday', 'n.'], '。'], 'Today is my birthday.'],
      [[['朋友', 'péngyou', 2, 'friends', 'n.'], ['们', 'men', 5, 'plural suffix', 'part.'], ['给', 'gěi', 3, 'for', 'prep.'], ['我', 'wǒ', 3, 'me', 'pron.'], ['买', 'mǎi', 3, 'bought', 'v.'], ['了', 'le', 5, 'completed', 'part.'], ['大', 'dà', 4, 'big', 'adj.'], ['蛋糕', 'dàngāo', 4, 'cake', 'n.'], '。'], 'My friends bought a big cake for me.'],
      [[['我们', 'wǒmen', 3, 'we', 'pron.'], ['一起', 'yìqǐ', 4, 'together', 'adv.'], ['吃', 'chī', 1, 'eat', 'v.'], ['长寿面', 'chángshòumiàn', 2, 'longevity noodles', 'n.'], '。'], 'We eat longevity noodles together.'],
      [[['谢谢', 'xièxie', 4, 'thank you', 'phr.'], ['大家', 'dàjiā', 4, 'everyone', 'pron.'], '，', ['我', 'wǒ', 3, 'I', 'pron.'], ['太', 'tài', 4, 'so / too', 'adv.'], ['开心', 'kāixīn', 1, 'happy', 'adj.'], ['了', 'le', 5, 'emphasis', 'part.'], '！'], 'Thank you everyone — I am so happy!']
    ],
    questions: [
      { prompt: 'What traditional dish did they eat together?', options: ['Roast duck', 'Fried rice', 'Longevity noodles', 'Spring rolls'], correctIndex: 2, explanation: '“我们一起吃长寿面。” — longevity noodles.' }
    ]
  })
];

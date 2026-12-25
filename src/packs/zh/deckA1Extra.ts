import { DeckCard } from '../../types';
import { mapZhDeck, ZhDeckTuple } from './deck';

const ROWS: ZhDeckTuple[] = [
  [
    "zh-a1-1",
    "早上好，你睡得好吗？",
    "早上好",
    "Zǎoshang hǎo, nǐ shuì de hǎo ma?",
    "Good morning, did you sleep well?",
    "Friendly morning greeting.",
    "Greetings"
  ],
  [
    "zh-a1-2",
    "晚上好，今天累不累？",
    "晚上好",
    "Wǎnshang hǎo, jīntiān lèi bu lèi?",
    "Good evening, are you tired today?",
    "A-not-A question with adjective.",
    "Greetings"
  ],
  [
    "zh-a1-3",
    "您好，欢迎来到北京！",
    "欢迎来到",
    "Nín hǎo, huānyíng láidào Běijīng!",
    "Hello (polite), welcome to Beijing!",
    "您 shows respect.",
    "Greetings"
  ],
  [
    "zh-a1-4",
    "再见，祝你一路平安！",
    "一路平安",
    "Zàijiàn, zhù nǐ yílù píng’ān!",
    "Goodbye, have a safe trip!",
    "Classic travel send-off.",
    "Greetings"
  ],
  [
    "zh-a1-5",
    "好久不见，你最近怎么样？",
    "好久不见",
    "Hǎojiǔ bújiàn, nǐ zuìjìn zěnmeyàng?",
    "Long time no see, how have you been lately?",
    "Warm catch-up opener.",
    "Greetings"
  ],
  [
    "zh-a1-6",
    "请进，别客气！",
    "请进",
    "Qǐng jìn, bié kèqi!",
    "Please come in, make yourself at home!",
    "Inviting a guest inside.",
    "Politeness"
  ],
  [
    "zh-a1-7",
    "麻烦你再说一遍。",
    "再说一遍",
    "Máfan nǐ zài shuō yí biàn.",
    "Please say that one more time.",
    "遍 = one complete time.",
    "Classroom"
  ],
  [
    "zh-a1-8",
    "请说慢一点儿，谢谢。",
    "慢一点儿",
    "Qǐng shuō màn yìdiǎnr, xièxie.",
    "Please speak a little slower, thanks.",
    "Essential learner phrase.",
    "Classroom"
  ],
  [
    "zh-a1-9",
    "这个汉字怎么读？",
    "怎么读",
    "Zhège Hànzì zěnme dú?",
    "How is this Chinese character pronounced?",
    "怎么 + verb asks \"how to\".",
    "Classroom"
  ],
  [
    "zh-a1-10",
    "那个词是什么意思？",
    "什么意思",
    "Nàge cí shì shénme yìsi?",
    "What does that word mean?",
    "Key vocab-building question.",
    "Classroom"
  ],
  [
    "zh-a1-11",
    "我会说一点儿中文。",
    "一点儿中文",
    "Wǒ huì shuō yìdiǎnr Zhōngwén.",
    "I can speak a little Chinese.",
    "会 marks learned skill.",
    "Language"
  ],
  [
    "zh-a1-12",
    "你听得懂我说的话吗？",
    "听得懂",
    "Nǐ tīng de dǒng wǒ shuō de huà ma?",
    "Can you understand what I am saying?",
    "Potential complement.",
    "Language"
  ],
  [
    "zh-a1-13",
    "我还没学会写这个字。",
    "没学会",
    "Wǒ hái méi xuéhuì xiě zhège zì.",
    "I have not learned to write this character yet.",
    "还没 = not yet.",
    "Language"
  ],
  [
    "zh-a1-14",
    "她是我的中文老师。",
    "中文老师",
    "Tā shì wǒ de Zhōngwén lǎoshī.",
    "She is my Chinese teacher.",
    "的 links possessive modifier.",
    "School"
  ],
  [
    "zh-a1-15",
    "他是大学三年级的学生。",
    "学生",
    "Tā shì dàxué sān niánjí de xuésheng.",
    "He is a third-year university student.",
    "年级 = grade/year.",
    "School"
  ],
  [
    "zh-a1-16",
    "今天我们有一节汉语课。",
    "一节",
    "Jīntiān wǒmen yǒu yì jié Hànyǔ kè.",
    "Today we have one Chinese class.",
    "节 classifies class periods.",
    "School"
  ],
  [
    "zh-a1-17",
    "图书馆在教学楼后面。",
    "后面",
    "Túshūguǎn zài jiàoxuélóu hòumiàn.",
    "The library is behind the classroom building.",
    "Position word follows noun.",
    "School"
  ],
  [
    "zh-a1-18",
    "我每天早上练习发音。",
    "练习发音",
    "Wǒ měitiān zǎoshang liànxí fāyīn.",
    "I practice pronunciation every morning.",
    "Time word before verb.",
    "School"
  ],
  [
    "zh-a1-19",
    "你的本子放在书包里了。",
    "书包里",
    "Nǐ de běnzi fàng zài shūbāo lǐ le.",
    "Your notebook is inside your backpack.",
    "里 = inside.",
    "School"
  ],
  [
    "zh-a1-20",
    "这是我新买的词典。",
    "词典",
    "Zhè shì wǒ xīn mǎi de cídiǎn.",
    "This is the dictionary I just bought.",
    "Modifier before noun.",
    "School"
  ],
  [
    "zh-a1-21",
    "一号楼离这里不远。",
    "离这里",
    "Yī hào lóu lí zhèlǐ bù yuǎn.",
    "Building 1 is not far from here.",
    "离 measures distance.",
    "Navigation"
  ],
  [
    "zh-a1-22",
    "地铁站就在前面的路口。",
    "地铁站",
    "Dìtiězhàn jiù zài qiánmiàn de lùkǒu.",
    "The subway station is right at the intersection ahead.",
    "就 adds \"right at\".",
    "Navigation"
  ],
  [
    "zh-a1-23",
    "请问，银行怎么走？",
    "怎么走",
    "Qǐngwèn, yínháng zěnme zǒu?",
    "Excuse me, how do I get to the bank?",
    "Standard directions question.",
    "Navigation"
  ],
  [
    "zh-a1-24",
    "往前走，然后往右拐。",
    "往右拐",
    "Wǎng qián zǒu, ránhòu wǎng yòu guǎi.",
    "Go straight, then turn right.",
    "往 + direction + verb.",
    "Navigation"
  ],
  [
    "zh-a1-25",
    "超市在医院的对面。",
    "对面",
    "Chāoshì zài yīyuàn de duìmiàn.",
    "The supermarket is across from the hospital.",
    "对面 = opposite side.",
    "Navigation"
  ],
  [
    "zh-a1-26",
    "左边那家店卖水果。",
    "左边",
    "Zuǒbiān nà jiā diàn mài shuǐguǒ.",
    "That shop on the left sells fruit.",
    "家 classifies shops.",
    "Navigation"
  ],
  [
    "zh-a1-27",
    "右边有一个大停车场。",
    "右边",
    "Yòubiān yǒu yígè dà tíngchēchǎng.",
    "There is a big parking lot on the right.",
    "Location + 有 = there is.",
    "Navigation"
  ],
  [
    "zh-a1-28",
    "邮局在酒店旁边。",
    "旁边",
    "Yóujú zài jiǔdiàn pángbiān.",
    "The post office is next to the hotel.",
    "旁边 = beside.",
    "Navigation"
  ],
  [
    "zh-a1-29",
    "公园在市中心里面。",
    "市中心",
    "Gōngyuán zài shìzhōngxīn lǐmiàn.",
    "The park is inside downtown.",
    "市中心 = city center.",
    "Navigation"
  ],
  [
    "zh-a1-30",
    "我家住在二楼。",
    "二楼",
    "Wǒ jiā zhù zài èr lóu.",
    "My home is on the second floor.",
    "Use 二 (not 两) for floor numbers.",
    "Home"
  ],
  [
    "zh-a1-31",
    "客厅里有一张白沙发。",
    "一张",
    "Kètīng lǐ yǒu yì zhāng bái shāfā.",
    "There is a white sofa in the living room.",
    "张 classifies flat/large furniture.",
    "Home"
  ],
  [
    "zh-a1-32",
    "卧室的窗户很大。",
    "窗户",
    "Wòshì de chuānghu hěn dà.",
    "The bedroom window is very big.",
    "卧室 = bedroom.",
    "Home"
  ],
  [
    "zh-a1-33",
    "厨房里有一股茶香味。",
    "厨房里",
    "Chúfáng lǐ yǒu yì gǔ chá xiāngwèi.",
    "There is a scent of tea in the kitchen.",
    "厨房 = kitchen.",
    "Home"
  ],
  [
    "zh-a1-34",
    "桌子上放着两支笔。",
    "两支笔",
    "Zhuōzi shàng fàng zhe liǎng zhī bǐ.",
    "Two pens are sitting on the table.",
    "支 classifies pens.",
    "Home"
  ],
  [
    "zh-a1-35",
    "椅子下面有一只小猫。",
    "一只小猫",
    "Yǐzi xiàmiàn yǒu yì zhī xiǎo māo.",
    "There is a small cat under the chair.",
    "只 classifies small animals.",
    "Home"
  ],
  [
    "zh-a1-36",
    "我需要打扫一下房间。",
    "打扫",
    "Wǒ xūyào dǎsǎo yíxià fángjiān.",
    "I need to tidy up the room a bit.",
    "一下 softens the verb.",
    "Home"
  ],
  [
    "zh-a1-37",
    "请把灯打开吧。",
    "打开",
    "Qǐng bǎ dēng dǎkāi ba.",
    "Please turn on the light.",
    "打开 = turn on / open.",
    "Home"
  ],
  [
    "zh-a1-38",
    "睡觉前请关上电视。",
    "关上",
    "Shuìjiào qián qǐng guānshàng diànshì.",
    "Please turn off the TV before sleeping.",
    "前 = before.",
    "Home"
  ],
  [
    "zh-a1-39",
    "这是我妈妈做的晚饭。",
    "晚饭",
    "Zhè shì wǒ māma zuò de wǎnfàn.",
    "This is the dinner my mom cooked.",
    "的 clause before noun.",
    "Family"
  ],
  [
    "zh-a1-40",
    "我爸爸喜欢在周末钓鱼。",
    "爸爸",
    "Wǒ bàba xǐhuan zài zhōumò diàoyú.",
    "My dad likes fishing on weekends.",
    "在 + time before verb.",
    "Family"
  ],
  [
    "zh-a1-41",
    "我哥哥比我高一点。",
    "哥哥",
    "Wǒ gēge bǐ wǒ gāo yìdiǎn.",
    "My older brother is a little taller than me.",
    "A 比 B + adj.",
    "Family"
  ],
  [
    "zh-a1-42",
    "姐姐在北京的一家公司工作。",
    "姐姐",
    "Jiějie zài Běijīng de yì jiā gōngsī gōngzuò.",
    "My older sister works at a company in Beijing.",
    "家 classifies companies.",
    "Family"
  ],
  [
    "zh-a1-43",
    "弟弟今年十岁了。",
    "弟弟",
    "Dìdi jīnnián shí suì le.",
    "My younger brother is ten years old this year.",
    "岁 = years old.",
    "Family"
  ],
  [
    "zh-a1-44",
    "妹妹非常喜欢画画。",
    "妹妹",
    "Mèimei fēicháng xǐhuan huàhuà.",
    "My younger sister really loves drawing.",
    "画画 = draw/paint.",
    "Family"
  ],
  [
    "zh-a1-45",
    "爷爷奶奶住在乡下。",
    "爷爷奶奶",
    "Yéye nǎinai zhù zài xiāngxia.",
    "Grandpa and grandma live in the countryside.",
    "Paternal grandparents.",
    "Family"
  ],
  [
    "zh-a1-46",
    "我们周末去看外公外婆。",
    "外公外婆",
    "Wǒmen zhōumò qù kàn wàigōng wàipó.",
    "We are going to visit our maternal grandparents this weekend.",
    "看 = visit people.",
    "Family"
  ],
  [
    "zh-a1-47",
    "孩子们正在院子里玩。",
    "孩子们",
    "Háizimen zhèngzài yuànzi lǐ wán.",
    "The children are playing in the yard right now.",
    "们 pluralizes people.",
    "Family"
  ],
  [
    "zh-a1-48",
    "他是我最好的朋友。",
    "最好的",
    "Tā shì wǒ zuì hǎo de péngyou.",
    "He is my best friend.",
    "最 = most / -est.",
    "Family"
  ],
  [
    "zh-a1-49",
    "我们认识五年了。",
    "认识",
    "Wǒmen rènshi wǔ nián le.",
    "We have known each other for five years.",
    "认识 = know a person.",
    "Family"
  ],
  [
    "zh-a1-50",
    "你家有几口人？",
    "几口人",
    "Nǐ jiā yǒu jǐ kǒu rén?",
    "How many people are in your family?",
    "几 asks small numbers.",
    "Family"
  ],
  [
    "zh-a1-51",
    "零下五度，真冷啊！",
    "零下",
    "Língxià wǔ dù, zhēn lěng a!",
    "Minus five degrees, it is really cold!",
    "度 = degrees.",
    "Numbers"
  ],
  [
    "zh-a1-52",
    "一星期有七天。",
    "七天",
    "Yì xīngqī yǒu qī tiān.",
    "A week has seven days.",
    "天 needs no extra classifier.",
    "Numbers"
  ],
  [
    "zh-a1-53",
    "一年有十二个月。",
    "十二个月",
    "Yì nián yǒu shí’èr gè yuè.",
    "A year has twelve months.",
    "Month takes 个.",
    "Numbers"
  ],
  [
    "zh-a1-54",
    "我有两百块现金。",
    "两百块",
    "Wǒ yǒu liǎngbǎi kuài xiànjīn.",
    "I have two hundred yuan in cash.",
    "两百 = 200.",
    "Numbers"
  ],
  [
    "zh-a1-55",
    "这件外套一千块钱。",
    "一千",
    "Zhè jiàn wàitào yìqiān kuài qián.",
    "This jacket costs one thousand yuan.",
    "千 = thousand.",
    "Numbers"
  ],
  [
    "zh-a1-56",
    "第一排的座位很近。",
    "第一排",
    "Dì-yī pái de zuòwèi hěn jìn.",
    "The seats in the first row are very close.",
    "第 makes ordinals.",
    "Numbers"
  ],
  [
    "zh-a1-57",
    "今天是十二月二十四号。",
    "二十四号",
    "Jīntiān shì shí’èr yuè èrshísì hào.",
    "Today is December 24th.",
    "Month before day.",
    "Time"
  ],
  [
    "zh-a1-58",
    "明天是星期五，我很高兴。",
    "星期五",
    "Míngtiān shì xīngqīwǔ, wǒ hěn gāoxìng.",
    "Tomorrow is Friday, and I am very happy.",
    "Day 5 = Friday.",
    "Time"
  ],
  [
    "zh-a1-59",
    "星期天我们不上班。",
    "星期天",
    "Xīngqītiān wǒmen bú shàngbān.",
    "On Sunday we do not go to work.",
    "星期天 / 星期日 = Sunday.",
    "Time"
  ],
  [
    "zh-a1-60",
    "昨天我去看了电影。",
    "昨天",
    "Zuótiān wǒ qù kàn le diànyǐng.",
    "Yesterday I went to see a movie.",
    "看电影 = watch a movie.",
    "Time"
  ],
  [
    "zh-a1-61",
    "前天雨下得很大。",
    "前天",
    "Qiántiān yǔ xià de hěn dà.",
    "The day before yesterday it rained heavily.",
    "前天 = 2 days ago.",
    "Time"
  ],
  [
    "zh-a1-62",
    "后天我们要坐火车走。",
    "后天",
    "Hòutiān wǒmen yào zuò huǒchē zǒu.",
    "The day after tomorrow we leave by train.",
    "后天 = 2 days from now.",
    "Time"
  ],
  [
    "zh-a1-63",
    "上午十点我们开会。",
    "上午十点",
    "Shàngwǔ shí diǎn wǒmen kāihuì.",
    "We have a meeting at 10 AM.",
    "上午 = morning (9–12).",
    "Time"
  ],
  [
    "zh-a1-64",
    "中午我喜欢喝一碗汤。",
    "中午",
    "Zhōngwǔ wǒ xǐhuan hē yì wǎn tāng.",
    "At noon I like to have a bowl of soup.",
    "碗 = bowl.",
    "Time"
  ],
  [
    "zh-a1-65",
    "下午三点差五分出发。",
    "差五分",
    "Xiàwǔ sān diǎn chà wǔ fēn chūfā.",
    "We leave at five minutes to three PM.",
    "差 = short of (till).",
    "Time"
  ],
  [
    "zh-a1-66",
    "晚上九点一刻见！",
    "九点一刻",
    "Wǎnshang jiǔ diǎn yí kè jiàn!",
    "See you at 9:15 PM!",
    "一刻 = quarter hour (15 min).",
    "Time"
  ],
  [
    "zh-a1-67",
    "今年夏天非常热。",
    "今年",
    "Jīnnián xiàtiān fēicháng rè.",
    "This summer is very hot.",
    "今年 = this year.",
    "Time"
  ],
  [
    "zh-a1-68",
    "去年我去了西安旅游。",
    "去年",
    "Qùnián wǒ qù le Xī’ān lǚyóu.",
    "Last year I traveled to Xi’an.",
    "旅游 = travel/tour.",
    "Time"
  ],
  [
    "zh-a1-69",
    "明年春暖花开再去杭州。",
    "明年",
    "Míngnián chūnnuǎn huākāi zài qù Hángzhōu.",
    "Go back to Hangzhou next spring.",
    "明年 = next year.",
    "Time"
  ],
  [
    "zh-a1-70",
    "现在还早，别着急。",
    "还早",
    "Xiànzài hái zǎo, bié zháojí.",
    "It is still early, no rush.",
    "别 = do not (imperative).",
    "Time"
  ],
  [
    "zh-a1-71",
    "我要一碗牛肉面。",
    "一碗",
    "Wǒ yào yì wǎn niúròumiàn.",
    "I would like a bowl of beef noodles.",
    "牛肉面 = beef noodle soup.",
    "Dining"
  ],
  [
    "zh-a1-72",
    "请问可以给我一份菜单吗？",
    "菜单",
    "Qǐngwèn kěyǐ gěi wǒ yí fèn càidān ma?",
    "Excuse me, may I have a menu?",
    "份 classifies menus/sets.",
    "Dining"
  ],
  [
    "zh-a1-73",
    "我喜欢喝冰水，不加糖。",
    "不加糖",
    "Wǒ xǐhuan hē bīngshuǐ, bù jiā táng.",
    "I like drinking iced water with no sugar.",
    "加糖 = add sugar.",
    "Dining"
  ],
  [
    "zh-a1-74",
    "这家店的包子真好吃！",
    "真好吃",
    "Zhè jiā diàn de bāozi zhēn hǎochī!",
    "This shop’s steamed buns are so tasty!",
    "真 = really!",
    "Dining"
  ],
  [
    "zh-a1-75",
    "我每天早饭吃鸡蛋和面包。",
    "鸡蛋",
    "Wǒ měitiān zǎofàn chī jīdàn hé miànbāo.",
    "I eat eggs and bread for breakfast every day.",
    "鸡蛋 = chicken egg.",
    "Dining"
  ],
  [
    "zh-a1-76",
    "午饭我们吃米饭和青菜。",
    "米饭",
    "Wǔfàn wǒmen chī mǐfàn hé qīngcài.",
    "For lunch we eat rice and greens.",
    "米饭 = steamed rice.",
    "Dining"
  ],
  [
    "zh-a1-77",
    "晚饭我想喝点热粥。",
    "热粥",
    "Wǎnfàn wǒ xiǎng hē diǎn rè zhōu.",
    "For dinner I want a little hot congee.",
    "点 = a little.",
    "Dining"
  ],
  [
    "zh-a1-78",
    "这个苹果又红又甜。",
    "又红又甜",
    "Zhège píngguǒ yòu hóng yòu tián.",
    "This apple is both red and sweet.",
    "又……又 = both… and….",
    "Food"
  ],
  [
    "zh-a1-79",
    "香蕉比梨便宜一点。",
    "香蕉",
    "Xiāngjiāo bǐ lí piányi yìdiǎn.",
    "Bananas are a bit cheaper than pears.",
    "香蕉 = banana.",
    "Food"
  ],
  [
    "zh-a1-80",
    "桌子上有一盘饺子。",
    "饺子",
    "Zhuōzi shàng yǒu yì pán jiǎozi.",
    "There is a plate of dumplings on the table.",
    "盘 = plate.",
    "Food"
  ],
  [
    "zh-a1-81",
    "我喜欢用筷子吃面条。",
    "筷子",
    "Wǒ xǐhuan yòng kuàizi chī miàntiáo.",
    "I like eating noodles with chopsticks.",
    "用 = using.",
    "Dining"
  ],
  [
    "zh-a1-82",
    "请给我一个干净的勺子。",
    "勺子",
    "Qǐng gěi wǒ yígè gānjìng de sháozi.",
    "Please give me a clean spoon.",
    "勺子 = spoon.",
    "Dining"
  ],
  [
    "zh-a1-83",
    "这杯绿茶香极了。",
    "香极了",
    "Zhè bēi lǜchá xiāng jíle.",
    "This cup of green tea smells wonderful.",
    "极了 = extremely.",
    "Drinks"
  ],
  [
    "zh-a1-84",
    "我不喝牛奶，谢谢。",
    "牛奶",
    "Wǒ bù hē niúnǎi, xièxie.",
    "I do not drink milk, thanks.",
    "牛奶 = cow’s milk.",
    "Drinks"
  ],
  [
    "zh-a1-85",
    "我每天喝两杯白开水。",
    "白开水",
    "Wǒ měitiān hē liǎng bēi báikāishuǐ.",
    "I drink two cups of plain boiled water daily.",
    "Everyday Chinese health habit.",
    "Drinks"
  ],
  [
    "zh-a1-86",
    "请少放一点盐，谢谢。",
    "少放",
    "Qǐng shǎo fàng yìdiǎn yán, xièxie.",
    "Please put a little less salt, thanks.",
    "少 + verb = do less.",
    "Dining"
  ],
  [
    "zh-a1-87",
    "这家餐厅需要排队吗？",
    "排队",
    "Zhè jiā cāntīng xūyào páiduì ma?",
    "Do we need to wait in line at this restaurant?",
    "排队 = line up.",
    "Dining"
  ],
  [
    "zh-a1-88",
    "菜上齐了，大家快吃吧！",
    "菜上齐了",
    "Cài shàngqí le, dàjiā kuài chī ba!",
    "All dishes have arrived; let’s dig in!",
    "上齐 = all served.",
    "Dining"
  ],
  [
    "zh-a1-89",
    "我们可以打包带走吗？",
    "打包",
    "Wǒmen kěyǐ dǎbāo dàizǒu ma?",
    "Can we pack the leftovers to go?",
    "打包 = doggy-bag / takeout.",
    "Dining"
  ],
  [
    "zh-a1-90",
    "请问可以刷卡吗？",
    "刷卡",
    "Qǐngwèn kěyǐ shuākǎ ma?",
    "Excuse me, may I pay by card?",
    "刷卡 = swipe/tap card.",
    "Payment"
  ],
  [
    "zh-a1-91",
    "手机扫码支付很方便。",
    "扫码支付",
    "Shǒujī sǎomǎ zhīfù hěn fāngbiàn.",
    "Mobile QR-code payment is very convenient.",
    "Everyday life in China.",
    "Payment"
  ],
  [
    "zh-a1-92",
    "请给我一张发票，谢谢。",
    "发票",
    "Qǐng gěi wǒ yì zhāng fāpiào, xièxie.",
    "Please give me an official receipt.",
    "张 classifies receipts.",
    "Payment"
  ],
  [
    "zh-a1-93",
    "我买了一双黑色的鞋子。",
    "一双",
    "Wǒ mǎi le yì shuāng hēisè de xiézi.",
    "I bought a pair of black shoes.",
    "双 classifies pairs.",
    "Shopping"
  ],
  [
    "zh-a1-94",
    "这件毛衣有蓝色的吗？",
    "蓝色",
    "Zhè jiàn máoyī yǒu lánsè de ma?",
    "Does this sweater come in blue?",
    "件 classifies sweaters.",
    "Shopping"
  ],
  [
    "zh-a1-95",
    "试衣间在商店最里面。",
    "试衣间",
    "Shìyījiān zài shāngdiàn zuì lǐmiàn.",
    "The fitting room is at the very back of the store.",
    "试衣间 = fitting room.",
    "Shopping"
  ],
  [
    "zh-a1-96",
    "这条裤子稍微有点长。",
    "这条",
    "Zhè tiáo kùzi shāowēi yǒudiǎn cháng.",
    "These pants are slightly too long.",
    "条 classifies pants.",
    "Shopping"
  ],
  [
    "zh-a1-97",
    "今天商场里人真多。",
    "商场",
    "Jīntiān shāngchǎng lǐ rén zhēn duō.",
    "There are so many people at the mall today.",
    "商场 = shopping mall.",
    "Shopping"
  ],
  [
    "zh-a1-98",
    "我买了一袋新鲜蔬菜。",
    "蔬菜",
    "Wǒ mǎi le yí dài xīnxiān shūcài.",
    "I bought a bag of fresh vegetables.",
    "袋 = bag.",
    "Shopping"
  ],
  [
    "zh-a1-99",
    "请问这东西打折吗？",
    "打折",
    "Qǐngwèn zhè dōngxi dǎzhé ma?",
    "Excuse me, is this item on sale?",
    "打折 = discount.",
    "Shopping"
  ],
  [
    "zh-a1-100",
    "我忘了带钱包出门。",
    "钱包",
    "Wǒ wàng le dài qiánbāo chūmén.",
    "I forgot to bring my wallet out.",
    "忘了 = forgot.",
    "Shopping"
  ],
  [
    "zh-a1-101",
    "今天太阳真大，很暖和。",
    "暖和",
    "Jīntiān tàiyáng zhēn dà, hěn nuǎnhuo.",
    "The sun is bright today and it is cozy warm.",
    "暖和 = pleasantly warm.",
    "Weather"
  ],
  [
    "zh-a1-102",
    "外面刮大风了，关窗吧。",
    "刮大风",
    "Wàimiàn guā dà fēng le, guān chuāng ba.",
    "It is windy outside; let’s close the window.",
    "刮风 = wind blows.",
    "Weather"
  ],
  [
    "zh-a1-103",
    "冬天北京常常下雪。",
    "下雪",
    "Dōngtiān Běijīng chángcháng xiàxuě.",
    "It often snows in Beijing in winter.",
    "下雪 = to snow.",
    "Weather"
  ],
  [
    "zh-a1-104",
    "春天公园里的花开了。",
    "春天",
    "Chūntiān gōngyuán lǐ de huā kāi le.",
    "In spring the flowers bloom in the park.",
    "花开 = flowers bloom.",
    "Weather"
  ],
  [
    "zh-a1-105",
    "秋天的天气最舒服。",
    "秋天",
    "Qiūtiān de tiānqì zuì shūfu.",
    "Autumn weather is the most comfortable.",
    "舒服 = comfortable.",
    "Weather"
  ],
  [
    "zh-a1-106",
    "天阴了，好像要下雨。",
    "好像",
    "Tiān yīn le, hǎoxiàng yào xiàyǔ.",
    "The sky turned overcast; it looks like rain.",
    "好像 = seems like.",
    "Weather"
  ],
  [
    "zh-a1-107",
    "记得带一把雨伞出门。",
    "一把雨伞",
    "Jìde dài yì bǎ yǔsǎn chūmén.",
    "Remember to take an umbrella when leaving.",
    "把 classifies umbrellas.",
    "Weather"
  ],
  [
    "zh-a1-108",
    "夏天我最喜欢吃西瓜。",
    "西瓜",
    "Xiàtiān wǒ zuì xǐhuan chī xīguā.",
    "In summer I love eating watermelon most.",
    "西瓜 = watermelon.",
    "Weather"
  ],
  [
    "zh-a1-109",
    "我每天走路去公园散步。",
    "散步",
    "Wǒ měitiān zǒulù qù gōngyuán sànbù.",
    "I walk to the park for a stroll every day.",
    "散步 = take a walk.",
    "Transit"
  ],
  [
    "zh-a1-110",
    "骑自行车既快又环保。",
    "自行车",
    "Qí zìxíngchē jì kuài yòu huánbǎo.",
    "Riding a bike is both fast and eco-friendly.",
    "骑 for bikes/horses.",
    "Transit"
  ],
  [
    "zh-a1-111",
    "我们坐公交车去博物馆。",
    "公交车",
    "Wǒmen zuò gōngjiāochē qù bówùguǎn.",
    "We take the bus to the museum.",
    "公交车 = city bus.",
    "Transit"
  ],
  [
    "zh-a1-112",
    "打车去机场大概要四十分钟。",
    "打车",
    "Dǎchē qù jīchǎng dàgài yào sìshí fēnzhōng.",
    "Taking a taxi to the airport takes about 40 minutes.",
    "打车 = hail a cab/ride.",
    "Transit"
  ],
  [
    "zh-a1-113",
    "火车票我已经买好了。",
    "火车票",
    "Huǒchēpiào wǒ yǐjīng mǎihǎo le.",
    "I have already bought the train ticket.",
    "买好 = bought and ready.",
    "Transit"
  ],
  [
    "zh-a1-114",
    "飞机上午十点起飞。",
    "起飞",
    "Fēijī shàngwǔ shí diǎn qǐfēi.",
    "The plane takes off at 10 AM.",
    "起飞 = take off.",
    "Transit"
  ],
  [
    "zh-a1-115",
    "请系好安全带。",
    "安全带",
    "Qǐng jì hǎo ānquándài.",
    "Please fasten your seatbelt.",
    "Common flight phrase.",
    "Transit"
  ],
  [
    "zh-a1-116",
    "我的行李放在这儿。",
    "行李",
    "Wǒ de xíngli fàng zài zhèr.",
    "My luggage is right here.",
    "行李 = luggage.",
    "Transit"
  ],
  [
    "zh-a1-117",
    "下一站是人民广场。",
    "下一站",
    "Xià yí zhàn shì Rénmín Guǎngchǎng.",
    "The next stop is People’s Square.",
    "Metro announcement.",
    "Transit"
  ],
  [
    "zh-a1-118",
    "请问您在这站下车吗？",
    "下车",
    "Qǐngwèn nín zài zhè zhàn xiàchē ma?",
    "Excuse me, are you getting off at this stop?",
    "下车 = get off vehicle.",
    "Transit"
  ],
  [
    "zh-a1-119",
    "过马路一定要看红绿灯。",
    "红绿灯",
    "Guò mǎlù yídìng yào kàn hónglǜdēng.",
    "Always watch the traffic lights when crossing.",
    "红绿灯 = traffic lights.",
    "Transit"
  ],
  [
    "zh-a1-120",
    "这辆出租车是空的。",
    "这辆",
    "Zhè liàng chūzūchē shì kōng de.",
    "This taxi is empty/available.",
    "辆 classifies vehicles.",
    "Transit"
  ],
  [
    "zh-a1-121",
    "我早上七点起床刷牙。",
    "起床",
    "Wǒ zǎoshang qī diǎn qǐchuáng shuāyá.",
    "I wake up at 7 AM and brush my teeth.",
    "起床 = get out of bed.",
    "Daily"
  ],
  [
    "zh-a1-122",
    "洗完澡以后我看会儿书。",
    "洗完澡",
    "Xǐ wán zǎo yǐhòu wǒ kàn huìr shū.",
    "After showering I read for a bit.",
    "会会儿 = a short while.",
    "Daily"
  ],
  [
    "zh-a1-123",
    "中午我常在办公室吃便当。",
    "办公室",
    "Zhōngwǔ wǒ cháng zài bàngōngshì chī biàndāng.",
    "At noon I often eat lunchbox at the office.",
    "办公室 = office.",
    "Daily"
  ],
  [
    "zh-a1-124",
    "晚上我喜欢听中文音乐。",
    "中文音乐",
    "Wǎnshang wǒ xǐhuan tīng Zhōngwén yīnyuè.",
    "In the evening I like listening to Chinese music.",
    "听 = listen.",
    "Daily"
  ],
  [
    "zh-a1-125",
    "周末我们去超市买东西。",
    "买东西",
    "Zhōumò wǒmen qù chāoshì mǎi dōngxi.",
    "On weekends we go grocery shopping.",
    "买东西 = shop.",
    "Daily"
  ],
  [
    "zh-a1-126",
    "每天跑步三十分钟很好。",
    "跑步",
    "Měitiān pǎobù sānshí fēnzhōng hěn hǎo.",
    "Running thirty minutes every day is great.",
    "跑步 = jog/run.",
    "Daily"
  ],
  [
    "zh-a1-127",
    "晚上十一点我准时睡觉。",
    "睡觉",
    "Wǎnshang shíyī diǎn wǒ zhǔnshí shuìjiào.",
    "I go to sleep promptly at 11 PM.",
    "准时 = on time.",
    "Daily"
  ],
  [
    "zh-a1-128",
    "别玩太久手机，注意眼睛。",
    "太久手机",
    "Bié wán tài jiǔ shǒujī, zhùyì yǎnjing.",
    "Don’t stare at your phone too long; mind your eyes.",
    "注意 = watch out for.",
    "Daily"
  ],
  [
    "zh-a1-129",
    "你每天几点开始上班？",
    "开始上班",
    "Nǐ měitiān jǐ diǎn kāishǐ shàngbān?",
    "What time do you start work every day?",
    "上班 = go to work.",
    "Work"
  ],
  [
    "zh-a1-130",
    "下午五点半我下班回家。",
    "下班",
    "Xiàwǔ wǔ diǎn bàn wǒ xiàbān huíjiā.",
    "At 5:30 PM I get off work and go home.",
    "下班 = finish work.",
    "Work"
  ],
  [
    "zh-a1-131",
    "今天的工作很多，我很忙。",
    "很忙",
    "Jīntiān de gōngzuò hěn duō, wǒ hěn máng.",
    "There is a lot of work today; I am busy.",
    "很多 = a lot of.",
    "Work"
  ],
  [
    "zh-a1-132",
    "请你给我发一封邮件。",
    "一封邮件",
    "Qǐng nǐ gěi wǒ fā yì fēng yóujiàn.",
    "Please send me an email.",
    "封 classifies emails/letters.",
    "Work"
  ],
  [
    "zh-a1-133",
    "我的电脑突然没电了。",
    "没电了",
    "Wǒ de diànnǎo tūrán méi diàn le.",
    "My laptop suddenly ran out of battery.",
    "没电 = dead battery.",
    "Tech"
  ],
  [
    "zh-a1-134",
    "请问这里有无线网络吗？",
    "无线网络",
    "Qǐngwèn zhèlǐ yǒu wúxiàn wǎngluò ma?",
    "Excuse me, is there Wi-Fi here?",
    "无线网络 = Wi-Fi.",
    "Tech"
  ],
  [
    "zh-a1-135",
    "你能告诉我密码吗？",
    "密码",
    "Nǐ néng gàosu wǒ mìmǎ ma?",
    "Could you tell me the password?",
    "密码 = password.",
    "Tech"
  ],
  [
    "zh-a1-136",
    "我给你打个电话吧。",
    "打个电话",
    "Wǒ gěi nǐ dǎ gè diànhuà ba.",
    "Let me give you a phone call.",
    "给 + person + 打电话.",
    "Tech"
  ],
  [
    "zh-a1-137",
    "收到消息请回复我。",
    "回复",
    "Shōudào xiāoxi qǐng huífù wǒ.",
    "Please reply to me when you get the message.",
    "回复 = reply.",
    "Tech"
  ],
  [
    "zh-a1-138",
    "拍一张照片留个纪念吧！",
    "拍一张",
    "Pāi yì zhāng zhàopiàn liú gè jìniàn ba!",
    "Let’s take a photo as a keepsake!",
    "张 classifies photos.",
    "Hobbies"
  ],
  [
    "zh-a1-139",
    "我喜欢打篮球和游泳。",
    "游泳",
    "Wǒ xǐhuan dǎ lánqiú hé yóuyǒng.",
    "I like playing basketball and swimming.",
    "打 for ball sports.",
    "Hobbies"
  ],
  [
    "zh-a1-140",
    "他唱歌非常好听。",
    "好听",
    "Tā chànggē fēicháng hǎotīng.",
    "He sings really nicely.",
    "好听 = pleasant to hear.",
    "Hobbies"
  ],
  [
    "zh-a1-141",
    "这本书特别好看！",
    "好看",
    "Zhè běn shū tèbié hǎokàn!",
    "This book is super engaging/good!",
    "好看 = good-looking / gripping.",
    "Hobbies"
  ],
  [
    "zh-a1-142",
    "周末你打算做什么？",
    "打算",
    "Zhōumò nǐ dǎsuàn zuò shénme?",
    "What do you plan to do this weekend?",
    "打算 = plan to.",
    "Hobbies"
  ],
  [
    "zh-a1-143",
    "我们一起去爬山吧！",
    "爬山",
    "Wǒmen yìqǐ qù páshān ba!",
    "Let’s go hiking together!",
    "爬山 = hike/climb mountain.",
    "Hobbies"
  ],
  [
    "zh-a1-144",
    "你喜欢养猫还是养狗？",
    "养猫",
    "Nǐ xǐhuan yǎng māo háishi yǎng gǒu?",
    "Do you prefer keeping a cat or a dog?",
    "养 = raise/keep pets.",
    "Pets"
  ],
  [
    "zh-a1-145",
    "我家的小狗特别聪明。",
    "小狗",
    "Wǒ jiā de xiǎogǒu tèbié cōngming.",
    "My family’s dog is super smart.",
    "聪明 = clever/smart.",
    "Pets"
  ],
  [
    "zh-a1-146",
    "我头有点疼，想休息。",
    "头有点疼",
    "Wǒ tóu yǒudiǎn téng, xiǎng xiūxi.",
    "My head hurts a little; I want to rest.",
    "Body + 疼 = aches.",
    "Health"
  ],
  [
    "zh-a1-147",
    "多喝点温水会舒服很多。",
    "温水",
    "Duō hē diǎn wēnshuǐ huì shūfu hěn duō.",
    "Drinking warm water helps you feel much better.",
    "温水 = warm water.",
    "Health"
  ],
  [
    "zh-a1-148",
    "昨天我感冒发烧了。",
    "感冒发烧",
    "Zuótiān wǒ gǎnmào fāshāo le.",
    "Yesterday I caught a cold and fever.",
    "发烧 = have a fever.",
    "Health"
  ],
  [
    "zh-a1-149",
    "药店就在街角那边。",
    "药店",
    "Yàodiàn jiù zài jiējiǎo nàbiān.",
    "The pharmacy is right around the street corner.",
    "药店 = pharmacy.",
    "Health"
  ],
  [
    "zh-a1-150",
    "医生让我早点睡觉。",
    "早点睡觉",
    "Yīshēng ràng wǒ zǎodiǎn shuìjiào.",
    "The doctor told me to go to bed earlier.",
    "让 = tell/ask someone to.",
    "Health"
  ],
  [
    "zh-a1-151",
    "你看起来脸色不错！",
    "不错",
    "Nǐ kàn qǐlái liǎnsè búcuò!",
    "You look really healthy today!",
    "不错 = not bad / quite good.",
    "Health"
  ],
  [
    "zh-a1-152",
    "生日快乐，祝你健康！",
    "生日快乐",
    "Shēngrì kuàilè, zhù nǐ jiànkāng!",
    "Happy birthday, wishing you good health!",
    "Classic celebration wish.",
    "Celebration"
  ],
  [
    "zh-a1-153",
    "新年好，万事如意！",
    "新年好",
    "Xīnnián hǎo, wànshì rúyì!",
    "Happy New Year, may all go well!",
    "Spring Festival greeting.",
    "Celebration"
  ],
  [
    "zh-a1-154",
    "祝你周末愉快！",
    "周末愉快",
    "Zhù nǐ zhōumò yúkuài!",
    "Have a pleasant weekend!",
    "Warm sign-off.",
    "Greetings"
  ],
  [
    "zh-a1-155",
    "这朵花红红的，真漂亮。",
    "真漂亮",
    "Zhè duǒ huā hónghóng de, zhēn piàoliang.",
    "This flower is rosy red and so pretty.",
    "朵 classifies flowers.",
    "Nature"
  ],
  [
    "zh-a1-156",
    "天空很蓝，云朵很白。",
    "天空",
    "Tiānkōng hěn lán, yúnduǒ hěn bái.",
    "The sky is blue and the clouds are white.",
    "Basic nature colors.",
    "Nature"
  ],
  [
    "zh-a1-157",
    "河边有很多绿色的大树。",
    "河边",
    "Hébiān yǒu hěn duō lǜsè de dà shù.",
    "There are many big green trees by the river.",
    "边 = edge/side.",
    "Nature"
  ],
  [
    "zh-a1-158",
    "这座山高极了。",
    "这座山",
    "Zhè zuò shān gāo jíle.",
    "This mountain is super tall.",
    "座 classifies mountains/bridges.",
    "Nature"
  ],
  [
    "zh-a1-159",
    "海边的风很凉快。",
    "凉快",
    "Hǎibiān de fēng hěn liángkuai.",
    "The seaside breeze is refreshingly cool.",
    "凉快 = cool and pleasant.",
    "Nature"
  ],
  [
    "zh-a1-160",
    "我喜欢在安静的咖啡馆看书。",
    "安静",
    "Wǒ xǐhuan zài ānjìng de kāfēiguǎn kànshū.",
    "I like reading in a quiet café.",
    "安静 = quiet.",
    "Places"
  ],
  [
    "zh-a1-161",
    "这个房间干净又明亮。",
    "干净又明亮",
    "Zhège fángjiān gānjìng yòu míngliàng.",
    "This room is clean and bright.",
    "又……又 pairs adjectives.",
    "Home"
  ],
  [
    "zh-a1-162",
    "门口站着一位警察。",
    "一位",
    "Ménkǒu zhàn zhe yí wèi jǐngchá.",
    "A police officer is standing at the entrance.",
    "位 = polite person classifier.",
    "Places"
  ],
  [
    "zh-a1-163",
    "请问您要找谁？",
    "找谁",
    "Qǐngwèn nín yào zhǎo shéi?",
    "Excuse me, who are you looking for?",
    "找 = look for.",
    "Questions"
  ],
  [
    "zh-a1-164",
    "他在楼上开会呢。",
    "楼上",
    "Tā zài lóushàng kāihuì ne.",
    "He is upstairs in a meeting right now.",
    "呢 adds conversational softness.",
    "Work"
  ],
  [
    "zh-a1-165",
    "我在楼下等你十分钟。",
    "楼下",
    "Wǒ zài lóuxià děng nǐ shí fēnzhōng.",
    "I will wait for you downstairs for ten minutes.",
    "等 = wait.",
    "Places"
  ],
  [
    "zh-a1-166",
    "别着急，慢慢来就行。",
    "慢慢来",
    "Bié zháojí, mànmàn lái jiù xíng.",
    "No hurry, just take your time.",
    "慢慢来 = go slowly.",
    "Everyday"
  ],
  [
    "zh-a1-167",
    "太好了，我马上过来！",
    "马上",
    "Tài hǎo le, wǒ mǎshàng guòlái!",
    "Awesome, I will be right over!",
    "马上 = immediately.",
    "Everyday"
  ],
  [
    "zh-a1-168",
    "不好意思，借过一下。",
    "借过",
    "Bù hǎoyìsi, jièguò yíxià.",
    "Excuse me, coming through.",
    "Super polite crowd phrase.",
    "Politeness"
  ],
  [
    "zh-a1-169",
    "谢谢你的热情招待。",
    "热情",
    "Xièxie nǐ de rèqíng zhāodài.",
    "Thank you for your warm hospitality.",
    "热情 = enthusiastic/warm.",
    "Politeness"
  ],
  [
    "zh-a1-170",
    "欢迎下次再来玩！",
    "欢迎下次",
    "Huānyíng xiàcì zài lái wán!",
    "Welcome back to visit next time!",
    "Friendly farewell.",
    "Politeness"
  ],
  [
    "zh-a1-171",
    "我的中文还不够好。",
    "不够",
    "Wǒ de Zhōngwén hái bú gòu hǎo.",
    "My Chinese is not good enough yet.",
    "不够 = not enough.",
    "Language"
  ],
  [
    "zh-a1-172",
    "你写汉字写得很工整。",
    "很工整",
    "Nǐ xiě Hànzì xiě de hěn gōngzhěng.",
    "You write Chinese characters very neatly.",
    "工整 = neat and tidy.",
    "Language"
  ],
  [
    "zh-a1-173",
    "这个音有点难发。",
    "难发",
    "Zhège yīn yǒudiǎn nán fā.",
    "This sound is a little hard to pronounce.",
    "难 + verb = hard to.",
    "Language"
  ],
  [
    "zh-a1-174",
    "多听多说就会越来越顺。",
    "多听多说",
    "Duō tīng duō shuō jiù huì yuè lái yuè shùn.",
    "Listen and speak more and it gets smoother.",
    "Great study motto.",
    "Language"
  ],
  [
    "zh-a1-175",
    "每天学十个新词吧。",
    "十个新词",
    "Měitiān xué shí gè xīn cí ba.",
    "Let’s learn ten new words every day.",
    "Daily habit phrasing.",
    "Language"
  ],
  [
    "zh-a1-176",
    "你真厉害，加油！",
    "加油",
    "Nǐ zhēn lìhai, jiāyóu!",
    "You are awesome, keep it up!",
    "加油 = cheer/encourage.",
    "Encouragement"
  ],
  [
    "zh-a1-177",
    "没问题，包在我身上！",
    "没问题",
    "Méi wèntí, bāo zài wǒ shēnshang!",
    "No problem, leave it to me!",
    "Confident friendly reply.",
    "Everyday"
  ],
  [
    "zh-a1-178",
    "今天真是开心的一天。",
    "开心",
    "Jīntiān zhēn shì kāixīn de yì tiān.",
    "Today was truly a joyful day.",
    "开心 = cheerful/happy.",
    "Feelings"
  ],
  [
    "zh-a1-179",
    "我有点儿饿了，去吃饭吧。",
    "饿了",
    "Wǒ yǒudiǎnr è le, qù chīfàn ba.",
    "I am a bit hungry; let’s go eat.",
    "了 marks new state.",
    "Feelings"
  ],
  [
    "zh-a1-180",
    "走累了，先喝口水渴死了。",
    "渴死了",
    "Zǒu lèi le, xiān hē kǒu shuǐ kě sǐ le.",
    "Tired from walking — so thirsty, grab a sip!",
    "口 = sip/mouthful.",
    "Feelings"
  ],
  [
    "zh-a1-181",
    "他生气了，先让他安静一下。",
    "生气了",
    "Tā shēngqì le, xiān ràng tā ānjìng yíxià.",
    "He got upset; let him cool down a bit.",
    "生气 = get angry.",
    "Feelings"
  ],
  [
    "zh-a1-182",
    "别担心，一切都会好的。",
    "别担心",
    "Bié dānxīn, yíqiè dōu huì hǎo de.",
    "Don’t worry, everything will be fine.",
    "Warm reassurance.",
    "Feelings"
  ],
  [
    "zh-a1-183",
    "我很喜欢这里的生活节奏。",
    "生活节奏",
    "Wǒ hěn xǐhuan zhèlǐ de shēnghuó jiézòu.",
    "I really like the pace of life here.",
    "节奏 = rhythm/pace.",
    "Culture"
  ],
  [
    "zh-a1-184",
    "中国茶有很多不同的种类。",
    "种类",
    "Zhōngguó chá yǒu hěn duō bùtóng de zhǒnglèi.",
    "Chinese tea comes in many different varieties.",
    "不同 = different.",
    "Culture"
  ],
  [
    "zh-a1-185",
    "龙井茶是杭州的名茶。",
    "名茶",
    "Lóngjǐngchá shì Hángzhōu de míngchá.",
    "Longjing tea is Hangzhou’s famous tea.",
    "名 = famous.",
    "Culture"
  ],
  [
    "zh-a1-186",
    "北京烤鸭皮脆肉嫩。",
    "北京烤鸭",
    "Běijīng kǎoyā pí cuì ròu nèn.",
    "Beijing roast duck has crisp skin and tender meat.",
    "Classic Chinese dish.",
    "Culture"
  ],
  [
    "zh-a1-187",
    "长城真的非常壮观。",
    "长城",
    "Chángchéng zhēn de fēicháng zhuàngguān.",
    "The Great Wall is truly magnificent.",
    "壮观 = awe-inspiring.",
    "Travel"
  ],
  [
    "zh-a1-188",
    "故宫每天都有很多游客。",
    "游客",
    "Gùgōng měitiān dōu yǒu hěn duō yóukè.",
    "The Forbidden City has many visitors every day.",
    "游客 = tourist.",
    "Travel"
  ],
  [
    "zh-a1-189",
    "我想去成都看大熊猫。",
    "大熊猫",
    "Wǒ xiǎng qù Chéngdū kàn dà xióngmāo.",
    "I want to go to Chengdu to see giant pandas.",
    "熊猫 = panda.",
    "Travel"
  ],
  [
    "zh-a1-190",
    "桂林山水甲天下。",
    "山水",
    "Guìlín shānshuǐ jiǎ tiānxià.",
    "Guilin’s landscapes are finest under heaven.",
    "Classic poetic proverb.",
    "Travel"
  ],
  [
    "zh-a1-191",
    "西安有很多好吃的小吃。",
    "小吃",
    "Xī’ān yǒu hěn duō hǎochī de xiǎochī.",
    "Xi’an has lots of delicious street snacks.",
    "小吃 = local snacks.",
    "Travel"
  ],
  [
    "zh-a1-192",
    "西湖的夕阳美极了。",
    "夕阳",
    "Xīhú de xīyáng měi jíle.",
    "Sunset over West Lake is breathtaking.",
    "夕阳 = setting sun.",
    "Travel"
  ],
  [
    "zh-a1-193",
    "上海的夜景非常热闹。",
    "夜景",
    "Shànghǎi de yèjǐng fēicháng rènào.",
    "Shanghai’s night skyline is super vibrant.",
    "热闹 = lively/bustling.",
    "Travel"
  ],
  [
    "zh-a1-194",
    "我带了一份礼物给你。",
    "一份礼物",
    "Wǒ dài le yí fèn lǐwù gěi nǐ.",
    "I brought a gift for you.",
    "份 classifies gifts.",
    "Social"
  ],
  [
    "zh-a1-195",
    "祝你旅途愉快！",
    "旅途愉快",
    "Zhù nǐ lǚtú yúkuài!",
    "Have a wonderful trip!",
    "Warm farewell.",
    "Travel"
  ],
  [
    "zh-a1-196",
    "请问可以帮我拍张照吗？",
    "帮我",
    "Qǐngwèn kěyǐ bāng wǒ pāi zhāng zhàopiàn ma?",
    "Could you help take a photo for me?",
    "Classic traveler phrase.",
    "Travel"
  ],
  [
    "zh-a1-197",
    "这附近有便利店吗？",
    "便利店",
    "Zhè fùjìn yǒu biànlìdiàn ma?",
    "Is there a convenience store nearby?",
    "附近 = nearby.",
    "Navigation"
  ],
  [
    "zh-a1-198",
    "我的房间号码是多少？",
    "房间号码",
    "Wǒ de fángjiān hàomǎ shì duōshao?",
    "What is my room number?",
    "Hotel check-in.",
    "Travel"
  ],
  [
    "zh-a1-199",
    "请问早餐几点开始？",
    "早餐",
    "Qǐngwèn zǎocān jǐ diǎn kāishǐ?",
    "What time does breakfast start?",
    "早餐 = breakfast.",
    "Travel"
  ],
  [
    "zh-a1-200",
    "能帮我叫一辆车吗？",
    "叫一辆车",
    "Néng bāng wǒ jiào yí liàng chē ma?",
    "Can you call a cab for me?",
    "叫车 = hail a ride.",
    "Travel"
  ],
  [
    "zh-a1-201",
    "我明天早上退房。",
    "退房",
    "Wǒ míngtiān zǎoshang tuìfáng.",
    "I am checking out tomorrow morning.",
    "退房 = check out.",
    "Travel"
  ],
  [
    "zh-a1-202",
    "房间里没有热水。",
    "热水",
    "Fángjiān lǐ méiyǒu rèshuǐ.",
    "There is no hot water in the room.",
    "Useful hotel line.",
    "Travel"
  ],
  [
    "zh-a1-203",
    "请帮我换一条干净毛巾。",
    "毛巾",
    "Qǐng bāng wǒ huàn yì tiáo gānjìng máojīn.",
    "Please bring me a fresh clean towel.",
    "条 classifies towels.",
    "Travel"
  ],
  [
    "zh-a1-204",
    "这家旅馆非常舒适。",
    "舒适",
    "Zhè jiā lǚguǎn fēicháng shūshì.",
    "This inn is very comfortable.",
    "舒适 = cozy/comfortable.",
    "Travel"
  ],
  [
    "zh-a1-205",
    "地图上显示只要十分钟。",
    "地图上",
    "Dìtú shàng xiǎnshì zhǐyào shí fēnzhōng.",
    "The map shows it takes only ten minutes.",
    "显示 = displays.",
    "Navigation"
  ],
  [
    "zh-a1-206",
    "我好像迷路了，能指下路吗？",
    "迷路了",
    "Wǒ hǎoxiàng mílù le, néng zhǐ xià lù ma?",
    "I think I am lost — can you point the way?",
    "迷路 = lost.",
    "Navigation"
  ],
  [
    "zh-a1-207",
    "往南走两条街就到了。",
    "两条街",
    "Wǎng nán zǒu liǎng tiáo jiē jiù dào le.",
    "Walk south two blocks and you are there.",
    "条 classifies streets.",
    "Navigation"
  ],
  [
    "zh-a1-208",
    "北边风更大一些。",
    "北边",
    "Běibiān fēng gèng dà yìxiē.",
    "The wind is a little stronger up north.",
    "Compass directions: 东南西北.",
    "Weather"
  ],
  [
    "zh-a1-209",
    "太阳从东边升起来。",
    "东边",
    "Tàiyáng cóng dōngbiān shēng qǐlái.",
    "The sun rises in the east.",
    "从 = from.",
    "Nature"
  ],
  [
    "zh-a1-210",
    "月亮挂在西边的天上。",
    "西边",
    "Yuèliang guà zài xībiān de tiānshàng.",
    "The moon hangs in the western sky.",
    "挂 = hangs.",
    "Nature"
  ],
  [
    "zh-a1-211",
    "春天来了，树叶绿了。",
    "树叶",
    "Chūntiān lái le, shùyè lǜ le.",
    "Spring is here and the leaves turned green.",
    "了 marks change of state.",
    "Nature"
  ],
  [
    "zh-a1-212",
    "夏天晚上公园很凉爽。",
    "凉爽",
    "Xiàtiān wǎnshang gōngyuán hěn liángshuǎng.",
    "The park is cool and crisp on summer evenings.",
    "凉爽 = refreshingly cool.",
    "Nature"
  ],
  [
    "zh-a1-213",
    "这条河的水很清澈。",
    "清澈",
    "Zhè tiáo hé de shuǐ hěn qīngchè.",
    "The water in this river is crystal clear.",
    "清澈 = crystal clear.",
    "Nature"
  ],
  [
    "zh-a1-214",
    "山上的空气非常清新。",
    "空气",
    "Shānshàng de kōngqì fēicháng qīngxīn.",
    "The air on the mountain is very fresh.",
    "清新 = crisp and fresh.",
    "Nature"
  ],
  [
    "zh-a1-215",
    "我们周末去海边野餐吧。",
    "野餐",
    "Wǒmen zhōumò qù hǎibiān yěcān ba.",
    "Let’s go have a picnic by the sea this weekend.",
    "野餐 = picnic.",
    "Hobbies"
  ],
  [
    "zh-a1-216",
    "我喜欢穿简单的棉衣服。",
    "棉衣服",
    "Wǒ xǐhuan chuān jiǎndān de mián yīfu.",
    "I like wearing simple cotton clothes.",
    "穿 = wear.",
    "Shopping"
  ],
  [
    "zh-a1-217",
    "这顶帽子很适合你！",
    "这顶",
    "Zhè dǐng màozi hěn shìhé nǐ!",
    "This hat really suits you!",
    "顶 classifies hats.",
    "Shopping"
  ],
  [
    "zh-a1-218",
    "早上喝杯咖啡醒醒神。",
    "醒醒神",
    "Zǎoshang hē bēi kāfēi xǐngxing shén.",
    "Drink a coffee in the morning to wake up.",
    "Casual daily idiom.",
    "Drinks"
  ],
  [
    "zh-a1-219",
    "午休二十分钟很有用。",
    "午休",
    "Wǔxiū èrshí fēnzhōng hěn yǒuyòng.",
    "A twenty-minute midday nap is very useful.",
    "有用 = useful.",
    "Daily"
  ],
  [
    "zh-a1-220",
    "早睡早起身体好。",
    "早睡早起",
    "Zǎo shuì zǎo qǐ shēntǐ hǎo.",
    "Early to bed, early to rise keeps you healthy.",
    "Classic Chinese saying.",
    "Health"
  ],
  [
    "zh-a1-221",
    "记得每天多喝水。",
    "多喝水",
    "Jìde měitiān duō hē shuǐ.",
    "Remember to drink plenty of water every day.",
    "Friendly care phrase.",
    "Health"
  ],
  [
    "zh-a1-222",
    "你今天穿得真精神！",
    "真精神",
    "Nǐ jīntiān chuān de zhēn jīngshen!",
    "You look really sharp today!",
    "精神 = energetic/sharp.",
    "Compliments"
  ],
  [
    "zh-a1-223",
    "你做饭的手艺真棒！",
    "手艺",
    "Nǐ zuòfàn de shǒuyì zhēn bàng!",
    "Your cooking skill is awesome!",
    "手艺 = craft/skill.",
    "Compliments"
  ],
  [
    "zh-a1-224",
    "谢谢你今天陪我逛街。",
    "逛街",
    "Xièxie nǐ jīntiān péi wǒ guàngjiē.",
    "Thanks for strolling around shops with me today.",
    "逛街 = window-shop/stroll.",
    "Social"
  ],
  [
    "zh-a1-225",
    "咱们改天再约吃饭吧。",
    "改天",
    "Zánmen gǎitiān zài yuē chīfàn ba.",
    "Let’s grab a meal another day.",
    "改天 = another day.",
    "Social"
  ],
  [
    "zh-a1-226",
    "很高兴跟你聊天！",
    "聊天",
    "Hěn gāoxìng gēn nǐ liáotiān!",
    "So glad to chat with you!",
    "跟 + person + 聊天.",
    "Social"
  ],
  [
    "zh-a1-227",
    "有空常联系呀！",
    "常联系",
    "Yǒukòng cháng liánxì ya!",
    "Stay in touch when you are free!",
    "Warm parting phrase.",
    "Social"
  ],
  [
    "zh-a1-228",
    "路上小心，到家发消息。",
    "路上小心",
    "Lùshang xiǎoxīn, dàojiā fā xiāoxi.",
    "Be careful on the way; text when you get home.",
    "Everyday caring line.",
    "Social"
  ],
  [
    "zh-a1-229",
    "祝你工作顺利！",
    "工作顺利",
    "Zhù nǐ gōngzuò shùnlì!",
    "Wishing you smooth sailing at work!",
    "顺利 = smoothly.",
    "Greetings"
  ],
  [
    "zh-a1-230",
    "欢迎你来我家做客。",
    "做客",
    "Huānyíng nǐ lái wǒ jiā zuòkè.",
    "Welcome to visit my home as a guest.",
    "做客 = be a guest.",
    "Social"
  ],
  [
    "zh-a1-231",
    "不用这么客气，请坐。",
    "不用",
    "Búyòng zhème kèqi, qǐng zuò.",
    "No need to be so formal, please sit.",
    "不用 = no need.",
    "Politeness"
  ],
  [
    "zh-a1-232",
    "桌上的水果随便吃。",
    "随便吃",
    "Zhuōshàng de shuǐguǒ suíbiàn chī.",
    "Help yourself to the fruit on the table.",
    "随便 = freely/as you wish.",
    "Social"
  ],
  [
    "zh-a1-233",
    "我帮你拎袋子吧。",
    "拎袋子",
    "Wǒ bāng nǐ līn dàizi ba.",
    "Let me help carry the bag for you.",
    "拎 = carry by hand.",
    "Social"
  ],
  [
    "zh-a1-234",
    "这个办法真简单！",
    "简单",
    "Zhège bànfǎ zhēn jiǎndān!",
    "This method is really simple!",
    "办法 = method/way.",
    "Everyday"
  ],
  [
    "zh-a1-235",
    "你说的完全正确。",
    "完全",
    "Nǐ shuō de wánquán zhèngquè.",
    "What you said is completely right.",
    "完全 = completely.",
    "Everyday"
  ],
  [
    "zh-a1-236",
    "我想再买一瓶矿泉水。",
    "一瓶",
    "Wǒ xiǎng zài mǎi yì píng kuàngquánshuǐ.",
    "I want to buy one more bottle of mineral water.",
    "瓶 classifies bottles.",
    "Drinks"
  ],
  [
    "zh-a1-237",
    "今天晚霞的颜色真美。",
    "晚霞",
    "Jīntiān wǎnxiá de yánsè zhēn měi.",
    "The colors of tonight’s sunset glow are gorgeous.",
    "晚霞 = evening glow.",
    "Nature"
  ],
  [
    "zh-a1-238",
    "早上空气很凉，加件外套。",
    "外套",
    "Zǎoshang kōngqì hěn liáng, jiā jiàn wàitào.",
    "The morning air is chilly; put on a jacket.",
    "加 = add.",
    "Daily"
  ],
  [
    "zh-a1-239",
    "明天见，晚安！",
    "晚安",
    "Míngtiān jiàn, wǎn’ān!",
    "See you tomorrow, good night!",
    "晚安 = good night.",
    "Greetings"
  ],
  [
    "zh-a1-240",
    "今天我学了不少新东西。",
    "不少",
    "Jīntiān wǒ xué le bùshǎo xīn dōngxi.",
    "Today I learned quite a few new things.",
    "不少 = quite a lot.",
    "Language"
  ],
  [
    "zh-a1-241",
    "这个地方安静极了。",
    "安静极了",
    "Zhège dìfang ānjìng jíle.",
    "This place is wonderfully peaceful.",
    "极了 = extremely.",
    "Places"
  ],
  [
    "zh-a1-242",
    "我们坐窗边的位置吧。",
    "窗边",
    "Wǒmen zuò chuāngbiān de wèizhi ba.",
    "Let’s sit at the table by the window.",
    "窗边 = window-side.",
    "Dining"
  ],
  [
    "zh-a1-243",
    "你今天心情看起来很好。",
    "心情",
    "Nǐ jīntiān xīnqíng kàn qǐlái hěn hǎo.",
    "You seem to be in a great mood today.",
    "心情 = mood.",
    "Feelings"
  ],
  [
    "zh-a1-244",
    "时间过得真快呀！",
    "过得真快",
    "Shíjiān guò de zhēn kuài ya!",
    "Time really flies!",
    "得 marks degree complement.",
    "Everyday"
  ],
  [
    "zh-a1-245",
    "慢慢走，注意脚下台阶。",
    "台阶",
    "Mànmàn zǒu, zhùyì jiǎoxià táijiē.",
    "Walk slowly and mind the steps.",
    "台阶 = steps/stairs.",
    "Everyday"
  ],
  [
    "zh-a1-246",
    "我的手机正在充电。",
    "充电",
    "Wǒ de shǒujī zhèngzài chōngdiàn.",
    "My phone is charging right now.",
    "正在 = right now.",
    "Tech"
  ],
  [
    "zh-a1-247",
    "把音量调小一点吧。",
    "音量",
    "Bǎ yīnliàng tiáo xiǎo yìdiǎn ba.",
    "Turn the volume down a little.",
    "音量 = volume.",
    "Tech"
  ],
  [
    "zh-a1-248",
    "这里信号不太好。",
    "信号",
    "Zhèlǐ xìnhào bú tài hǎo.",
    "The signal is not very good here.",
    "信号 = cell signal.",
    "Tech"
  ],
  [
    "zh-a1-249",
    "照片拍得真清楚！",
    "清楚",
    "Zhàopiàn pāi de zhēn qīngchu!",
    "The photo turned out really clear!",
    "清楚 = sharp/clear.",
    "Tech"
  ],
  [
    "zh-a1-250",
    "请大家按顺序进场。",
    "按顺序",
    "Qǐng dàjiā àn shùnxù jìnchǎng.",
    "Please enter in order.",
    "按 = according to.",
    "Social"
  ]
];

export const zhDeckA1Extra: DeckCard[] = mapZhDeck('A1', 'top-500', ROWS);

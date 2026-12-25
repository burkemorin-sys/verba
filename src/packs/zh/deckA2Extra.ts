import { DeckCard } from '../../types';
import { mapZhDeck, ZhDeckTuple } from './deck';

const ROWS: ZhDeckTuple[] = [
  [
    "zh-a2-1",
    "昨天我买了一本很有趣的历史书。",
    "买了一本",
    "Zuótiān wǒ mǎi le yì běn hěn yǒuqù de lìshǐshū.",
    "Yesterday I bought a very interesting history book.",
    "了 marks completed purchase.",
    "Aspect"
  ],
  [
    "zh-a2-2",
    "我没听见闹钟响，差点迟到了。",
    "差点",
    "Wǒ méi tīngjiàn nàozhōng xiǎng, chàdiǎn chídào le.",
    "I did not hear the alarm and nearly arrived late.",
    "差点 = almost (narrow escape).",
    "Daily"
  ],
  [
    "zh-a2-3",
    "你去过云南的大理和丽江吗？",
    "去过",
    "Nǐ qù guo Yúnnán de Dàlǐ hé Lìjiāng ma?",
    "Have you been to Dali and Lijiang in Yunnan?",
    "过 asks life experience.",
    "Travel"
  ],
  [
    "zh-a2-4",
    "窗外还下着毛毛细雨呢。",
    "下着",
    "Chuāngwài hái xià zhe máomáo xìyǔ ne.",
    "It is still drizzling lightly outside the window.",
    "着 marks ongoing state.",
    "Weather"
  ],
  [
    "zh-a2-5",
    "请把这份文件打印两份。",
    "把这份",
    "Qǐng bǎ zhè fèn wénjiàn dǎyìn liǎng fèn.",
    "Please print two copies of this document.",
    "份 classifies copies/files.",
    "Work"
  ],
  [
    "zh-a2-6",
    "坐高铁比坐长途汽车舒服得多。",
    "舒服得多",
    "Zuò gāotiě bǐ zuò chángtú qìchē shūfu de duō.",
    "Taking high-speed rail is much more comfortable than a coach bus.",
    "得多 = much more.",
    "Comparison"
  ],
  [
    "zh-a2-7",
    "今天的气温没有昨天那么高。",
    "没有",
    "Jīntiān de qìwēn méiyǒu zuótiān nàme gāo.",
    "Today’s temperature is not as high as yesterday’s.",
    "没有 = not as… as.",
    "Comparison"
  ],
  [
    "zh-a2-8",
    "这个办法跟原来的一样有效。",
    "一样有效",
    "Zhège bànfǎ gēn yuánlái de yíyàng yǒuxiào.",
    "This method is just as effective as the original.",
    "跟……一样 = the same as.",
    "Comparison"
  ],
  [
    "zh-a2-9",
    "因为航班延误，我们改签了下一班。",
    "改签了",
    "Yīnwèi hángbān yánwù, wǒmen gǎiqiān le xià yì bān.",
    "Because the flight was delayed, we rebooked the next one.",
    "改签 = change ticket.",
    "Travel"
  ],
  [
    "zh-a2-10",
    "虽然路程有点远，可是风景很值。",
    "很值",
    "Suīrán lùchéng yǒudiǎn yuǎn, kěshì fēngjǐng hěn zhí.",
    "Although the trip is a bit far, the scenery is worth it.",
    "值 = worthwhile.",
    "Travel"
  ],
  [
    "zh-a2-11",
    "请往前面走，过红绿灯就到了。",
    "过红绿灯",
    "Qǐng wǎng qiánmiàn zǒu, guò hónglǜdēng jiù dào le.",
    "Walk forward; pass the traffic light and you are there.",
    "就 = right away/then.",
    "Navigation"
  ],
  [
    "zh-a2-12",
    "从我家到公司骑车只需要十五分钟。",
    "只需要",
    "Cóng wǒ jiā dào gōngsī qíchē zhǐ xūyào shíwǔ fēnzhōng.",
    "Biking from home to the office takes only 15 minutes.",
    "从……到…… = from… to….",
    "Transit"
  ],
  [
    "zh-a2-13",
    "我感冒已经好多了，不用担心。",
    "好多了",
    "Wǒ gǎnmào yǐjīng hǎo duō le, búyòng dānxīn.",
    "My cold is already much better; no need to worry.",
    "多了 = much more.",
    "Health"
  ],
  [
    "zh-a2-14",
    "药一天吃三次，每次两片，饭后服用。",
    "饭后",
    "Yào yì tiān chī sān cì, měi cì liǎng piàn, fànhòu fúyòng.",
    "Take two tablets three times a day after meals.",
    "片 classifies tablets.",
    "Health"
  ],
  [
    "zh-a2-15",
    "我好像对花粉有一点过敏。",
    "过敏",
    "Wǒ hǎoxiàng duì huāfěn yǒu yìdiǎn guòmǐn.",
    "I seem to be slightly allergic to pollen.",
    "对……过敏 = allergic to.",
    "Health"
  ],
  [
    "zh-a2-16",
    "别忘了把门锁好再出门。",
    "锁好",
    "Bié wàng le bǎ mén suǒhǎo zài chūmén.",
    "Don’t forget to lock the door before heading out.",
    "好 = result complement (done well).",
    "Home"
  ],
  [
    "zh-a2-17",
    "我刚把衣服晾到阳台上。",
    "晾到",
    "Wǒ gāng bǎ yīfu liàng dào yángtái shàng.",
    "I just hung the laundry out on the balcony.",
    "晾 = air-dry.",
    "Home"
  ],
  [
    "zh-a2-18",
    "这件衬衫打七折，挺划算的。",
    "打七折",
    "Zhè jiàn chènshān dǎ qī zhé, tǐng huásuàn de.",
    "This shirt is 30% off — pretty good deal.",
    "Pay 70% = 30% off.",
    "Shopping"
  ],
  [
    "zh-a2-19",
    "能帮我拿一件大一号的试试吗？",
    "大一号",
    "Néng bāng wǒ ná yí jiàn dà yí hào de shìshi ma?",
    "Could you grab a size larger for me to try?",
    "大一号 = one size up.",
    "Shopping"
  ],
  [
    "zh-a2-20",
    "这双跑鞋穿着既轻便又透气。",
    "既轻便又",
    "Zhè shuāng pǎoxié chuān zhe jì qīngbiàn yòu tòuqì.",
    "These running shoes feel both light and breathable.",
    "既……又 = both… and….",
    "Shopping"
  ],
  [
    "zh-a2-21",
    "我已经习惯早上不喝甜饮料了。",
    "习惯",
    "Wǒ yǐjīng xíguàn zǎoshang bù hē tián yǐnliào le.",
    "I am already used to skipping sweet drinks in the morning.",
    "习惯 = be used to.",
    "Health"
  ],
  [
    "zh-a2-22",
    "周末我们一家去郊外露营吧。",
    "露营",
    "Zhōumò wǒmen yì jiā qù jiāowài lùyíng ba.",
    "Let’s take the family camping in the suburbs this weekend.",
    "郊外 = outskirts.",
    "Hobbies"
  ],
  [
    "zh-a2-23",
    "他一边听播客一边做晚饭。",
    "一边",
    "Tā yìbiān tīng bōkè yìbiān zuò wǎnfàn.",
    "He listens to a podcast while cooking dinner.",
    "一边……一边 = do simultaneously.",
    "Grammar"
  ],
  [
    "zh-a2-24",
    "你先洗个澡，然后我们出去吃夜宵。",
    "然后",
    "Nǐ xiān xǐ gè zǎo, ránhòu wǒmen chūqù chī yèxiāo.",
    "Shower first, then let’s go out for a late snack.",
    "先……然后 = first… then.",
    "Daily"
  ],
  [
    "zh-a2-25",
    "我终于把这本厚厚的小说看完了。",
    "看完了",
    "Wǒ zhōngyú bǎ zhè běn hòuhòu de xiǎoshuō kànwán le.",
    "I finally finished reading this thick novel.",
    "终于 = finally.",
    "Hobbies"
  ],
  [
    "zh-a2-26",
    "请问可以给我加一份香菜和葱吗？",
    "香菜",
    "Qǐngwèn kěyǐ gěi wǒ jiā yí fèn xiāngcài hé cōng ma?",
    "Could I add cilantro and scallions, please?",
    "Dining customization.",
    "Dining"
  ],
  [
    "zh-a2-27",
    "这道清蒸鱼做得又鲜又嫩。",
    "清蒸鱼",
    "Zhè dào qīngzhēngyú zuò de yòu xiān yòu nèn.",
    "This steamed fish turned out fresh and tender.",
    "道 classifies dishes.",
    "Dining"
  ],
  [
    "zh-a2-28",
    "我对海鲜过敏，请不要放虾。",
    "海鲜",
    "Wǒ duì hǎixiān guòmǐn, qǐng búyào fàng xiā.",
    "I am allergic to seafood; please do not add shrimp.",
    "Important dining phrase.",
    "Dining"
  ],
  [
    "zh-a2-29",
    "麻烦把我的咖啡换成去冰微糖。",
    "去冰微糖",
    "Máfan bǎ wǒ de kāfēi huàn chéng qùbīng wēitáng.",
    "Please change my coffee to no ice, light sugar.",
    "Classic drink order.",
    "Drinks"
  ],
  [
    "zh-a2-30",
    "结账时可以分开付款吗？",
    "分开付款",
    "Jiézhàng shí kěyǐ fēnkāi fùkuǎn ma?",
    "Can we split the bill when paying?",
    "分开 = separately.",
    "Dining"
  ],
  [
    "zh-a2-31",
    "请问酒店能帮我寄存行李吗？",
    "寄存行李",
    "Qǐngwèn jiǔdiàn néng bāng wǒ jìcún xíngli ma?",
    "Could the hotel store my luggage for me?",
    "寄存 = leave in storage.",
    "Travel"
  ],
  [
    "zh-a2-32",
    "退房时间是中午十二点前。",
    "退房时间",
    "Tuìfáng shíjiān shì zhōngwǔ shí’èr diǎn qián.",
    "Checkout time is before noon.",
    "Hotel essential.",
    "Travel"
  ],
  [
    "zh-a2-33",
    "我想预订一张靠窗的高铁票。",
    "靠窗",
    "Wǒ xiǎng yùdìng yì zhāng kào chuāng de gāotiěpiào.",
    "I want to book a window-seat high-speed train ticket.",
    "靠过道 = aisle seat.",
    "Travel"
  ],
  [
    "zh-a2-34",
    "请大家提前二十分钟开始登机。",
    "登机",
    "Qǐng dàjiā tíqián èrshí fēnzhōng kāishǐ dēngjī.",
    "Please begin boarding twenty minutes early.",
    "登机 = board plane.",
    "Travel"
  ],
  [
    "zh-a2-35",
    "我的箱子好像在传送带上还没出来。",
    "传送带",
    "Wǒ de xiāngzi hǎoxiàng zài chuánsòngdài shàng hái méi chūlái.",
    "My suitcase does not seem to be on the belt yet.",
    "Airport baggage claim.",
    "Travel"
  ],
  [
    "zh-a2-36",
    "换乘二号线要往左走。",
    "换乘",
    "Huànchéng èr hào xiàn yào wǎng zuǒ zǒu.",
    "Walk left to transfer to Line 2.",
    "换乘 = transfer transit.",
    "Transit"
  ],
  [
    "zh-a2-37",
    "这条街晚上变成了热闹的夜市。",
    "夜市",
    "Zhè tiáo jiē wǎnshang biànchéng le rènào de yèshì.",
    "This street turns into a lively night market at dusk.",
    "变成 = turn into.",
    "City"
  ],
  [
    "zh-a2-38",
    "我在地图上标记了几家好评小店。",
    "标记",
    "Wǒ zài dìtú shàng biāojì le jǐ jiā hǎopíng xiǎodiàn.",
    "I pinned several top-rated small shops on the map.",
    "好评 = great reviews.",
    "Travel"
  ],
  [
    "zh-a2-39",
    "出门前查一下天气预报更保险。",
    "天气预报",
    "Chūmén qián chá yíxià tiānqì yùbào gèng bǎoxiǎn.",
    "Checking the forecast before going out is safer.",
    "保险 = safe/reliable.",
    "Weather"
  ],
  [
    "zh-a2-40",
    "今天湿度比较高，感觉有点闷热。",
    "闷热",
    "Jīntiān shīdù bǐjiào gāo, gǎnjué yǒudiǎn mēnrè.",
    "Humidity is fairly high today; it feels muggy.",
    "闷热 = stifling hot.",
    "Weather"
  ],
  [
    "zh-a2-41",
    "春天花粉多，风大的时候戴口罩。",
    "戴口罩",
    "Chūntiān huāfěn duō, fēng dà de shíhou dài kǒuzhào.",
    "Pollen is heavy in spring; wear a mask on windy days.",
    "戴 for masks/glasses.",
    "Health"
  ],
  [
    "zh-a2-42",
    "下雨后空气特别清凉，味道也干净。",
    "清凉",
    "Xiàyǔ hòu kōngqì tèbié qīngliáng, wèidào yě gānjìng.",
    "After rain the air feels crisp and smells clean.",
    "清凉 = refreshingly cool.",
    "Nature"
  ],
  [
    "zh-a2-43",
    "周末我和同事打了一场羽毛球。",
    "羽毛球",
    "Zhōumò wǒ hé tóngshì dǎ le yì chǎng yǔmáoqiú.",
    "I played a match of badminton with coworkers this weekend.",
    "场 classifies matches.",
    "Sports"
  ],
  [
    "zh-a2-44",
    "他每天坚持跑五公里，很有毅力。",
    "很有毅力",
    "Tā měitiān jiānchí pǎo wǔ gōnglǐ, hěn yǒu yìlì.",
    "He runs 5 km every single day — very determined.",
    "毅力 = willpower.",
    "Sports"
  ],
  [
    "zh-a2-45",
    "学骑车摔了几次，后来就掌握平衡了。",
    "掌握",
    "Xué qíchē shuāi le jǐ cì, hòulái jiù zhǎngwò pínghéng le.",
    "I fell a few times learning to bike, then got the balance.",
    "掌握 = grasp/master.",
    "Skills"
  ],
  [
    "zh-a2-46",
    "我打算报一个晚间的烹饪班。",
    "烹饪班",
    "Wǒ dǎsuàn bào yígè wǎnjiān de pēngrènbān.",
    "I plan to sign up for an evening cooking class.",
    "报班 = enroll in class.",
    "Hobbies"
  ],
  [
    "zh-a2-47",
    "这家图书馆免费借阅电子书。",
    "免费",
    "Zhè jiā túshūguǎn miǎnfèi jièyuè diànzǐshū.",
    "This library lends e-books for free.",
    "免费 = free of charge.",
    "Hobbies"
  ],
  [
    "zh-a2-48",
    "我看电影从来不喜欢看剧透。",
    "剧透",
    "Wǒ kàn diànyǐng cónglái bù xǐhuan kàn jùtòu.",
    "I never like reading spoilers before movies.",
    "从来 = ever/never.",
    "Hobbies"
  ],
  [
    "zh-a2-49",
    "这张唱片我听了十几年都不腻。",
    "不腻",
    "Zhè zhāng chàngpiàn wǒ tīng le shí jǐ nián dōu bú nì.",
    "I have listened to this album over ten years without tiring.",
    "腻 = sick of/tired of.",
    "Hobbies"
  ],
  [
    "zh-a2-50",
    "周末去美术馆逛一逛心情会放松。",
    "放松",
    "Zhōumò qù měishùguǎn guàng yí guàng xīnqíng huì fàngsōng.",
    "Wandering an art gallery on weekends helps me unwind.",
    "放松 = relax.",
    "Hobbies"
  ],
  [
    "zh-a2-51",
    "我把闹钟往后调了半个小时。",
    "调了",
    "Wǒ bǎ nàozhōng wǎng hòu tiáo le bàn gè xiǎoshí.",
    "I pushed my alarm back by half an hour.",
    "往后调 = push later.",
    "Daily"
  ],
  [
    "zh-a2-52",
    "早上匆忙出门，忘了吃早饭。",
    "匆忙",
    "Zǎoshang cōngmáng chūmén, wàng le chī zǎofàn.",
    "Rushed out this morning and forgot breakfast.",
    "匆忙 = hurried.",
    "Daily"
  ],
  [
    "zh-a2-53",
    "请帮我签收一下门口的快递。",
    "快递",
    "Qǐng bāng wǒ qiānshōu yíxià ménkǒu de kuàidì.",
    "Please sign for the delivery parcel at the door.",
    "快递 = express package.",
    "Daily"
  ],
  [
    "zh-a2-54",
    "网购的东西今天下午就能送到。",
    "送到",
    "Wǎnggòu de dōngxi jīntiān xiàwǔ jiù néng sòngdào.",
    "The online order can arrive this afternoon.",
    "网购 = online shopping.",
    "Daily"
  ],
  [
    "zh-a2-55",
    "这个包裹太重了，我搬不动。",
    "搬不动",
    "Zhège bāoguǒ tài zhòng le, wǒ bān bu dòng.",
    "This parcel is too heavy; I cannot lift it.",
    "Potential complement.",
    "Daily"
  ],
  [
    "zh-a2-56",
    "我的电脑刚升级了最新系统。",
    "升级",
    "Wǒ de diànnǎo gāng shēngjí le zuìxīn xìtǒng.",
    "My computer just upgraded to the latest OS.",
    "升级 = upgrade.",
    "Tech"
  ],
  [
    "zh-a2-57",
    "重要文件最好提前备份一份。",
    "备份",
    "Zhòngyào wénjiàn zuìhǎo tíqián bèifèn yí fèn.",
    "Important files are best backed up in advance.",
    "备份 = back up.",
    "Tech"
  ],
  [
    "zh-a2-58",
    "网络卡住了，刷新一下页面吧。",
    "刷新",
    "Wǎngluò kǎzhù le, shuāxīn yíxià yèmiàn ba.",
    "The internet froze; try refreshing the page.",
    "刷新 = refresh.",
    "Tech"
  ],
  [
    "zh-a2-59",
    "我收到了一条陌生的短信。",
    "陌生",
    "Wǒ shōudào le yì tiáo mòshēng de duǎnxìn.",
    "I received a text from an unknown sender.",
    "陌生 = unfamiliar.",
    "Tech"
  ],
  [
    "zh-a2-60",
    "请你把链接发到我们的群里。",
    "群里",
    "Qǐng nǐ bǎ liànjiē fā dào wǒmen de qún lǐ.",
    "Please drop the link into our group chat.",
    "群 = group chat.",
    "Tech"
  ],
  [
    "zh-a2-61",
    "这次会议改到线上进行了。",
    "线上",
    "Zhè cì huìyì gǎidào xiànshàng jìnxíng le.",
    "This meeting moved online.",
    "线上 / 线下 = online / offline.",
    "Work"
  ],
  [
    "zh-a2-62",
    "我们下班后一起去聚个餐吧。",
    "聚个餐",
    "Wǒmen xiàbān hòu yìqǐ qù jù gè cān ba.",
    "Let’s grab a team dinner together after work.",
    "聚餐 = group meal.",
    "Work"
  ],
  [
    "zh-a2-63",
    "抱歉让你久等了，路上太堵了。",
    "久等了",
    "Bàoqiàn ràng nǐ jiǔděng le, lùshang tài dǔ le.",
    "Sorry to keep you waiting; traffic was awful.",
    "Polite apology.",
    "Social"
  ],
  [
    "zh-a2-64",
    "祝你新工作一切顺利，前程似锦！",
    "一切顺利",
    "Zhù nǐ xīn gōngzuò yíqiè shùnlì, qiánchéng sìjǐn!",
    "Wishing you smooth sailing and a bright future in your new job!",
    "Warm congrats.",
    "Social"
  ],
  [
    "zh-a2-65",
    "好朋友之间不需要说太多客套话。",
    "客套话",
    "Hǎo péngyou zhījiān bù xūyào shuō tài duō kètàohuà.",
    "Close friends need no stiff pleasantries.",
    "客套话 = polite small talk.",
    "Social"
  ],
  [
    "zh-a2-66",
    "他性格非常开朗，很好相处。",
    "开朗",
    "Tā xìnggé fēicháng kāilǎng, hěn hǎo xiāngchǔ.",
    "He has a bright, easygoing personality.",
    "相处 = get along with.",
    "Personality"
  ],
  [
    "zh-a2-67",
    "她做事细心又耐心，大家都很信任她。",
    "细心",
    "Tā zuòshì xìxīn yòu nàixīn, dàjiā dōu hěn xìnrèn tā.",
    "She works carefully and patiently; everyone trusts her.",
    "信任 = trust.",
    "Personality"
  ],
  [
    "zh-a2-68",
    "有时候安静地发会儿呆也挺好。",
    "发会儿呆",
    "Yǒushíhou ānjìng de fā huìr dāi yě tǐng hǎo.",
    "Sometimes quietly daydreaming for a bit is nice too.",
    "发呆 = zone out/daydream.",
    "Daily"
  ],
  [
    "zh-a2-69",
    "早春的风还带着一丝凉意。",
    "一丝凉意",
    "Zǎochūn de fēng hái dài zhe yì sī liángyì.",
    "Early spring wind still carries a trace of chill.",
    "一丝 = a faint wisp.",
    "Nature"
  ],
  [
    "zh-a2-70",
    "晚上的城市比白天安静了许多。",
    "安静了许多",
    "Wǎnshang de chéngshì bǐ báitiān ānjìng le xǔduō.",
    "The city at night is much quieter than by day.",
    "许多 = a great deal.",
    "City"
  ],
  [
    "zh-a2-71",
    "我喜欢站在阳台上听雨声。",
    "雨声",
    "Wǒ xǐhuan zhàn zài yángtái shàng tīng yǔshēng.",
    "I like standing on the balcony listening to the rain.",
    "雨声 = sound of rain.",
    "Nature"
  ],
  [
    "zh-a2-72",
    "奶奶每年中秋节都做五仁月饼。",
    "月饼",
    "Nǎinai měinián Zhōngqiūjié dōu zuò wǔrén yuèbǐng.",
    "Grandma makes five-nut mooncakes every Mid-Autumn Festival.",
    "中秋节 = Mid-Autumn.",
    "Culture"
  ],
  [
    "zh-a2-73",
    "春节前家家户户都要大扫除。",
    "大扫除",
    "Chūnjié qián jiājiāhùhù dōu yào dàsǎochú.",
    "Every household does a deep clean before Spring Festival.",
    "传统习俗.",
    "Culture"
  ],
  [
    "zh-a2-74",
    "端午节大家一起包粽子、看龙舟。",
    "粽子",
    "Duānwǔjié dàjiā yìqǐ bāo zòngzi, kàn lóngzhōu.",
    "On Dragon Boat Festival people wrap zongzi and watch boat races.",
    "端午节.",
    "Culture"
  ],
  [
    "zh-a2-75",
    "元宵节的夜晚到处挂满了红灯笼。",
    "红灯笼",
    "Yuánxiāojié de yèwǎn dàochù guàmǎn le hóng dēnglong.",
    "Red lanterns hang everywhere on Lantern Festival night.",
    "灯笼 = lantern.",
    "Culture"
  ],
  [
    "zh-a2-76",
    "这家老字号茶馆已经有百年历史了。",
    "老字号",
    "Zhè jiā lǎozìhào cháguǎn yǐjīng yǒu bǎinián lìshǐ le.",
    "This heritage teahouse has a century of history.",
    "老字号 = time-honored brand.",
    "Culture"
  ],
  [
    "zh-a2-77",
    "我终于学会了自己煮手冲咖啡。",
    "手冲咖啡",
    "Wǒ zhōngyú xuéhuì le zìjǐ zhǔ shǒuchōng kāfēi.",
    "I finally learned how to brew pour-over coffee myself.",
    "手冲 = pour-over.",
    "Hobbies"
  ],
  [
    "zh-a2-78",
    "这本游记写得很有画面感。",
    "画面感",
    "Zhè běn yóujì xiě de hěn yǒu huàmiàngǎn.",
    "This travelogue reads with vivid imagery.",
    "游记 = travel notes.",
    "Books"
  ],
  [
    "zh-a2-79",
    "明天我们要提前半小时集合。",
    "集合",
    "Míngtiān wǒmen yào tíqián bàn xiǎoshí jíhé.",
    "Tomorrow we gather half an hour early.",
    "集合 = assemble/meet up.",
    "Travel"
  ],
  [
    "zh-a2-80",
    "行李箱拉链坏了，得赶紧修一下。",
    "拉链",
    "Xínglixiāng lāliàn huài le, děi gǎnjǐn xiū yíxià.",
    "The suitcase zipper broke; must fix it quickly.",
    "赶紧 = hurriedly.",
    "Travel"
  ],
  [
    "zh-a2-81",
    "这里的早茶点心种类非常丰富。",
    "早茶",
    "Zhèlǐ de zǎochá diǎnxin zhǒnglèi fēicháng fēngfù.",
    "The dim sum variety here is super rich.",
    "早茶 = morning tea/dim sum.",
    "Dining"
  ],
  [
    "zh-a2-82",
    "我最喜欢吃皮薄馅多的蒸饺。",
    "蒸饺",
    "Wǒ zuì xǐhuan chī pí báo xiàn duō de zhēngjiǎo.",
    "I love steamed dumplings with thin wrappers and rich filling.",
    "皮薄馅多.",
    "Dining"
  ],
  [
    "zh-a2-83",
    "喝完一杯热姜茶，身上暖和多了。",
    "热姜茶",
    "Hē wán yì bēi rè jiāngchá, shēnshang nuǎnhuo duō le.",
    "After hot ginger tea my whole body felt much warmer.",
    "姜茶 = ginger tea.",
    "Drinks"
  ],
  [
    "zh-a2-84",
    "夏天把绿豆汤冰一下喝最解暑。",
    "解暑",
    "Xiàtiān bǎ lǜdòutāng bīng yíxià hē zuì jiěshǔ.",
    "Chilled mung bean soup is the best way to beat summer heat.",
    "解暑 = cool off.",
    "Drinks"
  ],
  [
    "zh-a2-85",
    "请帮我把窗台上的花浇点水。",
    "浇点水",
    "Qǐng bāng wǒ bǎ chuāngtái shàng de huā jiāo diǎn shuǐ.",
    "Please water the flowers on the windowsill for me.",
    "浇水 = water plants.",
    "Home"
  ],
  [
    "zh-a2-86",
    "沙发上的抱枕刚晒过太阳。",
    "抱枕",
    "Shāfā shàng de bàozhěn gāng shài guo tàiyáng.",
    "The throw pillows on the sofa were just sun-aired.",
    "晒 = air in sun.",
    "Home"
  ],
  [
    "zh-a2-87",
    "我家楼下新开了一家手工面包店。",
    "手工",
    "Wǒ jiā lóuxià xīn kāi le yì jiā shǒugōng miànbāodiàn.",
    "An artisan bakery just opened downstairs.",
    "手工 = handmade.",
    "City"
  ],
  [
    "zh-a2-88",
    "晚上骑车时一定要开前后车灯。",
    "车灯",
    "Wǎnshang qíchē shí yídìng yào kāi qiánhòu chēdēng.",
    "Always turn on bike lights when riding at night.",
    "Safety tip.",
    "Transit"
  ],
  [
    "zh-a2-89",
    "前面正在修路，我们需要绕行。",
    "绕行",
    "Qiánmiàn zhèngzài xiūlù, wǒmen xūyào ràoxíng.",
    "Roadwork ahead; we need to detour.",
    "绕行 = take detour.",
    "Transit"
  ],
  [
    "zh-a2-90",
    "开车时千万别低头看手机。",
    "千万别",
    "Kāichē shí qiānwàn bié dītóu kàn shǒujī.",
    "Never look down at your phone while driving.",
    "千万别 = definitely don’t.",
    "Safety"
  ],
  [
    "zh-a2-91",
    "请把贵重物品随身携带。",
    "随身携带",
    "Qǐng bǎ guìzhòng wùpǐn suíshēn xiédài.",
    "Please keep valuables with you at all times.",
    "Common travel sign.",
    "Travel"
  ],
  [
    "zh-a2-92",
    "博物馆里禁止使用闪光灯拍照。",
    "禁止",
    "Bówùguǎn lǐ jìnzhǐ shǐyòng shǎnguāngdēng pāizhào.",
    "Flash photography is prohibited inside the museum.",
    "禁止 = prohibit.",
    "Travel"
  ],
  [
    "zh-a2-93",
    "入馆前请先在公众号上预约。",
    "预约",
    "Rùguǎn qián qǐng xiān zài gōngzhònghào shàng yùyuē.",
    "Please book in advance on the official account before entering.",
    "预约 = reserve.",
    "Travel"
  ],
  [
    "zh-a2-94",
    "今天排队的人比平时少了一半。",
    "少了一半",
    "Jīntiān páiduì de rén bǐ píngshí shǎo le yíbàn.",
    "The line today is half its usual length.",
    "平时 = normally.",
    "Daily"
  ],
  [
    "zh-a2-95",
    "我在书店一坐就是整个下午。",
    "一坐就是",
    "Wǒ zài shūdiàn yí zuò jiùshì zhěnggè xiàwǔ.",
    "Once I sit down in a bookstore I stay all afternoon.",
    "一……就…… idiom.",
    "Hobbies"
  ],
  [
    "zh-a2-96",
    "你猜我今天在街上偶遇谁了？",
    "偶遇",
    "Nǐ cāi wǒ jīntiān zài jiēshàng ǒuyù shéi le?",
    "Guess who I bumped into on the street today?",
    "偶遇 = chance encounter.",
    "Social"
  ],
  [
    "zh-a2-97",
    "真是太巧了，我们也刚搬到这里！",
    "太巧了",
    "Zhēn shì tài qiǎo le, wǒmen yě gāng bān dào zhèlǐ!",
    "What a coincidence — we just moved here too!",
    "巧 = coincidental.",
    "Social"
  ],
  [
    "zh-a2-98",
    "谢谢你耐心听我讲完这些事。",
    "耐心",
    "Xièxie nǐ nàixīn tīng wǒ jiǎngwán zhèxiē shì.",
    "Thanks for patiently listening to me finish the story.",
    "讲完 = finish telling.",
    "Social"
  ],
  [
    "zh-a2-99",
    "只要提前规划，旅行会轻松很多。",
    "提前规划",
    "Zhǐyào tíqián guīhuà, lǚxíng huì qīngsōng hěn duō.",
    "As long as you plan ahead, travel is much easier.",
    "只要 = as long as.",
    "Travel"
  ],
  [
    "zh-a2-100",
    "我喜欢随手记下每天的小确幸。",
    "小确幸",
    "Wǒ xǐhuan suíshǒu jìxià měitiān de xiǎoquèxìng.",
    "I like jotting down small daily joys along the way.",
    "小确幸 = little happiness.",
    "Lifestyle"
  ],
  [
    "zh-a2-101",
    "明天面试别紧张，保持微笑就好。",
    "保持微笑",
    "Míngtiān miànshì bié jǐnzhāng, bǎochí wēixiào jiù hǎo.",
    "Do not be nervous for tomorrow’s interview; just keep smiling.",
    "面试 = job interview.",
    "Work"
  ],
  [
    "zh-a2-102",
    "我把简历又仔细修改了一遍。",
    "修改了一遍",
    "Wǒ bǎ jiǎnlì yòu zǐxì xiūgǎi le yí biàn.",
    "I carefully revised my resume one more time.",
    "遍 counts whole read-throughs.",
    "Work"
  ],
  [
    "zh-a2-103",
    "这个项目比我们预想的顺利多了。",
    "预想的",
    "Zhège xiàngmù bǐ wǒmen yùxiǎng de shùnlì duō le.",
    "This project went much smoother than we expected.",
    "预想 = anticipate.",
    "Work"
  ],
  [
    "zh-a2-104",
    "我们下周一上午十点准时开会。",
    "准时",
    "Wǒmen xià zhōuyī shàngwǔ shí diǎn zhǔnshí kāihuì.",
    "We meet promptly at 10 a.m. next Monday.",
    "准时 = punctual.",
    "Work"
  ],
  [
    "zh-a2-105",
    "麻烦您确认一下附件里的表格。",
    "附件",
    "Máfan nín quèrèn yíxià fùjiàn lǐ de biǎogé.",
    "Please confirm the table in the attachment.",
    "附件 = email attachment.",
    "Work"
  ],
  [
    "zh-a2-106",
    "这段话的意思我有点不太明白。",
    "不太明白",
    "Zhè duàn huà de yìsi wǒ yǒudiǎn bú tài míngbai.",
    "I do not quite understand what this passage means.",
    "段 classifies paragraphs.",
    "Study"
  ],
  [
    "zh-a2-107",
    "请问可以慢一点再重复一遍吗？",
    "重复一遍",
    "Qǐngwèn kěyǐ màn yìdiǎn zài chóngfù yí biàn ma?",
    "Could you repeat that again a bit more slowly?",
    "Useful classroom phrase.",
    "Study"
  ],
  [
    "zh-a2-108",
    "我最近坚持每天背三十个生词。",
    "生词",
    "Wǒ zuìjìn jiānchí měitiān bèi sānshí gè shēngcí.",
    "Lately I stick to memorizing 30 new words a day.",
    "生词 = unfamiliar words.",
    "Study"
  ],
  [
    "zh-a2-109",
    "查字典时别忘了看例句的用法。",
    "例句",
    "Chá zìdiǎn shí bié wàng le kàn lìjù de yòngfǎ.",
    "When checking a dictionary, read how the example sentences are used.",
    "用法 = usage.",
    "Study"
  ],
  [
    "zh-a2-110",
    "他写汉字的笔顺非常标准。",
    "笔顺",
    "Tā xiě Hànzì de bǐshùn fēicháng biāozhǔn.",
    "His stroke order when writing Chinese characters is spot-on.",
    "笔顺 = stroke order.",
    "Study"
  ],
  [
    "zh-a2-111",
    "我发现跟读录音对提高口语特别管用。",
    "跟读",
    "Wǒ fāxiàn gēndú lùyīn duì tígāo kǒuyǔ tèbié guǎnyòng.",
    "I found shadowing recordings really effective for speaking.",
    "管用 = effective.",
    "Study"
  ],
  [
    "zh-a2-112",
    "复习的时候最好把错题单独整理出来。",
    "错题",
    "Fùxí de shíhou zuìhǎo bǎ cuòtí dāndú zhěnglǐ chūlái.",
    "When reviewing, sort out missed questions separately.",
    "单独 = separately.",
    "Study"
  ],
  [
    "zh-a2-113",
    "只要每天进步一点点，一年后就很厉害。",
    "进步",
    "Zhǐyào měitiān jìnbù yìdiǎndiǎn, yì nián hòu jiù hěn lìhai.",
    "Improve just a little every day and in a year you will be amazing.",
    "进步 = progress.",
    "Study"
  ],
  [
    "zh-a2-114",
    "他不小心把热茶洒在桌布上了。",
    "洒在",
    "Tā bù xiǎoxīn bǎ rèchá sǎ zài zhuōbù shàng le.",
    "He accidentally spilled hot tea on the tablecloth.",
    "洒 = spill/sprinkle.",
    "Home"
  ],
  [
    "zh-a2-115",
    "快拿几张纸巾把水擦干吧。",
    "擦干",
    "Kuài ná jǐ zhāng zhǐjīn bǎ shuǐ cāgān ba.",
    "Quick, grab some tissues and wipe the water dry.",
    "干 = dry result complement.",
    "Home"
  ],
  [
    "zh-a2-116",
    "空调开二十六度既舒服又省电。",
    "省电",
    "Kōngtiáo kāi èrshíliù dù jì shūfu yòu shěngdiàn.",
    "Setting AC to 26°C is both comfortable and energy-saving.",
    "省电 = save electricity.",
    "Home"
  ],
  [
    "zh-a2-117",
    "记得把厨房里的垃圾顺手带下去。",
    "顺手",
    "Jìde bǎ chúfáng lǐ de lājī shùnshǒu dài xiàqù.",
    "Remember to bring the kitchen trash down on your way.",
    "顺手 = conveniently while doing sth.",
    "Home"
  ],
  [
    "zh-a2-118",
    "我们把客厅的家具重新摆了一下。",
    "重新",
    "Wǒmen bǎ kètīng de jiājù chóngxīn bǎi le yíxià.",
    "We rearranged the living room furniture.",
    "重新 = anew.",
    "Home"
  ],
  [
    "zh-a2-119",
    "窗户一直开着，屋里非常通风。",
    "通风",
    "Chuānghu yìzhí kāi zhe, wūlǐ fēicháng tōngfēng.",
    "With the windows open, the room is well ventilated.",
    "通风 = airy.",
    "Home"
  ],
  [
    "zh-a2-120",
    "这盆绿萝长得特别茂盛。",
    "茂盛",
    "Zhè pén lǜluó zhǎng de tèbié màoshèng.",
    "This potted pothos is growing lushly.",
    "盆 classifies pots.",
    "Home"
  ],
  [
    "zh-a2-121",
    "猫猫最喜欢趴在阳光下的地毯上。",
    "地毯",
    "Māomao zuì xǐhuan pā zài yángguāng xià de dìtǎn shàng.",
    "The cat loves sprawling on the sunlit rug.",
    "趴 = lie face down.",
    "Pets"
  ],
  [
    "zh-a2-122",
    "我每天早晚带小狗下楼散步。",
    "散步",
    "Wǒ měitiān zǎowǎn dài xiǎogǒu xiàlóu sànbù.",
    "I walk the dog downstairs morning and evening.",
    "散步 = stroll.",
    "Pets"
  ],
  [
    "zh-a2-123",
    "别给宠物喂巧克力，对它们有害。",
    "有害",
    "Bié gěi chǒngwù wèi qiǎokèlì, duì tāmen yǒuhài.",
    "Do not feed pets chocolate; it is harmful to them.",
    "有害 = harmful.",
    "Pets"
  ],
  [
    "zh-a2-124",
    "狗狗听懂了自己的名字，马上摇尾巴。",
    "摇尾巴",
    "Gǒugou tīngdǒng le zìjǐ de míngzi, mǎshàng yáo wěiba.",
    "The pup recognized its name and immediately wagged its tail.",
    "摇 = wag/shake.",
    "Pets"
  ],
  [
    "zh-a2-125",
    "这家菜市场的蔬菜特别新鲜便宜。",
    "新鲜",
    "Zhè jiā càishìchǎng de shūcài tèbié xīnxiān piányi.",
    "The produce at this wet market is super fresh and cheap.",
    "菜市场 = wet market.",
    "Shopping"
  ],
  [
    "zh-a2-126",
    "西红柿炒鸡蛋是我最先学会的菜。",
    "西红柿",
    "Xīhóngshì chǎo jīdàn shì wǒ zuì xiān xuéhuì de cài.",
    "Tomato-and-egg stir-fry was the first dish I learned.",
    "Classic home dish.",
    "Cooking"
  ],
  [
    "zh-a2-127",
    "炒青菜之前要先把蒜切碎。",
    "切碎",
    "Chǎo qīngcài zhīqián yào xiān bǎ suàn qiēsuì.",
    "Mince the garlic before stir-frying the greens.",
    "碎 = finely chopped.",
    "Cooking"
  ],
  [
    "zh-a2-128",
    "汤快烧开了，记得把火调小一点。",
    "调小",
    "Tāng kuài shāokāi le, jìde bǎ huǒ tiáoxiǎo yìdiǎn.",
    "The soup is about to boil; turn the heat down a bit.",
    "调大 / 调小 = turn up/down.",
    "Cooking"
  ],
  [
    "zh-a2-129",
    "放一点酱油和香油，味道就更香了。",
    "香油",
    "Fàng yìdiǎn jiàngyóu hé xiāngyóu, wèidào jiù gèng xiāng le.",
    "Add a dash of soy sauce and sesame oil to make it richer.",
    "香油 = sesame oil.",
    "Cooking"
  ],
  [
    "zh-a2-130",
    "这份菜有点咸，下次少放点盐。",
    "少放点盐",
    "Zhè fèn cài yǒudiǎn xián, xià cì shǎo fàng diǎn yán.",
    "This dish is a bit salty; use less salt next time.",
    "咸 = salty.",
    "Cooking"
  ],
  [
    "zh-a2-131",
    "我不小心把钥匙锁在屋里了。",
    "锁在",
    "Wǒ bù xiǎoxīn bǎ yàoshi suǒ zài wūlǐ le.",
    "I accidentally locked my keys inside.",
    "把 + O + 锁在 + place.",
    "Daily"
  ],
  [
    "zh-a2-132",
    "幸好邻居有备用钥匙帮了大忙。",
    "备用钥匙",
    "Xìnghǎo línjū yǒu bèiyòng yàoshi bāng le dàmáng.",
    "Luckily a neighbor had a spare key and saved the day.",
    "帮大忙 = big help.",
    "Daily"
  ],
  [
    "zh-a2-133",
    "身份证和护照最好分别放在不同口袋。",
    "分别",
    "Shēnfènzhèng hé hùzhào zuìhǎo fēnbié fàng zài bùtóng kǒudài.",
    "Keep your ID card and passport in separate pockets.",
    "分别 = separately.",
    "Travel"
  ],
  [
    "zh-a2-134",
    "手机电量只剩百分之十了，得找充电宝。",
    "充电宝",
    "Shǒujī diànliàng zhǐ shèng bǎifēnzhī shí le, děi zhǎo chōngdiànbǎo.",
    "Phone battery is down to 10%; need a power bank.",
    "充电宝 = power bank.",
    "Tech"
  ],
  [
    "zh-a2-135",
    "机场安检要求把电脑单独拿出来。",
    "安检",
    "Jīchǎng ānjiǎn yāoqiú bǎ diànnǎo dāndú ná chūlái.",
    "Airport security asks you to take out laptops separately.",
    "安检 = security check.",
    "Travel"
  ],
  [
    "zh-a2-136",
    "这个城市的地铁线路覆盖很广。",
    "覆盖",
    "Zhège chéngshì de dìtiě xiànlù fùgài hěn guǎng.",
    "This city’s subway network covers a wide area.",
    "覆盖 = cover.",
    "Transit"
  ],
  [
    "zh-a2-137",
    "高峰期挤地铁真是太累人了。",
    "高峰期",
    "Gāofēngqī jǐ dìtiě zhēn shì tài lèirén le.",
    "Squeezing onto the subway at rush hour is exhausting.",
    "高峰期 = rush hour.",
    "Transit"
  ],
  [
    "zh-a2-138",
    "我宁愿早起半小时，也不想迟到。",
    "宁愿",
    "Wǒ nìngyuàn zǎoqǐ bàn xiǎoshí, yě bù xiǎng chídào.",
    "I would rather wake half an hour early than arrive late.",
    "宁愿……也不…….",
    "Grammar"
  ],
  [
    "zh-a2-139",
    "只要你愿意尝试，就没有什么难的。",
    "愿意",
    "Zhǐyào nǐ yuànyì chángshì, jiù méiyǒu shénme nán de.",
    "As long as you are willing to try, nothing is hard.",
    "尝试 = try.",
    "Mindset"
  ],
  [
    "zh-a2-140",
    "既然决定出发，就别再犹豫了。",
    "犹豫",
    "Jìrán juédìng chūfā, jiù bié zài yóuyù le.",
    "Now that you decided to go, stop hesitating.",
    "既然 = since/now that.",
    "Grammar"
  ],
  [
    "zh-a2-141",
    "不管是晴天还是雨天，我都照常跑步。",
    "照常",
    "Bùguǎn shì qíngtiān háishi yǔtiān, wǒ dōu zhàocháng pǎobù.",
    "Whether sunny or rainy, I run as usual.",
    "不管……都…….",
    "Sports"
  ],
  [
    "zh-a2-142",
    "除了工作以外，我还喜欢学摄影。",
    "除了",
    "Chúle gōngzuò yǐwài, wǒ hái xǐhuan xué shèyǐng.",
    "Besides work, I also enjoy learning photography.",
    "除了……以外 = besides/except.",
    "Hobbies"
  ],
  [
    "zh-a2-143",
    "即使天气很冷，晨练的老人也很多。",
    "即使",
    "Jíshǐ tiānqì hěn lěng, chénliàn de lǎorén yě hěn duō.",
    "Even when it is freezing, many seniors still do morning exercise.",
    "即使……也 = even if.",
    "Culture"
  ],
  [
    "zh-a2-144",
    "由于临时有事，我们的约会改到周六。",
    "由于",
    "Yóuyú línshí yǒushì, wǒmen de yuēhuì gǎidào zhōuliù.",
    "Because something came up, our meetup moved to Saturday.",
    "由于 = due to.",
    "Social"
  ],
  [
    "zh-a2-145",
    "随着天气变暖，公园里的樱花全开了。",
    "樱花",
    "Suízhe tiānqì biàn nuǎn, gōngyuán lǐ de yīnghuā quán kāi le.",
    "As the weather warms, cherry blossoms in the park are in full bloom.",
    "随着 = as/along with.",
    "Nature"
  ],
  [
    "zh-a2-146",
    "按照地图上的提示，出口就在右边。",
    "按照",
    "Ànzhào dìtú shàng de tíshì, chūkǒu jiù zài yòubiān.",
    "According to the map prompt, the exit is on the right.",
    "按照 = according to.",
    "Navigation"
  ],
  [
    "zh-a2-147",
    "通过这次旅行，我认识了不少新朋友。",
    "通过",
    "Tōngguò zhè cì lǚxíng, wǒ rènshi le bùshǎo xīn péngyou.",
    "Through this trip I met quite a few new friends.",
    "通过 = via/through.",
    "Social"
  ],
  [
    "zh-a2-148",
    "为了保护环境，大家尽量自带购物袋。",
    "自带",
    "Wèile bǎohù huánjìng, dàjiā jǐnliàng zìdài gòuwùdài.",
    "To protect the environment, people try to bring their own bags.",
    "尽量 = try one’s best.",
    "Lifestyle"
  ],
  [
    "zh-a2-149",
    "只有亲自体验过，才能真正了解当地文化。",
    "亲自",
    "Zhǐyǒu qīnzì tǐyàn guo, cái néng zhēnzhèng liǎojiě dāngdì wénhuà.",
    "Only by experiencing it personally can you truly know the local culture.",
    "只有……才…….",
    "Travel"
  ],
  [
    "zh-a2-150",
    "与其花钱买很多衣服，不如买几件耐穿的。",
    "耐穿",
    "Yǔqí huāqián mǎi hěn duō yīfu, bùrú mǎi jǐ jiàn nàichuān de.",
    "Rather than buying lots of clothes, get a few durable pieces.",
    "与其……不如…….",
    "Shopping"
  ],
  [
    "zh-a2-151",
    "我的护照还有两年到期，目前不用换。",
    "到期",
    "Wǒ de hùzhào hái yǒu liǎng nián dàoqī, mùqián búyòng huàn.",
    "My passport expires in two years; no need to renew yet.",
    "到期 = expire.",
    "Travel"
  ],
  [
    "zh-a2-152",
    "银行卡丢了要第一时间挂失。",
    "挂失",
    "Yínhángkǎ diū le yào dì-yī shíjiān guàshī.",
    "If you lose a bank card, report it lost immediately.",
    "挂失 = report lost.",
    "Finance"
  ],
  [
    "zh-a2-153",
    "这笔转账已经成功到账了。",
    "到账",
    "Zhè bǐ zhuǎnzhàng yǐjīng chénggōng dàozhàng le.",
    "This transfer has successfully arrived in the account.",
    "笔 classifies transactions.",
    "Finance"
  ],
  [
    "zh-a2-154",
    "每个月我都会记账，控制开销。",
    "记账",
    "Měi gè yuè wǒ dōu huì jìzhàng, kòngzhì kāixiāo.",
    "Every month I track expenses to control spending.",
    "开销 = expenses.",
    "Finance"
  ],
  [
    "zh-a2-155",
    "这个月攒下了一点旅行基金。",
    "攒下",
    "Zhège yuè zǎn xià le yìdiǎn lǚxíng jījīn.",
    "I saved up a bit toward my travel fund this month.",
    "攒 = save up.",
    "Finance"
  ],
  [
    "zh-a2-156",
    "我在网上订的门票可以直接刷码入园。",
    "刷码",
    "Wǒ zài wǎngshàng dìng de ménpiào kěyǐ zhíjiē shuāmǎ rùyuán.",
    "The online ticket lets me scan a QR code straight into the park.",
    "刷码 = scan QR.",
    "Travel"
  ],
  [
    "zh-a2-157",
    "景区里面有免费的饮用水接水点。",
    "饮用水",
    "Jǐngqū lǐmiàn yǒu miǎnfèi de yǐnyòngshuǐ jiēshuǐdiǎn.",
    "Inside the scenic area there are free drinking-water stations.",
    "景区 = scenic area.",
    "Travel"
  ],
  [
    "zh-a2-158",
    "爬山记得穿防滑的运动鞋。",
    "防滑",
    "Páshān jìde chuān fánghuá de yùndòngxié.",
    "Remember to wear non-slip sneakers for hiking.",
    "防滑 = anti-slip.",
    "Travel"
  ],
  [
    "zh-a2-159",
    "山顶的风挺大，建议多带件外套。",
    "外套",
    "Shāndǐng de fēng tǐng dà, jiànyì duō dài jiàn wàitào.",
    "It is breezy at the summit; bring an extra jacket.",
    "建议 = recommend.",
    "Travel"
  ],
  [
    "zh-a2-160",
    "我们赶上了今天最后一场日落。",
    "日落",
    "Wǒmen gǎnshàng le jīntiān zuìhòu yì chǎng rìluò.",
    "We caught the day’s sunset just in time.",
    "赶上 = catch in time.",
    "Travel"
  ],
  [
    "zh-a2-161",
    "晚上在河边吹风聊天特别惬意。",
    "惬意",
    "Wǎnshang zài hébiān chuīfēng liáotiān tèbié qièyì.",
    "Chatting in the breeze by the river at night feels so cozy.",
    "惬意 = pleasantly relaxed.",
    "City"
  ],
  [
    "zh-a2-162",
    "这家小店的招牌菜是红烧牛肉面。",
    "招牌菜",
    "Zhè jiā xiǎodiàn de zhāopáicài shì hóngshāo niúròumiàn.",
    "This small shop’s signature dish is braised beef noodles.",
    "招牌菜 = signature dish.",
    "Dining"
  ],
  [
    "zh-a2-163",
    "请问可以给我一个小碗和公筷吗？",
    "公筷",
    "Qǐngwèn kěyǐ gěi wǒ yígè xiǎowǎn hé gōngkuài ma?",
    "Could I get a small bowl and serving chopsticks?",
    "公筷 = communal chopsticks.",
    "Dining"
  ],
  [
    "zh-a2-164",
    "吃火锅的时候我最爱调芝麻酱。",
    "芝麻酱",
    "Chī huǒguō de shíhou wǒ zuì ài tiáo zhīmajàng.",
    "With hotpot I love mixing sesame dipping sauce.",
    "火锅 = hotpot.",
    "Dining"
  ],
  [
    "zh-a2-165",
    "这家店的甜品甜而不腻，很好吃。",
    "甜而不腻",
    "Zhè jiā diàn de tiánpǐn tián ér bú nì, hěn hǎochī.",
    "The desserts here are sweet without being cloying.",
    "Common food compliment.",
    "Dining"
  ],
  [
    "zh-a2-166",
    "我想给家人寄几张当地的明信片。",
    "明信片",
    "Wǒ xiǎng gěi jiārén jì jǐ zhāng dāngdì de míngxìnpiàn.",
    "I want to mail a few local postcards to my family.",
    "寄 = send by mail.",
    "Travel"
  ],
  [
    "zh-a2-167",
    "邮局通常在下午五点半关门。",
    "邮局",
    "Yóujú tōngcháng zài xiàwǔ wǔ diǎn bàn guānmén.",
    "The post office usually closes at 5:30 p.m.",
    "通常 = usually.",
    "City"
  ],
  [
    "zh-a2-168",
    "这里的服务员态度特别热情周到。",
    "周到",
    "Zhèlǐ de fúwùyuán tàidù tèbié rèqíng zhōudào.",
    "The staff here are warm and attentive.",
    "周到 = thoughtful.",
    "Social"
  ],
  [
    "zh-a2-169",
    "不好意思，刚才我没注意到您的手势。",
    "注意到",
    "Bù hǎoyìsi, gāngcái wǒ méi zhùyì dào nín de shǒushì.",
    "Sorry, I did not notice your gesture just now.",
    "手势 = hand gesture.",
    "Social"
  ],
  [
    "zh-a2-170",
    "下次来之前提前跟我说一声。",
    "说一声",
    "Xià cì lái zhīqián tíqián gēn wǒ shuō yì shēng.",
    "Give me a heads-up before you come next time.",
    "说一声 = drop a word.",
    "Social"
  ],
  [
    "zh-a2-171",
    "我爸妈下个月要坐火车来看我。",
    "坐火车",
    "Wǒ bàmā xià gè yuè yào zuò huǒchē lái kàn wǒ.",
    "My parents are taking the train to visit me next month.",
    "看 = visit someone.",
    "Family"
  ],
  [
    "zh-a2-172",
    "哥哥比我大三岁，已经成家了。",
    "成家",
    "Gēge bǐ wǒ dà sān suì, yǐjīng chéngjiā le.",
    "My older brother is three years older and already settled down.",
    "成家 = start a family.",
    "Family"
  ],
  [
    "zh-a2-173",
    "妹妹刚考上了心仪的大学。",
    "考上",
    "Mèimei gāng kǎoshàng le xīnyí de dàxué.",
    "My younger sister just got into her dream university.",
    "考上 = pass entrance into.",
    "Family"
  ],
  [
    "zh-a2-174",
    "一家人围坐在一起吃饭最幸福。",
    "围坐",
    "Yì jiā rén wéizuò zài yìqǐ chīfàn zuì xìngfú.",
    "Sitting together around the table as a family is the happiest feeling.",
    "围坐 = sit around.",
    "Family"
  ],
  [
    "zh-a2-175",
    "小朋友兴奋地在草地上追泡泡。",
    "草地",
    "Xiǎopéngyou xīngfèn de zài cǎodì shàng zhuī pàopao.",
    "Kids excitedly chased bubbles across the lawn.",
    "兴奋 = excited.",
    "Daily"
  ],
  [
    "zh-a2-176",
    "老师表扬他这段时间进步非常快。",
    "表扬",
    "Lǎoshī biǎoyáng tā zhè duàn shíjiān jìnbù fēicháng kuài.",
    "The teacher praised him for improving so quickly lately.",
    "表扬 = praise.",
    "Study"
  ],
  [
    "zh-a2-177",
    "别光顾着看屏幕，每隔一小时休息一下。",
    "每隔",
    "Bié guāng gùzhe kàn píngmù, měigé yì xiǎoshí xiūxi yíxià.",
    "Do not just stare at screens; break every hour.",
    "每隔 = every interval.",
    "Health"
  ],
  [
    "zh-a2-178",
    "多喝温水对保护嗓子很有帮助。",
    "嗓子",
    "Duō hē wēnshuǐ duì bǎohù sǎngzi hěn yǒu bāngzhù.",
    "Drinking warm water really helps protect your throat.",
    "嗓子 = throat/voice.",
    "Health"
  ],
  [
    "zh-a2-179",
    "我最近晚上总是睡得不太踏实。",
    "踏实",
    "Wǒ zuìjìn wǎnshang zǒngshì shuì de bú tài tàshi.",
    "Lately I have not been sleeping very soundly at night.",
    "踏实 = restful/steady.",
    "Health"
  ],
  [
    "zh-a2-180",
    "睡前泡个热水脚能改善睡眠。",
    "改善",
    "Shuìqián pào gè rèshuǐjiǎo néng gǎishàn shuìmián.",
    "Soaking your feet in warm water before bed can improve sleep.",
    "改善 = improve.",
    "Health"
  ],
  [
    "zh-a2-181",
    "每天拉拉伸，肩膀就不容易酸痛了。",
    "酸痛",
    "Měitiān lālāshēn, jiānbǎng jiù bù róngyì suāntòng le.",
    "Stretching daily keeps shoulders from getting sore.",
    "酸痛 = aching.",
    "Health"
  ],
  [
    "zh-a2-182",
    "骑车上班不仅环保，还能顺便锻炼。",
    "不仅",
    "Qíchē shàngbān bùjǐn huánbǎo, hái néng shùnbiàn duànliàn.",
    "Biking to work is not only green, it sneaks in exercise too.",
    "顺便 = conveniently in passing.",
    "Lifestyle"
  ],
  [
    "zh-a2-183",
    "我决定从下周起少熬夜、早睡觉。",
    "熬夜",
    "Wǒ juédìng cóng xià zhōu qǐ shǎo áoyè, zǎo shuìjiào.",
    "I decided to stay up late less starting next week.",
    "熬夜 = stay up late.",
    "Health"
  ],
  [
    "zh-a2-184",
    "他最近戒掉了午饭后吃甜食的习惯。",
    "戒掉",
    "Tā zuìjìn jièdiào le wǔfàn hòu chī tiánshí de xíguàn.",
    "He recently kicked the habit of eating sweets after lunch.",
    "戒掉 = quit a habit.",
    "Health"
  ],
  [
    "zh-a2-185",
    "周末去游泳池游一千米特别痛快。",
    "痛快",
    "Zhōumò qù yóuyǒngchí yóu yì qiān mǐ tèbié tòngkuài.",
    "Swimming a kilometer at the pool on weekends feels awesome.",
    "痛快 = exhilarating.",
    "Sports"
  ],
  [
    "zh-a2-186",
    "登山杖在走下坡路时非常省力。",
    "省力",
    "Dēngshānzhàng zài zǒu xiàpōlù shí fēicháng shěnglì.",
    "Trekking poles save lots of effort going downhill.",
    "省力 = save strength.",
    "Sports"
  ],
  [
    "zh-a2-187",
    "天气一转凉，早晚温差就变得很大。",
    "温差",
    "Tiānqì yì zhuǎn liáng, zǎowǎn wēnchā jiù biàn de hěn dà.",
    "Once weather cools, morning-to-night temperature swings widen.",
    "温差 = temp difference.",
    "Weather"
  ],
  [
    "zh-a2-188",
    "秋天公园里的银杏叶铺满了小路。",
    "银杏叶",
    "Qiūtiān gōngyuán lǐ de yínxìngyè pūmǎn le xiǎolù.",
    "Autumn ginkgo leaves carpeted the park paths.",
    "铺满 = carpet/cover.",
    "Nature"
  ],
  [
    "zh-a2-189",
    "冬天的清晨窗户上结了一层薄霜。",
    "薄霜",
    "Dōngtiān de qīngchén chuānghu shàng jié le yì céng báo shuāng.",
    "A thin layer of frost formed on the window on winter mornings.",
    "霜 = frost.",
    "Weather"
  ],
  [
    "zh-a2-190",
    "下雪后整个院子安静得像一幅画。",
    "一幅画",
    "Xiàxuě hòu zhěnggè yuànzi ānjìng de xiàng yì fú huà.",
    "After snow the courtyard was as quiet as a painting.",
    "幅 classifies paintings.",
    "Nature"
  ],
  [
    "zh-a2-191",
    "这件羽绒服既保暖又不显得臃肿。",
    "羽绒服",
    "Zhè jiàn yǔróngfú jì bǎonuǎn yòu bù xiǎnde yōngzhǒng.",
    "This down jacket is warm without looking bulky.",
    "显得 = appear/seem.",
    "Shopping"
  ],
  [
    "zh-a2-192",
    "换季的时候我喜欢把衣柜整理一遍。",
    "换季",
    "Huànjì de shíhou wǒ xǐhuan bǎ yīguì zhěnglǐ yí biàn.",
    "When seasons change I like reorganizing my closet.",
    "换季 = change of season.",
    "Home"
  ],
  [
    "zh-a2-193",
    "这家洗衣店可以把大衣洗得很干净。",
    "洗衣店",
    "Zhè jiā xǐyīdiàn kěyǐ bǎ dàyī xǐ de hěn gānjìng.",
    "This dry cleaner gets coats spotless.",
    "大衣 = overcoat.",
    "City"
  ],
  [
    "zh-a2-194",
    "鞋子有点湿，拿旧报纸塞进去吸吸潮。",
    "旧报纸",
    "Xiézi yǒudiǎn shī, ná jiù bàozhǐ sāi jìnqù xīxī cháo.",
    "The shoes are damp; stuff old newspaper in to absorb moisture.",
    "吸潮 = absorb damp.",
    "Daily"
  ],
  [
    "zh-a2-195",
    "我喜欢在书桌上摆一个小台灯和一杯茶。",
    "小台灯",
    "Wǒ xǐhuan zài shūzhuō shàng bǎi yígè xiǎo táidēng hé yì bēi chá.",
    "I like a small desk lamp and a cup of tea on my desk.",
    "台灯 = desk lamp.",
    "Home"
  ],
  [
    "zh-a2-196",
    "这把椅子坐久了腰也不容易累。",
    "不容易累",
    "Zhè bǎ yǐzi zuò jiǔ le yāo yě bù róngyì lèi.",
    "Your lower back does not tire easily sitting long in this chair.",
    "把 classifies chairs.",
    "Home"
  ],
  [
    "zh-a2-197",
    "阳台上的小番茄已经开始泛红了。",
    "泛红",
    "Yángtái shàng de xiǎo fānqié yǐjīng kāishǐ fànhóng le.",
    "The cherry tomatoes on the balcony are starting to blush red.",
    "泛红 = turn reddish.",
    "Home"
  ],
  [
    "zh-a2-198",
    "每天早晨听到窗外的鸟叫心情就很好。",
    "鸟叫",
    "Měitiān zǎochén tīngdào chuāngwài de niǎojiào xīnqíng jiù hěn hǎo.",
    "Hearing birds outside the window every morning lifts my mood.",
    "鸟叫 = birdsong.",
    "Nature"
  ],
  [
    "zh-a2-199",
    "小区门口新修了一个安静的口袋公园。",
    "口袋公园",
    "Xiǎoqū ménkǒu xīn xiū le yígè ānjìng de kǒudài gōngyuán.",
    "A quiet pocket park was just built near our compound gate.",
    "小区 = residential compound.",
    "City"
  ],
  [
    "zh-a2-200",
    "周末晚上附近广场常有人跳广场舞。",
    "广场舞",
    "Zhōumò wǎnshang fùjìn guǎngchǎng cháng yǒu rén tiào guǎngchǎngwǔ.",
    "People often do square dancing in the nearby plaza on weekends.",
    "Classic city sight.",
    "Culture"
  ],
  [
    "zh-a2-201",
    "我在跳蚤市场淘到了一个复古瓷杯。",
    "复古",
    "Wǒ zài tiàozǎo shìchǎng táo dào le yígè fùgǔ cíbēi.",
    "I scored a vintage porcelain cup at the flea market.",
    "淘 = treasure-hunt.",
    "Shopping"
  ],
  [
    "zh-a2-202",
    "这条老街保留了不少传统的砖木建筑。",
    "砖木建筑",
    "Zhè tiáo lǎojiē bǎoliú le bùshǎo chuántǒng de zhuānmù jiànzhù.",
    "This old street preserves many traditional brick-and-timber buildings.",
    "保留 = preserve.",
    "Culture"
  ],
  [
    "zh-a2-203",
    "参观古城时请个讲解员能听懂更多故事。",
    "讲解员",
    "Cānguān gǔchéng shí qǐng gè jiǎngjiěyuán néng tīngdǒng gèng duō gùshi.",
    "Hiring a guide in an ancient town unlocks way more stories.",
    "讲解员 = docent/guide.",
    "Travel"
  ],
  [
    "zh-a2-204",
    "我在景点的纪念品店买了一把折扇。",
    "折扇",
    "Wǒ zài jǐngdiǎn de jìniànpǐndiàn mǎi le yì bǎ zhéshàn.",
    "I bought a folding fan at the scenic-spot gift shop.",
    "把 for fans/knives.",
    "Travel"
  ],
  [
    "zh-a2-205",
    "第一次体验书法课，毛笔比想象中难控制。",
    "毛笔",
    "Dì-yī cì tǐyàn shūfǎkè, máobǐ bǐ xiǎngxiàng zhōng nán kòngzhì.",
    "First calligraphy class: the brush is harder to control than expected.",
    "毛笔 = calligraphy brush.",
    "Culture"
  ],
  [
    "zh-a2-206",
    "茶道讲究的是心静、水滚和火候。",
    "讲究",
    "Chádào jiǎngjiu de shì xīn jìng, shuǐ gǔn hé huǒhòu.",
    "Tea culture prizes a calm mind, proper water, and timing.",
    "讲究 = be particular about.",
    "Culture"
  ],
  [
    "zh-a2-207",
    "他拉二胡的声音听起来特别有韵味。",
    "韵味",
    "Tā lā èrhú de shēngyīn tīng qǐlái tèbié yǒu yùnwèi.",
    "The erhu he plays sounds wonderfully expressive.",
    "韵味 = lingering charm.",
    "Culture"
  ],
  [
    "zh-a2-208",
    "下次假期我想去西北看沙漠和星空。",
    "沙漠",
    "Xià cì jiàqī wǒ xiǎng qù xīběi kàn shāmò hé xīngkōng.",
    "Next holiday I want to visit northwest China for deserts and stars.",
    "星空 = starry sky.",
    "Travel"
  ],
  [
    "zh-a2-209",
    "海边日出把整片海面都染成了金色。",
    "染成",
    "Hǎibiān rìchū bǎ zhěng piàn hǎimiàn dōu rǎnchéng le jīnsè.",
    "Sunrise by the sea dyed the whole water surface gold.",
    "片 for expanses.",
    "Nature"
  ],
  [
    "zh-a2-210",
    "坐船游览桂林山水像在画中穿行。",
    "画中",
    "Zuòchuán yóulǎn Guìlín shānshuǐ xiàng zài huà zhōng chuānxíng.",
    "Cruising Guilin’s hills and rivers feels like gliding through a painting.",
    "山水 = landscape.",
    "Travel"
  ],
  [
    "zh-a2-211",
    "成都的大熊猫懒洋洋地啃着竹子。",
    "大熊猫",
    "Chéngdū de dàxióngmāo lǎnyángyáng de kěn zhe zhúzi.",
    "Chengdu’s giant pandas lazily munched on bamboo.",
    "啃 = gnaw/munch.",
    "Travel"
  ],
  [
    "zh-a2-212",
    "西安的城墙非常适合租辆自行车骑一圈。",
    "城墙",
    "Xī’ān de chéngqiáng fēicháng shìhé zū liàng zìxíngchē qí yì quān.",
    "Xi’an’s city wall is ideal for renting a bike and cycling a loop.",
    "圈 = lap/loop.",
    "Travel"
  ],
  [
    "zh-a2-213",
    "杭州西湖边清晨的雾气还没完全散开。",
    "雾气",
    "Hángzhōu Xīhú biān qīngchén de wùqì hái méi wánquán sànkāi.",
    "Morning mist along Hangzhou’s West Lake had not yet cleared.",
    "散开 = disperse.",
    "Travel"
  ],
  [
    "zh-a2-214",
    "上海外滩一到傍晚就亮起璀璨的灯光。",
    "璀璨",
    "Shànghǎi Wàitān yí dào bàngwǎn jiù liàngqǐ cuǐcàn de dēngguāng.",
    "Shanghai’s Bund lights up brilliantly right at dusk.",
    "璀璨 = dazzling.",
    "Travel"
  ],
  [
    "zh-a2-215",
    "在北京的胡同里骑行很有生活气息。",
    "生活气息",
    "Zài Běijīng de hútòng lǐ qíxíng hěn yǒu shēnghuó qìxī.",
    "Biking through Beijing hutongs feels full of everyday life.",
    "胡同 = alleyway.",
    "Travel"
  ],
  [
    "zh-a2-216",
    "香港的叮叮车慢慢地穿过热闹的街道。",
    "叮叮车",
    "Xiānggǎng de dīngdīngchē mànmàn de chuānguò rènào de jiēdào.",
    "Hong Kong’s tram glides slowly through bustling streets.",
    "Nickname for HK tram.",
    "Travel"
  ],
  [
    "zh-a2-217",
    "长城绵延在山脊上，景色非常壮观。",
    "壮观",
    "Chángchéng miányán zài shānjǐ shàng, jǐngsè fēicháng zhuàngguān.",
    "The Great Wall winds across mountain ridges in breathtaking scale.",
    "壮观 = magnificent.",
    "Travel"
  ],
  [
    "zh-a2-218",
    "每次旅行回来我都会把照片整理成相册。",
    "相册",
    "Měi cì lǚxíng huílái wǒ dōu huì bǎ zhàopiàn zhěnglǐ chéng xiàngcè.",
    "After every trip I sort the photos into an album.",
    "相册 = photo album.",
    "Hobbies"
  ],
  [
    "zh-a2-219",
    "这本画册记录了许多消失中的老手艺。",
    "老手艺",
    "Zhè běn huàcè jìlù le xǔduō xiāoshī zhōng de lǎo shǒuyì.",
    "This art book documents many vanishing traditional crafts.",
    "手艺 = craft.",
    "Culture"
  ],
  [
    "zh-a2-220",
    "邻居送了我们一篮自家种的橘子。",
    "橘子",
    "Línjū sòng le wǒmen yì lán zìjiā zhòng de júzi.",
    "A neighbor gifted us a basket of homegrown tangerines.",
    "篮 = basket.",
    "Social"
  ],
  [
    "zh-a2-221",
    "礼尚往来是中国人很看重的相处方式。",
    "礼尚往来",
    "Lǐshàngwǎnglái shì Zhōngguórén hěn kànzhòng de xiāngchǔ fāngshì.",
    "Reciprocity is a valued part of social life in China.",
    "礼尚往来 idiom.",
    "Culture"
  ],
  [
    "zh-a2-222",
    "我打算学会做三道拿手家常菜。",
    "拿手",
    "Wǒ dǎsuàn xuéhuì zuò sān dào náshǒu jiāchángcài.",
    "I plan to master three signature home-style dishes.",
    "拿手 = specialty.",
    "Cooking"
  ],
  [
    "zh-a2-223",
    "请大家把手机调成静音，会议马上开始。",
    "静音",
    "Qǐng dàjiā bǎ shǒujī tiáochéng jìngyīn, huìyì mǎshàng kāishǐ.",
    "Please set phones to silent; the meeting starts shortly.",
    "静音 = mute.",
    "Work"
  ],
  [
    "zh-a2-224",
    "今天的工作任务我已经全部完成了。",
    "任务",
    "Jīntiān de gōngzuò rènwu wǒ yǐjīng quánbù wánchéng le.",
    "I have finished all of today’s work tasks.",
    "任务 = task.",
    "Work"
  ],
  [
    "zh-a2-225",
    "遇到棘手的问题，不妨换个角度思考。",
    "角度",
    "Yùdào jíshǒu de wèntí, bùfáng huàn gè jiǎodù sīkǎo.",
    "When facing a tricky problem, try looking from another angle.",
    "不妨 = might as well.",
    "Mindset"
  ],
  [
    "zh-a2-226",
    "他提出的方案既实用又节省时间。",
    "节省",
    "Tā tíchū de fāng’àn jì shíyòng yòu jiéshěng shíjiān.",
    "His proposal is both practical and time-saving.",
    "节省 = save/economize.",
    "Work"
  ],
  [
    "zh-a2-227",
    "我们要在周五下班前提交初稿。",
    "初稿",
    "Wǒmen yào zài zhōuwǔ xiàbān qián tíjiāo chūgǎo.",
    "We must submit the first draft before Friday clock-out.",
    "初稿 = first draft.",
    "Work"
  ],
  [
    "zh-a2-228",
    "多亏有你提醒，我才没错过截止日期。",
    "截止日期",
    "Duōkuī yǒu nǐ tíxǐng, wǒ cái méi cuòguò jiézhǐ rìqī.",
    "Thanks to your reminder I did not miss the deadline.",
    "多亏 = thanks to.",
    "Work"
  ],
  [
    "zh-a2-229",
    "团队合作最重要的就是坦诚沟通。",
    "坦诚",
    "Tuánduì hézuò zuì zhòngyào de jiùshì tǎnchéng gōutōng.",
    "The key to teamwork is candid communication.",
    "坦诚 = candid.",
    "Work"
  ],
  [
    "zh-a2-230",
    "休息日我喜欢完全离线，好好充电。",
    "离线",
    "Xiūxīrì wǒ xǐhuan wánquán líxiàn, hǎohǎo chōngdiàn.",
    "On days off I love going fully offline to recharge.",
    "充电 = recharge metaphor.",
    "Lifestyle"
  ],
  [
    "zh-a2-231",
    "周末天气预报说有小雨，记得带伞。",
    "带伞",
    "Zhōumò tiānqì yùbào shuō yǒu xiǎoyǔ, jìde dài sǎn.",
    "Weekend forecast calls for light rain; bring an umbrella.",
    "伞 = umbrella.",
    "Weather"
  ],
  [
    "zh-a2-232",
    "这座桥连接了河两岸的老城区和新城区。",
    "连接",
    "Zhè zuò qiáo liánjiē le hé liǎng’àn de lǎo chéngqū hé xīn chéngqū.",
    "This bridge connects the old and new districts across the river.",
    "座 classifies bridges.",
    "City"
  ],
  [
    "zh-a2-233",
    "沿江步道是市民晚饭后散步的好去处。",
    "步道",
    "Yánjiāng bùdào shì shìmín wǎnfàn hòu sànbù de hǎo qùchù.",
    "The riverside path is a favorite post-dinner stroll spot.",
    "好去处 = great place to go.",
    "City"
  ],
  [
    "zh-a2-234",
    "老字号药房旁边就是那家有名的包子铺。",
    "包子铺",
    "Lǎozìhào yàofáng pángbiān jiùshì nà jiā yǒumíng de bāozipù.",
    "Right beside the old pharmacy is that famous baozi shop.",
    "铺 = small shop.",
    "City"
  ],
  [
    "zh-a2-235",
    "你听过最近非常火的那档文化播客吗？",
    "播客",
    "Nǐ tīngguo zuìjìn fēicháng huǒ de nà dàng wénhuà bōkè ma?",
    "Have you heard that super popular culture podcast lately?",
    "档 classifies shows.",
    "Media"
  ],
  [
    "zh-a2-236",
    "我喜欢一边做家务一边听轻松的爵士乐。",
    "爵士乐",
    "Wǒ xǐhuan yìbiān zuò jiāwù yìbiān tīng qīngsōng de juéshìyuè.",
    "I like listening to mellow jazz while doing chores.",
    "家务 = housework.",
    "Hobbies"
  ],
  [
    "zh-a2-237",
    "这部纪录片花了三年时间才拍摄完成。",
    "纪录片",
    "Zhè bù jìlùpiàn huā le sān nián shíjiān cái pāishè wánchéng.",
    "This documentary took three years to film.",
    "部 classifies films/books.",
    "Media"
  ],
  [
    "zh-a2-238",
    "电影的配乐一响起来，全场都安静了。",
    "配乐",
    "Diànyǐng de pèiyuè yì xiǎng qǐlái, quánchǎng dōu ānjìng le.",
    "The moment the film score started, the whole hall went silent.",
    "配乐 = soundtrack.",
    "Media"
  ],
  [
    "zh-a2-239",
    "看完话剧后，演员们出来谢幕了三次。",
    "谢幕",
    "Kànwán huàjù hòu, yǎnyuánmen chūlái xièmù le sān cì.",
    "After the play, the cast came out for three curtain calls.",
    "话剧 = stage drama.",
    "Culture"
  ],
  [
    "zh-a2-240",
    "我们在路口等红绿灯时聊了几句。",
    "等红绿灯",
    "Wǒmen zài lùkǒu děng hónglǜdēng shí liáo le jǐ jù.",
    "We chatted briefly while waiting at the crosswalk light.",
    "聊几句 = chat a bit.",
    "City"
  ],
  [
    "zh-a2-241",
    "刚出炉的蛋挞外皮酥脆，里面香甜。",
    "酥脆",
    "Gāng chūlú de dàntǎ wàipí sūcuì, lǐmiàn xiāngtián.",
    "Freshly baked egg tarts are flaky outside and silky sweet inside.",
    "酥脆 = flaky crisp.",
    "Dining"
  ],
  [
    "zh-a2-242",
    "这壶乌龙茶泡了三遍依然很香。",
    "乌龙茶",
    "Zhè hú wūlóngchá pào le sān biàn yīrán hěn xiāng.",
    "This pot of oolong is still fragrant on the third steep.",
    "依然 = still.",
    "Drinks"
  ],
  [
    "zh-a2-243",
    "喝茶不仅解渴，还能让人静下心来。",
    "静下心",
    "Hēchá bùjǐn jiěkě, hái néng ràng rén jìngxiàxīn lái.",
    "Tea not only quenches thirst, it calms the mind.",
    "静下心 = settle down.",
    "Culture"
  ],
  [
    "zh-a2-244",
    "我打算年底以前把驾照考下来。",
    "驾照",
    "Wǒ dǎsuàn niándǐ yǐqián bǎ jiàzhào kǎoxiàlái.",
    "I plan to earn my driver’s license before year-end.",
    "考下来 = pass & obtain.",
    "Daily"
  ],
  [
    "zh-a2-245",
    "第一次上路开车，双手紧紧握着方向盘。",
    "方向盘",
    "Dì-yī cì shànglù kāichē, shuāngshǒu jǐnjǐn wò zhe fāngxiàngpán.",
    "Driving on the road for the first time, both hands gripped the wheel.",
    "方向盘 = steering wheel.",
    "Transit"
  ],
  [
    "zh-a2-246",
    "请帮我把后备箱的袋子拿进屋里。",
    "后备箱",
    "Qǐng bāng wǒ bǎ hòubèixiāng de dàizi ná jìn wūlǐ.",
    "Please bring the bags from the trunk inside.",
    "后备箱 = car trunk.",
    "Transit"
  ],
  [
    "zh-a2-247",
    "高速服务区可以休息、加油和买零食。",
    "服务区",
    "Gāosù fúwùqū kěyǐ xiūxi, jiāyóu hé mǎi língshí.",
    "Highway rest areas let you pause, refuel, and grab snacks.",
    "加油 = fill gas (also cheer!).",
    "Transit"
  ],
  [
    "zh-a2-248",
    "加油站旁边有一个免费的洗车点。",
    "加油站",
    "Jiāyóuzhàn pángbiān yǒu yígè miǎnfèi de xǐchēdiǎn.",
    "Beside the gas station there is a free car wash.",
    "洗车 = wash car.",
    "Transit"
  ],
  [
    "zh-a2-249",
    "出门前记得检查一下门窗是不是都关好了。",
    "检查一下",
    "Chūmén qián jìde jiǎnchá yíxià ménchuāng shì bu shì dōu guānhǎo le.",
    "Before leaving, double-check that all doors and windows are shut.",
    "是不是 = whether.",
    "Home"
  ],
  [
    "zh-a2-250",
    "祝你旅途愉快，一路顺风，记得报平安！",
    "一路顺风",
    "Zhù nǐ lǚtú yúkuài, yílù shùnfēng, jìde bào píng’ān!",
    "Have a pleasant trip, safe travels, and text when you arrive!",
    "报平安 = confirm safe arrival.",
    "Travel"
  ]
];

export const zhDeckA2Extra: DeckCard[] = mapZhDeck('A2', 'top-1500', ROWS);

import { RoleplayScenario, ShadowingItem } from '../../types';

export const mandarinShadowing: ShadowingItem[] = [
  // A1 (4)
  { id: 'zh-sh1', level: 'A1', text: '你好！请问，我要一杯热绿茶。', pinyin: 'Nǐ hǎo! Qǐngwèn, wǒ yào yì bēi rè lǜchá.', english: 'Hello! Excuse me, I would like a cup of hot green tea.', focus: '3rd-tone sandhi (nǐ hǎo → ní hǎo) and 一 before 1st tone (yì bēi).' },
  { id: 'zh-sh2', level: 'A1', text: '谢谢你，不客气，再见！', pinyin: 'Xièxie nǐ, bú kèqi, zàijiàn!', english: 'Thank you, you are welcome, goodbye!', focus: 'Neutral tones in xièxie and kèqi; 不 shifts to bú before 4th tone.' },
  { id: 'zh-sh3', level: 'A1', text: '我是医生，每天学中文。', pinyin: 'Wǒ shì yīshēng, měitiān xué Zhōngwén.', english: 'I am a doctor and study Chinese every day.', focus: 'Flat high 1st tone on yīshēng and crisp retroflex zh in Zhōngwén.' },
  { id: 'zh-sh4', level: 'A1', text: '请问，洗手间在哪里？', pinyin: 'Qǐngwèn, xǐshǒujiān zài nǎlǐ?', english: 'Excuse me, where is the restroom?', focus: 'Three 3rd tones in xǐshǒujiān (xíshǒujiān) and clean x/sh contrast.' },
  // A2 (4)
  { id: 'zh-sh5', level: 'A2', text: '昨天我去了北京，看了长城。', pinyin: 'Zuótiān wǒ qù le Běijīng, kàn le Chángchéng.', english: 'Yesterday I went to Beijing and visited the Great Wall.', focus: 'Light neutral 了 right after verbs without stressing the particle.' },
  { id: 'zh-sh6', level: 'A2', text: '坐地铁去机场需要四十分钟。', pinyin: 'Zuò dìtiě qù jīchǎng xūyào sìshí fēnzhōng.', english: 'Taking the subway to the airport takes forty minutes.', focus: 'Contrast flat s in sìshí with curled sh, and keep jīchǎng rhythmic.' },
  { id: 'zh-sh7', level: 'A2', text: '这个菜真好吃，也不太贵。', pinyin: 'Zhège cài zhēn hǎochī, yě bú tài guì.', english: 'This dish is really delicious and not too expensive.', focus: 'Sharp c (ts) in cài and tone shift bú tài.' },
  { id: 'zh-sh8', level: 'A2', text: '周末我喜欢跟朋友一起去爬山。', pinyin: 'Zhōumò wǒ xǐhuan gēn péngyou yìqǐ qù páshān.', english: 'On weekends I like going hiking with friends.', focus: 'Natural phrasing pause after zhōumò and neutral tones in xǐhuan, péngyou.' },
  // B1 (4)
  { id: 'zh-sh9', level: 'B1', text: '你中文说得越来越自然了！', pinyin: 'Nǐ Zhōngwén shuō de yuè lái yuè zìrán le!', english: 'Your Mandarin is sounding more and more natural!', focus: 'Keep 得 light and glide smoothly through yuè lái yuè.' },
  { id: 'zh-sh10', level: 'B1', text: '请把窗户打开，屋里有点儿热。', pinyin: 'Qǐng bǎ chuānghu dǎkāi, wūlǐ yǒudiǎnr rè.', english: 'Please open the window; it is a little warm inside.', focus: 'Erhua ending in yǒudiǎnr and clear stress on dǎkāi.' },
  { id: 'zh-sh11', level: 'B1', text: '虽然路上有点堵车，但我们还是准时到了。', pinyin: 'Suīrán lùshang yǒudiǎn dǔchē, dàn wǒmen háishì zhǔnshí dào le.', english: 'Although there was some traffic, we still arrived on time.', focus: 'Two-clause prosody linking 虽然 and 还是.' },
  { id: 'zh-sh12', level: 'B1', text: '这家书店不仅环境安静，咖啡也很好喝。', pinyin: 'Zhè jiā shūdiàn bùjǐn huánjìng ānjìng, kāfēi yě hěn hǎohē.', english: 'This bookstore not only has a quiet vibe, the coffee is great too.', focus: 'Clear pause between the 不仅 clause and the 也 clause.' },
  // B2 (4)
  { id: 'zh-sh13', level: 'B2', text: '为了提高效率，我们决定把会议缩短到三十分钟。', pinyin: 'Wèile tígāo xiàolǜ, wǒmen juédìng bǎ huìyì suōduǎn dào sānshí fēnzhōng.', english: 'To boost efficiency, we decided to shorten the meeting to thirty minutes.', focus: 'Pure rounded ü in xiàolǜ and crisp 4th-tone cadence.' },
  { id: 'zh-sh14', level: 'B2', text: '比起大城市的喧嚣，我更向往古镇的宁静。', pinyin: 'Bǐqǐ dà chéngshì de xuānxiāo, wǒ gèng xiàngwǎng gǔzhèn de níngjìng.', english: 'Compared with the bustle of big cities, I long more for the calm of old towns.', focus: 'Balanced literary contrast between 喧嚣 and 宁静.' },
  { id: 'zh-sh15', level: 'B2', text: '只有不断反思自己的不足，才能真正取得进步。', pinyin: 'Zhǐyǒu búduàn fǎnsī zìjǐ de bùzú, cái néng zhēnzhèng qǔdé jìnbù.', english: 'Only by reflecting on our shortcomings can we truly make progress.', focus: 'Emphasize 只有 and 才 to carry the logical spine.' },
  { id: 'zh-sh16', level: 'B2', text: '这座博物馆巧妙地把传统建筑和现代艺术结合在一起。', pinyin: 'Zhè zuò bówùguǎn qiǎomiào de bǎ chuántǒng jiànzhù hé xiàndài yìshù jiéhé zài yìqǐ.', english: 'This museum cleverly blends traditional architecture with modern art.', focus: 'Breath group after bówùguǎn and clean palatal q in qiǎomiào.' },
  // C1 (4)
  { id: 'zh-sh17', level: 'C1', text: '这项改革既缓解了燃眉之急，也为长远发展奠定了基础。', pinyin: 'Zhè xiàng gǎigé jì huǎnjiě le ránméi zhī jí, yě wèi chángyuǎn fāzhǎn diàndìng le jīchǔ.', english: 'This reform eases immediate pressure and lays a foundation for long-term growth.', focus: 'Formal paired 既……也 rhythm and crisp 4-character idiom 燃眉之急.' },
  { id: 'zh-sh18', level: 'C1', text: '学语言就像种树一样，急不得，只能循序渐进。', pinyin: 'Xué yǔyán jiù xiàng zhòng shù yíyàng, jí bu dé, zhǐ néng xúnxù jiànjìn.', english: 'Learning a language is like planting a tree: you cannot rush, only advance step by step.', focus: 'Conversational warmth meeting 循序渐进.' },
  { id: 'zh-sh19', level: 'C1', text: '尽管各方看法不一，大家最终还是达成了务实的共识。', pinyin: 'Jǐnguǎn gèfāng kànfǎ bùyī, dàjiā zuìzhōng háishì dáchéng le wùshí de gòngshí.', english: 'Despite differing viewpoints, everyone ultimately reached a pragmatic consensus.', focus: 'Crisp diplomatic register and falling tones on gèfāng / gòngshí.' },
  { id: 'zh-sh20', level: 'C1', text: '真正打动人心的故事，往往藏在最朴素的细节里。', pinyin: 'Zhēnzhèng dǎdòng rénxīn de gùshi, wǎngwǎng cáng zài zuì pǔsù de xìjié lǐ.', english: 'The stories that truly move people often hide in the simplest details.', focus: 'Reflective pacing and gentle landing on xìjié lǐ.' },
  // C2 (4)
  { id: 'zh-sh21', level: 'C2', text: '文化的生命力，从来不在于固守成规，而在于兼容并蓄。', pinyin: 'Wénhuà de shēngmìnglì, cónglái bú zàiyú gùshǒu chéngguī, ér zài yú jiānróng bìngxù.', english: 'The vitality of culture never lies in clinging to convention, but in embracing diversity.', focus: 'Measured rhetorical antithesis between 不在于 and 而在于.' },
  { id: 'zh-sh22', level: 'C2', text: '毋庸置疑，技术变革正在潜移默化地重塑我们的思维方式。', pinyin: 'Wúyōng zhìyí, jìshù biàngé zhèngzài qiányí mòhuà de chóngsù wǒmen de sīwéi fāngshì.', english: 'Undoubtedly, technological change is subtly reshaping the way we think.', focus: 'Authoritative keynote pacing across two four-character idioms.' },
  { id: 'zh-sh23', level: 'C2', text: '面对瞬息万变的格局，唯有保持定力方能行稳致远。', pinyin: 'Miànduì shùnxī wànbiàn de géjú, wéiyǒu bǎochí dìnglì fāngnéng xíngwěn zhìyuǎn.', english: 'Amid a rapidly shifting landscape, only composure lets us move steadily and go far.', focus: 'Formal classical cadence with 方能 and 行稳致远.' },
  { id: 'zh-sh24', level: 'C2', text: '好的翻译应当在信达雅之间寻求微妙而恰当的平衡。', pinyin: 'Hǎo de fānyì yīngdāng zài xìn dá yǎ zhījiān xúnqiú wēimiào ér qiàdàng de pínghéng.', english: 'Fine translation should seek a delicate, apt balance between faithfulness, clarity, and elegance.', focus: 'Clean separation of xìn · dá · yǎ.' }
];

export const mandarinRoleplays: RoleplayScenario[] = [
  // A1 (1)
  {
    id: 'zh-rp-teahouse',
    level: 'A1',
    title: 'Ordering at a Beijing Café',
    setting: 'A cozy neighborhood café & teahouse near a hutong in Beijing.',
    partnerRole: '店员 (Barista)',
    turns: [
      {
        id: 't1',
        partnerLine: '你好！请问你想喝点什么？',
        partnerPinyin: 'Nǐ hǎo! Qǐngwèn nǐ xiǎng hē diǎn shénme?',
        partnerEnglish: 'Hello! What would you like to drink?',
        userPrompt: 'Greet them politely and order one hot green tea.',
        hints: ['你好！我要……', '一杯热绿茶。'],
        quickReplies: ['你好！我要一杯热绿茶。'],
        modelAnswer: '你好！请给我一杯热绿茶，谢谢！',
        modelPinyin: 'Nǐ hǎo! Qǐng gěi wǒ yì bēi rè lǜchá, xièxie!',
        modelEnglish: 'Hello! Please give me a cup of hot green tea, thank you!'
      },
      {
        id: 't2',
        partnerLine: '好的。在这里喝还是带走？',
        partnerPinyin: 'Hǎo de. Zài zhèlǐ hē háishi dàizǒu?',
        partnerEnglish: 'Sure. For here or to go?',
        userPrompt: 'Say you will drink it here and ask how much it costs.',
        hints: ['在这里喝。', '多少钱？'],
        quickReplies: ['在这里喝，请问多少钱？'],
        modelAnswer: '在这里喝。请问一共多少钱？',
        modelPinyin: 'Zài zhèlǐ hē. Qǐngwèn yígòng duōshao qián?',
        modelEnglish: 'For here. How much is it in total, please?'
      },
      {
        id: 't3',
        partnerLine: '一共二十五块钱，可以扫码付款。',
        partnerPinyin: 'Yígòng èrshíwǔ kuài qián, kěyǐ sǎomǎ fùkuǎn.',
        partnerEnglish: 'That is 25 yuan total; you can scan the QR code to pay.',
        userPrompt: 'Agree happily and thank them.',
        hints: ['好的！', '谢谢你！'],
        quickReplies: ['好的，谢谢你！'],
        modelAnswer: '好的，我扫好了，非常谢谢！',
        modelPinyin: 'Hǎo de, wǒ sǎo hǎo le, fēicháng xièxie!',
        modelEnglish: 'Okay, I have scanned it, thank you very much!'
      }
    ]
  },
  // A2 (2)
  {
    id: 'zh-rp-taxi',
    level: 'A2',
    title: 'Taking a Taxi to the Station',
    setting: 'Heading to Shanghai Hongqiao High-Speed Rail Station in morning traffic.',
    partnerRole: '司机 (Driver)',
    turns: [
      {
        id: 't1',
        partnerLine: '你好，请问去哪儿？',
        partnerPinyin: 'Nǐ hǎo, qǐngwèn qù nǎr?',
        partnerEnglish: 'Hello, where are you heading?',
        userPrompt: 'Ask to go to Hongqiao Railway Station and ask how long it takes.',
        hints: ['去虹桥火车站。', '大概需要多长时间？'],
        quickReplies: ['师傅你好，去虹桥火车站，大概需要多长时间？'],
        modelAnswer: '师傅你好，我去虹桥火车站，现在去大概要多久？',
        modelPinyin: 'Shīfu nǐ hǎo, wǒ qù Hóngqiáo huǒchēzhàn, xiànzài qù dàgài yào duōjiǔ?',
        modelEnglish: 'Hello driver, I am going to Hongqiao Station; about how long will it take now?'
      },
      {
        id: 't2',
        partnerLine: '现在有一点堵车，大概三十五分钟。你赶时间吗？',
        partnerPinyin: 'Xiànzài yǒu yìdiǎn dǔchē, dàgài sānshíwǔ fēnzhōng. Nǐ gǎn shíjiān ma?',
        partnerEnglish: 'There is a bit of traffic right now, about 35 minutes. Are you in a hurry?',
        userPrompt: 'Say your train leaves at 11:30, so there is still plenty of time.',
        hints: ['我的火车十一点半开。', '还来得及。'],
        quickReplies: ['不着急，我的火车十一点半开，还来得及。'],
        modelAnswer: '不急，我的高铁十一点半才发车，时间还很充裕，谢谢师傅！',
        modelPinyin: 'Bù jí, wǒ de gāotiě shíyī diǎn bàn cái fāchē, shíjiān hái hěn chōngyù, xièxie shīfu!',
        modelEnglish: 'No rush, my high-speed train does not leave until 11:30, so there is plenty of time. Thanks!'
      }
    ]
  },
  {
    id: 'zh-rp-restaurant',
    level: 'A2',
    title: 'Ordering Dinner in Chengdu',
    setting: 'A lively Sichuan restaurant with aromatic chili oil.',
    partnerRole: '服务员 (Server)',
    turns: [
      {
        id: 't1',
        partnerLine: '欢迎光临！两位吗？请问想点什么菜？',
        partnerPinyin: 'Huānyíng guānglín! Liǎng wèi ma? Qǐngwèn xiǎng diǎn shénme cài?',
        partnerEnglish: 'Welcome! Table for two? What dishes would you like to order?',
        userPrompt: 'Confirm two people and ask for a mild recommendation.',
        hints: ['对，两位。', '有什么不太辣的推荐吗？'],
        quickReplies: ['对，两位。请问有什么不太辣的推荐吗？'],
        modelAnswer: '对，我们两位。我不太能吃辣，可以推荐两个清淡一点的菜吗？',
        modelPinyin: 'Duì, wǒmen liǎng wèi. Wǒ bú tài néng chī là, kěyǐ tuījiàn liǎng gè qīngdàn yìdiǎn de cài ma?',
        modelEnglish: 'Yes, two of us. I cannot handle much spice — could you recommend two milder dishes?'
      },
      {
        id: 't2',
        partnerLine: '宫保鸡丁和清炒时蔬都很受欢迎，微辣可以吗？',
        partnerPinyin: 'Gōngbǎo jīdīng hé qīngchǎo shíshū dōu hěn shòu huānyíng, wēilà kěyǐ ma?',
        partnerEnglish: 'Kung Pao chicken and stir-fried greens are both popular; is mild spice okay?',
        userPrompt: 'Say that sounds great and add two bowls of rice.',
        hints: ['可以！', '再来两碗米饭。'],
        quickReplies: ['太好了，就要这两个，再来两碗米饭！'],
        modelAnswer: '微辣没问题！就点这两个菜，再加两碗米饭，谢谢！',
        modelPinyin: 'Wēilà méi wèntí! Jiù diǎn zhè liǎng gè cài, zài jiā liǎng wǎn mǐfàn, xièxie!',
        modelEnglish: 'Mild spice is no problem! Let’s get those two dishes plus two bowls of rice, thanks!'
      }
    ]
  },
  // B1 (1)
  {
    id: 'zh-rp-clinic',
    level: 'B1',
    title: 'Pharmacy & Mild Cold',
    setting: 'A neighborhood pharmacy (药店) in Hangzhou on a rainy afternoon.',
    partnerRole: '药师 (Pharmacist)',
    turns: [
      {
        id: 't1',
        partnerLine: '你好，请问哪里不舒服？',
        partnerPinyin: 'Nǐ hǎo, qǐngwèn nǎlǐ bù shūfu?',
        partnerEnglish: 'Hello, what seems to be bothering you?',
        userPrompt: 'Explain you have had a sore throat and slight cough since yesterday.',
        hints: ['我从昨天开始……', '嗓子疼，还有点咳嗽。'],
        quickReplies: ['你好，我从昨天开始嗓子疼，还有点咳嗽。'],
        modelAnswer: '我昨天淋了雨，今天感觉嗓子很疼，偶尔还咳嗽，没发烧。',
        modelPinyin: 'Wǒ zuótiān lín le yǔ, jīntiān gǎnjué sǎngzi hěn téng, ǒu’ěr hái késou, méi fāshāo.',
        modelEnglish: 'I got caught in the rain yesterday; today my throat hurts and I cough occasionally, with no fever.'
      },
      {
        id: 't2',
        partnerLine: '建议先多喝温水，这个润喉糖和止咳糖浆每天三次。',
        partnerPinyin: 'Jiànyì xiān duō hē wēnshuǐ, zhège rùnhóutáng hé zhǐké tángjiāng měitiān sān cì.',
        partnerEnglish: 'Drink plenty of warm water; take these lozenges and cough syrup three times daily.',
        userPrompt: 'Ask whether to take it before or after meals.',
        hints: ['请问……', '饭前吃还是饭后吃？'],
        quickReplies: ['请问这个糖浆是饭前喝还是饭后喝？'],
        modelAnswer: '谢谢您！请问这个止咳糖浆最好饭前喝还是饭后喝？有没有需要注意的？',
        modelPinyin: 'Xièxie nín! Qǐngwèn zhège zhǐké tángjiāng zuìhǎo fànqián hē háishi fànhòu hē? Yǒu méiyǒu xūyào zhùyì de?',
        modelEnglish: 'Thank you! Should I take this cough syrup before or after meals? Anything else to watch out for?'
      }
    ]
  },
  // B2 (1)
  {
    id: 'zh-rp-work',
    level: 'B2',
    title: 'Aligning a Project Timeline',
    setting: 'Weekly sync call with a product manager in Shenzhen.',
    partnerRole: '项目经理 (PM)',
    turns: [
      {
        id: 't1',
        partnerLine: '下周上线的功能，目前测试进度怎么样？担心会延期吗？',
        partnerPinyin: 'Xià zhōu shàngxiàn de gōngnéng, mùqián cèshì jìndù zěnmeyàng? Dānxīn huì yánqī ma?',
        partnerEnglish: 'How is testing going for next week’s launch? Any risk of delay?',
        userPrompt: 'Say core features are stable, though one payment edge case still needs two days.',
        hints: ['核心功能已经稳定了。', '不过还需要两天时间……'],
        quickReplies: ['核心功能已经稳定，不过支付部分还需要两天修复。'],
        modelAnswer: '核心流程已经基本跑通了，但有个边界问题还要两天打磨，我建议按原计划推进，同时准备好备选方案。',
        modelPinyin: 'Héxīn liúchéng yǐjīng jīběn pǎotōng le, dàn yǒu gè biānjiè wèntí hái yào liǎng tiān dǎmó, wǒ jiànyì àn yuán jìhuà tuījìn, tóngshí zhǔnbèi hǎo bèixuǎn fāng’àn.',
        modelEnglish: 'Core flows are working well, though one edge case needs two more days of polish; I suggest staying on schedule with a fallback ready.'
      },
      {
        id: 't2',
        partnerLine: '听起来很稳妥，那我们明天下午再复盘一次。',
        partnerPinyin: 'Tīng qǐlái hěn wěntuǒ, nà wǒmen míngtiān xiàwǔ zài fùpán yí cì.',
        partnerEnglish: 'Sounds solid; let’s review again tomorrow afternoon.',
        userPrompt: 'Confirm and promise to share the updated test report beforehand.',
        hints: ['没问题。', '我会提前把测试报告发给大家。'],
        quickReplies: ['没问题，我明天开会前把最新报告发到群里。'],
        modelAnswer: '没问题！我会在明天下午会议开始前，把最新的测试结果同步到项目群里。',
        modelPinyin: 'Méi wèntí! Wǒ huì zài míngtiān xiàwǔ huìyì kāishǐ qián, bǎ zuìxīn de cèshì jiéguǒ tóngbù dào xiàngmù qún lǐ.',
        modelEnglish: 'No problem! I will share the latest test results in the project group before tomorrow afternoon’s meeting.'
      }
    ]
  },
  // C1 (1)
  {
    id: 'zh-rp-panel',
    level: 'C1',
    title: 'Urban Renewal Discussion',
    setting: 'Post-talk Q&A at a design salon in Shanghai.',
    partnerRole: '策展人 (Curator)',
    turns: [
      {
        id: 't1',
        partnerLine: '有人认为老街区改造容易失去原有的烟火气，你怎么看？',
        partnerPinyin: 'Yǒurén rènwéi lǎo jiēqū gǎizào róngyì shīqù yuányǒu de yānhuǒqì, nǐ zěnme kàn?',
        partnerEnglish: 'Some argue renovating old neighborhoods erodes their lived-in warmth. What is your view?',
        userPrompt: 'Give a balanced answer: modernization matters, yet preserving local residents’ routines is key.',
        hints: ['既要……也要……', '关键在于尊重当地居民的生活方式。'],
        quickReplies: ['关键在于既要改善设施，也要留住原本的社区生活。'],
        modelAnswer: '我非常理解这种担忧。真正的更新不在于推倒重来，而在于尊重街区原有的肌理，让基础设施升级与日常烟火气并存。',
        modelPinyin: 'Wǒ fēicháng lǐjiě zhè zhǒng dānyōu. Zhēnzhèng de gēngxīn bú zàiyú tuīdǎo chónglái, ér zài yú zūnzhòng jiēqū yuányǒu de jīlǐ, ràng jīchǔ shèshī shēngjí yǔ rìcháng yānhuǒqì bìngcún.',
        modelEnglish: 'I completely understand that concern. True renewal is not tearing everything down, but respecting the neighborhood’s grain so modern upgrades and everyday warmth coexist.'
      }
    ]
  },
  // C2 (1)
  {
    id: 'zh-rp-keynote',
    level: 'C2',
    title: 'AI & Human Judgment Interview',
    setting: 'Live cultural & technology podcast interview recorded in Beijing.',
    partnerRole: '主持人 (Host)',
    turns: [
      {
        id: 't1',
        partnerLine: '当算法越来越擅长生成内容，人类独有的价值究竟体现在哪里？',
        partnerPinyin: 'Dāng suànfǎ yuè lái yuè shàncháng shēngchéng nèiróng, rénlèi dúyǒu de jiàzhí jiūjìng tǐxiàn zài nǎlǐ?',
        partnerEnglish: 'As algorithms grow adept at generating content, where does uniquely human value reside?',
        userPrompt: 'Articulate a concise, nuanced perspective about lived experience, ethics, and taste.',
        hints: ['毋庸置疑……', '真正难以替代的是……'],
        quickReplies: ['真正难以替代的，是亲身经历带来的判断力与共情。'],
        modelAnswer: '毋庸置疑，工具极大拓展了表达的效率；然而真正难以被替代的，始终是人在具体处境中的价值取舍、审美判断与切肤之痛的共情。',
        modelPinyin: 'Wúyōng zhìyí, gōngjù jídà tuòzhǎn le biǎodá de xiàolǜ; rán’ér zhēnzhèng nányǐ bèi tìdài de, shǐzhōng shì rén zài jùtǐ chǔjìng zhōng de jiàzhí qǔshě, shěnměi pànduàn yǔ qièfū zhī tòng de gòngqíng.',
        modelEnglish: 'Undoubtedly, tools vastly expand expressive efficiency; yet what remains irreplaceable is human value judgment, aesthetic discernment, and empathy rooted in lived experience.'
      }
    ]
  }
];

import { DeckCard } from '../../types';
import { mapZhDeck, ZhDeckTuple } from './deck';

const ROWS: ZhDeckTuple[] = [
  [
    "zh-b1-1",
    "经过多方协调，这个项目终于如期启动了。",
    "如期",
    "Jīngguò duōfāng xiétiáo, zhège xiàngmù zhōngyú rúqī qǐdòng le.",
    "After multi-party coordination, the project finally launched on schedule.",
    "如期 = as scheduled.",
    "Work"
  ],
  [
    "zh-b1-2",
    "远程办公在带来便利的同时，也模糊了工作边界。",
    "模糊",
    "Yuǎnchéng bàngōng zài dàilái biànlì de tóngshí, yě móhu le gōngzuò biānjiè.",
    "While remote work brings convenience, it also blurs work boundaries.",
    "在……的同时.",
    "Work"
  ],
  [
    "zh-b1-3",
    "他对细节的把控几乎到了挑剔的程度。",
    "把控",
    "Tā duì xìjié de bǎkòng jīhū dào le tiāoti de chéngdù.",
    "His grip on details borders on fastidious.",
    "把控 = control tightly.",
    "Work"
  ],
  [
    "zh-b1-4",
    "与其盲目跟风，不如先想清楚自己真正需要什么。",
    "盲目跟风",
    "Yǔqí mángmù gēnfēng, bùrú xiān xiǎng qīngchu zìjǐ zhēnzhèng xūyào shénme.",
    "Better to clarify what you really need than follow trends blindly.",
    "跟风 = jump on bandwagon.",
    "Society"
  ],
  [
    "zh-b1-5",
    "这项调查覆盖了全国二十多个主要城市。",
    "调查",
    "Zhè xiàng diàochá fùgài le quánguó èrshí duō gè zhǔyào chéngshì.",
    "This survey covered over twenty major cities nationwide.",
    "项 classifies initiatives.",
    "Society"
  ],
  [
    "zh-b1-6",
    "年轻人越来越倾向于为体验和情绪价值买单。",
    "倾向于",
    "Niánqīngrén yuèláiyuè qīngxiàng yú wèi tǐyàn hé qíngxù jiàzhí mǎidān.",
    "Young people increasingly lean toward paying for experiences and emotional value.",
    "倾向于 = tend to.",
    "Society"
  ],
  [
    "zh-b1-7",
    "一旦养成规律作息，白天的专注力会明显提升。",
    "专注力",
    "Yídàn yǎngchéng guīlǜ zuòxī, báitiān de zhuānzhùlì huì míngxiǎn tíshēng.",
    "Once you build a steady routine, daytime focus noticeably improves.",
    "一旦 = once.",
    "Health"
  ],
  [
    "zh-b1-8",
    "面对突发状况，保持冷静比急于表态更重要。",
    "冷静",
    "Miànduì tūfā zhuàngkuàng, bǎochí lěngjìng bǐ jíyú biǎotài gèng zhòngyào.",
    "Facing sudden events, staying calm beats rushing to react.",
    "表态 = state a stance.",
    "Mindset"
  ],
  [
    "zh-b1-9",
    "他把原本复杂的流程简化成了三个清晰步骤。",
    "简化",
    "Tā bǎ yuánběn fùzá de liúchéng jiǎnhuà chéng le sān gè qīngxī bùzhòu.",
    "He simplified a complex workflow into three clear steps.",
    "把……简化成.",
    "Work"
  ],
  [
    "zh-b1-10",
    "环保意识正在潜移默化地改变人们的消费习惯。",
    "潜移默化",
    "Huánbǎo yìshí zhèngzài qiányímòhuà de gǎibiàn rénmen de xiāofèi xíguàn.",
    "Eco-awareness is subtly reshaping consumer habits.",
    "潜移默化 idiom.",
    "Environment"
  ],
  [
    "zh-b1-11",
    "长期缺乏睡眠不仅影响记忆力，还会削弱免疫力。",
    "削弱",
    "Chángqī quēfá shuìmián bùjǐn yǐngxiǎng jìyìlì, hái huì xuēruò miǎnyìlì.",
    "Chronic sleep loss affects memory and weakens immunity.",
    "削弱 = weaken.",
    "Health"
  ],
  [
    "zh-b1-12",
    "城市更新应当尊重原有街区的历史脉络。",
    "历史脉络",
    "Chéngshì gēngxīn yīngdāng zūnzhòng yuányǒu jiēqū de lìshǐ màiluò.",
    "Urban renewal should respect existing neighborhoods’ historical fabric.",
    "脉络 = lineage/veins.",
    "City"
  ],
  [
    "zh-b1-13",
    "这位导演擅长用克制的镜头表达浓烈的情感。",
    "克制",
    "Zhè wèi dǎoyǎn shàncháng yòng kèzhì de jìngtóu biǎodá nóngliè de qínggǎn.",
    "This director excels at expressing intense emotion with restrained framing.",
    "擅长 = excel at.",
    "Media"
  ],
  [
    "zh-b1-14",
    "沟通时多问一个开放式问题，往往能打开话匣子。",
    "话匣子",
    "Gōutōng shí duō wèn yígè kāifàngshì wèntí, wǎngwǎng néng dǎkāi huàxiázi.",
    "Asking one open-ended question often gets people talking.",
    "打开话匣子 idiom.",
    "Social"
  ],
  [
    "zh-b1-15",
    "他并没有直接反驳，而是用数据温和地说明了情况。",
    "反驳",
    "Tā bìng méiyǒu zhíjiē fǎnbó, érshì yòng shùjù wēnhé de shuōmíng le qíngkuàng.",
    "He did not directly refute, instead gently explaining with data.",
    "并没有……而是.",
    "Work"
  ],
  [
    "zh-b1-16",
    "随着人口老龄化加深，社区养老服务需求不断增长。",
    "老龄化",
    "Suízhe rénkǒu lǎolínghuà jiāshēn, shèqū yǎnglǎo fúwù xūqiú bùduàn zēngzhǎng.",
    "As aging deepens, demand for community eldercare grows.",
    "不断 = continuously.",
    "Society"
  ],
  [
    "zh-b1-17",
    "学会适时说“不”，是保护个人精力的重要一课。",
    "适时",
    "Xuéhuì shìshí shuō “bù”, shì bǎohù gèrén jīnglì de zhòngyào yí kè.",
    "Learning to say no at the right time protects personal energy.",
    "适时 = timely.",
    "Mindset"
  ],
  [
    "zh-b1-18",
    "这本传记客观地呈现了科学家长达四十年的探索。",
    "呈现",
    "Zhè běn zhuànjì kèguān de chéngxiàn le kēxuéjiā chángdá sìshí nián de tànsuǒ.",
    "This biography objectively portrays a scientist’s forty-year quest.",
    "长达 = lasting as long as.",
    "Books"
  ],
  [
    "zh-b1-19",
    "数据一旦失去上下文，就很容易让人产生误判。",
    "误判",
    "Shùjù yídàn shīqù shàngxiàwén, jiù hěn róngyì ràng rén chǎnshēng wùpàn.",
    "Once data loses context, it easily leads to misjudgment.",
    "上下文 = context.",
    "Tech"
  ],
  [
    "zh-b1-20",
    "许多百年老店正尝试通过短视频吸引年轻顾客。",
    "尝试",
    "Xǔduō bǎinián lǎodiàn zhèng chángshì tōngguò duǎnshìpín xīyǐn niánqīng gùkè.",
    "Many century-old shops now try short video to draw young diners.",
    "短视频 = short video.",
    "Media"
  ],
  [
    "zh-b1-21",
    "我们在预算有限的情况下，依然保住了核心功能。",
    "核心功能",
    "Wǒmen zài yùsuàn yǒuxiàn de qíngkuàng xià, yīrán bǎozhù le héxīn gōngnéng.",
    "Even on a tight budget, we preserved the core features.",
    "在……的情况下.",
    "Work"
  ],
  [
    "zh-b1-22",
    "读完这篇深度报道，我对新能源产业链有了新认识。",
    "产业链",
    "Dúwán zhè piān shēndù bàodào, wǒ duì xīnnéngyuán chǎnyèliàn yǒu le xīn rènshi.",
    "After reading this in-depth report I gained fresh insight into the EV supply chain.",
    "深度报道 = deep-dive.",
    "Economy"
  ],
  [
    "zh-b1-23",
    "与其焦虑未来的不确定性，不如把眼前的小事做好。",
    "不确定性",
    "Yǔqí jiāolǜ wèilái de búquèdìngxìng, bùrú bǎ yǎnqián de xiǎoshì zuòhǎo.",
    "Instead of stressing over uncertainty, do the task in front of you well.",
    "焦虑 = anxious.",
    "Mindset"
  ],
  [
    "zh-b1-24",
    "这个实验的结果出乎所有研究人员的意料。",
    "出乎",
    "Zhège shíyàn de jiéguǒ chūhū suǒyǒu yánjiū rényuán de yìliào.",
    "The experiment’s outcome surprised every researcher.",
    "出乎……意料.",
    "Science"
  ],
  [
    "zh-b1-25",
    "合理的饮食搭配比单纯节食更容易长期坚持。",
    "搭配",
    "Hélǐ de yǐnshí dāpèi bǐ dānchún jiéshí gèng róngyì chángqī jiānchí.",
    "Balanced nutrition beats strict dieting for long-term consistency.",
    "单纯 = merely.",
    "Health"
  ],
  [
    "zh-b1-26",
    "博物馆通过沉浸式光影展让古老文物“活”了起来。",
    "沉浸式",
    "Bówùguǎn tōngguò chénjìnshì guāngyǐngzhǎn ràng gǔlǎo wénwù “huó” le qǐlái.",
    "The museum brought relics to life via an immersive light show.",
    "活了起来.",
    "Culture"
  ],
  [
    "zh-b1-27",
    "请大家在发言前先理清逻辑，尽量言简意赅。",
    "言简意赅",
    "Qǐng dàjiā zài fāyán qián xiān lǐqīng luójí, jǐnliàng yánjiǎnyìgāi.",
    "Before speaking, sort your logic and keep it concise.",
    "言简意赅 idiom.",
    "Work"
  ],
  [
    "zh-b1-28",
    "随着高铁网络不断加密，周末跨城旅游成了常态。",
    "常态",
    "Suízhe gāotiě wǎngluò bùduàn jiāmì, zhōumò kuàchéng lǚyóu chéng le chángtài.",
    "As high-speed rail expands, weekend intercity trips became normal.",
    "常态 = the norm.",
    "Travel"
  ],
  [
    "zh-b1-29",
    "无论市场如何波动，坚持长期价值投资总更稳妥。",
    "稳妥",
    "Wúlùn shìchǎng rúhé bōdòng, jiānchí chángqī jiàzhí tóuzī zǒng gèng wěntuǒ.",
    "However markets swing, long-term value investing stays steadier.",
    "波动 = fluctuate.",
    "Finance"
  ],
  [
    "zh-b1-30",
    "孩子好奇心的培养往往始于大人耐心倾听每个提问。",
    "倾听",
    "Háizi hàoqíxīn de péiyǎng wǎngwǎng shǐ yú dàrén nàixīn qīngtīng měi gè tíwèn.",
    "Nurturing curiosity often starts with adults patiently hearing every question.",
    "始于 = begins with.",
    "Education"
  ],
  [
    "zh-b1-31",
    "这款翻译软件在处理口语习惯表达时还有提升空间。",
    "提升空间",
    "Zhè kuǎn fānyì ruǎnjiàn zài chǔlǐ kǒuyǔ xíguàn biǎodá shí hái yǒu tíshēng kōngjiān.",
    "This translator still has room to improve on colloquial idioms.",
    "款 classifies apps/products.",
    "Tech"
  ],
  [
    "zh-b1-32",
    "我们在设计问卷时特意避开了带有引导性的问题。",
    "引导性",
    "Wǒmen zài shèjì wènjuàn shí tèyì bìkāi le dài yǒu yǐndǎoxìng de wèntí.",
    "Designing the survey, we intentionally avoided leading questions.",
    "避开 = avoid.",
    "Work"
  ],
  [
    "zh-b1-33",
    "城市夜跑团既帮助大家锻炼身体，也拉近了邻里关系。",
    "拉近",
    "Chéngshì yèpǎotuán jì bāngzhù dàjiā duànliàn shēntǐ, yě lājìn le línlǐ guānxì.",
    "City night-run clubs both boost fitness and bring neighbors closer.",
    "拉近关系 = tighten ties.",
    "City"
  ],
  [
    "zh-b1-34",
    "从长远来看，在教育和健康上的投入回报率最高。",
    "回报率",
    "Cóng chángyuǎn lái kàn, zài jiàoyù hé jiànkāng shàng de tóurù huíbàolǜ zuì gāo.",
    "In the long run, investing in education and health pays the highest return.",
    "从长远来看.",
    "Finance"
  ],
  [
    "zh-b1-35",
    "她不仅精通两种外语，还对跨文化谈判颇有研究。",
    "颇有研究",
    "Tā bùjǐn jīngtōng liǎng zhǒng wàiyǔ, hái duì kuàwénhuà tánpàn pō yǒu yánjiū.",
    "She is fluent in two foreign languages and well versed in cross-cultural negotiation.",
    "颇 = quite/considerably.",
    "Work"
  ],
  [
    "zh-b1-36",
    "面对海量的信息，筛选可靠来源成了一种必备能力。",
    "筛选",
    "Miànduì hǎiliàng de xìnxī, shāixuǎn kěkào láiyuán chéng le yì zhǒng bìbèi nénglì.",
    "Facing massive info flows, vetting reliable sources is essential.",
    "筛选 = filter/screen.",
    "Media"
  ],
  [
    "zh-b1-37",
    "这份合同的违约条款写得有些含糊，需要律师审核。",
    "含糊",
    "Zhè fèn hétong de wéiyuē tiáokuǎn xiě de yǒuxiē hánhu, xūyào lǜshī shěnhé.",
    "The breach clause in this contract is vague; a lawyer should review it.",
    "含糊 = ambiguous.",
    "Law"
  ],
  [
    "zh-b1-38",
    "他在公开演讲中坦言，失败教会他的远比成功多。",
    "坦言",
    "Tā zài gōngkāi yǎnjiǎng zhōng tǎnyán, shībài jiāohuì tā de yuǎn bǐ chénggōng duō.",
    "He admitted candidly in a public talk that failure taught him far more than success.",
    "坦言 = candidly say.",
    "Society"
  ],
  [
    "zh-b1-39",
    "为了减少塑料污染，这家连锁咖啡馆全面启用了纸吸管。",
    "启用",
    "Wèile jiǎnshǎo sùliào wūrǎn, zhè jiā liánsuǒ kāfēiguǎn quánmiàn qǐyòng le zhǐ xīguǎn.",
    "To cut plastic waste, the coffee chain rolled out paper straws across all stores.",
    "启用 = put into use.",
    "Environment"
  ],
  [
    "zh-b1-40",
    "每个人处理压力的方式不同，关键是找到适合自己的出口。",
    "出口",
    "Měi gè rén chǔlǐ yālì de fāngshì bùtóng, guānjiàn shì zhǎodào shìhé zìjǐ de chūkǒu.",
    "Everyone handles stress differently; the key is finding your own outlet.",
    "出口 = outlet/exit.",
    "Mindset"
  ],
  [
    "zh-b1-41",
    "这次合作之所以顺利，是因为双方一开始就明确了分工。",
    "分工",
    "Zhè cì hézuò zhī suǒyǐ shùnlì, shì yīnwèi shuāngfāng yì kāishǐ jiù míngquè le fēngōng.",
    "This collaboration ran smoothly because roles were clear from day one.",
    "之所以……是因为.",
    "Work"
  ],
  [
    "zh-b1-42",
    "传统手工艺品若不融入现代生活，就很难留住年轻一代。",
    "融入",
    "Chuántǒng shǒugōngyìpǐn ruò bù róngrù xiàndài shēnghuó, jiù hěn nán liúzhù niánqīng yídài.",
    "Unless traditional crafts fit modern life, it is hard to retain younger generations.",
    "若 = if (formal).",
    "Culture"
  ],
  [
    "zh-b1-43",
    "我喜欢把大目标拆解成一个个每周都能完成的小任务。",
    "拆解",
    "Wǒ xǐhuan bǎ dà mùbiāo chāijiě chéng yígè gè měi zhōu dōu néng wánchéng de xiǎo rènwu.",
    "I like breaking big goals into weekly bite-sized tasks.",
    "拆解 = decompose.",
    "Productivity"
  ],
  [
    "zh-b1-44",
    "很多看似突如其来的成功，背后其实是多年的默默积累。",
    "积累",
    "Hěn duō kànsì tūrúqílái de chénggōng, bèihòu qíshí shì duōnián de mòmò jīlěi.",
    "Many seemingly overnight successes rest on years of quiet compounding.",
    "看似 = seemingly.",
    "Mindset"
  ],
  [
    "zh-b1-45",
    "人工智能确实提升了效率，但人类独有的同理心难以替代。",
    "同理心",
    "Réngōng zhìnéng quèshí tíshēng le xiàolǜ, dàn rénlèi dúyǒu de tónglǐxīn nányǐ tìdài.",
    "AI certainly boosts efficiency, yet uniquely human empathy is hard to replace.",
    "同理心 = empathy.",
    "Tech"
  ],
  [
    "zh-b1-46",
    "这家社区食堂物美价廉，深受周边上班族和老人欢迎。",
    "物美价廉",
    "Zhè jiā shèqū shítáng wùměijiàlián, shēnshòu zhōubiān shàngbānzú hé lǎorén huānyíng.",
    "This community canteen offers great quality at fair prices for workers and seniors alike.",
    "物美价廉 idiom.",
    "City"
  ],
  [
    "zh-b1-47",
    "在异国他乡旅行时，一句简单的当地问候就能赢得善意。",
    "善意",
    "Zài yìguó tāxiāng lǚxíng shí, yí jù jiǎndān de dāngdì wènhòu jiù néng yíngdé shànyì.",
    "When traveling abroad, one simple local greeting wins instant goodwill.",
    "善意 = goodwill.",
    "Travel"
  ],
  [
    "zh-b1-48",
    "科学减重的核心是保持适度的热量缺口与充足蛋白质。",
    "热量缺口",
    "Kēxué jiǎnzhòng de héxīn shì bǎochí shìdù de rèliàng quēkǒu yǔ chōngzú dànbáizhì.",
    "Smart weight loss centers on a moderate calorie deficit and ample protein.",
    "充足 = ample.",
    "Health"
  ],
  [
    "zh-b1-49",
    "每当感到迷茫，我就会重新翻看几年前写下的日记。",
    "迷茫",
    "Měidāng gǎndào mímáng, wǒ jiù huì chóngxīn fānkàn jǐ nián qián xiěxià de rìjì.",
    "Whenever I feel lost, I flip back through journals from years ago.",
    "每当 = whenever.",
    "Mindset"
  ],
  [
    "zh-b1-50",
    "这座古老的桥梁经历了数百年风雨，依然稳稳横跨江面。",
    "横跨",
    "Zhè zuò gǔlǎo de qiáoliáng jīnglì le shùbǎinián fēngyǔ, yīrán wěnwěn héngkuà jiāngmiàn.",
    "This ancient bridge weathered centuries and still spans the river steadily.",
    "历经/经历.",
    "History"
  ],
  [
    "zh-b1-51",
    "如果能提前建立应急基金，遇到突发开支就不会慌乱。",
    "应急基金",
    "Rúguǒ néng tíqián jiànlì yìngjí jījīn, yùdào tūfā kāizhī jiù búhuì huāngluàn.",
    "Building an emergency fund keeps surprise expenses from causing panic.",
    "慌乱 = flustered.",
    "Finance"
  ],
  [
    "zh-b1-52",
    "讨论陷入僵局时，先暂停十分钟往往比硬吵更有效。",
    "陷入僵局",
    "Tǎolùn xiànrù jiāngjú shí, xiān zàntíng shí fēnzhōng wǎngwǎng bǐ yìng chǎo gèng yǒuxiào.",
    "When talks hit an impasse, a ten-minute pause beats forcing an argument.",
    "僵局 = deadlock.",
    "Work"
  ],
  [
    "zh-b1-53",
    "这位老师总能用生活中的小例子讲透抽象的物理概念。",
    "抽象",
    "Zhè wèi lǎoshī zǒng néng yòng shēnghuó zhōng de xiǎo lìzi jiǎngtòu chōuxiàng de wùlǐ gàiniàn.",
    "This teacher always illuminates abstract physics using everyday examples.",
    "讲透 = explain thoroughly.",
    "Education"
  ],
  [
    "zh-b1-54",
    "城市绿道不仅改善了生态环境，也为市民提供了慢行空间。",
    "慢行空间",
    "Chéngshì lǜdào bùjǐn gǎishàn le shēngtài huánjìng, yě wèi shìmín tígōng le mànxíng kōngjiān.",
    "Urban greenways improve ecology and give residents slow-mobility space.",
    "生态 = ecology.",
    "Environment"
  ],
  [
    "zh-b1-55",
    "在团队复盘时，重点应该放在改进流程而不是追究责任。",
    "复盘",
    "Zài tuánduì fùpán shí, zhòngdiǎn yīnggāi fàngzài gǎijìn liúchéng ér búshì zhuījiū zérèn.",
    "During team retrospectives, focus on improving processes rather than assigning blame.",
    "复盘 = postmortem review.",
    "Work"
  ],
  [
    "zh-b1-56",
    "这本书从经济学视角解释了许多看似反直觉的日常现象。",
    "反直觉",
    "Zhè běn shū cóng jīngjìxué shìjiǎo jiěshì le xǔduō kànsì fǎnzhíjué de rìcháng xiànxiàng.",
    "This book explains many counterintuitive everyday habits through economics.",
    "视角 = perspective.",
    "Books"
  ],
  [
    "zh-b1-57",
    "随着可再生能源成本下降，太阳能和风电正加速普及。",
    "普及",
    "Suízhe kězàishēng néngyuán chéngběn xiàjiàng, tàiyángnéng hé fēngdiàn zhèng jiāsù pǔjí.",
    "As renewable costs drop, solar and wind are rapidly going mainstream.",
    "普及 = popularize.",
    "Environment"
  ],
  [
    "zh-b1-58",
    "适度的留白不仅适用于国画，也适用于忙碌的生活节奏。",
    "留白",
    "Shìdù de liúbái bùjǐn shìyòng yú guóhuà, yě shìyòng yú mánglù de shēnghuó jiézòu.",
    "Intentional whitespace suits ink painting and busy life rhythms alike.",
    "留白 = negative space.",
    "Culture"
  ],
  [
    "zh-b1-59",
    "他拒绝了高薪挖角，选择留下来陪伴团队把产品做完。",
    "挖角",
    "Tā jùjué le gāoxīn wājiǎo, xuǎnzé liú xiàlái péibàn tuánduì bǎ chǎnpǐn zuòwán.",
    "He turned down a lucrative poaching offer to finish the product with his team.",
    "挖角 = poach talent.",
    "Work"
  ],
  [
    "zh-b1-60",
    "学会区分“重要”和“紧急”，是高效时间管理的第一步。",
    "区分",
    "Xuéhuì qūfēn “zhòngyào” hé “jǐnjí”, shì gāoxiào shíjiān guǎnlǐ de dì-yī bù.",
    "Distinguishing important from urgent is step one of time management.",
    "高效 = high-efficiency.",
    "Productivity"
  ],
  [
    "zh-b1-61",
    "尽管语言和饮食习惯各异，世界各地的人们对家庭的爱却相通。",
    "相通",
    "Jǐnguǎn yǔyán hé yǐnshí xíguàn gèyì, shìjiè gèdì de rénmen duì jiātíng de ài què xiāngtōng.",
    "Though languages and diets differ, love for family connects people everywhere.",
    "相通 = resonate/interconnect.",
    "Culture"
  ],
  [
    "zh-b1-62",
    "为了提升用户体验，设计师连续两周都在观察真实用户操作。",
    "观察",
    "Wèile tíshēng yònghù tǐyàn, shèjìshī liánxù liǎng zhōu dōu zài guānchá zhēnshí yònghù cāozuò.",
    "To refine UX, the designer observed real users for two straight weeks.",
    "连续 = consecutively.",
    "Work"
  ],
  [
    "zh-b1-63",
    "这场跨界音乐会将古典弦乐与电子节拍巧妙地融合在了一起。",
    "融合",
    "Zhè chǎng kuàjiè yīnyuèhuì jiāng gǔdiǎn xiányuè yǔ diànzǐ jiépāi qiǎomiào de rónghé zài le yìqǐ.",
    "This crossover concert deftly fused classical strings with electronic beats.",
    "跨界 = cross-genre.",
    "Culture"
  ],
  [
    "zh-b1-64",
    "当你真正投入一件热爱的事业时，时间总会过得飞快。",
    "投入",
    "Dāng nǐ zhēnzhèng tóurù yí jiàn rè’ài de shìyè shí, shíjiān zǒng huì guò de fēikuài.",
    "When you truly invest yourself in a craft you love, time flies.",
    "投入 = throw oneself into.",
    "Mindset"
  ],
  [
    "zh-b1-65",
    "这项新政策旨在鼓励中小企业加大研发与创新投入。",
    "旨在",
    "Zhè xiàng xīn zhèngcè zhǐzài gǔlì zhōngxiǎo qǐyè jiādà yánfā yǔ chuàngxīn tóurù.",
    "The new policy aims to encourage SMEs to invest more in R&D.",
    "旨在 = aims to.",
    "Economy"
  ],
  [
    "zh-b1-66",
    "我们在决策时容易高估短期收益，却低估了长期复利。",
    "复利",
    "Wǒmen zài juécè shí róngyì gāogū duǎnqī shōuyì, què dīgū le chángqī fùlì.",
    "In decisions we often overestimate short-term gains and underestimate compounding.",
    "高估 / 低估.",
    "Finance"
  ],
  [
    "zh-b1-67",
    "保持好奇心并不需要走遍世界，留心身边的小变化就够了。",
    "留心",
    "Bǎochí hàoqíxīn bìng bù xūyào zǒubiàn shìjiè, liúxīn shēnbiān de xiǎo biànhuà jiù gòu le.",
    "Curiosity does not require circling the globe; notice tiny shifts nearby.",
    "留心 = pay heed to.",
    "Mindset"
  ],
  [
    "zh-b1-68",
    "这位作家用细腻平实的笔触记录了普通家庭的悲欢离合。",
    "悲欢离合",
    "Zhè wèi zuòjiā yòng xìnì píngshí de bǐchù jìlù le pǔtōng jiātíng de bēihuānlíhé.",
    "With tender, grounded prose the author chronicled an ordinary family’s joys and sorrows.",
    "悲欢离合 idiom.",
    "Books"
  ],
  [
    "zh-b1-69",
    "与其等待所谓的完美时机，不如先迈出虽然笨拙的第一步。",
    "迈出",
    "Yǔqí děngdài suǒwèi de wánměi shíjī, bùrú xiān màichū suīrán bènzhuō de dì-yī bù.",
    "Rather than waiting for the “perfect” moment, take an imperfect first step.",
    "所谓的 = so-called.",
    "Mindset"
  ],
  [
    "zh-b1-70",
    "经过系统性培训，新员工已经能够独立应对复杂客户咨询。",
    "独立",
    "Jīngguò xìtǒngxìng péixùn, xīn yuángōng yǐjīng nénggòu dúlì yìngduì fùzá kèhù zīxún.",
    "After structured training, new hires can handle complex client inquiries solo.",
    "应对 = deal with.",
    "Work"
  ],
  [
    "zh-b1-71",
    "这座海滨小镇靠着生态渔业和精品民宿成功实现了转型。",
    "转型",
    "Zhè zuò hǎibīn xiǎozhèn kàozhe shēngtài yúyè hé jīngpǐn mínsù chénggōng shíxiàn le zhuǎnxíng.",
    "This coastal town successfully pivoted via sustainable fishing and boutique inns.",
    "转型 = transform.",
    "Economy"
  ],
  [
    "zh-b1-72",
    "读书最大的好处之一，就是能低成本地借用他人的一生经验。",
    "低成本",
    "Dúshū zuì dà de hǎochu zhī yī, jiùshì néng dī chéngběn de jièyòng tārén de yìshēng jīngyàn.",
    "One great perk of reading is borrowing a lifetime of wisdom cheaply.",
    "……之一.",
    "Books"
  ],
  [
    "zh-b1-73",
    "在快节奏的现代社会，能静下心来好好吃一顿饭也很珍贵。",
    "快节奏",
    "Zài kuài jiézòu de xiàndài shèhuì, néng jìngxiàxīn lái hǎohǎo chī yí dùn fàn yě hěn zhēnguì.",
    "In fast-paced modern life, slowing down to savor a meal is precious.",
    "顿 classifies meals.",
    "Lifestyle"
  ],
  [
    "zh-b1-74",
    "他的建议虽然听起来有些刺耳，但细想之下其实很有道理。",
    "刺耳",
    "Tā de jiànyì suīrán tīng qǐlái yǒuxiē cì’ěr, dàn xìxiǎng zhīxià qíshí hěn yǒu dàolǐ.",
    "His advice sounded harsh at first, yet makes real sense upon reflection.",
    "细想之下.",
    "Social"
  ],
  [
    "zh-b1-75",
    "为了保护古建筑原貌，修缮工程坚持采用传统材料与工艺。",
    "修缮",
    "Wèile bǎohù gǔ jiànzhù yuánmào, xiūshàn gōngchéng jiānchí cǎiyòng chuántǒng cáiliào yǔ gōngyì.",
    "To preserve historic authenticity, restoration used traditional materials and craft.",
    "修缮 = restore/repair.",
    "Culture"
  ],
  [
    "zh-b1-76",
    "很多纠纷其实源于信息不透明，及时的解释就能化解大半。",
    "化解",
    "Hěn duō jiūfēn qíshí yuányú xìnxī bù tòumíng, jíshí de jiěshì jiù néng huàjiě dàbàn.",
    "Many disputes stem from opaque info; timely clarity resolves most of them.",
    "源于 = stem from.",
    "Social"
  ],
  [
    "zh-b1-77",
    "学会用书面方式整理想法，能显著提升思考的严密程度。",
    "严密",
    "Xuéhuì yòng shūmiàn fāngshì zhěnglǐ xiǎngfǎ, néng xiǎnzhù tíshēng sīkǎo de yánmì chéngdù.",
    "Writing thoughts down markedly sharpens rigor of thinking.",
    "显著 = significantly.",
    "Study"
  ],
  [
    "zh-b1-78",
    "这家医院推出了线上复诊和送药上门服务，方便了不少患者。",
    "复诊",
    "Zhè jiā yīyuàn tuīchū le xiànshàng fùzhěn hé sòngyào shàngmén fúwù, fāngbiàn le bùshǎo huànzhě.",
    "This hospital launched online follow-ups and home medicine delivery.",
    "推出 = launch.",
    "Health"
  ],
  [
    "zh-b1-79",
    "人们往往记得你在困难时伸出援手，而不仅是你顺境时的笑脸。",
    "伸出援手",
    "Rénmen wǎngwǎng jìde nǐ zài kùnnan shí shēnchū yuánshǒu, ér bùjǐn shì nǐ shùnjìng shí de xiàoliǎn.",
    "People remember when you lent a hand in hard times, not just smiles in easy ones.",
    "援手 = helping hand.",
    "Social"
  ],
  [
    "zh-b1-80",
    "定期梳理自己的财务状况，有助于及时发现不必要的隐性订阅。",
    "隐性",
    "Dìngqī shūlǐ zìjǐ de cáiwù zhuàngkuàng, yǒuzhù yú jíshí fāxiàn bù bìyào de yǐnxìng dìngyuè.",
    "Reviewing finances regularly catches sneaky unused subscriptions early.",
    "隐性 = hidden.",
    "Finance"
  ],
  [
    "zh-b1-81",
    "从模仿优秀作品开始，是每个创作者走向原创的必经之路。",
    "必经之路",
    "Cóng mófǎng yōuxiù zuòpǐn kāishǐ, shì měi gè chuàngzuòzhě zǒuxiàng yuánchuàng de bìjīng zhī lù.",
    "Studying great work is the natural road every creator walks toward originality.",
    "必经之路 idiom.",
    "Art"
  ],
  [
    "zh-b1-82",
    "虽然观点不同，但彼此尊重、就事论事才是成熟的讨论方式。",
    "就事论事",
    "Suīrán guāndiǎn bùtóng, dàn bǐcǐ zūnzhòng, jiùshìlùnshì cái shì chéngshú de tǎolùn fāngshì.",
    "Despite differing views, mutual respect focusing on facts marks mature debate.",
    "就事论事 idiom.",
    "Social"
  ],
  [
    "zh-b1-83",
    "随着天气系统变化，今年夏季的极端高温日数明显多于往年。",
    "极端",
    "Suízhe tiānqì xìtǒng biànhuà, jīnnián xiàjì de jíduān gāowēn rìshù míngxiǎn duōyú wǎngnián.",
    "With shifting weather patterns, extreme heat days topped prior years.",
    "极端 = extreme.",
    "Environment"
  ],
  [
    "zh-b1-84",
    "我们习惯用结果评价自己，却常常忽略了过程里的成长。",
    "忽略",
    "Wǒmen xíguàn yòng jiéguǒ píngjià zìjǐ, què chángcháng hūlüè le guòchéng lǐ de chéngzhǎng.",
    "We tend to judge ourselves by outcomes while overlooking growth along the way.",
    "忽略 = overlook.",
    "Mindset"
  ],
  [
    "zh-b1-85",
    "这趟乡村调研让我们亲眼看到了产业振兴带来的真实改变。",
    "振兴",
    "Zhè tàng xiāngcūn diàoyán ràng wǒmen qīnyǎn kàndào le chǎnyè zhènxīng dàilái de zhēnshí biànhuà.",
    "This rural field trip showed firsthand the changes sparked by industry revival.",
    "趟 classifies trips.",
    "Economy"
  ],
  [
    "zh-b1-86",
    "优质的公共空间应当兼顾儿童玩耍、年轻人社交与老人休憩。",
    "兼顾",
    "Yōuzhì de gōnggòng kōngjiān yīngdāng jiāngù értóng wánshuǎ, niánqīngrén shèjiāo yǔ lǎorén xiūqì.",
    "Quality public space balances kids’ play, youth socializing, and senior rest.",
    "兼顾 = balance both/all.",
    "City"
  ],
  [
    "zh-b1-87",
    "哪怕只有十五分钟，每天固定朗读也能让语感稳步增强。",
    "语感",
    "Nǎpà zhǐyǒu shíwǔ fēnzhōng, měitiān gùdìng lǎngdú yě néng ràng yǔgǎn wěnbù zēngqiáng.",
    "Even fifteen minutes of daily reading aloud steadily sharpens language feel.",
    "语感 = Sprachgefühl.",
    "Study"
  ],
  [
    "zh-b1-88",
    "当我们把注意力从外界比较收回到自身，焦虑自然会减轻。",
    "减轻",
    "Dāng wǒmen bǎ zhùyìlì cóng wàijiè bǐjiào shōuhuí dào zìshēn, jiāolǜ zìrán huì jiǎnqīng.",
    "When attention shifts from outward comparison back inward, anxiety eases.",
    "收回 = pull back.",
    "Mindset"
  ],
  [
    "zh-b1-89",
    "这款产品的成功之处在于，它精准解决了用户的隐性痛点。",
    "痛点",
    "Zhè kuǎn chǎnpǐn de chénggōng zhī chù zàiyú, tā jīngzhǔn jiějué le yònghù de yǐnxìng tòngdiǎn.",
    "This product succeeds by pinpointing users’ unspoken pain points.",
    "痛点 = pain point.",
    "Tech"
  ],
  [
    "zh-b1-90",
    "真正的自由往往建立在自律和清醒的自我认知之上。",
    "自律",
    "Zhēnzhèng de zìyóu wǎngwǎng jiànlì zài zìlǜ hé qīngxǐng de zìwǒ rènzhī zhī shàng.",
    "True freedom rests on self-discipline and clear self-awareness.",
    "建立在……之上.",
    "Mindset"
  ],
  [
    "zh-b1-91",
    "我们在设计路线时特意错开了热门景点的客流高峰。",
    "错开",
    "Wǒmen zài shèjì lùxiàn shí tèyì cuòkāi le rèmén jǐngdiǎn de kèliú gāofēng.",
    "Planning the route, we intentionally staggered past peak crowds.",
    "错开 = stagger.",
    "Travel"
  ],
  [
    "zh-b1-92",
    "老房子改造既保留了斑驳的红砖墙，又引入了明亮的采光。",
    "采光",
    "Lǎo fángzi gǎizào jì bǎoliú le bānbó de hóngzhuānqiáng, yòu yǐnrù le míngliàng de cǎiguāng.",
    "The remodel kept weathered brick walls while bringing in bright daylight.",
    "采光 = natural lighting.",
    "Architecture"
  ],
  [
    "zh-b1-93",
    "如果你只看标题就急着转发，很容易在无意中传播不实信息。",
    "不实信息",
    "Rúguǒ nǐ zhǐ kàn biāotí jiù jízhe zhuǎnfā, hěn róngyì zài wúyì zhōng chuánbō bùshí xìnxī.",
    "Reposting off headlines alone easily spreads misinformation unintentionally.",
    "无意中.",
    "Media"
  ],
  [
    "zh-b1-94",
    "这场讲座最大的收获，是让我意识到提问比给出答案更难。",
    "意识到",
    "Zhè chǎng jiǎngzuò zuì dà de shōuhuò, shì ràng wǒ yìshídào tíwèn bǐ gěichū dá’àn gèng nán.",
    "My biggest takeaway from the talk: asking sharp questions is harder than answering.",
    "收获 = takeaway.",
    "Education"
  ],
  [
    "zh-b1-95",
    "在团队里建立心理安全感，大家才敢坦率提出不同意见。",
    "心理安全感",
    "Zài tuánduì lǐ jiànlì xīnlǐ ānquángǎn, dàjiā cái gǎn tǎnshuài tíchū bùtóng yìjiàn.",
    "Psychological safety lets teammates voice dissenting ideas candidly.",
    "坦率 = frank.",
    "Work"
  ],
  [
    "zh-b1-96",
    "随着远程协作工具成熟，跨时区团队的沟通成本大幅降低。",
    "大幅降低",
    "Suízhe yuǎnchéng xiézuò gōngjù chéngshú, kuà shíqū tuánduì de gōutōng chéngběn dàfú jiàngdī.",
    "Mature remote tools sharply cut friction across time zones.",
    "大幅 = sharply.",
    "Tech"
  ],
  [
    "zh-b1-97",
    "他习惯在每周日晚花二十分钟回顾上周进展并安排下周重点。",
    "回顾",
    "Tā xíguàn zài měi zhōurì wǎn huā èrshí fēnzhōng huígù shàng zhōu jìnzhǎn bìng ānpái xià zhōu zhòngdiǎn.",
    "Every Sunday night he spends 20 minutes reviewing progress and mapping the week.",
    "进展 = progress.",
    "Productivity"
  ],
  [
    "zh-b1-98",
    "相比起宏大的口号，切实可行的细微改善更能赢得信任。",
    "切实可行",
    "Xiāngbǐ qǐ hóngdà de kǒuhào, qièshí kěxíng de xìwēi gǎishàn gèng néng yíngdé xìnrèn.",
    "Compared to grand slogans, practical small improvements win more trust.",
    "相比起.",
    "Society"
  ],
  [
    "zh-b1-99",
    "这条山脊线虽然徒步强度不小，但登顶后的视野绝对震撼。",
    "震撼",
    "Zhè tiáo shānjǐxiàn suīrán túbù qiángdù bù xiǎo, dàn dēngdǐng hòu de shìyě juéduì zhènhàn.",
    "This ridge hike is demanding, yet the summit vista is jaw-dropping.",
    "视野 = field of view.",
    "Travel"
  ],
  [
    "zh-b1-100",
    "真正值得珍藏的旅行记忆，往往藏在迷路后偶遇的那家小店里。",
    "珍藏",
    "Zhēnzhèng zhídé zhēncáng de lǚxíng jìyì, wǎngwǎng cáng zài mílù hòu ǒuyù de nà jiā xiǎodiàn lǐ.",
    "The travel memories worth treasuring often hide in a shop stumbled on while lost.",
    "珍藏 = cherish/keep.",
    "Travel"
  ],
  [
    "zh-b1-101",
    "只要愿意保持耐心，时间的复利迟早会给出慷慨的回报。",
    "慷慨",
    "Zhǐyào yuànyì bǎochí nàixīn, shíjiān de fùlì chízǎo huì gěichū kāngkǎi de huíbào.",
    "Stay patient and time’s compounding eventually pays generously.",
    "慷慨 = generous.",
    "Mindset"
  ],
  [
    "zh-b1-102",
    "每一次认真倾听，都是对说话者最温柔而有力的尊重。",
    "有力",
    "Měi yí cì rènzhēn qīngtīng, dōu shì duì shuōhuàzhě zuì wēnróu ér yǒulì de zūnzhòng.",
    "Every attentive listen is gentle yet powerful respect for the speaker.",
    "而 = yet/and.",
    "Social"
  ],
  [
    "zh-b1-103",
    "他把多年的临床经验整理成通俗易懂的科普文章分享给大众。",
    "通俗易懂",
    "Tā bǎ duōnián de línchuáng jīngyàn zhěnglǐ chéng tōngsú yìdǒng de kēpǔ wénzhāng fēnxiǎng gěi dàzhòng.",
    "He distilled years of clinical work into clear public-health essays.",
    "通俗易懂 = accessible.",
    "Health"
  ],
  [
    "zh-b1-104",
    "当技术变得越来越强大，人文关怀与伦理思考就显得愈发珍贵。",
    "愈发",
    "Dāng jìshù biàn de yuèláiyuè qiángdà, rénwén guānhuái yǔ lúnlǐ sīkǎo jiù xiǎnde yùfā zhēnguì.",
    "As tech grows stronger, human care and ethics matter ever more.",
    "愈发 = increasingly.",
    "Tech"
  ],
  [
    "zh-b1-105",
    "希望我们在忙碌奔波的同时，依然能保有一双发现美的眼睛。",
    "保有",
    "Xīwàng wǒmen zài mánglù bēnbō de tóngshí, yīrán néng bǎoyǒu yì shuāng fāxiàn měi de yǎnjing.",
    "Amid busy days, may we keep eyes open to beauty around us.",
    "奔波 = rush around.",
    "Lifestyle"
  ],
  [
    "zh-b1-106",
    "理解一个陌生的文化，最好先放下预设偏见，带着好奇去观察。",
    "偏见",
    "Lǐjiě yígè mòshēng de wénhuà, zuìhǎo xiān fàngxià yùshè piānjiàn, dàizhe hàoqí qù guānchá.",
    "To understand a new culture, set preconceptions aside and observe curiously.",
    "预设 = preset.",
    "Culture"
  ],
  [
    "zh-b1-107",
    "在团队遭遇低谷时，领导者稳定的情绪本身就是一剂定心丸。",
    "定心丸",
    "Zài tuánduì zāoyù dīgǔ shí, lǐngdǎozhě wěndìng de qíngxù běnshēn jiùshì yí jì dìngxīnwán.",
    "When a team hits a trough, a leader’s steady calm is a reassuring anchor.",
    "定心丸 idiom.",
    "Work"
  ],
  [
    "zh-b1-108",
    "与其苛责自己偶尔的松懈，不如学会像安慰朋友那样接纳自己。",
    "接纳",
    "Yǔqí kēzé zìjǐ ǒu’ěr de sōngxiè, bùrú xuéhuì xiàng ānwèi péngyou nàyàng jiēnà zìjǐ.",
    "Rather than scolding yourself for occasional slips, accept yourself like a friend.",
    "苛责 = criticize harshly.",
    "Mindset"
  ],
  [
    "zh-b1-109",
    "这场跨学科对话打破了专业壁垒，激发出许多意想不到的灵感。",
    "壁垒",
    "Zhè chǎng kuà xuékē duìhuà dǎpò le zhuānyè bìlěi, jīfā chū xǔduō yìxiǎngbúdào de línggǎn.",
    "This interdisciplinary dialogue broke silos and sparked fresh inspiration.",
    "壁垒 = barrier/silo.",
    "Education"
  ],
  [
    "zh-b1-110",
    "我们常以为改变需要惊天动地，其实只需每天多做对一个微小的选择。",
    "微小",
    "Wǒmen cháng yǐwéi gǎibiàn xūyào jīngtiāndòngdì, qíshí zhǐxū měitiān duō zuòduì yígè wēixiǎo de xuǎnzé.",
    "We assume change needs drama; really it takes one tiny right choice daily.",
    "惊天动地 idiom.",
    "Mindset"
  ],
  [
    "zh-b1-111",
    "从古代丝绸之路到今天的数字贸易，互联互通始终推动着文明交流。",
    "互联互通",
    "Cóng gǔdài Sīchóu zhī Lù dào jīntiān de shùzì màoyì, hùlián hùtōng shǐzhōng tuīdòng zhe wénmíng jiāoliú.",
    "From the Silk Road to digital trade, connectivity drives cultural exchange.",
    "始终 = consistently.",
    "History"
  ],
  [
    "zh-b1-112",
    "学会慢下来感受四季更替，生活本身便有了清晰的坐标与质感。",
    "质感",
    "Xuéhuì màn xiàlái gǎnshòu sìjì gēngtì, shēnghuó běnshēn biàn yǒu le qīngxī de zuòbiāo yǔ zhìgǎn.",
    "Slowing to notice the turning seasons gives life clearer bearings and texture.",
    "质感 = texture/quality.",
    "Lifestyle"
  ],
  [
    "zh-b1-113",
    "每一段看似曲折的弯路，回头看时往往都藏着意想不到的风景。",
    "曲折",
    "Měi yí duàn kànsì qūzhé de wānlù, huítóu kàn shí wǎngwǎng dōu cáng zhe yìxiǎngbúdào de fēngjǐng.",
    "Every winding detour hides unexpected scenery when you glance back.",
    "曲折 = winding.",
    "Mindset"
  ],
  [
    "zh-b1-114",
    "在合作中先学会换位思考，很多原本僵硬的立场就会软化下来。",
    "换位思考",
    "Zài hézuò zhōng xiān xuéhuì huànwèi sīkǎo, hěn duō yuánběn jiāngyìng de lìchǎng jiù huì ruǎnhuà xiàlái.",
    "Putting yourself in the other person’s shoes softens rigid stances.",
    "换位思考 idiom.",
    "Social"
  ],
  [
    "zh-b1-115",
    "科技产品最好的形态，是在你需要时默默在场，不用时毫不打扰。",
    "毫不打扰",
    "Kējì chǎnpǐn zuì hǎo de xíngtài, shì zài nǐ xūyào shí mòmò zàichǎng, búyòng shí háobù dǎrǎo.",
    "The best tech stands quietly ready when needed and vanishes when not.",
    "毫不 = not at all.",
    "Tech"
  ],
  [
    "zh-b1-116",
    "愿你既拥有脚踏实地的执行力，也保有仰望星空的浪漫与想象。",
    "脚踏实地",
    "Yuàn nǐ jì yōngyǒu jiǎotàshídì de zhíxínglì, yě bǎoyǒu yǎngwàng xīngkōng de làngmàn yǔ xiǎngxiàng.",
    "May you blend grounded execution with wonder for the stars.",
    "Classic encouraging line.",
    "Mindset"
  ],
  [
    "zh-b1-117",
    "很多时候，答案并不在远方，而在你今天认真对待的每一个当下。",
    "当下",
    "Hěn duō shíhou, dá’àn bìng bú zài yuǎnfāng, ér zài nǐ jīntiān rènzhēn duìdài de měi yígè dāngxià.",
    "Often the answer lies not afar, but in each present moment you honor today.",
    "当下 = the present.",
    "Mindset"
  ],
  [
    "zh-b1-118",
    "只有当你敢于承认自己的不懂，真正的学习才算正式开始。",
    "敢于",
    "Zhǐyǒu dāng nǐ gǎnyú chéngrèn zìjǐ de bùdǒng, zhēnzhèng de xuéxí cái suàn zhèngshì kāishǐ.",
    "Real learning begins only when you dare admit what you do not know.",
    "敢于 = dare to.",
    "Study"
  ],
  [
    "zh-b1-119",
    "在这个人人急着发声的时代，冷静思考与审慎判断尤为难得。",
    "审慎",
    "Zài zhège rénrén jízhe fāshēng de shídài, lěngjìng sīkǎo yǔ shěnshèn pànduàn yóuwéi nándé.",
    "In an era rushing to opine, calm thought and careful judgment are rare.",
    "尤为 = especially.",
    "Society"
  ],
  [
    "zh-b1-120",
    "把每一次旅行当作与世界深度对话的机会，而非匆忙的打卡清单。",
    "打卡",
    "Bǎ měi yí cì lǚxíng dàngzuò yǔ shìjiè shēndù duìhuà de jīhuì, ér fēi cōngmáng de dǎkǎ qīngdān.",
    "Treat each trip as a deep conversation with the world, not a checklist.",
    "而非 = rather than.",
    "Travel"
  ],
  [
    "zh-b1-121",
    "健康并不是没有生病，而是身心都处于一种充满弹性的平衡状态。",
    "弹性",
    "Jiànkāng bìng búshì méiyǒu shēngbìng, érshì shēnxīn dōu chǔyú yì zhǒng chōngmǎn tánxìng de pínghéng zhuàngtài.",
    "Health is not merely absence of illness, but resilient balance of mind and body.",
    "处于 = be in a state of.",
    "Health"
  ],
  [
    "zh-b1-122",
    "如果把人生比作一场长跑，找到属于自己的配速远比抢跑重要。",
    "配速",
    "Rúguǒ bǎ rénshēng bǐzuò yì chǎng chángpǎo, zhǎodào shǔyú zìjǐ de pèisù yuǎn bǐ qiǎngpǎo zhòngyào.",
    "If life is a marathon, finding your own pace beats jumping the gun.",
    "抢跑 = false start.",
    "Mindset"
  ],
  [
    "zh-b1-123",
    "只要心中怀着善意与热忱，哪怕在陌生的城市也能很快找到归属感。",
    "归属感",
    "Zhǐyào xīnzhōng huáizhe shànyì yǔ rèchén, nǎpà zài mòshēng de chéngshì yě néng hěn kuài zhǎodào guīshǔgǎn.",
    "With kindness and warmth, even an unfamiliar city soon feels like home.",
    "归属感 = belonging.",
    "Social"
  ],
  [
    "zh-b1-124",
    "不断拓宽自己的知识边界，是为了在面对复杂世界时多一份从容。",
    "从容",
    "Bùduàn tuòkuān zìjǐ de zhīshi biānjiè, shì wèile zài miànduì fùzá shìjiè shí duō yí fèn cóngróng.",
    "Broadening knowledge gives you extra poise when navigating complexity.",
    "从容 = unhurried poise.",
    "Study"
  ],
  [
    "zh-b1-125",
    "每一件值得做的事在最初都显得困难，而坚持会替你扫清一半障碍。",
    "障碍",
    "Měi yí jiàn zhídé zuò de shì zài zuìchū dōu xiǎnde kùnnan, ér jiānchí huì tì nǐ sǎoqīng yíbàn zhàng’ài.",
    "Everything worthwhile feels hard at first; persistence clears half the hurdles.",
    "扫清 = clear away.",
    "Mindset"
  ],
  [
    "zh-b1-126",
    "这份用户反馈报告揭示了几个此前被忽视的交互瓶颈。",
    "瓶颈",
    "Zhè fèn yònghù fǎnkuì bàogào jiēshì le jǐ gè cǐqián bèi hūshì de jiāohù píngjǐng.",
    "This feedback report exposed several previously overlooked UX bottlenecks.",
    "瓶颈 = bottleneck.",
    "Tech"
  ],
  [
    "zh-b1-127",
    "为了提升配送效率，站点重新规划了高峰时段的骑手路线。",
    "高峰时段",
    "Wèile tíshēng pèisòng xiàolǜ, zhàndiǎn chóngxīn guīhuà le gāofēng shíduàn de qíshǒu lùxiàn.",
    "To speed delivery, the hub replanned rider routes for peak hours.",
    "效率 = efficiency.",
    "City"
  ],
  [
    "zh-b1-128",
    "这部悬疑剧的节奏紧凑，每一集末尾都留足了悬念。",
    "悬念",
    "Zhè bù xuányíjù de jiézòu jǐncòu, měi yì jí mòwěi dōu liúzú le xuánniàn.",
    "This thriller paces tightly, leaving a cliffhanger at every episode end.",
    "紧凑 = tight/compact.",
    "Media"
  ],
  [
    "zh-b1-129",
    "他虽然话不多，但关键时刻总能一针见血地指出症结。",
    "一针见血",
    "Tā suīrán huà bù duō, dàn guānjiàn shíkè zǒng néng yìzhēnjiànxiě de zhǐchū zhēngjié.",
    "Though quiet, he always pinpoints the root issue crisply when it counts.",
    "一针见血 idiom.",
    "Work"
  ],
  [
    "zh-b1-130",
    "这家书店不仅卖书，还经常举办作家沙龙和夜间朗读会。",
    "沙龙",
    "Zhè jiā shūdiàn bùjǐn mài shū, hái jīngcháng jǔbàn zuòjiā shālóng hé yèjiān lǎngdúhuì.",
    "This bookstore hosts author salons and late-night readings besides selling books.",
    "举办 = hold an event.",
    "Culture"
  ],
  [
    "zh-b1-131",
    "在全球化背景下，理解不同市场的合规要求显得至关重要。",
    "合规",
    "Zài quánqiúhuà bèijǐng xià, lǐjiě bùtóng shìchǎng de héguī yāoqiú xiǎnde zhìguān zhòngyào.",
    "In global business, grasping local compliance rules is vital.",
    "合规 = regulatory compliance.",
    "Economy"
  ],
  [
    "zh-b1-132",
    "她习惯把灵感随手记在备忘录里，周末再统一整理成提纲。",
    "提纲",
    "Tā xíguàn bǎ línggǎn suíshǒu jì zài bèiwànglù lǐ, zhōumò zài tǒngyī zhěnglǐ chéng tígāng.",
    "She jots sparks into notes, then shapes them into an outline each weekend.",
    "提纲 = outline.",
    "Productivity"
  ],
  [
    "zh-b1-133",
    "随着电动车续航里程不断提升，里程焦虑已经明显缓解。",
    "续航里程",
    "Suízhe diàndòngchē xùháng lǐchéng bùduàn tíshēng, lǐchéng jiāolǜ yǐjīng míngxiǎn huǎnjiě.",
    "As EV driving range keeps climbing, range anxiety has noticeably eased.",
    "缓解 = alleviate.",
    "Tech"
  ],
  [
    "zh-b1-134",
    "这幅水墨画留白大胆，几笔山水就勾勒出辽阔的意境。",
    "意境",
    "Zhè fú shuǐmòhuà liúbái dàdǎn, jǐ bǐ shānshuǐ jiù gōulè chū liáokuò de yìjìng.",
    "This ink painting uses bold whitespace and sparse strokes to evoke vast mood.",
    "意境 = poetic mood.",
    "Art"
  ],
  [
    "zh-b1-135",
    "团队在上线前进行了三轮压力测试，确保系统稳如磐石。",
    "压力测试",
    "Tuánduì zài shàngxiàn qián jìnxíng le sān lún yālì cèshì, quèbǎo xìtǒng wěn rú pánshí.",
    "Before launch the team ran three stress tests to keep the system rock-solid.",
    "稳如磐石 idiom.",
    "Tech"
  ],
  [
    "zh-b1-136",
    "他决定辞掉稳定的朝九晚五工作，去创办自己的独立设计室。",
    "朝九晚五",
    "Tā juédìng cídiào wěndìng de zhāojiǔwǎnwǔ gōngzuò, qù chuàngbàn zìjǐ de dúlì shèjìshì.",
    "He quit his steady nine-to-five to launch an independent design studio.",
    "朝九晚五 idiom.",
    "Work"
  ],
  [
    "zh-b1-137",
    "每次跨国搬家都是一场断舍离，也让人看清真正珍视的东西。",
    "断舍离",
    "Měi cì kuàguó bānjiā dōu shì yì chǎng duànshělí, yě ràng rén kànqīng zhēnzhèng zhēnshì de dōngxi.",
    "Every international move forces decluttering and reveals what truly matters.",
    "断舍离 = let go/minimalism.",
    "Lifestyle"
  ],
  [
    "zh-b1-138",
    "这座港口城市融合了闽南骑楼与现代滨海公园的双重风貌。",
    "双重",
    "Zhè zuò gǎngkǒu chéngshì rónghé le Mǐnnán qílóu yǔ xiàndài bīnhǎi gōngyuán de shuāngchóng fēngmào.",
    "This port city blends southern arcades with modern waterfront parks.",
    "风貌 = character/appearance.",
    "Travel"
  ],
  [
    "zh-b1-139",
    "如果一个人从不犯错，往往说明他只在熟悉的舒适圈里打转。",
    "舒适圈",
    "Rúguǒ yígè rén cóng bù fàncuò, wǎngwǎng shuōmíng tā zhǐ zài shúxi de shūshìquān lǐ dǎzhuàn.",
    "Never making mistakes often means circling inside a comfort zone.",
    "打转 = go in circles.",
    "Mindset"
  ],
  [
    "zh-b1-140",
    "这部动画电影巧妙借用了传统皮影戏的光影造型语言。",
    "皮影戏",
    "Zhè bù dònghuà diànyǐng qiǎomiào jièyòng le chuántǒng píyǐngxì de guāngyǐng zàoxíng yǔyán.",
    "This animated film deftly borrows shadow-puppetry visual language.",
    "借用 = borrow/adapt.",
    "Culture"
  ],
  [
    "zh-b1-141",
    "长期坚持有氧运动和力量训练，能显著降低心血管疾病风险。",
    "风险",
    "Chángqī jiānchí yǒuyǎng yùndòng hé lìliàng xùnliàn, néng xiǎnzhù jiàngdī xīnxuèguǎn jíbìng fēngxiǎn.",
    "Consistent cardio plus strength training markedly lowers heart-disease risk.",
    "心血管 = cardiovascular.",
    "Health"
  ],
  [
    "zh-b1-142",
    "她在演讲中引用了一句古老谚语，立刻引发了全场的共鸣。",
    "共鸣",
    "Tā zài yǎnjiǎng zhōng yǐnyòng le yí jù gǔlǎo yànyǔ, lìkè yǐnfā le quánchǎng de gòngmíng.",
    "She cited an old proverb in her talk and sparked instant resonance.",
    "共鸣 = resonance.",
    "Social"
  ],
  [
    "zh-b1-143",
    "为了让论证更有说服力，作者补充了十余组一手田野调查数据。",
    "说服力",
    "Wèile ràng lùnzhèng gèng yǒu shuōfúlì, zuòzhě bǔchōng le shí yú zǔ yìshǒu tiányě diàochá shùjù.",
    "To bolster the argument, the author added over ten sets of field data.",
    "余 = more than.",
    "Study"
  ],
  [
    "zh-b1-144",
    "许多家长正从追求分数转向关注孩子的心理韧性与自驱力。",
    "自驱力",
    "Xǔduō jiāzhǎng zhèng cóng zhuīqiú fēnshù zhuǎnxiàng guānzhù háizi de xīnlǐ rènxìng yǔ zìqūlì.",
    "Many parents are shifting focus from grades to resilience and self-motivation.",
    "韧性 = resilience.",
    "Education"
  ],
  [
    "zh-b1-145",
    "这个开源项目凭借简洁的文档和活跃的社区迅速赢得了口碑。",
    "口碑",
    "Zhège kāiyuán xiàngmù píngjiè jiǎnjié de wéndàng hé huóyuè de shèqū xùnsù yíngdé le kǒubēi.",
    "This open-source project earned buzz via clean docs and an active community.",
    "口碑 = word-of-mouth.",
    "Tech"
  ],
  [
    "zh-b1-146",
    "冬天在老北京胡同里买一包刚炒好的糖炒栗子，暖手又暖心。",
    "暖心",
    "Dōngtiān zài lǎo Běijīng hútòng lǐ mǎi yì bāo gāng chǎohǎo de tángchǎo lìzi, nuǎnshǒu yòu nuǎnxīn.",
    "Buying fresh roasted chestnuts in a Beijing hutong warms hands and heart.",
    "糖炒栗子.",
    "Culture"
  ],
  [
    "zh-b1-147",
    "她在跨部门沟通中始终扮演着润滑剂与翻译官的双重角色。",
    "润滑剂",
    "Tā zài kuà bùmén gōutōng zhōng shǐzhōng bànyǎn zhe rùnhuájì yǔ fānyìguān de shuāngchóng juésè.",
    "Across teams she serves as both lubricant and translator.",
    "扮演角色 = play a role.",
    "Work"
  ],
  [
    "zh-b1-148",
    "面对琳琅满目的促销活动，保持理性消费需要一点克制力。",
    "琳琅满目",
    "Miànduì línlángmǎnmù de cùxiāo huódòng, bǎochí lǐxìng xiāofèi xūyào yìdiǎn kèzhìlì.",
    "Amid dazzling sales promos, rational spending takes some restraint.",
    "琳琅满目 idiom.",
    "Shopping"
  ],
  [
    "zh-b1-149",
    "这份提案最大的亮点，在于把看似对立的需求巧妙统一了起来。",
    "亮点",
    "Zhè fèn tí’àn zuì dà de liàngdiǎn, zàiyú bǎ kànsì duìlì de xūqiú qiǎomiào tǒngyī le qǐlái.",
    "The proposal’s highlight is uniting seemingly opposing needs cleanly.",
    "对立 = opposing.",
    "Work"
  ],
  [
    "zh-b1-150",
    "考古队员在遗址中发现了保存完好的彩陶残片与青铜工具。",
    "遗址",
    "Kǎogǔ duìyuán zài yízhǐ zhōng fāxiàn le bǎocún wánhǎo de cǎitáo cánpiàn yǔ qīngtóng gōngjù.",
    "Archaeologists uncovered intact painted-pottery shards and bronze tools at the site.",
    "文物/遗址.",
    "History"
  ],
  [
    "zh-b1-151",
    "虽然两地隔着几千公里，但一通视频电话就能立刻拉近距离。",
    "拉近距离",
    "Suīrán liǎng dì gé zhe jǐ qiān gōnglǐ, dàn yì tōng shìpín diànhuà jiù néng lìkè lājìn jùlí.",
    "Though thousands of miles apart, one video call instantly closes the gap.",
    "通 classifies phone calls.",
    "Social"
  ],
  [
    "zh-b1-152",
    "我们应当警惕算法推荐让人不知不觉地困在信息茧房里。",
    "信息茧房",
    "Wǒmen yīngdāng jǐngtì suànfǎ tuījiàn ràng rén bùzhībùjué de kùn zài xìnxī jiǎnfáng lǐ.",
    "We should watch out for algorithms trapping us inside echo chambers.",
    "信息茧房 = filter bubble.",
    "Tech"
  ],
  [
    "zh-b1-153",
    "这家老厂房被改造成为了集咖啡、展览与手作于一体的文创园。",
    "改造",
    "Zhè jiā lǎo chǎngfáng bèi gǎizào chéngwéi le jí kāfēi, zhǎnlǎn yǔ shǒuzuò yú yìtǐ de wénchuàngyuán.",
    "The old factory was converted into a creative park blending coffee, art, and craft.",
    "集……于一体.",
    "City"
  ],
  [
    "zh-b1-154",
    "在正式签约之前，务必逐条核对交付周期与售后服务范围。",
    "逐条",
    "Zài zhèngshì qiānyuē zhīqián, wùbì zhútiáo héduì jiāofù zhōuqī yǔ shòuhòu fúwù fànwéi.",
    "Before signing, verify delivery timeline and after-sales scope line by line.",
    "务必 = be sure to.",
    "Work"
  ],
  [
    "zh-b1-155",
    "这位摄影师耗时五年走遍西南山村，记录下逐渐消失的廊桥。",
    "耗时",
    "Zhè wèi shèyǐngshī hàoshí wǔ nián zǒubiàn xīnán shāncūn, jìlù xià zhújiàn xiāoshī de lángqiáo.",
    "The photographer spent five years documenting vanishing covered bridges in the southwest.",
    "耗时 = take time.",
    "Art"
  ],
  [
    "zh-b1-156",
    "如果说阅读拓宽了人生的宽度，那么深度思考则决定了它的厚度。",
    "深度思考",
    "Rúguǒ shuō yuèdú tuòkuān le rénshēng de kuāndù, nàme shēndù sīkǎo zé juédìng le tā de hòudù.",
    "If reading widens life, deep reflection determines its depth.",
    "则 = whereas/then.",
    "Books"
  ],
  [
    "zh-b1-157",
    "他们在辩论赛中条理清晰、层层递进，最终赢得了评委一致认可。",
    "层层递进",
    "Tāmen zài biànlùnsài zhōng tiáolǐ qīngxī, céngcéng dìjìn, zuìzhōng yíngdé le píngwěi yízhì rènkě.",
    "Their debate built logically layer by layer, winning unanimous judge approval.",
    "层层递进 idiom.",
    "Education"
  ],
  [
    "zh-b1-158",
    "为了保护候鸟迁徙通道，当地湿地公园划定了季节性禁行区。",
    "迁徙",
    "Wèile bǎohù hòuniǎo qiānxǐ tōngdào, dāngdì shīdì gōngyuán huàdìng le jìjiéxìng jìnxíngqū.",
    "To guard migratory-bird corridors, the wetland park set seasonal quiet zones.",
    "候鸟 = migratory bird.",
    "Environment"
  ],
  [
    "zh-b1-159",
    "每个人都会经历自我怀疑的阶段，重要的是别因此停下脚步。",
    "自我怀疑",
    "Měi gè rén dōu huì jīnglì zìwǒ huáiyí de jiēduàn, zhòngyào de shì bié yīncǐ tíngxià jiǎobù.",
    "Everyone hits self-doubt; what counts is not stopping because of it.",
    "阶段 = phase.",
    "Mindset"
  ],
  [
    "zh-b1-160",
    "这门网课把复杂的财务报表拆成了一个个容易消化的短视频。",
    "财务报表",
    "Zhè mén wǎngkè bǎ fùzá de cáiwù bàobiǎo chāichéng le yígè gè róngyì xiāohuà de duǎnshìpín.",
    "This online course breaks financial statements into digestible short clips.",
    "消化 = digest.",
    "Finance"
  ],
  [
    "zh-b1-161",
    "他总能用幽默的自嘲化解尴尬气氛，让在场的人都放松下来。",
    "自嘲",
    "Tā zǒng néng yòng yōumò de zìcháo huàjiě gāngà qìfēn, ràng zàichǎng de rén dōu fàngsōng xiàlái.",
    "He always defuses awkwardness with witty self-deprecation.",
    "化解 = dissolve.",
    "Social"
  ],
  [
    "zh-b1-162",
    "随着智慧医疗普及，偏远地区的患者也能通过远程会诊联系名医。",
    "远程会诊",
    "Suízhe zhìhuì yīliáo pǔjí, piānyuǎn dìqū de huànzhě yě néng tōngguò yuǎnchéng huìzhěn liánxì míngyī.",
    "With telemedicine, rural patients can consult top specialists remotely.",
    "偏远 = remote.",
    "Health"
  ],
  [
    "zh-b1-163",
    "这份计划虽然听起来野心勃勃，但每一步都留有充足的缓冲余地。",
    "缓冲余地",
    "Zhè fèn jìhuà suīrán tīng qǐlái yěxīnbóbó, dàn měi yí bù dōu liúyǒu chōngzú de huǎnchōng yúdì.",
    "Though ambitious, every phase of the plan leaves ample buffer room.",
    "野心勃勃 idiom.",
    "Work"
  ],
  [
    "zh-b1-164",
    "真正的匠人精神，就是在无人监督时依然坚持把细节做到极致。",
    "匠人精神",
    "Zhēnzhèng de jiàngrén jīngshén, jiùshì zài wúrén jiāndū shí yīrán jiānchí bǎ xìjié zuòdào jízhì.",
    "True craftsmanship means perfecting details even when nobody watches.",
    "做到极致 = push to excellence.",
    "Culture"
  ],
  [
    "zh-b1-165",
    "我们在选购家电时越来越看重长期能耗，而不只是眼前标价。",
    "能耗",
    "Wǒmen zài xuǎngòu jiādiàn shí yuèláiyuè kànzhòng chángqī nénghào, ér bùzhǐ shì yǎnqián biāojià.",
    "When buying appliances, buyers weigh lifetime energy use over sticker price.",
    "标价 = listed price.",
    "Shopping"
  ],
  [
    "zh-b1-166",
    "这场突如其来的暴雨不仅打乱了航班计划，也考验了城市排水系统。",
    "排水系统",
    "Zhè chǎng tūrúqílái de bàoyǔ bùjǐn dǎluàn le hángbān jìhuà, yě kǎoyàn le chéngshì páishuǐ xìtǒng.",
    "The sudden cloudburst disrupted flights and tested the city’s drainage.",
    "打乱 = disrupt.",
    "City"
  ],
  [
    "zh-b1-167",
    "学会把情绪和事实分开陈述，能大幅减少亲密关系中的无谓争吵。",
    "陈述",
    "Xuéhuì bǎ qíngxù hé shìshí fēnkāi chénshù, néng dàfú jiǎnshǎo qīnmì guānxì zhōng de wúwèi zhēngchǎo.",
    "Separating feelings from facts sharply cuts pointless arguments.",
    "无谓 = needless.",
    "Social"
  ],
  [
    "zh-b1-168",
    "她在留学期间最大的变化，是学会了独立面对并解决所有突发难题。",
    "突发难题",
    "Tā zài liúxué qījiān zuì dà de biànhuà, shì xuéhuì le dúlì miànduì bìng jiějué suǒyǒu tūfā nántí.",
    "Her biggest growth studying abroad was handling sudden problems independently.",
    "留学 = study abroad.",
    "Education"
  ],
  [
    "zh-b1-169",
    "这本画集收录了他三十年间在北京、上海与京都写生的百余幅作品。",
    "写生",
    "Zhè běn huàjí shōulù le tā sānshí nián jiān zài Běijīng, Shànghǎi yǔ Jīngdū xiěshēng de bǎi yú fú zuòpǐn.",
    "This monograph collects over a hundred plein-air sketches from three cities.",
    "写生 = sketch from life.",
    "Art"
  ],
  [
    "zh-b1-170",
    "与其羡慕别人的高光时刻，不如踏踏实实打磨自己手中的基本功。",
    "基本功",
    "Yǔqí xiànmù biérén de gāoguāng shíkè, bùrú tātāshíshí dǎmó zìjǐ shǒuzhōng de jīběngōng.",
    "Better to hone fundamentals than envy someone else’s highlight reel.",
    "打磨 = polish.",
    "Mindset"
  ],
  [
    "zh-b1-171",
    "为了保证实验的可重复性，所有操作参数都被完整记录在了日志中。",
    "可重复性",
    "Wèile bǎozhèng shíyàn de kě chóngfùxìng, suǒyǒu cāozuò cānshù dōu bèi wánzhěng jìlù zài le rìzhì zhōng.",
    "To ensure reproducibility, every parameter was logged in full.",
    "参数 = parameter.",
    "Science"
  ],
  [
    "zh-b1-172",
    "这座岛屿远离大陆喧嚣，清晨只有海浪拍打礁石的清脆声响。",
    "喧嚣",
    "Zhè zuò dǎoyǔ yuǎnlí dàlù xuānxiāo, qīngchén zhǐyǒu hǎilàng pāidǎ jiāoshí de qīngcuì shēngxiǎng.",
    "Far from mainland clamor, mornings hold only waves slapping reef stone.",
    "喧嚣 = clamor.",
    "Nature"
  ],
  [
    "zh-b1-173",
    "当信息更新速度远远超过消化能力时，适度断网反而是一种清醒。",
    "断网",
    "Dāng xìnxī gēngxīn sùdù yuǎnyuǎn chāoguò xiāohuà nénglì shí, shìdù duànwǎng fǎn’ér shì yì zhǒng qīngxǐng.",
    "When info outpaces digestion, unplugging briefly brings clarity.",
    "反而 = on the contrary.",
    "Tech"
  ],
  [
    "zh-b1-174",
    "他用简洁明了的图表代替了冗长的文字说明，让汇报效率倍增。",
    "冗长",
    "Tā yòng jiǎnjié míngliǎo de túbiǎo dàitì le rǒngcháng de wénzì shuōmíng, ràng huìbào xiàolǜ bèizēng.",
    "Clean charts replaced bloated prose and doubled briefing efficiency.",
    "倍增 = multiply.",
    "Work"
  ],
  [
    "zh-b1-175",
    "每一个新行业刚兴起时都伴随争议，时间会逐步验证它的真实价值。",
    "验证",
    "Měi yígè xīn hángyè gāng xīngqǐ shí dōu bànzuí zhēngyì, shíjiān huì zhúbù yànzhèng tā de zhēnshí jiàzhí.",
    "Every emerging industry sparks debate until time validates its true worth.",
    "伴随 = accompany.",
    "Economy"
  ],
  [
    "zh-b1-176",
    "这家茶厂坚持用海拔千米以上的高山春茶，每年只采摘这一季。",
    "采摘",
    "Zhè jiā cháchǎng jiānchí yòng hǎibá qiān mǐ yǐshàng de gāoshān chūnchá, měinián zhǐ cǎizhāi zhè yí jì.",
    "This tea maker picks only high-altitude spring leaves once a year.",
    "海拔 = elevation.",
    "Culture"
  ],
  [
    "zh-b1-177",
    "在撰写工作邮件时，先亮出核心诉求能让收件人一眼抓住重点。",
    "核心诉求",
    "Zài zhuànxiě gōngzuò yóujiàn shí, xiān liàngchū héxīn sùqiú néng ràng shōujiànrén yìyǎn zhuāzhù zhòngdiǎn.",
    "Opening work emails with the core ask lets readers catch the point immediately.",
    "一眼 = at a glance.",
    "Work"
  ],
  [
    "zh-b1-178",
    "随着气候变化议题升温，越来越多企业主动披露碳排放与减排进度。",
    "披露",
    "Suízhe qìhòu biànhuà yìtí shēngwēn, yuèláiyuè duō qǐyè zhǔdòng pīlù tàn páifàng yǔ jiǎnpái jìndù.",
    "As climate concern rises, more firms voluntarily disclose carbon emissions.",
    "披露 = disclose.",
    "Environment"
  ],
  [
    "zh-b1-179",
    "她不仅在音乐上颇有天赋，还把这份热爱变成了温暖人心的公益课。",
    "公益课",
    "Tā bùjǐn zài yīnyuè shàng pō yǒu tiānfù, hái bǎ zhè fèn rè’ài biànchéng le wēnnuǎn rénxīn de gōngyìkè.",
    "Gifted musically, she turned her passion into heartwarming charity classes.",
    "天赋 = innate talent.",
    "Society"
  ],
  [
    "zh-b1-180",
    "这段山路弯急坡陡，司机全程保持低速行驶，把安全放在首位。",
    "首位",
    "Zhè duàn shānlù wān jí pō dǒu, sījī quánchéng bǎochí dīsù xíngshǐ, bǎ ānquán fàngzài shǒuwèi.",
    "On sharp mountain bends, the driver kept low speed and safety first.",
    "放在首位 = prioritize.",
    "Transit"
  ],
  [
    "zh-b1-181",
    "通过持续的小规模试点，我们在正式推广前就把隐患降到了最低。",
    "试点",
    "Tōngguò chíxù de xiǎo guīmó shìdiǎn, wǒmen zài zhèngshì tuīguǎng qián jiù bǎ yǐnhuàn jiàngdào le zuìdī.",
    "Iterative small pilots cut hidden risks to a minimum before full rollout.",
    "隐患 = latent hazard.",
    "Work"
  ],
  [
    "zh-b1-182",
    "每当夜深人静，书桌前那盏暖黄色台灯总能带给我莫大的安宁感。",
    "安宁感",
    "Měidāng yèshēnrénjìng, shūzhuō qián nà zhǎn nuǎnhuángsè táidēng zǒng néng dài gěi wǒ mòdà de ānnínggǎn.",
    "Late at night that warm desk lamp always brings deep calm.",
    "盏 classifies lamps.",
    "Home"
  ],
  [
    "zh-b1-183",
    "这场跨城展览汇聚了来自十二个国家的陶艺家与建筑师的联名作品。",
    "汇聚",
    "Zhè chǎng kuàchéng zhǎnlǎn huìjù le láizì shí’èr gè guójiā de táoyìjiā yǔ jiànzhùshī de liánmíng zuòpǐn.",
    "The exhibit gathers collaborations by potters and architects from twelve nations.",
    "汇聚 = converge.",
    "Art"
  ],
  [
    "zh-b1-184",
    "如果能提前预留十分钟复核，绝大多数低级失误都可以轻松避免。",
    "复核",
    "Rúguǒ néng tíqián yùliú shí fēnzhōng fùhé, juédàduōshù dījí shīwù dōu kěyǐ qīngsōng bìmiǎn.",
    "Setting aside ten minutes to double-check avoids most silly errors.",
    "复核 = verify/audit.",
    "Work"
  ],
  [
    "zh-b1-185",
    "老人退休后没有闲着，反而创办了免费的社区书法角教邻居练字。",
    "社区",
    "Lǎorén tuìxiū hòu méiyǒu xiánzhe, fǎn’ér chuàngbàn le miǎnfèi de shèqū shūfǎjiǎo jiāo línjū liànzì.",
    "After retiring, he launched a free neighborhood calligraphy corner.",
    "闲着 = sit idle.",
    "Society"
  ],
  [
    "zh-b1-186",
    "好的故事往往不是靠曲折离奇取胜，而是靠细腻真实的人性打动读者。",
    "取胜",
    "Hǎo de gùshi wǎngwǎng búshì kào qūzhé líqí qǔshèng, érshì kào xìnì zhēnshí de rénxìng dǎdòng dúzhě.",
    "Great stories win not through wild twists, but through honest human truth.",
    "打动 = move emotionally.",
    "Books"
  ],
  [
    "zh-b1-187",
    "为了应对冬季寒潮，物业提前检修好了全部供暖管道与防冻设施。",
    "寒潮",
    "Wèile yìngduì dōngjì háncháo, wùyè tíqián jiǎnxiū hǎo le quánbù gōngnuǎn guǎndào yǔ fángdòng shèshī.",
    "Ahead of the cold snap, property management inspected all heating pipes.",
    "物业 = building mgmt.",
    "City"
  ],
  [
    "zh-b1-188",
    "他在异乡创业三年，从一无所有一路熬到了团队稳定盈利。",
    "盈利",
    "Tā zài yìxiāng chuàngyè sān nián, cóng yìwúsuǒyǒu yílù áo dào le tuánduì wěndìng yínglì.",
    "Building a startup away from home, he went from scratch to steady profit.",
    "一无所有 idiom.",
    "Economy"
  ],
  [
    "zh-b1-189",
    "我们在设计无障碍设施时，必须真正倾听轮椅使用者和视障人士的体验。",
    "无障碍",
    "Wǒmen zài shèjì wúzhàng’ài shèshī shí, bìxū zhēnzhèng qīngtīng lúnyǐ shǐyòngzhě hé shìzhàng rénshì de tǐyàn.",
    "Designing accessible spaces demands listening directly to disabled users.",
    "无障碍 = barrier-free.",
    "City"
  ],
  [
    "zh-b1-190",
    "这篇评论一针见血地指出了现代人普遍面临的注意力碎片化困境。",
    "碎片化",
    "Zhè piān pínglùn yìzhēnjiànxiě de zhǐchū le xiàndàirén pǔbiàn miànlín de zhùyìlì suìpiànhuà kùnjìng.",
    "The essay crisply diagnosed modern fragmented attention.",
    "碎片化 = fragmented.",
    "Media"
  ],
  [
    "zh-b1-191",
    "哪怕只是给陌生人扶住一扇快关上的电梯门，也能让城市多一点温度。",
    "温度",
    "Nǎpà zhǐshì gěi mòshēngrén fúzhù yí shàn kuài guānshàng de diàntīmén, yě néng ràng chéngshì duō yìdiǎn wēndù.",
    "Even holding an elevator door for a stranger adds warmth to city life.",
    "温度 = human warmth.",
    "City"
  ],
  [
    "zh-b1-192",
    "他在采访中反复强调，团队文化不是贴在墙上的口号，而是日常的取舍。",
    "取舍",
    "Tā zài cǎifǎng zhōng fǎnfù qiángdiào, tuánduì wénhuà búshì tiē zài qiángshàng de kǒuhào, érshì rìcháng de qǔshě.",
    "Culture is not wall posters, he stressed, but daily trade-offs.",
    "取舍 = trade-offs.",
    "Work"
  ],
  [
    "zh-b1-193",
    "这份研究对比了十年的睡眠数据，发现周末补觉很难完全弥补熬夜亏损。",
    "弥补",
    "Zhè fèn yánjiū duìbǐ le shí nián de shuìmián shùjù, fāxiàn zhōumò bǔjiào hěn nán wánquán míbǔ áoyè kuīsǔn.",
    "Ten years of sleep data show weekend catch-up barely offsets late nights.",
    "弥补 = make up for.",
    "Health"
  ],
  [
    "zh-b1-194",
    "我越来越喜欢那种没有过度修图的照片，真实的光影反而更有生命力。",
    "生命力",
    "Wǒ yuèláiyuè xǐhuan nà zhǒng méiyǒu guòdù xiūtú de zhàopiàn, zhēnshí de guāngyǐng fǎn’ér gèng yǒu shēngmìnglì.",
    "Unedited photos appeal to me more; honest light feels far more alive.",
    "修图 = retouch photo.",
    "Art"
  ],
  [
    "zh-b1-195",
    "只要双方愿意坐下来坦诚摊开各自顾虑，就没有解不开的死结。",
    "顾虑",
    "Zhǐyào shuāngfāng yuànyì zuò xiàlái tǎnchéng tānkāi gèzì gùlǜ, jiù méiyǒu jiě bu kāi de sǐjié.",
    "When both sides lay out concerns honestly, no knot stays untied.",
    "顾虑 = misgivings.",
    "Social"
  ],
  [
    "zh-b1-196",
    "这个古城在发展旅游的同时，严控商业店铺比例以守住原有烟火气。",
    "烟火气",
    "Zhège gǔchéng zài fāzhǎn lǚyóu de tóngshí, yánkòng shāngyè diànpù bǐlì yǐ shǒuzhù yuányǒu yānhuǒqì.",
    "While growing tourism, the old town caps retail share to keep local soul.",
    "烟火气 = lived-in warmth.",
    "Travel"
  ],
  [
    "zh-b1-197",
    "在快要放弃的时候多坚持五分钟，往往就会看到事情出现转机。",
    "转机",
    "Zài kuàiyào fàngqì de shíhou duō jiānchí wǔ fēnzhōng, wǎngwǎng jiù huì kàndào shìqíng chūxiàn zhuǎnjī.",
    "Holding on five extra minutes often reveals the turning point.",
    "转机 = breakthrough.",
    "Mindset"
  ],
  [
    "zh-b1-198",
    "他不仅会修古老的机械钟表，还专门记录下每件藏品背后的家族故事。",
    "藏品",
    "Tā bùjǐn huì xiū gǔlǎo de jīxiè zhōngbiǎo, hái zhuānmén jìlù xià měi jiàn cángpǐn bèihòu de jiāzú gùshi.",
    "Besides restoring antique clocks, he logs the family lore behind each piece.",
    "机械 = mechanical.",
    "Culture"
  ],
  [
    "zh-b1-199",
    "科学精神的本质是允许质疑，用可验证的证据不断修正既有结论。",
    "修正",
    "Kēxué jīngshén de běnzhì shì yǔnxǔ zhìyí, yòng kě yànzhèng de zhèngjù bùduàn xiūzhèng jìyǒu jiélùn.",
    "Science at its core invites doubt and revises conclusions via evidence.",
    "既有的 = existing.",
    "Science"
  ],
  [
    "zh-b1-200",
    "随着低碳生活成为潮流，二手市集和旧物改造在年轻人中愈发流行。",
    "二手市集",
    "Suízhe dītàn shēnghuó chéngwéi cháoliú, èrshǒu shìjí hé jiùwù gǎizào zài niánqīngrén zhōng yùfā liúxíng.",
    "With low-carbon living trending, flea markets and upcycling are booming.",
    "低碳 = low-carbon.",
    "Environment"
  ],
  [
    "zh-b1-201",
    "有时候最有力的支持并不是长篇大论的建议，而是一句“我一直都在”。",
    "长篇大论",
    "Yǒushíhou zuì yǒulì de zhīchí bìng búshì chángpiān dàlùn de jiànyì, érshì yí jù “wǒ yìzhí dōu zài”.",
    "Sometimes the strongest support is not a lecture, just “I am here.”",
    "长篇大论 idiom.",
    "Social"
  ],
  [
    "zh-b1-202",
    "在制定长期计划时，把可能发生的风险提前写进预案会让人更踏实。",
    "预案",
    "Zài zhìdìng chángqī jìhuà shí, bǎ kěnéng fāshēng de fēngxiǎn tíqián xiějìn yù’àn huì ràng rén gèng tàshi.",
    "Baking contingency risks into long-range plans brings peace of mind.",
    "预案 = backup plan.",
    "Work"
  ],
  [
    "zh-b1-203",
    "这场跨界对谈让我看到，工程思维和艺术直觉其实可以彼此激发。",
    "直觉",
    "Zhè chǎng kuàjiè duìtán ràng wǒ kàndào, gōngchéng sīwéi hé yìshù zhíjué qíshí kěyǐ bǐcǐ jīfā.",
    "The dialogue showed engineering rigor and artistic intuition spark each other.",
    "激发 = inspire.",
    "Art"
  ],
  [
    "zh-b1-204",
    "真正让人难忘的演讲者，从不炫耀术语，而是把大道理讲得平易近人。",
    "平易近人",
    "Zhēnzhèng ràng rén nánwàng de yǎnjiǎngzhě, cóng bù xuànyào shùyǔ, érshì bǎ dàdàolǐ jiǎng de píngyìjìnrén.",
    "Memorable speakers never flaunt jargon; they make big ideas approachable.",
    "平易近人 idiom.",
    "Communication"
  ],
  [
    "zh-b1-205",
    "为了保护濒危野生动物栖息地，保护区配备了红外相机与全天候巡护队。",
    "栖息地",
    "Wèile bǎohù bīnwēi yěshēng dòngwù qīxīdì, bǎohùqū pèibèi le hóngwài xiàngjī yǔ quán tiānhòu xúnhùduì.",
    "To protect endangered habitats, the reserve deploys trail cams and rangers.",
    "濒危 = endangered.",
    "Environment"
  ],
  [
    "zh-b1-206",
    "在人生的十字路口，多听内心深处的声音，少受外界喧哗左右。",
    "十字路口",
    "Zài rénshēng de shízì lùkǒu, duō tīng nèixīn shēnchù de shēngyīn, shǎo shòu wàijiè xuānhuá zuǒyòu.",
    "At life’s crossroads, heed your inner voice more than outside noise.",
    "左右 = sway.",
    "Mindset"
  ],
  [
    "zh-b1-207",
    "这份手册把繁琐的报销流程整理成一页流程图，新同事再也不用发愁。",
    "繁琐",
    "Zhè fèn shǒucè bǎ fánsuǒ de bàoxiāo liúchéng zhěnglǐ chéng yí yè liúchéngtú, xīn tóngshì zài yě búyòng fāchóu.",
    "The handbook turned tedious expense claims into one tidy flowchart.",
    "报销 = reimburse.",
    "Work"
  ],
  [
    "zh-b1-208",
    "当我们开始欣赏慢工出细活的美学，也就学会了和急躁的世界保持距离。",
    "慢工出细活",
    "Dāng wǒmen kāishǐ xīnshǎng màngōng chū xìhuó de měixué, yě jiù xuéhuì le hé jízào de shìjiè bǎochí jùlí.",
    "Appreciating unhurried craft keeps you grounded amid an impatient world.",
    "慢工出细活 proverb.",
    "Culture"
  ],
  [
    "zh-b1-209",
    "每一次认真犯错后的复盘，都是通往更成熟判断力的必缴学费。",
    "学费",
    "Měi yí cì rènzhēn fàncuò hòu de fùpán, dōu shì tōngwǎng gèng chéngshú pànduànlì de bì jiǎo xuéfèi.",
    "Every honest postmortem after a mistake is tuition toward sharper judgment.",
    "必缴学费 metaphor.",
    "Mindset"
  ],
  [
    "zh-b1-210",
    "这座城市最迷人的地方，在于摩天大楼的玻璃幕墙倒映着百年老树的身影。",
    "倒映",
    "Zhè zuò chéngshì zuì mírén de dìfang, zàiyú mótiān dàlóu de bōli mùqiáng dàoyìng zhe bǎinián lǎoshù de shēnyǐng.",
    "The city’s magic lies in glass skyscrapers mirroring century-old trees.",
    "倒映 = reflect in glass/water.",
    "City"
  ],
  [
    "zh-b1-211",
    "只要愿意跨出熟悉的语言环境，你会惊讶地发现世界远比想象中宽广。",
    "宽广",
    "Zhǐyào yuànyì kuàchū shúxi de yǔyán huánjìng, nǐ huì jīngyà de fāxiàn shìjiè yuǎn bǐ xiǎngxiàng zhōng kuānguǎng.",
    "Step past your familiar language bubble and watch the world widen.",
    "跨出 = step out of.",
    "Travel"
  ],
  [
    "zh-b1-212",
    "好的教育不是把水桶灌满，而是把求知的那团火焰悄悄点亮。",
    "点亮",
    "Hǎo de jiàoyù búshì bǎ shuǐtǒng guànmǎn, érshì bǎ qiúzhī de nà tuán huǒyàn qiāoqiāo diǎnliàng.",
    "Good education is not filling a pail, but lighting a flame of curiosity.",
    "求知 = seek knowledge.",
    "Education"
  ],
  [
    "zh-b1-213",
    "随着老年群体数字技能提升，越来越多的银发族开始享受线上生活便利。",
    "银发族",
    "Suízhe lǎonián qúntǐ shùzì jìnéng tíshēng, yuèláiyuè duō de yínfàzú kāishǐ xiǎngshòu xiànshàng shēnghuó biànlì.",
    "As digital literacy rises, more seniors enjoy online convenience.",
    "银发族 = silver-haired cohort.",
    "Society"
  ],
  [
    "zh-b1-214",
    "这首民谣没有华丽编曲，只靠一把木吉他和干净嗓音就唱哭了不少听众。",
    "编曲",
    "Zhè shǒu mínyáo méiyǒu huálì biānqǔ, zhǐ kào yì bǎ mù jítā hé gānjìng sǎngyīn jiù chàngkū le bùshǎo tīngzhòng.",
    "This folk song has no ornate arrangement — just acoustic guitar and pure voice.",
    "民谣 = folk song.",
    "Music"
  ],
  [
    "zh-b1-215",
    "学会向比自己年轻的人请教，也是保持思维鲜活的秘诀之一。",
    "鲜活",
    "Xuéhuì xiàng bǐ zìjǐ niánqīng de rén qǐngjiào, yě shì bǎochí sīwéi xiānhuó de mìjué zhī yī.",
    "Learning from younger peers keeps one’s thinking vivid.",
    "请教 = seek advice politely.",
    "Mindset"
  ],
  [
    "zh-b1-216",
    "我们在设计新产品时，刻意保留了让用户自主关闭通知的醒目开关。",
    "醒目",
    "Wǒmen zài shèjì xīn chǎnpǐn shí, kèyì bǎoliú le ràng yònghù zìzhǔ guānbì tōngzhī de xǐngmù kāiguān.",
    "We deliberately kept a clear toggle letting users mute alerts.",
    "刻意 = deliberately.",
    "Tech"
  ],
  [
    "zh-b1-217",
    "一场透彻的秋雨过后，远山轮廓清晰得仿佛刚刚用水彩描过一遍。",
    "轮廓",
    "Yì chǎng tòuchè de qiūyǔ guòhòu, yuǎnshān lúnkuò qīngxī de fǎngfú gānggāng yòng shuǐcǎi miáo guo yí biàn.",
    "After a crisp autumn rain, distant ridges read as sharp as watercolor.",
    "仿佛 = as if.",
    "Nature"
  ],
  [
    "zh-b1-218",
    "无论身处哪个行业，保持终身学习的习惯都能让你抵御周期变化。",
    "抵御",
    "Wúlùn shēnchǔ nǎge hángyè, bǎochí zhōngshēn xuéxí de xíguàn dōu néng ràng nǐ dǐyù zhōuqī biànhuà.",
    "In any industry, lifelong learning shields you across market cycles.",
    "终身学习 = lifelong learning.",
    "Career"
  ],
  [
    "zh-b1-219",
    "真正高级的礼貌，是不让对方感到局促，也无需刻意讨好任何人。",
    "局促",
    "Zhēnzhèng gāojí de lǐmào, shì bú ràng duìfāng gǎndào júcù, yě wúxū kèyì tǎohǎo rènhé rén.",
    "Graceful manners keep others at ease without sycophancy.",
    "局促 = uneasy/constrained.",
    "Social"
  ],
  [
    "zh-b1-220",
    "为了减少食物浪费，这家自助餐厅推出了小份取餐和光盘积分奖励。",
    "食物浪费",
    "Wèile jiǎnshǎo shíwù làngfèi, zhè jiā zìzhù cāntīng tuīchū le xiǎofèn qǔcān hé guāngpán jīfēn jiǎnglì.",
    "To trim food waste, the buffet offers small plates and clean-plate rewards.",
    "光盘 = clean plate.",
    "Environment"
  ],
  [
    "zh-b1-221",
    "他的文字总有一种不动声色的幽默感，让人读到最后会心一笑。",
    "会心一笑",
    "Tā de wénzì zǒng yǒu yì zhǒng bùdòngshēngsè de yōumògǎn, ràng rén dúdào zuìhòu huìxīn yíxiào.",
    "His prose carries quiet humor that draws a knowing smile at the end.",
    "会心一笑 idiom.",
    "Books"
  ],
  [
    "zh-b1-222",
    "在团队扩张期，把隐性经验沉淀成共享文档比盲目招人更加急迫。",
    "沉淀",
    "Zài tuánduì kuòzhāngqī, bǎ yǐnxìng jīngyàn chéndiàn chéng gòngxiǎng wéndàng bǐ mángmù zhāorén gèngjiā jípò.",
    "During growth, documenting tribal knowledge beats hiring blindly.",
    "沉淀 = distill/settle.",
    "Work"
  ],
  [
    "zh-b1-223",
    "我们不妨把每一天都当作一次微缩的人生，认真开场也从容收尾。",
    "收尾",
    "Wǒmen bùfáng bǎ měi yì tiān dōu dàngzuò yí cì wēisuō de rénshēng, rènzhēn kāichǎng yě cóngróng shōuwěi.",
    "Treat each day as a miniature life — open attentively, close gracefully.",
    "微缩 = miniature.",
    "Mindset"
  ],
  [
    "zh-b1-224",
    "这座博物馆最打动人的展柜，莫过于那些带着修补痕迹的宋代瓷器。",
    "修补痕迹",
    "Zhè zuò bówùguǎn zuì dǎdòng rén de zhǎnguì, mòguòyú nàxiē dàizhe xiūbǔ hénjì de Sòngdài cíqì.",
    "The most moving display holds Song ceramics bearing gentle mends.",
    "痕迹 = trace/mark.",
    "History"
  ],
  [
    "zh-b1-225",
    "当我们不再急着证明自己有多聪明，反而更容易听见真正高明的见解。",
    "见解",
    "Dāng wǒmen búzài jízhe zhèngmíng zìjǐ yǒu duō cōngmíng, fǎn’ér gèng róngyì tīngjiàn zhēnzhèng gāomíng de jiànjiě.",
    "Drop the rush to sound smart and sharper insights come through.",
    "高明 = astute.",
    "Mindset"
  ],
  [
    "zh-b1-226",
    "愿你在繁忙的城市缝隙里，总能为自己保留一片听风看云的小天地。",
    "小天地",
    "Yuàn nǐ zài fánmáng de chéngshì fèngxì lǐ, zǒng néng wèi zìjǐ bǎoliú yí piàn tīngfēng kànyún de xiǎo tiāndì.",
    "Amid city bustle, may you keep a pocket of quiet for wind and clouds.",
    "缝隙 = crevice.",
    "Lifestyle"
  ],
  [
    "zh-b1-227",
    "科技或许能加速抵达终点的过程，却永远无法替代亲自感受沿途风景。",
    "沿途",
    "Kējì huòxǔ néng jiāsù dǐdá zhōngdiǎn de guòchéng, què yǒngyuǎn wúfǎ tìdài qīnzì gǎnshòu yántú fēngjǐng.",
    "Tech may speed arrival yet never replaces savoring the road itself.",
    "沿途 = along the way.",
    "Travel"
  ],
  [
    "zh-b1-228",
    "在合作陷入分歧时，回到双方最初共同认同的目标往往能重拾共识。",
    "共识",
    "Zài hézuò xiànrù fēnqí shí, huídào shuāngfāng zuìchū gòngtóng rèntóng de mùbiāo wǎngwǎng néng chóngshí gòngshí.",
    "When partners split, revisiting shared founding goals restores consensus.",
    "重拾 = regain.",
    "Work"
  ],
  [
    "zh-b1-229",
    "每一代人都有自己的困惑与光芒，相互理解是跨越时间最好的桥梁。",
    "跨越",
    "Měi yí dài rén dōu yǒu zìjǐ de kùnhuò yǔ guāngmáng, xiānghù lǐjiě shì kuàyuè shíjiān zuì hǎo de qiáoliáng.",
    "Each generation bears doubts and brilliance; empathy bridges the years.",
    "跨越 = bridge across.",
    "Society"
  ],
  [
    "zh-b1-230",
    "保持好奇而不失谦逊，保持热情而不失分寸，是很值得修炼的人生姿态。",
    "分寸",
    "Bǎochí hàoqí ér bù shī qiānxùn, bǎochí rèqíng ér bù shī fēncun, shì hěn zhídé xiūliàn de rénshēng zītài.",
    "Curious yet humble, warm yet measured — a posture worth practicing.",
    "分寸 = sense of proportion.",
    "Mindset"
  ],
  [
    "zh-b1-231",
    "即使只是学会做一道喜欢的家乡菜，也能在千里之外安放一半乡愁。",
    "乡愁",
    "Jíshǐ zhǐshì xuéhuì zuò yí dào xǐhuan de jiāxiāngcài, yě néng zài qiānlǐ zhīwài ānfàng yíbàn xiāngchóu.",
    "Even mastering one hometown dish soothes half of homesickness afar.",
    "乡愁 = nostalgia/homesickness.",
    "Culture"
  ],
  [
    "zh-b1-232",
    "如果你觉得今天过得平淡，不妨回头想想有多少烦恼今天其实没发生。",
    "平淡",
    "Rúguǒ nǐ juéde jīntiān guò de píngdàn, bùfáng huítóu xiǎngxiang yǒu duōshǎo fánnǎo jīntiān qíshí méi fāshēng.",
    "If today feels plain, note how many worries never actually happened.",
    "平淡 = ordinary/quiet.",
    "Mindset"
  ],
  [
    "zh-b1-233",
    "真正的成长不是变得无所不能，而是学会在有限的条件下做出最优选择。",
    "最优",
    "Zhēnzhèng de chéngzhǎng búshì biàn de wúsuǒbùnéng, érshì xuéhuì zài yǒuxiàn de tiáojiàn xià zuòchū zuìyōu xuǎnzé.",
    "Real growth is not omnipotence, but choosing wisely within limits.",
    "最优 = optimal.",
    "Mindset"
  ],
  [
    "zh-b1-234",
    "城市夜晚的霓虹固然绚烂，但最让人安心的依然是回家路上那盏楼道灯。",
    "霓虹",
    "Chéngshì yèwǎn de níhóng gùrán xuànlàn, dàn zuì ràng rén ānxīn de yīrán shì huíjiā lùshàng nà zhǎn lóudàodēng.",
    "Neon dazzles at night, yet the hallway light home still comforts most.",
    "固然 = admittedly.",
    "City"
  ],
  [
    "zh-b1-235",
    "当一门外语不再只是考试科目，你就真正多出了一扇看世界的窗户。",
    "科目",
    "Dāng yì mén wàiyǔ búzài zhǐshì kǎoshì kēmù, nǐ jiù zhēnzhèng duōchū le yí shàn kàn shìjiè de chuānghu.",
    "When a language stops being an exam subject, it becomes a window.",
    "窗户 metaphor.",
    "Study"
  ],
  [
    "zh-b1-236",
    "在信息泛滥的年代，能够长时间沉浸在一本厚书里是一种难得的奢侈。",
    "泛滥",
    "Zài xìnxī fànlàn de niándài, nénggòu cháng shíjiān chénjìn zài yì běn hòushū lǐ shì yì zhǒng nándé de shēchǐ.",
    "In an age of info flood, sinking into a thick book is rare luxury.",
    "泛滥 = overflow/flood.",
    "Books"
  ],
  [
    "zh-b1-237",
    "无论是写作、编程还是做饭，反复迭代永远是通往卓越最诚实的路径。",
    "迭代",
    "Wúlùn shì xiězuò, biānchéng háishi zuòfàn, fǎnfù diédài yǒngyuǎn shì tōngwǎng zhuóyuè zuì chéngshí de lùjìng.",
    "In prose, code, or cooking, steady iteration stays the truest road to craft.",
    "迭代 = iterate.",
    "Productivity"
  ],
  [
    "zh-b1-238",
    "别把所有遗憾都归咎于运气，诚实复盘往往能让你下一次走得更稳。",
    "归咎于",
    "Bié bǎ suǒyǒu yíhàn dōu guījiù yú yùnqì, chéngshí fùpán wǎngwǎng néng ràng nǐ xià yí cì zǒu de gèng wěn.",
    "Do not blame luck for every regret; honest review steadies the next step.",
    "归咎于 = blame on.",
    "Mindset"
  ],
  [
    "zh-b1-239",
    "好的朋友未必天天联系，但隔了很久再见面依然能接着上次的话头往下聊。",
    "话头",
    "Hǎo de péngyou wèibì tiāntiān liánxì, dàn gé le hěn jiǔ zài jiànmiàn yīrán néng jiēzhe shàng cì de huàtóu wǎng xià liáo.",
    "True friends need not talk daily; months later the conversation picks right up.",
    "未必 = not necessarily.",
    "Social"
  ],
  [
    "zh-b1-240",
    "在这座节奏飞快的城市里，愿意为一段慢对话留出下午本身就很珍贵。",
    "慢对话",
    "Zài zhè zuò jiézòu fēikuài de chéngshì lǐ, yuànyì wèi yí duàn màn duìhuà liúchū xiàwǔ běnshēn jiù hěn zhēnguì.",
    "In a brisk city, carving an afternoon for slow conversation is precious.",
    "留出 = set aside.",
    "Lifestyle"
  ],
  [
    "zh-b1-241",
    "愿你走过山川湖海，也始终懂得珍惜餐桌上那一碗冒着热气的白米饭。",
    "山川湖海",
    "Yuàn nǐ zǒuguò shānchuān húhǎi, yě shǐzhōng dǒngde zhēnxī cānzhuō shàng nà yì wǎn màozhe rèqì de bái mǐfàn.",
    "Roam mountains and seas, yet still treasure one steaming bowl of rice.",
    "山川湖海 poetic.",
    "Travel"
  ],
  [
    "zh-b1-242",
    "学会把注意力放在自己能掌控的事情上，内心就会腾出巨大空间。",
    "腾出",
    "Xuéhuì bǎ zhùyìlì fàngzài zìjǐ néng zhǎngkòng de shìqíng shàng, nèixīn jiù huì téngchū jùdà kōngjiān.",
    "Focus on what you control and watch vast mental room open up.",
    "腾出 = free up.",
    "Mindset"
  ],
  [
    "zh-b1-243",
    "从最初的陌生试探到后来的默契配合，每个好团队都需要时间去磨合。",
    "磨合",
    "Cóng zuìchū de mòshēng shìtàn dào hòulái de mòqì pèihé, měi gè hǎo tuánduì dōu xūyào shíjiān qù móhé.",
    "From tentative steps to easy synergy, every strong team needs time to gel.",
    "磨合 = break in/sync.",
    "Work"
  ],
  [
    "zh-b1-244",
    "当我们回望过去，往往不会后悔尝试过什么，只会遗憾当初太早退缩。",
    "退缩",
    "Dāng wǒmen huíwàng guòqù, wǎngwǎng búhuì hòuhuǐ chángshì guo shénme, zhǐ huì yíhàn dāngchū tài zǎo tuìsuō.",
    "Looking back, people rarely regret trying — only pulling back too soon.",
    "退缩 = shrink back.",
    "Mindset"
  ],
  [
    "zh-b1-245",
    "这份清单看似简单，却是他在二十年一线管理中一点一滴攒下的经验。",
    "一点一滴",
    "Zhè fèn qīngdān kànsì jiǎndān, quèshì tā zài èrshí nián yíxiàn guǎnlǐ zhōng yìdiǎn yìdī zǎnxià de jīngyàn.",
    "This plain checklist distills twenty years of frontline management lessons.",
    "一点一滴 idiom.",
    "Work"
  ],
  [
    "zh-b1-246",
    "每一朵云都不会重复昨天的形状，而每一个认真度过的今天也独一无二。",
    "独一无二",
    "Měi yì duǒ yún dōu búhuì chóngfù zuótiān de xíngzhuàng, ér měi yígè rènzhēn dùguò de jīntiān yě dúyīwú’èr.",
    "No cloud repeats yesterday’s shape; no day lived fully ever repeats.",
    "独一无二 idiom.",
    "Lifestyle"
  ],
  [
    "zh-b1-247",
    "真正的体面来自内心的丰盈与坦荡，而非外在标签的层层堆砌。",
    "丰盈",
    "Zhēnzhèng de tǐmiàn láizì nèixīn de fēngyíng yǔ tǎndàng, ér fēi wàizài biāoqiān de céngcéng duīqì.",
    "True dignity springs from inner fullness and candor, not stacked labels.",
    "堆砌 = pile up.",
    "Mindset"
  ],
  [
    "zh-b1-248",
    "把难懂的问题讲给十岁孩子听还能讲明白，才说明你自己真的想透了。",
    "想透",
    "Bǎ nándǒng de wèntí jiǎng gěi shí suì háizi tīng hái néng jiǎng míngbai, cái shuōmíng nǐ zìjǐ zhēn de xiǎngtòu le.",
    "Explaining a hard idea clearly to a ten-year-old proves you truly grasp it.",
    "Feynman test.",
    "Study"
  ],
  [
    "zh-b1-249",
    "无论技术如何迭代更新，人类对真诚、美感与故事的渴望永远不会过时。",
    "过时",
    "Wúlùn jìshù rúhé diédài gēngxīn, rénlèi duì zhēnchéng, měigǎn yǔ gùshi de kěwàng yǒngyuǎn búhuì guòshí.",
    "However fast tech turns over, hunger for honesty, beauty, and story endures.",
    "渴望 = longing.",
    "Society"
  ],
  [
    "zh-b1-250",
    "很多时候，放慢速度并不是落后，而是为了看清脚下真正想去的方向。",
    "落后",
    "Hěn duō shíhou, fàngmàn sùdù bìng búshì luòhòu, érshì wèile kànqīng jiǎoxià zhēnzhèng xiǎng qù de fāngxiàng.",
    "Slowing down is not falling behind — it lets you see where you truly want to go.",
    "放慢速度.",
    "Mindset"
  ]
];

export const zhDeckB1Extra: DeckCard[] = mapZhDeck('B1', 'top-1500', ROWS);

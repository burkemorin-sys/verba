import { DeckCard } from '../../types';
import { mapZhDeck, ZhDeckTuple } from './deck';

const ROWS: ZhDeckTuple[] = [
  [
    "zh-c1-1",
    "面对盘根错节的财政赤字与老龄化刚性支出，跨党派改革共识唯有在危机倒逼下才偶见松动。",
    "倒逼",
    "Miànduì pángēn cuòjié de cáizhèng chìzì yǔ lǎolínghuà gāngxìng zhīchū, kuà dǎngpài gǎigé gòngshí wéiyǒu zài wēijī dàobī xià cái ǒujiàn sōngdòng.",
    "Only crisis pressure softens entrenched partisan gridlock over deficits and aging outlays.",
    "倒逼 = compel retroactively.",
    "Policy"
  ],
  [
    "zh-c1-2",
    "这套诠释学框架将文本视为作者意图、历史语境与当代读者视域不断融合的动态场域。",
    "视域",
    "Zhè tào quánshìxué kuàngjià jiāng wénběn shìwéi zuòzhě yìtú, lìshǐ yǔjìng yǔ dāngdài dúzhě shìyù bùduàn rónghé de dòngtài chǎngyù.",
    "Hermeneutics treats text as a living fusion of authorial intent, history, and reader horizon.",
    "视域 = horizon.",
    "Philosophy"
  ],
  [
    "zh-c1-3",
    "倘若司法解释过度迎合即时舆情而不守住程序正义底线，法治的可预期性便会在潜移默化中崩塌。",
    "程序正义",
    "Tǎngruò sīfǎ jiěshì guòdù yínghé jíshí yúqíng ér bù shǒuzhù chéngxù zhèngyì dǐxiàn, fǎzhì de kě yùqīxìng biàn huì zài qiányímòhuà zhōng bēngtā.",
    "Bending legal rulings to fleeting outrage quietly undermines procedural justice.",
    "迎合 = pander to.",
    "Law"
  ],
  [
    "zh-c1-4",
    "他在比较帝国治理史时指出，辽阔疆域的维系从来并非单纯仰赖武力威慑，更取决于财税抽汲与地方精英吸纳。",
    "吸纳",
    "Tā zài bǐjiào dìguó zhìlǐshǐ shí zhǐchū, liáokuò jiāngyù de wéixì cónglái bìng fēi dānchún yǎnglài wǔlì wēishè, gèng qǔjué yú cáishuì chōují yǔ dìfāng jīngyīng xīnà.",
    "Vast empires endured less by sheer force than fiscal reach and co-opting local elites.",
    "抽汲 = extract.",
    "History"
  ],
  [
    "zh-c1-5",
    "当货币当局陷入零利率下限，常规降息渠道趋于钝化，政策重心遂不得不转向资产负债表扩张与预期引导。",
    "钝化",
    "Dāng huòbì dāngjú xiànrù líng lìlǜ xiàxiàn, chángguī jiàngxī qúdào qūyú dùnhuà, zhèngcè zhòngxīn suì bùdé bù zhuǎnxiàng zīchǎn fùzhàibiǎo kuòzhāng yǔ yùqī yǐndǎo.",
    "At the zero lower bound, rate cuts blunt out and policy pivots to balance sheets.",
    "钝化 = grow dull.",
    "Macro"
  ],
  [
    "zh-c1-6",
    "这份白皮书以严谨的计量方法剥离了宏观周期干扰，力证教育投入对代际流动性具备显著滞后提振效应。",
    "代际流动性",
    "Zhè fèn báipíshū yǐ yánjǐn de jìliàng fāngfǎ bōlí le hóngguān zhōuqī gānrǎo, lìzhèng jiàoyù tóurù duì dàijì liúdòngxìng jùbèi xiǎnzhù zhìhòu tízhèn xiàoyìng.",
    "Removing macro noise, econometrics confirms education lifts intergenerational mobility with a lag.",
    "力证 = substantiate.",
    "Economy"
  ],
  [
    "zh-c1-7",
    "真正精湛的文学译本，往往并非在词义层面严丝合缝，而是在句法呼吸与情感张力上重构了原作的审美共振。",
    "审美共振",
    "Zhēnzhèng jīngzhàn de wénxué yìběn, wǎngwǎng bìng fēi zài cíyì céngmiàn yánsīhéféng, érshì zài jùfǎ hūxī yǔ qínggǎn zhānglì shàng chónggòu le yuánzuò de shěnměi gòngzhèn.",
    "Masterful translation recreates cadence and emotional tension, not mere lexical parity.",
    "严丝合缝 idiom.",
    "Literature"
  ],
  [
    "zh-c1-8",
    "在气候归因科学日益精密的今天，极端热浪的发生概率偏移已可被定量追踪至特定历史排放区间。",
    "归因",
    "Zài qìhòu guīyīn kēxué rìyì jīngmì de jīntiān, jíduān rèlang de fāshēng gàilǜ piānyí yǐ kě bèi dìngliàng zhuīzōng zhì tèdìng lìshǐ páifàng qūjiān.",
    "Attribution science now links heatwave odds shifts quantitatively to historical emissions.",
    "定量 = quantitative.",
    "Climate"
  ],
  [
    "zh-c1-9",
    "他敏锐地辨析了“合法性”与“正当性”之间的微妙落差，揭示出形式合规何以在极端情形下仍可能背离公义。",
    "正当性",
    "Tā mǐnruì de biànxī le “héfǎxìng” yǔ “zhèngdàngxìng” zhījiān de wēimiào luòchā, jiēshì chū xíngshì héguī héyǐ zài jíduān qíngxíng xià réng kěnéng bèilí gōngyì.",
    "Distinguishing legality from legitimacy exposes how compliance can diverge from justice.",
    "落差 = gap/disparity.",
    "Law"
  ],
  [
    "zh-c1-10",
    "随着合成生物学工具门槛骤降，生物安全治理亟需在科研自由共享与潜在滥用防控之间重塑国际护栏。",
    "护栏",
    "Suízhe héchéng shēngwùxué gōngjù ménkǎn zhòujiàng, shēngwù ānquán zhìlǐ jídài zài kēyán zìyóu gòngxiǎng yǔ qiánzài lànyòng fángkòng zhījiān chóngsù guójì hùlán.",
    "Falling bioengineering barriers require global guardrails balancing openness with safety.",
    "滥用 = misuse.",
    "Science"
  ],
  [
    "zh-c1-11",
    "这座港口城市在十九世纪的兴衰起伏，生动折射出大宗商品贸易流向与殖民金融清算网络之间的紧密纠缠。",
    "纠缠",
    "Zhè zuò gǎngkǒu chéngshì zài shíjiǔ shìjì de xīngshuāi qǐfú, shēngdòng zhéshè chū dàzōng shāngpǐn màoyì liúxiàng yǔ zhímín jīnróng qīngsuàn wǎngluò zhījiān de jǐnmì jiūchán.",
    "The port’s 19th-century swing mirrors tangled ties between commodities and global clearing.",
    "大宗商品 = commodities.",
    "History"
  ],
  [
    "zh-c1-12",
    "若想摆脱“事后诸葛亮”式的归因偏误，决策复盘必须严格依据当时可得的信息集，而非后见之明。",
    "后见之明",
    "Ruò xiǎng bǎituō “shìhòu zhūgéliàng” shì de guīyīn piānwù, juécè fùpán bìxū yángé yījù dāngshí kědé de xìnxījí, ér fēi hòujiàn zhī míng.",
    "Avoiding hindsight bias requires grading choices solely on info available at the time.",
    "偏误 = cognitive bias.",
    "Psychology"
  ],
  [
    "zh-c1-13",
    "他在美学史专著中指出，文人画之所以推崇“逸品”，本质上是将精神超越置于技法匠气之上的审美宣言。",
    "匠气",
    "Tā zài měixuéshǐ zhuānzhù zhōng zhǐchū, wénrénhuà zhī suǒyǐ tuīchóng “yìpǐn”, běnzhì shàng shì jiāng jīngshén chāoyuè zhìyú jìfǎ jiàngqì zhīshàng de shěnměi xuānyán.",
    "Literati painting prized untrammeled spirit above slick craftsmanly polish.",
    "匠气 = overworked polish.",
    "Art"
  ],
  [
    "zh-c1-14",
    "在大型语言模型评估中，静态基准测试极易遭受数据污染侵蚀，因而动态对抗式评测正日趋成为学界共识。",
    "数据污染",
    "Zài dàxíng yǔyán móxíng pínggū zhōng, jìngtài jīzhǔn cèshì jíyì zāoshòu shùjù wūrǎn qīnshí, yīn’ér dòngtài duìkàngshì píngcè zhèng rìqū chéngwéi xuéjiè gòngshí.",
    "Static benchmarks suffer contamination, pushing teams toward dynamic adversarial evals.",
    "日趋 = increasingly.",
    "Tech"
  ],
  [
    "zh-c1-15",
    "这种看似温和的渐进式改革之所以难以见效，根源在于它未触动既得利益集团赖以寻租的核心分配节点。",
    "寻租",
    "Zhè zhǒng kànsì wēnhé de jiànjìnshì gǎigé zhī suǒyǐ nányǐ jiànxiào, gēnyuán zàiyú tā wèi chùdòng jìdé lìyì jítuán làiyǐ xúnzū de héxīn fēnpèi jiédiǎn.",
    "Mild reforms stall when they leave rent-seeking choke points untouched.",
    "既得利益 = vested interests.",
    "Economy"
  ],
  [
    "zh-c1-16",
    "通过对古典文献版本的细致对勘，学者成功剥离了历代抄手无意混入的讹误，还原出更为可信的早期文本谱系。",
    "对勘",
    "Tōngguò duì gǔdiǎn wénxiàn bǎnběn de xìzhì duìkān, xuézhě chénggōng bōlí le lìdài chāoshǒu wúyì hùnrù de éwù, huányuán chū gèngwéi kěxìn de zǎoqī wénběn pǔxì.",
    "Careful collation stripped scribal errors and restored a cleaner textual stemma.",
    "谱系 = lineage.",
    "History"
  ],
  [
    "zh-c1-17",
    "当公共讨论日益陷入身份站队与非友即敌的极化漩涡，保持智识谦逊与悬置武断本身便是难能可贵的公民勇气。",
    "极化",
    "Dāng gōnggòng tǎolùn rìyì xiànrù shēnfèn zhànduì yǔ fēiyǒujídí de jíhuà xuánwō, bǎochí zhìshí qiānxùn yǔ xuánzhì wǔduàn běnshēn biàn shì nánnéngkěguì de gōngmín yǒngqì.",
    "When discourse polarizes into camps, epistemic humility takes genuine civic courage.",
    "智识 = intellectual.",
    "Society"
  ],
  [
    "zh-c1-18",
    "他在国际法论文中严谨区分了软法倡议与硬法约束力，指出前者虽无强制执行机制，却能通过声誉成本塑形国家行为。",
    "软法",
    "Tā zài guójìfǎ lùnwén zhōng yánjǐn qūfēn le ruǎnfǎ chàngyì yǔ yìngfǎ yuēshùlì, zhǐchū qiánzhě suī wú qiángzhì zhíxíng jīzhì, què néng tōngguò shēngyù chéngběn sùxíng guójiā xíngwéi.",
    "Soft law lacks coercion yet shapes state behavior via reputational pressure.",
    "塑形 = shape.",
    "Law"
  ],
  [
    "zh-c1-19",
    "从演化博弈视角观之，利他行为之所以能在自私个体的群体中稳固存续，关键在于重复博弈与声誉惩罚机制。",
    "演化博弈",
    "Cóng yǎnhuà bóyì shìjiǎo guānzhī, lìtā xíngwéi zhī suǒyǐ néng zài zìsī gètǐ de qúntǐ zhōng wěngù cúnxù, guānjiàn zàiyú chóngfù bóyì yǔ shēngyù chéngfá jīzhì.",
    "Evolutionary games show altruism persists via repeated play and reputational sanction.",
    "存续 = persist.",
    "Science"
  ],
  [
    "zh-c1-20",
    "这份城市更新评估并未回避绅士化引发的隐性驱逐，而是详尽追踪了租金涨幅与原住小商户迁徙轨迹。",
    "绅士化",
    "Zhè fèn chéngshì gēngxīn pínggū bìng wèi huíbì shēnshìhuà yǐnfā de yǐnxìng qūzhú, érshì xiángjìn zhuīzōng le zūjīn zhǎngfú yǔ yuánzhù xiǎoshānghù qiānxǐ guǐjì.",
    "The renewal audit confronts gentrification displacement, tracking rents and displaced shops.",
    "驱逐 = displace.",
    "Urbanism"
  ],
  [
    "zh-c1-21",
    "在医学影像诊断学里，将罕见病隐匿征象归入鉴别诊断清单，往往是区分合格阅片者与卓越临床顾问的分水岭。",
    "鉴别诊断",
    "Zài yīxué yǐngxiàng zhěnduànxué lǐ, jiāng hǎnjiànbìng yǐnnì zhēngxiàng guīrù jiànbié zhěnduàn qīngdān, wǎngwǎng shì qūfēn hégé yuèpiànzhě yǔ zhuóyuè línchuáng gùwèn de fēnshuǐlǐng.",
    "Including subtle rare-disease signs in the differential separates sharp diagnosticians.",
    "分水岭 = watershed.",
    "Medicine"
  ],
  [
    "zh-c1-22",
    "这位社会人类学家强调，田野调查的核心绝非猎奇地旁观“他者”，而是在长久共处中反观并松动研究者自身预设。",
    "反观",
    "Zhè wèi shèhuì rénlèixuéjiā qiángdiào, tiányě diàochá de héxīn juéfēi lièqí de pángguān “tāzhě”, érshì zài chángjiǔ gòngchǔ zhōng fǎnguān bìng sōngdòng yánjiūzhě zìshēn yùshè.",
    "Fieldwork is never voyeurism; living alongside others unfixes the observer’s own lens.",
    "猎奇 = seek novelty.",
    "Anthropology"
  ],
  [
    "zh-c1-23",
    "面对跨周期资产配置难题，主权基金普遍借由私募股权、实物基建与通胀挂钩债券构建多维风险平价防线。",
    "风险平价",
    "Miànduì kuà zhōuqī zīchǎn pèizhì nántí, zhǔquán jījīn pǔbiàn jièyóu sīmù gǔquán, shíwù jījiàn yǔ tōngzhàng guàgōu zhàiquàn gòujiàn duōwéi fēngxiǎn píngjià fángxiàn.",
    "Sovereign funds pair private equity, real assets, and inflation linkers for risk parity.",
    "挂钩 = pegged/linked.",
    "Finance"
  ],
  [
    "zh-c1-24",
    "这篇文学批评洞察到，主角表面上的犬儒冷漠实则是面对理想反复破产后所筑起的脆弱自我防御甲壳。",
    "犬儒",
    "Zhè piān wénxué pīpíng dòngchá dào, zhǔjué biǎomiàn shàng de quǎnrú lěngmò shízé shì miànduì lǐxiǎng fǎnfù pòchǎn hòu suǒ zhùqǐ de cuìruò zìwǒ fángyù jiǎké.",
    "Beneath surface cynicism lies a brittle shell built after repeated shattered ideals.",
    "犬儒 = cynical.",
    "Literature"
  ],
  [
    "zh-c1-25",
    "若不从根本上扭转能源基础设施的碳锁定效应，即便当下制定宏伟减排愿景，未来数十年仍将受制于既有电厂寿命。",
    "碳锁定",
    "Ruò bù cóng gēnběn shàng niǔzhuǎn néngyuán jīchǔ shèshī de tàn suǒdìng xiàoyìng, jíbiàn dāngxià zhìdìng hóngwěi jiǎnpái yuànjǐng, wèilái shùshí nián réng jiāng shòuzhì yú jìyǒu diànchǎng shòumìng.",
    "Without breaking carbon lock-in, legacy power-plant lifespans bind emissions for decades.",
    "受制于 = constrained by.",
    "Climate"
  ],
  [
    "zh-c1-26",
    "在当代政治哲学争论中，程序自由主义与社群主义围绕“中立国家是否可能以及是否可欲”展开了持久交锋。",
    "中立国家",
    "Zài dāngdài zhèngzhì zhéxué zhēnglùn zhōng, chéngxù zìyóuzhǔyì yǔ shèqúnzhǔyì wéirào “zhōnglì guójiā shìfǒu kěnéng yǐjí shìfǒu kěyù” zhǎnkāi le chíjiǔ jiāofēng.",
    "Liberals and communitarians still clash over whether a value-neutral state can exist.",
    "可欲 = desirable.",
    "Philosophy"
  ],
  [
    "zh-c1-27",
    "随着显微冷冻电镜分辨率突破原子级，结构生物学家得以直接凝视蛋白质折叠瞬间的构象跃迁，大幅压缩新药筛选周期。",
    "构象",
    "Suízhe xiǎnwēi lěngdòng diànjìng fēnbiànlǜ tūpò yuánzǐjí, jiégòu shēngwùxuéjiā déyǐ zhíjiē níngshì dànbáizhì zhédié shùnjiān de gòuxiàng yuèqiān, dàfú yāsuō xīnyào shāixuǎn zhōuqī.",
    "Atomic-resolution cryo-EM exposes protein conformational flips, speeding drug discovery.",
    "冷冻电镜 = cryo-EM.",
    "Science"
  ],
  [
    "zh-c1-28",
    "他一针见血地指出，某些标榜“扁平化”的组织并非真正消解了权力，只是将明晰的科层秩序替换为难以察觉的人际暗流。",
    "科层秩序",
    "Tā yìzhēnjiànxiě de zhǐchū, mǒuxiē biāobǎng “biǎnpínghuà” de zǔzhī bìng fēi zhēnzhèng xiāojiě le quánlì, zhǐshì jiāng míngxī de kēcéng zhìxù tìhuàn wèi nányǐ chájué de rénjì ànliú.",
    "“Flat” orgs rarely dissolve power; they swap visible hierarchy for unspoken politics.",
    "标榜 = proclaim.",
    "Management"
  ],
  [
    "zh-c1-29",
    "在古代财政史上，一条鞭法虽显著简化了繁苛税目，却也令基层白银供给波动直接传导至千家万户的生计荣枯。",
    "白银供给",
    "Zài gǔdài cáizhèngshǐ shàng, Yìtiáobiānfǎ suī xiǎnzhù jiǎnhuà le fánkē shuìmù, què yě lìng jīcéng báiyín gōngjǐ bōdòng zhíjiē chuándǎo zhì qiānjiāwànhù de shēngjì róngkū.",
    "The Single Whip tax reform simplified levies yet exposed households to silver swings.",
    "荣枯 = rise and fall.",
    "History"
  ],
  [
    "zh-c1-30",
    "纵观世界城市规划史，过度崇尚功能分区与车行至上的现代主义蓝图，常在不知不觉中抽空了街道原有的交往活力。",
    "功能分区",
    "Zòngguān shìjiè chéngshì guīhuàshǐ, guòdù chóngshàng gōngnéng fēnqū yǔ chēxíng zhìshàng de xiàndàizhǔyì lántú, cháng zài bùzhībùjué zhōng chōukōng le jiēdào yuányǒu de jiāowǎng huólì.",
    "Rigid zoning and car-first modernism quietly drained streets of everyday social life.",
    "崇尚 = champion.",
    "Urbanism"
  ],
  [
    "zh-c1-31",
    "在国际气候谈判语境里，“共同但有区别的责任”始终是调和历史累计排放账本与未来减排增量分配的枢纽原则。",
    "枢纽原则",
    "Zài guójì qìhòu tánpàn yǔjìng lǐ, “gòngtóng dàn yǒu qūbié de zérèn” shǐzhōng shì tiáohé lìshǐ lěijì páifàng zhàngběn yǔ wèilái jiǎnpái zēngliàng fēnpèi de shūniǔ yuánzé.",
    "“Common but differentiated responsibilities” bridges past emissions and future cuts.",
    "调和 = reconcile.",
    "Policy"
  ],
  [
    "zh-c1-32",
    "这本关于记忆神经机制的著作驳斥了脑内静态存档隐喻，指出每一次追忆都是一场夹杂当下情绪的即时再构建。",
    "再构建",
    "Zhè běn guānyú jìyì shénjīng jīzhì de zhùzuò bóchì le nǎo nèi jìngtài cúndàng yǐnyù, zhǐchū měi yí cì zhuīyì dōu shì yì chǎng jiāzá dāngxià qíngxù de jíshí zài gòujiàn.",
    "Every act of remembering reconstructs the past colored by present mood.",
    "追忆 = recall.",
    "Psychology"
  ],
  [
    "zh-c1-33",
    "面对跨国并购中的反垄断审查，监管机构关注的焦点正从单纯消费端涨价转向数据护城河与潜在创新窒息效应。",
    "反垄断",
    "Miànduì kuàguó bìnggòu zhōng de fǎnlǒngduàn shěnchá, jiānguǎn jīgòu guānzhù de jiāodiǎn zhèng cóng dānchún xiāofèiduān zhǎngjià zhuǎnxiàng shùjù hùchénghé yǔ qiánzài chuàngxīn zhìxī xiàoyìng.",
    "Antitrust probes now weigh data moats and killer acquisitions alongside consumer prices.",
    "审查 = review.",
    "Law"
  ],
  [
    "zh-c1-34",
    "他以冷峻白描勾勒出工业衰退带小镇居民的日常坚忍，绝不诉诸廉价悲情，反令读者的无力感愈发沉重。",
    "冷峻白描",
    "Tā yǐ lěngjùn báimiáo gōulè chū gōngyè shuāituìdài xiǎozhèn jūmín de rìcháng jiānrěn, jué bù sùzhū liánjià bēiqíng, fǎn lìng dúzhě de wúlìgǎn yùfā chénzhòng.",
    "Austere plain prose catches rust-belt endurance without sentimentality.",
    "白描 = spare line sketch.",
    "Literature"
  ],
  [
    "zh-c1-35",
    "当企业过度沉溺于指标拆解与短期激励，往往会触发古德哈特定律：原本用于衡量健康的尺子被扭曲为追逐目标本身。",
    "古德哈特定律",
    "Dāng qǐyè guòdù chénnì yú zhǐbiāo chāijiě yǔ duǎnqī jīlì, wǎngwǎng huì chùfā Gǔdéhātè dìnglǜ: yuánběn yòngyú héngliáng jiànkāng de chǐzi bèi niǔqū wèi zhuīzhú mùbiāo běnshēn.",
    "Goodhart’s law hits when a measure turns into a target and loses its truth.",
    "扭曲 = distort.",
    "Management"
  ],
  [
    "zh-c1-36",
    "在讨论语言消亡危机时，语言学家指出每失落一种小众母语，人类便永久失去一套独一无二的生态分类与认知编码。",
    "认知编码",
    "Zài tǎolùn yǔyán xiāowáng wēijī shí, yǔyánxuéjiā zhǐchū měi shīluò yì zhǒng xiǎozhòng mǔyǔ, rénlèi biàn yǒngjiǔ shīqù yí tào dúyīwú’èr de shēngtài fēnlèi yǔ rènzhī biānmǎ.",
    "Each lost minority tongue erases an irreplaceable taxonomy of nature and thought.",
    "消亡 = vanish.",
    "Linguistics"
  ],
  [
    "zh-c1-37",
    "这座古老运河闸门通过巧妙利用水位落差与双闸互控，令重载漕船得以在不耗费外力的情况下逆流稳步攀升。",
    "双闸互控",
    "Zhè zuò gǔlǎo yùnhé zhámén tōngguò qiǎomiào lìyòng shuǐwèi luòchā yǔ shuāngzhá hùkòng, lìng zhòngzài cáochuán déyǐ zài bù hàofèi wàilì de qíngkuàng xià nìliú wěnbù pānshēng.",
    "Paired pound locks lift heavy grain barges upstream using gravity alone.",
    "漕船 = grain barge.",
    "Engineering"
  ],
  [
    "zh-c1-38",
    "他在评述当代摄影伦理时诘问：当镜头凝视他人的苦难并斩获国际奖项，影像究竟是在唤起行动，还是在消费悲伤？",
    "诘问",
    "Tā zài píngshù dāngdài shèyǐng lúnlǐ shí jiéwèn: dāng jìngtóu níngshì tārén de kǔnàn bìng zhǎnhuò guójì jiǎngxiàng, yǐngxiàng jiūjìng shì zài huànqǐ xíngdòng, háishi zài xiāofèi bēishāng?",
    "He presses documentary ethics: does prize-winning pain mobilize empathy or consume grief?",
    "诘问 = interrogate sharply.",
    "Art"
  ],
  [
    "zh-c1-39",
    "唯有将算法推荐的可解释性与用户可逆退出权写入底层法规，平台治理才能超越事后删帖的被动救火模式。",
    "可逆退出",
    "Wéiyǒu jiāng suànfǎ tuījiàn de kě jiěshìxìng yǔ yònghù kěnì tuìchūquán xiěrù dǐcéng fǎguī, píngtái zhìlǐ cái néng chāoyuè shìhòu shāntiē de bèidòng jiùhuǒ móshì.",
    "Explainability and easy opt-outs move governance past reactive content takedowns.",
    "可解释性 = explainability.",
    "Tech"
  ],
  [
    "zh-c1-40",
    "从宏大地质时间尺度审视，人类文明全部的辉煌兴衰不过是全新世温暖气候窗口里极其短暂却璀璨的一瞬。",
    "全新世",
    "Cóng hóngdà dìzhì shíjiān chǐdù shěnshì, rénlèi wénmíng quánbù de huīhuáng xīngshuāi búguò shì Quánxīnshì wēnnuǎn qìhòu chuāngkǒu lǐ jíqí duǎnzàn què cuǐcàn de yíshùn.",
    "Against deep geology, all civilization fits inside one brief, mild Holocene window.",
    "一瞬 = a fleeting blink.",
    "Climate"
  ],
  [
    "zh-c1-41",
    "他在临床循证医学讲座中告诫医师，统计显著性绝不等同于临床意义，必须审慎权衡绝对风险降幅与不良反应代价。",
    "绝对风险",
    "Tā zài línchuáng xúnzhèng yīxué jiǎngzuò zhōng gàojiè yīshī, tǒngjì xiǎnzhùxìng jué bù děngtóng yú línchuáng yìyì, bìxū shěnshèn quánhéng juéduì fēngxiǎn jiàngfú yǔ bùliáng fǎnyìng dàijià.",
    "P-values are not patient benefit; weigh absolute risk drop against side-effect harm.",
    "循证医学 = evidence-based med.",
    "Medicine"
  ],
  [
    "zh-c1-42",
    "当金融创新跑赢监管框架，看似分散风险的衍生品多层嵌套，往往在流动性骤枯之际沦为放大系统性传染的导火索。",
    "多层嵌套",
    "Dāng jīnróng chuàngxīn pǎoyíng jiānguǎn kuàngjià, kànsì fēnsàn fēngxiǎn de yǎnshēngpǐn duōcéng qiàntào, wǎngwǎng zài liúdòngxìng zhòukū zhī jì lúnwéi fàngdà xìtǒngxìng chuánrǎn de dǎohuǒsuǒ.",
    "Layered derivatives disperse risk in calm weather, then spread contagion when cash freezes.",
    "骤枯 = abruptly dry up.",
    "Finance"
  ],
  [
    "zh-c1-43",
    "这位建筑批评家指出，真正可持续的极简空间并不源于昂贵隐形五金，而源于顺应日照风向的朴素体量与自然通风。",
    "体量",
    "Zhè wèi jiànzhù pīpíngjiā zhǐchū, zhēnzhèng kě chíxù de jíjiǎn kōngjiān bìng bù yuánzì ángguì yǐnxíng wǔjīn, ér yuánzì shùnyìng rìzhào fēngxiàng de pǔsù tǐliàng yǔ zìrán tōngfēng.",
    "True sustainability comes not from costly hidden trim, but sun-and-wind-wise massing.",
    "体量 = building massing.",
    "Architecture"
  ],
  [
    "zh-c1-44",
    "在学术史演变中，范式更迭极少经由单一决定性实验完成，而更多发生在旧范式面对反常现象日渐不堪重负之际。",
    "反常现象",
    "Zài xuéshùshǐ yǎnbiàn zhōng, fànshì gēngdié jíshǎo jīngyóu dānyī juédìngxìng shíyàn wánchéng, ér gèng duō fāshēng zài jiù fànshì miànduì fǎncháng xiànxiàng rìjiàn bùkān zhòngfù zhī jì.",
    "Paradigms rarely shift on one test; anomalies pile up until the old frame buckles.",
    "不堪重负 idiom.",
    "Science"
  ],
  [
    "zh-c1-45",
    "若将艺术教育窄化为考级技巧训练，孩子或许能精准复现标准曲谱，却悄然丧失了与不确定美学惊奇对话的能力。",
    "窄化",
    "Ruò jiāng yìshù jiàoyù zhǎihuà wèi kǎojí jìqiǎo xùnliàn, háizi huòxǔ néng jīngzhǔn fùxiàn biāozhǔn qǔpǔ, què qiǎorán sàngshī le yǔ búquèdìng měixué jīngqí duìhuà de nénglì.",
    "Reducing art to exam grades yields flawless scales stripped of playful wonder.",
    "惊奇 = astonishment.",
    "Education"
  ],
  [
    "zh-c1-46",
    "他耗时数年整理的海关档卷揭示，茶叶、瓷器与白银的跨洋对流曾在近代早期将四大洲悄然编织进同一张物价网络。",
    "跨洋对流",
    "Tā hàoshí shù nián zhěnglǐ de hǎiguān dàngjuàn jiēshì, cháyè, cíqì yǔ báiyín de kuàyáng duìliú céng zài jìndài zǎoqī jiāng sì dà zhōu qiǎorán biānzhī jìn tóng yì zhāng wùjià wǎngluò.",
    "Customs rolls reveal tea, porcelain, and silver tying four continents into one price web.",
    "编织 = weave.",
    "History"
  ],
  [
    "zh-c1-47",
    "面对日益稀缺的深层地下水，单一阶梯水价难以扭转超采惯性，仍须配合流域确权与跨部门生态配额协同监管。",
    "阶梯水价",
    "Miànduì rìyì xīquē de shēncéng dìxiàshuǐ, dānyī jiētī shuǐjià nányǐ niǔzhuǎn chāocǎi guànxìng, réng xū pèihé liúyù quèquán yǔ kuà bùmén shēngtài pèi’é xiétóng jiānguǎn.",
    "Tiered water tariffs alone cannot halt aquifer depletion without basin water rights.",
    "超采 = over-extract.",
    "Policy"
  ],
  [
    "zh-c1-48",
    "在当代社会理论视野中，加速主义揭示了现代主体如何在无限效率追逐中陷入“跑得越快、越觉时间匮乏”的悖论。",
    "悖论",
    "Zài dāngdài shèhuì lǐlùn shìyě zhōng, jiāsùzhǔyì jiēshì le xiàndài zhǔtǐ rúhé zài wúxiàn xiàolǜ zhuīzhú zhōng xiànrù “pǎo de yuè kuài, yuè jué shíjiān kuìfá” de bèilùn.",
    "Social acceleration traps people in a paradox: running faster yields less free time.",
    "悖论 = paradox.",
    "Sociology"
  ],
  [
    "zh-c1-49",
    "这位作曲家将民间号子的粗粝节律嵌入严谨的十二音列框架，在秩序与野性之间开辟出极具辨识度的个人音色疆域。",
    "粗粝",
    "Zhè wèi zuòqǔjiā jiāng mínjiān hàozi de cūlì jiélǜ qiànrù yánjǐn de shí’èr yīnliè kuàngjià, zài zhìxù yǔ yěxìng zhījiān kāipì chū jí jù biànshídù de gèrén yīnsè jiāngyù.",
    "Raw folk work-chants meet twelve-tone rigor to carve an unmistakable sonic signature.",
    "粗粝 = gritty/unpolished.",
    "Music"
  ],
  [
    "zh-c1-50",
    "归根结底，成熟的智识生活并不追求筑起无懈可击的观念堡垒，而在持续自我修正中葆有对世界复杂性的谦卑敬畏。",
    "无懈可击",
    "Guīgēnjiédǐ, chéngshú de zhìshí shēnghuó bìng bù zhuīzhú zhùqǐ wúxièkějī de guānniàn bǎolěi, ér zài chíxù zìwǒ xiūzhèng zhōng bǎoyǒu duì shìjiè fùzáxìng de qiānbēi jìngwèi.",
    "Mature thought seeks no airtight fortress — only humility and steady self-revision.",
    "葆有 = preserve tenderly.",
    "Philosophy"
  ],
  [
    "zh-c1-51",
    "面对跨国税基侵蚀与利润转移难题，多边协作正艰难推演全球最低税率共识的落地细则。",
    "税基侵蚀",
    "Miànduì kuàguó shuìjī qīnshí yǔ lìrùn zhuǎnyí nántí, duōbiān xiézuò zhèng jiānnán tuīyǎn quánqiú zuìdī shuìlǜ gòngshí de luòdì xìzé.",
    "Multilateral talks hammer out rules for a global minimum tax against profit shifting.",
    "多边 = multilateral.",
    "Macro"
  ],
  [
    "zh-c1-52",
    "这幅晚明山水的奇绝之处，在于作者以枯笔焦墨逆写荒凉，却在留白幽壑间藏下一线生机。",
    "枯笔焦墨",
    "Zhè fú wǎn Míng shānshuǐ de qíjué zhī chù, zàiyú zuòzhě yǐ kūbǐ jiāomò nìxiě huāngliáng, què zài liúbái yōuhè jiān cángxià yíxiàn shēngjī.",
    "Dry brush and parched ink evoke austerity while sparse hollows hide quiet life.",
    "幽壑 = deep ravine.",
    "Art"
  ],
  [
    "zh-c1-53",
    "当政策评估忽略一般均衡反馈效应，局部看似奏效的补贴往往在相邻市场引发意料之外的扭曲。",
    "一般均衡",
    "Dāng zhèngcè pínggū hūlüè yìbān jūnhéng fǎnkuì xiàoyìng, júbù kànsì zòuxiào de bǔtiē wǎngwǎng zài xiānglín shìchǎng yǐnfā yìliào zhīwài de niǔqū.",
    "Ignoring general-equilibrium spillovers lets tidy local subsidies distort adjacent markets.",
    "奏效 = take effect.",
    "Economy"
  ],
  [
    "zh-c1-54",
    "她在评注古典诗学时辨明，“含蓄”绝非故弄玄虚，而是把千言万语收敛进一个克制而锋利的意象。",
    "含蓄",
    "Tā zài píngzhù gǔdiǎn shīxué shí biànmíng, “hánxù” juéfēi gùnòng xuánxū, érshì bǎ qiānyán wànyǔ shōuliǎn jìn yígè kèzhì ér fēnglì de yìxiàng.",
    "Subtlety is not obscurity; it distills vast feeling into one restrained, sharp image.",
    "故弄玄虚 idiom.",
    "Literature"
  ],
  [
    "zh-c1-55",
    "随着深海矿产勘探议程提速，如何在关键金属供给焦虑与未知底栖生态保护间划界引发激烈博弈。",
    "底栖生态",
    "Suízhe shēnhǎi kuàngchǎn kāntàn yìchéng tísù, rúhé zài guānjiàn jīnshǔ gōngjǐ jiāolǜ yǔ wèizhī dǐqī shēngtài bǎohù jiān huàjiè yǐnfā jīliè bóyì.",
    "Deep-sea mining pits critical-mineral demand against fragile benthic ecosystems.",
    "勘探 = exploration.",
    "Ecology"
  ],
  [
    "zh-c1-56",
    "从语言类型学视角观之，汉语的话题—述题结构赋予了语篇极大的信息聚焦弹性与语境留白空间。",
    "话题—述题",
    "Cóng yǔyán lèixíngxué shìjiǎo guānzhī, Hànyǔ de huàtí—shùtí jiégòu fùyǔ le yǔpiān jí dà de xìnxī jùjiāo tánxìng yǔ yǔjìng liúbái kōngjiān.",
    "Topic-comment structure gives Chinese discourse remarkable agility in focus and context.",
    "语篇 = discourse.",
    "Linguistics"
  ],
  [
    "zh-c1-57",
    "倘若临床指南制定委员会未能充分披露药企资助关联，再严谨的循证评级体系也难以自证清白。",
    "资助关联",
    "Tǎngruò línchuáng zhǐnán zhìdìng wěiyuánhuì wèi néng chōngfèn pīlù yàoqǐ zīzhù guānlián, zài yánjǐn de xúnzhèng píngjí tǐxì yě nányǐ zìzhèng qīngbái.",
    "Without full conflict-of-interest disclosure, even rigorous clinical guidelines lose trust.",
    "自证清白 idiom.",
    "Medicine"
  ],
  [
    "zh-c1-58",
    "他以扎实的计量史学证据反驳了单一气候决定论，指出制度吸纳与仓储调剂才是王朝抗灾韧性的枢纽。",
    "仓储调剂",
    "Tā yǐ zhāshí de jìliàng shǐxué zhèngjù fǎnbó le dānyī qìhòu juédìnglùn, zhǐchū zhìdù xīnà yǔ cāngchǔ tiáojì cái shì wángcháo kàngzāi rènxìng de shūniǔ.",
    "Granary reserves and institutional reach drove dynastic resilience beyond mere weather.",
    "决定论 = determinism.",
    "History"
  ],
  [
    "zh-c1-59",
    "在大型工程治理中，将隐性安全裕度逐步当作“多余成本”削减的倾向，往往是灾难性失效的共同前奏。",
    "安全裕度",
    "Zài dàxíng gōngchéng zhìlǐ zhōng, jiāng yǐnxìng ānquán yùdù zhúbù dàngzuò “duōyú chéngběn” xuējiǎn de qīngxiàng, wǎngwǎng shì zāinànxìng shīxiào de gòngtóng qiánzòu.",
    "Trimming invisible safety margins as “waste” precedes nearly every catastrophic failure.",
    "前奏 = prelude.",
    "Engineering"
  ],
  [
    "zh-c1-60",
    "这份关于数字劳工的田野报告揭露，算法派单在宣称赋予时间自由的同时，正以隐秘评分重塑高强度规训。",
    "规训",
    "Zhè fèn guānyú shùzì láogōng de tiányě bàogào jiēlù, suànfǎ pàidān zài xuānchēng fùyǔ shíjiān zìyóu de tóngshí, zhèng yǐ yǐnmì píngfēn chóngsù gāo qiángdù guīxùn.",
    "Gig algorithms promise flexible hours while imposing tight invisible discipline.",
    "规训 = discipline.",
    "Sociology"
  ],
  [
    "zh-c1-61",
    "随着高通量基因测序成本断崖式下跌，医学正从群体平均处方逐步迈向依据个体突变谱定制的精准干预。",
    "突变谱",
    "Suízhe gāotōngliàng jīyīn cèxù chéngběn duànyáshì xiàdiē, yīxué zhèng cóng qúntǐ píngjūn chǔfāng zhúbù màixiàng yījù gètǐ tūbiànpǔ dìngzhì de jīngzhǔn gānyù.",
    "Plunging sequencing costs shift medicine from population averages to individualized care.",
    "断崖式 = cliff-like drop.",
    "Medicine"
  ],
  [
    "zh-c1-62",
    "他在哲学辩驳中拆穿了“诉诸自然”的隐蔽谬误：某一现象由来已久，并不自动赋予其道德上的正当豁免。",
    "诉诸自然",
    "Tā zài zhéxué biànbó zhōng chāichuān le “sùzhū zìrán” de yǐnbì miùwù: mǒu yí xiànxiàng yóulái yǐ jiǔ, bìng bù zìdòng fùyǔ qí dàodé shàng de zhèngdàng huòmiǎn.",
    "Age or prevalence never grants moral exemption — the classic naturalistic fallacy.",
    "豁免 = exemption.",
    "Philosophy"
  ],
  [
    "zh-c1-63",
    "当央行被迫在遏制通胀与维稳主权债市之间走钢丝，任何模糊的沟通措辞都会瞬间放大市场波动率。",
    "走钢丝",
    "Dāng yāngháng bèipò zài èzhì tōngzhàng yǔ wéiwěn zhǔquán zhàishì zhījiān zǒugāngsī, rènhé móhu de gōutōng cuòcí dōu huì shùnjiān fàngdà shìchǎng bōdònglǜ.",
    "Walking the tightrope between inflation and bond stability leaves zero room for vague cues.",
    "走钢丝 = tightrope.",
    "Macro"
  ],
  [
    "zh-c1-64",
    "这座古老书库收藏的活字印本残卷，不仅见证了东亚雕版与活字工艺的并行演进，更保存了宋元俗字谱系。",
    "活字印本",
    "Zhè zuò gǔlǎo shūkù shōucáng de huózì yìnběn cánjuàn, bùjǐn jiànzhèng le Dōngyà diāobǎn yǔ huózì gōngyì de bìngxíng yǎnjìn, gèng bǎocún le Sòng Yuán súzì pǔxì.",
    "Surviving movable-type leaves illuminate parallel print traditions and vernacular scripts.",
    "并行 = parallel.",
    "History"
  ],
  [
    "zh-c1-65",
    "在讨论文化遗产归还议题时，法律所有权条文与历史伦理偿还诉求之间的张力往往难以通过单一判例消解。",
    "伦理偿还",
    "Zài tǎolùn wénhuà yíchǎn guīhuán yìtí shí, fǎlǜ suǒyǒuquán tiáowén yǔ lìshǐ lúnlǐ chánghuán sùqiú zhījiān de zhānglì wǎngwǎng nányǐ tōngguò dānyī pànlì xiāojiě.",
    "Restitution debates pit legal title against historical ethics beyond simple case law.",
    "判例 = precedent.",
    "Law"
  ],
  [
    "zh-c1-66",
    "真正经得住时间淘洗的建筑作品，往往不依赖眩目的表皮造型，而凭空间序列与光影秩序唤醒深层身体记忆。",
    "空间序列",
    "Zhēnzhèng jīng de zhù shíjiān táoxǐ de jiànzhù zuòpǐn, wǎngwǎng bù yīlài xuànmù de biǎopí zàoxíng, ér píng kōngjiān xùliè yǔ guāngyǐng zhìxù huànxǐng shēncéng shēntǐ jìyì.",
    "Timeless architecture moves bodies through light and sequence, not flashy facades.",
    "淘洗 = sift through time.",
    "Architecture"
  ],
  [
    "zh-c1-67",
    "若将学术评价完全交由期刊影响因子代劳，实质上便是将同行实质甄别的责任外包给了粗糙的统计学平均值。",
    "外包",
    "Ruò jiāng xuéshù píngjià wánquán jiāoyóu qīkān yǐngxiǎng yīnzǐ dàiláo, shízhì shàng biàn shì jiāng tóngháng shízhì zhēnbié de zérèn wàibāo gěi le cūcāo de tǒngjìxué píngjūnzhí.",
    "Outsourcing peer review to impact factors substitutes averages for judgment.",
    "甄别 = discern.",
    "Academia"
  ],
  [
    "zh-c1-68",
    "她在纪实写作中刻意克制全知旁白，转而让彼此矛盾的档案、信件与当事人口述自行摩擦出历史的棱角。",
    "棱角",
    "Tā zài jìshí xiězuò zhōng kèyì kèzhì quánzhī pángbái, zhuǎn’ér ràng bǐcǐ máodùn de dàng’àn, xìnjiàn yǔ dāngshìrén kǒushù zìxíng mócā chū lìshǐ de léngjiǎo.",
    "Skipping omniscient narration lets clashing archives and letters reveal history’s sharp edges.",
    "全知 = omniscient.",
    "Literature"
  ],
  [
    "zh-c1-69",
    "面对极端气候诱发的农业保险赔付激增，传统精算模型亟需吸纳高分辨率物理模拟以重估尾部风险。",
    "尾部风险",
    "Miànduì jíduān qìhòu yòufā de nóngyè bǎoxiǎn péifù jīzēng, chuántǒng jīngsuàn móxíng jídài xīnà gāo fēnbiànlǜ wùlǐ mónǐ yǐ chónggū wěibù fēngxiǎn.",
    "Soaring climate claims push actuaries to blend physics simulation into tail-risk pricing.",
    "精算 = actuarial.",
    "Finance"
  ],
  [
    "zh-c1-70",
    "在认知科学视野里，所谓的直觉洞察并非神秘第六感，而是长期密集训练内化后在亚意识层完成的快速模式匹配。",
    "内化",
    "Zài rènzhī kēxué shìyě lǐ, suǒwèi de zhíjué dòngchá bìng fēi shénmì dìliùgǎn, érshì chángqī mìjí xùnliàn nèihuà hòu zài yà yìshí céng wánchéng de kuàisù móshì pǐpèi.",
    "Expert intuition is not magic — it is pattern matching forged through deep practice.",
    "模式匹配.",
    "Psychology"
  ],
  [
    "zh-c1-71",
    "这位外交史家剖析指出，缓冲国在强权夹缝中虽常显被动，却往往凭精细的均势周旋赢得意想不到的战略回旋。",
    "均势周旋",
    "Zhè wèi wàijiāoshǐjiā pōuxī zhǐchū, huǎnchōngguó zài qiángquán jiāfèng zhōng suī cháng xiǎn bèidòng, què wǎngwǎng píng jīngxì de jūnshì zhōuxuán yíngdé yìxiǎngbúdào de zhànlüè huíxuán.",
    "Buffer states maneuver between great powers via deft balance-of-power diplomacy.",
    "周旋 = maneuver tactfully.",
    "History"
  ],
  [
    "zh-c1-72",
    "一旦公共基础设施长期欠账维护，隐性折旧便会以指数级速度累积，终在某次常规负荷下演变为系统性瘫痪。",
    "隐性折旧",
    "Yídàn gōnggòng jīchǔ shèshī chángqī qiànzhàng wéihù, yǐnxìng zhéjiù biàn huì yǐ zhǐshùjí sùdù lěijī, zhōng zài mǒu cì chángguī fùhè xià yǎnbiàn wèi xìtǒngxìng tānhuàn.",
    "Deferred maintenance compounds silently until routine load triggers systemic breakdown.",
    "瘫痪 = paralysis.",
    "Engineering"
  ],
  [
    "zh-c1-73",
    "他在美学讲座中辨析“壮美”与“优美”的心理机制：前者伴随敬畏与震慑，后者则在秩序和谐中带来舒缓抚慰。",
    "壮美",
    "Tā zài měixué jiǎngzuò zhōng biànxī “zhuàngměi” yǔ “yōuměi” de xīnlǐ jīzhì: qiánzhě bànzuí jìngwèi yǔ zhènshè, hòuzhě zé zài zhìxù héxié zhōng dàilái shūhuǎn fǔwèi.",
    "The sublime mixes awe and tremble; beauty soothes through calm harmony.",
    "震慑 = awe/intimidate.",
    "Philosophy"
  ],
  [
    "zh-c1-74",
    "随着生物医药进入多模态数据驱动时代，湿实验验证速度与干实验模拟迭代之间的节拍耦合愈发关键。",
    "节拍耦合",
    "Suízhe shēngwù yīyào jìnrù duō mótài shùjù qūdòng shídài, shī shíyàn yànzhèng sùdù yǔ gàn shíyàn mónǐ diédài zhījiān de jiépāi ǒuhé yùfā guānjiàn.",
    "Tight coupling between dry simulation and wet-lab testing drives modern biotech speed.",
    "耦合 = coupling.",
    "Science"
  ],
  [
    "zh-c1-75",
    "面对城市遗产旅游的同质化陷阱，唯有尊重当地社群的日常叙事权，古老街巷才不致沦为空心化的布景舞台。",
    "空心化",
    "Miànduì chéngshì yíchǎn lǚyóu de tóngzhìhuà xiànjǐng, wéiyǒu zūnzhòng dāngdì shèqún de rìcháng xùshìquán, gǔlǎo jiēxiàng cái bú zhì lúnwéi kōngxīnhuà de bùjǐng wǔtái.",
    "Respecting residents’ own stories keeps old quarters from hollowing into movie sets.",
    "同质化 = homogenization.",
    "Urbanism"
  ],
  [
    "zh-c1-76",
    "这份经济史论文修正了过度简化的人口周期模型，凸显商业信用扩张如何为近代工坊提供跨季节流动性支撑。",
    "流动性支撑",
    "Zhè fèn jīngjìshǐ lùnwén xiūzhèng le guòdù jiǎnhuà de rénkǒu zhōuqī móxíng, tūxiǎn shāngyè xìnyòng kuòzhāng rúhé wèi jìndài gōngfāng tígōng kuà jìjié liúdòngxìng zhīchēng.",
    "Merchant credit kept early-modern workshops liquid across slack seasons.",
    "凸显 = highlight.",
    "Economy"
  ],
  [
    "zh-c1-77",
    "在刑法教义学讨论中，罪刑法定原则恰如一道坚固堤坝，严防司法裁量权在社会情绪波动时肆意越界扩张。",
    "罪刑法定",
    "Zài xíngfǎ jiàoyìxué tǎolùn zhōng, zuìxíng fǎdìng yuánzé qiàrú yí dào jiāngù dībà, yánfáng sīfǎ cáiliàngquán zài shèhuì qíngxù bōdòng shí sìyì yuèjiè kuòzhāng.",
    "Nulla poena sine lege dams back arbitrary punishment during public outcry.",
    "堤坝 = dike/dam.",
    "Law"
  ],
  [
    "zh-c1-78",
    "当人类把越来越多日常决策委托给黑箱算法，如何在事后追究责任归属便成了现代行政法绕不开的棘手难题。",
    "责任归属",
    "Dāng rénlèi bǎ yuèláiyuè duō rìcháng juécè wěituō gěi hēixiāng suànfǎ, rúhé zài shìhòu zhuījiū zérèn guīshǔ biàn chéng le xiàndài xíngzhèngfǎ ràobùkāi de jíshǒu nántí.",
    "Delegating choices to black-box algorithms leaves administrative law wrestling with accountability.",
    "委托 = delegate.",
    "Tech"
  ],
  [
    "zh-c1-79",
    "这位古籍修复专家始终信奉“最小干预”准则：宁可留下诚实可辨的历史修补痕，绝不以假乱真涂改前人原迹。",
    "最小干预",
    "Zhè wèi gǔjí xiūfù zhuānjiā shǐzhōng xìnfèng “zuìxiǎo gānyù” zhǔnzé: nìngkě liúxià chéngshí kěbiàn de lìshǐ xiūbǔhén, jué bù yǐjiǎluànzhēn túgǎi qiánrén yuánjì.",
    "Minimal intervention leaves honest mends visible instead of forging antiquity.",
    "以假乱真 idiom.",
    "Art"
  ],
  [
    "zh-c1-80",
    "倘若一个组织只靠英雄主义式的个人超负荷冲刺维系交付，其看似光鲜的增速背后往往暗藏着组织熵增的剧烈反噬。",
    "熵增",
    "Tǎngruò yígè zǔzhī zhǐ kào yīngxióngzhǔyì shì de gèrén chāo fùhè chōngcì wéixì jiāofù, qí kànsì guāngxiān de zēngsù bèihòu wǎngwǎng àncáng zhe zǔzhī shāngzēng de jùliè fǎnshì.",
    "Relying on heroic overwork hides rising organizational entropy that eventually bites back.",
    "反噬 = backlash.",
    "Management"
  ],
  [
    "zh-c1-81",
    "在讨论新闻客观性时，她尖锐指出把对立双方篇幅机械五五开，在事实权重悬殊的科学议题上反而构成隐性误导。",
    "机械五五开",
    "Zài tǎolùn xīnwén kèguānxìng shí, tā jiānruì zhǐchū bǎ duìlì shuāngfāng piānfú jīxiè wǔwǔkāi, zài shìshí quánzhòng xuánshū de kēxué yìtí shàng fǎn’ér gòuchéng yǐnxìng wùdǎo.",
    "False balance misleads readers when scientific weight tilts overwhelmingly to one side.",
    "悬殊 = starkly disparate.",
    "Media"
  ],
  [
    "zh-c1-82",
    "随着碳定价机制逐步迈向跨区域联网，边际减排成本最低的技术路径方能获得跨国资本的持续理性青睐。",
    "边际减排",
    "Suízhe tàn dìngjià jīzhì zhúbù màixiàng kuà qūyù liánwǎng, biānjì jiǎnpái chéngběn zuì dī de jìshù lùjìng fāng néng huòdé kuàguó zīběn de chíxù lǐxìng qīnglài.",
    "Linked carbon pricing directs capital toward the lowest marginal abatement cost.",
    "边际 = marginal.",
    "Climate"
  ],
  [
    "zh-c1-83",
    "他在散文理论中提出，卓越的游记绝非景点清单的华丽拼贴，而是一场借异域风物照见自我局限的精神漫游。",
    "照见",
    "Tā zài sǎnwén lǐlùn zhōng tíchū, zhuóyuè de yóujì juéfēi jǐngdiǎn qīngdān de huálì pīntiē, érshì yì chǎng jiè yìyù fēngwù zhàojiàn zìwǒ júxiàn de jīngshén mànyóu.",
    "Great travelogues mirror one’s own limits against unfamiliar landscapes.",
    "漫游 = wandering.",
    "Literature"
  ],
  [
    "zh-c1-84",
    "从公共卫生经济学视角看，疫苗与清洁饮水之所以具备无与伦比的投入产出比，正源于其强大的群体外溢保护效应。",
    "外溢保护",
    "Cóng gōnggòng wèishēng jīngjìxué shìjiǎo kàn, yìmiáo yǔ qīngjié yǐnshuǐ zhī suǒyǐ jùbèi wúyǔlúnbǐ de tóurù chǎnchūbǐ, zhèng yuánzì qí qiángdà de qúntǐ wàiyì bǎohù xiàoyìng.",
    "Clean water and vaccines pay unmatched returns via sweeping community spillover.",
    "无与伦比 idiom.",
    "Medicine"
  ],
  [
    "zh-c1-85",
    "当人工智能合成文本泛滥成灾，未来互联网最昂贵的稀缺资产或许不再是算力，而是经由真实身份锚定的人类见证。",
    "人类见证",
    "Dāng réngōng zhìnéng héchéng wénběn fànlàn chéngzāi, wèilái hùliánwǎng zuì ángguì de xīquē zīchǎn huòxǔ búzài shì suànlì, érshì jīngyóu zhēnshí shēnfèn máodìng de rénlèi jiànzhèng.",
    "In a sea of synthetic prose, verified human witness becomes the web’s scarcest asset.",
    "锚定 = anchored.",
    "Tech"
  ],
  [
    "zh-c1-86",
    "这座古老山寺保存的壁塑人物衣褶翻飞，虽经数百年香火熏染却愈显古朴苍茫，仿佛凝固了宋代工匠的呼吸。",
    "苍茫",
    "Zhè zuò gǔlǎo shānsì bǎocún de bìsù rénwù yīzhě fānfēi, suī jīng shùbǎinián xiānghuǒ xūnrǎn què yùxiǎn gǔpǔ cāngmáng, fǎngfú nínggù le Sòngdài gōngjiàng de hūxī.",
    "Incense patina deepened these temple sculptures until Song breath felt frozen in clay.",
    "熏染 = smoke-stained.",
    "Art"
  ],
  [
    "zh-c1-87",
    "在讨论货币主权与资本自由流动时，蒙代尔不可能三角冷峻地昭示任何经济体都无法在三者之间全数兼得。",
    "不可能三角",
    "Zài tǎolùn huòbì zhǔquán yǔ zīběn zìyóu liúdòng shí, Méngdài’ěr bùkěnéng sānjiǎo lěngjùn de zhāoshì rènhé jīngjìtǐ dōu wúfǎ zài sānzhě zhījiān quánshù jiāndé.",
    "The Mundell-Fleming trilemma forbids free capital, fixed rates, and policy autonomy all at once.",
    "昭示 = plainly reveal.",
    "Macro"
  ],
  [
    "zh-c1-88",
    "他在批评当代速食知识付费时指出，把经典著作嚼碎成十分钟音频虽降低了门槛，却也无形剥夺了啃读原典的筋骨锻炼。",
    "原典",
    "Tā zài pīpíng dāngdài sùshí zhīshi fùfèi shí zhǐchū, bǎ jīngdiǎn zhùzuò jiáosuì chéng shí fēnzhōng yīnpín suī jiàngdī le ménkǎn, què yě wúxíng bōduó le kěndú yuándiǎn de jīngǔ duànliàn.",
    "Ten-minute summaries lower entry yet skip the intellectual muscle of wrestling primary texts.",
    "筋骨 = sinew/rigor.",
    "Education"
  ],
  [
    "zh-c1-89",
    "若缺乏针对长期失能老人的社会照护保险分担机制，照护重压便会默默落回家庭女性成员肩上并加剧代际贫困传递。",
    "照护保险",
    "Ruò quēfá zhēnduì chángqī shīnéng lǎorén de shèhuì zhàohù bǎoxiǎn fēndān jīzhì, zhàohù zhòngyā biàn huì mòmò luòhuí jiātíng nǚxìng chéngyuán jiānshàng bìng jiājù dàijì pínkùn chuándì.",
    "Without long-term care insurance, eldercare silently falls on daughters and widens poverty.",
    "失能 = disabled/dependent.",
    "Policy"
  ],
  [
    "zh-c1-90",
    "这套分布式共识协议的精妙之处在于，即便在部分节点蓄意作恶的拜占庭环境下，诚实网络依然能够收敛于一致账本。",
    "拜占庭",
    "Zhè tào fēnbùshì gòngshí xiéyì de jīngmiào zhī chù zàiyú, jíbiàn zài bùfèn jiédiǎn xùyì zuò’è de bàizhàntíng huánjìng xià, chéngshí wǎngluò yīrán nénggòu shōuliǎn yú yízhì zhàngběn.",
    "Byzantine fault tolerance preserves consensus even with malicious network nodes.",
    "收敛 = converge.",
    "Tech"
  ],
  [
    "zh-c1-91",
    "他在比较东西方园林哲学时指出，几何规整彰显理性征服自然的气魄，而曲径通幽则隐喻人在天地秩序间的谦逊栖居。",
    "曲径通幽",
    "Tā zài bǐjiào dōngxīfāng yuánlín zhéxué shí zhǐchū, jǐhé guīzhěng zhāngxiǎn lǐxìng zhēngfú zìrán de qìpò, ér qūjìng tōngyōu zé yǐnyù rén zài tiāndì zhìxù jiān de qiānxùn qījū.",
    "Formal axes celebrate order over nature; winding paths honor humble dwelling within it.",
    "曲径通幽 idiom.",
    "Architecture"
  ],
  [
    "zh-c1-92",
    "面对日益频发的跨国供应链断链风险，将“即时库存”适度回调至“稳妥缓冲”正成为制造业董事会的普遍再定价。",
    "即时库存",
    "Miànduì rìyì pínfā de kuàguó gōngyìngliàn duànliàn fēngxiǎn, jiāng “jíshí kùcún” shìdù huítiáo zhì “wěntuǒ huǎnchōng” zhèng chéngwéi zhìzàoyè dǒngshìhuì de pǔbiàn zài dìngjià.",
    "Boards everywhere are repricing “just-in-time” lean stock toward “just-in-case” buffers.",
    "回调 = dial back.",
    "Economy"
  ],
  [
    "zh-c1-93",
    "真正富有生命力的语言标准从不源于学院派的封闭规条，而在规范指引与市井鲜活创造力之间维持着微妙的动态呼吸。",
    "规范指引",
    "Zhēnzhèng fùyǒu shēngmìnglì de yǔyán biāozhǔn cóng bù yuánzì xuéyuànpài de fēngbì guītiáo, ér zài guīfàn zhǐyǐn yǔ shìjǐng xiānhuó chuàngzàolì zhījiān wéichí zhe wēimiào de dòngtài hūxī.",
    "Living standards breathe between scholarly guidance and lively street invention.",
    "学院派 = academic.",
    "Linguistics"
  ],
  [
    "zh-c1-94",
    "这篇法哲学随笔追问：在高度数据化的信用评分社会里，一个人是否还拥有被遗忘、从而彻底重新开始的道德权利？",
    "被遗忘",
    "Zhè piān fǎzhéxué suíbǐ zhuīwèn: zài gāodù shùzìhuà de xìnyòng píngfēn shèhuì lǐ, yígè rén shìfǒu hái yōngyǒu bèi yíwàng, cóng’ér chèdǐ chóngxīn kāishǐ de dàodé quánlì?",
    "In total-recall scoring societies, does anyone still retain the right to start fresh?",
    "随笔 = essay.",
    "Law"
  ],
  [
    "zh-c1-95",
    "当医学检验灵敏度不断攀升，过度筛查所诱发的良性偶发瘤焦虑与不必要介入手术，正迫使临床重新审视“早发现”边界。",
    "过度筛查",
    "Dāng yīxué jiǎnyàn língmǐndù bùduàn pānshēng, guòdù shāichá suǒ yòufā de liángxìng ǒufāliú jiāolǜ yǔ bù bìyào jièrù shǒushù, zhèng pòshǐ línchuáng chóngxīn shěnshì “zǎo fāxiàn” biānjiè.",
    "Ultra-sensitive scans breed incidentaloma worry, rethinking limits on early screening.",
    "灵敏度 = sensitivity.",
    "Medicine"
  ],
  [
    "zh-c1-96",
    "这位史学家提醒读者，档案本身绝非透明无瑕的镜子，每一份被保存下来的公文都折射着当时记录者的筛选与沉默。",
    "无瑕",
    "Zhè wèi shǐxuéjiā tíxǐng dúzhě, dàng’àn běnshēn juéfēi tòumíng wúxiá de jìngzi, měi yí fèn bèi bǎocún xiàlái de gōngwén dōu zhéshè zhe dāngshí jìlùzhě de shāixuǎn yǔ chénmò.",
    "No archive is a spotless mirror; every document records silences beside facts.",
    "无瑕 = flawless.",
    "History"
  ],
  [
    "zh-c1-97",
    "若想防止地方债务风险借由隐性融资平台滚雪球式扩张，核心在于硬化预算约束并建立透明的跨年度现金流披露机制。",
    "预算约束",
    "Ruò xiǎng fángzhǐ dìfāng zhàiwù fēngxiǎn jièyóu yǐnxìng róngzī píngtái gǔnxuěqiúshì kuòzhāng, héxīn zàiyú yìnghuà yùsuàn yuēshù bìng jiànlì tòumíng de kuà niándù xiànjīnliú pīlù jīzhì.",
    "Hardening budget constraints halts snowballs inside off-balance financing vehicles.",
    "滚雪球 = snowball.",
    "Macro"
  ],
  [
    "zh-c1-98",
    "他在总结自己半生译介生涯时坦言，最动人的成就并非词藻华丽，而是让两种隔山隔海的孤独灵魂终于听懂彼此的叹息。",
    "译介",
    "Tā zài zǒngjié zìjǐ bànshēng yìjiè shēngyá shí tǎnyán, zuì dòngrén de chéngjiù bìng fēi cízǎo huálì, érshì ràng liǎng zhǒng géshān géhǎi de gūdú línghún zhōngyú tīngdǒng bǐcǐ de tànxī.",
    "Translation’s truest triumph is letting distant souls hear each other’s sigh.",
    "词藻 = flowery diction.",
    "Literature"
  ],
  [
    "zh-c1-99",
    "随着合成数据比例在训练语料中不断攀升，模型自我吞噬导致的分布坍缩正成为新一代大模型研发无法回避的底层隐忧。",
    "分布坍缩",
    "Suízhe héchéng shùjù bǐlì zài xùnliàn yǔliào zhōng bùduàn pānshēng, móxíng zìwǒ tūnshì dǎozhì de fēnbù tānsuō zhèng chéngwéi xīn yídài dà móxíng yánfā wúfǎ huíbì de dǐcéng yǐnyōu.",
    "Model collapse from training on synthetic echoes looms large over future AI.",
    "坍缩 = collapse.",
    "Tech"
  ],
  [
    "zh-c1-100",
    "真正经受住岁月考验的智慧，往往兼具怀疑者的敏锐锋芒与理想主义者的温和耐力，在清醒审视中依然愿意向善而行。",
    "向善而行",
    "Zhēnzhèng jīngshòu zhù suìyuè kǎoyàn de zhìhuì, wǎngwǎng jiānjù huáiyízhě de mǐnruì fēngmáng yǔ lǐxiǎngzhǔyìzhě de wēnhé nàilì, zài qīngxǐng shěnshì zhōng yīrán yuànyì xiàngshàn ér xíng.",
    "Enduring wisdom pairs a skeptic’s eye with patient hope, acting well with eyes wide open.",
    "兼具 = possess both.",
    "Philosophy"
  ],
  [
    "zh-c1-101",
    "面对日益尖锐的算法版权争议，学界正试图界定“风格借鉴”与“实质性复制”之间的可操作法理界线。",
    "实质性复制",
    "Miànduì rìyì jiānruì de suànfǎ bǎnquán zhēngyì, xuéjiè zhèng shìtú jièdìng “fēnggé jièjiàn” yǔ “shízhìxìng fùzhì” zhījiān de kě cāozuò fǎlǐ jièxiàn.",
    "Scholars seek workable legal lines between stylistic inspiration and substantial copying.",
    "法理 = jurisprudence.",
    "Law"
  ],
  [
    "zh-c1-102",
    "这批新出土的战国简牍以惊人密度改写了早期儒墨争鸣与基层司法程序的既有叙事图景。",
    "简牍",
    "Zhè pī xīn chūtǔ de Zhànguó jiǎndú yǐ jīngrén mìdù gǎixiě le zǎoqī Rú Mò zhēngmíng yǔ jīcéng sīfǎ chéngshì de jìyǒu xùshì tújǐng.",
    "Newly unearthed Warring States bamboo slips rewrite early debate and local court history.",
    "简牍 = bamboo/wood slips.",
    "History"
  ],
  [
    "zh-c1-103",
    "当政策制定者过度沉溺于名义增速数字而漠视收入中位数停滞，宏观繁荣便极易与民众体感发生剧烈背离。",
    "中位数",
    "Dāng zhèngcè zhìdìngzhě guòdù chénnì yú míngyì zēngsù shùzì ér mòshì shōurù zhōngwèishù tíngzhì, hóngguān fánróng biàn jíyì yǔ mínzhòng tǐgǎn fāshēng jùliè bèilí.",
    "Headline growth detached from stagnant median wages breeds sharp public alienation.",
    "背离 = diverge from.",
    "Macro"
  ],
  [
    "zh-c1-104",
    "他在对比古典戏曲与现代剧场时指出，写意空台之所以蕴含无限张力，正源于观演双方共同默契的想象补完。",
    "写意",
    "Tā zài duìbǐ gǔdiǎn xìqǔ yǔ xiàndài jùchǎng shí zhǐchū, xiěyì kōngtái zhī suǒyǐ yùnhán wúxiàn zhānglì, zhèng yuánzì guānyǎn shuāngfāng gòngtóng mòqì de xiǎngxiàng bǔwán.",
    "A bare classical stage blooms with drama through shared imaginative pact with the audience.",
    "补完 = complete.",
    "Art"
  ],
  [
    "zh-c1-105",
    "随着抗生素耐药性在全球院感中加速蔓延，快速分子诊断与噬菌体协同疗法正重回医学前沿视野。",
    "耐药性",
    "Suízhe kàngshēngsù nàiyàoxìng zài quánqiú yuàngǎn zhōng jiāsù mànyán, kuàisù fēnzǐ zhěnduàn yǔ shìjūntǐ xiétóng liáofǎ zhèng chónghuí yīxué qiányán shìyě.",
    "Rising antibiotic resistance pulls rapid diagnostics and phage therapy back to the fore.",
    "噬菌体 = bacteriophage.",
    "Medicine"
  ],
  [
    "zh-c1-106",
    "倘若仅以单一碳排放总量指标苛责发展中经济体，忽视历史存量与人均消费基数，公平转型的全球共识便无从谈起。",
    "人均消费",
    "Tǎngruò jǐn yǐ dānyī tàn páifàng zǒngliàng zhǐbiāo kēzé fāzhǎnzhōng jīngjìtǐ, hūshì lìshǐ cúnliàng yǔ rénjūn xiāofèi jīshù, gōngpíng zhuǎnxíng de quánqiú gòngshí biàn wúcóng tánqǐ.",
    "Judging nations by raw totals while ignoring history and per-capita use stalls fair transition.",
    "无从谈起 = out of the question.",
    "Climate"
  ],
  [
    "zh-c1-107",
    "从演化生物学视角审视，生物体所展现的许多精巧特征并非最优蓝图，而是受限于既有历史路径的权宜拼凑。",
    "权宜拼凑",
    "Cóng yǎnhuà shēngwùxué shìjiǎo shěnshì, shēngwùtǐ suǒ zhǎnxiàn de xǔduō jīngqiǎo tèzhēng bìng fēi zuìyōu lántú, érshì shòuxiàn yú jìyǒu lìshǐ lùjìng de quányí pīncòu.",
    "Evolution tinkers rather than engineers from scratch, constrained by inherited paths.",
    "权宜 = expedient.",
    "Science"
  ],
  [
    "zh-c1-108",
    "这位评论家犀利剖析道，当一切日常苦恼都被急匆匆医学化与标签化，社会反而丧失了共同承接脆弱的传统韧性。",
    "医学化",
    "Zhè wèi pínglùnjiā xīlì pōuxī dào, dāng yíqiè rìcháng kǔnǎo dōu bèi jícōngcōng yīxuéhuà yǔ biāoqiānhuà, shèhuì fǎn’ér sàngshī le gòngtóng chéngjiē cuìruò de chuántǒng rènxìng.",
    "Over-medicalizing everyday sorrow erodes communities’ natural grace for shared grief.",
    "承接 = hold/support.",
    "Sociology"
  ],
  [
    "zh-c1-109",
    "在金融危机传染链条里，金融机构间盘根错节的短期同业拆借恰如干燥林海，一粒火星便可瞬间引发连环挤兑。",
    "同业拆借",
    "Zài jīnróng wēijī chuánrǎn liàntiáo lǐ, jīnróng jīgòu jiān pángēn cuòjié de duǎnqī tóngyè chāijiè qiàrú gānzào línhǎi, yí lì huǒxīng biàn kě shùnjiān yǐnfā liánhuán jǐduì.",
    "Interbank short-term funding acts like dry timber turning one spark into a systemic run.",
    "挤兑 = bank run.",
    "Finance"
  ],
  [
    "zh-c1-110",
    "他耗时八年完成的音韵重构研究，令沉睡千年的上古诗歌韵脚重新焕发出跌宕铿锵的声韵原貌。",
    "韵脚",
    "Tā hàoshí bā nián wánchéng de yīnyùn chónggòu yánjiū, lìng chénshuì qiānnián de shànggǔ shīgē yùnjiǎo chóngxīn huànfā chū diēdàng kēngqiāng de shēngyùn yuánmào.",
    "Phonological reconstruction restores ringing ancient rhymes to three-millennia-old odes.",
    "铿锵 = resonant clang.",
    "Linguistics"
  ],
  [
    "zh-c1-111",
    "若将组织创新寄望于偶发的“天才闪电”，而不去构筑鼓励低成本试错与跨界碰撞的常态土壤，成功便难以复制。",
    "跨界碰撞",
    "Ruò jiāng zǔzhī chuàngxīn jìwàng yú ǒufā de “tiāncái shǎndiàn”, ér bú qù gòuzhù gǔlì dī chéngběn shìcuò yǔ kuàjiè pèngzhuàng de chángtài tǔrǎng, chénggōng biàn nányǐ fùzhì.",
    "Banking on lone geniuses instead of fertile trial-and-error culture fails to scale.",
    "寄望于 = pin hopes on.",
    "Management"
  ],
  [
    "zh-c1-112",
    "这座港口博物馆将锈蚀船壳、海关密档与移民家书并置一堂，悄然拆解了单一宏大历史叙事的傲慢与扁平。",
    "并置",
    "Zhè zuò gǎngkǒu bówùguǎn jiāng xiùshí chuánké, hǎiguān mìdàng yǔ yímín jiāshū bìngzhì yìtáng, qiǎorán chāijiě le dānyī hóngdà lìshǐ xùshì de àomàn yǔ biǎnpíng.",
    "Rusted hulls beside migrant letters dismantle flat textbook versions of port history.",
    "并置 = juxtapose.",
    "History"
  ],
  [
    "zh-c1-113",
    "在气候适应投资评估中，传统折现率因过度偏重当下现金流而系统性地低估了数代之后子孙所承受的生态亏空。",
    "折现率",
    "Zài qìhòu shìyìng tóuzī pínggū zhōng, chuántǒng zhéxiànlǜ yīn guòdù piānzhòng dāngxià xiànjīnliú ér xìtǒngxìng de dīgū le shùdài zhīhòu zǐsūn suǒ chéngshòu de shēngtài kuīkōng.",
    "Steep discount rates systematically underprice ecological debt left to future generations.",
    "亏空 = deficit.",
    "Climate"
  ],
  [
    "zh-c1-114",
    "真正的哲学追问从来并非提供让人安然入睡的廉价安慰，而是不断掀开习以为常的帷幕去直视存在本身的裂隙。",
    "帷幕",
    "Zhēnzhèng de zhéxué zhuīwèn cónglái bìng fēi tígōng ràng rén ānrán rùshuì de liánjià ānwèi, érshì bùduàn xiānkāi xíyǐwéicháng de wéimù qù zhíshì cúnzài běnshēn de lièxì.",
    "Philosophy offers no lullaby; it lifts the curtain of habit to inspect life’s fractures.",
    "裂隙 = fissure.",
    "Philosophy"
  ],
  [
    "zh-c1-115",
    "随着柔性直流输电技术突破跨洋瓶颈，赤道沙漠光伏与高纬冬夜负荷中心之间正首度浮现跨越时区的能源互补图景。",
    "直流输电",
    "Suízhe róuxìng zhíliú shūdiàn jìshù tūpò kuàyáng píngjǐng, chìdào shāmò guāngfú yǔ gāowěi dōngyè fùhè zhōngxīn zhījiān zhèng shǒudù fúxiàn kuàyuè shíqū de néngyuán hùbǔ tújǐng.",
    "HVDC links let desert midday sun begin balancing distant winter-night loads.",
    "浮现 = emerge.",
    "Energy"
  ],
  [
    "zh-c1-116",
    "他敏锐指出，现代都市对“绝对安全与零摩擦”的极致崇拜，正悄无声息地抹平街区原本激发偶然相遇的生命褶皱。",
    "褶皱",
    "Tā mǐnruì zhǐchū, xiàndài dūshì duì “juéduì ānquán yǔ líng mócā” de jízhì chóngbài, zhèng qiǎowúshēngxī de mǒpíng jiēqū yuánběn jīfā ǒurán xiāngyù de shēngmìng zhězhòu.",
    "Obsessing over frictionless safety irons out the lively creases where chance meetings happen.",
    "抹平 = smooth out.",
    "Urbanism"
  ],
  [
    "zh-c1-117",
    "在专利制度演进中，激励原创披露的独占红利与防止“专利丛林”窒息后续迭代之间，永远横亘着微妙的立法平衡木。",
    "专利丛林",
    "Zài zhuānlì zhìdù yǎnjìn zhōng, jīlì yuánchuàng pīlù de dúzhàn hónglì yǔ fángzhǐ “zhuānlì cónglín” zhìxī hòuxù diédài zhījiān, yǒngyuǎn hénggèn zhe wēimiào de lìfǎ pínghéngmù.",
    "Patent law walks a wire between rewarding invention and choking follow-on innovation.",
    "横亘 = lie across.",
    "Law"
  ],
  [
    "zh-c1-118",
    "这篇医学人文随笔写道：在冰冷的检查指标与精准分期之外，医师一句坦诚而不失温存的停留本身便具疗愈力量。",
    "温存",
    "Zhè piān yīxué rénwén suíbǐ xiě dào: zài bīnglěng de jiǎnchá zhǐbiāo yǔ jīngzhǔn fēnqī zhīwài, yīshī yí jù tǎnchéng ér bù shī wēncún de tíngliú běnshēn biàn jù liáoyù lìliàng.",
    "Beyond crisp lab scores, a physician’s unhurried warmth carries its own healing force.",
    "疗愈 = therapeutic.",
    "Medicine"
  ],
  [
    "zh-c1-119",
    "一旦公共舆论将复杂的技术权衡简化为非善即恶的道德审判，审慎的实证讨论空间便会在喧嚣中骤然收窄。",
    "道德审判",
    "Yídàn gōnggòng yúlùn jiāng fùzá de jìshù quánhéng jiǎnhuà wèi fēishànjí’è de dàodé shěnpàn, shěnshèn de shízhèng tǎolùn kōngjiān biàn huì zài xuānxiāo zhōng zhòurán shōuzhǎi.",
    "Moralizing complex trade-offs narrows the room where sober evidence can breathe.",
    "骤然 = abruptly.",
    "Media"
  ],
  [
    "zh-c1-120",
    "这位文物学者借助显微拉曼光谱辨出宋锦残留的天然靛蓝与茜草配比，重现了失传数百年的宫廷正色色谱。",
    "色谱",
    "Zhè wèi wénwù xuézhě jièzhù xiǎnwēi Lāmàn guāngpǔ biànchū Sòng jǐn cánliú de tiānrán diànlán yǔ qiàncǎo pèibǐ, chóngxiàn le shīchuán shùbǎinián de gōngtíng zhèngsè sèpǔ.",
    "Raman spectroscopy recovered natural indigo and madder ratios behind lost Song brocades.",
    "靛蓝 = indigo.",
    "Art"
  ],
  [
    "zh-c1-121",
    "面对跨世代的养老金收支缺口，单纯微调退休年龄难以治本，仍须统筹劳动参与率、生产力跃升与财政结构重塑。",
    "收支缺口",
    "Miànduì kuà shìdài de yǎnglǎojīn shōuzhī quēkǒu, dānchún wēitiáo tuìxiū niánlíng nányǐ zhìběn, réng xū tǒngchóu láodòng cānyùlǜ, shēngchǎnlì yuèshēng yǔ cáizhèng jiégòu chóngsù.",
    "Nudging retirement ages alone cannot patch pension gaps without productivity and tax reform.",
    "治本 = cure the root.",
    "Macro"
  ],
  [
    "zh-c1-122",
    "从叙事学角度看，不可靠叙述者之所以格外迷人，正因为他迫使读者不断怀疑字里行间被悄然篡改的记忆盲区。",
    "不可靠叙述者",
    "Cóng xùshìxué jiǎodù kàn, bù kěkào xùshùzhě zhī suǒyǐ géwài mírén, zhèng yīnwèi tā pòshǐ dúzhě bùduàn huáiyí zìlǐhángjiān bèi qiǎorán cuàngǎi de jìyì mángqū.",
    "Unreliable narrators captivate by forcing readers to question every quiet omission.",
    "字里行间 idiom.",
    "Literature"
  ],
  [
    "zh-c1-123",
    "在人工智能对齐前沿，研究者愈发清醒地意识到，“外在合规表现”绝不能等同于“内在价值内化”的安全保证。",
    "外在合规",
    "Zài réngōng zhìnéng duìqí qiányán, yánjiūzhě yùfā qīngxǐng de yìshídào, “wàizài héguī biǎoxiàn” jué bùnéng děngtóng yú “nèizài jiàzhí nèihuà” de ānquán bǎozhèng.",
    "Outward polite behavior in models never guarantees genuine internal alignment.",
    "前沿 = frontier.",
    "Tech"
  ],
  [
    "zh-c1-124",
    "这座古老山村凭借完整保存的梯田灌溉公约与宗族护林碑刻，生动印证了地方自治规则何以成功规避公地悲剧。",
    "公地悲剧",
    "Zhè zuò gǔlǎo shāncūn píngjiè wánzhěng bǎocún de tītián guàngài gōngyuē yǔ zōngzú hùlín bēikè, shēngdòng yìnzhèng le dìfāng zìzhì guīzé héyǐ chénggōng guībì gōngdì bēijù.",
    "Centuries-old irrigation pacts refute the inevitability of the tragedy of the commons.",
    "规避 = avert.",
    "Ecology"
  ],
  [
    "zh-c1-125",
    "他在评点企业并购失败案例时总结道，财务尽调能查清过去每一笔账目，却永远测不出组织傲慢与文化排异的烈度。",
    "文化排异",
    "Tā zài píngdiǎn qǐyè bìnggòu shībài ànlì shí zǒngjié dào, cáiwù jìndiào néng cháqīng guòqù měi yì bǐ zhàngmù, què yǒngyuǎn cè bù chū zǔzhī àomàn yǔ wénhuà páiyì de lièdù.",
    "Financial due diligence audits every ledger yet misses lethal cultural rejection.",
    "尽调 = due diligence.",
    "Business"
  ],
  [
    "zh-c1-126",
    "当医学与人工智能携手跨越实验室门槛，真正的考验才刚刚开始：如何在真实世界充满噪声的急诊夜班里稳健落地。",
    "充满噪声",
    "Dāng yīxué yǔ réngōng zhìnéng xiéshǒu kuàyuè shíyànshì ménkǎn, zhēnzhèng de kǎoyàn cái gānggāng kāishǐ: rúhé zài zhēnshí shìjiè chōngmǎn zàoshēng de jízhěn yèbān lǐ wěnjiàn luòdì.",
    "Lab AUC matters little until tools survive a noisy 3 a.m. emergency shift.",
    "携手 = hand in hand.",
    "Medicine"
  ],
  [
    "zh-c1-127",
    "倘若一个时代把所有慢功夫都贬低为低效冗余，它便悄然切断了酿造真正伟大思想、器物与文学的必备发酵期。",
    "发酵期",
    "Tǎngruò yígè shídài bǎ suǒyǒu màngōngfu dōu biǎndī wèi dīxiào rǒngyú, tā biàn qiǎorán qiēduàn le niàngzào zhēnzhèng wěidà sīxiǎng, qìwù yǔ wénxué de bìbèi fājiàoqī.",
    "Branding slow craft inefficient cuts off the fermentation required for lasting greatness.",
    "贬低 = belittle.",
    "Culture"
  ],
  [
    "zh-c1-128",
    "这份贸易摩擦评估报告警示，碎片化的产业补贴竞赛不仅扭曲全球比较优势，更可能抬高绿色技术普及的整体成本。",
    "比较优势",
    "Zhè fèn màoyì mócā pínggū bàogào jǐngshì, suìpiànhuà de chǎnyè bǔtiē jìngsài bùjǐn niǔqū quánqiú bǐjiào yōushì, gèng kěnéng táigāo lǜsè jìshù pǔjí de zhěnggě chéngběn.",
    "Fragmented subsidy races distort comparative advantage and raise green transition bills.",
    "补贴 = subsidy.",
    "Economy"
  ],
  [
    "zh-c1-129",
    "她在翻译古代山水诗时宁可牺牲整齐音步，也要全力保住“空山不见人”里那股骤然敞开的寂静空间感。",
    "空间感",
    "Tā zài fānyì gǔdài shānshuǐshī shí nìngkě xīshēng zhěngqí yīnbù, yě yào quánlì bǎozhù “kōngshān bú jiàn rén” lǐ nà gǔ zhòurán chǎngkāi de jìjìng kōngjiāngǎn.",
    "She traded strict meter to keep the sudden hush of Wang Wei’s empty mountain.",
    "敞开 = open wide.",
    "Literature"
  ],
  [
    "zh-c1-130",
    "从系统工程视角来看，松耦合模块化架构之所以昂贵却值得，正因它能将单点爆炸半径牢牢封锁在可控隔离舱内。",
    "爆炸半径",
    "Cóng xìtǒng gōngchéng shìjiǎo lái kàn, sōng ǒuhé mókuàihuà jiàgòu zhī suǒyǐ ángguì què zhídé, zhèng yīn tā néng jiāng dāndiǎn bàozhà bànjìng láoláo fēngsuǒ zài kěkòng gélícāng nèi.",
    "Loosely coupled modules cost more upfront to keep any failure’s blast radius small.",
    "隔离舱 = bulkhead.",
    "Engineering"
  ],
  [
    "zh-c1-131",
    "这位法学家指出，宪法沉默之处并非权力可以肆意狂奔的荒原，而往往由审慎克制的宪政惯例默默划定边界。",
    "宪政惯例",
    "Zhè wèi fǎxuéjiā zhǐchū, xiànfǎ chénmò zhī chù bìng fēi quánlì kěyǐ sìyì kuángbēn de huāngyuán, ér wǎngwǎng yóu shěnshèn kèzhì de xiànzhèng guànlì mòmò huàdìng biānjiè.",
    "Where constitutions stay silent, restrained norms still mark where power must stop.",
    "荒原 = wilderness.",
    "Law"
  ],
  [
    "zh-c1-132",
    "随着海洋酸化加剧并侵蚀钙化外壳，珊瑚礁这一被称为“海洋热带雨林”的复杂立体生态正逼近难以逆转的退化拐点。",
    "海洋酸化",
    "Suízhe hǎiyáng suānhuà jiājù bìng qīnshí gàihuà wàiké, shānhújiāo zhè yí bèi chēngwéi “hǎiyáng rèdài yǔlín” de fùzá lìtǐ shēngtài zhèng bījìn nányǐ nìzhuǎn de tuìhuà guǎidiǎn.",
    "Acidifying seas erode shells and push coral reefs toward stark tipping points.",
    "拐点 = inflection point.",
    "Climate"
  ],
  [
    "zh-c1-133",
    "他在解读宋代瓷器美学时说，冰裂纹开片原本源自胎釉膨胀系数失配的意外瑕疵，却被匠心点化为惊艳千年的自然诗行。",
    "开片",
    "Tā zài jiědú Sòngdài cíqì měixué shí shuō, bīnglièwén kāipiàn yuánběn yuánzì tāiyòu péngzhàng xìshù shīpèi de yìwài xiácī, què bèi jiàngxīn diǎnhuà wèi jīngyàn qiānnián de zìrán shīháng.",
    "Crackle glazes began as shrinkage flaws until Song potters turned accident into poetry.",
    "瑕疵 = flaw.",
    "Art"
  ],
  [
    "zh-c1-134",
    "倘若一个决策机构习惯以集体共识掩盖个体异议，表面风平浪静的会议室往往正孕育着最危险的群体盲思灾祸。",
    "群体盲思",
    "Tǎngruò yígè juécè jīgòu xíguàn yǐ jítǐ gòngshí yǎngài gètǐ yìyì, biǎomiàn fēngpíng làngjìng de huìyìshì wǎngwǎng zhèng yùnyù zhe zuì wēixiǎn de qúntǐ mángsī zāihuò.",
    "Unanimous calm that smothers dissent breeds dangerous groupthink.",
    "风平浪静 idiom.",
    "Management"
  ],
  [
    "zh-c1-135",
    "这座古老书肆坚持手工线装与铅字活版小批量印行，不为对抗数字洪流，只为留存纸墨触感与慢阅读的身体仪式。",
    "线装",
    "Zhè zuò gǔlǎo shūsì jiānchí shǒugōng xiànzhuāng yǔ qiānzì huóbǎn xiǎo pīliàng yìnxíng, búwèi duìkàng shùzì hóngliú, zhǐwèi liúcún zhǐmò chùgǎn yǔ màn yuèdú de shēntǐ yíshì.",
    "Thread-bound letterpress runs preserve ink scent and the bodily ritual of slow reading.",
    "书肆 = bookshop (archaic).",
    "Culture"
  ],
  [
    "zh-c1-136",
    "在当代全球金融体系中，美元周期波动经由跨境债市与贸易结算网络传导，常令新兴市场被动陷入政策两难困境。",
    "美元周期",
    "Zài dāngdài quánqiú jīnróng tǐxì zhōng, měiyuán zhōuqī bōdòng jīngyóu kuàjìng zhàishì yǔ màoyì jiésuàn wǎngluò chuándǎo, cháng lìng xīnxīng shìchǎng bèidòng xiànrù zhèngcè liǎngnán kùnjìng.",
    "Dollar cycles ripple across emerging markets, squeezing local policy autonomy.",
    "传导 = transmit.",
    "Macro"
  ],
  [
    "zh-c1-137",
    "这位神经伦理学家追问：当脑机接口能够读取乃至微调情绪与偏好，“自由意志”与“真实自我”的边界该向何处安放？",
    "脑机接口",
    "Zhè wèi shénjīng lúnlǐxuéjiā zhuīwèn: dāng nǎojī jiēkǒu nénggòu dúqǔ nǎizhì wēitiáo qíngxù yǔ piānhào, “zìyóu yìzhì” yǔ “zhēnshí zìwǒ” de biānjiè gāi xiàng héchù ānfàng?",
    "If brain-computer links nudge mood and desire, where does the authentic self begin?",
    "乃至 = even to the point of.",
    "Science"
  ],
  [
    "zh-c1-138",
    "她将三代女性的厨房菜谱手稿与时代粮票并行陈列，让原本隐匿于私密家务中的社会变迁史骤然获得了触目惊心的质感。",
    "触目惊心",
    "Tā jiāng sān dài nǚxìng de chúfáng càipǔ shǒugǎo yǔ shídài liángpiào bìngxíng chénliè, ràng yuánběn yǐnnì yú sīmì jiāwù zhōng de shèhuì biànqiānshǐ zhòurán huòdé le chùmùjīngxīn de zhìgǎn.",
    "Handwritten recipes beside ration coupons snap quiet domestic history into sharp relief.",
    "触目惊心 idiom.",
    "History"
  ],
  [
    "zh-c1-139",
    "面对跨地域数据跨境流动规则碎片化，企业不仅要投入合规技术栈，更需在产品设计之初植入“数据最小化”基因。",
    "数据最小化",
    "Miànduì kuà dìyù shùjù kuàjìng liúdòng guīzé suìpiànhuà, qǐyè bùjǐn yào tóurù héguī jìshùzhàn, gèng xū zài chǎnpǐn shèjì zhīchū zhírù “shùjù zuìxiǎohuà” jīyīn.",
    "Fragmented data laws reward baking data minimization straight into product foundations.",
    "植入 = embed.",
    "Law"
  ],
  [
    "zh-c1-140",
    "他在比较东西方悲剧传统时敏锐指出，希腊命运悲剧仰望神谕的不可抗拒，而现代悲剧往往折射制度与自我选择的共谋。",
    "共谋",
    "Tā zài bǐjiào dōngxīfāng bēijù chuántǒng shí mǐnruì zhǐchū, Xīlà mìngyùn bēijù yǎngwàng shényù de bùkě kàngjù, ér xiàndài bēijù wǎngwǎng zhéshè zhìdù yǔ zìwǒ xuǎnzé de gòngmóu.",
    "Ancient tragedy bows to oracle fate; modern tragedy probes system and self in quiet collusion.",
    "神谕 = oracle.",
    "Literature"
  ],
  [
    "zh-c1-141",
    "随着超高灵敏度引力波探测器持续升级，天文学家正首次借由时空涟漪而非电磁光波去“聆听”黑洞合并的宇宙回响。",
    "引力波",
    "Suízhe chāogāo língmǐndù yǐnlìbō tàncèqì chíxù shēngjí, tiānwénxuéjiā zhèng shǒucì jièyóu shíkōng liányī ér fēi diàncí guāngbō qù “língtīng” hēidòng hébìng de yǔzhòu huíxiǎng.",
    "Gravitational-wave detectors let astronomers listen to black-hole mergers via ripples in spacetime.",
    "涟漪 = ripple.",
    "Science"
  ],
  [
    "zh-c1-142",
    "若想真正化解代际信任赤字，唯有将短期选举激励难以覆盖的长期债务与生态成本摊开在全社会阳光账本之下。",
    "阳光账本",
    "Ruò xiǎng zhēnzhèng huàjiě dàijì xìnrèn chìzì, wéiyǒu jiāng duǎnqī xuǎnjǔ jīlì nányǐ fùgài de chángqī zhàiwù yǔ shēngtài chéngběn tānkāi zài quán shèhuì yángguāng zhàngběn zhīxià.",
    "Healing generational distrust demands putting long-term debt and ecological bills in daylight.",
    "摊开 = lay out openly.",
    "Policy"
  ],
  [
    "zh-c1-143",
    "这位摄影批评家认为，真正震撼的纪实照片从不强迫观者即刻流泪，而在移开视线数周后依然在心底隐隐回响。",
    "隐隐回响",
    "Zhè wèi shèyǐng pīpíngjiā rènwéi, zhēnzhèng zhènhàn de jìshí zhàopiàn cóng bù qiǎngpò guānzhě jíkè liúlèi, ér zài yíkāi shìxiàn shù zhōu hòu yīrán zài xīndǐ yǐnyǐn huíxiǎng.",
    "Great documentary photos do not beg instant tears; they echo weeks after you look away.",
    "强迫 = force.",
    "Art"
  ],
  [
    "zh-c1-144",
    "从行为经济学视之，默认选项之所以拥有惊人威力，源于人类在认知负荷高企时本能倾向于沿用阻力最小的既有路径。",
    "默认选项",
    "Cóng xíngwéi jīngjìxué shìzhī, mòrèn xuǎnxiàng zhī suǒyǐ yōngyǒu jīngrén wēilì, yuánzì rénlèi zài rènzhī fùhè gāoqǐ shí běnnéng qīngxiàng yú yányòng zǔlì zuì xiǎo de jìyǒu lùjìng.",
    "Defaults hold quiet power because tired minds coast down the path of least resistance.",
    "高企 = stay high.",
    "Psychology"
  ],
  [
    "zh-c1-145",
    "当全球制造业重新审视供应链韧性，“近岸外包”与“多极备份”正逐步改写过去三十年单极效率至上的产业地理版图。",
    "近岸外包",
    "Dāng quánqiú zhìzàoyè chóngxīn shěnshì gōngyìngliàn rènxìng, “jìn’àn wàibāo” yǔ “duōjí bèifèn” zhèng zhúbù gǎixiě guòqù sānshí nián dānjí xiàolǜ zhìshàng de chǎnyè dìlǐ bǎntú.",
    "Nearshoring and multipolar backups redraw thirty years of single-hub efficiency maps.",
    "版图 = map/domain.",
    "Economy"
  ],
  [
    "zh-c1-146",
    "他在总结临床跨学科会诊心得时说，最昂贵的误诊往往并不源于知识盲区，而源于过早锚定第一印象后拒绝修正假设。",
    "过早锚定",
    "Tā zài zǒngjié línchuáng kuà xuékē huìzhěn xīndé shí shuō, zuì ángguì de wùzhěn wǎngwǎng bìng bù yuánzì zhīshi mángqū, ér yuánzì guòzǎo máodìng dì-yī yìnxiàng hòu jùjué xiūzhèng jiǎshè.",
    "Costly misdiagnoses spring less from ignorance than anchoring too early on one guess.",
    "会诊 = consultation.",
    "Medicine"
  ],
  [
    "zh-c1-147",
    "这座港口古城留存的多种语言墓志铭与商馆地基，静静诉说着人类远在现代全球化命名之前便已彼此紧密交织。",
    "墓志铭",
    "Zhè zuò gǔlǎo gǎngkǒu gǔchéng liúcún de duō zhǒng yǔyán mùzhìmíng yǔ shāngguǎn dìjī, jìngjìng sùshuō zhe rénlèi yuǎn zài xiàndài quánqiúhuà mìngmíng zhīqián biàn yǐ bǐcǐ jǐnmì jiāozhī.",
    "Multilingual epitaphs prove trade linked distant peoples long before “globalization.”",
    "地基 = foundation.",
    "History"
  ],
  [
    "zh-c1-148",
    "真正的思想独立既需要抵御主流舆论裹挟的定力，同样需要反躬自省、随时准备修正自身盲点的冷静勇气。",
    "反躬自省",
    "Zhēnzhèng de sīxiǎng dúlì jì xūyào dǐyù zhǔliú yúlùn guǒxié de dìnglì, tóngyàng xūyào fǎngōng zìxǐng, suíshí zhǔnbèi xiūzhèng zìshēn mángdiǎn de lěngjìng yǒngqì.",
    "Intellectual independence resists herd pressure while staying ready to correct oneself.",
    "裹挟 = sweep along.",
    "Philosophy"
  ],
  [
    "zh-c1-149",
    "面对算法黑箱对信贷与招聘决策的深刻渗透，建立可复核、可申诉且人类保留最终否决权的闭环正成为底线共识。",
    "否决权",
    "Miànduì suànfǎ hēixiāng duì xìndài yǔ zhāopìn juécè de shēnkè shèntòu, jiànlì kě fùhé, kě shēnsù qiě rénlèi bǎoliú zuìzhōng fǒujuéquán de bìhuán zhèng chéngwéi dǐxiàn gòngshí.",
    "Credit and hiring algorithms require appeals and a firm human veto as baseline.",
    "渗透 = permeate.",
    "Tech"
  ],
  [
    "zh-c1-150",
    "归根结底，语言学习在巅峰处不再是词汇与语法的机械堆砌，而是学会在不同文明的沉默与隐喻之间自如游走。",
    "自如游走",
    "Guīgēnjiédǐ, yǔyán xuéxí zài diānfēng chù búzài shì cíhuì yǔ yǔfǎ de jīxiè duīqì, érshì xuéhuì zài bùtóng wénmíng de chénmò yǔ yǐnyù zhījiān zìrú yóuzǒu.",
    "At its height, fluency glides effortlessly between cultures’ silences and metaphors.",
    "巅峰 = summit/peak.",
    "Linguistics"
  ],
  [
    "zh-c1-151",
    "面对跨国技术标准分叉的风险，互操作协议往往比单一霸权规范更具持久的生命力与产业吸纳力。",
    "互操作",
    "Miànduì kuàguó jìshù biāozhǔn fēnchā de fēngxiǎn, hùcāozuò xiéyì wǎngwǎng bǐ dānyī bàquán guīfàn gèng jù chíjiǔ de shēngmìnglì yǔ chǎnyè xīnàlì.",
    "Interoperability protocols endure longer across fragmented tech standards than single-vendor diktats.",
    "分叉 = fork/diverge.",
    "Tech"
  ],
  [
    "zh-c1-152",
    "这组关于近代报刊史的档案表明，电报与轮船邮路怎样在半个世纪内重构了公众对“远方新闻”的时间体感。",
    "时间体感",
    "Zhè zǔ guānyú jìndài bàokānshǐ de dàng’àn biǎomíng, diànbào yǔ lúnchuán yóulù zěnyàng zài bàn gè shìjì nèi chónggòu le gōngzhòng duì “yuǎnfāng xīnwén” de shíjiān tǐgǎn.",
    "Telegraph and steamer lines remade the public’s felt distance from distant events.",
    "体感 = lived sense.",
    "Media"
  ],
  [
    "zh-c1-153",
    "倘若过度迷恋以线性外推预测剧变时代，任何看似精密的三年财务模型都会在黑天鹅掠过之际瞬间失效。",
    "线性外推",
    "Tǎngruò guòdù míliàn yǐ xiànxìng wàituī yùcè jùbiàn shídài, rènhé kànsì jīngmì de sān nián cáiwù móxíng dōu huì zài hēitiān’é lüèguò zhī jì shùnjiān shīxiào.",
    "Linear extrapolation collapses fast once volatility strikes turbulent markets.",
    "掠过 = sweep past.",
    "Finance"
  ],
  [
    "zh-c1-154",
    "她在剖析现代都市孤独感时敏锐指出，问题不在于邻里物理距离太远，而在于公共空间愈发排斥毫无目的的停留。",
    "毫无目的",
    "Tā zài pōuxī xiàndài dūshì gūdúgǎn shí mǐnruì zhǐchū, wèntí bú zài yú línlǐ wùlǐ jùlí tài yuǎn, ér zài yú gōnggòng kōngjiān yùfā páichì háowú mùdì de tíngliú.",
    "Urban loneliness grows where plazas discourage simply lingering without buying.",
    "排斥 = exclude.",
    "Urbanism"
  ],
  [
    "zh-c1-155",
    "从神经可塑性视之，成年后坚持攻坚陌生语言与乐器演奏，恰是给大脑搭建抵御衰老冗余通路的最优策略。",
    "神经可塑性",
    "Cóng shénjīng kěsùxìng shìzhī, chéngnián hòu jiānchí gōngjiān mòshēng yǔyán yǔ yuèqì yǎnzòu, qià shì gěi dànǎo dājiàn dǐyù shuāilǎo rǒngyú tōnglù de zuìyōu cèlüè.",
    "Learning new languages or instruments builds cognitive reserve via adult neuroplasticity.",
    "攻坚 = tackle hard tasks.",
    "Science"
  ],
  [
    "zh-c1-156",
    "这位法理学者强调，法律解释绝非机械套用字面公式，而须在立法原意、体系融贯与现实公义间审慎求索。",
    "体系融贯",
    "Zhè wèi fǎlǐ xuézhě qiángdiào, fǎlǐ jiěshì juéfēi jīxiè tàoyòng zìmiàn gōngshì, ér xū zài lìfǎ yuányì, tǐxì róngguàn yǔ xiànshí gōngyì jiān shěnshèn qiúsuǒ.",
    "Legal interpretation balances statutory intent, systemic coherence, and lived fairness.",
    "求索 = seek carefully.",
    "Law"
  ],
  [
    "zh-c1-157",
    "当企业沉迷于以高额补贴换取虚假繁荣，真正具有定价权的护城河往往在盲目扩规模的过程中悄然失血。",
    "失血",
    "Dāng qǐyè chénmí yú yǐ gāo’é bǔtiē huànqǔ xūjiǎ fánróng, zhēnzhèng jùyǒu dìngjiàquán de hùchénghé wǎngwǎng zài mángmù kuò guīmó de guòchéng zhōng qiǎorán shīxuè.",
    "Buying growth with heavy subsidies quietly bleeds away genuine pricing power.",
    "定价权 = pricing power.",
    "Business"
  ],
  [
    "zh-c1-158",
    "在讨论古代敦煌文书时，学者提醒我们切勿只盯住经卷正背面的宗教宏篇，账簿与童蒙习字同样折射鲜活世相。",
    "鲜活世相",
    "Zài tǎolùn gǔdài Dūnhuáng wénshū shí, xuézhě tíxǐng wǒmen qièwù zhǐ dīngzhù jīngjuàn zhèng bèimiàn de zōngjiào hóngpiān, zhàngbù yǔ tóngméng xízì tóngyàng zhéshè xiānhuó shìxiàng.",
    "Behind sacred Dunhuang scrolls, scribbled accounts and primers expose everyday life.",
    "世相 = slices of society.",
    "History"
  ],
  [
    "zh-c1-159",
    "随着高密度储能材料逼近理论能量上限，下一代长时储能正悄然转向液流电池、压缩空气与铁空气化学体系。",
    "长时储能",
    "Suízhe gāo mìdù chǔnéng cáiliào bījìn lǐlùn néngliàng shàngxiàn, xià yí dài chángshí chǔnéng zhèng qiǎorán zhuǎnxiàng yèliú diànchí, yāsuō kōngqì yǔ tiěkōngqì huàxué tǐxì.",
    "Multi-day grid storage pivots toward flow batteries, compressed air, and iron-air chemistry.",
    "能量上限 = ceiling.",
    "Energy"
  ],
  [
    "zh-c1-160",
    "他在美学评论中警示，当一切日常体验都预设了“可出片”的取景框，人们便悄然丧失了与景物赤诚相遇的偶然惊喜。",
    "赤诚",
    "Tā zài měixué pínglùn zhōng jǐngshì, dāng yíqiè rìcháng tǐyàn dōu yùshè le “kě chūpiàn” de qǔjǐngkuàng, rénmen biàn qiǎorán sàngshī le yǔ jǐngwù chìchéng xiāngyù de ǒurán jīngxǐ.",
    "Framing every trip for photogenic perfection robs us of unscripted wonder.",
    "取景框 = viewfinder.",
    "Culture"
  ],
  [
    "zh-c1-161",
    "若缺乏跨机构数据互认机制，重复检查与信息孤岛不仅抬高医疗总费用，更可能在急危重症窗口白白错失黄金救治期。",
    "信息孤岛",
    "Ruò quēfá kuà jīgòu shùjù hùrèn jīzhì, chóngfù jiǎnchá yǔ xìnxī gūdǎo bùjǐn táigāo yīliáo zǒng fèiyòng, gèng kěnéng zài jíwēi zhòngzhèng chuāngkǒu báibái cuòshī huángjīn jiùzhìqī.",
    "Hospital data silos cause duplicate tests and waste precious emergency minutes.",
    "信息孤岛 = data silo.",
    "Medicine"
  ],
  [
    "zh-c1-162",
    "从政治经济学角度看，通胀绝非单纯货币现象，它更是全社会各阶层重新争夺实际购买力分配份额的隐性角力。",
    "隐性角力",
    "Cóng zhèngzhì jīngjìxué jiǎodù kàn, tōngzhàng juéfēi dānchún huòbì xiànxiàng, tā gèng shì quán shèhuì gè jiēcéng chóngxīn zhēngduó shíjì gòumǎilì fēnpèi fèn’é de yǐnxìng jiǎolì.",
    "Inflation is not purely monetary; it quietly redistributes real purchasing power across society.",
    "角力 = tug-of-war.",
    "Macro"
  ],
  [
    "zh-c1-163",
    "这位小说家刻意放弃了戏剧化的高潮编排，转而以潮汐般克制的日常重复，悄然渲染出时间吞噬青春的绵密苍凉。",
    "绵密苍凉",
    "Zhè wèi xiǎoshuōjiā kèyì fàngqì le xìjùhuà de gāocháo biānpái, zhuǎn’ér yǐ cháoxī bān kèzhì de rìcháng chóngfù, qiǎorán xuànrǎn chū shíjiān tūnshì qīngchūn de miánmì cāngliáng.",
    "Tidal everyday repetition evokes quiet passing youth without theatrical climaxes.",
    "渲染 = wash/render mood.",
    "Literature"
  ],
  [
    "zh-c1-164",
    "当跨国人才流动遭遇地缘摩擦，科研生态的损失往往不仅在于个别学者离去，更在于隐性跨国合作网络的悄然碎裂。",
    "合作网络",
    "Dāng kuàguó réncái liúdòng zāoyù dìyuán mócā, kēyán shēngtài de sǔnshī wǎngwǎng bìng bù jǐn zàiyú gèbié xuézhě líqù, gèng zàiyú yǐnxìng kuàguó hézuò wǎngluò de qiǎorán suìliè.",
    "Geopolitical friction hurts science most by fracturing invisible global collaboration webs.",
    "碎裂 = shatter.",
    "Policy"
  ],
  [
    "zh-c1-165",
    "面对极端干旱对森林碳汇能力的侵蚀，生态学家警示原本被视作气候缓冲器的热带雨林可能在局部转向净碳源。",
    "净碳源",
    "Miànduì jíduān gānhàn duì sēnlín tànhuì nénglì de qīnshí, shēngtài xuéjiā jǐngshì yuánběn bèi shìzuò qìhòu huǎnchōngqì de rèdài yǔlín kěnéng zài júbù zhuǎnxiàng jìng tànyuán.",
    "Severe drought risks flipping stressed rainforests from carbon sinks to net emitters.",
    "碳汇 = carbon sink.",
    "Climate"
  ],
  [
    "zh-c1-166",
    "他在总结产品架构演进时坦言，早期为了抢占窗口写下的权宜妥协，终将在用户规模翻十倍后以技术债的形式悉数索债。",
    "技术债",
    "Tā zài zǒngjié chǎnpǐn jiàgòu yǎnjìn shí tǎnyán, zǎoqī wèile qiǎngzhàn chuāngkǒu xiěxià de quányí tuǒxié, zhōng jiāng zài yònghù guīmó fān shí bèi hòu yǐ jìshùzhài de xíngshì xīshù suǒzhài.",
    "Quick shortcuts taken to ship early collect full compound interest as tech debt at scale.",
    "悉数 = in full.",
    "Engineering"
  ],
  [
    "zh-c1-167",
    "这座古老戏院经由精细声学测绘修复，在不添加任何扩音设备的前提下，令最微弱的清唱余韵依然直达末排楼座。",
    "扩音",
    "Zhè zuò gǔlǎo xìyuàn jīngyóu jīngxì shēngxué cèhuì xiūfù, zài bù tiānjiā rènhé kuòyīn shèbèi de qiántí xià, lìng zuì wēiruò de qīngchàng yúyùn yīrán zhídá mòpái lóuzuò.",
    "Careful acoustic restoration carries unamplified voices cleanly to the top balcony.",
    "余韵 = lingering echo.",
    "Architecture"
  ],
  [
    "zh-c1-168",
    "倘若一个评价体系仅奖励确定无疑的短期交付，最稀缺的探索性基础研究便会因无法证伪近期价值而悄然枯竭。",
    "枯竭",
    "Tǎngruò yígè píngjià tǐxì jǐn jiǎnglì quèdìng wúyí de duǎnqī jiāofù, zuì xīquē de tànsuǒxìng jīchǔ yánjiū biàn huì yīn wúfǎ zhèngwěi jìnqī jiàzhí ér qiǎorán kūjié.",
    "Metrics rewarding only sure short-term wins quietly starve basic exploratory research.",
    "枯竭 = run dry.",
    "Academia"
  ],
  [
    "zh-c1-169",
    "在当代伦理学争论中，功利主义的宏观计算与义务论的不可侵犯红线，恰如两盏互为制衡的探照灯映照道德两难。",
    "制衡",
    "Zài dāngdài lúnlǐxué zhēnglùn zhōng, gōnglìzhǔyì de hóngguān jìsuàn yǔ yìwùlùn de bùkě qīnfàn hóngxiàn, qiàrú liǎng zhǎn hùwéi zhìhéng de tànzhàodēng yìngzhào dàodé liǎngnán.",
    "Consequentialist math and firm deontological lines check each other in hard ethics.",
    "探照灯 = searchlight.",
    "Philosophy"
  ],
  [
    "zh-c1-170",
    "这份关于城市慢行系统的跟踪调查证实，拓宽人行道并降低路口转弯半径后，沿街小微商户客流不降反升逾两成。",
    "不降反升",
    "Zhè fèn guānyú chéngshì mànxíng xìtǒng de gēnzōng diàochá zhèngshí, tuòkuān rénxíngdào bìng jiàngdī lùkǒu zhuǎnwān bànjìng hòu, yánjiē xiǎowēi shānghù kèliú bù jiàng fǎn shēng yú liǎngchéng.",
    "Wider sidewalks and tighter corners lifted storefront foot traffic by over twenty percent.",
    "逾 = exceed.",
    "Urbanism"
  ],
  [
    "zh-c1-171",
    "面对日益精密的生成式内容伪装，单靠人工肉眼辨伪早已难以为继，多方协同的加密水印溯源正加速走向标配。",
    "难以为继",
    "Miànduì rìyì jīngmì de shēngchéngshì nèiróng wěizhuāng, dān kào réngōng ròuyǎn biànwěi zǎoyǐ nányǐ wéijì, duōfāng xiétóng de jiāmì shuǐyìn sùyuán zhèng jiāsù zǒuxiàng biāopèi.",
    "Unaided eyes can no longer spot synthetic media; cryptographic provenance turns standard.",
    "难以为继 idiom.",
    "Tech"
  ],
  [
    "zh-c1-172",
    "他在比较东西方书信传统时指出，私人尺牍之所以常具极高史料价值，正因作者卸下了面向后世史家的防御面具。",
    "尺牍",
    "Tā zài bǐjiào dōngxīfāng shūxìn chuántǒng shí zhǐchū, sīrén chǐdú zhī suǒyǐ cháng jù jí gāo shǐliào jiàzhí, zhèng yīn zuòzhě xièxià le miànxiàng hòushì shǐjiā de fángyù miànjù.",
    "Private letters prize historians because writers drop masks worn for posterity.",
    "尺牍 = private letters.",
    "History"
  ],
  [
    "zh-c1-173",
    "在金融衍生品定价模型中，一旦市场情绪撕裂导致波动率微笑剧烈倾斜，静态正态分布假设便会在瞬间沦为纸上谈兵。",
    "纸上谈兵",
    "Zài jīnróng yǎnshēngpǐn dìngjià móxíng zhōng, yídàn shìchǎng qíngxù sīliè dǎozhì bōdònglǜ wēixiào jùliè qīngxié, jìngtài zhèngtài fēnbù jiǎshè biàn huì zài shùnjiān lúnwéi zhǐshàngtánbīng.",
    "When panic skews implied volatility, tidy bell-curve assumptions collapse on contact.",
    "纸上谈兵 idiom.",
    "Finance"
  ],
  [
    "zh-c1-174",
    "这位女导演拒绝了宏大史诗式的配乐轰炸，转而用整段未加剪辑的厨房洗碗声，让角色压抑多年的委屈悄然破防。",
    "压抑",
    "Zhè wèi nǚ dǎoyǎn jùjué le hóngdà shǐshīshì de pèiyuè hōngzhà, zhuǎn’ér yòng zhěngduàn wèi jiā jiǎnjí de chúfáng xǐwǎnshēng, ràng juésè yāyì duōnián de wěiqu qiǎorán pòfáng.",
    "Skipping sweeping scores, uncut dishwashing sounds let years of quiet grief spill free.",
    "委屈 = pent-up hurt.",
    "Media"
  ],
  [
    "zh-c1-175",
    "若想防止跨学科合作沦为各自陈述术语的平行独白，前期投入充足时间共筑共享问题意识才是破解之道。",
    "平行独白",
    "Ruò xiǎng fángzhǐ kuà xuékē hézuò lúnwéi gèzì chénshù shùyǔ de píngxíng dúbái, qiánqī tóurù chōngzú shíjiān gòngzhù gòngxiǎng wèntí yìshí cái shì pòjiě zhī dào.",
    "Aligning on one shared question early prevents interdisciplinary jargon monologues.",
    "独白 = monologue.",
    "Academia"
  ],
  [
    "zh-c1-176",
    "随着低轨卫星互联网星座密集部署，全球极地、远洋与偏远山谷的通讯盲区正经历半世纪以来最剧烈的成本坍塌。",
    "成本坍塌",
    "Suízhe dīguǐ wèixīng hùliánwǎng xīngzuò mìjí bùshǔ, quánqiú jídì, yuǎnyáng yǔ piānyuǎn shāngǔ de tōngxùn mángqū zhèng jīnglì bàn shìjì yǐlái zuì jùliè de chéngběn tāntā.",
    "LEO satellite constellations collapse connectivity costs across poles, seas, and valleys.",
    "星座 = constellation.",
    "Tech"
  ],
  [
    "zh-c1-177",
    "她在分析公共政策回弹效应时提醒，提高家电节能标准若不同步优化消费习惯，省下的电量常被更大的使用时长抵消。",
    "回弹效应",
    "Tā zài fēnxī gōnggòng zhèngcè huítán xiàoyìng shí tíxǐng, tígāo jiādiàn jiénéng biāozhǔn ruò bù tóngbù yōuhuà xiāofèi xíguàn, shěngxià de diànliàng cháng bèi gèng dà de shǐyòng shícháng dǐxiāo.",
    "The rebound effect sees cheaper efficiency partly eaten up by heavier consumption.",
    "抵消 = offset.",
    "Climate"
  ],
  [
    "zh-c1-178",
    "在语言哲学视角下，隐喻绝非修辞锦上添花的装饰彩带，而是人类借由具身经验理解抽象概念的底层脚手架。",
    "脚手架",
    "Zài yǔyán zhéxué shìjiǎo xià, yǐnyù juéfēi xiūcí jǐnshàngtiānhuā de zhuāngshì cǎidài, érshì rénlèi jièyóu jùshēn jīngyàn lǐjiě chōuxiàng gàiniàn de dǐcéng jiǎoshǒujià.",
    "Metaphor is no decorative ribbon; it is the cognitive scaffold behind abstract thought.",
    "具身 = embodied.",
    "Linguistics"
  ],
  [
    "zh-c1-179",
    "这座港口古城保存着多教派共处的古寺与商行遗址，宛如一座活态标本证明贸易互通曾如何悄然融解文化防备。",
    "活态标本",
    "Zhè zuò gǎngkǒu gǔchéng bǎocún zhe duō jiàopài gòngchǔ de gǔsì yǔ shāngháng yízhǐ, wǎnrú yí zuò huótài biāoběn zhèngmíng màoyì hùtōng céng rúhé qiǎorán róngjiě wénhuà fángbèi.",
    "Multi-faith temples beside merchant halls show how trade softens cultural suspicion.",
    "融解 = dissolve/melt.",
    "History"
  ],
  [
    "zh-c1-180",
    "当组织规模跨过阈值，仅靠创始人个人直觉拍板已难以为继，唯有将核心价值观沉淀为可执行的决策原则方能行稳致远。",
    "行稳致远",
    "Dāng zǔzhī guīmó kuàguò yùzhí, jǐn kào chuàngshǐrén gèrén zhíjué pāibǎn yǐ nányǐ wéijì, wéiyǒu jiāng héxīn jiàzhíguān chéndiàn wèi kě zhíxíng de juécè yuánzé fāng néng xíngwěn zhìyuǎn.",
    "Past a scale threshold, founder instinct must crystallize into clear decision principles.",
    "行稳致远 idiom.",
    "Management"
  ],
  [
    "zh-c1-181",
    "在评估一项昂贵的新药医保准入时，卫生经济学家须在有限预算盘子内审慎权衡延长寿命质量年数与机会成本。",
    "机会成本",
    "Zài pínggū yí xiàng ángguì de xīnyào yībǎo zhǔnrù shí, wèishēng jīngjì xuéjiā xū zài yǒuxiàn yùsuàn pánzi nèi shěnshèn quánhéng yáncháng shòumìng zhìliàng niánshù yǔ jīhuì chéngběn.",
    "Drug coverage boards weigh quality-adjusted life years against every alternative dollar.",
    "准入 = market access.",
    "Medicine"
  ],
  [
    "zh-c1-182",
    "这位雕塑家拒绝把材料驯服成毫无脾气的工业镜面，反而顺应整块花岗岩的天然节理劈凿出雄浑磅礴的原始张力。",
    "节理",
    "Zhè wèi diāosùjiā jùjué bǎ cáiliào xùnfú chéng háowú píqi de gōngyè jìngmiàn, fǎn’ér shùnyìng zhěngkuài huāgāngyán de tiānrán jiélǐ pīzáo chū xiónghún pángbó de yuánshǐ zhānglì.",
    "Working with granite’s natural cleavage planes yields monumental force over mirror polish.",
    "雄浑 = grand/vigorous.",
    "Art"
  ],
  [
    "zh-c1-183",
    "倘若全球经济过度依赖单一储备货币的流动性潮汐，一次本土通胀转向便可能在全球边缘市场诱发剧烈债务海啸。",
    "流动性潮汐",
    "Tǎngruò quánqiú jīngjì guòdù yīlài dānyī chǔbèi huòbì de liúdòngxìng cháoxī, yí cì běntǔ tōngzhàng zhuǎnxiàng biàn kěnéng zài quánqiú biānyuán shìchǎng yòufā jùliè zhàiwù hǎixiào.",
    "Overreliance on one reserve currency exports domestic policy turns as global debt waves.",
    "潮汐 = tide.",
    "Macro"
  ],
  [
    "zh-c1-184",
    "他在解读经典悲剧时提醒读者，真正令人战栗的从来不是恶人的狰狞面孔，而是普通人在体制齿轮里日复一日的平庸顺从。",
    "平庸顺从",
    "Tā zài jiědú jīngdiǎn bēijù shí tíxǐng dúzhě, zhēnzhèng lìng rén zhànlì de cónglái búshì èrén de zhēngníng miànkǒng, érshì pǔtōngrén zài tǐzhì chǐlún lǐ rìfùyírì de píngyōng shùncóng.",
    "What chills deepest is rarely cartoonish evil, but quiet compliance inside vast gears.",
    "战栗 = shudder.",
    "Literature"
  ],
  [
    "zh-c1-185",
    "随着计算化学与机器人自动化实验台联手闭环，材料发现正告别靠运气试错的手工作坊时代，迈向高通量理性设计。",
    "闭环",
    "Suízhe jìsuàn huàxué yǔ jīqìrén zìdònghuà shíyàntái liánshǒu bìhuán, cáiliào fāxiàn zhèng gàobié kào yùnqì shìcuò de shǒugōng zuōfāng shídài, màixiàng gāotōngliàng lǐxìng shèjì.",
    "Closed-loop simulation plus robotic labs propel materials science past trial and error.",
    "高通量 = high-throughput.",
    "Science"
  ],
  [
    "zh-c1-186",
    "面对跨代际财富分化加剧的隐忧，学界愈发重视借由公共教育均等化与遗产税制设计重建社会流动的公平梯道。",
    "均等化",
    "Miànduì kuà dàijì cái fù fēnhuà jiājù de yǐnyōu, xuéjiè yùfā zhòngshì jièyóu gōnggòng jiàoyù jūnděnghuà yǔ yíchǎn shuìzhì shèjì chóngjiàn shèhuì liúdòng de gōngpíng tīdào.",
    "Equalizing schooling and thoughtful estate tax preserve rungs of upward mobility.",
    "隐忧 = quiet worry.",
    "Policy"
  ],
  [
    "zh-c1-187",
    "这部纪录片用十年时间跟拍同一片海岸线的潮间带退缩，不发一句慷慨激昂的口号，却令观者沉默良久难以释怀。",
    "潮间带",
    "Zhè bù jìlùpiàn yòng shí nián shíjiān gēnpāi tóng yí piàn hǎi’ànxiàn de cháojiāndài tuìsuō, bù fā yí jù kāngkǎi jī’áng de kǒuhào, què lìng guānzhě chénmò liángjiǔ nányǐ shìhuái.",
    "Ten silent years filming one shrinking tidal line hit harder than any rallying cry.",
    "释怀 = let go.",
    "Climate"
  ],
  [
    "zh-c1-188",
    "在讨论商业伦理时，短期合规底线与长期价值锚点之间的落差，往往精准映射出一家机构真正的文化成色。",
    "文化成色",
    "Zài tǎolùn shāngyè lúnlǐ shí, duǎnqī héguī dǐxiàn yǔ chángqī jiàzhí máodiǎn zhījiān de luòchā, wǎngwǎng jīngzhǔn yìngshè chū yì jiā jīgòu zhēnzhèng de wénhuà chéngsè.",
    "The gap between bare legality and higher standards reveals a firm’s real character.",
    "成色 = true quality.",
    "Management"
  ],
  [
    "zh-c1-189",
    "这位语言学家从儿童习得母语的惊人速度出发，力证人类大脑天生预装了远比纯统计关联更深邃的语法感应器。",
    "习得",
    "Zhè wèi yǔyánxuéjiā cóng értóng xídé mǔyǔ de jīngrén sùdù chūfā, lìzhèng rénlèi dànǎo tiānshēng yùzhuāng le yuǎn bǐ chún tǒngjì guānlián gèng shēnsuì de yǔfǎ gǎnyìngqì.",
    "Rapid child language acquisition hints at innate structure deeper than mere statistics.",
    "深邃 = profound.",
    "Linguistics"
  ],
  [
    "zh-c1-190",
    "在跨国商事仲裁里，如何甄别隐蔽的腐败红旗指标并与反洗钱合规审查无缝对接，已成资深律师的必备素养。",
    "反洗钱",
    "Zài kuàguó shāngshì zhòngcái lǐ, rúhé zhēnbié yǐnbì de fǔbài hóngqí zhǐbiāo bìng yǔ fǎn xǐqián héguī shěnchá wúfèng duìjiē, yǐ chéng zīshēn lǜshī de bìbèi sùyǎng.",
    "Spotting subtle red flags and aligning with AML checks defines seasoned arbitration counsel.",
    "必备 = indispensable.",
    "Law"
  ],
  [
    "zh-c1-191",
    "当人工智能能够瞬间拟就逻辑严密的法庭辩词，真正不可替代的法学素养愈发回归到价值权衡与鲜活人间体察。",
    "人间体察",
    "Dāng réngōng zhìnéng nénggòu shùnjiān nǐjiù luójí yánmì de fǎtíng biàncí, zhēnzhèng bùkě tìdài de fǎxué sùyǎng yùfā huíguī dào jiàzhí quánhéng yǔ xiānhuó rénjiān tǐchá.",
    "As AI drafts crisp briefs, true jurisprudence returns to value judgment and human insight.",
    "拟就 = draft.",
    "Law"
  ],
  [
    "zh-c1-192",
    "这座古老山城保存的石刻水文碑记录了上千年来枯水期极限水位，为当代水文模型校准提供了无可替代的历史标尺。",
    "枯水期",
    "Zhè zuò gǔlǎo shānchéng bǎocún de shíkè shuǐwénbēi jìlù le shàngqiān nián lái kūshuǐqī jíxiàn shuǐwèi, wèi dāngdài shuǐwén móxíng jiàozhǔn tígōng le wúkě tìdài de lìshǐ biāochǐ.",
    "Millennium-old river carvings calibrate modern hydrology against ancient low-water marks.",
    "校准 = calibrate.",
    "History"
  ],
  [
    "zh-c1-193",
    "倘若只看重即时可见的财务收益而忽视品牌所承载的公共情感信托，任何百年老字号都可能在一代人手中悄然倾覆。",
    "倾覆",
    "Tǎngruò zhǐ kànzhòng jíshí kějiàn de cáiwù shōuyì ér hūshì pǐnpái suǒ chéngzài de gōnggòng qínggǎn xìntuō, rènhé bǎinián lǎozìhào dōu kěnéng zài yídài rén shǒuzhōng qiǎorán qīngfù.",
    "Even century-old icons capsize when quarterly profit overrides public trust.",
    "倾覆 = overturn/capsize.",
    "Business"
  ],
  [
    "zh-c1-194",
    "她在评析当代建筑师的木构复兴浪潮时指出，胶合木不仅回应了低碳诉求，更重新唤醒了工业时代久违的触觉温润感。",
    "胶合木",
    "Tā zài píngxī dāngdài jiànzhùshī de mùgòu fùxīng làngcháo shí zhǐchū, jiāohémù bùjǐn huíyìng le dītàn sùqiú, gèng chóngxīn huànxǐng le gōngyè shídài jiǔwéi de chùjué wēnrùngǎn.",
    "Mass timber meets carbon goals while reviving tactile warmth lost to concrete.",
    "温润 = softly warm.",
    "Architecture"
  ],
  [
    "zh-c1-195",
    "在医学科研伦理中，如何避免阴性实验结果遭“抽屉效应”雪藏而扭曲文献全貌，已成为提升科学可重复性的关键战役。",
    "抽屉效应",
    "Zài yīxué kēyán lúnlǐ zhōng, rúhé bìmiǎn yīnxìng shíyàn jiéguǒ zāo “chōutì xiàoyìng” xuěcáng ér niǔqū wénxiàn quánmào, yǐ chéngwéi tíshēng kēxué kě chóngfùxìng de guānjiàn zhànyì.",
    "Publishing null results cures the file-drawer bias skewing scientific truth.",
    "雪藏 = shelve/bury.",
    "Medicine"
  ],
  [
    "zh-c1-196",
    "面对日益复杂的多极地缘格局，单边经济制裁虽常奏效一时，却往往在长周期内倒逼对手加速构建平行结算网络。",
    "平行结算",
    "Miànduì rìyì fùzá de duōjí dìyuán géjú, dānbiān jīngjì zhìcái suī cháng zòuxiào yìshí, què wǎngwǎng zài cháng zhōuqī nèi dàobī duìshǒu jiāsù gòujiàn píngxíng jiésuàn wǎngluò.",
    "Sanctions hit sharply at first, yet often spur rivals to build parallel payment rails.",
    "格局 = configuration.",
    "Macro"
  ],
  [
    "zh-c1-197",
    "这位书评家敏锐指出，伟大的传记从不把主人公雕琢成毫无瑕疵的大理石像，而忠实呈现其辉煌与卑微并存的人性褶皱。",
    "卑微",
    "Zhè wèi shūpíngjiā mǐnruì zhǐchū, wěidà de zhuànjì cóng bù bǎ zhǔréngōng diāozhuó chéng háowú xiácī de dàlǐshíxiàng, ér zhōngshí chéngxiàn qí huīhuáng yǔ bēiwēi bìngcún de rénxìng zhězhòu.",
    "Great biography carves no spotless marble saint, showing radiance beside flaw.",
    "雕琢 = chisel/sculpt.",
    "Literature"
  ],
  [
    "zh-c1-198",
    "当企业试图用精密的算法监测员工每分钟鼠标轨迹，看似提升了微观可控性，实则彻底摧毁了孕育创造力的内在信任契约。",
    "信任契约",
    "Dāng qǐyè shìtú yòng jīngmì de suànfǎ jiāncè yuángōng měi fēnzhōng shǔbiāo guǐjì, kànsì tíshēng le wēiguān kěkòngxìng, shízé chèdǐ cuīhuǐ le yùnyù chuàngzàolì de nèizài xìnrèn qìyuē.",
    "Keystroke surveillance buys illusion of control while killing the trust creativity needs.",
    "微观 = micro-level.",
    "Management"
  ],
  [
    "zh-c1-199",
    "随着人类寿命显著拉长，传统“二十年求学、四十年工作、二十年退休”的三段式人生脚本正迎来彻底改写的历史拐点。",
    "三段式",
    "Suízhe rénlèi shòumìng xiǎnzhù lācháng, chuántǒng “èrshí nián qiúxué, sìshí nián gōngzuò, èrshí nián tuìxiū” de sānduànshì rénshēng jiǎoběn zhèng yínglái chèdǐ gǎixiě de lìshǐ guǎidiǎn.",
    "Longer lives dissolve the old three-stage script of study, work, and retirement.",
    "脚本 = script.",
    "Sociology"
  ],
  [
    "zh-c1-200",
    "真正经得起时代检验的清醒判断，往往在众声喧哗之际保持半步抽离，于冷峻审视中依然守护对人间烟火的深沉眷恋。",
    "深沉眷恋",
    "Zhēnzhèng jīng de qǐ shídài jiǎnyàn de qīngxǐng pànduàn, wǎngwǎng zài zhòngshēng xuānhuá zhī jì bǎochí bànbù chōulí, yú lěngjùn shěnshì zhōng yīrán shǒuhù duì rénjiān yānhuǒ de shēnchén juànliàn.",
    "Steady clarity steps half a pace back from noise without losing deep love for life.",
    "抽离 = detach thoughtfully.",
    "Philosophy"
  ],
  [
    "zh-c1-201",
    "面对跨学科数据暴增，科研团队亟需兼备统计严密性与领域直觉的“双语型”首席科学家统筹全局。",
    "统筹全局",
    "Miànduì kuà xuékē shùjù bàozēng, kēyán tuánduì jídài jiānbèi tǒngjì yánmìxìng yǔ lǐngyù zhíjué de “shuāngyǔxíng” shǒuxí kēxuéjiā tǒngchóu quánjú.",
    "Flooding data demands principal investigators fluent in both stats and domain intuition.",
    "统筹 = coordinate holistically.",
    "Science"
  ],
  [
    "zh-c1-202",
    "这份关于近代航运保险史的研究表明，精算表格如何将茫茫大洋上的未知风浪悄然转化为可定价的资本契约。",
    "可定价",
    "Zhè fèn guānyú jìndài hángyùn bǎoxiǎnshǐ de yánjiū biǎomíng, jīngsuàn biǎogé rúhé jiāng mángmáng dàyáng shàng de wèizhī fēnglàng qiǎorán zhuǎnhuà wèi kě dìngjià de zīběn qìyuē.",
    "Maritime insurance tables turned open-ocean uncertainty into priceable capital.",
    "茫茫 = boundless.",
    "History"
  ],
  [
    "zh-c1-203",
    "倘若过度崇拜“快速试错、先上线后修补”的硅谷信条，在医疗与航空等高危领域便极易酿成难以挽回的系统惨剧。",
    "高危领域",
    "Tǎngruò guòdù chóngbài “kuàisù shìcuò, xiān shàngxiàn hòu xiūbǔ” de Guīgǔ xìntiáo, zài yīliáo yǔ hángkōng děng gāowēi lǐngyù biàn jíyì niàngchéng nányǐ wǎnhuí de xìtǒng cǎnjù.",
    "“Move fast and break things” turns tragic inside aviation or clinical medicine.",
    "酿成 = brew into disaster.",
    "Engineering"
  ],
  [
    "zh-c1-204",
    "他在解读宋代山水手卷时敏锐点破，移步换景的散点透视并非缺乏几何素养，而是拒绝把宇宙锁死在单一静止瞳孔。",
    "散点透视",
    "Tā zài jiědú Sòngdài shānshuǐ shǒujuàn shí mǐnruì diǎnpò, yíbùhuànjǐng de sǎndiǎn tòushì bìng fēi quēfá jǐhé sùyǎng, érshì jùjué bǎ yǔzhòu suǒsǐ zài dānyī jìngzhǐ tóngkǒng.",
    "Moving-focus perspective in Song scrolls refuses to freeze the cosmos inside one fixed eye.",
    "瞳孔 = pupil.",
    "Art"
  ],
  [
    "zh-c1-205",
    "当政策制定者在短期就业阵痛与长期产业跃升间摇摆不定，最易陷入既失转型先机又难稳预期信心的双重僵局。",
    "先机",
    "Dāng zhèngcè zhìdìngzhě zài duǎnqī jiùyè zhèntòng yǔ chángqī chǎnyè yuèshēng jiān yáobǎi bùdìng, zuì yì xiànrù jì shī zhuǎnxíng xiānjī yòu nán wěn yùqī xìnxīn de shuāngchóng jiāngjú.",
    "Vacillating between short-term pain and long-term upgrades misses both timing and trust.",
    "摇摆不定 idiom.",
    "Policy"
  ],
  [
    "zh-c1-206",
    "随着合成生物学迈向按需编程细胞工厂，生物专利与全球健康公平之间的道德张力正以前所未有的锐度浮出水面。",
    "浮出水面",
    "Suízhe héchéng shēngwùxué màixiàng ànxū biānchéng xìbāo gōngchǎng, shēngwù zhuānlì yǔ quánqiú jiànkāng gōngpíng zhījiān de dàodé zhānglì zhèng yǐ qiánsuǒwèiyǒu de ruìdù fúchū shuǐmiàn.",
    "Programmable cells sharpen ethical tensions between biotech patents and global health.",
    "按需 = on demand.",
    "Science"
  ],
  [
    "zh-c1-207",
    "这位法哲学家强调，真正巩固宪政秩序的从来不只是精密条文，更是掌权者在胜负之间自我克制的不成文德性。",
    "自我克制",
    "Zhè wèi fǎzhéxuéjiā qiángdiào, zhēnzhèng gǒnggù xiànzhèng zhìxù de cónglái bùzhǐ shì jīngmì tiáowén, gèng shì zhǎngquánzhě zài shèngfù zhījiān zìwǒ kèzhì de bù chéngwén déxìng.",
    "Unwritten restraint among officeholders anchors order deeper than parchment rules.",
    "德性 = civic virtue.",
    "Law"
  ],
  [
    "zh-c1-208",
    "在分析全球航运脱碳路线时，报告指出绿氨、绿色甲醇与电制航空煤油的成本曲线将决定不同航段的替代时序。",
    "脱碳",
    "Zài fēnxī quánqiú hángyùn tuōtàn lùxiàn shí, bàogào zhǐchū lǜ’ān, lǜsè jiǎchún yǔ diànzhì hángkōng méiyóu de chéngběn qūxiàn jiāng juédìng bùtóng hángduàn de tìdài shíxù.",
    "Green ammonia, methanol, and e-fuels will decarbonize sea and air on distinct timelines.",
    "时序 = timing sequence.",
    "Climate"
  ],
  [
    "zh-c1-209",
    "他在文学批评中指出，过度热衷于贴近当下热点的速成小说往往沦为新闻注脚，而沉默凝视永恒困境之作方能穿越大潮。",
    "新闻注脚",
    "Tā zài wénxué pīpíng zhōng zhǐchū, guòdù rèzhōng yú tiējìn dāngxià rèdiǎn de sùchéng xiǎoshuō wǎngwǎng lúnwéi xīnwén jiǎozhù, ér chénmò níngshì yǒnghéng kùnjìng zhī zuò fāng néng chuānyuè dàcháo.",
    "Novels chasing headlines shrink to footnotes; works probing lasting dilemmas endure.",
    "注脚 = footnote.",
    "Literature"
  ],
  [
    "zh-c1-210",
    "从心理机制观之，确认偏误之所以难以根除，正因维护既有信念的即时舒适感远远强过承认错误的短期认知刺痛。",
    "确认偏误",
    "Cóng xīnlǐ jīzhì guānzhī, quèrèn piānwù zhī suǒyǐ nányǐ gēnchú, zhèng yīn wéihù jìyǒu xìnniàn de jíshí shūshìgǎn yuǎnyuǎn qiángguò chéngrèn cuòwù de duǎnqī rènzhī cìtòng.",
    "Confirmation bias endures because cozy certainty beats the sting of revision.",
    "刺痛 = sting.",
    "Psychology"
  ],
  [
    "zh-c1-211",
    "这座古老港口城邦曾以开明商律与公正仲裁吸引四方船商云集，其繁荣秘诀竟是主动克制了对过往财富的随意征掠。",
    "征掠",
    "Zhè zuò gǔlǎo gǎngkǒu chéngbāng céng yǐ kāimíng shānglǜ yǔ gōngzhèng zhòngcái xīyǐn sìfāng chuánshāng yúnjí, qí fánróng mìjué jìng shì zhǔdòng kèzhì le duì guòwǎng cáifù de suíyì zhēnglüè.",
    "Credible courts and restraint from arbitrary seizure drew merchants across the seas.",
    "云集 = swarm/gather.",
    "History"
  ],
  [
    "zh-c1-212",
    "面对日益泛滥的“伪科学健康焦虑营销”，公共卫生传播既需以通俗证据拆穿谣言，亦须温柔回应大众对失控衰老的恐惧。",
    "失控",
    "Miànduì rìyì fànlàn de “wěikēxué jiànkāng jiāolǜ yíngxiāo”, gōnggòng wèishēng chuánbō jì xū yǐ tōngsú zhèngjù chāichuān yáoyán, yì xū wēnróu huíyìng dàzhòng duì shīkòng shuāilǎo de kǒngjù.",
    "Good health messaging refutes myths clearly while meeting aging fears gently.",
    "拆穿 = expose.",
    "Medicine"
  ],
  [
    "zh-c1-213",
    "当工业机器人成本降至与人工持平的拐点，制造业回流未必带来大规模蓝领就业复兴，却将重塑技能溢价与税基结构。",
    "技能溢价",
    "Dāng gōngyè jīqìrén chéngběn jiàngzhì yǔ réngōng chípíng de guǎidiǎn, zhìzàoyè huíliú wèibì dàilái dà guīmó lánlǐng jiùyè fùxīng, què jiāng chóngsù jìnéng yìjià yǔ shuìjī jiégòu.",
    "Reshored automated plants lift skill premiums more than raw factory headcount.",
    "持平 = parity.",
    "Macro"
  ],
  [
    "zh-c1-214",
    "他在评点现代都市雕塑时认为，最动人的公共艺术并非威严矗立的青铜巨构，而是邀请孩童攀爬、与四季苔痕共生的谦卑器物。",
    "苔痕",
    "Tā zài píngdiǎn xiàndài dūshì diāosù shí rènwéi, zuì dòngrén de gōnggòng yìshù bìng fēi wēiyán chùlì de qīngtóng jùgòu, érshì yāoqǐng háitóng pānpá, yǔ sìjì táihén gòngshēng de qiānbēi qìwù.",
    "Beloved public art invites climbing kids and seasonal moss over aloof monuments.",
    "矗立 = tower upright.",
    "Art"
  ],
  [
    "zh-c1-215",
    "若缺乏独立的预算审计与透明的绩效问责，再动听的公共福利扩张承诺也会在行政寻租与执行漏损中大幅折损效能。",
    "折损",
    "Ruò quēfá dúlì de yùsuàn shěnjì yǔ tòumíng de jìxiào wènzé, zài dòngtīng de gōnggòng fúlì kuòzhāng chéngnuò yě huì zài xíngzhèng xúnzū yǔ zhíxíng lòusǔn zhōng dàfú zhésǔn xiàonéng.",
    "Without independent audit, ambitious welfare pledges leak value in administration.",
    "问责 = hold accountable.",
    "Policy"
  ],
  [
    "zh-c1-216",
    "在当代翻译理论视野中，归化与异化绝非二选一教条，而应依据读者期待与文本使命动态调配文化摩擦的刻度。",
    "归化与异化",
    "Zài dāngdài fānyì lǐlùn shìyě zhōng, guīhuà yǔ yìhuà juéfēi èrxuǎnyī jiàotiáo, ér yīng yījù dúzhě qīdài yǔ wénběn shǐmìng dòngtài tiáopèi wénhuà mócā de kèdù.",
    "Domestication and foreignization are dials, not dogma, tuned to each text’s mission.",
    "刻度 = calibration mark.",
    "Linguistics"
  ],
  [
    "zh-c1-217",
    "随着海底测绘精度不断跃升，科学界惊觉深海海山链宛如隐秘生态绿洲，默默孕育着远超预期的特有物种宝库。",
    "特有物种",
    "Suízhe hǎidǐ cèhuì jīngdù bùduàn yuèshēng, kēxuéjiè jīngjué shēnhǎi hǎishānliàn wǎnrú yǐnmì shēngtài lǜzhōu, mòmò yùnyù zhe yuǎn chāo yùqī de tèyǒu wùzhǒng bǎokù.",
    "Better sonar reveals seamount chains teeming with unexpected endemic species.",
    "惊觉 = realize with surprise.",
    "Ecology"
  ],
  [
    "zh-c1-218",
    "他在总结危机公关教训时坦言，比起最初的事故本身，事后挤牙膏式的选择性披露往往更能彻底葬送公众信任。",
    "挤牙膏式",
    "Tā zài zǒngjié wēijī gōngguān jiàoxùn shí tǎnyán, bǐqǐ zuìchū de shìgù běnshēn, shìhòu jǐyágāoshì de xuǎnzéxìng pīlù wǎngwǎng gèng néng chèdǐ zàngsòng gōngzhòng xìnrèn.",
    "Trickling out selective truths destroys trust far worse than the original mishap.",
    "葬送 = bury/ruin.",
    "Media"
  ],
  [
    "zh-c1-219",
    "在大型开源软件生态中，少数默默维护底层加密库的无名贡献者往往撑起了价值数万亿美元全球数字经济的隐形地基。",
    "隐形地基",
    "Zài dàxíng kāiyuán ruǎnjiàn shēngtài zhōng, shǎoshù mòmò wéihù dǐcéng jiāmìkù de wúmíng gòngxiànzhě wǎngwǎng chēngqǐ le jiàzhí shùwàn yì měiyuán quánqiú shùzì jīngjì de yǐnxíng dìjī.",
    "Quiet maintainers of core libraries hold up trillions in modern digital infrastructure.",
    "无名 = unsung.",
    "Tech"
  ],
  [
    "zh-c1-220",
    "这座古老山寺的石雕浮图历千载风雨而轮廓依稀，恰似凝固在岩层里的禅意呼吸，提醒世人繁华过眼亦不必慌张。",
    "浮图",
    "Zhè zuò gǔlǎo shānsì de shídiāo fútú lì qiānzǎi fēngyǔ ér lúnkuò yīxī, qiàrú nínggù zài yáncéng lǐ de chányì hūxī, tíxǐng shìrén fánhuá guòyǎn yì búbì huāngzhāng.",
    "Weathered stone pagodas whisper calm permanence amid passing worldly haste.",
    "依稀 = dimly visible.",
    "Culture"
  ],
  [
    "zh-c1-221",
    "在评估主权债务可持续性时，经济增长率与实际利率之间的剪刀差往往比静态债务绝对规模更具决定性预警意义。",
    "剪刀差",
    "Zài pínggū zhǔquán zhàiwù kě chíxùxìng shí, jīngjì zēngzhǎnglǜ yǔ shíjì lìlǜ zhījiān de jiǎndāochā wǎngwǎng bǐ jìngtài zhàiwù juéduì guīmó gèng jù juédìngxìng yùjǐng yìyì.",
    "The growth-minus-rate spread signals debt sustainability clearer than raw totals.",
    "剪刀差 = scissors gap.",
    "Macro"
  ],
  [
    "zh-c1-222",
    "这位教育思想家直言，把童年异化为无限提前的竞赛跑道，或许能赢得几张奖状，却将透支孩子一生的好奇心本金。",
    "异化",
    "Zhè wèi jiàoyù sīxiǎngjiā zhíyán, bǎ tóngnián yìhuà wèi wúxiàn tíqián de jìngsài pǎodào, huòxǔ néng yíngdé jǐ zhāng jiǎngzhuàng, què jiāng tòuzhī háizi yìshēng de hàoqíxīn běnjīn.",
    "Turning childhood into an early race wins certificates while draining curiosity.",
    "本金 = principal capital.",
    "Education"
  ],
  [
    "zh-c1-223",
    "面对跨地域极端气候迁徙潮即将引发的人道挑战，国际难民法框架正面临自二战确立以来最深刻的概念重构压力。",
    "概念重构",
    "Miànduì kuà dìyù jíduān qìhòu qiānxǐcháo jíjiāng yǐnfā de réndào tiǎozhàn, guójì nànmínfǎ kuàngjià zhèng miànlín zì èrzhàn quèlì yǐlái zuì shēnkè de gàiniàn chónggòu yālì.",
    "Climate displacement strains postwar refugee law toward fundamental redefinition.",
    "确立 = establish.",
    "Law"
  ],
  [
    "zh-c1-224",
    "她在临床病案复盘中提醒团队，过度依赖电子病历复制粘贴模板，正悄悄助长遗漏关键体格检查细节的惰性暗流。",
    "复制粘贴",
    "Tā zài línchuáng bìng’àn fùpán zhōng tíxǐng tuánduì, guòdù yīlài diànzǐ bìnglì fùzhì zhāntiē múbǎn, zhèng qiǎorán zhùzhǎng yílòu guānjiàn tǐgé jiǎnchá xìjié de duòxìng ànliú.",
    "Copy-paste EHR notes quietly propagate errors and obscure real bedside changes.",
    "惰性 = inertia.",
    "Medicine"
  ],
  [
    "zh-c1-225",
    "当技术奇观不断刷新感官阈值，人们终将厌倦浮光掠影的刺激叠加，转而重新渴求慢节奏、可触摸的真实关系锚点。",
    "浮光掠影",
    "Dāng jìshù qíguān bùduàn shuāxīn gǎnguān yùzhí, rénmen zhōng jiāng yànjuàn fúguānglüèyǐng de cìjī diéjiā, zhuǎn’ér chóngxīn kěqiú màn jiézòu, kě chùmō de zhēnshí guānxì máodiǎn.",
    "Fatigued by endless spectacle, people turn back toward slow, tangible connection.",
    "浮光掠影 idiom.",
    "Sociology"
  ],
  [
    "zh-c1-226",
    "这份关于海洋蓝碳潜力的综述强调，红树林与海草床单位面积固碳速率虽惊人，但其保护核心更在于不可替代的防灾与育幼功能。",
    "蓝碳",
    "Zhè fèn guānyú hǎiyáng lántàn qiánlì de zōngshù qiángdiào, hóngshùlín yǔ hǎicǎochuáng dānwèi miànjī gùtàn sùlǜ suī jīngrén, dàn qí bǎohù héxīn gèng zàiyú bùkě tìdài de fángzāi yǔ yùyòu gōngnéng.",
    "Mangroves and seagrass lock carbon fast while buffering storms and sheltering fish.",
    "固碳 = sequester carbon.",
    "Ecology"
  ],
  [
    "zh-c1-227",
    "他在比较东西方货币铸造史时指出，从称量白银到统一铸币再至法币信用，本质是一场不断将信任抽象化与制度化的演进。",
    "比较东西",
    "Tā zài bǐjiào dōngxīfāng huòbì zhùzào shǐ shí zhǐchū, cóng chēngliàng báiyín dào tǒngyī zhùbì zài zhì fǎbì xìnyòng, běnzhì shì yì chǎng bùduàn jiāng xìnrèn chōuxiànghuà yǔ zhìdùhuà de yǎnjìn.",
    "From weighed silver to fiat notes, money evolved by abstracting institutional trust.",
    "法币 = fiat currency.",
    "History"
  ],
  [
    "zh-c1-228",
    "倘若一个决策者只在顺境中展示果断而在逆境中频频甩锅，组织内部最先崩解的不是业务指标，而是直言进谏的安全感。",
    "直言进谏",
    "Tǎngruò yígè juécèzhě zhǐ zài shùnjìng zhōng zhǎnshì guǒduàn ér zài nìjìng zhōng pínpín shuǎiguō, zǔzhī nèibù zuì xiān bēngjiě de búshì yèwù zhǐbiāo, érshì zhíyán jìnjiàn de ānquángǎn.",
    "Blaming others in storms kills honest dissent long before revenues visibly fall.",
    "甩锅 = shift blame.",
    "Management"
  ],
  [
    "zh-c1-229",
    "在当代诗学对话里，分行与留白恰如建筑里的廊柱与天井，无声处亦承担着承载呼吸、回声与时间停顿的结构重量。",
    "结构重量",
    "Zài dāngdài shīxué duìhuà lǐ, fēnháng yǔ liúbái qiàrú jiànzhù lǐ de lángzhù yǔ tiānjǐng, wúshēng chù yì chéngdān zhe chéngzài hūxī, huíshēng yǔ shíjiān tíngdùn de jiégòu zhòngliàng.",
    "Line breaks and whitespace carry breath and pause like courtyard columns hold light.",
    "天井 = skywell.",
    "Literature"
  ],
  [
    "zh-c1-230",
    "随着全固态电池电解质界面难题逐步松动，高能量密度与本质安全性兼备的动力能源方案终于望见产业化曙光。",
    "曙光",
    "Suízhe quán gùtài diànchí diànjiězhì jièmiàn nántí zhúbù sōngdòng, gāo néngliàng mìdù yǔ běnzhì ānquánxìng jiānbèi de dònglì néngyuán fāng’àn zhōngyú wàngjiàn chǎnyèhuà shǔguāng.",
    "Solid-state interface breakthroughs bring dense, inherently safer batteries into view.",
    "曙光 = dawn of hope.",
    "Energy"
  ],
  [
    "zh-c1-231",
    "这位社会史学家提醒，不要轻易用精英书斋里的思想史替代芸芸众生在市集、灶台与庙会间摸索出的日常生存哲学。",
    "芸芸众生",
    "Zhè wèi shèhuì shǐxuéjiā tíxǐng, búyào qīngyì yòng jīngyīng shūzhāi lǐ de sīxiǎngshǐ tìdài yúnyún zhòngshēng zài shìjí, zàotái yǔ miàohuì jiān mōsuǒ chū de rìcháng shēngcún zhéxué.",
    "Never mistake scholarly treatises for the wisdom forged around markets and hearths.",
    "芸芸众生 idiom.",
    "History"
  ],
  [
    "zh-c1-232",
    "面对跨周期财政纪律考验，真正成熟的决策艺术在于景气高涨时果断收敛留余，而非在衰退寒冬中被动削减民生投入。",
    "收敛留余",
    "Miànduì kuà zhōuqī cáizhèng jìlǜ kǎoyàn, zhēnzhèng chéngshú de juécè yìshù zàiyú jǐngqì gāozhǎng shí guǒduàn shōuliǎn liúyú, ér fēi zài shuāituì hándōng zhōng bèidòng xuējiǎn mínshēng tóurù.",
    "Sound fiscal discipline saves during booms rather than slashing essentials in busts.",
    "景气 = economic boom.",
    "Macro"
  ],
  [
    "zh-c1-233",
    "从量子信息视角来看，不可克隆定理并非令人沮丧的技术限制，反倒构筑了物理定律亲手担保的绝对安全加密基石。",
    "不可克隆",
    "Cóng liàngzǐ xìnxī shìjiǎo lái kàn, bùkě kèlóng dìnglǐ bìng fēi lìng rén jǔsàng de jìshù xiànzhì, fǎndào gòuzhù le wùlǐ dìnglǜ qīnshǒu dānbǎo de juéduì ānquán jiāmì jīshí.",
    "The no-cloning theorem turns a quantum limit into physics-backed encryption.",
    "担保 = guarantee.",
    "Science"
  ],
  [
    "zh-c1-234",
    "她将古老民间剪纸的阴刻阳刻镂空语汇转译为现代建筑立面穿孔金属板，在烈日正午于中庭地面洒下会随风呼吸的碎光。",
    "阴刻阳刻",
    "Tā jiāng gǔlǎo mínjiān jiǎnzhǐ de yīnkè yángkè lòukōng yǔhuì zhuǎnyì wèi xiàndài jiànzhù lìmiàn chuānkǒng jīnshǔbǎn, zài lièrì zhèngwǔ yú zhōngtíng dìmiàn sǎxià huì suífēng hūxī de suìguāng.",
    "Folk papercut motifs inspire perforated facades casting breathing light at noon.",
    "立面 = facade.",
    "Architecture"
  ],
  [
    "zh-c1-235",
    "在人工智能时代，“学会如何提出一个未被数据污染的真问题”正迅速取代标准答案记忆，成为区分创造力的核心门槛。",
    "真问题",
    "Zài réngōng zhìnéng shídài, “xuéhuì rúhé tíchū yígè wèi bèi shùjù wūrǎn de zhēn wèntí” zhèng xùnsù qǔdài biāozhǔn dá’àn jìyì, chéngwéi qūfēn chuàngzàolì de héxīn ménkǎn.",
    "Asking an original question outranks memorizing textbook answers in the AI era.",
    "迅速取代.",
    "Education"
  ],
  [
    "zh-c1-236",
    "这位法医病理学家在庭审作证时严谨申明，法医学只能呈现物证所支持的概率边界，绝不能僭越陪审团做出有罪推论。",
    "僭越",
    "Zhè wèi fǎyī bìnglǐ xuéjiā zài tíngshěn zuòzhèng shí yánjǐn shēnmíng, fǎyīxué zhǐ néng chéngxiàn wùzhèng suǒ zhīchí de gàilǜ biānjiè, jué bùnéng jiànyuè péishěntuán zuòchū yǒuzuì tuīlùn.",
    "Forensic testimony marks evidence bounds without usurping the jury’s verdict.",
    "僭越 = overstep.",
    "Law"
  ],
  [
    "zh-c1-237",
    "当消费平台借由零碎分期掩盖真实年化利率，金融素养教育便不仅关乎财富增值，更成为抵御隐蔽债务陷阱的护身符。",
    "年化利率",
    "Dāng xiāofèi píngtái jièyóu língsuì fēnqī yǎngài zhēnshí niánhuà lìlǜ, jīnróng sùyǎng jiàoyù biàn bùjǐn guānhū cáifù zēngzhí, gèng chéngwéi dǐyù yǐnbì zhàiwù xiànjǐng de hùshēnfú.",
    "Tiny installments obscure true APR, making numeracy a shield against debt traps.",
    "护身符 = amulet/shield.",
    "Finance"
  ],
  [
    "zh-c1-238",
    "纵观世界医学史，洗手消毒这类看似朴素到近乎常识的卫生革命，在挽救人类生命总量上竟远超无数昂贵高科技疗法。",
    "朴素",
    "Zòngguān shìjiè yīxuéshǐ, xǐshǒu xiāodú zhè lèi kànsì pǔsù dào jìnhū chángshí de wèishēng gémìng, zài wǎnjiù rénlèi shēngmìng zǒngliàng shàng jìng yuǎn chāo wúshù ángguì gāokējì liáofǎ.",
    "Simple handwashing saved far more lives than countless costly high-tech cures.",
    "卫生革命.",
    "Medicine"
  ],
  [
    "zh-c1-239",
    "他在评析当代全球化退潮时提醒，真正危险的并非供应链适度多元化，而是各国误将彼此繁荣视作零和损益的敌对博弈。",
    "零和损益",
    "Tā zài píngxī dāngdài quánqiúhuà tuìcháo shí tíxǐng, zhēnzhèng wēixiǎn de bìng fēi gōngyìngliàn shìdù duōyuánhuà, érshì gèguó wù jiāng bǐcǐ fánróng shìzuò línghé sǔnyì de díduì bóyì.",
    "Diversifying supply chains is healthy; viewing neighbors’ growth as zero-sum is fatal.",
    "退潮 = ebb tide.",
    "Policy"
  ],
  [
    "zh-c1-240",
    "这座滨海湿地历经二十年自然演替与外来物种精准清除，重新迎回绝迹多年的黑脸琵鹭与翩跹掠水的白鹭群影。",
    "自然演替",
    "Zhè zuò bīnhǎi shīdì lìjīng èrshí nián zìrán yǎntì yǔ wàilái wùzhǒng jīngzhǔn qīngchú, chóngxīn yínghuí juéjì duōnián de hēiliǎn pílù yǔ piānxiān lüèshuǐ de báilù qúnyǐng.",
    "After two decades of restoration, endangered spoonbills returned to the estuary.",
    "绝迹 = vanished.",
    "Ecology"
  ],
  [
    "zh-c1-241",
    "在学术写作训练中，删掉冗余副词与空泛形容词，迫使名词与动词赤手空拳撑起论证骨架，往往是最立竿见影的蜕变。",
    "立竿见影",
    "Zài xuéshù xiězuò xùnliàn zhōng, shāndiào rǒngyú fùcí yǔ kōngfàn xíngróngcí, pòshǐ míngcí yǔ dòngcí chìshǒu kōngquán chēngqǐ lùnzhèng gǔjià, wǎngwǎng shì zuì lìgānjiànyǐng de tuìbiàn.",
    "Cutting bloated adjectives so bare nouns and verbs carry weight sharpens prose fast.",
    "立竿见影 idiom.",
    "Writing"
  ],
  [
    "zh-c1-242",
    "当人工智能代理逐步替人类完成繁琐信息检索与比价决策，传统围绕搜索注意力竞价构建的商业广告帝国正面临底层重写。",
    "注意力竞价",
    "Dāng réngōng zhìnéng dàilǐ zhúbù tì rénlèi wánchéng fánsuǒ xìnxī jiǎnsuǒ yǔ bǐjià juécè, chuántǒng wéirào shōusuǒ zhùyìlì jìngjià gòujiàn de shāngyè guǎnggào dìguó zhèng miànlín dǐcéng chóngxiě.",
    "AI agents doing comparison shopping rewrite the economics of ad-funded search.",
    "底层重写.",
    "Tech"
  ],
  [
    "zh-c1-243",
    "这位古琴修造师坚持选用百年以上老杉木作为面板，静候风霜自然吐尽燥气，方令每一声泛音澄澈绵长宛如空谷清泉。",
    "泛音",
    "Zhè wèi gǔqín xiūzàoshī jiānchí xuǎnyòng bǎinián yǐshàng lǎo shānmù zuòwéi miànbǎn, jìnghòu fēngshuāng zìrán tǔjìn zàoqì, fāng lìng měi yì shēng fànyīn chéngchè miáncháng wǎnrú kōnggǔ qīngquán.",
    "Century-seasoned fir lets guqin harmonics ring pure as a valley spring.",
    "澄澈 = crystal clear.",
    "Music"
  ],
  [
    "zh-c1-244",
    "倘若只追求论文引用频次而畏惧触碰真正悬而未决的硬核难题，科研生态便会悄然滑向精致而无害的局部微调内卷。",
    "悬而未决",
    "Tǎngruò zhǐ zhuīqiú lùnwén yǐnyòng píncì ér wèijù chùpèng zhēnzhèng xuán’érwèijué de yìnghé nántí, kēyán shēngtài biàn huì qiǎorán huáxiàng jīngzhì ér wúhài de júbù wēitiáo nèijuǎn.",
    "Chasing citations over open hard problems breeds polite, trivial micro-tweaking.",
    "悬而未决 idiom.",
    "Academia"
  ],
  [
    "zh-c1-245",
    "他在临终访谈中轻声道出自己半生做记者的信条：宁可多写一句存疑留白，绝不为圆润叙事而虚构半分未经核实的细节。",
    "存疑留白",
    "Tā zài línzhōng fǎngtán zhōng qīngshēng dàochū zìjǐ bànshēng zuò jìzhě de xìntiáo: nìngkě duō xiě yí jù cúnyí liúbái, jué bù wèi yuánrùn xùshì ér xūgòu bànfēn wèijīng héshí de xìjié.",
    "Better an honest blank space than inventing one smooth unverified detail.",
    "存疑 = leave open to doubt.",
    "Media"
  ],
  [
    "zh-c1-246",
    "在气候治理国际协议中，“核查透明度”之所以被视为最敏感的神经末梢，源于它直接触及国家数据主权与互信底盘。",
    "神经末梢",
    "Zài qìhòu zhìlǐ guójì xiéyì zhōng, “héchá tòumíngdù” zhī suǒyǐ bèi shìwéi zuì mǐngǎn de shénjīng mòshāo, yuánzì tā zhíjiē chùjí guójiā shùjù zhǔquán yǔ hùxìn dǐpán.",
    "Verification transparency touches the rawest nerve of sovereignty and trust.",
    "底盘 = bedrock.",
    "Policy"
  ],
  [
    "zh-c1-247",
    "真正的制度优雅并不追求杜绝一切人性幽微与偏差，而在承认有限与不完美的前提下，构筑能温和纠偏的制衡反馈环。",
    "纠偏",
    "Zhēnzhèng de zhìdù yōuyǎ bìng bù zhuīqiú dùjué yíqiè rénxìng yōuwēi yǔ piānchā, ér zài chéngrèn yǒuxiàn yǔ bù wánměi de qiántí xià, gòuzhù néng wēnhé jiūpiān de zhìhéng fǎnkuìhuán.",
    "Graceful institutions expect human flaws and build gentle self-correcting loops.",
    "幽微 = subtle shadows.",
    "Philosophy"
  ],
  [
    "zh-c1-248",
    "随着老年群体对精神文化生活的需求日益多元，社区书屋、银龄剧团与口述史采集正悄然重绘晚年尊严的崭新坐标。",
    "银龄",
    "Suízhe lǎonián qúntǐ duì jīngshén wénhuà shēnghuó de xūqiú rìyì duōyuán, shèqū shūwū, yínlíng jùtuán yǔ kǒushùshǐ cǎijí zhèng qiǎorán chónghuì wǎnnián zūnyán de zhǎnxīn zuòbiāo.",
    "Reading rooms, senior theater, and oral history redraw dignity in later life.",
    "坐标 = coordinates.",
    "Society"
  ],
  [
    "zh-c1-249",
    "当我们把生命视为一场漫长而开放的田野对话，便不再执着于急切摘取标准终局，而学会珍惜沿途每次微光闪现的相遇。",
    "开放",
    "Dāng wǒmen bǎ shēngmìng shìwéi yì chǎng màncháng ér kāifàng de tiányě duìhuà, biàn búzài zhízhuó yú jíqiè zhāiqǔ biāozhǔn zhōngjú, ér xuéhuì zhēnxī yántú měi cì wēiguāng shǎnxiàn de xiāngyù.",
    "Seeing life as an open field dialogue lets you treasure each fleeting spark along the way.",
    "执着 = cling rigidly.",
    "Philosophy"
  ],
  [
    "zh-c1-250",
    "无论时代媒介如何翻天覆地，能够穿透噪音抵达心灵深处的，永远是诚实观察、节制修辞与经得起时间凝视的真实。",
    "经得起",
    "Wúlùn shídài méijiè rúhé fāntiān fùdì, nénggòu chuāntòu zàoyīn dǐdá xīnlíng shēnchù de, yǒngyuǎn shì chéngshí guānchá, jiézhì xiūcí yǔ jīng de qǐ shíjiān níngshì de zhēnshí.",
    "Through every media shift, honest eyes and spare words still pierce the noise.",
    "翻天覆地 idiom.",
    "Media"
  ]
];

export const zhDeckC1Extra: DeckCard[] = mapZhDeck('C1', 'advanced', ROWS);

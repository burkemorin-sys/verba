import { DeckCard } from '../../types';
import { mapZhDeck, ZhDeckTuple } from './deck';

const ROWS: ZhDeckTuple[] = [
  [
    "zh-b2-1",
    "面对全球供应链重构，制造业企业正加速推进区域化布局与韧性建设。",
    "重构",
    "Miànduì quánqiú gōngyìngliàn chónggòu, zhìzàoyè qǐyè zhèng jiāsù tuījìn qūyùhuà bùjú yǔ rènxìng jiànshè.",
    "Amid global supply-chain realignment, manufacturers are accelerating regional diversification.",
    "重构 = restructure.",
    "Economy"
  ],
  [
    "zh-b2-2",
    "这项跨国纵向研究历时二十年，方才揭示早年阅读习惯对终身收入的微妙关联。",
    "纵向研究",
    "Zhè xiàng kuàguó zòngxiàng yánjiū lìshí èrshí nián, fāngcái jiēshì zǎonián yuèdú xíguàn duì zhōngshēn shōurù de wēimiào guānlián.",
    "Spanning twenty years, this longitudinal study revealed subtle ties between childhood reading and lifetime earnings.",
    "方才 = only then.",
    "Science"
  ],
  [
    "zh-b2-3",
    "在公共政策制定中，短期民意偏好与代际公平往往构成难以调和的张力。",
    "代际公平",
    "Zài gōnggòng zhèngcè zhìdìng zhōng, duǎnqī mínyì piānhào yǔ dàijì gōngpíng wǎngwǎng gòuchéng nányǐ tiáohé de zhānglì.",
    "In public policy, short-term voter preference often clashes with intergenerational fairness.",
    "张力 = tension.",
    "Policy"
  ],
  [
    "zh-b2-4",
    "唯有将算法决策置于透明可审计的框架之下，公众才可能建立起持久信任。",
    "可审计",
    "Wéiyǒu jiāng suànfǎ juécè zhìyú tòumíng kě shěnjì de kuàngjià zhīxià, gōngzhòng cái kěnéng jiànlì qǐ chíjiǔ xìnrèn.",
    "Only inside transparent, auditable frameworks can algorithmic decisions earn lasting public trust.",
    "唯有 = only.",
    "Tech"
  ],
  [
    "zh-b2-5",
    "他善于在看似风马牛不相及的学科之间架起类比桥梁，从而催生颠覆性洞见。",
    "颠覆性",
    "Tā shànyú zài kànsì fēngmǎniú bù xiāngjí de xuékē zhījiān jiàqǐ lèibǐ qiáoliáng, cóng’ér cuīshēng diānfùxìng dòngjiàn.",
    "He builds analogies across seemingly unrelated fields to spark disruptive insight.",
    "风马牛不相及 idiom.",
    "Academia"
  ],
  [
    "zh-b2-6",
    "过度依赖即时反馈机制，往往会悄然侵蚀一个人承受延迟满足的耐力。",
    "延迟满足",
    "Guòdù yīlài jíshí fǎnkuì jīzhì, wǎngwǎng huì qiǎorán qīnshí yígè rén chéngshòu yánchí mǎnzú de nàilì.",
    "Overreliance on instant feedback quietly erodes one’s capacity for delayed gratification.",
    "侵蚀 = erode.",
    "Psychology"
  ],
  [
    "zh-b2-7",
    "随着气候变暖逼近临界点，沿海都市的防洪标准亟待面向百年一遇重新标定。",
    "临界点",
    "Suízhe qìhòu biànnuǎn bījìn línjièdiǎn, yánhǎi dūshì de fánghóng biāozhǔn jídài miànxiàng bǎinián yí yù chóngxīn biāodìng.",
    "As warming nears tipping points, coastal flood defenses urgently need recalibration.",
    "亟待 = urgently needs.",
    "Climate"
  ],
  [
    "zh-b2-8",
    "这份白皮书并未回避能源转型的阵痛，而是详尽列出了财政补贴的退坡路线。",
    "阵痛",
    "Zhè fèn báipíshū bìng wèi huíbì néngyuán zhuǎnxíng de zhèntòng, érshì xiángjìn lièchū le cáizhèng bǔtiē de tuìpō lùxiàn.",
    "The white paper confronts energy-transition growing pains and details subsidy phase-outs.",
    "退坡 = taper off.",
    "Policy"
  ],
  [
    "zh-b2-9",
    "在语言接触频繁的边境地带，双语者往往在语码转换中展现出极高的语用灵活性。",
    "语码转换",
    "Zài yǔyán jiēchù pínfán de biānjìng dìdài, shuāngyǔzhě wǎngwǎng zài yǔmǎ zhuǎnhuàn zhōng zhǎnxiàn chū jí gāo de yǔyòng línghuóxìng.",
    "In multilingual borderlands, speakers show remarkable pragmatic agility when code-switching.",
    "语码转换 = code-switching.",
    "Linguistics"
  ],
  [
    "zh-b2-10",
    "评委会一致认为，这部作品难能可贵之处在于拒绝廉价煽情，始终保持冷静克制。",
    "廉价煽情",
    "Píngwěi huì yízhì rènwéi, zhè bù zuòpǐn nánnéngkěguì zhī chù zàiyú jùjué liánjià shānqíng, shǐzhōng bǎochí lěngjìng kèzhì.",
    "The jury praised the work for rejecting cheap melodrama in favor of calm restraint.",
    "难能可贵 idiom.",
    "Art"
  ],
  [
    "zh-b2-11",
    "金融市场最危险的错觉莫过于相信“这一次不一样”，从而抛弃基本的估值锚点。",
    "估值锚点",
    "Jīnróng shìchǎng zuì wēixiǎn de cuòjué mòguòyú xiāngxìn “zhè yí cì bù yíyàng”, cóng’ér pāoqì jīběn de gūzhí máodiǎn.",
    "Finance’s riskiest illusion is believing “this time is different” and abandoning valuation anchors.",
    "莫过于 = nothing surpasses.",
    "Finance"
  ],
  [
    "zh-b2-12",
    "当数据规模越过阈值后，模型涌现出的推理能力令整个学界不得不重新审视智能的边界。",
    "涌现",
    "Dāng shùjù guīmó yuèguò yùzhí hòu, móxíng yǒngxiàn chū de tuīlǐ nénglì lìng zhěnggè xuéjiè bùdé bù chóngxīn shěnshì zhìnéng de biānjiè.",
    "Past a scale threshold, emergent reasoning forced researchers to re-examine intelligence itself.",
    "阈值 = threshold.",
    "Tech"
  ],
  [
    "zh-b2-13",
    "传统宗族伦理与现代契约精神在当代乡镇治理中既相互摩擦，又在某种程度上彼此互补。",
    "契约精神",
    "Chuántǒng zōngzú lúnlǐ yǔ xiàndài qìyuē jīngshén zài dāngdài xiāngzhèn zhìlǐ zhōng jì xiānghù mócā, yòu zài mǒu zhǒng chéngdù shàng bǐcǐ hùbǔ.",
    "Clan norms and modern contract ethos rub against yet complement each other in township governance.",
    "互补 = complement.",
    "Society"
  ],
  [
    "zh-b2-14",
    "倘若只追求效率最大化而忽视冗余备份，整个系统的抗冲击能力将脆弱不堪。",
    "冗余",
    "Tǎngruò zhǐ zhuīqiú xiàolǜ zuìdàhuà ér hūshì rǒngyú bèifèn, zhěnggè xìtǒng de kàng chōngjī nénglì jiāng cuìruò bùkān.",
    "Pursuing peak efficiency without redundancy leaves systems dangerously brittle.",
    "倘若 = if (formal).",
    "Engineering"
  ],
  [
    "zh-b2-15",
    "她将田野调查中收集的百余段口述史去伪存真，还原了那座衰落矿镇半个世纪的记忆。",
    "去伪存真",
    "Tā jiāng tiányě diàochá zhōng shōují de bǎi yú duàn kǒushùshǐ qùwěicúnzhēn, huányuán le nà zuò shuāiluò kuàngzhèn bàn gè shìjì de jìyì.",
    "Filtering over a hundred oral histories for accuracy, she reconstructed a mining town’s past.",
    "去伪存真 idiom.",
    "History"
  ],
  [
    "zh-b2-16",
    "宏观调控既要防范通胀卷土重来，又须避免过度紧缩抑制实体经济的复苏动能。",
    "卷土重来",
    "Hóngguān tiáokòng jì yào fángfàn tōngzhàng juǎntǔchónglái, yòu xū bìmiǎn guòdù jǐnsuō yìzhì shítǐ jīngjì de fùsū dòngnéng.",
    "Macro policy must guard against resurgent inflation without choking real-economy recovery.",
    "卷土重来 idiom.",
    "Economy"
  ],
  [
    "zh-b2-17",
    "真正成熟的历史书写，从不将古人简化为非黑即白的脸谱，而致力于还原其处境与局限。",
    "非黑即白",
    "Zhēnzhèng chéngshú de lìshǐ shūxiě, cóng bù jiāng gǔrén jiǎnhuà wèi fēihēijíbái de liǎnpǔ, ér zhìlì yú huányuán qí chǔjìng yǔ júxiàn.",
    "Mature history refuses binary caricatures and restores historical context and limits.",
    "脸谱 = stereotype.",
    "History"
  ],
  [
    "zh-b2-18",
    "面对突如其来的舆论风波，企业若采取鸵鸟政策沉默以对，只会进一步放大猜忌。",
    "鸵鸟政策",
    "Miànduì tūrúqílái de yúlùn fēngbō, qǐyè ruò cǎiqǔ tuóniǎo zhèngcè chénmò yǐ duì, zhǐ huì jìnyíbù fàngdà cāijì.",
    "In a PR storm, hiding one’s head in the sand only amplifies suspicion.",
    "舆论 = public opinion.",
    "Media"
  ],
  [
    "zh-b2-19",
    "这座城市在旧城改造中引入了微更新理念，摒弃大拆大建，转而逐院修缮并保留原住民。",
    "微更新",
    "Zhè zuò chéngshì zài jiùchéng gǎizào zhōng yǐnrù le wēigēngxīn lǐniàn, bìngqì dàchāidàjiàn, zhuǎn’ér zhú yuàn xiūshàn bìng bǎoliú yuánzhùmín.",
    "Replacing demolition with micro-renewal preserved courtyards and longtime residents.",
    "摒弃 = discard.",
    "Urbanism"
  ],
  [
    "zh-b2-20",
    "在证据尚不充分之前急于下定论，既违背科学审慎原则，也容易误导决策走向。",
    "下定论",
    "Zài zhèngjù shàng bù chōngfèn zhīqián jíyú xià dìnglùn, jì wéibèi kēxué shěnshèn yuánzé, yě róngyì wùdǎo juécè zǒuxiàng.",
    "Jumping to conclusions ahead of evidence violates rigor and warps policy choices.",
    "尚 = still/yet.",
    "Science"
  ],
  [
    "zh-b2-21",
    "即便在高度自动化的产线上，经验丰富的技师对细微异响的直觉仍难以被传感器完全替代。",
    "异响",
    "Jíbiàn zài gāodù zìdònghuà de chǎnxiàn shàng, jīngyàn fēngfù de jìshī duì xìwēi yìxiǎng de zhíjué réng nányǐ bèi chuángǎnqì wánquán tìdài.",
    "Even on automated lines, veteran technicians catch faint anomalies sensors still miss.",
    "传感器 = sensor.",
    "Industry"
  ],
  [
    "zh-b2-22",
    "从经济学角度看，公共品之所以往往供给不足，根源在于搭便车效应削弱了私人投资意愿。",
    "搭便车效应",
    "Cóng jīngjìxué jiǎodù kàn, gōnggòngpǐn zhī suǒyǐ wǎngwǎng gōngjǐ bùzú, gēnyuán zàiyú dābiànchē xiàoyìng xuēruò le sīrén tóuzī yìyuàn.",
    "Public goods stay underprovided because free-riding weakens private incentive.",
    "搭便车 = free-ride.",
    "Economy"
  ],
  [
    "zh-b2-23",
    "这位建筑师酷爱利用天窗与百叶切分自然光线，使静谧的混凝土空间随昼夜呈现出戏剧节奏。",
    "静谧",
    "Zhè wèi jiànzhùshī kù’ài lìyòng tiānchuāng yǔ bǎiyè qiēfēn zìrán guāngxiàn, shǐ jìngmì de hùnníngtǔ kōngjiān suí zhòuyè chéngxiàn chū xìjù jiézòu.",
    "Skylights and louvers slice daylight so serene concrete shifts mood from dawn to dusk.",
    "静谧 = tranquil.",
    "Architecture"
  ],
  [
    "zh-b2-24",
    "在跨文化商务谈判中，字面上的点头往往并不等同于实质首肯，而只是表示“我听见了”。",
    "首肯",
    "Zài kuàwénhuà shāngwù tánpàn zhōng, zìmiàn shàng de diǎntóu wǎngwǎng bìng bù děngtóng yú shízhì shǒukěn, ér zhǐshì biǎoshì “wǒ tīngjiàn le”.",
    "In cross-cultural talks, a nod often signals acknowledgement rather than agreement.",
    "首肯 = consent/nod approval.",
    "Business"
  ],
  [
    "zh-b2-25",
    "随着医疗影像诊断全面数字化，偏远乡镇诊所也能借助云端算力完成初步病变筛查。",
    "病变筛查",
    "Suízhe yīliáo yǐngxiàng zhěnduàn quánmiàn shùzìhuà, piānyuǎn xiāngzhèn zhěnsuǒ yě néng jièzhù yúnduān suànlì wánchéng chūbù bìngbiàn shāichá.",
    "Digitized imaging lets rural clinics run initial lesion screening on cloud compute.",
    "筛查 = screening.",
    "Medicine"
  ],
  [
    "zh-b2-26",
    "他以严密的实证数据驳斥了流传甚广的谬论，迫使行业协会重新修订了能耗评估指南。",
    "驳斥",
    "Tā yǐ yánmì de shízhèng shùjù bóchì le liúchuán shènguǎng de miùlùn, pòshǐ hángyè xiéhuì chóngxīn xiūdìng le nénghào pínggū zhǐnán.",
    "Tight empirical data refuted a widespread fallacy and forced guideline revisions.",
    "谬论 = fallacy.",
    "Science"
  ],
  [
    "zh-b2-27",
    "过度专业化的学术分工虽提升了局部深度，却也在某种程度上加剧了跨领域对话的隔阂。",
    "隔阂",
    "Guòdù zhuānyèhuà de xuéshù fēngōng suī tíshēng le júbù shēndù, què yě zài mǒu zhǒng chéngdù shàng jiājù le kuà lǐngyù duìhuà de géhé.",
    "Hyperspecialization deepens niches while widening communication rifts across disciplines.",
    "隔阂 = rift/barrier.",
    "Academia"
  ],
  [
    "zh-b2-28",
    "若想真正缓解职场倦怠，单纯靠团建聚餐无济于事，核心仍在于厘清权责与重塑合理预期。",
    "无济于事",
    "Ruò xiǎng zhēnzhèng huǎnjiě zhíchǎng juàndài, dānchún kào tuánjiàn jùcān wújìyúshì, héxīn réng zàiyú líqīng quánzé yǔ chóngsù hélǐ yùqī.",
    "Team dinners alone cannot cure burnout; clear accountability and sane expectations do.",
    "无济于事 idiom.",
    "Work"
  ],
  [
    "zh-b2-29",
    "这部纪录片既未刻意美化主角，也未居高临下地批判，而是静静呈现时代洪流里的个体挣扎。",
    "居高临下",
    "Zhè bù jìlùpiàn jì wèi kèyì měihuà zhǔjué, yě wèi jūgāolínxià de pīpàn, érshì jìngjìng chéngxiàn shídài hóngliú lǐ de gètǐ zhēngzhá.",
    "Neither glorifying nor condescending, the film quietly traces individuals inside vast change.",
    "居高临下 idiom.",
    "Media"
  ],
  [
    "zh-b2-30",
    "当利率长期徘徊在低位，传统储蓄收益难以跑赢通胀，居民资产配置遂悄然转向多元化组合。",
    "资产配置",
    "Dāng lìlǜ chángqī páihuái zài dīwèi, chuántǒng chǔxù shōuyì nányǐ pǎoyíng tōngzhàng, jūmín zīchǎn pèizhì suì qiǎorán zhuǎnxiàng duōyuánhuà zǔhé.",
    "When low rates lag inflation, households steadily pivot toward diversified portfolios.",
    "遂 = thereupon.",
    "Finance"
  ],
  [
    "zh-b2-31",
    "古代丝绸之路不仅是丝绸与香料的商道，更是天文、历法、医药与艺术观念交汇的走廊。",
    "交汇",
    "Gǔdài Sīchóu zhī Lù bùjǐn shì sīchóu yǔ xiāngliào de shāngdào, gèng shì tiānwén, lìfǎ, yīyào yǔ yìshù guānniàn jiāohuì de zǒuláng.",
    "Beyond silk and spice, the Silk Road carried astronomy, calendars, medicine, and art.",
    "交汇 = converge.",
    "History"
  ],
  [
    "zh-b2-32",
    "真正的创新往往源自边缘地带的试错，因为主流机构常被既有成功路径锁定而难以转身。",
    "路径锁定",
    "Zhēnzhèng de chuàngxīn wǎngwǎng yuánzì biānyuán dìdài de shìcuò, yīnwèi zhǔliú jīgòu cháng bèi jìyǒu chénggōng lùjìng suǒdìng ér nányǐ zhuǎnshēn.",
    "Breakthroughs spring from the margins, while incumbents stay locked into past formulas.",
    "路径依赖/锁定.",
    "Strategy"
  ],
  [
    "zh-b2-33",
    "他把长达八百页的枯燥年报浓缩为一页直击要害的风险雷达图，令董事会印象深刻。",
    "直击要害",
    "Tā bǎ chángdá bābǎi yè de kūzào niánbào nóngsuō wèi yí yè zhíjī yàohài de fēngxiǎn léidátú, lìng dǒngshìhuì yìnxiàng shēnkè.",
    "Condensing an 800-page report into a crisp risk chart impressed the board.",
    "直击要害 idiom.",
    "Business"
  ],
  [
    "zh-b2-34",
    "保护生物多样性绝非单纯圈建自然保护区，还须兼顾周边社区的可持续生计与生态补偿。",
    "生态补偿",
    "Bǎohù shēngwù duōyàngxìng juéfēi dānchún quānjiàn zìrán bǎohùqū, hái xū jiāngù zhōubiān shèqū de kěchíxù shēngjì yǔ shēngtài bǔcháng.",
    "Biodiversity takes more than fences — neighboring communities need viable livelihoods too.",
    "绝非 = by no means.",
    "Ecology"
  ],
  [
    "zh-b2-35",
    "在文学翻译中，过分拘泥字面往往扼杀原作神韵，而过度意译又可能篡改作者的核心隐喻。",
    "拘泥",
    "Zài wénxué fānyì zhōng, guòfèn jūnì zìmiàn wǎngwǎng èshā yuánzuò shényùn, ér guòdù yìyì yòu kěnéng cuàngǎi zuòzhě de héxīn yǐnyù.",
    "Literalism kills literary voice, yet free paraphrase risks twisting core metaphors.",
    "拘泥 = rigidly cling to.",
    "Literature"
  ],
  [
    "zh-b2-36",
    "面对复杂的因果网络，将相关性误读为因果性几乎是实证分析中最常见的认知陷阱。",
    "认知陷阱",
    "Miànduì fùzá de yīnguǒ wǎngluò, jiāng xiāngguānxìng wùdú wèi yīnguǒxìng jīhū shì shízhèng fēnxī zhōng zuì chángjiàn de rènzhī xiànjǐng.",
    "Confusing correlation with causation remains analysis’s classic cognitive trap.",
    "误读 = misread.",
    "Science"
  ],
  [
    "zh-b2-37",
    "这座港口之所以历经百年而不衰，端赖其深水良港条件与不断迭代的多式联运体系。",
    "端赖",
    "Zhè zuò gǎngkǒu zhī suǒyǐ lìjīng bǎinián ér bù shuāi, duānlài qí shēnshuǐ liánggǎng tiáojiàn yǔ bùduàn diédài de duōshì liányùn tǐxì.",
    "This port endured a century thanks to deep water and evolving intermodal logistics.",
    "端赖 = relies entirely on.",
    "Logistics"
  ],
  [
    "zh-b2-38",
    "一旦品牌失去差异化价值，便只能被迫卷入毫无胜算的价格战，最终侵蚀整个行业利润。",
    "价格战",
    "Yídàn pǐnpái shīqù chāyìhuà jiàzhí, biàn zhǐnéng bèipò juǎnrù háowú shèngsuàn de jiàgézhàn, zuìzhōng qīnshí zhěnggè hángyè lìrùn.",
    "Lose differentiation and a brand gets dragged into value-destroying price wars.",
    "毫无胜算.",
    "Business"
  ],
  [
    "zh-b2-39",
    "我们在设计临床试验时采用双盲对照原则，旨在最大程度剔除安慰剂效应与主观偏差。",
    "双盲对照",
    "Wǒmen zài shèjì línchuáng shìyàn shí cǎiyòng shuāngmáng duìzhào yuánzé, zhǐzài zuìdà chéngdù tīchú ānwèijì xiàoyìng yǔ zhǔguān piānchā.",
    "Double-blind controlled design removes placebo effects and observer bias.",
    "剔除 = eliminate.",
    "Medicine"
  ],
  [
    "zh-b2-40",
    "城市天际线虽不断拔高，但衡量一座都市是否宜居的真正尺度，依然是步行十五分钟内的生活温度。",
    "尺度",
    "Chéngshì tiānjìxiàn suī bùduàn bágāo, dàn héngliáng yí zuò dūshì shìfǒu yíjū de zhēnzhèng chǐdù, yīrán shì bùxíng shíwǔ fēnzhōng nèi de shēnghuó wēndù.",
    "Skylines keep climbing, yet livability still hinges on what sits within a 15-minute walk.",
    "宜居 = livable.",
    "Urbanism"
  ],
  [
    "zh-b2-41",
    "他虽然身居高位，却始终保留着深入一线暗访调研的作风，绝不轻信层层美化后的汇总报告。",
    "暗访",
    "Tā suīrán shēnjū gāowèi, què shǐzhōng bǎoliú zhe shēnrù yíxiàn ànfǎng diàoyán de zuòfēng, jué bù qīngxìn céngcéng měihuà hòu de huìzǒng bàogào.",
    "Despite senior rank, he conducts unannounced frontline visits instead of trusting glossy decks.",
    "汇总 = roll-up summary.",
    "Management"
  ],
  [
    "zh-b2-42",
    "数字遗产的归属与继承尚处于法律灰色地带，亟需在隐私保护与家属情感诉求间寻得平衡。",
    "灰色地带",
    "Shùzì yíchǎn de guīshǔ yǔ jìchéng shàng chǔyú fǎlǜ huīsè dìdài, jídài zài yǐnsī bǎohù yǔ jiāshǔ qínggǎn sùqiú jiān xúndé pínghéng.",
    "Digital-estate inheritance sits in a legal gray zone between privacy and family grief.",
    "归属 = ownership.",
    "Law"
  ],
  [
    "zh-b2-43",
    "在美学意义上，宋瓷的克制素雅与明清粉彩的繁复华丽恰成互补，共同谱写了东方器物的审美光谱。",
    "光谱",
    "Zài měixué yìyì shàng, Sòng cí de kèzhì sùyǎ yǔ Míng Qīng fěncǎi de fánfù huálì qià chéng hùbǔ, gòngtóng pǔxiě le Dōngfāng qìwù de shěnměi guāngpǔ.",
    "Song monochrome restraint and Ming-Qing ornate enamels span the full arc of ceramic aesthetics.",
    "光谱 = spectrum.",
    "Art"
  ],
  [
    "zh-b2-44",
    "所谓战略定力，就是在喧嚣的市场风口轮转之际，依然清楚哪些诱惑值得果断舍弃。",
    "战略定力",
    "Suǒwèi zhànlüè dìnglì, jiùshì zài xuānxiāo de shìchǎng fēngkǒu lúnzhuǎn zhī jì, yīrán qīngchu nǎxiē yòuhuò zhídé guǒduàn shěqì.",
    "Strategic poise means knowing which shiny trends to pass on even amid hype.",
    "风口 = hot trend wave.",
    "Strategy"
  ],
  [
    "zh-b2-45",
    "这篇社论一语道破了症结所在：技术瓶颈固然棘手，但真正拖慢转型的其实是盘根错节的部门利益。",
    "盘根错节",
    "Zhè piān shèlùn yìyǔ dàopò le zhēngjié suǒzài: jìshù píngjǐng gùrán jíshǒu, dàn zhēnzhèng tuōmàn zhuǎnxíng de qíshí shì pángēn cuòjié de bùmén lìyì.",
    "Tech bottlenecks hurt, the editorial notes, yet entrenched turf slows change far more.",
    "盘根错节 idiom.",
    "Policy"
  ],
  [
    "zh-b2-46",
    "为了避免陷入过度拟合的假象，团队特意将最新季度的未见数据留作独立的盲测样本。",
    "过度拟合",
    "Wèile bìmiǎn xiànrù guòdù nǐhé de jiǎxiàng, tuánduì tèyì jiāng zuìxīn jìdù de wèijiàn shùjù liúzuò dúlì de mángcè yàngběn.",
    "To guard against overfitting, the latest unseen quarter was held back for blind testing.",
    "拟合 = fit (ML).",
    "Tech"
  ],
  [
    "zh-b2-47",
    "他在散文里擅长以小见大，仅仅借由一碗清晨的阳春面，便折射出整座江南小城百年间的沧桑变迁。",
    "以小见大",
    "Tā zài sǎnwén lǐ shàncháng yǐxiǎojiàndà, jǐnjǐn jièyóu yì wǎn qīngchén de yángchūnmiàn, biàn zhéshè chū zhěng zuò Jiāngnán xiǎochéng bǎinián jiān de cāngsāng biànqiān.",
    "From a single bowl of plain morning noodles, his essay refracts a century of town history.",
    "以小见大 idiom.",
    "Literature"
  ],
  [
    "zh-b2-48",
    "倘若一个组织只奖励救火英雄而不表彰提前消除隐患的人，系统性危机便注定反复重演。",
    "救火英雄",
    "Tǎngruò yígè zǔzhī zhǐ jiǎnglì jiùhuǒ yīngxióng ér bù biǎozhāng tíqián xiāochú yǐnhuàn de rén, xìtǒngxìng wēijī biàn zhùdìng fǎnfù chóngyǎn.",
    "Rewarding firefighters while ignoring fire preventers guarantees recurring crises.",
    "隐患 = latent risk.",
    "Management"
  ],
  [
    "zh-b2-49",
    "面对日益稀缺的淡水资源，海绵城市设计通过下沉绿地与透水铺装将雨水由“负担”转化为“资产”。",
    "海绵城市",
    "Miànduì rìyì xīquē de dànshuǐ zīyuán, hǎimián chéngshì shèjì tōngguò xiàchén lǜdì yǔ tòushuǐ pūzhuāng jiāng yǔshuǐ yóu “fùdān” zhuǎnhuà wèi “zīchǎn”.",
    "Sponge-city design turns stormwater from hazard into asset via permeable streets.",
    "铺装 = paving.",
    "Urbanism"
  ],
  [
    "zh-b2-50",
    "他在告别演说中寄语年轻学者：不要满足于精致的平庸，要敢于向最棘手的未解之谜发起冲击。",
    "精致的平庸",
    "Tā zài gàobié yǎnshuō zhōng jìyǔ niánqīng xuézhě: búyào mǎnzú yú jīngzhì de píngyōng, yào gǎnyú xiàng zuì jíshǒu de wèijiě zhī mí fāqǐ chōngjī.",
    "In his farewell he urged young scholars past polished mediocrity toward hard open mysteries.",
    "寄语 = advise fondly.",
    "Academia"
  ],
  [
    "zh-b2-51",
    "面对跨地域监管差异，金融科技平台须在创新敏捷与风控审慎间建立动态平衡机制。",
    "动态平衡",
    "Miànduì kuà dìyù jiānguǎn chāyì, jīnróng kējì píngtái xū zài chuàngxīn mǐnjié yǔ fēngkòng shěnshèn jiān jiànlì dòngtài pínghéng jīzhì.",
    "Facing cross-border regulation, fintechs must balance agile innovation with prudent risk control.",
    "风控 = risk control.",
    "Finance"
  ],
  [
    "zh-b2-52",
    "这本社会学专著通过对三代工匠的深度访谈，揭示了技艺传承如何抵御标准化浪潮。",
    "技艺传承",
    "Zhè běn shèhuìxué zhuānzhù tōngguò duì sān dài gōngjiàng de shēndù fǎngtán, jiēshì le jìyì chuánchéng rúhé dǐyù biāozhǔnhuà làngcháo.",
    "Interviews across three generations of artisans show how craft resists standardization.",
    "专著 = monograph.",
    "Sociology"
  ],
  [
    "zh-b2-53",
    "我们切忌将复杂的社会病症简单归咎于单一变量，而忽视制度惯性与文化语境的交织。",
    "切忌",
    "Wǒmen qièjì jiāng fùzá de shèhuì bìngzhèng jiǎndān guījiù yú dānyī biànliàng, ér hūshì zhìdù guànxìng yǔ wénhuà yǔjìng de jiāozhī.",
    "Never pin complex social ills on one variable while ignoring institutional and cultural threads.",
    "切忌 = strictly avoid.",
    "Policy"
  ],
  [
    "zh-b2-54",
    "随着碳关税机制逐步落地，高耗能出口企业正迫于成本压力加速部署绿电采购协议。",
    "绿电",
    "Suízhe tànguānshuì jīzhì zhúbù luòdì, gāo hàonéng chūkǒu qǐyè zhèng pòyú chéngběn yālì jiāsù bùshǔ lǜdiàn cǎigòu xiéyì.",
    "As carbon border taxes roll out, energy-heavy exporters race to lock in green power contracts.",
    "迫于 = compelled by.",
    "Climate"
  ],
  [
    "zh-b2-55",
    "这位女高音并未刻意炫耀高音技巧，反而以极其内敛的呼吸控制将悲怆情绪推向顶点。",
    "内敛",
    "Zhè wèi nǚgāoyīn bìng wèi kèyì xuànyào gāoyīn jìqiǎo, fǎn’ér yǐ jíqí nèiliǎn de hūxī kòngzhì jiāng bēichuàng qíngxù tuīxiàng dǐngdiǎn.",
    "Instead of flaunting high notes, the soprano built grief to a peak with restrained breath.",
    "内敛 = understated.",
    "Music"
  ],
  [
    "zh-b2-56",
    "城市轨道交通的真正威力并不在于单线速度，而在于高密度换乘网络所释放的时空压缩效应。",
    "时空压缩",
    "Chéngshì guǐdào jiāotōng de zhēnzhèng wēilì bìng bú zàiyú dānxiàn sùdù, ér zàiyú gāo mìdù huànchéng wǎngluò suǒ shìfàng de shíkōng yāsuō xiàoyìng.",
    "Transit’s true power lies not in line speed alone, but dense transfer networks shrinking the map.",
    "释放 = unleash.",
    "Urbanism"
  ],
  [
    "zh-b2-57",
    "若缺乏独立的第三方核查机制，所谓“碳中和”承诺往往沦为空洞的公关修辞。",
    "空洞",
    "Ruò quēfá dúlì de dìsānfāng héchá jīzhì, suǒwèi “tànzhōnghé” chéngnuò wǎngwǎng lúnwéi kōngdòng de gōngguān xiūcí.",
    "Without independent verification, “net-zero” pledges quickly devolve into empty PR.",
    "沦为 = degenerate into.",
    "Climate"
  ],
  [
    "zh-b2-58",
    "她在评审会上提出的核心质疑直切要害：这份指标体系激励的究竟是真实产出，还是表面繁忙？",
    "表面繁忙",
    "Tā zài píngshěnhuì shàng tíchū de héxīn zhìyí zhíqiē yàohài: zhè fèn zhǐbiāo tǐxì jīlì de jiūjìng shì zhēnshí chǎnchū, háishi biǎomiàn fánmáng?",
    "Her pointed question hit home: do these KPIs reward real output or busywork?",
    "究竟 = after all/really.",
    "Management"
  ],
  [
    "zh-b2-59",
    "古代园林借景手法的高明之处，在于将院墙之外的远山塔影悄无声息地纳入私密庭院视野。",
    "借景",
    "Gǔdài yuánlín jièjǐng shǒufǎ de gāomíng zhī chù, zàiyú jiāng yuànqiáng zhīwài de yuǎnshān tǎyǐng qiǎowúshēngxī de nàrù sīmì tíngyuàn shìyě.",
    "Classical gardens borrow distant peaks and pagodas seamlessly into intimate courtyards.",
    "借景 = borrowed scenery.",
    "Architecture"
  ],
  [
    "zh-b2-60",
    "长期处于高压预警状态的大脑会逐步丧失弹性，把日常琐事也误判为亟待避险的生存威胁。",
    "丧失",
    "Chángqī chǔyú gāoyā yùjǐng zhuàngtài de dànǎo huì zhúbù sàngshī tánxìng, bǎ rìcháng suǒshì yě wùpàn wèi jídài bìxiǎn de shēngcún wēixié.",
    "Brains locked on high alert lose flexibility and misread small errands as threats.",
    "琐事 = trivial chores.",
    "Psychology"
  ],
  [
    "zh-b2-61",
    "当人工智能能够瞬间生成流畅文本，衡量人类写作价值的标准便愈发回归到原创视角与生命经验。",
    "原创视角",
    "Dāng réngōng zhìnéng nénggòu shùnjiān shēngchéng liúchàng wénběn, héngliáng rénlèi xiězuò jiàzhí de biāozhǔn biàn yùfā huíguī dào yuánchuàng shìjiǎo yǔ shēngmìng jīngyàn.",
    "When AI generates fluent prose instantly, human writing stands on lived voice and vision.",
    "愈发回归.",
    "Media"
  ],
  [
    "zh-b2-62",
    "这次跨国并购在文化整合阶段遭遇了远超财务模型预测的隐性流失与信任摩擦。",
    "文化整合",
    "Zhè cì kuàguó bìnggòu zài wénhuà zhěnghé jiēduàn zāoyù le yuǎn chāo cáiwù móxíng yùcè de yǐnxìng liúshī yǔ xìnrèn mócā.",
    "Post-merger cultural integration triggered attrition and friction no spreadsheet foresaw.",
    "并购 = M&A.",
    "Business"
  ],
  [
    "zh-b2-63",
    "在医学伦理讨论中，知情同意原则绝非一纸免责声明，而应是医患之间充分沟通的动态契约。",
    "知情同意",
    "Zài yīxué lúnlǐ tǎolùn zhōng, zhīqíng tóngyì yuánzé juéfēi yì zhǐ miǎnzé shēngmíng, ér yīng shì yīhuàn zhījiān chōngfèn gōutōng de dòngtài qìyuē.",
    "Informed consent is not a legal waiver, but an ongoing dialogue of trust.",
    "免责 = liability waiver.",
    "Medicine"
  ],
  [
    "zh-b2-64",
    "这位经济史学家擅长从枯燥的关税账册与米价波动中，拼凑出普通农户真实的生计起伏。",
    "账册",
    "Zhè wèi jīngjì shǐxuéjiā shàncháng cóng kūzào de guānshuì zhàngcè yǔ mǐjià bōdòng zhōng, pīncòu chū pǔtōng nónghù zhēnshí de shēngjì qǐfú.",
    "From dry tariff ledgers and rice prices he pieced together peasant households’ fortunes.",
    "拼凑 = piece together.",
    "History"
  ],
  [
    "zh-b2-65",
    "倘若只看短期营收增长而纵容刷单与虚增流量，品牌积累十年的公信力会在一夜之间土崩瓦解。",
    "土崩瓦解",
    "Tǎngruò zhǐ kàn duǎnqī yíngshōu zēngzhǎng ér zòngróng shuādān yǔ xūzēng liúliàng, pǐnpái jīlěi shí nián de gōngxìnlì huì zài yíyè zhījiān tǔbēngwǎjiě.",
    "Chasing short-term metrics via fake orders collapses a decade of trust overnight.",
    "土崩瓦解 idiom.",
    "Business"
  ],
  [
    "zh-b2-66",
    "这幅唐代壁画虽历经千年风沙剥蚀，但飞天衣袂的流畅线条依然令人屏息凝神。",
    "屏息凝神",
    "Zhè fú Tángdài bìhuà suī lìjīng qiānnián fēngshā bōshí, dàn fēitiān yīmèi de liúchàng xiàntiáo yīrán lìng rén píngxī níngshén.",
    "Despite a millennium of wind and dust, the Tang mural’s flying ribbons still take your breath.",
    "剥蚀 = erode.",
    "Art"
  ],
  [
    "zh-b2-67",
    "在气候工程引发全球热议之际，学界普遍担忧人为干预可能触发难以逆转的区域季风偏移。",
    "难以逆转",
    "Zài qìhòu gōngchéng yǐnfā quánqiú rèyì zhī jì, xuéjiè pǔbiàn dānyōu rénwéi gānyù kěnéng chùfā nányǐ nìzhuǎn de qūyù jìfēng piānyí.",
    "Scientists warn geoengineering could trigger irreversible regional monsoon shifts.",
    "干预 = intervention.",
    "Climate"
  ],
  [
    "zh-b2-68",
    "真正的倾听需要暂时悬置自我判断，允许对方以并不完美的语言慢慢靠近内心真相。",
    "悬置",
    "Zhēnzhèng de qīngtīng xūyào zànshí xuánzhì zìwǒ pànduàn, yǔnxǔ duìfāng yǐ bìng bù wánměi de yǔyán mànmàn kàojìn nèixīn zhēnxiàng.",
    "Deep listening suspends judgment so the speaker can grope toward truth at their own pace.",
    "悬置 = bracket/suspend.",
    "Psychology"
  ],
  [
    "zh-b2-69",
    "随着老年护理机器人走入试点社区，如何在技术辅助与人文陪伴间划定温度底线成了新课题。",
    "温度底线",
    "Suízhe lǎonián hùlǐ jīqìrén zǒurù shìdiǎn shèqū, rúhé zài jìshù fǔzhù yǔ rénwén péibàn jiān huàdìng wēndù dǐxiàn chéng le xīn kètí.",
    "As eldercare robots enter pilots, balancing tech aid with human companionship becomes central.",
    "底线 = baseline/boundary.",
    "Society"
  ],
  [
    "zh-b2-70",
    "这份专利纠纷之所以僵持三年，症结在于底层协议标准归属涉及数家巨头的交叉授权博弈。",
    "交叉授权",
    "Zhè fèn zhuānlì jiūfēn zhī suǒyǐ jiāngchí sān nián, zhēngjié zàiyú dǐcéng xiéyì biāozhǔn guīshǔ shèjí shù jiā jùtóu de jiāochā shòuquán bóyì.",
    "The patent fight dragged three years over cross-licensing of foundational standards.",
    "博弈 = strategic game.",
    "Law"
  ],
  [
    "zh-b2-71",
    "他在评述现代建筑时一针见血地指出，剥离了地方气候与材料记忆的玻璃盒子正让全球城市千篇一律。",
    "千篇一律",
    "Tā zài píngshù xiàndài jiànzhù shí yìzhēnjiànxiě de zhǐchū, bōlí le dìfāng qìhòu yǔ cáiliào jìyì de bōli hézi zhèng ràng quánqiú chéngshì qiānpiān-yílǜ.",
    "Stripped of local climate and materials, glass boxes make global cities look interchangeable.",
    "千篇一律 idiom.",
    "Architecture"
  ],
  [
    "zh-b2-72",
    "面对突发性流行病威胁，早期哨点监测与跨国数据共享的响应速度直接决定了遏制窗口的宽窄。",
    "哨点监测",
    "Miànduì tūfāxìng liúxíngbìng wēixié, zǎoqī shàodiǎn jiāncè yǔ kuàguó shùjù gòngxiǎng de xiǎngyìng sùdù zhíjiē juédìng le èzhì chuāngkǒu de kuānzhǎi.",
    "Sentinel surveillance and data sharing govern how wide the containment window stays.",
    "遏制 = contain/curb.",
    "Medicine"
  ],
  [
    "zh-b2-73",
    "唯有打破“唯论文”的单一评价指挥棒，基础科研团队才敢甘坐冷板凳去攻坚长周期难题。",
    "冷板凳",
    "Wéiyǒu dǎpò “wéi lùnwén” de dānyī píngjià zhǐhuībàng, jīchǔ kēyán tuánduì cái gǎn gānzuò lěngbǎndèng qù gōngjiān cháng zhōuqī nántí.",
    "Moving beyond publish-or-perish metrics frees researchers to tackle decade-long problems.",
    "坐冷板凳 idiom.",
    "Academia"
  ],
  [
    "zh-b2-74",
    "从货币史视角回看，每一次信用扩张的尾声都伴随着资产泡沫与杠杆清算的周期性阵痛。",
    "杠杆清算",
    "Cóng huòbìshǐ shìjiǎo huíkàn, měi yí cì xìnyòng kuòzhāng de wěishēng dōu bànzuí zhe zīchǎn pàomò yǔ gànggǎn qīngsuàn de zhōuqīxìng zhèntòng.",
    "Across monetary history, credit booms close with asset bubbles and painful deleveraging.",
    "杠杆 = leverage.",
    "Finance"
  ],
  [
    "zh-b2-75",
    "她不仅在戏剧舞台上塑造了丰满立体的女性形象，更借助幕后工作坊扶持了一批青年编剧。",
    "丰满立体",
    "Tā bùjǐn zài xìjù wǔtái shàng sùzào le fēngmǎn lìtǐ de nǚxìng xíngxiàng, gèng jièzhù mùhòu gōngzuòfāng fúchí le yì pī qīngnián biānjù.",
    "She crafts nuanced characters onstage while mentoring emerging playwrights behind the curtain.",
    "扶持 = nurture/support.",
    "Art"
  ],
  [
    "zh-b2-76",
    "在讨论教育公平时，除了关注硬件资源的均衡拨付，更不容忽视家庭文化资本带来的隐性差距。",
    "文化资本",
    "Zài tǎolùn jiàoyù gōngpíng shí, chúle guānzhù yìngjiàn zīyuán de jūnhéng bōfù, gèng bùróng hūshì jiātíng wénhuà zīběn dàilái de yǐnxìng chājù.",
    "Beyond equal school facilities, family cultural capital shapes hidden educational gaps.",
    "拨付 = allocate funds.",
    "Education"
  ],
  [
    "zh-b2-77",
    "这家初创公司并未陷入盲目烧钱的规模竞赛，而是凭借极低的获客成本悄然跑通了单店盈利模型。",
    "获客成本",
    "Zhè jiā chūchuàng gōngsī bìng wèi xiànrù mángmù shāoqián de guīmó jìngsài, érshì píngjiè jí dī de huòkè chéngběn qiǎorán pǎotōng le dāndiàn yínglì móxíng.",
    "Skipping cash-burn wars, the startup cracked unit profitability via ultra-low acquisition cost.",
    "跑通 = validate model.",
    "Business"
  ],
  [
    "zh-b2-78",
    "当社交媒体把私人情绪瞬间放大为公共议题，学会分辨事实核查与情绪煽动便成了一种公民素养。",
    "公民素养",
    "Dāng shèjiāo méitǐ bǎ sīrén qíngxù shùnjiān fàngdà wèi gōnggòng yìtí, xuéhuì fēnbiàn shìshí héchá yǔ qíngxù shāndòng biàn chéng le yì zhǒng gōngmín sùyǎng.",
    "When feeds blow private emotion into public storms, distinguishing fact from outrage is civic skill.",
    "煽动 = incite.",
    "Media"
  ],
  [
    "zh-b2-79",
    "这片退化草场经由十年禁牧与乡土草种补播，如今已重新织出能够涵养水源的生态地毯。",
    "涵养水源",
    "Zhè piàn tuìhuà cǎochǎng jīngyóu shí nián jìnmù yǔ xiāngtǔ cǎozhǒng bǔbō, rújīn yǐ chóngxīn zhīchū nénggòu hányǎng shuǐyuán de shēngtài dìtǎn.",
    "After ten years of rest and native reseeding, the grassland again holds precious water.",
    "退化 = degrade.",
    "Ecology"
  ],
  [
    "zh-b2-80",
    "真正经得起推敲的战略往往简短清晰，能够用一页纸讲明我们决定做什么，以及坚决不做什么。",
    "经得起推敲",
    "Zhēnzhèng jīng de qǐ tuīqiāo de zhànlüè wǎngwǎng jiǎnduǎn qīngxī, nénggòu yòng yí yè zhǐ jiǎngmíng wǒmen juédìng zuò shénme, yǐjí jiānjué bù zuò shénme.",
    "Sound strategy fits on one page: what we will do, and just as clearly, what we will not.",
    "推敲 = close scrutiny.",
    "Strategy"
  ],
  [
    "zh-b2-81",
    "在算法定价日益普及的背景下，消费者对价格歧视与数据透明度的敏锐度显著攀升。",
    "价格歧视",
    "Zài suànfǎ dìngjià rìyì pǔjí de bèijǐng xià, xiāofèizhě duì jiàgé qíshì yǔ shùjù tòumíngdù de mǐnruìdù xiǎnzhù pānshēng.",
    "As algorithmic pricing spreads, consumer sensitivity to price discrimination climbs sharply.",
    "攀升 = climb.",
    "Economy"
  ],
  [
    "zh-b2-82",
    "这本书最迷人之处在于作者毫不掩饰自己的困惑，与读者一同在相互抵牾的史料中抽丝剥茧。",
    "抽丝剥茧",
    "Zhè běn shū zuì mírén zhī chù zàiyú zuòzhě háobù yǎnshì zìjǐ de kùnhuò, yǔ dúzhě yìtóng zài xiānghù dǐwǔ de shǐliào zhōng chōusībōjiǎn.",
    "The book charms by sharing doubts openly while unraveling clashing sources with the reader.",
    "抵牾 = contradict.",
    "History"
  ],
  [
    "zh-b2-83",
    "尽管量子计算距大规模商用尚需时日，但提前迁移抗量子加密标准已成为关键基础设施的必修课。",
    "抗量子",
    "Jǐnguǎn liàngzǐ jìsuàn jù dà guīmó shāngyòng shàng xū shírì, dàn tíqián qiānyí kàng liàngzǐ jiāmì biāozhǔn yǐ chéngwéi guānjiàn jīchǔ shèshī de bìxiūkè.",
    "Even before scaled quantum hardware arrives, post-quantum encryption migration is mandatory.",
    "迁移 = migrate.",
    "Tech"
  ],
  [
    "zh-b2-84",
    "在国际仲裁实践中，证据链的完整性与送达程序的合规性往往比案情本身更能决定最终裁决走向。",
    "证据链",
    "Zài guójì zhòngcái shíjiàn zhōng, zhèngjùliàn de wánzhěngxìng yǔ sòngdá chéngshì de héguīxìng wǎngwǎng bǐ ànqíng běnshēn gèng néng juédìng zuìzhōng cáijué zǒuxiàng.",
    "In arbitration, chain of evidence and proper service often sway rulings more than merits.",
    "裁决 = award/ruling.",
    "Law"
  ],
  [
    "zh-b2-85",
    "这座城市并未将工业遗存推平重来，而是把废弃粮仓改造成了声学极佳的室内乐厅与公共书库。",
    "工业遗存",
    "Zhè zuò chéngshì bìng wèi jiāng gōngyè yícún tuīpíng chónglái, érshì bǎ fèiqì liángcāng gǎizào chéng le shēngxué jí jiā de shìnèiyuètīng yǔ gōnggòng shūkù.",
    "Rather than razing industrial relics, the city turned grain silos into a chamber-music hall.",
    "声学 = acoustics.",
    "Urbanism"
  ],
  [
    "zh-b2-86",
    "倘若只停留在浅层表扬而回避具体可改进的行为反馈，管理者实际上是在剥夺下属成长的机会。",
    "剥夺",
    "Tǎngruò zhǐ tíngliú zài qiǎncéng biǎoyáng ér huíbì jùtǐ kě gǎijìn de xíngwéi fǎnkuì, guǎnlǐzhě shíjìshàng shì zài bōduó xiàshǔ chéngzhǎng de jīhuì.",
    "Offering only vague praise while skipping actionable feedback robs reports of growth.",
    "剥夺 = deprive.",
    "Management"
  ],
  [
    "zh-b2-87",
    "他在美学随笔中指出，所谓“侘寂”并非刻意模仿残破，而是欣然接纳时间在器物表面留下的包浆。",
    "包浆",
    "Tā zài měixué suíbǐ zhōng zhǐchū, suǒwèi “chàjì” bìng fēi kèyì mófǎng cánpò, érshì xīnrán jiēnà shíjiān zài qìwù biǎomiàn liúxià de bāojiāng.",
    "Wabi-sabi is not faked distress, he notes, but warmly accepting the patina of time.",
    "包浆 = patina.",
    "Art"
  ],
  [
    "zh-b2-88",
    "随着远程诊疗跨越省界，不同医保统筹区的报销结算对接问题亟需建立统一的数据接口规范。",
    "统筹区",
    "Suízhe yuǎnchéng zhěnliáo kuàyuè shěngjiè, bùtóng yībǎo tǒngchóuqū de bàoxiāo jiésuàn duìjiē wèntí jídài jiànlì tǒngyī de shùjù jiēkǒu guīfàn.",
    "Cross-province telehealth requires unified reimbursement interfaces across insurance pools.",
    "对接 = integrate.",
    "Medicine"
  ],
  [
    "zh-b2-89",
    "他敏锐地察觉到团队内部正在蔓延一种“只求无过”的保守氛围，随即主动为探索性项目设立容错机制。",
    "容错机制",
    "Tā mǐnruì de chájué dào tuánduì nèibù zhèngzài mànyán yì zhǒng “zhǐ qiú wúguò” de bǎoshǒu fēnwéi, suíjí zhǔdòng wèi tànsuǒxìng xiàngmù shèlì róngcuò jīzhì.",
    "Spotting a play-it-safe drift, he created explicit safe-to-fail guardrails for experiments.",
    "蔓延 = spread.",
    "Management"
  ],
  [
    "zh-b2-90",
    "从神经科学角度来看，适度的白日梦并非效率敌人，反而是大脑整合记忆与孵化创意的隐藏工坊。",
    "孵化",
    "Cóng shénjīng kēxué jiǎodù lái kàn, shìdù de báirìmèng bìng fēi xiàolǜ dírén, fǎn’ér shì dànǎo zhěnghé jìyì yǔ fūhuà chuàngyì de yǐncáng gōngfāng.",
    "Neuroscience finds moderate daydreaming quietly integrates memory and incubates creativity.",
    "孵化 = incubate.",
    "Science"
  ],
  [
    "zh-b2-91",
    "这项海洋观测计划借由数百台漂流浮标实时回传盐度与洋流剖面，显著提升了台风路径预报精度。",
    "漂流浮标",
    "Zhè xiàng hǎiyáng guāncè jìhuà jièyóu shùbǎi tái piāoliú fúbiāo shíshí huíchuán yándù yǔ yángliú pōumiàn, xiǎnzhù tíshēng le táifēng lùjìng yùbào jīngdù.",
    "Hundreds of drifting ocean buoys stream salinity profiles to sharpen typhoon track forecasts.",
    "剖面 = profile.",
    "Climate"
  ],
  [
    "zh-b2-92",
    "在快消行业里，盲目追求全渠道铺货往往导致库存周转放缓，而精细化深耕区域反而更具韧性。",
    "库存周转",
    "Zài kuàixiāo hángyè lǐ, mángmù zhuīqiú quán qúdào pūhuò wǎngwǎng dǎozhì kùcún zhōuzhuǎn fànghuǎn, ér jīngxìhuà shēngēng qūyù fǎn’ér gèng jù rènxìng.",
    "Blitzing every channel slows inventory turnover; focused regional depth endures better.",
    "深耕 = cultivate deeply.",
    "Business"
  ],
  [
    "zh-b2-93",
    "当我们回溯科学史便会发现，许多划时代的突破并非源自完美解答，而是源自提出了一个被众人忽视的问题。",
    "划时代",
    "Dāng wǒmen huísù kēxuéshǐ biàn huì fāxiàn, xǔduō huàshídài de tūpò bìng fēi yuánzì wánměi jiědá, érshì yuánzì tíchū le yígè bèi zhòngrén hūshì de wèntí.",
    "Epoch-making breakthroughs stem less from perfect answers than spotting neglected questions.",
    "回溯 = trace back.",
    "Science"
  ],
  [
    "zh-b2-94",
    "这位摄影师放弃了宏大的地标构图，转而连续三年拍摄凌晨四点的批发市场与夜班公交司机。",
    "构图",
    "Zhè wèi shèyǐngshī fàngqì le hóngdà de dìbiāo gòutú, zhuǎn’ér liánxù sān nián pāishè língchén sì diǎn de pīfā shìchǎng yǔ yèbān gōngjiāo sījī.",
    "Skipping postcard skylines, he photographed 4 a.m. wholesale markets and night-bus drivers.",
    "地标 = landmark.",
    "Art"
  ],
  [
    "zh-b2-95",
    "在跨文化翻译实践中，真正难以逾越的从来不是词汇障碍，而是背后截然不同的幽默逻辑与隐喻体系。",
    "逾越",
    "Zài kuàwénhuà fānyì shíjiàn zhōng, zhēnzhèng nányǐ yúyuè de cónglái búshì cíhuì zhàng’ài, érshì bèihòu jiérán bùtóng de yōumò luójí yǔ yǐnyù tǐxì.",
    "In translation the steepest hurdle is never vocabulary, but humor and metaphor.",
    "截然不同 idiom.",
    "Linguistics"
  ],
  [
    "zh-b2-96",
    "随着再生水回用技术日益成熟，工业冷却与景观灌溉正逐步减少对优质地表饮用水源的挤占。",
    "挤占",
    "Suízhe zàishēngshuǐ huíyòng jìshù rìyì chéngshú, gōngyè lěngquè yǔ jǐngguān guàngài zhèng zhúbù jiǎnshǎo duì yōuzhì dìbiǎo yǐnyòng shuǐyuán de jǐzhàn.",
    "Reclaimed water eases industrial and park demand on clean drinking-water reservoirs.",
    "挤占 = crowd out.",
    "Environment"
  ],
  [
    "zh-b2-97",
    "面对突如其来的技术范式更迭，沉迷于捍卫旧有护城河的巨头往往比初创者更容易陷入转型迟缓。",
    "范式更迭",
    "Miànduì tūrúqílái de jìshù fànshì gēngdié, chénmí yú hànwèi jiùyǒu hùchénghé de jùtóu wǎngwǎng bǐ chūchuàngzhě gèng róngyì xiànrù zhuǎnxíng chíhuǎn.",
    "When tech paradigms flip, giants guarding old moats move slower than nimble newcomers.",
    "护城河 = moat.",
    "Strategy"
  ],
  [
    "zh-b2-98",
    "他提醒年轻设计师，真正的极简绝非偷懒地删减元素，而是经由反复推演后仅保留最不可或缺的骨架。",
    "不可或缺",
    "Tā tíxǐng niánqīng shèjìshī, zhēnzhèng de jíjiǎn juéfēi tōulǎn de shānjiǎn yuánsù, érshì jīngyóu fǎnfù tuīyǎn hòu jǐn bǎoliú zuì bùkěhuòquē de gǔjià.",
    "Minimalism is not lazy deletion, but keeping only the indispensable skeleton.",
    "不可或缺 idiom.",
    "Design"
  ],
  [
    "zh-b2-99",
    "若能把合规审计前置到产品架构设计阶段，就能省去后期大规模返工所耗费的巨额时间成本。",
    "前置",
    "Ruò néng bǎ héguī shěnjì qiánzhì dào chǎnpǐn jiàgòu shèjì jiēduàn, jiù néng shěngqù hòuqī dà guīmó fǎngōng suǒ hàofèi de jù’é shíjiān chéngběn.",
    "Shifting compliance review into architecture design saves costly late-stage rework.",
    "返工 = rework.",
    "Engineering"
  ],
  [
    "zh-b2-100",
    "真正值得铭记的公共辩论，不会止步于争输赢，而会让参与双方在交锋后看清对方最坚实的论据。",
    "交锋",
    "Zhēnzhèng zhídé míngjì de gōnggòng biànlùn, búhuì zhǐbù yú zhēng shūyíng, ér huì ràng cānyù shuāngfāng zài jiāofēng hòu kànqīng duìfāng zuì jiānshí de lùnjù.",
    "Memorable debate moves beyond winning to illuminate the other side’s strongest case.",
    "论据 = evidence/grounds.",
    "Society"
  ],
  [
    "zh-b2-101",
    "在这篇关于城市热岛效应的综述中，作者量化对比了乔木冠层遮荫与浅色屋顶反光各自的降温贡献。",
    "冠层遮荫",
    "Zài zhè piān guānyú chéngshì rèdǎo xiàoyìng de zōngshù zhōng, zuòzhě liànghuà duìbǐ le qiáomù guàncéng zhēyīn yǔ qiǎnsè wūdǐng fǎnguāng gèzì de jiàngwēn gòngxiàn.",
    "The heat-island review compares tree-canopy shade against reflective cool roofs.",
    "综述 = literature review.",
    "Climate"
  ],
  [
    "zh-b2-102",
    "许多百年戏曲剧种在当代面临的真正危机，不仅是观众流失，更是师徒口传心授链条的悄然断裂。",
    "口传心授",
    "Xǔduō bǎinián xìqǔ jùzhǒng zài dāngdài miànlín de zhēnzhèng wēijī, bùjǐn shì guānzhòng liúshī, gèng shì shītú kǒuchuán xīnshòu liàntiáo de qiǎorán duànliè.",
    "Traditional opera’s deepest crisis is not shrinking crowds, but broken master-apprentice transmission.",
    "口传心授 idiom.",
    "Culture"
  ],
  [
    "zh-b2-103",
    "面对突发性算力瓶颈，研究团队放弃了单纯堆叠参数规模，转而重构稀疏激活机制以削减能耗。",
    "稀疏激活",
    "Miànduì tūfāxìng suànlì píngjǐng, yánjiū tuánduì fàngqì le dānchún duīdié cānshù guīmó, zhuǎn’ér chónggòu xīshū jīhuó jīzhì yǐ xuējiǎn nénghào.",
    "Hitting compute limits, the team shifted from raw parameter scaling to sparse activation.",
    "堆叠 = stack blindly.",
    "Tech"
  ],
  [
    "zh-b2-104",
    "他的财政政策建议虽极具前瞻性，却因未能充分安抚短期受损群体的焦虑而在议会遭到搁置。",
    "搁置",
    "Tā de cáizhèng zhèngcè jiànyì suī jí jù qiánzhānxìng, què yīn wèi néng chōngfèn ānfǔ duǎnqī shòusǔn qúntǐ de jiāolǜ ér zài yìhuì zāodào gēzhì.",
    "Though farsighted, the fiscal plan stalled in parliament for failing to reassure affected groups.",
    "前瞻性 = forward-looking.",
    "Policy"
  ],
  [
    "zh-b2-105",
    "当一门学科过度沉溺于精致的模型推导而疏离现实田野，其解释力便不可避免地日渐萎缩。",
    "萎缩",
    "Dāng yì mén xuékē guòdù chénnì yú jīngzhì de móxíng tuīdǎo ér shūlí xiànshí tiányě, qí jiěshìlì biàn bùkě bìmiǎn de rìjiàn wěisuō.",
    "When a discipline clings to tidy models away from fieldwork, explanatory power shrinks.",
    "疏离 = drift away from.",
    "Academia"
  ],
  [
    "zh-b2-106",
    "这座博物馆通过多光谱扫描揭开了古画底层被反复涂改的墨线草图，令策展人得以还原创作历程。",
    "多光谱扫描",
    "Zhè zuò bówùguǎn tōngguò duō guāngpǔ sǎomiáo jiēkāi le gǔhuà dǐcéng bèi fǎnfù túgǎi de mòxiàn cǎotú, lìng cèzhǎnrén déyǐ huányuán chuàngzuò lìchéng.",
    "Multispectral scans exposed hidden underdrawings beneath an old scroll.",
    "策展人 = curator.",
    "Art"
  ],
  [
    "zh-b2-107",
    "真正的长期主义绝非咬牙硬撑，而是在认清周期规律的前提下保有从容调整航向的理性与定力。",
    "长期主义",
    "Zhēnzhèng de chángqī zhǔyì juéfēi yǎoyá yìngchēng, érshì zài rènqīng zhōuqī guīlǜ de qiántí xià bǎoyǒu cóngróng tiáozhěng hángxiàng de lǐxìng yǔ dìnglì.",
    "True long-termism is not stubborn grit, but calmly adjusting course across cycles.",
    "航向 = heading/course.",
    "Strategy"
  ],
  [
    "zh-b2-108",
    "随着海底光缆容量的成倍扩张，洲际金融结算与实时科研协作的物理延迟已缩减至毫秒级。",
    "毫秒级",
    "Suízhe hǎidǐ guānglǎn róngliàng de chéngbèi kuòzhāng, zhōujì jīnróng jiésuàn yǔ shíshí kēyán xiézuò de wùlǐ yánchí yǐ suōjiǎn zhì háomiǎojí.",
    "Expanding subsea fiber shrank intercontinental settlement latency to milliseconds.",
    "成倍 = multiply.",
    "Tech"
  ],
  [
    "zh-b2-109",
    "他在评点散文结构时强调，结尾最忌讳生硬拔高主题，而宜在余韵未尽处戛然而止。",
    "戛然而止",
    "Tā zài píngdiǎn sǎnwén jiégòu shí qiángdiào, jiéwěi zuì jìhuì shēngyìng bágāo zhǔtí, ér yí zài yúyùn wèi jìn chù jiárán ér zhǐ.",
    "Endings should never force a heavy moral; stop cleanly while the resonance lingers.",
    "戛然而止 idiom.",
    "Literature"
  ],
  [
    "zh-b2-110",
    "面对日益严峻的土壤酸化问题，当地农技站推广轮作休耕与有机肥替代化肥的综合治理方案。",
    "轮作休耕",
    "Miànduì rìyì yánjùn de tǔrǎng suānhuà wèntí, dāngdì nóngjìzhàn tuīguǎng lúnzuò xiūgēng yǔ yǒujīféi tìdài huàféi de zōnghé zhìlǐ fāng’àn.",
    "Facing acidifying soils, agronomists promoted crop rotation, fallow rest, and organic compost.",
    "严峻 = grim/severe.",
    "Agriculture"
  ],
  [
    "zh-b2-111",
    "即便在高度互联的社交平台时代，深度信任关系的建立依然高度依赖线下长久且低成本的日常陪伴。",
    "低成本",
    "Jíbiàn zài gāodù hùlián de shèjiāo píngtái shídài, shēndù xìnrèn guānxì de jiànlì yīrán gāodù yīlài xiànxià chángjiǔ qiě dī chéngběn de rìcháng péibàn.",
    "Even online, deep trust still hinges on unhurried, repeated in-person presence.",
    "依然 = still.",
    "Sociology"
  ],
  [
    "zh-b2-112",
    "这份审计报告直指问题根源：并非基层员工缺乏执行意愿，而是跨层级审批链路冗长拖慢了响应速度。",
    "审批链路",
    "Zhè fèn shěnjì bàogào zhízhǐ wèntí gēnyuán: bìng fēi jīcéng yuángōng quēfá zhíxíng yìyuàn, érshì kuà céngjí shěnpī liànlù rǒngcháng tuōmàn le xiǎngyìng sùdù.",
    "The audit pinpointed the drag: bloated multi-tier approvals, not weak frontline drive.",
    "直指 = point straight at.",
    "Management"
  ],
  [
    "zh-b2-113",
    "城市考古的迷人之处在于，地铁盾构机每向前推进一百米，都可能意外揭开另一层被遗忘的朝代街巷。",
    "盾构机",
    "Chéngshì kǎogǔ de mírén zhī chù zàiyú, dìtiě dùngòujī měi xiàngqián tuījìn yìbǎi mǐ, dōu kěnéng yìwài jiēkāi lìng yì céng bèi yíwàng de cháodài jiēxiàng.",
    "Every hundred meters a subway boring machine advances may unveil a forgotten dynasty.",
    "街巷 = lanes/streets.",
    "History"
  ],
  [
    "zh-b2-114",
    "在讨论人工智能安全对齐时，学界普遍面临的棘手困境在于人类自身的价值观本就充满内在冲突。",
    "安全对齐",
    "Zài tǎolùn réngōng zhìnéng ānquán duìqí shí, xuéjiè pǔbiàn miànlín de jíshǒu kùnjìng zàiyú rénlèi zìshēn de jiàzhíguān běn jiù chōngmǎn nèizài chōngtū.",
    "AI alignment faces a hard truth: human values themselves contain deep internal tensions.",
    "困境 = dilemma.",
    "Tech"
  ],
  [
    "zh-b2-115",
    "她将古老的蓝染工艺与现代剪裁语汇相结合，让原本局限于乡土礼俗的布料重新步入都市秀场。",
    "蓝染工艺",
    "Tā jiāng gǔlǎo de lánrǎn gōngyì yǔ xiàndài jiǎncái yǔhuì xiāng jiéhé, ràng yuánběn júxiàn yú xiāngtǔ lǐsú de bùliào chóngxīn bùrù dūshì xiùchǎng.",
    "Pairing indigo dyeing with modern tailoring carried rural fabric back onto city runways.",
    "局限于 = confined to.",
    "Fashion"
  ],
  [
    "zh-b2-116",
    "当企业过度沉迷于精细化存量博弈，往往会错失重构商业模式、开拓全新增量空间的战略窗口。",
    "存量博弈",
    "Dāng qǐyè guòdù chénmí yú jīngxìhuà cúnliàng bóyì, wǎngwǎng huì cuòshī chónggòu shāngyè móshì, kāituò quánxīn zēngliàng kōngjiān de zhànlüè chuāngkǒu.",
    "Obsessing over zero-sum slice-fighting blinds firms to fresh growth markets.",
    "增量 = incremental growth.",
    "Strategy"
  ],
  [
    "zh-b2-117",
    "这位神经科学家提醒公众，记忆并非忠实的录像回放，而是在每次被唤起时悄然重写的动态拼图。",
    "唤起",
    "Zhè wèi shénjīng kēxuéjiā tíxǐng gōngzhòng, jìyì bìng fēi zhōngshí de lùxiàng huífàng, érshì zài měi cì bèi huànqǐ shí qiǎorán chóngxiě de dòngtài pīntú.",
    "Memory is no faithful video replay, but a dynamic mosaic rewritten every recall.",
    "拼图 = jigsaw puzzle.",
    "Science"
  ],
  [
    "zh-b2-118",
    "在极端干旱年份，跨流域调水工程虽能暂解燃眉之急，但长远来看仍须依靠节水农业与产业结构调适。",
    "燃眉之急",
    "Zài jíduān gānhàn niánfèn, kuà liúyù diàoshuǐ gōngchéng suī néng zànjiě ránméi zhī jí, dàn chángyuǎn lái kàn réng xū yīkào jiéshuǐ nóngyè yǔ chǎnyè jiégòu tiáoshì.",
    "Water transfers ease urgent drought, yet lasting stability needs water-smart farming.",
    "燃眉之急 idiom.",
    "Environment"
  ],
  [
    "zh-b2-119",
    "评书艺人仅凭一把折扇与一块醒木，便能在方寸茶桌间令千军万马与市井百态呼之欲出。",
    "呼之欲出",
    "Píngshū yìrén jǐn píng yì bǎ zhéshàn yǔ yí kuài xǐngmù, biàn néng zài fāngcùn cházhuō jiān lìng qiānjūnwànmǎ yǔ shìjǐng bǎitài hūzhīyùchū.",
    "With just fan and gavel, a storyteller conjures armies and street life vividly across a tea table.",
    "呼之欲出 idiom.",
    "Culture"
  ],
  [
    "zh-b2-120",
    "唯有建立独立、可追溯的数据治理档案，医院才能在保障患者隐私的前提下推进多中心医学研究。",
    "可追溯",
    "Wéiyǒu jiànlì dúlì, kě zhuīsù de shùjù zhìlǐ dàng’àn, yīyuàn cái néng zài bǎozhàng huànzhě yǐnsī de qiántí xià tuījìn duō zhōngxīn yīxué yánjiū.",
    "Auditable data governance lets hospitals run multicenter trials while protecting privacy.",
    "追溯 = trace back.",
    "Medicine"
  ],
  [
    "zh-b2-121",
    "他在国际论坛上呼吁，面对海洋微塑料污染这类无国界公害，任何单边行动都无异于杯水车薪。",
    "杯水车薪",
    "Tā zài guójì lùntán shàng hūyù, miànduì hǎiyáng wēisùliào wūrǎn zhè lèi wú guójiè gōnghài, rènhé dānbiān xíngdòng dōu wúyì yú bēishuǐchēxīn.",
    "Against borderless microplastic pollution, unilateral fixes are a drop in the bucket.",
    "杯水车薪 idiom.",
    "Climate"
  ],
  [
    "zh-b2-122",
    "这本哲学普及读物避开了晦涩术语的堆砌，转而借用日常两难抉择引导读者检视自己的道德直觉。",
    "晦涩",
    "Zhè běn zhéxué pǔjí dúwù bìkāi le huìsè shùyǔ de duīqì, zhuǎn’ér jièyòng rìcháng liǎngnán juézé yǐndǎo dúzhě jiǎnshì zìjǐ de dàodé zhíjué.",
    "Skipping dense jargon, the primer uses everyday dilemmas to probe moral intuition.",
    "晦涩 = obscure/abstruse.",
    "Philosophy"
  ],
  [
    "zh-b2-123",
    "随着柔性电子与生物相容材料突破瓶颈，无创连续健康监测贴片正逐步从实验室走向临床日常。",
    "生物相容",
    "Suízhe róuxìng diànzǐ yǔ shēngwù xiāngróng cáiliào tūpò píngjǐng, wúchuāng liánxù jiànkāng jiāncè tiēpiàn zhèng zhúbù cóng shíyànshì zǒuxiàng línchuáng rìcháng.",
    "Flexible, biocompatible patches are moving continuous noninvasive monitoring into clinics.",
    "无创 = noninvasive.",
    "Medicine"
  ],
  [
    "zh-b2-124",
    "在组织变革初期，透明地阐明“为什么不能维持现状”，往往比匆忙颁布新架构图更能赢得基层支持。",
    "维持现状",
    "Zài zǔzhī biàngé chūqī, tòumíng de chǎnmíng “wèishénme bù néng wéichí xiànzhuàng”, wǎngwǎng bǐ cōngmáng bānbù xīn jiàgòutú gèng néng yíngdé jīcéng zhīchí.",
    "Clarifying why the status quo fails wins more buy-in than unveiling a glossy org chart.",
    "阐明 = articulate clearly.",
    "Management"
  ],
  [
    "zh-b2-125",
    "这座港口古城保存着宋元时期的石桥、番市遗址与妈祖庙，清晰勾勒出海上丝绸之路的繁华往昔。",
    "番市",
    "Zhè zuò gǎngkǒu gǔchéng bǎocún zhe Sòng Yuán shíqī de shíqiáo, fānshì yízhǐ yǔ Māzǔmiào, qīngxī gōulè chū hǎishàng Sīchóu zhī Lù de fánhuá wǎngxī.",
    "Stone bridges, foreign-quarter ruins, and Mazu temples trace the maritime Silk Road’s heyday.",
    "往昔 = bygone days.",
    "History"
  ],
  [
    "zh-b2-126",
    "很多表面上看似“沟通不畅”的跨团队冲突，拨开表层后其实根源于相互冲突的绩效考核目标。",
    "拨开表层",
    "Hěn duō biǎomiàn shàng kànsì “gōutōng bù chàng” de kuà tuánduì chōngtū, bōkāi biǎocéng hòu qíshí gēnyuán yú xiānghù chōngtū de jìxiào kǎohé mùbiāo.",
    "Strip away surface “communication issues” and most cross-team friction is clashing KPIs.",
    "根源于 = rooted in.",
    "Management"
  ],
  [
    "zh-b2-127",
    "为了提升能源系统的消纳弹性，电网调度正加速引入抽水蓄能与分布式电化学储能电站协同运行。",
    "消纳弹性",
    "Wèile tíshēng néngyuán xìtǒng de xiāonà tánxìng, diànwǎng diàodù zhèng jiāsù yǐnrù chōushuǐ xùnéng yǔ fēnbùshì diànhuàxué chǔnéng diànzhàn xiétóng yùnxíng.",
    "Grid operators pair pumped hydro with distributed batteries to absorb volatile renewables.",
    "协同 = coordinate.",
    "Energy"
  ],
  [
    "zh-b2-128",
    "他在书评中尖锐地指出，将一切人生困境都简化为“不够自律”，是一种既偷懒又缺乏同情心的叙事。",
    "叙事",
    "Tā zài shūpíng zhōng jiānruì de zhǐchū, jiāng yíqiè rénshēng kùnjìng dōu jiǎnhuà wèi “búgòu zìlǜ”, shì yì zhǒng jì tōulǎn yòu quēfá tóngqíngxīn de xùshì.",
    "Blaming every setback on weak willpower is a lazy narrative lacking empathy.",
    "尖锐 = incisive.",
    "Media"
  ],
  [
    "zh-b2-129",
    "当城市夜空逐渐被人工眩光吞没，建立暗夜保护区不仅为天文观测留出窗口，也守护了夜行生物节律。",
    "暗夜保护区",
    "Dāng chéngshì yèkōng zhújiàn bèi réngōng xuànguāng tūnmò, jiànlì ànyè bǎohùqū bùjǐn wèi tiānwén guāncè liúchū chuāngkǒu, yě shǒuhù le yèxíng shēngwù jiélǜ.",
    "Dark-sky reserves preserve stargazing and nocturnal wildlife rhythms alike.",
    "眩光 = glare.",
    "Ecology"
  ],
  [
    "zh-b2-130",
    "在法律文本起草中，一个看似微不足道的标点或定语位置偏差，便可能引发截然相反的权责解释。",
    "微不足道",
    "Zài fǎlǜ wénběn qǐcǎo zhōng, yígè kànsì wēibùzúdào de biāodiǎn huò dìngyǔ wèizhi piānchā, biàn kěnéng yǐnfā jiérán xiāngfǎn de quánzé jiěshì.",
    "In legal drafting, one misplaced comma or modifier can invert rights and duties.",
    "微不足道 idiom.",
    "Law"
  ],
  [
    "zh-b2-131",
    "这位纪录片配乐师坚持深入草原采风数月，将风声、马蹄与古老长调无缝织入极简管弦乐声场。",
    "采风",
    "Zhè wèi jìlùpiàn pèiyuèshī jiānchí shēnrù cǎoyuán cǎifēng shù yuè, jiāng fēngshēng, mǎtí yǔ gǔlǎo chángdiào wúfèng zhīrù jíjiǎn guǎnxiányuè shēngchǎng.",
    "Spending months recording on the steppe, he wove wind and long-song into spare strings.",
    "采风 = collect folk motifs.",
    "Music"
  ],
  [
    "zh-b2-132",
    "倘若企业仅凭过往口碑吃老本而不持续洞察新一代审美迁徙，再响亮的招牌也会悄然褪色。",
    "吃老本",
    "Tǎngruò qǐyè jǐn píng guòwǎng kǒubēi chī lǎoběn ér bù chíxù dòngchá xīn yídài shěnměi qiānxǐ, zài xiǎngliàng de zhāopái yě huì qiǎorán tuìsè.",
    "Resting on past laurels while missing shifting tastes fades even iconic brands.",
    "吃老本 idiom.",
    "Business"
  ],
  [
    "zh-b2-133",
    "在跨学科科研团队里，能够充当“概念译者”把不同专业行话相互转译的成员，往往是最稀缺的资产。",
    "概念译者",
    "Zài kuà xuékē kēyán tuánduì lǐ, nénggòu chōngdāng “gàiniàn yìzhě” bǎ bùtóng zhuānyè hánghuà xiānghù zhuǎnyì de chéngyuán, wǎngwǎng shì zuì xīquē de zīchǎn.",
    "Concept translators who bridge specialists’ jargon are a team’s scarcest asset.",
    "行话 = shop talk.",
    "Academia"
  ],
  [
    "zh-b2-134",
    "随着老年慢病共病比例攀升，单病种指南已难以完全覆盖复杂病例，亟需全科统筹与精准用药评估。",
    "共病",
    "Suízhe lǎonián mànbìng gòngbìng bǐlì pānshēng, dān bìngzhǒng zhǐnán yǐ nányǐ wánquán fùgài fùzá bìnglì, jídài quánkē tǒngchóu yǔ jīngzhǔn yòngyào pínggū.",
    "Rising multimorbidity outstrips single-disease guidelines, demanding coordinated primary care.",
    "全科 = general practice.",
    "Medicine"
  ],
  [
    "zh-b2-135",
    "这件宋代木构大殿虽经数次地震洗礼却屹立不倒，全赖斗拱榫卯体系所蕴含的柔性耗能智慧。",
    "斗拱榫卯",
    "Zhè jiàn Sòngdài mùgòu dàdiàn suī jīng shù cì dìzhèn xǐlǐ què yìlì bùdǎo, quánlài dǒugǒng sǔnmǎo tǐxì suǒ yùnhán de róuxìng hàonéng zhìhuì.",
    "A Song timber hall survived quakes thanks to interlocking bracket sets absorbing energy.",
    "屹立不倒 idiom.",
    "Architecture"
  ],
  [
    "zh-b2-136",
    "真正有力量的道歉从不包含“但是”二字，它坦然承担全部责任，并以可验证的补救行动兑现诚意。",
    "兑现",
    "Zhēnzhèng yǒu lìliàng de dàoqiàn cóng bù bāohán “dànshì” èr zì, tā tǎnrán chéngdān quánbù zérèn, bìng yǐ kě yànzhèng de bǔjiù xíngdòng duìxiàn chéngyì.",
    "Real apologies skip “but,” own full responsibility, and prove sincerity through action.",
    "兑现 = fulfill/honor.",
    "Social"
  ],
  [
    "zh-b2-137",
    "在评估一项公共基建投资时，若只计算账面回收期而忽略其数十年间的外部正效益，往往会严重低估其价值。",
    "外部正效益",
    "Zài pínggū yí xiàng gōnggòng jījiàn tóuzī shí, ruò zhǐ jìsuàn zhàngmiàn huíshōuqī ér hūlüè qí shùshí nián jiān de wàibù zhèng xiàoyì, wǎngwǎng huì yánzhòng dīgū qí jiàzhí.",
    "Judging public infrastructure by short payback ignores decades of positive spillover.",
    "账面 = on-paper.",
    "Economy"
  ],
  [
    "zh-b2-138",
    "这位女诗人擅长捕捉都市边缘那些被匆忙人群略过的声响——凌晨洒水车、空旷天桥与迟归的脚步声。",
    "略过",
    "Zhè wèi nǚ shīrén shàncháng bǔzhuō dūshì biānyuán nàxiē bèi cōngmáng rénqún lüèguò de shēngxiǎng — língchén sǎshuǐchē, kōngkuàng tiānqiáo yǔ chíguī de jiǎobùshēng.",
    "Her poems catch city sounds rushed crowds miss: pre-dawn street sweepers and late footsteps.",
    "空旷 = spacious/empty.",
    "Literature"
  ],
  [
    "zh-b2-139",
    "面对全球供应链的绿色准入门槛，中小企业亟需低成本、易落地的碳足迹核算工具与辅导体系。",
    "碳足迹",
    "Miànduì quánqiú gōngyìngliàn de lǜsè zhǔnrù ménkǎn, zhōngxiǎo qǐyè jídài dī chéngběn, yì luòdì de tànzújì hésuàn gōngjù yǔ fǔdǎo tǐxì.",
    "As green trade rules tighten, SMEs urgently need practical carbon-footprint tools.",
    "门槛 = threshold.",
    "Climate"
  ],
  [
    "zh-b2-140",
    "从演进视角来看，制度韧性并不源于刚性防御，而源于能够在外部冲击中持续学习与自我修正的弹性。",
    "自我修正",
    "Cóng yǎnjìn shìjiǎo lái kàn, zhìdù rènxìng bìng bù yuánzì gāngxìng fángyù, ér yuánzì nénggòu zài wàibù chōngjī zhōng chíxù xuéxí yǔ zìwǒ xiūzhèng de tánxìng.",
    "Resilient institutions bend, learn, and self-correct under shock instead of staying brittle.",
    "刚性 = rigid.",
    "Policy"
  ],
  [
    "zh-b2-141",
    "我们在设计用户隐私协议时摒弃了长达数万字的法律黑话，改用清晰图表逐项告知数据去向与留存期限。",
    "法律黑话",
    "Wǒmen zài shèjì yònghù yǐnsī xiéyì shí bìngqì le chángdá shùwàn zì de fǎlǜ hēihuà, gǎiyòng qīngxī túbiǎo zhúxiàng gàozhī shùjù qùxiàng yǔ liúcún qīxiàn.",
    "Replacing legalese walls with plain charts shows where user data goes and how long it stays.",
    "留存 = retention.",
    "Tech"
  ],
  [
    "zh-b2-142",
    "这场跨界论坛达成了一项难得的共识：技术加速越快，教育越应当加倍守护深度阅读与独立思辨能力。",
    "独立思辨",
    "Zhè chǎng kuàjiè lùntán dáchéng le yí xiàng nándé de gòngshí: jìshù jiāsù yuè kuài, jiàoyù yuè yīngdāng jiābèi shǒuhù shēndù yuèdú yǔ dúlì sībiàn nénglì.",
    "Faster tech only raises the value of deep reading and independent critical thought.",
    "思辨 = critical inquiry.",
    "Education"
  ],
  [
    "zh-b2-143",
    "他在临终关怀病房里做了十年志愿者，深知在无法挽留生命时，安详倾听本身便是莫大的慰藉。",
    "慰藉",
    "Tā zài línzhōng guānhuái bìngfáng lǐ zuò le shí nián zhìyuànzhě, shēnzhī zài wúfǎ wǎnliú shēngmìng shí, ānxiáng qīngtīng běnshēn biàn shì mòdà de wèijiè.",
    "Ten years in hospice taught him that quiet listening itself offers deep solace.",
    "慰藉 = consolation.",
    "Society"
  ],
  [
    "zh-b2-144",
    "在竞争激烈的学术出版界，预印本平台虽加快了知识传播节奏，却也对同行的快速鉴伪能力提出更高要求。",
    "预印本",
    "Zài jìngzhēng jīliè de xuéshù chūbǎnjiè, yùyìnběn píngtái suī jiākuài le zhīshi chuánbō jiézòu, què yě duì tóngháng de kuàisù jiànwěi nénglì tíchū gèng gāo yāoqiú.",
    "Preprint servers speed scientific sharing while asking peers for sharper, faster scrutiny.",
    "鉴伪 = spot errors/fakes.",
    "Academia"
  ],
  [
    "zh-b2-145",
    "这座古老山城借由步道电梯与悬挑观景台，巧妙化解了高差带来的出行障碍，赋予街巷全新的慢行活力。",
    "悬挑",
    "Zhè zuò gǔlǎo shānchéng jièyóu bùdào diàntī yǔ xuántiāo guānjǐngtái, qiǎomiào huàjiě le gāochā dàilái de chūxíng zhàng’ài, fùyǔ jiēxiàng quánxīn de mànxíng huólì.",
    "Public elevators and cantilevered lookouts eased steep slopes and revived street life.",
    "赋予 = endow.",
    "Urbanism"
  ],
  [
    "zh-b2-146",
    "当全球资本市场波动加剧，保持充足的现金流冗余往往比追求纸面上的最高收益率更能护航企业穿越寒冬。",
    "穿越寒冬",
    "Dāng quánqiú zīběn shìchǎng bōdòng jiājù, bǎochí chōngzú de xiànjīnliú rǒngyú wǎngwǎng bǐ zhuīqiú zhǐmiàn shàng de zuìgāo shōuyìlǜ gèng néng hùháng qǐyè chuānyuè hándōng.",
    "When markets turn rough, cash buffers steer firms through winter better than peak paper yield.",
    "护航 = escort safely.",
    "Finance"
  ],
  [
    "zh-b2-147",
    "这位文物修复师以细如发丝的竹刀逐层剥离劣化胶层，耗时两年方令一幅清代绢本花卉重现旧日光彩。",
    "劣化",
    "Zhè wèi wénwù xiūfùshī yǐ xì rú fāsī de zhúdāo zhúcéng bōlí lièhuà jiāocéng, hàoshí liǎng nián fāng lìng yì fú Qīngdài juànběn huāhuì chóngxiàn jiùrì guāngcǎi.",
    "A hair-thin bamboo knife and two years’ care revived a Qing silk painting’s luster.",
    "绢本 = silk-mounted.",
    "Art"
  ],
  [
    "zh-b2-148",
    "许多看似偶然的重大突破，回过头看都源自研究者在无人喝彩的角落里默默守住了长期积累。",
    "无人喝彩",
    "Xǔduō kànsì ǒurán de zhòngdà tūpò, huíguò tóu kàn dōu yuánzì yánjiūzhě zài wúrén hècǎi de jiǎoluò lǐ mòmò shǒuzhù le chángqī jīlěi.",
    "In hindsight, “lucky” breakthroughs grow from quiet work done long before applause arrived.",
    "喝彩 = applaud.",
    "Science"
  ],
  [
    "zh-b2-149",
    "倘若一个社会只歌颂巅峰胜利而缺乏体面失败的缓冲垫，年轻人便很难敢于投身真正的原创探索。",
    "缓冲垫",
    "Tǎngruò yígè shèhuì zhǐ gēsòng diānfēng shènglì ér quēfá tǐmiàn shībài de huǎnchōngdiàn, niánqīngrén biàn hěn nán gǎnyú tóushēn zhēnzhèng de yuánchuàng tànsuǒ.",
    "Societies that glorify wins without soft landings for honest failure deter bold exploration.",
    "体面 = dignified.",
    "Society"
  ],
  [
    "zh-b2-150",
    "归根结底，语言学习最迷人的回报并非考级证书，而是用另一种思维框架重新感知世界万物的能力。",
    "归根结底",
    "Guīgēnjiédǐ, yǔyán xuéxí zuì mírén de huíbào bìng fēi kǎojí zhèngshū, érshì yòng lìng yì zhǒng sīwéi kuàngjià chóngxīn gǎnzhī shìjiè wànwù de nénglì.",
    "In the end, language learning’s truest gift is sensing the world through a fresh mental frame.",
    "归根结底 idiom.",
    "Study"
  ],
  [
    "zh-b2-151",
    "这份行业报告提醒投资人，切勿把周期性顺风误认为企业自身的永久性竞争壁垒。",
    "周期性顺风",
    "Zhè fèn hángyè bàogào tíxǐng tóuzīrén, qièwù bǎ zhōuqīxìng shùnfēng wùrèn wéi qǐyè zìshēn de yǒngjiǔxìng jìngzhēng bìlěi.",
    "Do not mistake a cyclical tailwind for a durable competitive moat.",
    "切勿 = do not.",
    "Finance"
  ],
  [
    "zh-b2-152",
    "通过在社区图书馆增设深夜自习室，这座城市为备考青年与夜归读者留出了一盏温暖灯火。",
    "夜归",
    "Tōngguò zài shèqū túshūguǎn zēngshè shēnyè zìxíshì, zhè zuò chéngshì wèi bèikǎo qīngnián yǔ yèguī dúzhě liúchū le yì zhǎn wēnnuǎn dēnghuǒ.",
    "Adding late-night reading rooms gave students and night owls a warm refuge.",
    "备考 = prep for exams.",
    "City"
  ],
  [
    "zh-b2-153",
    "唯有将生态保护的隐性价值纳入地方政绩核算，绿水青山才可能真正赢得制度层面的长久护航。",
    "核算",
    "Wéiyǒu jiāng shēngtài bǎohù de yǐnxìng jiàzhí nàrù dìfāng zhèngjì hésuàn, lǜshuǐ qīngshān cái kěnéng zhēnzhèng yíngdé zhìdù céngmiàn de chángjiǔ hùháng.",
    "Counting ecology in performance metrics secures lasting protection.",
    "绿水青山.",
    "Policy"
  ],
  [
    "zh-b2-154",
    "他善于在喧哗的会议尾声用两句话精准复述双方核心分歧，使僵局得以在瞬间化繁为简。",
    "化繁为简",
    "Tā shànyú zài xuānhuá de huìyì wěishēng yòng liǎng jù huà jīngzhǔn fùshù shuāngfāng héxīn fēnqí, shǐ jiāngjú déyǐ zài shùnjiān huàfánwéijiǎn.",
    "Two crisp lines restating the core split dissolve loud meeting stalemates.",
    "化繁为简 idiom.",
    "Management"
  ],
  [
    "zh-b2-155",
    "在数字时代，真正稀缺的从来不是信息供给，而是筛选真伪并保持长期专注的认知带宽。",
    "认知带宽",
    "Zài shùzì shídài, zhēnzhèng xīquē de cónglái búshì xìnxī gōngjǐ, érshì shāixuǎn zhēnwěi bìng bǎochí chángqī zhuānzhù de rènzhī dàikuān.",
    "Information abounds; attention and discernment are the scarce bandwidth.",
    "带宽 = bandwidth.",
    "Tech"
  ],
  [
    "zh-b2-156",
    "这场跨城水灾警示我们，防洪预案不能仅依赖历史极值，而须为气候新常态预留更大弹性。",
    "历史极值",
    "Zhè chǎng kuàchéng shuǐzāi jǐngshì wǒmen, fánghóng yù’àn bùnéng jǐn yīlài lìshǐ jízhí, ér xū wèi qìhòu xīn chángtài yùliú gèng dà tánxìng.",
    "Flood plans can no longer stop at past peaks; climate swings demand wider margins.",
    "警示 = warn/alert.",
    "Climate"
  ],
  [
    "zh-b2-157",
    "她在访谈中坦言，写作最艰难的环节往往不是构思情节，而是删掉那些虽华丽却偏离核心的段落。",
    "偏离",
    "Tā zài fǎngtán zhōng tǎnyán, xiězuò zuì jiānnán de huánjié wǎngwǎng búshì gòusī qíngjié, érshì shāndiào nàxiē suī huálì què piānlí héxīn de duànluò.",
    "The hardest part of writing is cutting lovely lines that drift off-core.",
    "构思 = plot/conceive.",
    "Literature"
  ],
  [
    "zh-b2-158",
    "随着远程诊疗与电子处方打通闭环，慢病患者再也无需每月清晨排长队只为续开常规药物。",
    "打通闭环",
    "Suízhe yuǎnchéng zhěnliáo yǔ diànzǐ chǔfāng dǎtōng bìhuán, mànbìng huànzhě zài yě wúxū měiyuè qīngchén pái chángduì zhǐwèi xùkāi chángguī yàowù.",
    "Telehealth plus e-prescriptions freed chronic-care patients from dawn clinic lines.",
    "闭环 = closed loop.",
    "Medicine"
  ],
  [
    "zh-b2-159",
    "这座港口之所以能吸引跨国航运巨头驻留，关键在于其高效通关与高度可预期的法治营商环境。",
    "可预期",
    "Zhè zuò gǎngkǒu zhī suǒyǐ néng xīyǐn kuàguó hángyùn jùtóu zhùliú, guānjiàn zàiyú qí gāoxiào tōngguān yǔ gāodù kě yùqī de fǎzhì yíngshāng huánjìng.",
    "Swift customs and predictable rule of law draw global shipping giants.",
    "通关 = clear customs.",
    "Economy"
  ],
  [
    "zh-b2-160",
    "在团队遭遇重大挫折时，公开复盘自身误判的领导者往往比试图粉饰太平者更容易重聚人心。",
    "粉饰太平",
    "Zài tuánduì zāoyù zhòngdà cuòzhé shí, gōngkāi fùpán zìshēn wùpàn de lǐngdǎozhě wǎngwǎng bǐ shìtú fěnshì tàipíng zhě gèng róngyì chóngjù rénxīn.",
    "Owning mistakes publicly unites a shaken team far better than spin.",
    "粉饰太平 idiom.",
    "Management"
  ],
  [
    "zh-b2-161",
    "很多看似突发的信用危机，早在前两年报表应收账款异常拉长时便已悄悄埋下了伏笔。",
    "伏笔",
    "Hěn duō kànsì tūfā de xìnyòng wēijī, zǎo zài qián liǎng nián bàobiǎo yīngshōu zhàngkuǎn yìcháng lācháng shí biàn yǐ qiāoqiāo máixià le fúbǐ.",
    "“Sudden” credit crunches were often foreshadowed years earlier in rising receivables.",
    "伏笔 = foreshadowing.",
    "Finance"
  ],
  [
    "zh-b2-162",
    "通过引入社区协商议事机制，街道成功在停车位扩建与古树保护之间找到了居民普遍认可的折中方案。",
    "折中方案",
    "Tōngguò yǐnrù shèqū xiéshāng yìshì jīzhì, jiēdào chénggōng zài tíngchēwèi kuòjiàn yǔ gǔshù bǎohù zhījiān zhǎodào le jūmín pǔbiàn rènkě de zhézhōng fāng’àn.",
    "Neighborhood dialogue yielded a compromise balancing parking and heritage trees.",
    "折中 = compromise.",
    "Urbanism"
  ],
  [
    "zh-b2-163",
    "当人工智能介入艺术创作，著作权法亟需重新界定“独创性表达”与“工具辅助”之间的清晰边界。",
    "独创性",
    "Dāng réngōng zhìnéng jièrù yìshù chuàngzuò, zhùzuòquánfǎ jídài chóngxīn jièdìng “dúchuàngxìng biǎodá” yǔ “gōngjù fǔzhù” zhījiān de qīngxī biānjiè.",
    "AI art forces copyright law to redraw the line between originality and tool use.",
    "界定 = define.",
    "Law"
  ],
  [
    "zh-b2-164",
    "这位气候学家用通俗的类比指出，大气层就像一条正在不断加厚的棉被，悄悄锁住了本该散逸的热量。",
    "散逸",
    "Zhè wèi qìhòu xuéjiā yòng tōngsú de lèibǐ zhǐchū, dàqìcéng jiù xiàng yì tiáo zhèngzài bùduàn jiāhòu de miánbèi, qiǎorán suǒzhù le běn gāi sànyì de rèliàng.",
    "Like a thickening quilt, the atmosphere quietly traps heat meant to radiate away.",
    "类比 = analogy.",
    "Climate"
  ],
  [
    "zh-b2-165",
    "他在学术演讲中刻意避开了宏大叙事，转而以三份乡村小学借书记录还原了教育变革的真实肌理。",
    "肌理",
    "Tā zài xuéshù yǎnjiǎng zhōng kèyì bìkāi le hóngdà xùshì, zhuǎn’ér yǐ sān fèn xiāngcūn xiǎoxué jièshū jìlù huányuán le jiàoyù biàngé de zhēnshí jīlǐ.",
    "Three rural library ledgers captured educational change more vividly than grand theory.",
    "肌理 = texture.",
    "Education"
  ],
  [
    "zh-b2-166",
    "若想摆脱“低价内卷”的泥潭，制造业企业必须在材料研发、工艺稳定性与品牌溢价上构筑真功夫。",
    "品牌溢价",
    "Ruò xiǎng bǎituō “dījià nèijuǎn” de nítán, zhìzàoyè qǐyè bìxū zài cáiliào yánfā, gōngyì wěndìngxìng yǔ pǐnpái yìjià shàng gòuzhù zhēngōngfu.",
    "Escaping price-war quicksand takes materials R&D, reliability, and brand equity.",
    "泥潭 = quagmire.",
    "Economy"
  ],
  [
    "zh-b2-167",
    "每一次重大公共卫生事件过后，真正长久的改善并非来自应急口号，而是扎实的基层医疗与监测网络。",
    "应急",
    "Měi yí cì zhòngdà gōnggòng wèishēng shìjiàn guòhòu, zhēnzhèng chángjiǔ de gǎishàn bìng fēi láizì yìngjí kǒuhào, érshì zhāshí de jīcéng yīliáo yǔ jiāncè wǎngluò.",
    "Lasting health security rests on primary care and surveillance, not slogans.",
    "扎实 = solid.",
    "Medicine"
  ],
  [
    "zh-b2-168",
    "这座古老书院虽历经数次重建，却依然保留着讲学、藏书与刻版三位一体的传统治学气象。",
    "三位一体",
    "Zhè zuò gǔlǎo shūyuàn suī lìjīng shù cì chóngjiàn, què yīrán bǎoliú zhe jiǎngxué, cángshū yǔ kèbǎn sānwèiyìtǐ de chuántǒng zhìxué qìxiàng.",
    "Rebuilt often, the academy still blends lecturing, library, and woodblock printing.",
    "气象 = ethos/spirit.",
    "History"
  ],
  [
    "zh-b2-169",
    "在快节奏的资本市场里，敢于向股东坦陈短期业绩承压却坚持投入研发的掌门人尤为罕见。",
    "承压",
    "Zài kuài jiézòu de zīběn shìchǎng lǐ, gǎnyú xiàng gǔdōng tǎnchén duǎnqī yèjì chéngyā què jiānchí tóurù yánfā de zhǎngménrén yóuwéi hǎnjiàn.",
    "CEOs who admit short-term margin pressure while backing R&D are rare.",
    "坦陈 = state frankly.",
    "Finance"
  ],
  [
    "zh-b2-170",
    "这位雕塑家喜欢让青铜表面保留铸造时的细微砂眼，认为这些不完美痕迹恰是手工作品的呼吸感。",
    "呼吸感",
    "Zhè wèi diāosùjiā xǐhuan ràng qīngtóng biǎomiàn bǎoliú zhùzào shí de xìwēi shāyǎn, rènwéi zhèxiē bù wánměi hénjì qià shì shǒugōng zuòpǐn de hūxīgǎn.",
    "Keeping tiny casting pits lets bronze sculptures breathe with handmade life.",
    "砂眼 = pitting.",
    "Art"
  ],
  [
    "zh-b2-171",
    "随着跨国远程团队日益普遍，书面决策日志正取代口头会议纪要，成为维系组织记忆的核心中枢。",
    "组织记忆",
    "Suízhe kuàguó yuǎnchéng tuánduì rìyì pǔbiàn, shūmiàn juécè rìzhì zhèng qǔdài kǒutóu huìyì jìyào, chéngwéi wéixì zǔzhī jìyì de héxīn zhōngshū.",
    "Written decision logs replace hallway chatter as a distributed team’s memory.",
    "中枢 = hub.",
    "Work"
  ],
  [
    "zh-b2-172",
    "在评判一项前沿科技是否成熟时，不仅要看实验室峰值表现，更要审视极端边界条件下的失效模式。",
    "失效模式",
    "Zài píngpàn yí xiàng qiányán kējì shìfǒu chéngshú shí, bùjǐn yào kàn shíyànshì fēngzhí biǎoxiàn, gèng yào shěnshì jíduān biānjiè tiáojiàn xià de shīxiào móshì.",
    "Maturity shows not in lab peak demos, but in how tech fails at the edges.",
    "峰值 = peak.",
    "Engineering"
  ],
  [
    "zh-b2-173",
    "为了保护古老方言不被急速抹平，年轻学者联合当地老人录制了上千小时的生活口语与童谣档案。",
    "抹平",
    "Wèile bǎohù gǔlǎo fāngyán bú bèi jísù mǒpíng, niánqīng xuézhě liánhé dāngdì lǎorén lùzhì le shàngqiān xiǎoshí de shēnghuó kǒuyǔ yǔ tóngyáo dàng’àn.",
    "Young linguists archived a thousand hours of elders’ speech to keep dialects alive.",
    "童谣 = nursery rhymes.",
    "Linguistics"
  ],
  [
    "zh-b2-174",
    "过度包装的营销话术或许能制造一时轰动，但复购率与口碑留存才是检验产品价值的唯一试金石。",
    "试金石",
    "Guòdù bāozhuāng de yíngxiāo huàshù huòxǔ néng zhìzào yìshí hōngdòng, dàn fùgòulǜ yǔ kǒubēi liúcún cái shì jiǎnyàn chǎnpǐn jiàzhí de wéiyī shìjīnshí.",
    "Flashy hype buys attention; repeat buyers are the true litmus test.",
    "试金石 = touchstone.",
    "Business"
  ],
  [
    "zh-b2-175",
    "面对城市内涝与高温热浪的复合灾害风险，单一工程措施已显捉襟见肘，亟需韧性规划协同发力。",
    "捉襟见肘",
    "Miànduì chéngshì nèilào yǔ gāowēn rèlang de fùhé zāihài fēngxiǎn, dānyī gōngchéng cuòshī yǐ xiǎn zhuōjīnjiànzhǒu, jídài rènxìng guīhuà xiétóng fālì.",
    "Against compound flood-and-heat risks, single-fix engineering stretches thin.",
    "捉襟见肘 idiom.",
    "Urbanism"
  ],
  [
    "zh-b2-176",
    "他在辩论中提醒听众，不要轻易用今天的道德标尺去全盘否定历史人物在特定语境下的艰难抉择。",
    "语境",
    "Tā zài biànlùn zhōng tíxǐng tīngzhòng, búyào qīngyì yòng jīntiān de dàodé biāochǐ qù quánpán fǒudìng lìshǐ rénwù zài tèdìng yǔjìng xià de jiānnán juézé.",
    "Do not judge past figures’ hard choices blindly through today’s lens.",
    "标尺 = yardstick.",
    "History"
  ],
  [
    "zh-b2-177",
    "这家百年中药铺不仅保留了手工炮制古法，还引入了现代化质谱检测以确保每批药材的安全纯度。",
    "古法",
    "Zhè jiā bǎinián zhōngyàopù bùjǐn bǎoliú le shǒugōng pàozhì gǔfǎ, hái yǐnrù le xiàndàihuà zhìpǔ jiǎncè yǐ quèbǎo měi pī yàocái de ānquán chúndù.",
    "Traditional herbal preparation meets mass-spectrometry purity checks here.",
    "纯度 = purity.",
    "Medicine"
  ],
  [
    "zh-b2-178",
    "若缺乏清晰的角色授权，创始人亲力亲为的勤奋反而会沦为阻碍整个管理梯队成长的隐形天花板。",
    "隐形天花板",
    "Ruò quēfá qīngxī de juésè shòuquán, chuàngshǐrén qīnlìqīnwéi de qínfèn fǎn’ér huì lúnwéi zǔ’ài zhěnggè guǎnlǐ tīduì chéngzhǎng de yǐnxíng tiānhuābǎn.",
    "Without delegation, a founder’s hustle becomes the ceiling blocking team growth.",
    "亲力亲为 idiom.",
    "Management"
  ],
  [
    "zh-b2-179",
    "这本海洋生态图鉴以极度克制的文字配以精密手绘，唤起了公众对深海热液生态系统的新奇敬畏。",
    "敬畏",
    "Zhè běn hǎiyáng shēngtài tújiàn yǐ jídù kèzhì de wénzì pèiyǐ jīngmì shǒuhuì, huànqǐ le gōngzhòng duì shēnhǎi rèyè shēngtài xìtǒng de xīnqí jìngwèi.",
    "Spare prose and fine drawings stir awe for deep-sea hydrothermal ecosystems.",
    "图鉴 = illustrated atlas.",
    "Ecology"
  ],
  [
    "zh-b2-180",
    "当消费观念从炫耀符号转向内在舒适，耐用、可修缮且经久耐看的器物正重新赢得市场青睐。",
    "青睐",
    "Dāng xiāofèi guānniàn cóng xuànyào fúhào zhuǎnxiàng nèizài shūshì, nàiyòng, kě xiūshàn qiě jīngjiǔ nàikàn de qìwù zhèng chóngxīn yíngdé shìchǎng qīnglài.",
    "As buyers trade status symbols for comfort, repairable durable goods return.",
    "青睐 = favor.",
    "Lifestyle"
  ],
  [
    "zh-b2-181",
    "他在评析当代小说时感叹，信息过载时代最稀缺的不是奇观异景，而是直抵人心的缓慢与凝视。",
    "凝视",
    "Tā zài píngxī dāngdài xiǎoshuō shí gǎntàn, xìnxī guòzǎi shídài zuì xīquē de búshì qíguān yìjǐng, érshì zhídǐ rénxīn de huǎnmàn yǔ níngshì.",
    "In overload, fiction’s rarest gift is slow, steady gaze into the heart.",
    "奇观 = spectacle.",
    "Literature"
  ],
  [
    "zh-b2-182",
    "尽管各国在气候融资分摊上仍存分歧，但清洁能源成本的指数级下滑正悄然改写能源转型的经济账。",
    "指数级",
    "Jǐnguǎn gèguó zài qìhòu róngzī fēntān shàng réng cún fēnqí, dàn qīngjié néngyuán chéngběn de zhǐshùjí xiàhuá zhèng qiǎorán gǎixiě néngyuán zhuǎnxíng de jīngjìzhàng.",
    "Despite funding disputes, plummeting clean-energy costs rewrite transition math.",
    "分摊 = share costs.",
    "Climate"
  ],
  [
    "zh-b2-183",
    "为了提升司法公信力，裁判文书的公开上网与说理透明正促使法官更加审慎地回应双方核心抗辩。",
    "抗辩",
    "Wèile tíshēng sīfǎ gōngxìnlì, cáipàn wénshū de gōngkāi shàngwǎng yǔ shuōlǐ tòumíng zhèng cùshǐ fǎguān gèngjiā shěnshèn de huíyìng shuāngfāng héxīn kàngbiàn.",
    "Publishing reasoned judgments pushes courts to address every key argument carefully.",
    "公信力 = credibility.",
    "Law"
  ],
  [
    "zh-b2-184",
    "在城市设计里，一条林荫茂密且连续不断的骑行道，比十句空洞的“绿色出行”海报更有说服力。",
    "林荫茂密",
    "Zài chéngshì shèjì lǐ, yì tiáo línyīn màomì qiě liánxù bùduàn de qíxíngdào, bǐ shí jù kōngdòng de “lǜsè chūxíng” hǎibào gèng yǒu shuōfúlì.",
    "One shaded continuous bike lane beats ten posters preaching green transit.",
    "连贯/连续.",
    "Urbanism"
  ],
  [
    "zh-b2-185",
    "面对跨世代的审美鸿沟，真正的经典作品往往能超越一时潮流，在每个时代被赋予全新的解读生命。",
    "鸿沟",
    "Miànduì kuà shìdài de shěnměi hónggōu, zhēnzhèng de jīngdiǎn zuòpǐn wǎngwǎng néng chāoyuè yìshí cháoliú, zài měi gè shídài bèi fùyǔ quánxīn de jiědú shēngmìng.",
    "True classics outlive trends, gaining fresh readings in every generation.",
    "鸿沟 = chasm.",
    "Art"
  ],
  [
    "zh-b2-186",
    "他在总结多年临床带教经验时强调，医生面对的从来不是教科书上的标准病灶，而是活生生的具体的人。",
    "病灶",
    "Tā zài zǒngjié duōnián línchuáng dàijiào jīngyàn shí qiángdiào, yīshēng miànduì de cónglái búshì jiàokēshū shàng de biāozhǔn bìngzào, érshì huóshēngshēng de jùtǐ de rén.",
    "Clinicians treat living persons, never textbook lesions.",
    "带教 = teach residents.",
    "Medicine"
  ],
  [
    "zh-b2-187",
    "倘若过度追求短期流量而忽视深度原创报道，新闻机构最终只会透支自身最珍贵的专业声誉资产。",
    "透支",
    "Tǎngruò guòdù zhuīqiú duǎnqī liúliàng ér hūshì shēndù yuánchuàng bàodào, xīnwén jīgòu zuìzhōng zhǐ huì tòuzhī zìshēn zuì zhēnguì de zhuānyè shēngyù zīchǎn.",
    "Chasing clicks at the expense of deep reporting drains a newsroom’s credibility.",
    "透支 = overdraw.",
    "Media"
  ],
  [
    "zh-b2-188",
    "随着材料科学迈入计算模拟时代，科学家得以在实验室合成前先在虚拟空间筛选数万种候选配方。",
    "候选配方",
    "Suízhe cáiliào kēxué màirù jìsuàn mónǐ shídài, kēxuéjiā déyǐ zài shíyànshì héchéng qián xiān zài xūnǐ kōngjiān shāixuǎn shùwàn zhǒng hòuxuǎn pèifāng.",
    "Computational simulation screens tens of thousands of candidate compounds before synthesis.",
    "模拟 = simulate.",
    "Science"
  ],
  [
    "zh-b2-189",
    "在合作谈判的尾声，留给对方一段体面台阶往往比穷追猛打赢得一点蝇头小利更具长远智慧。",
    "蝇头小利",
    "Zài hézuò tánpàn de wěishēng, liú gěi duìfāng yí duàn tǐmiàn táijiē wǎngwǎng bǐ qióngzhuīměngdǎ yíngdé yìdiǎn yíngtóu xiǎolì gèng jù chángyuǎn zhìhuì.",
    "Granting a graceful exit beats squeezing tiny last-minute concessions.",
    "蝇头小利 idiom.",
    "Business"
  ],
  [
    "zh-b2-190",
    "这座滨海图书馆将书架层层退台化作面海剧场，让阅读者在翻页间隙也能抬眼望见潮起潮落。",
    "退台",
    "Zhè zuò bīnhǎi túshūguǎn jiāng shūjià céngcéng tuìtái huàzuò miànhǎi jùchǎng, ràng yuèdúzhě zài fānyè jiànxì yě néng táiyǎn wàngjiàn cháoqǐ cháoluò.",
    "Terraced stacks face the sea so readers glance up from pages to watch the tide.",
    "潮起潮落.",
    "Architecture"
  ],
  [
    "zh-b2-191",
    "当我们学会用概率思维而非非黑即白的确定性看待未来，面对黑天鹅事件便会多一分冷静从容。",
    "概率思维",
    "Dāng wǒmen xuéhuì yòng gàilǜ sīwéi ér fēi fēihēijíbái de quèdìngxìng kàndài wèilái, miànduì hēitiān’é shìjiàn biàn huì duō yí fèn lěngjìng cóngróng.",
    "Thinking in probabilities rather than absolutes steadies you for black swans.",
    "黑天鹅 = black swan.",
    "Finance"
  ],
  [
    "zh-b2-192",
    "他耗时七年整理的这份地方志索引，宛如一把钥匙，为后来的研究者打开了尘封百年的民间契约宝库。",
    "尘封",
    "Tā hàoshí qī nián zhěnglǐ de zhè fèn dìfāngzhì suǒyǐn, wǎnrú yì bǎ yàoshi, wèi hòulái de yánjiūzhě dǎkāi le chénfēng bǎinián de mínjiān qìyuē bǎokù.",
    "Seven years indexing gazetteers unlocked a century of dusty local deeds.",
    "尘封 = dust-sealed.",
    "History"
  ],
  [
    "zh-b2-193",
    "真正的自律从不依赖咬牙苦熬，而在于巧妙重塑日常环境，让正确选择变成阻力最小的那条路。",
    "阻力最小",
    "Zhēnzhèng de zìlǜ cóng bù yīlài yǎoyá kǔ’áo, ér zàiyú qiǎomiào chóngsù rìcháng huánjìng, ràng zhèngquè xuǎnzé biànchéng zǔlì zuì xiǎo de nà tiáo lù.",
    "Real discipline designs environments so good habits run downhill.",
    "重塑 = reshape.",
    "Psychology"
  ],
  [
    "zh-b2-194",
    "在气候议题上，发达经济体与发展中经济体若无法就技术转让与资金机制重建互信，减排进程便难以提速。",
    "互信",
    "Zài qìhòu yìtí shàng, fādá jīngjìtǐ yǔ fāzhǎnzhōng jīngjìtǐ ruò wúfǎ jiù jìshù zhuǎnràng yǔ zījīn jīzhì chóngjiàn hùxìn, jiǎnpái jìnchéng biàn nányǐ tísù.",
    "Without renewed trust on tech transfer and finance, global decarbonization stalls.",
    "提速 = accelerate.",
    "Policy"
  ],
  [
    "zh-b2-195",
    "这位作曲家将中国五声音阶与现代复调织体相交融，创作出既具东方气韵又富当代张力的交响新作。",
    "五声音阶",
    "Zhè wèi zuòqǔjiā jiāng Zhōngguó wǔshēng yīnjiē yǔ xiàndài fùdiào zhītǐ xiāng jiāoróng, chuàngzuò chū jì jù Dōngfāng qìyùn yòu fù dāngdài zhānglì de jiāoxiǎng xīnzuò.",
    "Chinese pentatonic scales intertwine with modern counterpoint in her symphony.",
    "气韵 = poetic spirit.",
    "Music"
  ],
  [
    "zh-b2-196",
    "若想防止优质人才因倦怠流失，组织不仅须提供合理薪酬，更要创造能看见自身工作意义的舞台。",
    "薪酬",
    "Ruò xiǎng fángzhǐ yōuzhì réncái yīn juàndài liúshī, zǔzhī bùjǐn xū tígōng hélǐ xīnchóu, gèng yào chuàngzào néng kànjiàn zìshēn gōngzuò yìyì de wǔtái.",
    "Fair pay retains people briefly; visible meaning keeps great talent long-term.",
    "倦怠 = burnout.",
    "Management"
  ],
  [
    "zh-b2-197",
    "通过卫星遥感与地面传感器协同校验，环保部门得以实时锁定夜间偷排并大幅压缩应急排查盲区。",
    "遥感",
    "Tōngguò wèixīng yáogǎn yǔ dìmiàn chuángǎnqì xiétóng jiàoyàn, huánbǎo bùmén déyǐ shíshí suǒdìng yèjiān tōupái bìng dàfú yāsuō yìngjí páichá mángqū.",
    "Satellite remote sensing paired with ground sensors catches illegal night discharges.",
    "盲区 = blind spot.",
    "Environment"
  ],
  [
    "zh-b2-198",
    "他提醒年轻记者，真正有力量的调查报道永远建立在交叉核实与多方信源之上，而非单凭情绪控诉。",
    "交叉核实",
    "Tā tíxǐng niánqīng jìzhě, zhēnzhèng yǒu lìliàng de diàochá bàodào yǒngyuǎn jiànlì zài jiāochā héshí yǔ duōfāng xìnyuán zhīshàng, ér fēi dān píng qíngxù kòngsù.",
    "Strong investigative journalism rests on cross-checked sources, never outrage.",
    "信源 = news source.",
    "Media"
  ],
  [
    "zh-b2-199",
    "当全球老龄化浪潮与劳动力收缩同步到来，终身职业再培训正从个人选修课演变为国家核心基础设施。",
    "再培训",
    "Dāng quánqiú lǎolínghuà làngcháo yǔ láodònglì shōusuō tóngbù dàolái, zhōngshēn zhíyè zàipéixùn zhèng cóng gèrén xuǎnxiūkè yǎnbiàn wèi guójiā héxīn jīchǔ shèshī.",
    "As aging shrinks workforces, lifelong reskilling becomes core public infrastructure.",
    "演变 = evolve into.",
    "Policy"
  ],
  [
    "zh-b2-200",
    "纵观人类文明史，每一次语言与书写媒介的跃迁，最终都深刻重塑了人类的思维结构与记忆边界。",
    "跃迁",
    "Zòngguān rénlèi wénmíngshǐ, měi yí cì yǔyán yǔ shūxiě méijiè de yuèqiān, zuìzhōng dōu shēnkè chóngsù le rénlèi de sīwéi jiégòu yǔ jìyì biānjiè.",
    "Every leap in writing media reshapes how humanity thinks and remembers.",
    "纵观 = survey broadly.",
    "History"
  ],
  [
    "zh-b2-201",
    "这份报告剖析了低空经济从概念验证走向规模化商用仍需跨过的空域管理与噪音治理门槛。",
    "低空经济",
    "Zhè fèn bàogào pōuxī le dīkōng jīngjì cóng gàiniàn yànzhèng zǒuxiàng guīmóhuà shāngyòng réng xū kuàguò de kōngyù guǎnlǐ yǔ zàoyīn zhìlǐ ménkǎn.",
    "Scaling the low-altitude economy requires solving airspace and noise hurdles first.",
    "剖析 = dissect.",
    "Economy"
  ],
  [
    "zh-b2-202",
    "在医学影像领域，AI 辅助检出虽能显著降低漏诊率，但最终诊断签字责任仍牢牢归属临床医师。",
    "漏诊率",
    "Zài yīxué yǐngxiàng lǐngyù, AI fǔzhù jiǎnchū suī néng xiǎnzhù jiàngdī lòuzhěnlǜ, dàn zuìzhōng zhěnduàn qiānzì zérèn réng láoláo guīshǔ línchuáng yīshī.",
    "AI cuts missed findings in radiology, yet clinicians retain final sign-off duty.",
    "签字 = sign off.",
    "Medicine"
  ],
  [
    "zh-b2-203",
    "他以幽默犀利的散文针砭当代职场形式主义，却在结尾处为普通打工人保留了一份温柔体谅。",
    "形式主义",
    "Tā yǐ yōumò xīlì de sǎnwén zhēnbiān dāngdài zhíchǎng xíngshìzhǔyì, què zài jiéwěi chù wèi pǔtōng dǎgōngrén bǎoliú le yí fèn wēnróu tǐliàng.",
    "Sharp essays skewer corporate theater while sparing gentle grace for ordinary workers.",
    "针砭 = critique pointedly.",
    "Society"
  ],
  [
    "zh-b2-204",
    "随着海底考古技术迭代，沉睡数百年的外销瓷沉船正为重写全球早期贸易史提供一手物证。",
    "一手物证",
    "Suízhe hǎidǐ kǎogǔ jìshù diédài, chénshuì shùbǎinián de wàixiāocí chénchuán zhèng wèi chóngxiě quánqiú zǎoqī màoyìshǐ tígōng yìshǒu wùzhèng.",
    "Porcelain-laden shipwrecks deliver firsthand evidence rewriting early global trade.",
    "沉睡 = slumber.",
    "History"
  ],
  [
    "zh-b2-205",
    "倘若一个团队对坏消息总是报喜不报忧，真正致命的风险便会一路隐蔽膨胀直至彻底失控。",
    "报喜不报忧",
    "Tǎngruò yígè tuánduì duì huài xiāoxi zǒngshì bàoxǐ bú bàoyōu, zhēnzhèng zhìmìng de fēngxiǎn biàn huì yílù yǐnbì péngzhàng zhízhì chèdǐ shīkòng.",
    "Teams that hide bad news let fatal risks swell quietly until they explode.",
    "报喜不报忧 idiom.",
    "Management"
  ],
  [
    "zh-b2-206",
    "在城市微气候研究中，贯通河道风廊的建筑退线往往比昂贵的机械喷雾降温系统更为长效低碳。",
    "风廊",
    "Zài chéngshì wēiqìhòu yánjiū zhōng, guàntōng hédào fēngláng de jiànzhù tuìxiàn wǎngwǎng bǐ ángguì de jīxiè pēnwù jiàngwēn xìtǒng gèngwéi chángxiào dītàn.",
    "Building setbacks preserving river wind corridors cool cities cleaner than mist jets.",
    "长效 = long-lasting.",
    "Urbanism"
  ],
  [
    "zh-b2-207",
    "这位古琴演奏家认为，真正的韵味不在密不透风的炫技音符，而在两音之间那段意味深长的静默。",
    "静默",
    "Zhè wèi gǔqín yǎnzòujiā rènwéi, zhēnzhèng de yùnwèi bú zài mìbùtòufēng de xuànjì yīnfú, ér zài liǎng yīn zhījiān nà duàn yìwèishēncháng de jìngmò.",
    "Guqin mastery lives not in flashy runs, but in pregnant silence between notes.",
    "密不透风 idiom.",
    "Music"
  ],
  [
    "zh-b2-208",
    "当企业试图用同一套绩效模板套用研发与销售部门，往往会无意间窒息最具价值的探索性创新。",
    "窒息",
    "Dāng qǐyè shìtú yòng tóng yí tào jìxiào múbǎn tàoyòng yánfā yǔ xiāoshòu bùmén, wǎngwǎng huì wúyìjiān zhìxī zuì jù jiàzhí de tànsuǒxìng chuàngxīn.",
    "Forcing R&D and sales onto one rigid scorecard quietly suffocates bold invention.",
    "模板 = template.",
    "Management"
  ],
  [
    "zh-b2-209",
    "这批在冰芯中封存了数万年的微气泡，宛如一部精密的地球气候编年史，忠实记录着古大气成分。",
    "冰芯",
    "Zhè pī zài bīngxīn zhōng fēngcún le shùwàn nián de wēi qìpào, wǎnrú yí bù jīngmì de dìqiú qìhòu biānniánshǐ, zhōngshí jìlù zhe gǔ dàqì chéngfèn.",
    "Air bubbles trapped in ice cores archive ancient atmosphere like climate annals.",
    "编年史 = chronicle.",
    "Climate"
  ],
  [
    "zh-b2-210",
    "面对跨文化误读，与其急于辩解自身初衷，不如先退后一步检视对方文化语境里的潜在预设。",
    "潜在预设",
    "Miànduì kuàwénhuà wùdú, yǔqí jíyú biànjiě zìshēn chūzhōng, bùrú xiān tuìhòu yí bù jiǎnshì duìfāng wénhuà yǔjìng lǐ de qiánzài yùshè.",
    "In cultural friction, probe unspoken assumptions before rushing to defend intent.",
    "初衷 = original intent.",
    "Culture"
  ],
  [
    "zh-b2-211",
    "随着分布式能源成本骤降，过去单向输送电力的传统电网正演变为允许千家万户双向互动的智能微网。",
    "智能微网",
    "Suízhe fēnbùshì néngyuán chéngběn zhòujiàng, guòqù dānxiàng shūsòng diànlì de chuántǒng diànwǎng zhèng yǎnbiàn wèi yǔnxǔ qiānjiāwànhù shuāngxiàng hùdòng de zhìnéng wēiwǎng.",
    "One-way legacy grids are shifting into interactive two-way smart microgrids.",
    "骤降 = plunge.",
    "Energy"
  ],
  [
    "zh-b2-212",
    "在文学评论界，过度追捧即时共鸣的快餐金句，正悄悄稀释读者耐受复杂叙事与道德留白的能力。",
    "稀释",
    "Zài wénxué pínglùnjiè, guòdù zhuīpěng jíshí gòngmíng de kuàicān jīnjù, zhèng qiǎorán xīshì dúzhě nàishòu fùzá xùshì yǔ dàodé liúbái de nénglì.",
    "Chasing bite-sized aphorisms dilutes patience for complex narrative ambiguity.",
    "金句 = quotable soundbite.",
    "Literature"
  ],
  [
    "zh-b2-213",
    "这座城市将老铁路沿线的荒地改造成生态湿地公园，既拦截了暴雨径流，又织补了被割裂的社区慢行网。",
    "织补",
    "Zhè zuò chéngshì jiāng lǎo tiělù yánxiàn de huāngdì gǎizào chéng shēngtài shīdì gōngyuán, jì lánjié le bàoyǔ jìngliú, yě zhībǔ le bèi gēliè de shèqū mànxíngwǎng.",
    "A linear wetland park along old tracks captures runoff and stitches split neighborhoods.",
    "织补 = darn/stitch together.",
    "Urbanism"
  ],
  [
    "zh-b2-214",
    "在金融合规领域，形式上的勾选清单永远无法替代基于商业常识与实质风险判断的审慎审查。",
    "勾选清单",
    "Zài jīnróng héguī lǐngyù, xíngshì shàng de gōuxuǎn qīngdān yǒngyuǎn wúfǎ tìdài jīyú shāngyè chángshí yǔ shízhì fēngxiǎn pànduàn de shěnshèn shěnchá.",
    "Checkbox compliance never replaces seasoned judgment of real underlying risk.",
    "实质 = substantive.",
    "Finance"
  ],
  [
    "zh-b2-215",
    "他耗时十年编撰的方言词典不仅收录了词条音义，更细心标注了每个俚语在市井对话中的幽默分寸。",
    "俚语",
    "Tā hàoshí shí nián biānzhuàn de fāngyán cídiǎn bùjǐn shōulù le cítiáo yīnyì, gèng xìxīn biāozhù le měi gè lǐyǔ zài shìjǐng duìhuà zhōng de yōumò fēncun.",
    "A decade-long dialect dictionary records not just meanings, but sly comedic nuance.",
    "编撰 = compile.",
    "Linguistics"
  ],
  [
    "zh-b2-216",
    "从进化心理学角度看，人类的损失厌恶本能虽曾在匮乏年代护佑生存，却常在现代投资中诱发非理性恐慌。",
    "损失厌恶",
    "Cóng jìnhuà xīnlǐxué jiǎodù kàn, rénlèi de sǔnshī yànwù běnnéng suī céng zài kuìfá niándài hùyòu shēngcún, què cháng zài xiàndài tóuzī zhōng yòufā fēilǐxìng kǒnghuāng.",
    "Loss aversion shielded ancestors in scarcity yet triggers panic in modern markets.",
    "匮乏 = scarcity.",
    "Psychology"
  ],
  [
    "zh-b2-217",
    "这份环境影响评估刻意拉长了观测周期，以确保不会遗漏候鸟在罕见暖冬年份的迁徙偏移轨迹。",
    "轨迹",
    "Zhè fèn huánjìng yǐngxiǎng pínggū kèyì lācháng le guāncè zhōuqī, yǐ quèbǎo búhuì yílòu hòuniǎo zài hǎnjiàn nuǎndōng niánfèn de qiānxǐ piānyí guǐjì.",
    "Extended monitoring catches bird migration shifts during rare warm winters.",
    "遗漏 = omit.",
    "Ecology"
  ],
  [
    "zh-b2-218",
    "在组织沟通中，坦诚并不等于尖刻；真正高情商的直率往往对事严厉、对人留有尊严与回旋余地。",
    "回旋余地",
    "Zài zǔzhī gōutōng zhōng, tǎnchéng bìng bù děngyú jiānkè; zhēnzhèng gāo qíngshāng de zhíshuài wǎngwǎng duì shì yánlì, duì rén liúyǒu zūnyán yǔ huíxuán yúdì.",
    "Candor is not cruelty: be tough on the issue and generous with people’s dignity.",
    "尖刻 = biting/sharp.",
    "Management"
  ],
  [
    "zh-b2-219",
    "当技术红利逐渐趋于平缓，决定长青企业命运的往往回到最朴素的命题：你是否仍在诚实地创造价值。",
    "技术红利",
    "Dāng jìshù hónglì zhújiàn qūyú pínghuǎn, juédìng chángqīng qǐyè mìngyùn de wǎngwǎng huídào zuì pǔsù de mìngtí: nǐ shìfǒu réng zài chéngshí de chuàngzào jiàzhí.",
    "When hype dividends flatten, enduring firms return to honest value creation.",
    "朴素 = plain/fundamental.",
    "Strategy"
  ],
  [
    "zh-b2-220",
    "他在临别演讲中说，知识从来不是用来筑起傲慢高墙的砖石，而是帮我们温柔理解他者处境的窗户。",
    "傲慢",
    "Tā zài línbié yǎnjiǎng zhōng shuō, zhīshi cónglái búshì yònglái zhùqǐ àomàn gāoqiáng de zhuānshí, érshì bāng wǒmen wēnróu lǐjiě tāzhě chǔjìng de chuānghu.",
    "Knowledge should never build walls of pride, only windows into others’ lives.",
    "他者 = the other.",
    "Education"
  ],
  [
    "zh-b2-221",
    "这份临床队列数据横跨十五年，终于清晰证实规律抗阻训练与晚年认知功能保留之间的稳健正相关。",
    "抗阻训练",
    "Zhè fèn línchuáng duìliè shùjù héngkuà shíwǔ nián, zhōngyú qīngxī zhèngshí guīlǜ kàngzǔ xùnliàn yǔ wǎnnián rènzhī gōngnéng bǎoliú zhījiān de wěnjiàn zhèng xiāngguān.",
    "Fifteen-year cohort data links resistance training firmly to preserved cognition.",
    "队列 = cohort.",
    "Medicine"
  ],
  [
    "zh-b2-222",
    "面对日益泛滥的深度伪造音视频，建立从采集源头出发的数字签名溯源机制正变得前所未有地迫切。",
    "深度伪造",
    "Miànduì rìyì fànlàn de shēndù wěizào yīnshìpín, jiànlì cóng cǎijí yuántóu chūfā de shùzì qiānmíng sùyuán jīzhì zhèng biàn de qiánsuǒwèiyǒu de pòqiè.",
    "Rising deepfakes make cryptographic provenance at capture urgently necessary.",
    "溯源 = trace origin.",
    "Tech"
  ],
  [
    "zh-b2-223",
    "这座古老茶山坚持以人工除草取代除草剂，虽令短期产量微降，却守护了千年古树群落与溪流生态。",
    "群落",
    "Zhè zuò gǔlǎo cháshān jiānchí yǐ réngōng chúcǎo qǔdài chúcǎojì, suī lìng duǎnqī chǎnliàng wēijiàng, què shǒuhù le qiānnián gǔshù qúnluò yǔ xīliú shēngtài.",
    "Hand-weeding trims short-term yield while safeguarding ancient tea groves and streams.",
    "取代 = replace.",
    "Agriculture"
  ],
  [
    "zh-b2-224",
    "唯有打破“要么全部放任、要么一刀切禁止”的二元懒政思维，新业态监管才能兼顾活力与秩序。",
    "一刀切",
    "Wéiyǒu dǎpò “yàome quánbù fàngrèn, yàome yìdāoqiē jìnzhǐ” de èryuán lǎnzhèng sīwéi, xīn yètài jiānguǎn cái néng jiāngù huólì yǔ zhìxù.",
    "Moving past laissez-faire vs blanket bans lets smart rules protect energy and order.",
    "一刀切 idiom.",
    "Policy"
  ],
  [
    "zh-b2-225",
    "这位建筑史学者提醒我们，保护古建筑绝非将其冻结在玻璃罩中，而是让它继续体面地参与当代生活。",
    "冻结",
    "Zhè wèi jiànzhùshǐ xuézhě tíxǐng wǒmen, bǎohù gǔ jiànzhù juéfēi jiāng qí dòngjié zài bōli zhào zhōng, érshì ràng tā jìxù tǐmiàn de cānyù dāngdài shēnghuó.",
    "Heritage preservation is not glass-case freezing, but dignified living reuse.",
    "玻璃罩 = bell jar.",
    "Architecture"
  ],
  [
    "zh-b2-226",
    "在快节奏的全球新闻流里，能够抵制抢发冲动、多花三天核实一条线索的编辑部往往走得最长远。",
    "抢发",
    "Zài kuài jiézòu de quánqiú xīnwénliú lǐ, nénggòu dǐzhì qiǎngfā chōngdòng, duō huā sān tiān héshí yì tiáo xiànsuǒ de biānjíbù wǎngwǎng zǒu de zuì chángyuǎn.",
    "Newsrooms that pause to verify instead of chasing scoops outlast the noise.",
    "抵制 = resist.",
    "Media"
  ],
  [
    "zh-b2-227",
    "当货币政策进入深水区，央行每一次前瞻指引的细微措辞调整，都可能在全球债市掀起连锁涟漪。",
    "前瞻指引",
    "Dāng huòbì zhèngcè jìnrù shēnshuǐqū, yāngháng měi yí cì qiánzhān zhǐyǐn de xìwēi cuòcí tiáozhěng, dōu kěnéng zài quánqiú zhàishì xiānqǐ liánsuǒ liányī.",
    "In deep waters, subtle tweaks in central-bank guidance ripple across global bonds.",
    "措辞 = wording.",
    "Finance"
  ],
  [
    "zh-b2-228",
    "许多看似彼此对立的代际观念，若剥去社交媒体放大的情绪外壳，底色其实都是相似的对安稳与尊严的渴望。",
    "底色",
    "Xǔduō kànsì bǐcǐ duìlì de dàijì guānniàn, ruò bōqù shèjiāo méitǐ fàngdà de qíngxù wàiké, dǐsè qíshí dōu shì xiāngsì de duì ānwěn yǔ zūnyán de kěwàng.",
    "Beneath feed-amplified outrage, clashing generations share hunger for security and dignity.",
    "外壳 = outer shell.",
    "Sociology"
  ],
  [
    "zh-b2-229",
    "我们在设计复杂工程系统时，务必假定每一个单点组件终将在某个糟糕夜晚失效，并据此预留降级通道。",
    "降级通道",
    "Wǒmen zài shèjì fùzá gōngchéng xìtǒng shí, wùbì jiǎdìng měi yígè dāndiǎn zǔjiàn zhōng jiāng zài mǒu gè zāogāo yèwǎn shīxiào, bìng jùcǐ yùliú jiàngjí tōngdào.",
    "Assume every component fails some bad night and design graceful degradation upfront.",
    "据此 = accordingly.",
    "Engineering"
  ],
  [
    "zh-b2-230",
    "这份行业综述指出，真正推动医药突破的往往不是某次灵光乍现，而是十年如一日对失败分子的系统排除。",
    "灵光乍现",
    "Zhè fèn hángyè zōngshù zhǐchū, zhēnzhèng tuīdòng yīyào tūpò de wǎngwǎng búshì mǒu cì língguāng zhàxiàn, érshì shí nián rú yí rì duì shībài fēnzǐ de xìtǒng páichú.",
    "Drug breakthroughs stem less from flashes of genius than ten years ruling out dead ends.",
    "灵光乍现 idiom.",
    "Medicine"
  ],
  [
    "zh-b2-231",
    "这位书评人直言不讳地指出，若一本书读完让你舒适得毫无波澜，它或许只是在礼貌地重复你的既有偏见。",
    "直言不讳",
    "Zhè wèi shūpíngrén zhíyán bùhuì de zhǐchū, ruò yì běn shū dúwán ràng nǐ shūshì de háowú bōlán, tā huòxǔ zhǐshì zài lǐmào de chóngfù nǐ de jìyǒu piānjiàn.",
    "Books that leave you utterly comfortable may merely be flattering old biases.",
    "直言不讳 idiom.",
    "Literature"
  ],
  [
    "zh-b2-232",
    "随着海平面上升与风暴潮频发，沿海社区正被迫在“高筑海堤硬抗”与“退地还海留缓冲”间做出艰难抉择。",
    "风暴潮",
    "Suízhe hǎipíngmiàn shàngshēng yǔ fēngbàocháo pínfā, yánhǎi shèqū zhèng bèipò zài “gāozhù hǎidī yìngkàng” yǔ “tuìdì huánhǎi liú huǎnchōng” jiān zuòchū jiānnán juézé.",
    "Rising seas push coastal towns to weigh taller seawalls against managed retreat.",
    "抉择 = tough choice.",
    "Climate"
  ],
  [
    "zh-b2-233",
    "在组织转型期，真正难以逾越的阻力很少来自技术架构本身，而往往盘踞在人们习以为常的日常心智模式中。",
    "心智模式",
    "Zài zǔzhī zhuǎnxíngqī, zhēnzhèng nányǐ yúyuè de zǔlì hěnshǎo láizì jìshù jiàgòu běnshēn, ér wǎngwǎng pánjù zài rénmen xíyǐwéicháng de rìcháng xīnzhì móshì zhōng.",
    "Transformation stalls rarely on code, nearly always inside entrenched mental models.",
    "盘踞 = entrench.",
    "Management"
  ],
  [
    "zh-b2-234",
    "这场跨学科展览把量子纠缠概念转译为声光交互装置，虽不乏简化，却成功在无数少年心中埋下好奇火种。",
    "火种",
    "Zhè chǎng kuà xuékē zhǎnlǎn bǎ liàngzǐ jiūchán gàiniàn zhuǎnyì wèi shēngguāng jiāohù zhuāngzhì, suī bùfá jiǎnhuà, què chénggōng zài wúshù shàonián xīnzhōng máixià hàoqí huǒzhǒng.",
    "Interactive light installations sparked wonder about entanglement in young minds.",
    "不乏 = no lack of.",
    "Science"
  ],
  [
    "zh-b2-235",
    "归根结底，成熟的公共讨论应当允许人们在尚未掌握全部答案时，依然坦然承认“这个问题比我想象的复杂”。",
    "坦然",
    "Guīgēnjiédǐ, chéngshú de gōnggòng tǎolùn yīngdāng yǔnxǔ rénmen zài shàngwèi zhǎngwò quánbù dá’àn shí, yīrán tǎnrán chéngrèn “zhège wèntí bǐ wǒ xiǎngxiàng de fùzá”.",
    "Mature discourse lets people say calmly, “This is harder than I thought.”",
    "坦然 = candid/serene.",
    "Society"
  ],
  [
    "zh-b2-236",
    "在跨国供应链设计中，过度追求单一最低成本产地虽能美化短期毛利，却会在地缘震荡中瞬间暴露脆弱性。",
    "脆弱性",
    "Zài kuàguó gōngyìngliàn shèjì zhōng, guòdù zhuīqiú dānyī zuìdī chéngběn chǎndì suī néng měihuà duǎnqī máolì, què huì zài dìyuán zhèndàng zhōng shùnjiān bàolù cuìruòxìng.",
    "Single-source cheapest supply boosts margins briefly until shocks expose fragility.",
    "地缘 = geopolitical.",
    "Economy"
  ],
  [
    "zh-b2-237",
    "她将古老的竹编几何原理应用于现代轻质遮阳棚结构，在通风、透光与抗风载荷间取得了令人惊叹的平衡。",
    "抗风载荷",
    "Tā jiāng gǔlǎo de zhúbiān jǐhé yuánlǐ yìngyòng yú xiàndài qīngzhì zhēyángpéng jiégòu, zài tōngfēng, tòuguāng yǔ kàngfēng zàihè jiān qǔdé le lìng rén jīngtàn de pínghéng.",
    "Traditional bamboo-weaving geometry shapes ultralight canopies strong against wind.",
    "载荷 = load.",
    "Architecture"
  ],
  [
    "zh-b2-238",
    "当社交媒体以毫秒为单位奖赏即时反应，学会刻意推迟二十四小时再回复争议邮件便成了极罕见的定力。",
    "刻意推迟",
    "Dāng shèjiāo méitǐ yǐ háomiǎo wèi dānwèi jiǎngshǎng jíshí fǎnyìng, xuéhuì kèyì tuīchí èrshísì xiǎoshí zài huífù zhēngyì yóujiàn biàn chéng le jí hǎnjiàn de dìnglì.",
    "In instant-react culture, sleeping 24 hours on a tense email is rare poise.",
    "定力 = composure.",
    "Mindset"
  ],
  [
    "zh-b2-239",
    "这份关于城市生物多样性的基线调查表明，仅仅在道路绿带保留一角荒草灌木，就能令传粉昆虫数量成倍回升。",
    "传粉昆虫",
    "Zhè fèn guānyú chéngshì shēngwù duōyàngxìng de jīxiàn diàochá biǎomíng, jǐnjǐn zài dàolù lǜdài bǎoliú yì jiǎo huāngcǎo guànmù, jiù néng lìng chuánfěn kūnchóng shùliàng chéngbèi huíshēng.",
    "Leaving one corner of street medians wild doubles urban pollinator numbers.",
    "基线 = baseline.",
    "Ecology"
  ],
  [
    "zh-b2-240",
    "在学术争鸣中，真正值得尊敬的对手会先替你把论点打磨到最坚固的形态，然后再从其核心假设处展开审视。",
    "核心假设",
    "Zài xuéshù zhēngmíng zhōng, zhēnzhèng zhídé zūnjìng de duìshǒu huì xiān tì nǐ bǎ lùndiǎn dǎmó dào zuì jiāngù de xíngtài, ránhòu zài cóng qí héxīn jiǎshè chù zhǎnkāi shěnshì.",
    "Fair rivals steelman your thesis first, then test its deepest premise.",
    "争鸣 = spirited debate.",
    "Academia"
  ],
  [
    "zh-b2-241",
    "随着医疗数据跨机构互联提速，如何在不泄漏原始病历的前提下开展联合建模，正成为隐私计算的核心考题。",
    "隐私计算",
    "Suízhe yīliáo shùjù kuà jīgòu hùlián tísù, rúhé zài bù xièlòu yuánshǐ bìnglì de qiántí xià kāizhǎn liánhé jiànmó, zhèng chéngwéi yǐnsī jìsuàn de héxīn kǎotí.",
    "Privacy-preserving compute lets hospitals train models together without exposing records.",
    "泄漏 = leak.",
    "Medicine"
  ],
  [
    "zh-b2-242",
    "这位记录者用平淡如水的镜头追踪一位小镇邮递员三十年路线，却意外拍出了整个时代悄然迁徙的宏大史诗。",
    "宏大史诗",
    "Zhè wèi jìlùzhě yòng píngdàn rú shuǐ de jìngtóu zhuīzōng yí wèi xiǎozhèn yóudìyuán sānshí nián lùxiàn, què yìwài pāichū le zhěnggè shídài qiǎorán qiānxǐ de hóngdà shǐshī.",
    "Plainly tracking a town postman’s 30-year route captured an era shifting silently.",
    "平淡如水 idiom.",
    "Media"
  ],
  [
    "zh-b2-243",
    "若忽视不同年龄段在数字界面上的视觉负荷差异，所谓“智慧城市”便可能在无意中筑起一道新的隐形高墙。",
    "视觉负荷",
    "Ruò hūshì bùtóng niánlíngduàn zài shùzì jièmiàn shàng de shìjué fùhè chāyì, suǒwèi “zhìhuì chéngshì” biàn kěnéng zài wúyì zhōng zhùqǐ yí dào xīn de yǐnxíng gāoqiáng.",
    "Ignoring visual strain across ages turns “smart cities” into silent walls.",
    "筑起 = build up.",
    "Design"
  ],
  [
    "zh-b2-244",
    "在经济学讨论里，没有免费的午餐这一铁律并非否认合作共赢，而是提醒我们始终追问成本究竟由谁默默承担。",
    "铁律",
    "Zài jīngjìxué tǎolùn lǐ, méiyǒu miǎnfèi de wǔcān zhè yì tiělǜ bìng fēi fǒurèn hézuò gòngyíng, érshì tíxǐng wǒmen shǐzhōng zhuīwèn chéngběn jiūjìng yóu shéi mòmò chéngdān.",
    "“No free lunch” asks not whether wins exist, but who quietly bears the cost.",
    "追问 = press further.",
    "Economy"
  ],
  [
    "zh-b2-245",
    "他耗时五年修复了百余盘濒临消磁的八十年代民间磁带，让那些散落在山野间的古老歌谣重新有了清晰回响。",
    "消磁",
    "Tā hàoshí wǔ nián xiūfù le bǎi yú pán bīnlín xiāocí de bāshí niándài mínjiān cídài, ràng nàxiē sànluò zài shānyě jiān de gǔlǎo gēyáo chóngxīn yǒu le qīngxī huíxiǎng.",
    "Restoring fading 1980s field tapes rescued folk songs nearly lost to demagnetization.",
    "濒临 = on the brink.",
    "Culture"
  ],
  [
    "zh-b2-246",
    "真正的战略远见往往不是精准预测明年风向，而是构建一种无论顺风逆风都能持续进化的抗脆弱结构。",
    "抗脆弱",
    "Zhēnzhèng de zhànlüè yuǎnjiàn wǎngwǎng búshì jīngzhǔn yùcè míngnián fēngxiàng, érshì gòujiàn yì zhǒng wúlùn shùnfēng nìfēng dōu néng chíxù jìnhuà de kàng cuìruò jiégòu.",
    "Strategy is not forecasting next year’s wind, but building antifragile capability.",
    "远见 = foresight.",
    "Strategy"
  ],
  [
    "zh-b2-247",
    "面对全球淡水危机，将农业灌溉从大水漫灌升级为基于土壤墒情传感器的精准滴灌，蕴含着巨大的节水潜力。",
    "精准滴灌",
    "Miànduì quánqiú dànshuǐ wēijī, jiāng nóngyè guàngài cóng dàshuǐ mànguàn shēngjí wèi jīyú tǔrǎng shāngqíng chuángǎnqì de jīngzhǔn dīguàn, yùnhán zhe jùdà de jiéshuǐ qiánlì.",
    "Sensor-guided drip irrigation slashes farm water loss compared with flood watering.",
    "蕴含 = contain.",
    "Agriculture"
  ],
  [
    "zh-b2-248",
    "他在总结自己半生科研心得时淡然笑道：所有看似聪明的捷径，绕来绕去往往都会回到老老实实做实验这一步。",
    "捷径",
    "Tā zài zǒngjié zìjǐ bànshēng kēyán xīndé shí dànrán xiào dào: suǒyǒu kànsì cōngmíng de jiéjìng, ràolái ràoqù wǎngwǎng dōu huì huídào lǎolǎoshíshí zuò shíyàn zhè yí bù.",
    "Every clever shortcut eventually winds back to honest benchwork.",
    "淡然 = serenely.",
    "Science"
  ],
  [
    "zh-b2-249",
    "当一门外语伴随你穿越足够多的日常晨昏与真实对话，某天清晨你会突然发现自己已能不假思索地用它做梦。",
    "不假思索",
    "Dāng yì mén wàiyǔ bànzuí nǐ chuānyuè zúgòu duō de rìcháng chénghūn yǔ zhēnshí duìhuà, mǒu tiān qīngchén nǐ huì tūrán fāxiàn zìjǐ yǐ néng bùjiǎsīsuǒ de yòng tā zuòmèng.",
    "Carry a language through enough mornings and one day you realize you dream in it.",
    "不假思索 idiom.",
    "Study"
  ],
  [
    "zh-b2-250",
    "无论技术周期如何剧烈摇摆，对人类共同困境保有深切同理心与清晰判断力，始终是穿越迷雾最可靠的罗盘。",
    "罗盘",
    "Wúlùn jìshù zhōuqī rúhé jùliè yáobǎi, duì rénlèi gòngtóng kùnjìng bǎoyǒu shēnqiè tónglǐxīn yǔ qīngxī pànduànlì, shǐzhōng shì chuānyuè míwù zuì kěkào de luópán.",
    "Through wild tech swings, empathy and clear judgment stay the truest compass.",
    "迷雾 = dense fog.",
    "Philosophy"
  ]
];

export const zhDeckB2Extra: DeckCard[] = mapZhDeck('B2', 'top-3000', ROWS);

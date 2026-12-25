import { DeckCard } from '../../types';
import { mapZhDeck, ZhDeckTuple } from './deck';

const ROWS: ZhDeckTuple[] = [
  [
    "zh-c2-1",
    "观夫宋明理学之公案，格物致知与致良知虽路径迥异，然其终极关怀皆系于如何在日常洒扫应对间证成德性主体。",
    "证成",
    "Guān fū Sòng Míng lǐxué zhī gōng’àn, géwù zhìzhī yǔ zhìliángzhī suī lùjìng jiǒngyì, rán qí zhōngjí guānhuái jiē xì yú rúhé zài rìcháng sǎsǎo yìngduì jiān zhèngchéng déxìng zhǔtǐ.",
    "Though Song-Ming Neo-Confucian schools diverged in method, both sought moral agency within ordinary daily conduct.",
    "证成 = substantiate philosophically.",
    "Philosophy"
  ],
  [
    "zh-c2-2",
    "凡大历史之转折，往往非起于庙堂之上惊雷般的诏书，而早已酝酿于基层粮价、驿路耗损与民间契约的细微龟裂之中。",
    "龟裂",
    "Fán dà lìshǐ zhī zhuǎnzhé, wǎngwǎng fēi qǐ yú miàotáng zhīshàng jīngléi bān de zhàoshū, ér zǎoyǐ yùnniàng yú jīcéng liángjià, yìlù hàosǔn yǔ mínjiān qìyuē de xìwēi jūnliè zhīzhōng.",
    "Great historical turns brew less in thunderous edicts than tiny cracks in grain prices and local contracts.",
    "龟裂 jūnliè = crack/chap.",
    "History"
  ],
  [
    "zh-c2-3",
    "其文辞乍读似清淡如水，然细绎句法顿挫，方觉其删繁就简之处竟暗藏着千钧之重与不露声色的悲悯。",
    "细绎",
    "Qí wéncí zhà dú sì qīngdàn rú shuǐ, rán xìyì jùfǎ dùncuò, fāng jué qí shānfánjiùjiǎn zhī chù jìng àncáng zhe qiānjūn zhī zhòng yǔ bùlùshēngsè de bēimǐn.",
    "Plain at first glance, close reading reveals monumental weight and quiet compassion behind every spare cadence.",
    "细绎 = trace closely.",
    "Literature"
  ],
  [
    "zh-c2-4",
    "昔者庄周以“无用之用”消解功利尺规，今日重温，仍足令沉溺于即时折现与效率狂热的现代心智骤然警醒。",
    "尺规",
    "Xīzhě Zhuāngzhōu yǐ “wúyòng zhī yòng” xiāojiě gōnglì chǐguī, jīnrì chóngwēn, réng zú lìng chénnì yú jíshí zhéxiàn yǔ xiàolǜ kuángrè de xiàndài xīnzhì zhòurán jǐngxǐng.",
    "Zhuangzi’s “usefulness of the useless” still jolts modern minds obsessed with quick utility.",
    "尺规 = yardstick/rule.",
    "Philosophy"
  ],
  [
    "zh-c2-5",
    "倘以实证主义之严苛尺码尽削形而上学追问，固然换得逻辑一时清澈，然亦难免将人类意义栖居之穹庐拆毁殆尽。",
    "穹庐",
    "Tǎng yǐ shízhèngzhǔyì zhī yánkē chǐmǎ jìn xuē xíng’érshàngxué zhuīwèn, gùrán huàndé luójí yìshí qīngchè, rán yì nánmiǎn jiāng rénlèi yìyì qījū zhī qiónglú chāihuǐ dàijìn.",
    "Pruning all metaphysics buys crisp logic while dismantling the vault sheltering human meaning.",
    "殆尽 = nearly gone.",
    "Philosophy"
  ],
  [
    "zh-c2-6",
    "这卷敦煌遗书的字迹漫漶之处，恰赖多光谱显影与残纸纤维比对，方得令沉湮千载的边塞军屯账册重见天日。",
    "漫漶",
    "Zhè juàn Dūnhuáng yíshū de zìjì mànhuàn zhī chù, qià lài duō guāngpǔ xiǎnyǐng yǔ cánzhǐ xiānwéi bǐduì, fāng dé lìng chényān qiānzǎi de biānsài jūntún zhàngcè chóngjiàn tiānrì.",
    "Multispectral imaging rescues faded Dunhuang ink so frontier garrison ledgers speak again.",
    "漫漶 = blurred/effaced.",
    "History"
  ],
  [
    "zh-c2-7",
    "他在评析晚清译界“信达雅”之争时指出，雅绝非矫揉造作的古奥词藻，而在译语自身声韵筋骨间觅得恰如其分的从容。",
    "矫揉造作",
    "Tā zài píngpíng wǎn Qīng yìjiè “xìn dá yǎ” zhī zhēng shí zhǐchū, yǎ juéfēi jiǎoróu zàozuò de gǔ’ào cízǎo, ér zài yìyǔ zìshēn shēngyùn jīngǔ jiān mìdé qiàrúqífèn de cóngróng.",
    "Elegance in translation is not stiff archaism, but poise inside the target tongue’s bone.",
    "矫揉造作 idiom.",
    "Linguistics"
  ],
  [
    "zh-c2-8",
    "面对全球金融体系的顺周期共振，单边审慎监管犹如独木撑厦，惟有多边流动性互换与宏观审慎逆周期缓冲协力方可御险。",
    "独木撑厦",
    "Miànduì quánqiú jīnróng tǐxì de shùnzhōuqī gòngzhèn, dānbiān shěnshèn jiānguǎn yóurú dúmù chēngshà, wéiyǒu duōbiān liúdòngxìng hùhuàn yǔ hóngguān shěnshèn nìzhōuqī huǎnchōng xiélì fāng kě yùxiǎn.",
    "One nation’s rules cannot brace a synchronized global credit storm alone.",
    "协力 = join forces.",
    "Macro"
  ],
  [
    "zh-c2-9",
    "其画风晚岁愈趋枯淡简远，落墨不过数笔，却将江南春阴欲雨未雨间那股湿漉漉的苍茫气韵尽收尺幅之内。",
    "尺幅",
    "Qí huàfēng wǎnsuì yù qū kūdàn jiǎnyuǎn, luòmò búguò shù bǐ, què jiāng Jiāngnán chūnyīn yùyǔ wèiyǔ jiān nà gǔ shīlùlù de cāngmáng qìyùn jìnshōu chǐfú zhīnèi.",
    "Spare late brushwork gathers Jiangnan’s damp pre-rain haze into a single square foot.",
    "尺幅 = small painting span.",
    "Art"
  ],
  [
    "zh-c2-10",
    "纵观世界宪政演变，纸面分权固易摹写，然真正决定其能否抵御野心侵蚀的，端在政治精英间世代承袭的宪政克制默契。",
    "承袭",
    "Zòngguān shìjiè xiànzhèng yǎnbiàn, zhǐmiàn fēnquán gù yì móxiě, rán zhēnzhèng juédìng qí néngfǒu dǐyù yěxīn qīnshí de, duān zài zhèngzhì jīngyīng jiān shìdài chéngxí de xiànzhèng kèzhì mòqì.",
    "Parchment checks are easy to copy; inherited norms of restraint guard them from ambition.",
    "端在 = hinges precisely on.",
    "Law"
  ],
  [
    "zh-c2-11",
    "这本考据专著以抽丝剥茧之功，尽数勘破了流传数百年却以讹传讹的文献公案，为学界树立了严苛的求真标杆。",
    "以讹传讹",
    "Zhè běn kǎojù zhuānzhù yǐ chōusībōjiǎn zhī gōng, jìnshù kānpò le liúchuán shùbǎinián què yǐ’échuán’é de wénxiàn gōng’àn, wèi xuéjiè shùlì le yánkē de qiúzhēn biāogān.",
    "Painstaking collation exposed errors passed down verbatim for centuries.",
    "以讹传讹 idiom.",
    "Academia"
  ],
  [
    "zh-c2-12",
    "当语言沦为权术修辞与营销话术的驯服工具，诗歌最神圣的抵抗便在于拂去词义表面的尘垢，令词汇重新灼人耳目。",
    "尘垢",
    "Dāng yǔyán lúnwéi quánshù xiūcí yǔ yíngxiāo huàshù de xùnfú gōngjù, shīgē zuì shénshèng de dǐkàng biàn zàiyú fúqù cíyì biǎomiàn de chéngòu, lìng cíhuì chóngxīn zhuórén ěrmù.",
    "When slogans tame language, poetry brushes grime off words until they sting anew.",
    "灼人 = sear vividly.",
    "Literature"
  ],
  [
    "zh-c2-13",
    "论者常以“后见之明”苛责古人错失工业革命先机，殊不知制度路径、要素禀赋与偶然地理机缘彼时正盘错交织难以遽断。",
    "要素禀赋",
    "Lùnzhě cháng yǐ “hòujiàn zhī míng” kēzé gǔrén cuòshī gōngyè gémìng xiānjī, shūbùzhī zhìdù lùjìng, yàosù bǐngfù yǔ ǒurán dìlǐ jīyuán bǐshí zhèng páncuò jiāozhī nányǐ jùduàn.",
    "Hindsight faults empires unfairly while ignoring intertwined factor endowments and chance.",
    "殊不知 = little realizing.",
    "History"
  ],
  [
    "zh-c2-14",
    "其论证看似滴水不漏，然若细审其隐蔽前提，便见它悄然将“当下可观测之相关性”偷换作了“普世不变之因果律”。",
    "滴水不漏",
    "Qí lùnzhèng kànsì dīshuǐbùlòu, rán ruò xìshěn qí yǐnbì qiántí, biàn jiàn tā qiǎorán jiāng “dāngxià kě guāncè zhī xiāngguānxì” tōuhuàn zuò le “pǔshì búbiàn zhī yīnguǒlǜ”.",
    "A seemingly airtight case silently swaps local correlation for timeless causal law.",
    "偷换 = smuggle/swap.",
    "Logic"
  ],
  [
    "zh-c2-15",
    "凡真正涉猎跨文化经典者皆知，最耐人寻味之瞬间往往不在“似曾相识”之浅层共鸣，而在骤然遭遇“不可译性”之峭壁。",
    "不可译性",
    "Fán zhēnzhèng shèliè kuàwénhuà jīngdiǎn zhě jiē zhī, zuì nàirén xúnwèi zhī shùnjiān wǎngwǎng bú zài “sìcéng xiāngshí” zhī qiǎncéng gòngmíng, ér zài zhòurán zāoyù “bù kěyìxìng” zhī qiàobì.",
    "Cross-cultural reading shines brightest at the sheer cliff of the untranslatable.",
    "耐人寻味 idiom.",
    "Linguistics"
  ],
  [
    "zh-c2-16",
    "在当代临床伦理前沿，生命支持撤除之决断绝非冷酷算计，而系在敬畏生命尊严与免于无意义痛苦间所行之沉重平衡。",
    "沉重平衡",
    "Zài dāngdài línchuáng lúnlǐ qiányán, shēngmìng zhīchí chèchú zhī juéduàn juéfēi lěngkù suànjì, ér xì zài jìngwèi shēngmìng zūnyán yǔ miǎnyú wú yìyì tòngkǔ jiān suǒ xíng zhī chénzhòng pínghéng.",
    "Withdrawing life support balances reverence for life against sparing pointless suffering.",
    "撤除 = withdraw.",
    "Medicine"
  ],
  [
    "zh-c2-17",
    "倘若一个时代把一切超越功利的沉思悉数视作矫情，其精神地平线终将在扁平的即时实用主义里悄然萎缩。",
    "精神地平线",
    "Tǎngruò yígè shídài bǎ yíqiè chāoyuè gōnglì de chénsī xīshù shìzuò jiǎoqíng, qí jīngshén dìpíngxiàn zhōng jiāng zài biǎnpíng de jíshí shíyòngzhǔyì lǐ qiǎorán wěisuō.",
    "Dismissing contemplation as pretension shrinks a culture’s entire moral horizon.",
    "矫情 = pretentious/fussy.",
    "Philosophy"
  ],
  [
    "zh-c2-18",
    "这座宋代木塔之妙，全赖内外双槽柱网借斗拱斜撑相互掣肘又彼此护持，于九百载风震雷击间岿然如山。",
    "岿然",
    "Zhè zuò Sòngdài mùtǎ zhī miào, quánlài nèiwài shuāngcáo zhùwǎng jiè dǒugǒng xiéchēng xiānghù chèzhǒu yòu bǐcǐ hùchí, yú jiǔbǎi zǎi fēngzhèn léijī jiān kuīrán rú shān.",
    "Interlocking Song timber rings brace one another against nine centuries of quakes and gales.",
    "岿然 = towering steadfast.",
    "Architecture"
  ],
  [
    "zh-c2-19",
    "面对日益精密的统计预测工具，切忌误将高置信区间视作掌控未来之权杖，须知真实世界常在分布尾端藏匿惊雷。",
    "惊雷",
    "Miànduì rìyì jīngmì de tǒngjì yùcè gōngjù, qièjì wù jiāng gāo zhìxìn qūjiān shìzuò zhǎngkòng wèilái zhī quánzhàng, xūzhī zhēnshí shìjiè cháng zài fēnbù wěiduān cángnì jīngléi.",
    "Never mistake narrow confidence bands for dominion; thunder hides in the tails.",
    "权杖 = scepter.",
    "Finance"
  ],
  [
    "zh-c2-20",
    "其叙事笔法犹善留白借势，写离别不着一滴泪痕，唯细描月台上那碗渐凉的阳春面，便令读者久久掩卷难平。",
    "掩卷难平",
    "Qí xùshì bǐfǎ yóu shàn liúbái jièshì, xiě líbié bù zhuó yì dī lèihén, wéi xìmiáo yuètái shàng nà wǎn jiànliáng de yángchūnmiàn, biàn lìng dúzhě jiǔjiǔ yǎnjuàn nánpíng.",
    "Not a single tear appears — only cooling station noodles — leaving readers long unstill.",
    "掩卷 = close the book.",
    "Literature"
  ],
  [
    "zh-c2-21",
    "纵使技术赋予人类近乎神祇的物质操纵之力，关于“何种生活值得度过”之古老诘问，仍须由每一代人赤诚作答。",
    "神祇",
    "Zòngshǐ jìshù fùyǔ rénlèi jìnhū shénqí de wùzhì cāozòng zhī lì, guānyú “hé zhǒng shēnghuó zhídé dùguò” zhī gǔlǎo jiéwèn, réng xū yóu měi yí dài rén chìchéng zuòdá.",
    "Even godlike tools never answer which life is worth living — each generation must.",
    "神祇 = deities.",
    "Philosophy"
  ],
  [
    "zh-c2-22",
    "她在分析早期全球白银网络时点明，美洲银矿之沸腾与江南生丝之织造，实系同一枚近代经济硬币之正反两面。",
    "两面",
    "Tā zài fēnxī zǎoqī quánqiú báiyín wǎngluò shí diǎnmíng, Měizhōu yínkuàng zhī fèiténg yǔ Jiāngnán shēngsī zhī zhīzào, shí xì tóng yì méi jìndài jīngjì yìngbì zhī zhèngfǎn liǎngmiàn.",
    "Andean silver mines and Jiangnan silk looms turned two faces of one early-modern coin.",
    "沸腾 = seethe/boom.",
    "History"
  ],
  [
    "zh-c2-23",
    "在医学史的漫长暗夜里，从体液学说转向细胞病理与循证对照，无异于将人类从经验臆测的迷津渡至理性的彼岸。",
    "迷津",
    "Zài yīxuéshǐ de màncháng ànyè lǐ, cóng tǐyè xuéshuō zhuǎnxiàng xìbāo bìnglǐ yǔ xúnzhèng duìzhào, wúyì yú jiāng rénlèi cóng jīngyàn yìcè de míjīn dùzhì lǐxìng de bǐ’àn.",
    "Moving from humors to controlled trials ferried medicine past guesswork toward reason.",
    "迷津 = bewildering maze.",
    "Medicine"
  ],
  [
    "zh-c2-24",
    "倘以单一文化中心之视角俯瞰多元文明谱系，往往将异域之繁复精微误读为发展迟滞之表征，洵为治史者之大戒。",
    "大戒",
    "Tǎng yǐ dānyī wénhuà zhōngxīn zhī shìjiǎo fǔkàn duōyuán wénmíng pǔxì, wǎngwǎng jiāng yìyù zhī fánfù jīngwēi wùdú wèi fāzhǎn chízhì zhī biǎozhēng, xún wéi zhìshǐzhě zhī dàjiè.",
    "Viewing civilizations through one hub misreads richness as backwardness — history’s cardinal sin.",
    "洵 = truly (literary).",
    "History"
  ],
  [
    "zh-c2-25",
    "其书论虽言约旨远，却将用笔之“屋漏痕”与“折钗股”喻尽刚柔相济、藏锋敛锷的东方书艺至境。",
    "言约旨远",
    "Qí shūlùn suī yányuē zhǐyuǎn, què jiāng yòngbǐ zhī “wūlòuhén” yǔ “zhéchāigǔ” yùjìn gāngróu xiāngjì, cángfēng liǎn’è de Dōngfāng shūyì zhìjìng.",
    "Spare maxims on calligraphy capture rainwater streaks and bent hairpins — strength tucked inside grace.",
    "言约旨远 = brief words, deep reach.",
    "Art"
  ],
  [
    "zh-c2-26",
    "在当代国际贸易法框架内，安全例外条款之滥用隐忧犹若潘多拉魔盒，稍失节制便恐令多边关税秩序土崩瓦解。",
    "潘多拉魔盒",
    "Zài dāngdài guójì màoyìfǎ kuàngjià nèi, ānquán lìwài tiáokuǎn zhī lànyòng yǐnyōu yóuruò Pānduōlā móhé, shāo shī jiézhì biàn kǒng lìng duōbiān guānshuì zhìxù tǔbēngwǎjiě.",
    "Unchecked national-security loopholes open a Pandora’s box under global trade law.",
    "节制 = restraint.",
    "Law"
  ],
  [
    "zh-c2-27",
    "这位诗人晚年摒弃一切雕琢修饰，字里行间但闻柴门风响与晚炊烟起，然沧桑历尽后的澄明却直抵人心最深处。",
    "澄明",
    "Zhè wèi shīrén wǎnnián bìngqì yíqiè diāozhuó xiūshì, zìlǐhángjiān dàn wén cháimén fēngxiǎng yǔ wǎnchuī yānqǐ, rán cāngsāng lìjìn hòu de chéngmíng què zhídǐ rénxīn zuì shēnchù.",
    "Shedding late ornament leaves only gate wind and hearth smoke — radiant with lived clarity.",
    "澄明 = lucid purity.",
    "Literature"
  ],
  [
    "zh-c2-28",
    "从系统演化学视之，高度特化的物种虽在恒定环境中占尽先机，然一旦气候骤变，往往反较泛化者率先走向湮灭。",
    "湮灭",
    "Cóng xìtǒng yǎnhuàxué shìzhī, gāodù tèhuà de wùzhǒng suī zài héngdìng huánjìng zhōng zhànjìn xiānjī, rán yídàn qìhòu zhòubiàn, wǎngwǎng fǎn jiào fànhuàzhě shuàixiān zǒuxiàng yānmiè.",
    "Hyperspecialists dominate calm eras yet vanish first once sudden climate shifts strike.",
    "湮灭 = vanish utterly.",
    "Ecology"
  ],
  [
    "zh-c2-29",
    "面对算法时代日益隐秘的认知茧房，真正可贵的自由意志并非恣意而行，而在拥有随时跳脱既定脚本之反身觉察。",
    "反身觉察",
    "Miànduì suànfǎ shídài rìyì yǐnmì de rènzhī jiǎnfáng, zhēnzhèng kěguì de zìyóu yìzhì bìng fēi zìyì ér xíng, ér zài yōngyǒu suíshí tiàotuō jìdìng jiǎoběn zhī fǎnshēn juéchá.",
    "Freedom inside algorithmic feeds is not impulse, but reflective power to step off-script.",
    "恣意 = willfully.",
    "Philosophy"
  ],
  [
    "zh-c2-30",
    "这组关于明清徽商宗族账册的实证剖析，细密揭示了信贷网络、义田助学与地方水利维修如何互为支撑绵延数百年。",
    "绵延",
    "Zhè zǔ guānyú Míng Qīng Huīshāng zōngzú zhàngcè de shízhèng pōuxī, xìmì jiēshì le xìndài wǎngluò, yìtián zhùxué yǔ dìfāng shuǐlì wéixiū rúhé hùwéi zhīchēng miányán shùbǎinián.",
    "Huizhou ledgers reveal credit guilds, charity fields, and canals sustaining dynasties.",
    "义田 = charitable clan land.",
    "History"
  ],
  [
    "zh-c2-31",
    "倘若只看重论文引用与专利数目，科研治理便容易误入“重形轻神”之歧途，反令那批需十年冷灶方能熬成的真发现夭折。",
    "冷灶",
    "Tǎngruò zhǐ kànzhòng lùnwén yǐnyòng yǔ zhuānlì shùmù, kēyán zhìlǐ biàn róngyì wùrù “zhòng xíng qīng shén” zhī qítú, fǎn lìng nà pī xū shí nián lěngzào fāng néng áochéng de zhēn fāxiàn yāozhé.",
    "Worshipping raw counts kills slow discoveries that simmer ten years on a quiet stove.",
    "夭折 = die prematurely.",
    "Academia"
  ],
  [
    "zh-c2-32",
    "他在解读《诗经》赋比兴之法时指出，最摄人心魄者莫过于起兴一瞬：看似顾左右而言他，实则已将幽微情愫尽数托出。",
    "幽微情愫",
    "Tā zài jiědú Shījīng fù bǐ xìng zhī fǎ shí zhǐchū, zuì shè rén xīnpò zhě mòguòyú qǐxìng yíshùn: kànsì gù zuǒyòu ér yán tā, shízé yǐ jiāng yōuwēi qíngsù jìnshù tuōchū.",
    "Classic evoking openers look away toward birds or rivers yet unveil the heart whole.",
    "情愫 = tender feeling.",
    "Literature"
  ],
  [
    "zh-c2-33",
    "在金融史的周期轮回里，流动性泛滥时一切风险皆披上成长外衣，唯有潮水骤退之际方显谁曾裸泳于暗礁之上。",
    "潮水骤退",
    "Zài jīnróngshǐ de zhōuqī lúnhuí lǐ, liúdòngxìng fànlàn shí yíqiè fēngxiǎn jiē pīshàng chéngzhǎng wàiyī, wéiyǒu cháoshuǐ zhòutuì zhī jì fāng xiǎn shéi céng luǒyǒng yú ànjiāo zhīshàng.",
    "Easy liquidity dresses risk up as growth until the receding tide bares every wager.",
    "暗礁 = hidden reef.",
    "Finance"
  ],
  [
    "zh-c2-34",
    "这位古建筑学者主张以“可逆性”为修复铁律，确保今人所加之每一根加固构件，百年后皆可无损拆解不伤前人肌理。",
    "可逆性",
    "Zhè wèi gǔ jiànzhù xuézhě zhǔzhāng yǐ “kěnìxìng” wèi xiūfù tiělǜ, quèbǎo jīnrén suǒ jiā zhī měi yì gēn jiāgù gòujiàn, bǎinián hòu jiē kě wúsǔn chāijiě bù shāng qiánrén jīlǐ.",
    "Reversible conservation ensures today’s braces can be removed cleanly a century hence.",
    "无损 = lossless/nondamaging.",
    "Architecture"
  ],
  [
    "zh-c2-35",
    "当全球公共卫生治理面临信任裂痕，信息公开的迟滞往往比病原体本身的变异速率更能加速恐慌情绪的跨洋传染。",
    "裂痕",
    "Dāng quánqiú gōnggòng wèishēng zhìlǐ miànlín xìnrèn lièhén, xìnxī gōngkāi de chízhì wǎngwǎng bǐ bìngyuántǐ běnshēn de biànyì sùlǜ gèng néng jiāsù kǒnghuāng qíngxù de kuàyáng chuánrǎn.",
    "Slow disclosure spreads panic across oceans faster than any pathogen mutates.",
    "迟滞 = sluggishness.",
    "Medicine"
  ],
  [
    "zh-c2-36",
    "他在美学随笔中叹道，机器或可在一秒内摹绘万幅完美山水，却永远无法体会砚台寒冬结冰时磨墨手腕的那一丝微颤。",
    "微颤",
    "Tā zài měixué suíbǐ zhōng tàn dào, jīqì huò kě zài yì miǎo nèi móhuì wàn fú wánměi shānshuǐ, què yǒngyuǎn wúfǎ tǐhuì yàntái hándōng jiébīng shí mómò shǒuwàn de nà yì sī wēichàn.",
    "Machines paint ten thousand flawless hills in a blink yet never feel a cold ink-grinding wrist.",
    "砚台 = inkstone.",
    "Art"
  ],
  [
    "zh-c2-37",
    "从语言演化宏阔视域回望，一切所谓“纯正典雅”的书面语，归根结底皆曾是数百年前街巷里鲜活粗粝的口语变体。",
    "宏阔",
    "Cóng yǔyán yǎnhuà hóngkuò shìyù huíwàng, yíqiè suǒwèi “chúnzhèng diǎnyǎ” de shūmiànyǔ, guīgēnjiédǐ jiē céng shì shùbǎi nián qián jiēxiàng lǐ xiānhuó cūlì de kǒuyǔ biàntǐ.",
    "Every “pure literary standard” began centuries ago as vivid, gritty street speech.",
    "宏阔 = grand/sweeping.",
    "Linguistics"
  ],
  [
    "zh-c2-38",
    "若缺乏制度化的纠错渠道与独立的舆论监督，组织内“皇帝的新装”式沉默共谋便会愈演愈烈直至无法收场。",
    "沉默共谋",
    "Ruò quēfá zhìdùhuà de jiūcuò qúdào yǔ dúlì de yúlùn jiāndū, zǔzhī nèi “huángdì de xīnzhuāng” shì chénmò gòngmóu biàn huì yùyǎnyùliè zhízhì wúfǎ shōuchǎng.",
    "Without dissent channels, emperor’s-new-clothes silence swells past recovery.",
    "愈演愈烈 idiom.",
    "Policy"
  ],
  [
    "zh-c2-39",
    "面对日益严峻的微塑料全生态链渗透，人类终于惊觉自己抛入沧海的每一缕轻盈垃圾，正循着食物链悄然重返餐桌。",
    "沧海",
    "Miànduì rìyì yánjùn de wēisùliào quán shēngtàiliàn shèntòu, rénlèi zhōngyú jīngjué zìjǐ pāorù cānghǎi de měi yì lǚ qīngyíng lājī, zhèng xúnzhe shíwùliàn qiǎorán chóngfǎn cānzhuō.",
    "Every light scrap cast into the ocean quietly climbs the food chain back to our plates.",
    "沧海 = vast blue sea.",
    "Ecology"
  ],
  [
    "zh-c2-40",
    "其哲学思辨之锋锐，在于不急于给出终极答案，反而层层剥开日常常识所赖以矗立却从不自检的隐蔽公理。",
    "隐蔽公理",
    "Qí zhéxué sībiàn zhī fēngruì, zàiyú bù jíyú gěichū zhōngjí dá’àn, fǎn’ér céngcéng bōkāi rìcháng chángshí suǒ làiyǐ chùlì què cóng bù zìjiǎn de yǐnbì gōnglǐ.",
    "Sharp philosophy pries open the unexamined axioms everyday common sense rests upon.",
    "公理 = axiom.",
    "Philosophy"
  ],
  [
    "zh-c2-41",
    "这座古老山城保存的家族契书与分家阄单，宛如微缩显微镜般折射出前现代基层社会精密的权责均衡与人情智慧。",
    "阄单",
    "Zhè zuò gǔlǎo shānchéng bǎocún de jiāzú qìshū yǔ fēnjiā jiūdān, wǎnrú wēisuō xiǎnwēijìng bān zhéshè chū qián xiàndài jīcéng shèhuì jīngmì de quánzé jūnhéng yǔ rénqíng zhìhuì.",
    "Estate-division deeds show delicate fairness and trust inside premodern households.",
    "阄单 = lot-drawing deed.",
    "History"
  ],
  [
    "zh-c2-42",
    "当货币信用与财政扩张相互掣肘，中央银行之独立性便不再是象牙塔里的教条，而关乎整个社会储蓄购买力之存亡。",
    "掣肘",
    "Dāng huòbì xìnyòng yǔ cáizhèng kuòzhāng xiānghù chèzhǒu, zhōngyāng yínháng zhī dúlìxìng biàn búzài shì xiàngyátǎ lǐ de jiàotiáo, ér guānhū zhěnggè shèhuì chǔxù gòumǎilì zhī cúnwáng.",
    "When fiscal pressure grabs monetary reins, central-bank independence defends every saver.",
    "掣肘 = hold back/hinder.",
    "Macro"
  ],
  [
    "zh-c2-43",
    "她在评析当代跨国流散文学时指出，母语在异乡往往蜕变为一座随身携带的隐形故园，既安放乡愁亦折射撕裂。",
    "流散文学",
    "Tā zài píngxī dāngdài kuàguó liúsàn wénxué shí zhǐchū, mǔyǔ zài yìxiāng wǎngwǎng tuìbiàn wèi yí zuò suíshēn xiédài de yǐnxíng gùyuán, jì ānfàng xiāngchóu yì zhéshè sīliè.",
    "In diaspora fiction, a mother tongue becomes a portable homeland holding solace and rift.",
    "故园 = old home.",
    "Literature"
  ],
  [
    "zh-c2-44",
    "纵使人类已能测绘亿万光年外的星系红移，对于自身意识何以在三磅神经元中骤然点亮，科学界至今仍徘徊于门槛之外。",
    "星系红移",
    "Zòngshǐ rénlèi yǐ néng cèhuì yìwàn guāngnián wài de xīngxì hóngyí, duìyú zìshēn yìshí héyǐ zài sān bàng shénjīngyuán zhōng zhòurán diǎnliàng, kēxuéjiè zhìjīn réng páihuái yú ménkǎn zhīwài.",
    "We map galaxy redshifts billions of light-years out yet still hover outside consciousness.",
    "徘徊 = linger outside.",
    "Science"
  ],
  [
    "zh-c2-45",
    "其在国际法实践中的卓见，在于既恪守条约文本之庄严确定性，又不失于时代剧变中借由习惯演变注入活水。",
    "恪守",
    "Qí zài guójìfǎ shíjiàn zhōng de zhuójiàn, zàiyú jì kèshǒu tiáoyuē wénběn zhī zhuāngyán quèdìngxìng, yòu bù shī yú shídài jùbiàn zhōng jièyóu xíguàn yǎnbiàn zhùrù huóshuǐ.",
    "Great jurists keep treaty certainty firm while letting evolving custom refresh the law.",
    "卓见 = astute insight.",
    "Law"
  ],
  [
    "zh-c2-46",
    "倘以“非黑即白”之粗陋尺度裁剪复杂历史人物，固然满足了道德表态之即时快感，却终将失落理解人性幽暗与光辉的钥匙。",
    "幽暗",
    "Tǎng yǐ “fēihēijíbái” zhī cūlòu chǐdù cáijiǎn fùzá lìshǐ rénwù, gùrán mǎnzú le dàodé biǎotài zhī jíshí kuàigǎn, què zhōng jiāng shīluò lǐjiě rénxìng yōu’àn yǔ guānghuī de yàoshi.",
    "Flat heroes-and-villains verdicts gratify outrage yet forfeit insight into human depth.",
    "粗陋 = crude.",
    "History"
  ],
  [
    "zh-c2-47",
    "这座历经沧桑的古典庭院虽屡经修葺，唯那口宋代青石井栏上深凹的绳痕依然忠实铭刻着千百代晨昏汲水的微光。",
    "绳痕",
    "Zhè zuò lìjīng cāngsāng de gǔdiǎn tíngyuàn suī lǚ jīng xiūqì, wéi nà kǒu Sòngdài qīngshí jǐnglán shàng shēn’āo de shénghén yīrán zhōngshí míngkè zhe qiānbǎi dài chénghūn jíshuǐ de wēiguāng.",
    "Rope grooves carved deep in a Song stone wellhead chronicle a thousand dawns of drawing water.",
    "修葺 = repair/renovate.",
    "Culture"
  ],
  [
    "zh-c2-48",
    "真正的学者风范从不在于筑起高不可攀的术语藩篱，而在把千古难解之幽微理路化作清澈平易之灯光照亮后来者。",
    "藩篱",
    "Zhēnzhèng de xuézhě fēngfàn cóng bù zàiyú zhùqǐ gāobùkěpān de shùyǔ fānlí, ér zài bǎ qiāngǔ nánjiě zhī yōuwēi lǐlù huàzuò qīngchè píngyì zhī dēngguāng zhàoliàng hòuláizhě.",
    "True scholarship erects no jargon fences; it lights thorny paths plainly for newcomers.",
    "藩篱 = hedge/barrier.",
    "Academia"
  ],
  [
    "zh-c2-49",
    "当人世喧嚣终将归于沉寂，惟那些在暗夜里诚实叩问、于平凡处深情凝视的文字与器物，仍能在岁月彼岸静静发光。",
    "叩问",
    "Dāng rénshì xuānxiāo zhōng jiāng guīyú chénjì, wéi nàxiē zài ànyè lǐ chéngshí kòuwèn, yú píngfán chù shēnqíng níngshì de wénzì yǔ qìwù, réng néng zài suìyuè bǐ’àn jìngjìng fāguāng.",
    "When noise fades, only honest questions and tender attention still gleam across the years.",
    "叩问 = knock/inquire deeply.",
    "Literature"
  ],
  [
    "zh-c2-50",
    "归根结底，通晓一门语言的至高境地，并非能援引几多生僻典故，而在懂得何时该言、何时宜默，与万象同息。",
    "援引",
    "Guīgēnjiédǐ, tōngxiǎo yì mén yǔyán de zhìgāo jìngdì, bìng fēi néng yuányǐn jǐ duō shēngpì diǎngù, ér zài dǒngde héshí gāi yán, héshí yí mò, yǔ wànxiàng tóngxī.",
    "Mastery is never reciting rare allusions, but knowing when to speak, when to keep quiet, and breathing with the moment.",
    "典故 = literary allusion.",
    "Linguistics"
  ],
  [
    "zh-c2-51",
    "昔人云“大道至简”，然真简必自极繁极博处淘炼而出，绝非浅尝辄止者所误认的偷懒省略。",
    "淘炼",
    "Xīrén yún “dàdào zhì jiǎn”, rán zhēn jiǎn bì zì jí fán jí bó chù táoliàn ér chū, juéfēi qiǎncháng zhézhǐ zhě suǒ wùrèn de tōulǎn shěnglüè.",
    "True simplicity is refined from vast complexity, never lazy omission.",
    "淘炼 = refine through sifting.",
    "Philosophy"
  ],
  [
    "zh-c2-52",
    "观其用典，并非卖弄书橱之累赘缀饰，而如暗流潜行于平易字面之下，唯识者会心一笑。",
    "暗流潜行",
    "Guān qí yòngdiǎn, bìng fēi màinòng shūchú zhī léizhuì zhuìshì, ér rú ànliú qiánxíng yú píngyì zìmiàn zhīxià, wéi shízhě huìxīn yíxiào.",
    "Masterful allusion runs like an undercurrent beneath plain words, smiling only to knowing readers.",
    "累赘 = cumbersome.",
    "Literature"
  ],
  [
    "zh-c2-53",
    "凡以制度设计消弭人性贪嗔者，恒需铭记激励之锋亦具双刃，稍一失衡便滋生精致套利。",
    "消弭",
    "Fán yǐ zhìdù shèjì xiāomǐ rénxìng tānchēn zhě, héng xū míngjì jīlì zhī fēng yì jù shuāngrèn, shāo yì shīhéng biàn zīshēng jīngzhì tàolì.",
    "Every incentive designed to curb greed bears a second edge inviting clever arbitrage.",
    "消弭 = dissolve/quell.",
    "Economy"
  ],
  [
    "zh-c2-54",
    "这卷宋拓孤本笔意遒劲，虽历火劫而残缺数纸，然金石气象犹扑面而来令观者屏息。",
    "遒劲",
    "Zhè juàn Sòngtà gūběn bǐyì qiújìng, suī lì huǒjié ér cánquē shù zhǐ, rán jīnshí qìxiàng yóu pūmiàn ér lái lìng guānzhě píngxī.",
    "Though fire charred a few leaves, this sole Song rubbing still radiates vigorous stone-carved force.",
    "孤本 = sole surviving copy.",
    "Art"
  ],
  [
    "zh-c2-55",
    "倘以效率之尺丈量一切人间羁绊，则衰老、病痛与悼亡尽皆沦为亟待清零之冗余耗时。",
    "羁绊",
    "Tǎng yǐ xiàolǜ zhī chǐ zhàngliáng yíqiè rénjiān jībàn, zé shuāilǎo, bìngtòng yǔ dàowáng jìn jiē lúnwéi jídài qīnglíng zhī rǒngyú hàoshí.",
    "Measuring human ties purely by efficiency reduces aging, illness, and grief to waste.",
    "羁绊 = deep ties/bonds.",
    "Philosophy"
  ],
  [
    "zh-c2-56",
    "其在宏观财政辩论中之警策，在于点破“低利率常态”非天赐永续，一旦通胀反扑则债务雪球噬骨。",
    "警策",
    "Qí zài hóngguān cáizhèng biànlùn zhōng zhī jǐngcè, zàiyú diǎnpò “dī lìlǜ chángtài” fēi tiāncì yǒngxù, yídàn tōngzhàng fǎnpū zé zhàiwù xuěqiú shìgǔ.",
    "Ultra-low rates are no eternal gift; resurgent inflation turns debt snowballs biting.",
    "警策 = incisive warning.",
    "Macro"
  ],
  [
    "zh-c2-57",
    "所谓史家识见，不在堆砌奇闻轶事，而在穿透层层胜王败寇的修辞迷雾，窥见普通人的生计脉动。",
    "识见",
    "Suǒwèi shǐjiā shíjiàn, bú zài duīqì qíwén yìshì, ér zài chuāntòu céngcéng shèngwáng bàikòu de xiūcí míwù, kuījiàn pǔtōngrén de shēngjì màidòng.",
    "Historical insight pierces victor’s prose to trace the quiet pulse of ordinary livelihoods.",
    "轶事 = anecdote.",
    "History"
  ],
  [
    "zh-c2-58",
    "这批深海热液喷口菌群迥异于地表光合体系，静静昭示生命在绝境硫磺炽流间依然另辟蹊径。",
    "另辟蹊径",
    "Zhè pī shēnhǎi rèyè pēnkǒu jùnqún jiǒngyì yú dìbiǎo guānghé tǐxì, jìngjìng zhāoshì shēngmìng zài juéjìng liúhuáng chìliú jiān yīrán lìngpì xījìng.",
    "Deep-sea vent microbes bypass sunlight completely, forging life from blazing sulfur plumes.",
    "迥异 = starkly distinct.",
    "Science"
  ],
  [
    "zh-c2-59",
    "面对跨世代的气候债台高筑，若当代政治仅顾及选票周期之短促视野，便无异于透支后世生存本金。",
    "债台高筑",
    "Miànduì kuà shìdài de qìhòu zhàitáigāozhù, ruò dāngdài zhèngzhì jǐn gùjí xuǎnpiào zhōuqī zhī duǎncù shìyě, biàn wúyì yú tòuzhī hòushì shēngcún běnjīn.",
    "Short election cycles that postpone climate action mortgage our descendants’ living capital.",
    "债台高筑 idiom.",
    "Climate"
  ],
  [
    "zh-c2-60",
    "其散文不尚铺排华辞，常借一盏隔夜冷茶或半声远巷梆子，便悄然宕开苍凉悠远的岁月空间。",
    "宕开",
    "Qí sǎnwén bú shàng pūpái huácí, cháng jiè yì zhǎn géyè lěngchá huò bànshēng yuǎnxiàng bāngzi, biàn qiǎorán dàngkāi cāngliáng yōuyuǎn de suìyuè kōngjiān.",
    "Overnight cold tea or a distant watchman’s clapper opens vast elegiac time.",
    "宕开 = open out expansively.",
    "Literature"
  ],
  [
    "zh-c2-61",
    "于法理而言，宽容绝非毫无原则的姑息纵容，而系明确边界前提下对异己声音免受公力压制之守护。",
    "姑息纵容",
    "Yú fǎlǐ ér yán, kuānróng juéfēi háowú yuánzé de gūxī zòngróng, ér xì míngquè biānjiè qiántí xià duì yìjǐ shēngyīn miǎnshòu gōnglì yāzhì zhī shǒuhù.",
    "Tolerance is not indulgence; it guards dissenting voices against arbitrary state force.",
    "姑息 = appease weakly.",
    "Law"
  ],
  [
    "zh-c2-62",
    "纵使模型参数浩若烟海，缺乏物理常识与因果介入之纯粹拟合，仍难跨越“理解”与“背诵”之间的深壑。",
    "深壑",
    "Zòngshǐ móxíng cānshù hào ruò yānhǎi, quēfá wùlǐ chángshí yǔ yīnguǒ jièrù zhī chúncuì nǐhé, réng nán kuàyuè “lǐjiě” yǔ “bèisòng” zhījiān de shēnhè.",
    "Vaster parameter seas alone still stumble at the chasm separating fitting from understanding.",
    "浩若烟海 idiom.",
    "Tech"
  ],
  [
    "zh-c2-63",
    "她在比较唐宋瓷窑兴衰时指出，技术秘方固然重要，然真正决定兴亡者往往是河运改道与宫廷风尚转移。",
    "风尚",
    "Tā zài bǐjiào Táng Sòng cíyáo xīngshuāi shí zhǐchū, jìshù mìfāng gùrán zhòngyào, rán zhēnzhèng juédìng xīngwáng zhě wǎngwǎng shì héyùn gǎidào yǔ gōngtíng fēngshàng zhuǎnyí.",
    "Shifting canals and court taste decided kiln fortunes as much as secret glazes.",
    "风尚 = prevailing taste.",
    "Art"
  ],
  [
    "zh-c2-64",
    "倘以“非理性”三字轻易打发群众焦虑，决策者往往因此盲视其背后真切而合理的制度失信痛感。",
    "盲视",
    "Tǎng yǐ “fēilǐxìng” sān zì qīngyì dǎfā qúnzhòng jiāolǜ, juécèzhě wǎngwǎng yīncǐ mángshì qí bèihòu zhēnqiè ér hélǐ de zhìdù shīxìn tònggǎn.",
    "Dismissing public anxiety as irrational blinds leaders to real institutional distrust.",
    "打发 = brush off.",
    "Policy"
  ],
  [
    "zh-c2-65",
    "这座古老山镇以极度克制的石砌挡墙顺应等高线层层退让，令整片聚落如自岩体自然长出般和谐浑成。",
    "浑成",
    "Zhè zuò gǔlǎo shānzhèn yǐ jídù kèzhì de shíqì dǎngqiáng shùnyìng děnggāoxiàn céngcéng tuìràng, lìng zhěngpiàn jùluò rú zì yántǐ zìrán zhǎngchū bān héxié húnchéng.",
    "Contour-following stone terraces make the mountain town appear grown from bedrock.",
    "浑成 = seamlessly natural.",
    "Architecture"
  ],
  [
    "zh-c2-66",
    "在临床决策的灰暗地带，承认“目前尚无定论”之诚实，往往远胜于披上权威外衣之武断处方。",
    "武断",
    "Zài línchuáng juécè de huī’àn dìdài, chéngrèn “mùqián shàng wú dìnglùn” zhī chéngshí, wǎngwǎng yuǎn shèngyú pīshàng quánwēi wàiyī zhī wǔduàn chǔfāng.",
    "Honesty admitting uncertainty outserves overconfident prescriptions dressed in authority.",
    "武断 = arbitrary/dogmatic.",
    "Medicine"
  ],
  [
    "zh-c2-67",
    "这位语言学家辨析“借词”与“底层残存”，揭示出征服者虽改易官方语言，然山川草木之古名常悄然遁入地名延续千载。",
    "底层残存",
    "Zhè wèi yǔyánxuéjiā biànxī “jiècí” yǔ “dǐcéng cáncún”, jiēshì chū zhēngfúzhě suī gǎiyì guānfāng yǔyán, rán shānchuān cǎomù zhī gǔmíng cháng qiǎorán dùnrù dìmíng yánxù qiānzǎi.",
    "Conquerors swap court tongues, yet vanquished peoples survive quietly in river and hill names.",
    "遁入 = slip into.",
    "Linguistics"
  ],
  [
    "zh-c2-68",
    "面对跨周期资本错配之顽疾，唯有剥离隐性刚性兑付幻想，市场风险定价之罗盘方能重归精准灵敏。",
    "刚性兑付",
    "Miànduì kuà zhōuqī zīběn cuòpèi zhī wánjí, wéiyǒu bōlí yǐnxìng gāngxìng duìfù huànxiǎng, shìchǎng fēngxiǎn dìngjià zhī luópán fāng néng chóngguī jīngzhǔn língmǐn.",
    "Ending implicit bailout guarantees restores the market’s compass for real risk.",
    "顽疾 = chronic ailment.",
    "Finance"
  ],
  [
    "zh-c2-69",
    "其剧作看似平淡如家常寒暄，然暗藏之机锋每每于茶杯轻放一瞬悄然引爆人物积郁半生之宿怨。",
    "机锋",
    "Qí jùzuò kànsì píngdàn rú jiācháng hánxuān, rán àncáng zhī jīfēng měiměi yú chábēi qīngfàng yíshùn qiǎorán yǐnbào rénwù jīyù bànshēng zhī sùyuàn.",
    "Casual small talk hides razor-sharp barbs that detonate decades of buried resentment.",
    "宿怨 = old grievance.",
    "Literature"
  ],
  [
    "zh-c2-70",
    "若将学术交流窄化为同温层里彼此点赞的回声室，科学最宝贵的自我纠错免疫机制便将悄然失灵。",
    "同温层",
    "Ruò jiāng xuéshù jiāoliú zhǎihuà wèi tóngwēncéng lǐ bǐcǐ diǎnzàn de huíshēngshì, kēxué zuì bǎoguì de zìwǒ jiūcuò miǎnyì jīzhì biàn jiāng qiǎorán shīlíng.",
    "Turning scholarship into an echo chamber cripples science’s immune system of critique.",
    "失灵 = malfunction.",
    "Academia"
  ],
  [
    "zh-c2-71",
    "观古代水利志载，治水之大忌在于一味筑堤堵截，而上策常在顺势疏浚、予洪水以季节性回旋滞洪之空间。",
    "疏浚",
    "Guān gǔdài shuǐlìzhì zài, zhìshuǐ zhī dàjì zàiyú yíwèi zhùdī dǔjié, ér shàngcè cháng zài shùnshì shūjùn, yǔ hóngshuǐ yǐ jìjiéxìng huíxuán zhìhóng zhī kōngjiān.",
    "Great hydraulic wisdom favors dredging and floodplains over endlessly taller dikes.",
    "滞洪 = flood retention.",
    "Engineering"
  ],
  [
    "zh-c2-72",
    "在当代全球伦理语境下，对极贫地区之疫苗与技术援助绝非施舍怜悯，而系人类命运相依之理性互保。",
    "互保",
    "Zài dāngdài quánqiú lúnlǐ yǔjìng xià, duì jípín dìqū zhī yìmiáo yǔ jìshù yuánzhù juéfēi shīshě liánmǐn, ér xì rénlèi mìngyùn xiāngyī zhī lǐxìng hùbǎo.",
    "Global vaccine aid is never mere charity, but shared insurance for an interconnected species.",
    "施舍 = dispense alms.",
    "Policy"
  ],
  [
    "zh-c2-73",
    "他以冷隽考辨揭开某位名将光辉传记之修辞粉饰，还原其屡屡在粮饷捉襟见肘时陷入残酷取舍之真实困厄。",
    "困厄",
    "Tā yǐ lěngjùn kǎobiàn jiēkāi mǒu wèi míngjiàng guānghuī zhuànjì zhī xiūcí fěnshì, huányuán qí lǚlǚ zài liángxiǎng zhuōjīnjiànzhǒu shí xiànrù cánkù qǔshě zhī zhēnshí kùn’è.",
    "Cool archival work strips glossy myth to expose brutal logistical trade-offs.",
    "困厄 = dire straits.",
    "History"
  ],
  [
    "zh-c2-74",
    "纵然数字档案号称永久保存，然格式迭代与介质退化之无声侵蚀，或令今世史料反较宋刻纸本更易湮灭。",
    "介质退化",
    "Zòngrán shùzì dàng’àn hàochēng yǒngjiǔ bǎocún, rán géshì diédài yǔ jièzhì tuìhuà zhī wúshēng qīnshí, huò lìng jīnshì shǐliào fǎn jiào Sòngkè zhǐběn gèng yì yānmiè.",
    "Bit rot and obsolete formats could erase today’s records faster than Song rag paper.",
    "湮灭 = disappear.",
    "Tech"
  ],
  [
    "zh-c2-75",
    "其书斋悬联云“不激不随”，既道尽处世清醒分寸，亦折射出在汹涌时代狂热前守住本心之孤勇。",
    "不激不随",
    "Qí shūzhāi xuánlián yún “bù jī bù suí”, jì dàojìn chǔshì qīngxǐng fēncun, yì zhéshè chū zài xiōngyǒng shídài kuángrè qián shǒuzhù běnxīn zhī gūyǒng.",
    "“Neither extreme nor conforming” sums up quiet courage against waves of hysteria.",
    "孤勇 = solitary courage.",
    "Culture"
  ],
  [
    "zh-c2-76",
    "当医学检验愈发趋近分子级精准，如何在浩如烟海之偶发异常间克制过度介入，反成考验临床定力之新难关。",
    "过度介入",
    "Dāng yīxué jiǎnyàn yùfā qūjìn fēnzǐjí jīngzhǔn, rúhé zài hàorúyānhǎi zhī ǒufā yìcháng jiān kèzhì guòdù jièrù, fǎn chéng kǎoyàn línchuáng dìnglì zhī xīn nánguān.",
    "Hyper-precise scans test clinical restraint against chasing harmless anomalies.",
    "难关 = tough pass.",
    "Medicine"
  ],
  [
    "zh-c2-77",
    "他在美学史视野中指出，明式家具之榫卯线条虽去尽繁华雕饰，却凭毫厘不爽之力学均衡臻于隽永绝伦之境。",
    "毫厘不爽",
    "Tā zài měixuéshǐ shìyě zhōng zhǐchū, Míngshì jiājù zhī sǔnmǎo xiàntiáo suī qùjìn fánhuá diāoshì, què píng háolíbùshuǎng zhī lìxué jūnhéng zhēn yú juànyǒng juélún zhī jìng.",
    "Ming furniture sheds ornament until hair-exact joinery reaches timeless perfection.",
    "隽永 = lasting charm.",
    "Art"
  ],
  [
    "zh-c2-78",
    "倘若一个企业以短期股价回报作为唯一指南针，其研发投入终将在季度财报之紧箍咒下被悄然削肉补疮。",
    "削肉补疮",
    "Tǎngruò yígè qǐyè yǐ duǎnqī gǔjià huíbào zuòwéi wéiyī zhǐnánzhēn, qí yánfā tóurù zhōng jiāng zài jìdù cáibào zhī jǐngūzhòu xià bèi qiǎorán xuēròu bǔchuāng.",
    "Obsessing over quarterly shares cuts vital R&D bone just to patch near-term skin.",
    "削肉补疮 idiom.",
    "Business"
  ],
  [
    "zh-c2-79",
    "在语言哲学之深水区，“私人语言是否可能”一问悄然动摇了人们将内心体验视作绝对封闭私产之直觉预设。",
    "私产",
    "Zài yǔyán zhéxué zhī shēnshuǐqū, “sīrén yǔyán shìfǒu kěnéng” yí wèn qiǎorán dòngyáo le rénmen jiāng nèixīn tǐyàn shìzuò juéduì fēngbì sīchǎn zhī zhíjué yùshè.",
    "Wittgenstein’s private-language challenge rattles the belief that thought stands wholly private.",
    "动摇 = shake/unsettle.",
    "Philosophy"
  ],
  [
    "zh-c2-80",
    "观乎近代全球能源更迭，从薪柴、煤炭至油气再迈向光电氢能，本质上乃能量密度与熵减效率之层层跃升。",
    "能量密度",
    "Guānhū jìndài quánqiú néngyuán gēngdié, cóng xīnchái, méitàn zhì yóuqì zài màixiàng guāngdiàn qīngnéng, běnzhì shàng nǎi néngliàng mìdù yǔ shāngjiǎn xiàolǜ zhī céngcéng yuèshēng.",
    "Energy transitions climb steadily from wood and coal to denser, cleaner carriers.",
    "乃 = is (literary).",
    "Energy"
  ],
  [
    "zh-c2-81",
    "这座古老驿站残存的石槽与马蹄洼痕，无言诉说着曾有几多行商使节在此拂去风沙、饮马换鞍复踏征途。",
    "饮马换鞍",
    "Zhè zuò gǔlǎo yìzhàn cáncún de shícáo yǔ mǎtí wāhén, wúyán sùshuō zhe céng yǒu jǐ duō hángshāng shǐjié zài cǐ fúqù fēngshā, yìnmǎ huàn’ān fù tà zhēngtú.",
    "Worn stone troughs whisper of merchants and envoys watering steeds before pushing onward.",
    "饮 yìn = give water to.",
    "History"
  ],
  [
    "zh-c2-82",
    "面对日益尖锐之算法推荐偏颇，唯赋予用户自主切换透明排序规则之权柄，数字公共广场方不致沦为狭隘斗兽场。",
    "权柄",
    "Miànduì rìyì jiānruì zhī suànfǎ tuījiàn piānpō, wéi fùyǔ yònghù zìzhǔ qiēhuàn tòumíng páixù guīzé zhī quánbǐng, shùzì gōnggòng guǎngchǎng fāng bú zhì lúnwéi xiá’ài dòushòuchǎng.",
    "Letting citizens pick transparent ranking rules keeps online squares from becoming arenas.",
    "偏颇 = biased.",
    "Tech"
  ],
  [
    "zh-c2-83",
    "她将冰冷的法医档案转化为克制抒情的复调独白，令无数被时代洪流碾过却未留姓名者终于重获回声。",
    "复调",
    "Tā jiāng bīnglěng de fǎyī dàng’àn zhuǎnhuà wèi kèzhì shūqíng de fùdiào dúbái, lìng wúshù bèi shídài hóngliú niǎnguò què wèi liú xìngmíng zhě zhōngyú chónghuò huíshēng.",
    "Polyphonic monologues return voice to unnamed lives flattened by history.",
    "复调 = polyphony.",
    "Literature"
  ],
  [
    "zh-c2-84",
    "在宏观货币史视野里，通胀税之隐蔽性恰如夜行窃贼，不动声色间悄然摊薄了靠薪资与储蓄立命者之积蓄。",
    "通胀税",
    "Zài hóngguān huòbìshǐ shìyě lǐ, tōngzhàngshuì zhī yǐnbìxìng qiàrú yèxíng qièzéi, bùdòngshēngsè jiān qiǎorán tānbó le kào xīnzī yǔ chǔxù lìmìngzhě zhī jīxù.",
    "Inflation taxes savers silently, shaving wage-earners’ nest eggs in the dark.",
    "摊薄 = dilute.",
    "Macro"
  ],
  [
    "zh-c2-85",
    "若将建筑遗存仅仅当作旅游打卡背景板剥离其社区血脉，再光鲜之仿古街区亦不过是一具毫无呼吸的精装标本。",
    "精装标本",
    "Ruò jiāng jiànzhù yícún jǐnjǐn dàngzuò lǚyóu dǎkǎ bèijǐngbǎn bōlí qí shèqū xuèmài, zài guāngxiān zhī fǎnggǔ jiēqū yì búguò shì yí jù háowú hūxī de jīngzhuāng biāoběn.",
    "Heritage divorced from living neighbors freezes into a glossy taxidermy street.",
    "血脉 = lifeblood.",
    "Urbanism"
  ],
  [
    "zh-c2-86",
    "其批评文风犀利而不流于刻薄，每于针砭积弊之后必预留一寸理性修缮之门径，令被批者亦难生怨怼。",
    "怨怼",
    "Qí pīpíng wénfēng xīlì ér bù liúyú kèbó, měi yú zhēnbiān jībì zhīhòu bì yùliú yí cùn lǐxìng xiūshàn zhī ménjìng, lìng bèi pīzhě yì nán shēng yuànduì.",
    "Sharp yet generous criticism leaves a constructive door open even for its targets.",
    "怨怼 = resentment.",
    "Media"
  ],
  [
    "zh-c2-87",
    "从量子多体纠缠前沿观之，经典直觉中“彼此独立之局部实体”竟或系更深层整体关系网络所涌现之表象。",
    "关系网络",
    "Cóng liàngzǐ duōtǐ jiūchán qiányán guānzhī, jīngdiǎn zhíjué zhōng “bǐcǐ dúlì zhī júbù shítǐ” jìng huò xì gèng shēncéng zhěngtǐ guānxì wǎngluò suǒ yǒngxiàn zhī biǎoxiàng.",
    "Quantum entanglement hints “separate objects” emerge from a deeper web of relations.",
    "纠缠 = entanglement.",
    "Science"
  ],
  [
    "zh-c2-88",
    "当一国司法独立沦为党争棋子，即便经济一度看似烈火烹油，长线资本仍会悄然撤离那片失却确定性之疆域。",
    "烈火烹油",
    "Dāng yì guó sīfǎ dúlì lúnwéi dǎngzhēng qízi, jíbiàn jīngjì yídù kànsì lièhuǒ pēngyóu, chángxiàn zīběn réng huì qiǎorán chèlí nà piàn shīquè quèdìngxìng zhī jiāngyù.",
    "Politicized courts scare patient capital away even during roaring booms.",
    "烈火烹油 idiom.",
    "Law"
  ],
  [
    "zh-c2-89",
    "这位古琴学者考证失传谱集时，借打谱之法以指下气息反复试错，令沉寂三百余载之古曲重新吐出苍茫松风。",
    "打谱",
    "Zhè wèi gǔqín xuézhě kǎozhèng shīchuán pǔjí shí, jiè dǎpǔ zhī fǎ yǐ zhǐxià qìxī fǎnfù shìcuò, lìng chénjì sānbǎi yú zǎi zhī gǔqǔ chóngxīn tǔchū cāngmáng sōngfēng.",
    "Through patient tablature reconstruction, three-century-silent pieces breathe pine wind again.",
    "打谱 = realize old guqin score.",
    "Music"
  ],
  [
    "zh-c2-90",
    "在生态恢复实践中，切忌以单一速生外来树种制造虚假绿意，须耐心抚育乔灌草多层乡土群落方能重建完整食物网。",
    "食物网",
    "Zài shēngtài huīfù shíjiàn zhōng, qièjì yǐ dānyī sùshēng wàilái shùzhǒng zhìzào xūjiǎ lǜyì, xū nàixīn fǔyù qiáo guàn cǎo duōcéng xiāngtǔ qúnluò fāng néng chóngjiàn wánzhěng shíwùwǎng.",
    "Monoculture fast-growers fake green cover; layered native flora rebuilds real food webs.",
    "乔灌草 = trees, shrubs, herbs.",
    "Ecology"
  ],
  [
    "zh-c2-91",
    "其在商业战略论述中点破，真正险峻之颠覆往往并非来自正面强攻之劲敌，而在起于边缘、为巨头嗤之以鼻之简陋替代。",
    "嗤之以鼻",
    "Qí zài shāngyè zhànlüè lùnshù zhōng diǎnpò, zhēnzhèng xiǎnjùn zhī diānfù wǎngwǎng bìng fēi láizì zhèngmiàn qiánggōng zhī jìngdí, ér zài qǐ yú biānyuán, wèi jùtóu chīzhīyǐbí zhī jiǎnlòu tìdài.",
    "Disruption rarely storms the front gate; it sneaks up as a modest tool giants scoff at.",
    "嗤之以鼻 idiom.",
    "Strategy"
  ],
  [
    "zh-c2-92",
    "倘以历史纵深眼光审视今日焦虑，便知人类每次遇上印刷术、电报或蒸汽机之际，皆曾陷入同样激烈之失语与重构。",
    "失语",
    "Tǎng yǐ lìshǐ zòngshēn yǎnguāng shěnshì jīnrì jiāolǜ, biàn zhī rénlèi měi cì yùshàng yìnshuāshù, diànbào huò zhēngqìjī zhī jì, jiē céng xiànrù tóngyàng jīliè zhī shīyǔ yǔ chónggòu.",
    "Every leap from print to steam plunged humanity briefly into similar bewilderment and remake.",
    "纵深 = historical depth.",
    "History"
  ],
  [
    "zh-c2-93",
    "这座港口古城留存的航海星盘与多语种契书，宛如散落于时光礁石上的贝壳，拼凑出早期人类彼此好奇而非畏惧的证据。",
    "航海星盘",
    "Zhè zuò gǎngkǒu gǔchéng liúcún de hánghǎi xīngpán yǔ duō yǔzhǒng qìshū, wǎnrú sànluò yú shíguāng jiāoshí shàng de bèiké, pīncòu chū zǎoqī rénlèi bǐcǐ hàoqí ér fēi wèijù de zhèngjù.",
    "Astrolabes and polyglot deeds record early peoples curious about, not fearful of, strangers.",
    "贝壳 = seashells.",
    "History"
  ],
  [
    "zh-c2-94",
    "真正的批评勇气并非挥舞绝对真理之大棒肆意裁断，而系在众口铄金之际仍敢替微弱少数辩护其提问之正当权。",
    "众口铄金",
    "Zhēnzhèng de pīpíng yǒngqì bìng fēi huīwǔ juéduì zhēnlǐ zhī dàbàng sìyì cáiduàn, ér xì zài zhòngkǒushuòjīn zhī jì réng gǎn tì wēiruò shǎoshù biànhù qí tíwèn zhī zhèngdàngquán.",
    "Courageous critique defends a lone questioner’s right to ask amid roaring consensus.",
    "众口铄金 idiom.",
    "Law"
  ],
  [
    "zh-c2-95",
    "其画论崇尚“气韵生动”，以为笔墨虽具骨法结构，若失却天地间那一口呼吸流转，便终究只是死板皮囊。",
    "皮囊",
    "Qí huàlùn chóngshàng “qìyùn shēngdòng”, yǐwéi bǐmò suī jù gǔfǎ jiégòu, ruò shīquè tiāndì jiān nà yì kǒu hūxī liúzhuǎn, biàn zhōngjiū zhǐshì sǐbǎn pínáng.",
    "Exact brushwork without living breath remains a hollow skin.",
    "气韵 = vital spirit.",
    "Art"
  ],
  [
    "zh-c2-96",
    "面对跨学科知识裂解加剧，能于量子物理、古典诗学与市井经验间自由渡船之通识教育正愈显稀缺珍贵。",
    "渡船",
    "Miànduì kuà xuékē zhīshi lièjiě jiājù, néng yú liàngzǐ wùlǐ, gǔdiǎn shīxué yǔ shìjǐng jīngyàn jiān zìyóu dùchuán zhī tōngshí jiàoyù zhèng yùxiǎn xīquē zhēnguì.",
    "Liberal arts ferrying minds between physics, poetry, and street life grow rarer each year.",
    "裂解 = splinter.",
    "Education"
  ],
  [
    "zh-c2-97",
    "若忽视日常照护、育儿与陪伴等难以折算成GDP之无酬劳动，再精密的宏观国民账户亦不过残缺半部账本。",
    "无酬劳动",
    "Ruò hūshì rìcháng zhàohù, yù’ér yǔ péibàn děng nányǐ zhésuàn chéng GDP zhī wúchóu láodòng, zài jīngmì de hóngguān guómín zhànghù yì búguò cánquē bànbù zhàngběn.",
    "Omitting unpaid caregiving leaves GDP accounting half-blind to what sustains life.",
    "折算 = convert into money.",
    "Economy"
  ],
  [
    "zh-c2-98",
    "他以简练白话通释艰深佛教哲学典籍，既不失义理筋骨之严密，又令普通读者于灯下展卷时豁然开朗。",
    "豁然开朗",
    "Tā yǐ jiǎnliàn báihuà tōngshì jiānshēn Fójiào zhéxué diǎnjí, jì bù shī yìlǐ jīngǔ zhī yánmì, yòu lìng pǔtōng dúzhě yú dēngxià zhǎnjuàn shí huòrán kāilǎng.",
    "Plain modern prose preserves rigor while opening sudden daylight for ordinary readers.",
    "豁然开朗 idiom.",
    "Philosophy"
  ],
  [
    "zh-c2-99",
    "当人世功名如过眼云烟终归沉寂，惟诚实度过之每个当下、温柔相待之每份情谊，仍于时光深处静静生辉。",
    "过眼云烟",
    "Dāng rénshì gōngmíng rú guòyǎn yúnyān zhōng guī chénjì, wéi chéngshí dùguò zhī měi gè dāngxià, wēnróu xiāngdài zhī měi fèn qíngyì, réng yú shíguāng shēnchù jìngjìng shēnghuī.",
    "Titles drift like passing smoke; only lived honesty and kindness stay luminous.",
    "过眼云烟 idiom.",
    "Philosophy"
  ],
  [
    "zh-c2-100",
    "纵然前路苍茫多变，能常怀赤子之心观万象、以清醒理智衡取舍，便足以在浮沉世事中稳守一方安宁乾坤。",
    "一方安宁",
    "Zòngrán qiánlù cāngmáng duōbiàn, néng cháng huái chìzǐ zhī xīn guān wànxiàng, yǐ qīngxǐng lǐzhì héng qǔshě, biàn zúyǐ zài fúchén shìshì zhōng wěnshǒu yìfāng ānníng qiánkūn.",
    "Meeting change with wonder and clear judgment anchors inner peace amid the storm.",
    "乾坤 = cosmos/world.",
    "Mindset"
  ],
  [
    "zh-c2-101",
    "昔人所言“知行合一”，并非口头反复复诵信条，而在将每一念善意与每一分清醒落于具体微末之践履。",
    "践履",
    "Xīrén suǒ yán “zhīxíng héyī”, bìng fēi kǒutóu fǎnfù fùsòng xìntiáo, ér zài jiāng měi yí niàn shànyì yǔ měi yì fēn qīngxǐng luò yú jùtǐ wēimò zhī jiànlǚ.",
    "Unity of knowledge and action means grounding conviction in tiny concrete deeds.",
    "践履 = put into practice.",
    "Philosophy"
  ],
  [
    "zh-c2-102",
    "观其行文之节制，通篇未见一声愤慨疾呼，然事实本身并置所迸发之寒意竟令读者如芒在背。",
    "如芒在背",
    "Guān qí xíngwén zhī jiézhì, tōngpiān wèi jiàn yì shēng fènkǎi jíhū, rán shìshí běnshēn bìngzhì suǒ bèngfā zhī hányì jìng lìng dúzhě rúmángzàibèi.",
    "Not one shouted line appears, yet bare facts set side by side prickle down the spine.",
    "如芒在背 idiom.",
    "Literature"
  ],
  [
    "zh-c2-103",
    "凡沉迷于打造“完美乌托邦蓝图”者，常因轻蔑凡俗人性之幽暗与局限，终将理想国度拖入冷酷整肃。",
    "凡俗人性",
    "Fán chénmí yú dǎzào “wánměi wūtuōbāng lántú” zhě, cháng yīn qīngmiè fánsú rénxìng zhī yōu’àn yǔ júxiàn, zhōng jiāng lǐxiǎng guódù tuōrù lěngkù zhěngsù.",
    "Utopian blueprints scorning human flaw routinely harden into cold coercion.",
    "整肃 = purge/rectify.",
    "History"
  ],
  [
    "zh-c2-104",
    "这批在古井淤泥中完好封存的汉代简牍，将彼时县衙里借粮、争田与驿递误期之琐屑百态纤毫毕现。",
    "纤毫毕现",
    "Zhè pī zài gǔjǐng yūnì zhōng wánhǎo fēngcún de Hàndài jiǎndú, jiāng bǐshí xiànyá lǐ jièliáng, zhēngtián yǔ yìdì wùqī zhī suǒxiè bǎitài xiānháobìxiàn.",
    "Mud-sealed Han slips show grain loans, land squabbles, and late couriers in crisp detail.",
    "纤毫毕现 idiom.",
    "History"
  ],
  [
    "zh-c2-105",
    "倘若以“客观中立”为遁词拒绝对显见非义表态，此种所谓超然往往不过系强权秩序之默许附庸。",
    "遁词",
    "Tǎngruò yǐ “kèguān zhōnglì” wèi dùncí jùjué duì xiǎnjiàn fēiyì biǎotài, cǐ zhǒng suǒwèi chāorán wǎngwǎng búguò xì qiángquán zhìxù zhī mòxǔ fùyōng.",
    "Hiding behind “neutrality” amid plain injustice quietly serves the strong.",
    "遁词 = evasive pretext.",
    "Ethics"
  ],
  [
    "zh-c2-106",
    "其在音乐美学中之卓识，在于指出复调声部之独立平等，恰如多元社会里各异声音彼此照亮而不互吞没。",
    "卓识",
    "Qí zài yīnyuè měixué zhōng zhī zhuóshí, zàiyú zhǐchū fùdiào shēngbù zhī dúlì píngděng, qiàrú duōyuán shèhuì lǐ gèyì shēngyīn bǐcǐ zhàoliàng ér bù hù tūnmò.",
    "Polyphony models plural society: distinct voices illuminating one another without erasure.",
    "卓识 = penetrating insight.",
    "Music"
  ],
  [
    "zh-c2-107",
    "面对跨周期资产泡沫，历史一再验证人们最易轻信之谎言，莫过于在狂热顶点宣称旧有估值铁律业已作古。",
    "业已作古",
    "Miànduì kuà zhōuqī zīchǎn pàomò, lìshǐ yízài yànzhèng rénmen zuì yì qīngxìn zhī huǎngyán, mòguòyú zài kuángrè dǐngdiǎn xuānchēng jiùyǒu gūzhí tiělǜ yèyǐ zuògǔ.",
    "At every bubble peak, crowds gladly believe gravity and valuation rules have retired.",
    "作古 = become bygone.",
    "Finance"
  ],
  [
    "zh-c2-108",
    "这座古老藏经洞历经千年风沙而彩绘犹存，既见证佛教东传之宏大叙事，亦铭刻无名画师卑微虔诚之指温。",
    "指温",
    "Zhè zuò gǔlǎo cángjīngdòng lìjīng qiānnián fēngshā ér cǎihuì yóucún, jì jiànzhèng Fójiào dōngchuán zhī hóngdà xùshì, yì míngkè wúmíng huàshī bēiwēi qiánchéng zhī zhǐwēn.",
    "Millennium-old cave murals hold grand history beside unnamed painters’ warm hands.",
    "虔诚 = devout.",
    "Art"
  ],
  [
    "zh-c2-109",
    "当语言被简化为算法可快速聚类之标签词云，那些游移于黑白之间的微妙愧疚与眷恋便愈发难以安放。",
    "游移",
    "Dāng yǔyán bèi jiǎnhuà wèi suànfǎ kě kuàisù jùlèi zhī biāoqiān cíyún, nàxiē yóuyí yú hēibái zhījiān de wēimiào kuìjiù yǔ juànliàn biàn yùfā nányǐ ānfàng.",
    "Tag clouds flatten speech until fragile guilt and tenderness lose a home.",
    "聚类 = cluster.",
    "Linguistics"
  ],
  [
    "zh-c2-110",
    "从系统韧性角度审视，过度追求“零冗余极限效率”恰似将琴弦绷至断裂临界，稍遇微震便满盘皆碎。",
    "满盘皆碎",
    "Cóng xìtǒng rènxìng jiǎodù shěnshì, guòdù zhuīqiú “líng rǒngyú jíxiàn xiàolǜ” qiàrú jiāng qínxián bēngzhì duànliè línjiè, shāo yù wēizhèn biàn mǎnpán jiēsuì.",
    "Zero-slack efficiency tunes strings right to snapping; one jolt shatters all.",
    "临界 = critical threshold.",
    "Engineering"
  ],
  [
    "zh-c2-111",
    "她在分析古代医学典籍时辨析，阴阳五行并非粗糙物理学假说，而系前现代临床观察人体动态平衡之隐喻网。",
    "隐喻网",
    "Tā zài fēnxī gǔdài yīxué diǎnjí shí biànxī, yīnyáng wǔxíng bìng fēi cūcāo wùlǐxué jiǎshuō, ér xì qián xiàndài línchuáng guānchá réntǐ dòngtài pínghéng zhī yǐnyùwǎng.",
    "Classical yin-yang theory acted less as crude physics than a map of dynamic balance.",
    "典籍 = classics.",
    "Medicine"
  ],
  [
    "zh-c2-112",
    "倘以单一绩效考评尺码套用科研院所，短期可量化之文章势必挤出需跨十年积淀方得破壁之冷门探索。",
    "积淀",
    "Tǎng yǐ dānyī jìxiào kǎopíng chǐmǎ tàoyòng kēyán yuànsuǒ, duǎnqī kě liànghuà zhī wénzhāng shìbì jǐchū xū kuà shí nián jīdiàn fāng dé pòbì zhī lěngmén tànsuǒ.",
    "One-size KPIs crowd out slow, decade-long inquiries in obscure corners.",
    "积淀 = long accumulation.",
    "Academia"
  ],
  [
    "zh-c2-113",
    "其法政随笔一语道破：权力制衡最脆弱之环节并非条文漏洞，而在公民日渐厌倦公共事务后所拱手让出之监督权。",
    "拱手让出",
    "Qí fǎzhèng suíbǐ yìyǔ dàopò: quánlì zhìhéng zuì cuìruò zhī huánjié bìng fēi tiáowén lòudòng, ér zài gōngmín rìjiàn yànjuàn gōnggòng shìwù hòu suǒ gǒngshǒu ràngchū zhī jiāndūquán.",
    "Checks weaken less from legal gaps than citizens shrugging off quiet vigilance.",
    "拱手 = hand over meekly.",
    "Law"
  ],
  [
    "zh-c2-114",
    "纵然岁月将古老石桥表面磨损得圆润如玉，其底下暗拱借力学导流化解千载洪峰之匠心依然毫发无损。",
    "毫发无损",
    "Zòngrán suìyuè jiāng gǔlǎo shíqiáo biǎomiàn mósǔn de yuánrùn rú yù, qí dǐxià àngǒng jiè lìxué dǎoliú huàjiě qiānzǎi hóngfēng zhī jiàngxīn yīrán háofàwúsǔn.",
    "Centuries polished the bridge’s stones to jade while its hidden arches stay unharmed.",
    "毫发无损 idiom.",
    "Architecture"
  ],
  [
    "zh-c2-115",
    "当人造影像逼真至难以辨认，眼见为实这一亘古常识遂告瓦解，社会信任不得不重新依托于可验证之来源链。",
    "亘古",
    "Dāng rénzào yǐngxiàng bīzhēn zhì nányǐ biànrèn, yǎnjiànwéishí zhè yí gèngǔ chángshí suì gào wǎjiě, shèhuì xìnrèn bùdé bù chóngxīn yītuō yú kě yànzhèng zhī láiyuánliàn.",
    "Photoreal fakes retire “seeing is believing” in favor of signed provenance.",
    "亘古 = age-old.",
    "Tech"
  ],
  [
    "zh-c2-116",
    "这位气候史家提醒，莫将古文明消亡草率归罪于单次旱灾，真正压垮帝国的往往是天灾叠加财政失能与信任瓦解。",
    "叠加",
    "Zhè wèi qìhòushǐjiā tíxǐng, mò jiāng gǔ wénmíng xiāowáng cǎoshuài guīzuì yú dān cì hànzāi, zhēnzhèng yākuǎ dìguó de wǎngwǎng shì tiānzāi diéjiā cáizhèng shīnéng yǔ xìnrèn wǎjiě.",
    "Empires rarely fall to one drought alone; climate shocks compound fiscal rot.",
    "草率 = hastily.",
    "Climate"
  ],
  [
    "zh-c2-117",
    "其诗风冷澈如秋霜，字面绝无煽情叹词，却在残荷孤影与晚钟微响间悄然震颤着存在本身之荒凉与温柔。",
    "冷澈",
    "Qí shīfēng lěngchè rú qiūshuāng, zìmiàn jué wú shānqíng tàncí, què zài cánhé gūyǐng yǔ wǎnzhōng wēixiǎng jiān qiǎorán zhènchàn zhe cúnzài běnshēn zhī huāngliáng yǔ wēnróu.",
    "Cool autumn-frost verse shimmers gently between lotus stalks and evening bells.",
    "残荷 = withered lotus.",
    "Literature"
  ],
  [
    "zh-c2-118",
    "在当代经济学前沿，理性人假说虽助建模简洁优美，却常在群体恐慌与从众狂热席卷市场之际露拙失效。",
    "露拙",
    "Zài dāngdài jīngjìxué qiányán, lǐxìngrén jiǎshuō suī zhù jiànmó jiǎnjié yōuměi, què cháng zài qúntǐ kǒnghuāng yǔ cóngzhòng kuángrè xíjuǎn shìchǎng zhī jì lùzhuō shīxiào.",
    "Neat rational-agent models stumble sharply once herd panic sweeps trading floors.",
    "露拙 = show weakness.",
    "Economy"
  ],
  [
    "zh-c2-119",
    "倘能以博物学家般的耐心凝视一草一木，方知所谓“宏伟风景”原是由无数卑微生命精密协作编织而成。",
    "精密协作",
    "Tǎng néng yǐ bówùxuéjiā bān de nàixīn níngshì yì cǎo yì mù, fāng zhī suǒwèi “hóngwěi fēngjǐng” yuán shì yóu wúshù bēiwēi shēngmìng jīngmì xiézuò biānzhī ér chéng.",
    "Look closely like a naturalist: grand vistas are woven by humble living things.",
    "博物 = natural history.",
    "Ecology"
  ],
  [
    "zh-c2-120",
    "其在总结一生办刊心得时唯留八字：“不媚于俗，不苛于人”，恰道尽独立文化批评最难得之清朗风骨。",
    "风骨",
    "Qí zài zǒngjié yìshēng bànkān xīndé shí wéi liú bā zì: “bú mèi yú sú, bù kē yú rén”, qià dàojìn dúlì wénhuà pīpíng zuì nándé zhī qīnglǎng fēnggǔ.",
    "“Never flatter fashion, never be cruel to people” sums up noble editorial grit.",
    "风骨 = integrity/backbone.",
    "Media"
  ],
  [
    "zh-c2-121",
    "这座港口古城保存着宋代水门闸槽与多语碑刻， 静默地见证着海洋贸易如何以柔韧之力穿透陆权高墙。",
    "水门",
    "Zhè zuò gǎngkǒu gǔchéng bǎocún zhe Sòngdài shuǐmén zhácáo yǔ duōyǔ bēikè, jìngmò de jiànzhèng zhe hǎiyáng màoyì rúhé yǐ róurèn zhī lì chuāntòu lùquán gāoqiáng.",
    "Song sluice gates and multilingual stelae quietly testify to trade breaching walls.",
    "碑刻 = inscribed stele.",
    "History"
  ],
  [
    "zh-c2-122",
    "当医学与算法共舞，最易遗忘之真理在于：患者赴诊所求者往往非冷冰冰的概率百分比，而系惊惧中的一丝托付。",
    "托付",
    "Dāng yīxué yǔ suànfǎ gòngwǔ, zuì yì yíwàng zhī zhēnlǐ zàiyú: huànzhě fù zhěnsuǒ qiúzhě wǎngwǎng fēi lěngbīngbīng de gàilǜ bǎifēnbǐ, ér xì jīngjù zhōng de yì sī tuōfù.",
    "Patients arrive seeking not mere odds, but someone worthy of quiet trust in fear.",
    "赴 = go to.",
    "Medicine"
  ],
  [
    "zh-c2-123",
    "若将人类语言纯粹视作信息压缩编码管线，则诗歌里的回环往复、欲言又止与废话寒暄便皆成无法解释之悖论。",
    "欲言又止",
    "Ruò jiāng rénlèi yǔyán chúncuì shìzuò xìnxī yāsuō biānmǎ guǎnxiàn, zé shīgē lǐ de huíhuán wǎngfù, yùyányòuzhǐ yǔ fèihuà hánxuān biàn jiē chéng wúfǎ jiěshì zhī bèilùn.",
    "If speech were pure compression, poetic hesitation and warm small talk make no sense.",
    "欲言又止 idiom.",
    "Linguistics"
  ],
  [
    "zh-c2-124",
    "他在国际安全研究中警告，误判对手之恐惧往往较野心本身更易引发灾难性的安全困境螺旋升级。",
    "安全困境",
    "Tā zài guójì ānquán yánjiū zhōng jǐnggào, wùpàn duìshǒu zhī kǒngjù wǎngwǎng jiào yěxīn běnshēn gèng yì yǐnfā zāinànxìng de ānquán kùnjìng luóxuán shēngjí.",
    "Misreading a rival’s fear sparks spiral escalation faster than raw ambition.",
    "螺旋 = spiral.",
    "Policy"
  ],
  [
    "zh-c2-125",
    "这幅八大山人孤鸟墨迹笔势峭拔，寥寥数笔便将亡国遗民积郁胸臆之冷眼傲骨尽数化入无边空白。",
    "冷眼傲骨",
    "Zhè fú Bādà Shānrén gūniǎo mòjì bǐshì qiàobá, liáoliáo shù bǐ biàn jiāng wángguó yímín jīyù xiōngyì zhī lěngyǎn àogǔ jìnshù huàrù wúbiān kòngbái.",
    "A lone ink bird holds defiant grief across vast untouched silence.",
    "峭拔 = precipitous/bold.",
    "Art"
  ],
  [
    "zh-c2-126",
    "从演进视角审视，真正经受住数代更迭之伟大商业组织，往往将“自我颠覆之制度许可”置于护城河之前。",
    "自我颠覆",
    "Cóng yǎnjìn shìjiǎo shěnshì, zhēnzhèng jīngshòu zhù shùdài gēngdié zhī wěidà shāngyè zǔzhī, wǎngwǎng jiāng “zìwǒ diānfù zhī zhìdù xǔkě” zhìyú hùchénghé zhīqián.",
    "Enduring firms prize permission to cannibalize themselves above old moats.",
    "更迭 = alternate/replace.",
    "Strategy"
  ],
  [
    "zh-c2-127",
    "当消费主义将一切节庆压缩成倒计时折扣，古老节气背后人与天地节律同频共振的敬畏便日渐稀薄。",
    "同频共振",
    "Dāng xiāofèizhǔyì jiāng yíqiè jiéqìng yāsuō chéng dàojìshí zhékoù, gǔlǎo jiéqì bèihòu rén yǔ tiāndì jiélǜ tóngpín gòngzhèn de jìngwèi biàn rìjiàn xībó.",
    "Countdown sales thin out ancient awe aligning life with seasonal rhythms.",
    "稀薄 = thin/sparse.",
    "Culture"
  ],
  [
    "zh-c2-128",
    "这位地质学家提醒公众，人类全部都市文明皆筑于一片仅具相对平静假象的薄脆地壳板块拼缝之上。",
    "板块拼缝",
    "Zhè wèi dìzhì xuéjiā tíxǐng gōngzhòng, rénlèi quánbù dūshì wénmíng jiē zhù yú yí piàn jǐn jù xiāngduì píngjìng jiǎxiàng de báocuì dìqiào bǎnkuài pīnfèng zhīshàng.",
    "All our cities rest atop restless seams of thin crust mimicking permanence.",
    "薄脆 = thin and brittle.",
    "Science"
  ],
  [
    "zh-c2-129",
    "在法理史的长河里，程序看似繁琐冗慢，然无数惨痛历史教训昭示：凡图省事而绕开程序者，必以公义沦丧偿之。",
    "沦丧",
    "Zài fǎlǐshǐ de chánghé lǐ, chéngxù kànsì fánsuǒ rǒngmàn, rán wúshù cǎntòng lìshǐ jiàoxùn zhāoshì: fán tú shěngshì ér ràokāi chéngxù zhě, bì yǐ gōngyì lúnsàng cháng zhī.",
    "Due process looks slow until shortcuts prove paid in vanished justice.",
    "沦丧 = be lost/corrupted.",
    "Law"
  ],
  [
    "zh-c2-130",
    "其书论常言“书者，如也”——并非机械描摹楷则，而系一笔一画间不知不觉泄露出作者胸襟之局促抑或坦荡。",
    "胸襟",
    "Qí shūlùn cháng yán “shūzhě, rú yě” — bìng fēi jīxiè miáomó kǎizé, ér xì yìbǐ yíhuà jiān bùzhībùjué xièlòu chū zuòzhě xiōngjīn zhī júcù yìhuò tǎndàng.",
    "Calligraphy betrays breadth of spirit or pettiness inside every quiet stroke.",
    "抑或 = or else.",
    "Art"
  ],
  [
    "zh-c2-131",
    "若将教育狭义理解为筛选高分者之高速漏斗，便会无意间将无数虽晚熟却极富韧性与创造力之灵魂提前弃置。",
    "晚熟",
    "Ruò jiāng jiàoyù xiáyì lǐjiě wèi shāixuǎn gāofēnzhě zhī gāosù lòudǒu, biàn huì wúyìjiān jiāng wúshù suī wǎnshú què jí fù rènxìng yǔ chuàngzàolì zhī línghún tíqián qìzhì.",
    "Turning schools into speed funnels discards late bloomers rich in grit and wonder.",
    "弃置 = cast aside.",
    "Education"
  ],
  [
    "zh-c2-132",
    "面对跨地域极端干旱叠加能源转型阵痛，流域协同分配机制的公正透明度正决定合作能否抵御短期政治短视。",
    "政治短视",
    "Miànduì kuà dìyù jíduān gānhàn diéjiā néngyuán zhuǎnxíng zhèntòng, liúyù xiétóng fēnpèi jīzhì de gōngzhèng tòumíngdù zhèng juédìng hézuò néngfǒu dǐyù duǎnqī zhèngzhì duǎnshì.",
    "Transparent basin-sharing keeps drought cooperation steady against short-term politics.",
    "协同 = collaborate.",
    "Climate"
  ],
  [
    "zh-c2-133",
    "这位小说家擅长在宏大历史裂变缝隙间，专拣一把失落钥匙或半封未寄家书，悄然撬开整座时代的心灵暗门。",
    "心灵暗门",
    "Zhè wèi xiǎoshuōjiā shàncháng zài hóngdà lìshǐ lièbiàn fèngxì jiān, zhuān jiǎn yì bǎ shīluò yàoshi huò bàn fēng wèi jì jiāshū, qiǎorán qiàokāi zhěng zuò shídài de xīnlíng ànmén.",
    "One lost key or unsent letter pries open an entire era’s hidden heart.",
    "撬开 = pry open.",
    "Literature"
  ],
  [
    "zh-c2-134",
    "当全球资本市场陷入无差别流动性恐慌，资产间往日看似稳固之低相关性系数往往于瞬间趋近于一。",
    "相关性",
    "Dāng quánqiú zīběn shìchǎng xiànrù wú chābié liúdòngxìng kǒnghuāng, zīchǎn jiān wǎngrì kànsì wěngù zhī dī xiāngguānxìng xìshù wǎngwǎng yú shùnjiān qūjìn yú yī.",
    "In true liquidity panics, comforting low correlations jump straight toward one.",
    "趋近 = approach.",
    "Finance"
  ],
  [
    "zh-c2-135",
    "这座古老藏书楼坚持以防蠹天然樟木架与微湿度自然调温护书，静守着纸页跨越数世纪依然柔韧微香之奇迹。",
    "防蠹",
    "Zhè zuò gǔlǎo cángshūlóu jiānchí yǐ fángdù tiānrán zhāngmùjià yǔ wēi shīdù zìrán tiáowēn hùshū, jìngshǒu zhe zhǐyè kuàyuè shù shìjì yīrán róurèn wēixiāng zhī qíjì.",
    "Camphorwood shelves and steady air keep centuries-old leaves supple and fragrant.",
    "蠹 dù = bookworm.",
    "Culture"
  ],
  [
    "zh-c2-136",
    "从进化医学视角观之，现代都市中骤增的过敏、代谢紊乱与慢性焦虑，多系古老基因与剧变环境之间失配之苦果。",
    "失配",
    "Cóng jìnhuà yīxué shìjiǎo guānzhī, xiàndài dūshì zhōng zhòuzēng de guòmǐn, dàixiè wěnluàn yǔ mànxìng jiāolǜ, duō xì gǔlǎo jīyīn yǔ jùbiàn huánjìng zhījiān shīpèi zhī kǔguǒ.",
    "Rising allergies and stress reveal ancient bodies mismatched with abrupt urban life.",
    "苦果 = bitter fruit.",
    "Medicine"
  ],
  [
    "zh-c2-137",
    "他在评析当代公共知识分子角色时警惕，一旦书斋思辨急于迎合掌声流量，学者便失却了最珍贵之独立冷眼。",
    "冷眼",
    "Tā zài píngxī dāngdài gōnggòng zhīshi fènzǐ juésè shí jǐngtì, yídàn shūzhāi sībiàn jíyú yínghé zhǎngshēng liúliàng, xuézhě biàn shīquè le zuì zhēnguì zhī dúlì lěngyǎn.",
    "Chasing applause robs scholars of cool independent perspective.",
    "冷眼 = detached clear eye.",
    "Academia"
  ],
  [
    "zh-c2-138",
    "若忽视不同文明对“时间”之迥异构想——循环再生抑或线性救赎——跨文化对话便极易陷入各说各话之浅层错位。",
    "迥异构想",
    "Ruò hūshì bùtóng wénmíng duì “shíjiān” zhī jiǒngyì gòuxiǎng — xúnhuán zàishēng yìhuò xiànxìng jiùshú — kuàwénhuà duìhuà biàn jíyì xiànrù gèshuōgèhuà zhī qiǎncéng cuòwèi.",
    "Forgetting circular versus linear views of time makes cross-cultural talks pass in the dark.",
    "错位 = misalignment.",
    "Philosophy"
  ],
  [
    "zh-c2-139",
    "纵使精密仪轨能暂维表面肃穆，唯有直面过往创伤、以诚实史观彼此和解，社群方能走出宿怨循环重获新生。",
    "和解",
    "Zòngshǐ jīngmì yíguǐ néng zànwéi biǎomiàn sùmù, wéiyǒu zhímiàn guòwǎng chuāngshāng, yǐ chéngshí shǐguān bǐcǐ héjiě, shèqún fāng néng zǒuchū sùyuàn xúnhuán chónghuò xīnshēng.",
    "Only honest memory and reconciliation break inherited cycles of grievance.",
    "仪轨 = ritual forms.",
    "History"
  ],
  [
    "zh-c2-140",
    "他在比较东西方悲喜审美时点明，真正的幽默从不以践踏弱者为乐，而系清醒看破荒诞后依然温柔拥抱生活。",
    "拥抱生活",
    "Tā zài bǐjiào dōngxīfāng bēixǐ shěnměi shí diǎnmíng, zhēnzhèng de yōumò cóng bù yǐ jiàntà ruòzhě wèi lè, ér xì qīngxǐng kānpò huāngdàn hòu yīrán wēnróu yōngbào shēnghuó.",
    "True humor mocks the absurd without punching down, hugging life with eyes wide open.",
    "荒诞 = absurdity.",
    "Literature"
  ],
  [
    "zh-c2-141",
    "当企业过度迷信精益外包以美化短期资本回报率，一旦地缘飓风突袭，被剥离之核心制造技艺恐须耗费十年重建。",
    "制造技艺",
    "Dāng qǐyè guòdù míxìn jīngyì wàibāo yǐ měihuà duǎnqī zīběn huíbàolǜ, yídàn dìyuán jùfēng tūxí, bèi bōlí zhī héxīn zhìzào jìyì kǒng xū hàofèi shí nián chóngjiàn.",
    "Hollowing out manufacturing for neat margins takes a decade to rebuild under shocks.",
    "突袭 = strike suddenly.",
    "Economy"
  ],
  [
    "zh-c2-142",
    "这座古老山道残存的石级摩崖题记，将宋明旅人面对峻岭云海时那一瞬渺小与崇高交织之颤栗凝固如昨。",
    "摩崖题记",
    "Zhè zuò gǔlǎo shāndào cáncún de shíjí móyá tíjì, jiāng Sòng Míng lǚrén miànduì jùnlǐng yúnhǎi shí nà yíshùn miǎoxiǎo yǔ chónggāo jiāozhī zhī zhànlì nínggù rú zuó.",
    "Cliffside inscriptions preserve travelers’ shiver between smallness and awe.",
    "渺小 = tiny.",
    "Travel"
  ],
  [
    "zh-c2-143",
    "从信息论视角观之，生命最惊心动魄之壮举，便是于宇宙熵增之不可逆洪流中顽强辟出局部秩序与自我复制之微光。",
    "惊心动魄",
    "Cóng xìnxīlùn shìjiǎo guānzhī, shēngmìng zuì jīngxīndòngpò zhī zhuàngjǔ, biàn shì yú yǔzhòu shāngzēng zhī bùkě nì hóngliú zhōng wánqiáng pìchū júbù zhìxù yǔ zìwǒ fùzhì zhī wēiguāng.",
    "Life’s bravest feat is carving local order inside entropy’s relentless tide.",
    "辟出 = carve out.",
    "Science"
  ],
  [
    "zh-c2-144",
    "倘以狭隘工具理性宰制一切公共决策，则无法折算为净现值之尊严、美感与代际公义终将遭悄然排除于议程之外。",
    "工具理性",
    "Tǎng yǐ xiá’ài gōngjù lǐxìng zǎizhì yíqiè gōnggòng juécè, zé wúfǎ zhésuàn wèi jìng xiànzhí zhī zūnyán, měigǎn yǔ dàijì gōngyì zhōng jiāng zāo qiǎorán páichú yú yìchéng zhīwài.",
    "Pure instrumental math quietly drops dignity, beauty, and fairness off the ledger.",
    "宰制 = dominate.",
    "Philosophy"
  ],
  [
    "zh-c2-145",
    "她在评析宋词婉约一派时指出，所谓柔美绝非软弱无力，而系将深沉家国沧桑压进灯前小窗微雨之极致克制。",
    "极致克制",
    "Tā zài píngxī Sòng cí wǎnyuē yí pài shí zhǐchū, suǒwèi róuměi juéfēi ruǎnruò wúlì, ér xì jiāng shēnchén jiāguó cāngsāng yājìn dēngqián xiǎochuāng wēiyǔ zhī jízhì kèzhì.",
    "Graceful Song lyrics compress vast historical grief into rain by one lamplit window.",
    "压进 = compress into.",
    "Literature"
  ],
  [
    "zh-c2-146",
    "面对日益复杂之全球公共风险，单边“脱钩断链”犹如掩耳盗铃，唯透明多边韧性协定方能共抵黑天鹅巨浪。",
    "掩耳盗铃",
    "Miànduì rìyì fùzá zhī quánqiú gōnggòng fēngxiǎn, dānbiān “tuōgōu duànliàn” yóurú yǎn’ěrdàolíng, wéi tòumíng duōbiān rènxìng xiédìng fāng néng gòngdǐ hēitiān’é jùlàng.",
    "Unilateral decoupling fools no storm; shared resilience pacts weather global shocks.",
    "掩耳盗铃 idiom.",
    "Policy"
  ],
  [
    "zh-c2-147",
    "这座古老天文观象台借铜浑仪与圭表日影，将人类对季节、耕耘与宇宙周期之精准敬畏铸入冰冷青铜肌理。",
    "圭表",
    "Zhè zuò gǔlǎo tiānwén guānxiàngtái jiè tóng húnyí yǔ guībiǎo rìyǐng, jiāng rénlèi duì jìjié, gēngyún yǔ yǔzhòu zhōuqī zhī jīngzhǔn jìngwèi zhùrù bīnglěng qīngtóng jīlǐ.",
    "Bronze armillary spheres and gnomons cast human awe for cosmic cycles into metal.",
    "圭表 = sundial gnomon.",
    "History"
  ],
  [
    "zh-c2-148",
    "真正深沉的慈悲从不居高临下地施舍同情，而在清醒体认你我皆系脆弱凡人后，默默递出一只不带评判的援手。",
    "脆弱凡人",
    "Zhēnzhèng shēnchén de cíbēi cóng bù jūgāolínxià de shīshě tóngqíng, ér zài qīngxǐng tǐrèn nǐ wǒ jiē xì cuìruò fánrén hòu, mòmò dìchū yì zhī bú dài píngpàn de yuánshǒu.",
    "Deep compassion looks eye to eye, offering a steady hand free of verdict.",
    "体认 = recognize deeply.",
    "Ethics"
  ],
  [
    "zh-c2-149",
    "当人世浪潮退却、繁华散尽，唯那些经由诚实思考与温柔实践所镌刻之痕迹，依然于时间彼岸静静发光。",
    "镌刻",
    "Dāng rénshì làngcháo tuìquè, fánhuá sànjìn, wéi nàxiē jīngyóu chéngshí sīkǎo yǔ wēnróu shíjiàn suǒ juānkè zhī hénjì, yīrán yú shíjiān bǐ’àn jìngjìng fāguāng.",
    "After tides ebb, only honest thought and gentle deeds remain etched across time.",
    "镌刻 = engrave deeply.",
    "Philosophy"
  ],
  [
    "zh-c2-150",
    "愿你在通晓汉语千载风雅与当代脉搏之后，既能于典雅诗句间听见松涛，亦能于街角早茶摊前笑谈人间烟火。",
    "人间烟火",
    "Yuàn nǐ zài tōngxiǎo Hànyǔ qiānzǎi fēngyǎ yǔ dāngdài màibó zhīhòu, jì néng yú diǎnyǎ shījù jiān tīngjiàn sōngtāo, yì néng yú jiējiǎo zǎochátān qián xiàotán rénjiān yānhuǒ.",
    "Hear pines inside classical odes, and laugh warmly over corner morning dim sum.",
    "风雅 = refined grace.",
    "Culture"
  ],
  [
    "zh-c2-151",
    "昔者司马迁发愤著史，究天人之际、通古今之变，其笔力雄健处犹令两千年后展卷者凛然生敬。",
    "究天人之际",
    "Xīzhě Sīmǎ Qiān fāfèn zhùshǐ, jiū tiānrén zhī jì, tōng gǔjīn zhī biàn, qí bǐlì xióngjiàn chù yóu lìng liǎngqiān nián hòu zhǎnjuànzhě lǐnrán shēngjìng.",
    "Sima Qian traced heaven, earth, and history’s arc with prose still awe-inspiring two millennia on.",
    "凛然 = awestruck.",
    "History"
  ],
  [
    "zh-c2-152",
    "观其论辩之法，每每先替对立观点筑起最坚固之堡垒，再于其最核心假设处轻轻拨动一石，令全盘瓦解。",
    "拨动",
    "Guān qí lùnbiàn zhī fǎ, měiměi xiān tì duìlì guāndiǎn zhùqǐ zuì jiāngù zhī bǎolěi, zài yú qí zuì héxīn jiǎshè chù qīngqīng bōdòng yì shí, lìng quánpán wǎjiě.",
    "He steelmans opposing views first, then taps one hidden keystone until the arch folds.",
    "拨动 = nudge lightly.",
    "Logic"
  ],
  [
    "zh-c2-153",
    "凡以短期数据粉饰长期裂痕者，犹如在即将决堤之泥坝表面刷上一层光鲜白漆，徒延崩溃却倍增灾祸烈度。",
    "决堤",
    "Fán yǐ duǎnqī shùjù fěnshì chángqī lièhén zhě, yóurú zài jíjiāng juédī zhī níbà biǎomiàn shuāshàng yì céng guāngxiān báiqī, tú yán bēngkuì què bèizēng zāihuò lièdù.",
    "Fresh paint on a cracking earthen dam buys calm while multiplying collapse.",
    "徒 = in vain.",
    "Management"
  ],
  [
    "zh-c2-154",
    "这批在古沉船中完好保存的宋代外销青瓷碗碟，静静诉说彼时南海航路上多族裔商帮如何共生互信。",
    "商帮",
    "Zhè pī zài gǔ chénchuán zhōng wánhǎo bǎocún de Sòngdài wàixiāo qīngcí wǎndié, jìngjìng sùshuō bǐshí Nánhǎi hánglù shàng duō zúyì shāngbāng rúhé gòngshēng hùxìn.",
    "Shipwrecked Song celadon quietly chronicles multiethnic trust along South China Sea routes.",
    "青瓷 = celadon.",
    "History"
  ],
  [
    "zh-c2-155",
    "倘若一个社会失却了区分“犯错”与“作恶”之宽容刻度，人人在公众视野中便皆不得不披上虚伪盔甲战战兢兢。",
    "战战兢兢",
    "Tǎngruò yígè shèhuì shīquè le qūfēn “fàncuò” yǔ “zuò’è” zhī kuānróng kèdù, rénrén zài gōngzhòng shìyě zhōng biàn jiē bùdé bù pīshàng xūwěi kuījiǎ zhànzhàn jīngjīng.",
    "Lose the gap between mistake and malice and everyone dons nervous armor.",
    "战战兢兢 idiom.",
    "Society"
  ],
  [
    "zh-c2-156",
    "其在音乐理论上的独到建树，在于打通中国宫商角徵羽音律与现代泛音列声学分析之间尘封百年的对话之门。",
    "宫商角徵羽",
    "Qí zài yīnyuè lǐlùn shàng de dúdào jiànshù, zàiyú dǎtōng Zhōngguó gōng shāng jué zhǐ yǔ yīnlǜ yǔ xiàndài fànyīnliè shēngxué fēnxī zhījiān chénfēng bǎinián de duìhuà zhī mén.",
    "His work links China’s classical five tones with modern harmonic-series acoustics.",
    "建树 = notable achievement.",
    "Music"
  ],
  [
    "zh-c2-157",
    "面对跨代际财政负资产积累，唯有敢于在和平繁荣期承担短痛之政治家，方能免后世承受雪崩式清算。",
    "雪崩式",
    "Miànduì kuà dàijì cáizhèng fù zīchǎn jīlěi, wéiyǒu gǎnyú zài hépíng fánróngqī chéngdān duǎntòng zhī zhèngzhìjiā, fāng néng miǎn hòushì chéngshòu xuěbēngshì qīngsuàn.",
    "Statesmanship accepts small pain in calm seasons to spare heirs an avalanche.",
    "清算 = reckoning.",
    "Macro"
  ],
  [
    "zh-c2-158",
    "这座古老山寺在晨雾里露出歇山顶飞檐一角，其出檐深远之比例竟在挡雨遮阳与轻盈飞动间达到力学巅峰。",
    "飞檐",
    "Zhè zuò gǔlǎo shānsì zài chénwù lǐ lùchū xiēshāndǐng fēiyán yì jiǎo, qí chūyán shēnyuǎn zhī bǐlì jìng zài dǎngyǔ zhēyáng yǔ qīngyíng fēidòng jiān dádào lìxué diānfēng.",
    "Sweeping temple eaves shelter timber from rain while seeming to lift skyward.",
    "飞檐 = upturned eaves.",
    "Architecture"
  ],
  [
    "zh-c2-159",
    "当语言被彻底驯化为无摩擦的客服套话，人类便悄然失却了借助笨拙停顿与真诚磕绊彼此靠近的珍贵机会。",
    "磕绊",
    "Dāng yǔyán bèi chèdǐ xùnhuà wèi wú mócā de kèfú tàohuà, rénlèi biàn qiǎorán shīquè le jièzhù bènzhuō tíngdùn yǔ zhēnchéng kēbàn bǐcǐ kàojìn de zhēnguì jīhuì.",
    "Frictionless scripted politeness erases the awkward pauses where honesty lives.",
    "磕绊 = stumble in speech.",
    "Linguistics"
  ],
  [
    "zh-c2-160",
    "从演化博弈与生态平衡视之，适度扰动往往较绝对静稳更能维系生态系统之物种丰富度与跨危机弹性。",
    "适度扰动",
    "Cóng yǎnhuà bóyì yǔ shēngtài pínghéng shìzhī, shìdù rǎodòng wǎngwǎng jiào juéduì jìngwěn gèng néng wéixì shēngtài xìtǒng zhī wùzhǒng fēngfùdù yǔ kuà wēijī tánxìng.",
    "Moderate disturbance preserves ecosystem richness better than fragile stillness.",
    "扰动 = disturbance.",
    "Ecology"
  ],
  [
    "zh-c2-161",
    "她在评注古代女词人作品时叹道，世人每怜其身世飘零，却常低估她于孤灯冷月间锤炼声韵之凌厉才气。",
    "凌厉",
    "Tā zài píngzhù gǔdài nǚ círén zuòpǐn shí tàn dào, shìrén měi lián qí shēnshì piāolíng, què cháng dīgū tā yú gūdēng lěngyuè jiān chuíliàn shēngyùn zhī línglì cáiqì.",
    "Pity for a poet’s exile often blinds readers to her razor-sharp craft.",
    "锤炼 = forge/refine.",
    "Literature"
  ],
  [
    "zh-c2-162",
    "倘以单一货币宽松解药应对结构性供给收缩，非但无益于重振真实产能，反易催生资产狂欢与民生滞胀困局。",
    "滞胀",
    "Tǎng yǐ dānyī huòbì kuānsōng jiěyào yìngduì jiégòuxìng gōngjǐ shōusuō, fēidàn wúyì yú chóngzhèn zhēnshí chǎnnéng, fǎn yì cuīshēng zīchǎn kuánghuān yǔ mínshēng zhìzhàng kùnjú.",
    "Easy money cannot cure supply bottlenecks; it risks asset bubbles beside stagflation.",
    "滞胀 = stagflation.",
    "Macro"
  ],
  [
    "zh-c2-163",
    "其史学考据之精严，在于不放过一处孤证之时间错位，宁可留白存疑十载，亦绝不轻率拼凑动人假象。",
    "孤证",
    "Qí shǐxué kǎojù zhī jīngyán, zàiyú bú fàngguò yí chù gūzhèng zhī shíjiān cuòwèi, nìngkě liúbái cúnyí shízǎi, yì jué bù qīngshuài pīncòu dòngrén jiǎxiàng.",
    "True historians refuse to spin sweeping tales off one uncorroborated sliver.",
    "孤证 = lone piece of evidence.",
    "History"
  ],
  [
    "zh-c2-164",
    "在当代医学伦理之深水区，基因组编辑若越过治疗疾苦而滑向定制增强，人类共同体便面临阶层固化之生物鸿沟。",
    "生物鸿沟",
    "Zài dāngdài yīxué lúnlǐ zhī shēnshuǐqū, jīyīnzǔ biānjí ruò yuèguò zhìliáo jíkǔ ér huáxiàng dìngzhì zēngqiáng, rénlèi gòngtóngtǐ biàn miànlín jiēcéng gùhuà zhī shēngwù hónggōu.",
    "Gene editing past therapy into enhancement risks carving inequality straight into DNA.",
    "疾苦 = suffering.",
    "Medicine"
  ],
  [
    "zh-c2-165",
    "这座古老港口留下之石砌灯塔已逾三百年，其光柱虽不若现代雷达远达千里，然在浓雾夜里依然稳守港湾尊严。",
    "稳守",
    "Zhè zuò gǔlǎo gǎngkǒu liúxià zhī shíqì dēngtǎ yǐ yú sānbǎi nián, qí guāngzhù suī bú ruò xiàndài léidá yuǎndá qiānlǐ, rán zài nóngwù yè lǐ yīrán wěnshǒu gǎngwān zūnyán.",
    "Outranged by radar, a three-century stone lighthouse still guards the foggy bay.",
    "已逾 = already exceeds.",
    "Travel"
  ],
  [
    "zh-c2-166",
    "纵然技术能够替人瞬间完成十万次符号演算，然面对挚爱辞世那一瞬之沉默失重，仍唯有具体体温彼此相依。",
    "失重",
    "Zòngrán jìshù nénggòu tì rén shùnjiān wánchéng shíwàn cì fúhào yǎnsuàn, rán miànduì zhì’ài císhì nà yíshùn zhī chénmò shīzhòng, réng wéiyǒu jùtǐ tǐwēn bǐcǐ xiāngyī.",
    "No computation comforts the weightless silence of losing someone beloved.",
    "相依 = lean on each other.",
    "Philosophy"
  ],
  [
    "zh-c2-167",
    "其批评文风清峭冷隽，撕开层层温情脉脉之装饰面纱后，复以诚实目光邀读者直视现实骨节之坚硬轮廓。",
    "骨节",
    "Qí pīpíng wénfēng qīngqiào lěngjùn, sīkāi céngcéng wēnqíngmòmò zhī zhuāngshì miànshā hòu, fù yǐ chéngshí mùguāng yāo dúzhě zhíshì xiànshí gǔjié zhī jiānyìng lúnkuò.",
    "Spare criticism peels soft veils away to show reality’s bare, unyielding bones.",
    "温情脉脉 idiom.",
    "Media"
  ],
  [
    "zh-c2-168",
    "在大型开源社区治理中，代码贡献者之技术权威唯有受透明评审与多元分叉权制衡，方能避免演变为封闭小圈子。",
    "分叉权",
    "Zài dàxíng kāiyuán shèqū zhìlǐ zhōng, dàimǎ gòngxiànzhě zhī jìshù quánwēi wéiyǒu shòu tòumíng píngshěn yǔ duōyuán fēnchāquán zhìhéng, fāng néng bìmiǎn yǎnbiàn wèi fēngbì xiǎo quānzi.",
    "Open review and the right to fork keep software stewards honest.",
    "分叉 = fork.",
    "Tech"
  ],
  [
    "zh-c2-169",
    "这位文物学者指出，修复青铜礼器切忌将其刷洗至耀眼金亮，因千年铜锈皮壳本身便是时间亲手题写之历史注脚。",
    "皮壳",
    "Zhè wèi wénwù xuézhě zhǐchū, xiūfù qīngtóng lǐqì qièjì jiāng qí shuāxǐ zhì yàoyǎn jīnliàng, yīn qiānnián tóngxiù píkè běnshēn biàn shì shíjiān qīnshǒu tíxiě zhī lìshǐ jiǎozhù.",
    "Scrubbing bronze bright erases centuries of patina written by time itself.",
    "铜锈 = bronze patina.",
    "Art"
  ],
  [
    "zh-c2-170",
    "倘以“绝对安全”为名扼杀一切适度风险尝试，社会终将在温水煮蛙般的迟滞中丧失应对未知巨变之免疫肌力。",
    "免疫肌力",
    "Tǎng yǐ “juéduì ānquán” wéi míng èshā yíqiè shìdù fēngxiǎn chángshì, shèhuì zhōng jiāng zài wēnshuǐ zhǔwā bān de chízhì zhōng sàngshī yìngduì wèizhī jùbiàn zhī miǎnyì jīlì.",
    "Outlawing every modest risk dulls society’s resilience before real shocks hit.",
    "温水煮蛙 idiom.",
    "Policy"
  ],
  [
    "zh-c2-171",
    "其在解读近代科技史时点破，重大科学发现常源于两个看似毫无关联之仪器精度跨越在某一偶然清晨意外相遇。",
    "精度跨越",
    "Qí zài jiědú jìndài kējìshǐ shí diǎnpò, zhòngdà kēxué fāxiàn cháng yuánzì liǎng gè kànsì háowú guānlián zhī yíqì jīngdù kuàyuè zài mǒu yí ǒurán qīngchén yìwài xiāngyù.",
    "Breakthroughs often ignite when two unrelated instruments suddenly cross paths.",
    "偶然 = serendipitous.",
    "Science"
  ],
  [
    "zh-c2-172",
    "当人世之繁华逐渐褪去喧嚣色彩，唯有那几本翻旧了页角的书、三两知己与一方晴窗仍值得用余生细细珍藏。",
    "知己",
    "Dāng rénshì zhī fánhuá zhújiàn tuìqù xuānxiāo sècǎi, wéiyǒu nà jǐ běn fānjiù le yèjiǎo de shū, sānliǎng zhījǐ yǔ yìfāng qíngchuāng réng zhídé yòng yúshēng xìxì zhēncáng.",
    "When glitter fades, dog-eared books, a few true friends, and a sunny window endure.",
    "知己 = kindred friend.",
    "Lifestyle"
  ],
  [
    "zh-c2-173",
    "从司法哲学高度观之，冤案之最大悲剧不仅在于错罚无辜个体，更在于它骤然凿穿全社会赖以互信之公共基石。",
    "凿穿",
    "Cóng sīfǎ zhéxué gāodù guānzhī, yuān’àn zhī zuì dà bēijù bùjǐn zàiyú cuòfá wúgū gètǐ, gèng zàiyú tā zhòurán záochuān quán shèhuì làiyǐ hùxìn zhī gōnggòng jīshí.",
    "Wrongful convictions harm not just one soul — they pierce the bedrock of public trust.",
    "凿穿 = punch clean through.",
    "Law"
  ],
  [
    "zh-c2-174",
    "这位古乐研究者坚持不用现代十二平均律强行校准编钟古音，以保住先秦礼乐里那抹浑厚异质的物理音色。",
    "十二平均律",
    "Zhè wèi gǔyuè yánjiūzhě jiānchí bú yòng xiàndài shí’èr píngjūn lǜ qiángxíng jiàozhǔn biānzhōng gǔyīn, yǐ bǎozhù Xiān Qín lǐyuè lǐ nà mǒ húnhòu yìzhì de wùlǐ yīnsè.",
    "Skipping modern equal temperament preserves bronze bells’ rich ancient harmonics.",
    "浑厚 = deep and resonant.",
    "Music"
  ],
  [
    "zh-c2-175",
    "倘若过度沉迷于在既定轨道内雕琢毫厘之优，便恐无意间错失整个地壳板块悄然位移所打开之全新大陆。",
    "位移",
    "Tǎngruò guòdù chénmí yú zài jìdìng guǐdào nèi diāozhuó háolí zhī yōu, biàn kǒng wúyìjiān cuòshī zhěnggè dìqiào bǎnkuài qiǎorán wèiyí suǒ dǎkāi zhī quánxīn dàlù.",
    "Polishing inches on the old track hides new continents shifting beneath your feet.",
    "地壳板块 = tectonic plates.",
    "Strategy"
  ],
  [
    "zh-c2-176",
    "他在美学史论中感叹，真正不朽之器物皆具“谦逊之耐用”——历经十代人掌纹摩挲而愈显温润光华。",
    "摩挲",
    "Tā zài měixuéshǐ lùn zhōng gǎntàn, zhēnzhèng bùxiǔ zhī qìwù jiē jù “qiānxùn zhī nàiyòng” — lìjīng shí dài rén zhǎngwén mósuō ér yùxiǎn wēnrùn guānghuá.",
    "Timeless objects wear humble durability, glowing warmer beneath ten generations’ palms.",
    "摩挲 = stroke gently.",
    "Art"
  ],
  [
    "zh-c2-177",
    "面对全球供应链绿化浪潮，仅靠末梢回收难以消解源头过量消费，循环设计须从原料分子结构阶段便前置介入。",
    "循环设计",
    "Miànduì quánqiú gōngyìngliàn lǜhuà làngcháo, jǐn kào mòshāo huíshōu nányǐ xiāojiě yuántóu guòliàng xiāofèi, xúnhuán shèjì xū cóng yuánliào fēnzǐ jiégòu jiēduàn biàn qiánzhì jièrù.",
    "End-of-pipe recycling falls short; circular design begins at the material’s molecule.",
    "末梢 = tail end.",
    "Climate"
  ],
  [
    "zh-c2-178",
    "其叙事之高明在于绝不急于宣告人物善恶终局，而将一切微小犹豫、软弱与瞬间良知尽数留予岁月静静裁决。",
    "静静裁决",
    "Qí xùshì zhī gāomíng zàiyú jué bù jíyú xuāngào rénwù shàn’è zhōngjú, ér jiāng yíqiè wēixiǎo yóuyù, ruǎnruò yǔ shùnjiān liángzhī jìnshù liúyǔ suìyuè jìngjìng cáijué.",
    "Refusing hasty verdicts leaves hesitation and conscience for quiet time to judge.",
    "留予 = leave to.",
    "Literature"
  ],
  [
    "zh-c2-179",
    "在宏观债务周期的黄昏时刻，最昂贵之错误莫过于将短暂的技术性反弹误判为长周期结构性复苏的黎明。",
    "技术性反弹",
    "Zài hóngguān zhàiwù zhōuqī de huánghūn shíkè, zuì ángguì zhī cuòwù mòguòyú jiāng duǎnzàn de jìshùxìng fǎntán wùpàn wèi cháng zhōuqī jiégòuxìng fùsū de límíng.",
    "Mistaking a dead-cat bounce for a new structural dawn ruins balance sheets.",
    "误判 = misjudge.",
    "Finance"
  ],
  [
    "zh-c2-180",
    "这座历经风雨的古老书院廊柱虽已斑驳微斜，然其门楣上“博学审问”四字至今依然澄澈如初、发人深省。",
    "发人深省",
    "Zhè zuò lìjīng fēngyǔ de gǔlǎo shūyuàn lángzhù suī yǐ bānbó wēixié, rán qí ménméi shàng “bóxué shěnwèn” sì zì zhìjīn yīrán chéngchè rú chū, fārénshēnxǐng.",
    "Weathered pillars still frame four timeless words: “Study broadly, question closely.”",
    "发人深省 idiom.",
    "Education"
  ],
  [
    "zh-c2-181",
    "从语言认知角度观之，习得第二套语言系统犹如于大脑中再辟一座别院，令原本固化之世界观得以从侧窗重新端详。",
    "端详",
    "Cóng yǔyán rènzhī jiǎodù guānzhī, xídé dì-èr tào yǔyán xìtǒng yóurú yú dànǎo zhōng zài pì yí zuò biéyuàn, lìng yuánběn gùhuà zhī shìjièguān déyǐ cóng cèchuāng chóngxīn duānxiáng.",
    "A second tongue builds a side courtyard to inspect your old assumptions anew.",
    "端详 = look over carefully.",
    "Linguistics"
  ],
  [
    "zh-c2-182",
    "若将科学简化为不容置疑之新祭坛，便恰恰背叛了伽利略与波普尔所守护之“永远欢迎证伪”之核心精神。",
    "证伪",
    "Ruò jiāng kēxué jiǎnhuà wèi bùróng zhìyí zhī xīn jìtán, biàn qiàqià bèipàn le Jiālìlüè yǔ Bōpǔ’ěr suǒ shǒuhù zhī “yǒngyuǎn huānyíng zhèngwěi” zhī héxīn jīngshén.",
    "Treating science as sacred dogma betrays its lifeblood: welcoming falsification.",
    "不容置疑 idiom.",
    "Science"
  ],
  [
    "zh-c2-183",
    "她在分析当代城市夜光污染时写道，失去满天星斗并非仅仅遗憾少了几张摄影素材，而系人类与宇宙比例尺之悄然断裂。",
    "比例尺",
    "Tā zài fēnxī dāngdài chéngshì yèguāng wūrǎn shí xiě dào, shīqù mǎntiān xīngdǒu bìng fēi jǐnjǐn yíhàn shǎo le jǐ zhāng shèyǐng sùcái, ér xì rénlèi yǔ yǔzhòu bǐlìchǐ zhī qiǎorán duànliè.",
    "Losing the night sky severs our quiet scale against the cosmos.",
    "断裂 = rupture.",
    "Ecology"
  ],
  [
    "zh-c2-184",
    "面对跨代际财富传递与机会平等之永恒难题，任何极端方案皆难两全，唯动态透明之再分配协商能维系社群温度。",
    "再分配",
    "Miànduì kuà dàijì cáifù chuándì yǔ jīhuì píngděng zhī yǒnghéng nántí, rènhé jíduān fāng’àn jiē nán liǎngquán, wéi dòngtài tòumíng zhī zàifēnpèi xiéshāng néng wéixì shèqún wēndù.",
    "No extreme settles inheritance vs fairness; transparent civic compromise holds communities together.",
    "两全 = satisfy both.",
    "Policy"
  ],
  [
    "zh-c2-185",
    "其文辞精炼至增一字则赘、减一字则缺，每一段皆宛如宋瓷釉面般静谧匀净却暗含千度窑火之淬炼。",
    "淬炼",
    "Qí wéncí jīngliàn zhì zēng yí zì zé zhuì, jiǎn yí zì zé quē, měi yí duàn jiē wǎnrú Sòng cí yòumiàn bān jìngmì yúnjìng què ànhán qiāndù yáohuǒ zhī cuìliàn.",
    "One word too many clutters, one too few leaves a gap — cool calm tempered in kiln fire.",
    "淬炼 = temper/quench.",
    "Literature"
  ],
  [
    "zh-c2-186",
    "当全球信息流动快至光速，真正希罕之能力已非率先抢得先机，而系于风暴眼里保有一方不被惊扰之清醒静水。",
    "清醒静水",
    "Dāng quánqiú xìnxī liúdòng kuài zhì guāngsù, zhēnzhèng xīhan zhī nénglì yǐ fēi shuàixiān qiǎngdé xiānjī, ér xì yú fēngbào yǎn lǐ bǎoyǒu yìfāng bú bèi jīngrǎo zhī qīngxǐng jìngshuǐ.",
    "In light-speed news storms, calm still water beats racing the loudest siren.",
    "希罕 = rare.",
    "Mindset"
  ],
  [
    "zh-c2-187",
    "这座古老山谷里之梯田随山势婉转千万层，虽经百代农人肩挑手筑，今日望去仍宛如大地自身呼吸之指纹。",
    "指纹",
    "Zhè zuò gǔlǎo shāngǔ lǐ zhī tītián suí shānshì wǎnzhuǎn qiānwàn céng, suī jīng bǎidài nóngrén jiāntiāo shǒuzhù, jīnrì wàngqù réng wǎnrú dàdì zìshēn hūxī zhī zhǐwén.",
    "Generations carved terraces along mountain curves until they read like earth’s fingerprint.",
    "婉转 = curving gracefully.",
    "Travel"
  ],
  [
    "zh-c2-188",
    "从神经科学视角回望，人类之遗忘绝非系统缺陷，反系大脑为保住关键意义与情绪复原而精心设计之慈悲清理。",
    "慈悲清理",
    "Cóng shénjīng kēxué shìjiǎo huíwàng, rénlèi zhī yíwàng juéfēi xìtǒng quēxiàn, fǎn xì dànǎo wèi bǎozhù guānjiàn yìyì yǔ qíngxù fùyuán ér jīngxīn shèjì zhī cíbēi qīnglǐ.",
    "Forgetting is no glitch, but mercy clearing clutter so meaning and healing survive.",
    "复原 = recover.",
    "Science"
  ],
  [
    "zh-c2-189",
    "在法理史上，每一道捍卫言论自由与程序正义之防线，皆系人类于无数沉重历史错案代价之上痛定思痛所铸。",
    "痛定思痛",
    "Zài fǎlǐshǐ shàng, měi yí dào hànwèi yánlùn zìyóu yǔ chéngxù zhèngyì zhī fángxiàn, jiē xì rénlèi yú wúshù chénzhòng lìshǐ cuò’àn dàijià zhīshàng tòngdìngsītòng suǒ zhù.",
    "Every legal shield was forged not in comfort, but sober pain after bitter wrongs.",
    "痛定思痛 idiom.",
    "Law"
  ],
  [
    "zh-c2-190",
    "这位古琴大师晚年愈发推崇“淡而有味”，指尖轻落处不求惊座四方，只愿余韵穿过松窗抚慰一位远行疲客。",
    "淡而有味",
    "Zhè wèi gǔqín dàshī wǎnnián yùfā tuīchóng “dàn ér yǒuwèi”, zhǐjiān qīngluò chù bù qiú jīngzuò sìfāng, zhǐ yuàn yúyùn chuānguò sōngchuāng fǔwèi yí wèi yuǎnxíng píkè.",
    "Plain notes seek no roar of applause — only to soothe one weary traveler past pine windows.",
    "惊座 = astound the hall.",
    "Music"
  ],
  [
    "zh-c2-191",
    "倘以“非我族类”之狭隘标尺裁切浩瀚人类经验，则不仅孤立了自身视野，更令整部文明互鉴史沦为荒芜断章。",
    "文明互鉴",
    "Tǎng yǐ “fēi wǒ zúlèi” zhī xiá’ài biāochǐ cáiqiē hàohàn rénlèi jīngyàn, zé bùjǐn gūlì le zìshēn shìyě, gèng lìng zhěngbù wénmíng hùjiànshǐ lúnwéi huāngwú duànzhāng.",
    "Sorting humanity into narrow tribes turns shared heritage into barren fragments.",
    "荒芜 = barren.",
    "History"
  ],
  [
    "zh-c2-192",
    "纵使技术浪潮排山倒海而至，真正支撑一个人立于世间而不随波逐流者，仍是几条朴素如铁之诚实准则。",
    "不随波逐流",
    "Zòngshǐ jìshù làngcháo páishāndǎohǎi ér zhì, zhēnzhèng zhīchēng yígè rén lì yú shìjiān ér bù suíbōzhúliú zhě, réng shì jǐ tiáo pǔsù rú tiě zhī chéngshí zhǔnzé.",
    "When tech waves tower overhead, a few iron-plain honesty principles keep you upright.",
    "排山倒海 idiom.",
    "Mindset"
  ],
  [
    "zh-c2-193",
    "这座古老茶楼保留着清晨手泡功夫茶之慢仪轨，一壶滚水三巡起落间，令匆匆都市终于腾出一口舒缓呼吸。",
    "慢仪轨",
    "Zhè zuò gǔlǎo chálóu bǎoliú zhe qīngchén shǒupào gōngfūchá zhī màn yíguǐ, yì hú gǔnshuǐ sān xún qǐluò jiān, lìng cōngcōng dūshì zhōngyú téngchū yì kǒu shūhuǎn hūxī.",
    "Three slow steeps of morning tea grant a rushed city one deep breath.",
    "舒缓 = gentle/soothing.",
    "Culture"
  ],
  [
    "zh-c2-194",
    "他在总结科研生涯时淡然道：真正重要之问题往往不藏于热门赛道之喧闹拥挤处，而在无人肯俯身细看之微尘里。",
    "微尘",
    "Tā zài zǒngjié kēyán shēngyá shí dànrán dào: zhēnzhèng zhòngyào zhī wèntí wǎngwǎng bù cáng yú rèmén sàidào zhī xuānnào yōngjǐ chù, ér zài wúrén kěn fǔshēn xìkàn zhī wēichén lǐ.",
    "Major discoveries hide rarely in crowded hype lanes, mostly inside unnoticed dust.",
    "俯身 = bend down.",
    "Science"
  ],
  [
    "zh-c2-195",
    "在当代美学评论里，过度设计之光洁空间固然挑不出瑕疵，却常因毫无时间包浆与生活褶皱而令居者倍感疏离。",
    "疏离",
    "Zài dāngdài měixué pínglùn lǐ, guòdù shèjì zhī guāngjié kōngjiān gùrán tiāo bù chū xiácī, què cháng yīn háowú shíjiān bāojiāng yǔ shēnghuó zhězhòu ér lìng jūzhě bèigǎn shūlí.",
    "Spotless overdesigned rooms leave residents alienated for lack of lived creases.",
    "倍感 = feel deeply.",
    "Architecture"
  ],
  [
    "zh-c2-196",
    "当人世万象在时光长河里缓缓流变，唯有那份不卑不亢之诚恳与不弃不离之关怀，始终是穿越幽暗之微灯。",
    "不卑不亢",
    "Dāng rénshì wànxiàng zài shíguāng chánghé lǐ huǎnhuǎn liúbiàn, wéiyǒu nà fèn bùbēi bùkàng zhī chéngkěn yǔ búqì bùlí zhī guānhuái, shǐzhōng shì chuānyuè yōu’àn zhī wēidēng.",
    "Neither servile nor haughty, steady warmth stays the lantern through dark stretches.",
    "不卑不亢 idiom.",
    "Ethics"
  ],
  [
    "zh-c2-197",
    "倘以史家冷静之眼审视当下一切喧嚣争议，便知绝大多数令众人争得面红耳赤之风波，十年后多如雪泥鸿爪无踪。",
    "雪泥鸿爪",
    "Tǎng yǐ shǐjiā lěngjìng zhī yǎn shěnshì dāngxià yíqiè xuānxiāo zhēngyì, biàn zhī juédàduōshù lìng zhòngrén zhēng de miànhóng’ěrchì zhī fēngbō, shí nián hòu duō rú xuění hóngzhǎo wúzōng.",
    "Seen across decades, most fierce controversies fade like goose tracks in snow.",
    "雪泥鸿爪 idiom.",
    "History"
  ],
  [
    "zh-c2-198",
    "其学问之道如春雨润物无声，不凭声高势大慑人，唯借数十年如一日之严密考索悄然重塑整代学人之求真脊梁。",
    "脊梁",
    "Qí xuéwèn zhī dào rú chūnyǔ rùnwù wúshēng, bù píng shēng gāo shì dà shè rén, wéi jiè shùshí nián rú yírì zhī yánmì kǎosuǒ qiǎorán chóngsù zhěngdài xuérén zhī qiúzhēn jǐliáng.",
    "Like silent spring rain, decades of steady rigor reshape a whole generation’s spine.",
    "润物无声 idiom.",
    "Academia"
  ],
  [
    "zh-c2-199",
    "凡真正读懂古典诗词者，并非仅记住几多意象格律，而在能于某夜雨打芭蕉之际骤然听懂千年前另一颗心之轻叹。",
    "雨打芭蕉",
    "Fán zhēnzhèng dúdǒng gǔdiǎn shīcí zhě, bìng fēi jǐn jìzhù jǐ duō yìxiàng gélǜ, ér zài néng yú mǒu yè yǔdǎ bājiāo zhī jì zhòurán tīngdǒng qiānnián qián lìng yì kē xīn zhī qīngtàn.",
    "Reading old verse is hearing rain on banana leaves answer a sigh from a millennium ago.",
    "意象 = poetic imagery.",
    "Literature"
  ],
  [
    "zh-c2-200",
    "至此，语言之舟已驶过千山万水；愿君常怀澄明之心、葆有温柔之眼，于广阔华语天地间自由徜徉、行稳致远。",
    "自由徜徉",
    "Zhìcǐ, yǔyán zhī zhōu yǐ shǐguò qiānshān wànshuǐ; yuàn jūn cháng huái chéngmíng zhī xīn, bǎoyǒu wēnróu zhī yǎn, yú guǎngkuò Huáyǔ tiāndì jiān zìyóu chángyáng, xíngwěn zhìyuǎn.",
    "Having sailed vast waters, may you wander freely across the Chinese world with lucid heart and gentle eyes.",
    "徜徉 = roam freely.",
    "Mastery"
  ],
  [
    "zh-c2-201",
    "昔人云“文以载道”，然道绝非贴在段尾之生硬标语，而系渗透于字里行间之诚实气息。",
    "渗透",
    "Xīrén yún “wén yǐ zài dào”, rán dào juéfēi tiē zài duànwěi zhī shēngyìng biāoyǔ, ér xì shèntòu yú zìlǐhángjiān zhī chéngshí qìxī.",
    "True moral weight never sits as a pasted slogan, but breathes inside honest prose.",
    "文以载道 idiom.",
    "Literature"
  ],
  [
    "zh-c2-202",
    "观乎历代变法成败，往往非败于蓝图粗陋，而败于忽略基层官吏执行激励之幽微错位。",
    "幽微错位",
    "Guānhū lìdài biànfǎ chéngbài, wǎngwǎng fēi bài yú lántú cūlòu, ér bài yú hūlüè jīcéng guānlì zhíxíng jīlì zhī yōuwēi cuòwèi.",
    "Reforms fail less on flawed blueprints than misaligned incentives on the ground.",
    "官吏 = local officials.",
    "History"
  ],
  [
    "zh-c2-203",
    "倘以单一智商或资产尺码品评众生高下，无异于将浩瀚交响乐强行压扁为单调节拍器声。",
    "压扁",
    "Tǎng yǐ dānyī zhìshāng huò zīchǎn chǐmǎ pǐnpíng zhòngshēng gāoxià, wúyì yú jiāng hàohàn jiāoxiǎngyuè qiángxíng yābiǎn wèi dāndiào jiépāiqì shēng.",
    "Ranking lives by one metric flattens a sweeping symphony to a metronome.",
    "浩瀚 = vast.",
    "Philosophy"
  ],
  [
    "zh-c2-204",
    "其画作最令人忘怀之处，在于借湿墨晕染将远山化作呼吸间欲散未散之梦境边缘。",
    "晕染",
    "Qí huàzuò zuì lìng rén wànghuái zhī chù, zàiyú jiè shīmò yùnrǎn jiāng yuǎnshān huàzuò hūxī jiān yù sàn wèi sàn zhī mèngjìng biānyuán.",
    "Wet-ink washes dissolve far peaks into the breathing edge of a dream.",
    "晕染 = ink wash/bleed.",
    "Art"
  ],
  [
    "zh-c2-205",
    "面对跨国技术封锁与标准割裂，唯有坚持底层科学开放共享，全球创新生态方可免于内耗停滞。",
    "内耗",
    "Miànduì kuàguó jìshù fēngsuǒ yǔ biāozhǔn gēliè, wéiyǒu jiānchí dǐcéng kēxué kāifàng gòngxiǎng, quánqiú chuàngxīn shēngtài fāng kě miǎn yú nèihào tíngzhì.",
    "Open foundational science keeps global innovation from stalling in friction.",
    "内耗 = internal drain.",
    "Policy"
  ],
  [
    "zh-c2-206",
    "在法理推演中，类推解释之诱惑在于以旧例迅捷补漏，然其险峻处亦在于稍越寸步便侵入立法领地。",
    "类推解释",
    "Zài fǎlǐ tuīyǎn zhōng, lèituī jiěshì zhī yòuhuò zàiyú yǐ jiùlì xùnjié bǔlòu, rán qí xiǎnjùn chù yì zàiyú shāo yuè cùnbù biàn qīnrù lìfǎ lǐngdì.",
    "Analogy neatly patches gaps yet risks crossing straight into lawmaking.",
    "迅捷 = swift.",
    "Law"
  ],
  [
    "zh-c2-207",
    "这座古老山村保存的石碾与水碓，借山涧落差昼夜舂米，无言演示前工业时代顺天应物之巧思。",
    "顺天应物",
    "Zhè zuò gǔlǎo shāncūn bǎocún de shíniǎn yǔ shuǐduì, jiè shānjiàn luòchā zhòuyè chōngmǐ, wúyán yǎnshì qián gōngyè shídài shùntiān yìngwù zhī qiǎosī.",
    "Stream-powered trip hammers mill rice day and night in quiet harmony with gravity.",
    "顺天应物 idiom.",
    "Engineering"
  ],
  [
    "zh-c2-208",
    "当人世之评判愈发喧嚣急躁，学会留白三秒不急于站队，往往便是清醒思考之最初微光。",
    "留白三秒",
    "Dāng rénshì zhī píngpàn yùfā xuānxiāo jízào, xuéhuì liúbái sān miǎo bù jíyú zhànduì, wǎngwǎng biàn shì qīngxǐng sīkǎo zhī zuìchū wēiguāng.",
    "A three-second pause before taking sides sparks the first light of clarity.",
    "站队 = pick a camp.",
    "Mindset"
  ],
  [
    "zh-c2-209",
    "她在分析古代家训时指出，真正历数百年而不衰之门风，所守多非严刑峻法，而系诚实俭朴与敬惜字纸。",
    "敬惜字纸",
    "Tā zài fēnxī gǔdài jiāxùn shí zhǐchū, zhēnzhèng lì shùbǎinián ér bù shuāi zhī ménfēng, suǒ shǒu duō fēi yánxíng jùnfǎ, ér xì chéngshí jiǎnpǔ yǔ jìngxí zìzhǐ.",
    "Lasting families prized honesty, thrift, and reverence for the written word.",
    "严刑峻法 idiom.",
    "Culture"
  ],
  [
    "zh-c2-210",
    "从宏观金融史视角审视，每一次主权信用透支皆终以货币贬值或通胀清算悄然向全社会摊派账单。",
    "摊派",
    "Cóng hóngguān jīnróngshǐ shìjiǎo shěnshì, měi yí cì zhǔquán xìnyòng tòuzhī jiē zhōng yǐ huòbì biǎnzhí huò tōngzhàng qīngsuàn qiǎorán xiàng quán shèhuì tānpài zhàngdān.",
    "Sovereign credit overreach always mails the bill back via currency erosion.",
    "贬值 = depreciate.",
    "Macro"
  ],
  [
    "zh-c2-211",
    "其书艺虽宗法晋唐古帖，却未沦为刻板奴仆，每于转折锋芒处悄然透出当代书写者之疏朗气概。",
    "疏朗",
    "Qí shūyì suī zōngfǎ Jìn Táng gǔtiè, què wèi lúnwéi kèbǎn núpú, měi yú zhuǎnzhé fēngmáng chù qiǎorán tòuchū dāngdài shūxiězhě zhī shūlǎng qìgài.",
    "Rooted in Jin-Tang models, every crisp turn still breathes contemporary openness.",
    "宗法 = follow lineage.",
    "Art"
  ],
  [
    "zh-c2-212",
    "若将医学研究仅等同于追逐显著阳性结果，科学文献便极易沦为经由发表偏倚滤过之半截真相。",
    "发表偏倚",
    "Ruò jiāng yīxué yánjiū jǐn děngtóng yú zhuīzhú xiǎnzhù yángxìng jiéguǒ, kēxué wénxiàn biàn jíyì lúnwéi jīngyóu fābiǎo piānyǐ lǜguò zhī bànjié zhēnxiàng.",
    "Chasing only positive p-values turns literature into a filtered half-truth.",
    "偏倚 = bias.",
    "Medicine"
  ],
  [
    "zh-c2-213",
    "纵然岁月将古老戏台之彩漆剥落殆尽，然当年唱念做打之回声似乎仍潜藏于梁柱木纹深处。",
    "剥落殆尽",
    "Zòngrán suìyuè jiāng gǔlǎo xìtái zhī cǎiqī bōluò dàijìn, rán dāngnián chàngniànzuòdǎ zhī huíshēng sìhū réng qiáncáng yú liángzhù mùwén shēnchù.",
    "Peeling lacquer leaves old aria echoes sleeping inside the timber grain.",
    "唱念做打 = four opera skills.",
    "Culture"
  ],
  [
    "zh-c2-214",
    "在当代语境里，真正的博学绝非脑内堆满零碎名词，而在能够于陌生领域间迅速搭建清晰概念桥墩。",
    "概念桥墩",
    "Zài dāngdài yǔjìng lǐ, zhēnzhèng de bóxué juéfēi nǎo nèi duīmǎn língsuì míngcí, ér zài nénggòu yú mòshēng lǐngyù jiān xùnsù dājiàn qīngxī gàiniàn qiáodūn.",
    "True erudition builds clean bridges between distant fields, not trivia piles.",
    "博学 = wide learning.",
    "Education"
  ],
  [
    "zh-c2-215",
    "这位气候建模专家提醒，最令人寝食难安者并非线性均值升温，而系越过阈值后难以撤回之非线性连锁。",
    "非线性",
    "Zhè wèi qìhòu jiànmó zhuānjiā tíxǐng, zuì lìng rén qǐnshí nán’ān zhě bìng fēi xiànxìng jūnzhí shēngwēn, ér xì yuèguò yùzhí hòu nányǐ chèhuí zhī fēi xiànxìng liánsuǒ.",
    "Nonlinear tipping cascades worry modelers far more than gentle mean warming.",
    "寝食难安 idiom.",
    "Climate"
  ],
  [
    "zh-c2-216",
    "他以简朴而锐利之笔触剖析官僚体系如何借由“流程正确”巧妙稀释具体个体之道德愧疚。",
    "稀释",
    "Tā yǐ jiǎnpǔ ér ruìlì zhī bǐchù pōuxī guānliáo tǐxì rúhé jièyóu “liúchéng zhèngquè” qiǎomiào xīshì jùtǐ gètǐ zhī dàodé kuìjiù.",
    "Crisp prose tracks how flawless procedure quietly dilutes personal conscience.",
    "官僚 = bureaucratic.",
    "Sociology"
  ],
  [
    "zh-c2-217",
    "面对跨代际审美流变，经典之要义并不在于高居神龛拒人千里，而在容许每代人重新叩问并赋予新声。",
    "神龛",
    "Miànduì kuà dàijì shěnměi liúbiàn, jīngdiǎn zhī yàoyì bìng bú zài yú gāojū shénkān jùrén qiānlǐ, ér zài róngxǔ měi dài rén chóngxīn kòuwèn bìng fùyǔ xīnshēng.",
    "Classics live not locked on high altars, but questioned fresh in every generation.",
    "拒人千里 idiom.",
    "Literature"
  ],
  [
    "zh-c2-218",
    "这座古老港口留存之淡水古井，昔日曾滋养远航商船穿越赤道无风带，其石沿绳痕犹诉昔年渴盼。",
    "无风带",
    "Zhè zuò gǔlǎo gǎngkǒu liúcún zhī dànshuǐ gǔjǐng, xīrì céng zīyǎng yuǎnháng shāngchuán chuānyuè chìdào wúfēngdài, qí shíyán shénghén yóu sù xīnián kěpàn.",
    "Port wells filled water casks for crews crossing the equatorial doldrums.",
    "渴盼 = thirst/longing.",
    "History"
  ],
  [
    "zh-c2-219",
    "倘以冷冰冰的效用函数裁决艺术存废，一切不为即时变现服务之星光、诗行与沉默皆将被视作废料。",
    "效用函数",
    "Tǎng yǐ lěngbīngbīng de xiàoyòng hánshù cáijué yìshù cúnfèi, yíqiè bù wèi jíshí biànxiàn fúwù zhī xīngguāng, shīháng yǔ chénmò jiē jiāng bèi shìzuò fèiliào.",
    "Pure utility equations dismiss starlight, poems, and hush as scrap.",
    "存废 = keep or abolish.",
    "Philosophy"
  ],
  [
    "zh-c2-220",
    "其在战略复盘中之冷峻提醒：凡在顺风期掩盖之架构裂隙，皆必于逆风骤起之际以双倍烈度索债。",
    "架构裂隙",
    "Qí zài zhànlüè fùpán zhōng zhī lěngjùn tíxǐng: fán zài shùnfēngqī yǎngài zhī jiàgòu lièxì, jiē bì yú nìfēng zhòuqǐ zhī jì yǐ shuāngbèi lièdù suǒzhài.",
    "Structural cracks ignored in tailwinds collect double interest in headwinds.",
    "烈度 = intensity.",
    "Strategy"
  ],
  [
    "zh-c2-221",
    "从语音演变视角观之，看似杂乱无章之方言异读，实则忠实保存了中古汉语音系层层叠压之活化石。",
    "活化石",
    "Cóng yǔyīn yǎnbiàn shìjiǎo guānzhī, kànsì záluàn wúzhāng zhī fāngyán yìdú, shízé zhōngshí bǎocún le zhōnggǔ Hànyǔ yīnxì céngcéng diéyā zhī huóhuàshí.",
    "Seemingly quirky dialect readings preserve living fossils of medieval Chinese sound.",
    "叠压 = layered strata.",
    "Linguistics"
  ],
  [
    "zh-c2-222",
    "当人世之繁华匆匆翻页，惟有真心倾听过之每段往事与用心修补过之每处裂痕，仍于记忆深处微温。",
    "微温",
    "Dāng rénshì zhī fánhuá cōngcōng fānyè, wéiyǒu zhēnxīn qīngtīng guo zhī měi duàn wǎngshì yǔ yòngxīn xiūbǔ guo zhī měi chù lièhén, réng yú jìyì shēnchù wēiwēn.",
    "When rush flips the page, heard stories and careful mends stay faintly warm.",
    "微温 = gently warm.",
    "Lifestyle"
  ],
  [
    "zh-c2-223",
    "她在评述古典园林漏窗美学时写道，那一方方花格框出之景并非囚禁自然，而系邀光影入室共舞。",
    "漏窗",
    "Tā zài píngshù gǔdiǎn yuánlín lòuchuāng měixué shí xiě dào, nà yìfāngfāng huāgé kuāngchū zhī jǐng bìng fēi qiújìn zìrán, ér xì yāo guāngyǐng rùshì gòngwǔ.",
    "Lattice garden windows never cage nature; they invite shifting shadows indoors.",
    "共舞 = dance together.",
    "Architecture"
  ],
  [
    "zh-c2-224",
    "若缺乏独立透明之司法救济通道，纸面所写就之权利清单不过系一纸难以兑现之昂贵修辞。",
    "司法救济",
    "Ruò quēfá dúlì tòumíng zhī sīfǎ jiùjì tōngdào, zhǐmiàn suǒ xiějiù zhī quánlì qīngdān búguò xì yì zhǐ nányǐ duìxiàn zhī ángguì xiūcí.",
    "Rights without independent remedies remain gilded ink on paper.",
    "救济 = legal remedy.",
    "Law"
  ],
  [
    "zh-c2-225",
    "纵使技术加速令地理距离近乎消融，真正厚重之信任仍须经由四季更替、面对面沉默与共担风险方能淬成。",
    "淬成",
    "Zòngshǐ jìshù jiāsù lìng dìlǐ jùlí jìnhū xiāoróng, zhēnzhèng hòuzhòng zhī xìnrèn réng xū jīngyóu sìjì gēngtì, miànduìmiàn chénmò yǔ gòngdān fēngxiǎn fāng néng cuìchéng.",
    "Tech shrinks miles yet deep trust still tempers across shared seasons and risk.",
    "淬成 = temper into shape.",
    "Social"
  ],
  [
    "zh-c2-226",
    "这位生物伦理学家警示，在生命起源与衰老干预之边界处，技术“能不能做”永远无法自动回答“该不该做”。",
    "该不该做",
    "Zhè wèi shēngwù lúnlǐ xuéjiā jǐngshì, zài shēngmìng qǐyuán yǔ shuāilǎo gānyù zhī biānjiè chù, jìshù “néng bu néng zuò” yǒngyuǎn wúfǎ zìdòng huídá “gāi bu gāi zuò”.",
    "Can we do it never automatically answers whether we ought to.",
    "边界 = frontier.",
    "Ethics"
  ],
  [
    "zh-c2-227",
    "其散文于微末物件中见浩渺心境——一粒干瘪莲子、半页残破账本，皆可照见整代人之浮沉与坚忍。",
    "浩渺",
    "Qí sǎnwén yú wēimò wùjiàn zhōng jiàn hàomiǎo xīnjìng — yí lì gānbiě liánzǐ, bànyè cánpò zhàngběn, jiē kě zhàojiàn zhěngdài rén zhī fúchén yǔ jiānrěn.",
    "A shriveled lotus seed or torn ledger reflects a whole generation’s endurance.",
    "浩渺 = vast and misty.",
    "Literature"
  ],
  [
    "zh-c2-228",
    "面对跨周期货币政策两难，央行声誉乃最为脆弱之无形资本——建之十年如筑坝，毁之往往仅在一夕失言。",
    "一夕失言",
    "Miànduì kuà zhōuqī huòbì zhèngcè liǎngnán, yāngháng shēngyù nǎi zuìwéi cuìruò zhī wúxíng zīběn — jiàn zhī shí nián rú zhùbà, huǐ zhī wǎngwǎng jǐn zài yìxī shīyán.",
    "Central-bank credibility takes a decade to dam and one careless remark to breach.",
    "一夕 = in a single night.",
    "Macro"
  ],
  [
    "zh-c2-229",
    "这座历经战火洗礼之古老钟楼虽曾数度重铸铜钟，然其晨昏报时之浑厚音韵始终缝合着城市集体记忆。",
    "集体记忆",
    "Zhè zuò lìjīng zhànhuǒ xǐlǐ zhī gǔlǎo zhōnglóu suī céng shùdù chóngzhù tóngzhōng, rán qí chénghūn bàoshí zhī húnhòu yīnyùn shǐzhōng fénghé zhe chéngshì jítǐ jìyì.",
    "Recast through wars, the belltower’s chime still stitches the city’s memory whole.",
    "缝合 = stitch together.",
    "History"
  ],
  [
    "zh-c2-230",
    "倘若过度迷恋数据仪表盘上跳动之瞬时指标，管理者便悄然丧失了走进现场感知温度与倾听叹息之触觉。",
    "触觉",
    "Tǎngruò guòdù míliàn shùjù yíbiǎopán shàng tiàodòng zhī shùnshí zhǐbiāo, guǎnlǐzhě biàn qiǎorán sàngshī le zǒujìn xiànchǎng gǎnzhī wēndù yǔ qīngtīng tànxī zhī chùjué.",
    "Dashboard obsession numbs a leader’s feel for real rooms and quiet sighs.",
    "仪表盘 = dashboard.",
    "Management"
  ],
  [
    "zh-c2-231",
    "他在解读先秦诸子之争时指出，儒墨道法绝非互不相容之死板教条，而系人类应对乱世秩序之四重永恒原型。",
    "永恒原型",
    "Tā zài jiědú Xiān Qín zhūzǐ zhī zhēng shí zhǐchū, Rú Mò Dào Fǎ juéfēi hù bù xiāngróng zhī sǐbǎn jiàotiáo, ér xì rénlèi yìngduì luànshì zhìxù zhī sìchóng yǒnghéng yuánxíng.",
    "Confucian, Mohist, Daoist, and Legalist schools form enduring archetypes of order.",
    "原型 = archetype.",
    "Philosophy"
  ],
  [
    "zh-c2-232",
    "随着深空探测镜头首次传回星际尘埃微光，人类方益发体认这颗蓝色微尘在寂静虚空里何等孤单珍稀。",
    "蓝色微尘",
    "Suízhe shēnkōng tàncè jìngtóu shǒucì chuánhuí xīngjì chén’āi wēiguāng, rénlèi fāng yìfā tǐrèn zhè kē lánsè wēichén zài jìjìng xūkōng lǐ héděng gūdān zhēnxī.",
    "Deep-space photos sharpen how lonely and precious our pale blue speck truly is.",
    "虚空 = void.",
    "Science"
  ],
  [
    "zh-c2-233",
    "在当代学术出版生态中，唯有破除唯数量与唯顶刊之单一焦虑，真正冷峻扎实之十年慢研究方能重获栖枝。",
    "栖枝",
    "Zài dāngdài xuéshù chūbǎn shēngtài zhōng, wéiyǒu pòchú wéi shùliàng yǔ wéi dǐngkān zhī dānyī jiāolǜ, zhēnzhèng lěngjùn zhāshí zhī shí nián màn yánjiū fāng néng chónghuò qīzhī.",
    "Ending raw journal-count frenzy returns a roost for steady decade-long inquiry.",
    "栖枝 = perch/refuge.",
    "Academia"
  ],
  [
    "zh-c2-234",
    "其批评随笔从不借宏大抽象概念遮掩空洞，每下断语必有一线具体生活细节如铁钉般稳稳铆入木骨。",
    "铆入",
    "Qí pīpíng suíbǐ cóng bù jiè hóngdà chōuxiàng gàiniàn zhēyǎn kōngdòng, měi xià duànyǔ bì yǒu yíxiàn jùtǐ shēnghuó xìjié rú tiědīng bān wěnwěn mǎorù mùgǔ.",
    "Every claim rivets one concrete human detail straight into the beam.",
    "铆入 = rivet into.",
    "Writing"
  ],
  [
    "zh-c2-235",
    "当消费广告竭力许诺“一键消除一切不便与岁月痕迹”，真正成熟之生活哲学恰系学会与有限和平共处。",
    "和平共处",
    "Dāng xiāofèi guǎnggào jiélì xǔnuò “yí jiàn xiāochú yíqiè búbiàn yǔ suìyuè hénjì”, zhēnzhèng chéngshú zhī shēnghuó zhéxué qià xì xuéhuì yǔ yǒuxiàn hépíng gòngchǔ.",
    "Against ads promising frictionless youth, wisdom makes peace with finite days.",
    "有限 = finitude.",
    "Philosophy"
  ],
  [
    "zh-c2-236",
    "这座古老山寺后园之百年古梅逢雪愈劲，虬枝横斜映于素墙之上，恰如一幅天地亲绘之天然焦墨水墨。",
    "虬枝",
    "Zhè zuò gǔlǎo shānsì hòuyuán zhī bǎinián gǔméi féng xuě yù jìng, qiúzhī héngxié yìng yú sùqiáng zhīshàng, qiàrú yì fú tiāndì qīnhuì zhī tiānrán jiāomò shuǐmò.",
    "Gnarled winter plum boughs sketch natural ink against whitewashed temple walls.",
    "虬枝 = gnarled branches.",
    "Art"
  ],
  [
    "zh-c2-237",
    "从全球气候正义视野观之，最先承受海平面吞噬与热浪绝收者，偏偏往往系历史累计排放最少之脆弱群岛。",
    "脆弱群岛",
    "Cóng quánqiú qìhòu zhèngyì shìyě guānzhī, zuì xiān chéngshòu hǎipíngmiàn tūnshì yǔ rèlang juéshōu zhě, piānpiān wǎngwǎng xì lìshǐ lěijì páifàng zuì shǎo zhī cuìruò qúndǎo.",
    "Rising seas strike hardest upon low-lying islands emitting the smallest share.",
    "绝收 = total crop loss.",
    "Climate"
  ],
  [
    "zh-c2-238",
    "倘以“效率至上”为唯一衡量准绳，则一切慢炖老汤、手工修书与床前轻读绘本之温润时光尽皆沦为亏损。",
    "准绳",
    "Tǎng yǐ “xiàolǜ zhìshàng” wéi wéiyī héngliáng zhǔnshéng, zé yíqiè màndùn lǎotāng, shǒugōng xiūshū yǔ chuángqián qīngdú huìběn zhī wēnrùn shíguāng jìn jiē lúnwéi kuīsǔn.",
    "Judge life solely by speed and simmering broth, mended books, and bedtime stories read as losses.",
    "准绳 = plumb line.",
    "Culture"
  ],
  [
    "zh-c2-239",
    "其在国际法评析中点破，条约签字仪式虽璀璨瞩目，真正决定和平厚度者乃日后无数枯燥透明之核查日常。",
    "核查日常",
    "Qí zài guójìfǎ píngxī zhōng diǎnpò, tiáoyuē qiānzì yíshì suī cuǐcàn zhǔmù, zhēnzhèng juédìng hépíng hòudù zhě nǎi rìhòu wúshù kūzào tòumíng zhī héchá rìcháng.",
    "Glittering signings pass quickly; dull transparent inspections sustain peace.",
    "瞩目 = catch attention.",
    "Law"
  ],
  [
    "zh-c2-240",
    "纵然人类记忆易遭时光侵蚀篡改，然一封压于旧书夹页中之泛黄便签，常能令骤然涌起之故人音容历历在目。",
    "历历在目",
    "Zòngrán rénlèi jìyì yì zāo shíguāng qīnshí cuàngǎi, rán yì fēng yā yú jiùshū jiāyè zhōng de fànhuáng biànqiān, cháng néng lìng zhòurán yǒngqǐ zhī gùrén yīnróng lìlì zàimù.",
    "One yellowed note pressed inside a book brings a vanished voice crisply back.",
    "历历在目 idiom.",
    "Literature"
  ],
  [
    "zh-c2-241",
    "面对日益尖锐之算法推荐垄断，重构多元开放且可彼此迁移之数字公共空间，正成关乎民主韧性之基石课题。",
    "迁移",
    "Miànduì rìyì jiānruì zhī suànfǎ tuījiàn lǒngduàn, chónggòu duōyuán kāifàng qiě kě bǐcǐ qiānyí zhī shùzì gōnggòng kōngjiān, zhèng chéng guānhū mínzhǔ rènxìng zhī jīshí kètí.",
    "Portable, open digital squares anchor civic resilience against walled feeds.",
    "基石 = cornerstone.",
    "Tech"
  ],
  [
    "zh-c2-242",
    "这位古建筑匠师坚信，木头从来并非死物，它在榫卯间随冬干夏湿微微呼吸伸缩，陪一座屋宇走过三百年晴雨。",
    "晴雨",
    "Zhè wèi gǔ jiànzhù jiàngshī jiānxìn, mùtou cónglái bìng fēi sǐwù, tā zài sǔnmǎo jiān suí dōng gān xià shī wēiwēi hūxī shēnsuō, péi yí zuò wūyǔ zǒuguò sānbǎi nián qíngyǔ.",
    "Wood breathes across winter dry and summer damp, aging gently inside tight joinery.",
    "伸缩 = expand/contract.",
    "Architecture"
  ],
  [
    "zh-c2-243",
    "若将医学沟通压缩成三分钟模板问答，则不仅易遗漏隐匿症状，更将医患间珍贵之共同抗病同盟拆解殆尽。",
    "共同抗病",
    "Ruò jiāng yīxué gōutōng yāsuō chéng sān fēnzhōng múbǎn wèndá, zé bùjǐn yì yílòu yǐnnì zhèngzhuàng, gèng jiāng yīhuàn jiān zhēnguì zhī gòngtóng kàngbìng tóngméng chāijiě dàijìn.",
    "Three-minute scripted visits miss quiet clues and fracture the healer-patient pact.",
    "隐匿 = hidden/occult.",
    "Medicine"
  ],
  [
    "zh-c2-244",
    "他在总结金融危机历史周期时感叹，人类从不缺乏警告信号，所缺乏者唯系在狂欢最高音处果断离席之定力。",
    "果断离席",
    "Tā zài zǒngjié jīnróng wēijī lìshǐ zhōuqī shí gǎntàn, rénlèi cóng bù quēfá jǐnggào xìnhào, suǒ quēfá zhě wéi xì zài kuánghuān zuìgāo yīn chù guǒduàn líxí zhī dìnglì.",
    "Markets never lack warning bells — only the poise to leave at the music’s peak.",
    "离席 = rise from table.",
    "Finance"
  ],
  [
    "zh-c2-245",
    "这座港口古城留存之多语商事契约表明，早在现代国家边界划定之前，航海人便已借共同声誉维系跨海信用。",
    "跨海信用",
    "Zhè zuò gǎngkǒu gǔchéng liúcún zhī duōyǔ shāngshì qìyuē biǎomíng, zǎo zài xiàndài guójiā biānjiè huàdìng zhīqián, hánghǎirén biàn yǐ jiè gòngtóng shēngyù wéixì kuàhǎi xìnyòng.",
    "Long before modern borders, seafarers built credit across oceans on reputation.",
    "划定 = demarcate.",
    "History"
  ],
  [
    "zh-c2-246",
    "当一切日常对话都愈发追求立竿见影之有用结论，保留一段毫无目的之闲谈散步反而成了珍罕之灵魂透气孔。",
    "透气孔",
    "Dāng yíqiè rìcháng duìhuà dōu yùfā zhuīzhú lìgānjiànyǐng zhī yǒuyòng jiélùn, bǎoliú yí duàn háowú mùdì zhī xiántán sànbù fǎn’ér chéng le zhēnhǎn zhī línghún tòuqìkǒng.",
    "An aimless walk with unhurried chatter gives crowded souls room to breathe.",
    "珍罕 = rare.",
    "Lifestyle"
  ],
  [
    "zh-c2-247",
    "其学问境界恰似古寺青石阶前之苔痕，静默无言，却在雨过天青之际悄然映出千年求索者之赤子澄明。",
    "雨过天青",
    "Qí xuéwèn jìngjiè qiàrú gǔsì qīngshíjiē qián zhī táihén, jìngmò wúyán, què zài yǔguò tiānqīng zhī jì qiǎorán yìngchū qiānnián qiúsuǒzhě zhī chìzǐ chéngmíng.",
    "Like temple moss after rain, quiet lifelong inquiry gleams pure without boasting.",
    "雨过天青 = sky after rain.",
    "Culture"
  ],
  [
    "zh-c2-248",
    "真正的自由从不系无所羁绊之飘零孤舟，而在看清自身责任与边界后依然坦然选择深爱此生并承担其重量。",
    "深爱此生",
    "Zhēnzhèng de zìyóu cóng bù xì wúsuǒ jībàn zhī piāolíng gūzhōu, ér zài kànqīng zìshēn zérèn yǔ biānjiè hòu yīrán tǎnrán xuǎnzé shēn’ài cǐshēng bìng chéngdān qí zhòngliàng.",
    "True freedom is no anchorless skiff, but loving finite life and carrying its weight.",
    "羁绊 = bond/tether.",
    "Philosophy"
  ],
  [
    "zh-c2-249",
    "纵然前路烟波浩渺、世事沧桑难测，唯诚实求真、温厚待人与不断精进之习气，永远伴你行过山水重重。",
    "烟波浩渺",
    "Zòngrán qiánlù yānbō hàomiǎo, shìshì cāngsāng náncè, wéi chéngshí qiúzhēn, wēnhòu dàirén yǔ bùduàn jīngjìn zhī xíqì, yǒngyuǎn bàn nǐ xíngguò shānshuǐ chóngchóng.",
    "Across misty waters and shifting years, honesty, kindness, and steady craft guide you home.",
    "烟波浩渺 idiom.",
    "Mastery"
  ],
  [
    "zh-c2-250",
    "至此千五百余句汉语长卷收笔：愿你于一撇一捺间安顿呼吸，在古今万象中自得从容，岁岁常青，常读常新。",
    "岁岁常青",
    "Zhìcǐ qiānwǔbǎi yú jù Hànyǔ chángjuàn shōubǐ: yuàn nǐ yú yìpiě yínà jiān āndùn hūxī, zài gǔjīn wànxiàng zhōng zìdé cóngróng, suìsuì chángqīng, cháng dú cháng xīn.",
    "May each stroke steady your breath, each reading bring quiet ease and fresh discovery.",
    "收笔 = conclude brushwork.",
    "Mastery"
  ]
];

export const zhDeckC2Extra: DeckCard[] = mapZhDeck('C2', 'advanced', ROWS);

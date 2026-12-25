import { Story } from '../../types';
import { makeZhStory, zhSeg } from './storiesHelper';

export const mandarinStoriesMastery: Story[] = [
  makeZhStory({
    id: 'zh-st-c2-1', level: 'C2', title: '空山新雨后的留白', subtitle: 'Silence as architectural structure in classical verse', topic: 'Poetics', readingTimeMin: 5,
    sentences: [
      [zhSeg('读/dú/2/reading 王维/Wáng_Wéi/2/Wang_Wei 山水诗/shānshuǐshī/1/landscape_verse ， 最/zuì/4/most 令/lìng/4/leaving 人/rén/2/readers 惊叹/jīngtàn/1/marvel 者/zhě/3/what ， 往往/wǎngwǎng/3/often 非/fēi/1/is_not 辞采/cícǎi/2/ornate_diction 之/zhī/5/of 华美/huáměi/2/splendor ， 而/ér/2/but 系/xì/4/is 声响/shēngxiǎng/1/sound 反衬/fǎnchèn/3/heightening 寂静/jìjìng/4/stillness 之/zhī/5/of 妙境/miàojìng/4/wonder 。'), 'Wang Wei’s landscapes awe less through ornate words than tiny sounds carving vast hush.'],
      [zhSeg('“人闲桂花落”/rén_xián_guìhuā_luò/2/osmanthus_drifts_in_quiet 一句/yí_jù/2/line ， 须/xū/1/needs 心境/xīnjìng/1/heart 寂然/jìrán/4/utterly_still 至/zhì/4/to 何等/héděng/2/what 澄明/chéngmíng/2/lucidity ， 方/fāng/1/only_then 得/dé/2/can 听闻/tīngwén/1/hear 花瓣/huābàn/1/petal 坠地/zhuìdì/4/fall 之/zhī/5/of 微音/wēiyīn/1/whisper 。'), 'To hear osmanthus blossoms touch ground demands rare inner clarity.'],
      [zhSeg('此种/cǐzhǒng/3/such 留白/liúbái/2/negative_space 绝非/juéfēi/2/never 空洞/kōngdòng/1/empty 匮乏/kuìfá/4/lack ， 而/ér/2/but 恰如/qiàrú/4/just_like 宋画/Sònghuà/4/Song_painting 之/zhī/5/of 云水/yúnshuǐ/2/mist_and_water ， 容/róng/2/invites 观者/guānzhě/1/viewer 呼吸/hūxī/1/breath 自由/zìyóu/4/freely 出入/chūrù/1/wander 。'), 'Such whitespace is never emptiness; like Song mist, it lets the reader’s breath roam.'],
      [zhSeg('于/yú/2/in 喧嚣/xuānxiāo/1/noisy 当代/dāngdài/1/modern_life 而言/éryán/2/to_speak_of ， 能/néng/2/being_able 守住/shǒuzhù/3/keep 片刻/piànkè/4/brief 静默/jìngmò/4/silence ， 已然/yǐrán/3/already 是/shì/4/is 极罕/jíhǎn/2/rare 奢侈/shēchǐ/1/luxury 。'), 'In noisy modernity, guarding one moment of true hush is rare luxury.']
    ],
    questions: [{ prompt: 'How does the essay characterize poetic whitespace?', options: ['A printing error', 'A spacious invitation for the reader’s breath', 'A sign of missing rhymes', 'An archaic tax note'], correctIndex: 1, explanation: '“容观者呼吸自由出入。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c2-2', level: 'C2', title: '屋漏痕与时间包浆', subtitle: 'Why weathered imperfection outlasts sterile polish', topic: 'Aesthetics', readingTimeMin: 5,
    sentences: [
      [zhSeg('书论/shūlùn/1/calligraphy_lore 喜言/xǐyán/3/fondly_cites “屋漏痕”/wūlòuhén/1/rainwater_streak ， 盖/gài/4/for 雨水/yǔshuǐ/3/rain 沿/yán/2/down 粉壁/fěnbì/3/plaster 蜿蜒/wānyán/1/wandering 留迹/liújì/2/trails ， 不疾不徐/bùjí_bùxú/4/unhurried ， 竟/jìng/4/turns_out 胜过/shèngguò/4/surpasses 一切/yíqiè/2/all 匠心/jiàngxīn/4/contrived 雕琢/diāozhuó/1/polish 。'), 'Calligraphers praise rainwater streaks tracing plaster — unhurried grace outstripping slick polish.'],
      [zhSeg('器物/qìwù/4/objects 亦然/yìrán/4/likewise ： 工业/gōngyè/1/factory 镜面/jìngmiàn/4/mirror_finish 初看/chūkàn/1/at_first 无瑕/wúxiá/2/flawless ， 然/rán/2/yet 一道/yí_dào/2/one 划痕/huáhén/2/scratch 便/biàn/4/instantly 破相/pòxiàng/4/ruins_it 。'), 'Factory mirrors sparkle briefly until a single scratch mars their illusion.'],
      [zhSeg('反观/fǎnguān/3/by_contrast 素木/sùmù/4/raw_wood 与/yǔ/3/and 粗陶/cūtáo/1/stoneware ， 历经/lìjīng/4/across 数代/shùdài/4/generations 摩挲/mósuō/2/touch ， 却/què/4/yet 愈显/yùxiǎn/4/deepens 温润/wēnrùn/1/warm 浑厚/húnhòu/2/rich 包浆/bāojiāng/1/patina 。'), 'Raw wood and stoneware instead grow warmer beneath decades of hands.'],
      [zhSeg('真正/zhēnzhèng/1/true 优雅/yōuyǎ/1/elegance 从不/cóngbù/2/never 抗拒/kàngjù/4/fights 衰老/shuāilǎo/1/aging ， 而/ér/2/but 与/yǔ/3/with 岁月/suìyuè/4/years 握手/wòshǒu/4/shakes_hands 言和/yánhé/2/making_peace 。'), 'Real elegance never fights aging; it shakes hands with time.']
    ],
    questions: [{ prompt: 'What contrast does the author draw between mirror finish and raw wood?', options: ['Wood breaks after one day', 'Patina lets wood grow richer while polish shows every scratch', 'Mirrors cannot reflect light', 'Stoneware melts in warm tea'], correctIndex: 1, explanation: '“镜面一道划痕便破相……素木粗陶却愈显温润包浆。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c2-3', level: 'C2', title: '不激不随的尺度', subtitle: 'Epistemic poise amid noisy consensus', topic: 'Philosophy', readingTimeMin: 5,
    sentences: [
      [zhSeg('世事/shìshì/4/worldly_affairs 剧变/jùbiàn/4/turbulence 之/zhī/5/of 际/jì/4/times ， 人群/rénqún/2/crowds 常/cháng/2/often 摇摆/yáobǎi/2/swing 于/yú/2/between 盲目/mángmù/2/blind 狂热/kuángrè/2/mania 与/yǔ/3/and 犬儒/quǎnrú/3/cynical 绝望/juéwàng/2/despair 两极/liǎngjí/3/extremes 。'), 'During upheaval, crowds swing wildly between breathless mania and cold cynicism.'],
      [zhSeg('古人/gǔrén/3/ancients 题/tí/2/inscribed 斋额/zhāi’é/1/study_plaque “不激不随”/bù_jī_bù_suí/4/neither_extreme_nor_docile ， 绝非/juéfēi/2/never 圆滑/yuánhuá/2/slick 明哲保身/míngzhé_bǎoshēn/2/self-protection 。'), '“Neither extreme nor conforming” marks no cowardly fence-sitting.'],
      [zhSeg('其/qí/2/its 真义/zhēnyì/1/essence 乃/nǎi/3/is 在/zài/4/amid 众口铄金/zhòngkǒu_shuòjīn/4/roaring_consensus 时/shí/2/when 仍/réng/2/still 留/liú/2/hold 一寸/yí_cùn/2/an_inch_of 清醒/qīngxǐng/1/lucid 审视/shěnshì/3/scrutiny ， 于/yú/2/in 低谷/dīgǔ/1/troughs 仍/réng/2/still 存/cún/2/keep 一点/yìdiǎn/3/a_spark_of 温柔/wēnróu/1/gentle 盼望/pànwàng/4/hope 。'), 'It holds clear scrutiny amid mania and gentle hope inside deep troughs.'],
      [zhSeg('此种/cǐzhǒng/3/this 刚柔/gāngróu/1/firm_yet_gentle 定力/dìnglì/4/poise ， 历/lì/4/across 千年/qiānnián/1/millennia 而/ér/2/still 不/bù/4/never 褪色/tuìsè/4/fades 。'), 'Such balanced poise endures untarnished across millennia.']
    ],
    questions: [{ prompt: 'What does “不激不随” mean here?', options: ['Refusing to read books', 'Calm scrutiny amid hype and quiet hope in downturns', 'Agreeing with the loudest voice', 'Moving to an island alone'], correctIndex: 1, explanation: '“众口铄金时仍留一寸清醒审视，于低谷仍存一点温柔盼望。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c2-4', level: 'C2', title: '可译与不可译之间', subtitle: 'Where translation reveals the beauty of difference', topic: 'Linguistics', readingTimeMin: 5,
    sentences: [
      [zhSeg('凡/fán/2/all 执笔/zhíbǐ/2/practicing 译事者/yìshìzhě/4/translators ， 终/zhōng/1/eventually 必/bì/4/must 邂逅/xièhòu/4/encounter 几处/jǐ_chù/3/spots 令/lìng/4/that_leave 字典/zìdiǎn/4/dictionaries 沉默/chénmò/2/speechless 的/de/5/part. 峭壁/qiàobì/4/cliffs 。'), 'Every translator eventually stands before cliffs where dictionaries fall silent.'],
      [zhSeg('诸如/zhūrú/1/such_as “乡愁”/xiāngchóu/1/homesick_ache 之/zhī/5/of 绵绵/miánmián/2/lingering 、 “烟火气”/yānhuǒqì/1/hearth_warmth 之/zhī/5/of 温存/wēncún/1/tenderness ， 皆/jiē/1/all 无法/wúfǎ/2/fail_to 用/yòng/4/with 单一/dānyī/1/single 外语词/wàiyǔcí/4/foreign_word 精准/jīngzhǔn/1/fully 置换/zhìhuàn/4/swap 。'), 'Words like “xiāngchóu” and “yānhuǒqì” resist neat one-word swaps.'],
      [zhSeg('然/rán/2/yet 不可译/bù_kěyì/4/untranslatability 绝非/juéfēi/2/never 失败/shībài/1/defeat ， 反/fǎn/3/rather 提醒/tíxǐng/2/reminds 人类/rénlèi/2/us 每/měi/3/each 一种/yì_zhǒng/4/a 语言/yǔyán/3/tongue 皆/jiē/1/all 独自/dúzì/2/uniquely 丈量过/zhàngliáng_guo/4/measured 世界/shìjiè/4/the_world 。'), 'Untranslatability proves each tongue measured the world from its own ridge.'],
      [zhSeg('正因/zhèngyīn/4/precisely_because 彼此/bǐcǐ/3/each_other 不尽/bújìn/2/never_fully 重合/chónghé/2/overlap ， 跨语/kuàyǔ/4/cross-language 对话/duìhuà/4/dialogue 方/fāng/1/only_then 饶有/ráoyǒu/2/abounds_in 惊喜/jīngxǐ/1/wonder 。'), 'Because tongues never fully overlap, cross-cultural conversation stays alive with wonder.']
    ],
    questions: [{ prompt: 'How does the author view untranslatable words?', options: ['Evidence of poor grammar', 'Proof each language uniquely interprets the world', 'A reason to stop translating', 'Only slang for teenagers'], correctIndex: 1, explanation: '“每一种语言皆独自丈量过世界。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c2-5', level: 'C2', title: '古桥暗拱与柔韧', subtitle: 'How stone arches bend gently across floods', topic: 'Engineering History', readingTimeMin: 5,
    sentences: [
      [zhSeg('赵州桥/Zhàozhōuqiáo/4/Zhaozhou_Bridge 历经/lìjīng/4/weathered 千四百载/qiān_sìbǎi_zǎi/1/1400_years 洪震/hóngzhèn/2/floods_and_quakes ， 迄今/qìjīn/4/still 稳跨/wěnkuà/3/spans 洨河/Xiáohé/2/Xiao_River ， 全赖/quánlài/2/owes_to 敞肩/chǎngjiān/3/open-spandrel 技艺/jìyì/4/craft 。'), 'Fourteen centuries on, Zhaozhou Bridge spans its river via open-spandrel genius.'],
      [zhSeg('主拱/zhǔgǒng/3/main_arch 两侧/liǎngcè/3/flanks 另辟/lìngpì/4/carve 四座/sì_zuò/4/four 小券/xiǎo_quàn/3/relief_arches ， 洪峰/hóngfēng/2/flash_floods 来袭/láixí/2/surge 时/shí/2/when 既/jì/4/both 减重/jiǎnzhòng/3/sheds_weight 又/yòu/4/and 顺势/shùnshì/4/easily 分洪/fēnhóng/1/vents_water 。'), 'Four side arches shave dead weight and vent raging floodwater straight through.'],
      [zhSeg('前人/qiánrén/2/ancients 从未/cóngwèi/2/never 妄图/wàngtú/4/tried 凭/píng/2/by 蛮力/mánlì/2/brute_force 压服/yāfú/1/crush 自然/zìrán/4/nature ， 而/ér/2/but 巧借/qiǎojiè/3/wove 力道/lìdào/4/force 相互/xiānghù/1/mutually 承托/chéngtuō/2/cradling 。'), 'Builders never fought gravity with brute stone; they taught forces to hold each other.'],
      [zhSeg('柔韧/róurèn/2/resilient 胜于/shèngyú/4/outlasts 刚愎/gāngbì/1/rigid_stubbornness ， 斯言/sīyán/1/this_truth 不独/bùdú/2/not_only 适于/shìyú/4/fits 造桥/zàoqiáo/4/bridges ， 亦/yì/4/also 适于/shìyú/4/fits 处世/chǔshì/3/life 。'), 'Yielding resilience outlasts rigid stubbornness — in masonry and life alike.']
    ],
    questions: [{ prompt: 'What two purposes do Zhaozhou Bridge’s smaller side arches serve?', options: ['Holding lanterns and bells', 'Reducing weight and venting floodwater', 'Parking boats underneath', 'Growing moss gardens'], correctIndex: 1, explanation: '“既减重又顺势分洪。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c2-6', level: 'C2', title: '井栏绳痕的史诗', subtitle: 'Reading centuries of ordinary labor in carved stone', topic: 'Cultural Memory', readingTimeMin: 5,
    sentences: [
      [zhSeg('游览/yóulǎn/2/touring 古院/gǔyuàn/3/old_courtyard ， 众客/zhòngkè/4/visitors 争拍/zhēngpāi/1/rush_to_snap 雕梁/diāoliáng/1/carved_beams 画栋/huàdòng/4/painted_eaves ， 我/wǒ/3/I 却/què/4/yet 久久/jiǔjiǔ/3/long 驻足/zhùzú/4/lingered 于/yú/2/by 一口/yì_kǒu/4/a 青石/qīngshí/1/bluestone 古井/gǔjǐng/3/old_well 。'), 'While visitors photographed gilded beams, I lingered beside one bluestone well.'],
      [zhSeg('石栏/shílán/2/well_rim 上/shàng/4/top 赫然/hèrán/4/vividly 勒出/lèchū/1/etched 十数道/shíshù_dào/2/a_dozen 深凹/shēn’āo/1/deep 绳痕/shénghén/2/rope_grooves ， 光洁/guāngjié/1/smooth 如/rú/2/as 墨玉/mòyù/4/dark_jade 。'), 'Over a dozen rope grooves ran deep into the stone rim, glossy as dark jade.'],
      [zhSeg('无/wú/2/without 一/yì/4/one 字/zì/4/word 铭文/míngwén/2/inscription ， 却/què/4/yet 记尽了/jìjìn_le/4/recorded 千百/qiānbǎi/1/thousands_of 清晨/qīngchén/1/dawns 与/yǔ/3/and 无名/wúmíng/2/unnamed 双手/shuāngshǒu/1/hands 之/zhī/5/of 劳作/láozuò/2/toil 。'), 'Without one carved character, those grooves log a thousand dawns of unnamed labor.'],
      [zhSeg('真正/zhēnzhèng/1/true 浩大/hàodà/4/epic 的/de/5/part. 史诗/shǐshī/3/chronicle ， 往往/wǎngwǎng/3/often 由/yóu/2/by 最寻常/zuì_xúncháng/4/most_ordinary 的/de/5/part. 绳索/shéngsuǒ/2/rope 与/yǔ/3/and 晨昏/chénghūn/2/days 默默/mòmò/4/quietly 写就/xiějiù/3/written 。'), 'The grandest epics are quietly carved by hemp rope and ordinary mornings.']
    ],
    questions: [{ prompt: 'What did the grooves in the stone wellhead symbolize?', options: ['A secret treasure map', 'Generations of unnamed daily labor', 'Damage from lightning', 'Ancient calligraphy practice'], correctIndex: 1, explanation: '“记尽了千百清晨与无名双手之劳作。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c2-7', level: 'C2', title: '忘却的慈悲', subtitle: 'Why memory edits pain to keep us moving', topic: 'Neuroscience & Ethics', readingTimeMin: 5,
    sentences: [
      [zhSeg('常人/chángrén/2/most_people 每/měi/3/often 叹/tàn/4/lament 记忆/jìyì/4/memory 脆弱/cuìruò/4/fragile ， 恨/hèn/4/wish 不能/bùnéng/4/could 纤毫/xiānháo/1/every_speck 永存/yǒngcún/3/keep 。'), 'Most people lament fragile memory, wishing every detail stayed permanent.'],
      [zhSeg('然/rán/2/yet 若/ruò/4/if 往昔/wǎngxī/3/past 每一丝/měi_yì_sī/3/every_trace 羞愧/xiūkuì/1/shame 与/yǔ/3/and 剧痛/jùtòng/4/sharp_grief 皆/jiē/1/all 如/rú/2/like 昨朝/zuózhāo/2/yesterday_morning 炽烈/chìliè/4/scorching ， 心智/xīnzhì/1/mind 恐/kǒng/3/would 早已/zǎoyǐ/3/long_since 不堪/bùkān/4/buckle 重负/zhòngfù/4/weight 。'), 'Yet if every past sting stayed scorching bright, minds would buckle beneath the load.'],
      [zhSeg('遗忘/yíwàng/2/forgetting 原/yuán/2/actually 系/xì/4/is 演化/yǎnhuà/3/evolution 留予/liúyǔ/2/granted 生灵/shēnglíng/1/living_beings 之/zhī/5/of 温柔/wēnróu/1/gentle 滤网/lǜwǎng/4/filter ， 褪去/tuìqù/4/fading 锐刺/ruìcì/4/barbs 而/ér/2/while 留住/liúzhù/2/keeping 教训/jiàoxùn/4/wisdom 。'), 'Forgetting acts as a tender filter, dulling sharp thorns while keeping the lesson.'],
      [zhSeg('懂得/dǒngde/3/knowing 何以/héyǐ/2/how_to 铭记/míngjì/2/remember 固然/gùrán/4/surely 可贵/kěguì/3/rare ， 懂得/dǒngde/3/knowing 何时/héshí/2/when 释怀/shìhuái/4/let_go 同样/tóngyàng/2/equally 是/shì/4/is 智慧/zhìhuì/4/wisdom 。'), 'Remembering well is a gift; knowing when to let go is wisdom’s twin.']
    ],
    questions: [{ prompt: 'How does the essay reframe human forgetting?', options: ['A dangerous failure', 'A gentle evolutionary filter that softens pain', 'A modern screen habit', 'Something plants invented'], correctIndex: 1, explanation: '“遗忘原系演化留予生灵之温柔滤网。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c2-8', level: 'C2', title: '千山万水后的早茶', subtitle: 'Returning to everyday warmth after long fluency', topic: 'Mastery', readingTimeMin: 5,
    sentences: [
      [zhSeg('走过/zǒuguò/3/crossing 繁复/fánfù/2/intricate 典故/diǎngù/3/allusions 与/yǔ/3/and 宏大/hóngdà/2/grand 思辨/sībiàn/1/inquiry ， 学语者/xuéyǔzhě/2/learners 终会/zhōnghuì/1/eventually 迎来/yínglái/2/arrive_at 一场/yì_chǎng/4/a 温柔/wēnróu/1/gentle 返璞归真/fǎnpú_guīzhēn/3/return_to_simplicity 。'), 'Past ornate allusions and grand debates, learners arrive at gentle simplicity.'],
      [zhSeg('昔日/xīrì/1/once 执着/zhízhuó/2/obsessed 于/yú/2/with 吐字/tǔzì/3/enunciation 分毫/fēnháo/1/every_syllable 与/yǔ/3/and 生僻/shēngpì/1/rare 成语/chéngyǔ/2/idioms ， 如今/rújīn/2/now 却/què/4/yet 更爱/gèng_ài/4/treasure 清晨/qīngchén/1/morning 街角/jiējiǎo/1/corner 一句/yí_jù/2/a_simple “吃了吗”/chī_le_ma/1/have_you_eaten 。'), 'Once chasing rare idioms, you come to treasure a warm corner “Have you eaten?”'],
      [zhSeg('语言/yǔyán/3/language 从/cóng/2/never 来/lái/2/was 非/fēi/1/not 高高在上/gāogāo_zàishàng/1/aloof 的/de/5/part. 展柜/zhǎnguì/3/glass_case ， 它/tā/1/it 原/yuán/2/truly 就/jiù/4/lives 住/zhù/4/inside 在/zài/4/in 热茶/rèchá/4/hot_tea 蒸汽/zhēngqì/1/steam 与/yǔ/3/and 笑声/xiàoshēng/4/laughter 里/lǐ/3/inside 。'), 'Language was never a museum display — it breathes inside rising tea steam and laughter.'],
      [zhSeg('愿你/yuàn_nǐ/4/may_you 既/jì/4/both 读懂/dúdǒng/2/read 千年/qiānnián/1/millennial 典雅/diǎnyǎ/3/classics ， 亦/yì/4/also 自在/zìzài/4/at_ease 笑谈/xiàotán/4/chat_warmly 人间/rénjiān/2/everyday 烟火/yānhuǒ/1/warmth 。'), 'May you read thousand-year classics with ease and savor every corner breakfast laugh.']
    ],
    questions: [{ prompt: 'What marks the “return to simplicity” at the end of mastery?', options: ['Forgetting all grammar', 'Treasuring warm everyday greetings alongside classics', 'Speaking only in silence', 'Replacing tea with water'], correctIndex: 1, explanation: '“既读懂千年典雅，亦自在笑谈人间烟火。”' }]
  })
];

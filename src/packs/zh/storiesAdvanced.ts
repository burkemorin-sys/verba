import { Story } from '../../types';
import { makeZhStory, zhSeg } from './storiesHelper';

export const mandarinStoriesAdvanced: Story[] = [
  makeZhStory({
    id: 'zh-st-c1-1', level: 'C1', title: '丝路上的货币与信用', subtitle: 'How silver, bills, and reputation spanned Eurasia', topic: 'Economic History', readingTimeMin: 5,
    sentences: [
      [zhSeg('世人/shìrén/4/people 谈及/tánjí/2/speak_of 丝绸之路/Sīchóu_zhī_Lù/1/Silk_Road ， 多/duō/1/mostly 联想到/liánxiǎng_dào/2/picture 驼铃/tuólíng/2/camel_bells 与/yǔ/3/and 锦缎/jǐnduàn/3/brocade ， 却/què/4/yet 常/cháng/2/often 忽视/hūshì/1/overlook 其/qí/2/its 底层/dǐcéng/3/underlying 信用/xìnyòng/4/credit 基础设施/jīchǔ_shèshī/1/infrastructure 。'), 'Mentioning the Silk Road conjures camel bells and silk while eclipsing the credit rails beneath it.'],
      [zhSeg('跨洲/kuàzhōu/4/transcontinental 商队/shāngduì/1/caravans 携带/xiédài/2/carrying 大量/dàliàng/4/heavy 白银/báiyín/2/silver 既/jì/4/both 沉重/chénzhòng/2/cumbersome 又/yòu/4/and 危险/wēixiǎn/1/risky ， 于是/yúshì/2/thus 催生出/cuīshēng_chū/1/birthed 跨城/kuàchéng/4/intercity 兑票/duìpiào/4/bills_of_exchange 。'), 'Hauling heavy silver across deserts proved perilous, spurring early intercity bills of exchange.'],
      [zhSeg('一纸/yì_zhǐ/4/one_slip 盖印/gàiyìn/4/sealed 契书/qìshū/4/deed 之/zhī/5/of 所以/suǒyǐ/3/reason 得以/déyǐ/2/could 在/zài/4/in 数千里/shùqiān_lǐ/4/thousands_of_li 外/wài/4/away 兑现/duìxiàn/4/redeem ， 端赖/duānlài/1/relied_on 商帮/shāngbāng/1/merchant_guilds 世代/shìdài/4/generations 维系/wéixì/2/guarded 的/de/5/part. 声誉/shēngyù/1/reputation 惩戒/chéngjiè/2/sanction 。'), 'A sealed slip redeemed thousands of miles away rested on multi-generational guild reputation.'],
      [zhSeg('从/cóng/2/from 古至今/gǔ_zhì_jīn/3/ancient_to_now ， 真正/zhēnzhèng/1/true 降低/jiàngdī/4/cutting 交易/jiāoyì/1/transaction 摩擦/mócā/2/friction 的/de/5/part. 从来/cónglái/2/never 不只是/bùzhǐ_shì/4/merely 道路/dàolù/4/roads ， 更是/gèngshì/4/but 可验证/kě_yànzhèng/3/verifiable 的/de/5/part. 制度/zhìdù/4/institutional 互信/hùxìn/4/trust 。'), 'Across millennia, verifiable trust cuts trade friction deeper than any paved road.']
    ],
    questions: [{ prompt: 'What enabled intercity bills of exchange to be honored far away?', options: ['Military escorts on every trip', 'Guild reputation and sanction systems', 'Silver coins sewn into clothes', 'Free courier pigeons'], correctIndex: 1, explanation: '“端赖商帮世代维系的声誉惩戒。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c1-2', level: 'C1', title: '档案中的沉默', subtitle: 'Reading what official records chose not to write', topic: 'Historiography', readingTimeMin: 5,
    sentences: [
      [zhSeg('初入/chūrù/1/entering 史馆/shǐguǎn/3/archives 的/de/5/part. 研究者/yánjiūzhě/2/researchers 常/cháng/2/often 沉醉/chénzuì/2/revel 于/yú/2/in 浩如烟海/hàorúyānhǎi/4/vast 的/de/5/part. 奏折/zòuzhé/4/memorials 与/yǔ/3/and 税册/shuìcè/4/tax_rolls ， 误以为/wù_yǐwéi/4/assuming 真相/zhēnxiàng/1/truth 尽数/jìnshù/4/entirely 陈列/chénliè/2/displayed 眼前/yǎnqián/3/before_them 。'), 'New archive scholars easily mistake stacks of imperial rolls for unvarnished truth.'],
      [zhSeg('然/rán/2/yet 经验/jīngyàn/1/seasoned 老道/lǎodào/3/veteran 的/de/5/part. 史家/shǐjiā/3/historians 往往/wǎngwǎng/3/often 先/xiān/1/first 追问/zhuīwèn/1/ask ： 哪些/nǎxiē/3/which 声音/shēngyīn/1/voices 根本/gēnběn/1/never 未能/wèinéng/4/could 进入/jìnrù/4/enter 档案/dàng’àn/4/archive ？'), 'Veterans first ask whose voices were never allowed into the file room.'],
      [zhSeg('妇女/fùnǚ/4/women 的/de/5/part. 家务/jiāwù/1/domestic_work 账本/zhàngběn/4/ledgers 、 工匠/gōngjiàng/1/artisans 的/de/5/part. 口传/kǒuchuán/3/oral 歌谣/gēyáo/1/songs 与/yǔ/3/and 边民/biānmín/1/border_folk 的/de/5/part. 琐碎/suǒsuì/3/trivial 纠纷/jiūfēn/1/disputes ， 往往/wǎngwǎng/3/often 落入/luòrù/4/fall_into 历史/lìshǐ/4/history 盲区/mángqū/2/blind_spots 。'), 'Household ledgers, craft songs, and frontier disputes slip quietly into archival blind spots.'],
      [zhSeg('唯有/wéiyǒu/2/only 把/bǎ/3/ba 白纸黑字/báizhǐ_hēizì/2/ink_text 与/yǔ/3/and 沉默/chénmò/2/silences 互为/hùwéi/4/mutually 印证/yìnzhèng/4/corroborate ， 往昔/wǎngxī/3/the_past 方才/fāngcái/1/only_then 显出/xiǎnchū/3/reveals 立体/lìtǐ/4/three-dimensional 肌理/jīlǐ/1/texture 。'), 'Reading ink beside deliberate silence restores history’s third dimension.']
    ],
    questions: [{ prompt: 'What do seasoned historians ask before trusting official archives?', options: ['How expensive the ink was', 'Which voices never entered the archive', 'Whether folders are alphabetical', 'Who designed the library roof'], correctIndex: 1, explanation: '“哪些声音根本未能进入档案？”' }]
  }),
  makeZhStory({
    id: 'zh-st-c1-3', level: 'C1', title: '可解释的算法边界', subtitle: 'Accountability inside opaque decision systems', topic: 'Tech Policy', readingTimeMin: 5,
    sentences: [
      [zhSeg('当/dāng/1/when 自动/zìdòng/4/automated 评分/píngfēn/2/scoring 模型/móxíng/2/models 开始/kāishǐ/1/begin 影响/yǐngxiǎng/3/shape 信贷/xìndài/4/credit 、 招聘/zhāopìn/1/hiring 乃至/nǎizhì/3/even 司法/sīfǎ/1/judicial 保释/bǎoshì/3/bail ， “黑箱”/hēixiāng/1/black_box 便/biàn/4/becomes 不再/búzài/2/no_longer 纯属/chúnshǔ/2/purely 技术/jìshù/4/technical 议题/yìtí/4/issue 。'), 'Once scoring algorithms touch credit, jobs, and bail, opacity leaves pure engineering.'],
      [zhSeg('若/ruò/4/if 遭/zāo/1/facing 拒贷/jùdài/4/loan_denial 的/de/5/part. 市民/shìmín/4/citizen 无法/wúfǎ/2/cannot 得知/dézhī/2/learn 触发/chùfā/4/triggered 否决/fǒujué/3/rejection 的/de/5/part. 关键/guānjiàn/1/key 因子/yīnzǐ/1/factors ， 所谓/suǒwèi/3/so-called 救济/jiùjì/4/remedy 便/biàn/4/is 沦为/lúnwéi/2/reduced_to 空谈/kōngtán/1/empty_talk 。'), 'If denied applicants cannot learn what triggered refusal, appeal rights ring hollow.'],
      [zhSeg('因此/yīncǐ/1/thus 监管/jiānguǎn/1/regulators 日益/rìyì/4/increasingly 强调/qiángdiào/2/stress 可解释性/kě_jiěshìxìng/3/explainability 与/yǔ/3/and 人工/réngōng/2/human 终审/zhōngshěn/1/final_review 权/quán/2/veto 。'), 'Regulators therefore insist on explainability alongside genuine human final review.'],
      [zhSeg('效率/xiàolǜ/4/efficiency 固然/gùrán/4/certainly 可贵/kěguì/3/valuable ， 然/rán/2/yet 不容/bùróng/4/never_at_cost 牺牲/xīshēng/1/sacrificing 公正/gōngzhèng/1/fairness 所需/suǒxū/3/needed 的/de/5/part. 透明/tòumíng/4/transparency 与/yǔ/3/and 问责/wènzé/4/accountability 。'), 'Efficiency matters, yet never at the price of transparency and accountability.']
    ],
    questions: [{ prompt: 'Why do regulators require explainability in automated scoring?', options: ['To make apps load faster', 'So citizens can contest unfair refusals', 'To save electricity', 'To remove human oversight'], correctIndex: 1, explanation: '“无法得知触发否决的关键因子，所谓救济便沦为空谈。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c1-4', level: 'C1', title: '长时储能与电网弹性', subtitle: 'Keeping lights glowing during calm cloudy weeks', topic: 'Energy', readingTimeMin: 5,
    sentences: [
      [zhSeg('光伏/guāngfú/1/solar 与/yǔ/3/and 风电/fēngdiàn/1/wind 装机/zhuāngjī/1/capacity 飞速/fēisù/1/rapidly 攀升/pānshēng/1/climb ， 却/què/4/yet 随之/suízhī/2/alongside 带来/dàilái/4/bring 显著/xiǎnzhù/3/sharp 的/de/5/part. 间歇性/jiànxiēxìng/4/intermittency 挑战/tiǎozhàn/3/challenge 。'), 'Surging solar and wind capacity bring stark intermittency across calm cloudy weeks.'],
      [zhSeg('锂电池/lǐdiànchí/3/lithium_batteries 擅长/shàncháng/4/excels_at 填平/tiánpíng/2/smoothing 几小时/jǐ_xiǎoshí/3/hours 波动/bōdòng/1/swings ， 然/rán/2/yet 遇上/yùshàng/4/facing 连续/liánxù/2/multi-day 无风/wúfēng/2/windless 阴雨/yīnyǔ/1/overcast_days 便/biàn/4/then 成本/chéngběn/2/costs 高企/gāoqǐ/1/soar 。'), 'Lithium batteries smooth hours brilliantly yet grow costly across multi-day doldrums.'],
      [zhSeg('于是/yúshì/2/thus 工程界/gōngchéngjiè/1/engineers 将/jiāng/1/turn 目光/mùguāng/4/gaze 投向/tóuxiàng/2/toward 抽水蓄能/chōushuǐ_xùnéng/1/pumped_hydro 、 液流电池/yèliú_diànchí/4/flow_batteries 与/yǔ/3/and 跨省/kuàshěng/4/inter-regional 直流/zhíliú/2/HVDC 互联/hùlián/4/ties 。'), 'Engineers therefore pair pumped hydro, flow batteries, and long-haul HVDC links.'],
      [zhSeg('真正/zhēnzhèng/1/true 脱碳/tuōtàn/1/decarbonization 绝非/juéfēi/2/never 单押/dānyā/1/betting_on 一技/yí_jì/2/one_tech ， 而在/érzài/2/but 编织/biānzhī/1/weaving 多元/duōyuán/1/diverse 互补/hùbǔ/4/complementary 的/de/5/part. 弹性/tánxìng/2/resilient 网络/wǎngluò/3/grid 。'), 'Decarbonization wins not on one miracle battery, but a resilient web of complements.']
    ],
    questions: [{ prompt: 'What limitation of lithium batteries does the text highlight?', options: ['Cannot work outdoors', 'Expensive across multi-day calm overcast spells', 'Requires wooden housings', 'Only charges at night'], correctIndex: 1, explanation: '“遇上连续无风阴雨便成本高企。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c1-5', level: 'C1', title: '古籍修复的最小干预', subtitle: 'Leaving honest scars visible on centuries-old leaves', topic: 'Conservation', readingTimeMin: 5,
    sentences: [
      [zhSeg('踏入/tàrù/4/stepping_into 修复室/xiūfùshì/1/conservation_lab ， 空气/kōngqì/1/air 恒温/héngwēn/2/climate_controlled 恒湿/héngshī/2/humidity_steady ， 案头/àntóu/4/bench 摊开/tānkāi/1/lay_open 一册/yí_cè/2/a_volume 虫蛀/chóngzhù/2/worm-eaten 的/de/5/part. 明代/Míngdài/2/Ming 刻本/kèběn/4/woodblock_book 。'), 'Inside the climate-steady lab lies a worm-eaten Ming woodblock volume.'],
      [zhSeg('老师傅/lǎoshīfu/3/master_restorer 宁用/nìng_yòng/4/prefers 色泽/sèzé/4/tone 略浅/lüè_qiǎn/4/slightly_lighter 的/de/5/part. 竹纸/zhúzhǐ/2/bamboo_paper 补缀/bǔzhuì/3/patch ， 也/yě/3/never 拒绝/jùjué/4/refuses 染成/rǎnchéng/3/dyeing 难以分辨/nányǐ_fēnbiàn/2/indistinguishable 的/de/5/part. “仿古色”/fǎnggǔsè/3/fake_antique 。'), 'The master patches with slightly lighter bamboo paper, refusing fake antique dye.'],
      [zhSeg('这/zhè/4/this 正是/zhèngshì/4/is 国际/guójì/2/global 遵循/zūnxún/1/honored 的/de/5/part. 最小干预/zuìxiǎo_gānyù/4/minimal_intervention 与/yǔ/3/and 可逆性/kěnìxìng/3/reversibility 准则/zhǔnzé/3/principle 。'), 'That embodies minimal intervention and reversible conservation.'],
      [zhSeg('修旧如旧/xiū_jiù_rú_jiù/1/restore_as_aged 的/de/5/part. 真谛/zhēndì/1/essence ， 在于/zàiyú/4/lies_in 诚实/chéngshí/2/honestly 敬畏/jìngwèi/4/respecting 时间/shíjiān/2/time ， 而非/érfēi/2/never 以假乱真/yǐ_jiǎ_luàn_zhēn/3/forging_age 掩盖/yǎngài/3/hiding 沧桑/cāngsāng/1/history 。'), 'True conservation honors time honestly rather than forging seamless youth.']
    ],
    questions: [{ prompt: 'Why does the restorer refuse to dye patch paper to match perfectly?', options: ['Dye is banned by law', 'Honest reversible mends respect the original', 'Dark paper tears easily', 'Customers prefer white'], correctIndex: 1, explanation: '“最小干预与可逆性准则……而非以假乱真。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c1-6', level: 'C1', title: '语境里的礼貌距离', subtitle: 'How pronouns and indirect phrasing carry social warmth', topic: 'Linguistics', readingTimeMin: 5,
    sentences: [
      [zhSeg('学汉语/xué_Hànyǔ/2/learning_Chinese 至/zhì/4/reaching 中高阶/zhōnggāojiē/1/upper_levels ， 难点/nándiǎn/2/challenge 早已/zǎoyǐ/3/long_since 不在/búzài/2/left 生词量/shēngcíliàng/1/vocab_size ， 而在/érzài/2/lies_in 把握/bǎwò/3/reading 分寸/fēncun/1/nuance 。'), 'At advanced levels, Mandarin’s true challenge shifts from vocabulary to social proportion.'],
      [zhSeg('何时/héshí/2/when 用/yòng/4/use “您”/nín/2/polite_you ， 何时/héshí/2/when 借/jiè/4/use “方便的话”/fāngbiàn_dehuà/1/if_convenient 缓冲/huǎnchōng/3/soften 请求/qǐngqiú/3/requests ， 皆/jiē/1/all 映射着/yìngshè_zhe/4/mirror 彼此/bǐcǐ/3/mutual 关系/guānxì/1/closeness 距离/jùlí/4/distance 。'), 'Knowing when to use “nín” or “if convenient” calibrates interpersonal warmth.'],
      [zhSeg('生硬/shēngyìng/1/blunt 直译/zhíyì/2/literal_phrasing 虽/suī/1/though 语法/yǔfǎ/3/grammar 无误/wúwù/2/correct ， 却/què/4/yet 易/yì/4/easily 令人/lìngrén/4/leave_others 感到/gǎndào/3/feel 局促/júcù/2/awkward 或/huò/4/or 冒犯/màofàn/4/abrupt 。'), 'Grammatically flawless bluntness can still feel stiff or abrupt.'],
      [zhSeg('真正/zhēnzhèng/1/true 得体/détǐ/2/graceful 的/de/5/part. 表达/biǎodá/3/speech ， 往往/wǎngwǎng/3/often 让/ràng/4/makes 对方/duìfāng/4/listeners 毫无/háowú/2/without 压迫感/yāpògǎn/1/pressure 而/ér/2/yet 心领神会/xīnlǐng_shénhuì/1/grasp_effortlessly 。'), 'Graceful phrasing removes pressure while conveying intent cleanly.']
    ],
    questions: [{ prompt: 'According to the essay, what defines advanced Mandarin mastery?', options: ['Memorizing only ancient poems', 'Mastering social nuance and tone distance', 'Speaking at double speed', 'Avoiding all polite pronouns'], correctIndex: 1, explanation: '“难点早已不在生词量，而在把握分寸。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c1-7', level: 'C1', title: '城市里的暗夜星光', subtitle: 'Why light pollution affects both owls and stargazers', topic: 'Ecology', readingTimeMin: 5,
    sentences: [
      [zhSeg('现代/xiàndài/4/modern 大都市/dàdūshì/4/metropolises 以/yǐ/3/with 不夜城/búyèchéng/2/sleepless_lights 标榜/biāobǎng/1/celebrate 繁华/fánhuá/2/prosperity ， 却/què/4/yet 悄悄/qiāoqiāo/1/quietly 掩埋了/yǎnmái_le/3/buried 银河/yínhé/2/the_Milky_Way 与/yǔ/3/and 候鸟/hòuniǎo/4/migrating_birds 的/de/5/part. 星图/xīngtú/1/star_map 。'), 'Cities boast sleepless skylines while burying both the Milky Way and birds’ star maps.'],
      [zhSeg('过量/guòliàng/4/excessive 眩光/xuànguāng/4/glare 不仅/bùjǐn/4/not_only 浪费/làngfèi/4/wastes 能源/néngyuán/2/energy ， 更/gèng/4/also 扰乱/rǎoluàn/3/disrupts 昆虫/kūnchóng/1/insects 与/yǔ/3/and 人类/rénlèi/2/humans 的/de/5/part. 昼夜/zhòuyè/4/circadian 节律/jiélǜ/2/rhythm 。'), 'Excess glare wastes power and scrambles circadian clocks in bugs and humans alike.'],
      [zhSeg('近年/jìnnián/4/recently 一些/yìxiē/4/some 国家公园/guójiā_gōngyuán/2/national_parks 改用/gǎiyòng/3/adopted 暖色/nuǎnsè/3/warm-toned 全截光/quánjiéguāng/2/full-cutoff 灯具/dēngjù/1/fixtures ， 既/jì/4/both 保障/bǎozhàng/3/keeps 安全/ānquán/1/safety 又/yòu/4/and 重现/chóngxiàn/2/restored 繁星/fánxīng/2/starfields 。'), 'Warm shielded fixtures in dark-sky parks protect safe trails while restoring starfields.'],
      [zhSeg('守护/shǒuhù/3/guarding 一片/yí_piàn/2/a_patch_of 纯净/chúnjìng/2/unspoiled 夜空/yèkōng/4/night_sky ， 其实/qíshí/2/ultimately 是/shì/4/is 为/wèi/4/for 心灵/xīnlíng/1/minds 保留/bǎoliú/2/keeping 敬畏/jìngwèi/4/awe 的/de/5/part. 尺度/chǐdù/3/scale 。'), 'Protecting clean dark skies preserves cosmic awe for grounded human minds.']
    ],
    questions: [{ prompt: 'What solution did some parks use to balance safety and stargazing?', options: ['Closing trails forever', 'Warm-toned shielded lighting fixtures', 'Removing every window', 'Floodlighting trees blue'], correctIndex: 1, explanation: '“改用暖色全截光灯具。”' }]
  }),
  makeZhStory({
    id: 'zh-st-c1-8', level: 'C1', title: '医疗筛查的审慎边界', subtitle: 'Weighing sensitivity against patient peace of mind', topic: 'Medicine', readingTimeMin: 5,
    sentences: [
      [zhSeg('随着/suízhe/2/as 影像/yǐngxiàng/3/imaging 分辨率/fēnbiànlǜ/1/resolution 屡创新高/lǚ_chuàng_xīngāo/3/sets_records ， “早发现”/zǎo_fāxiàn/3/early_detection 愈发/yùfā/4/increasingly 成为/chéngwéi/2/becomes 全民/quánmín/2/public 健康/jiànkāng/4/health 口号/kǒuhào/3/slogan 。'), 'Ultra-sharp imaging turns “catch everything early” into an everyday mantra.'],
      [zhSeg('然/rán/2/yet 临床/línchuáng/2/clinical 循证/xúnzhèng/2/evidence 提醒/tíxǐng/2/warns 我们/wǒmen/3/us ： 灵敏度/língmǐndù/2/sensitivity 过高/guògāo/4/too_high 往往/wǎngwǎng/3/often 检出/jiǎnchū/3/flags 大量/dàliàng/4/many 终生/zhōngshēng/1/lifelong 无害/wúhài/2/harmless 的/de/5/part. 偶发瘤/ǒufāliú/3/incidentalomas 。'), 'Yet evidence reminds us high sensitivity uncovers many harmless incidental findings.'],
      [zhSeg('随之而来/suízhī_érlái/2/following 的/de/5/part. 焦虑/jiāolǜ/1/anxiety 与/yǔ/3/and 过度/guòdù/4/excessive 活检/huójiǎn/2/biopsies ， 反而/fǎn’ér/3/instead 可能/kěnéng/3/may 抵消/dǐxiāo/3/offset 早期/zǎoqī/3/early 获益/huòyì/4/benefit 。'), 'Resulting anxiety and unnecessary biopsies can actually cancel early benefit.'],
      [zhSeg('真正/zhēnzhèng/1/true 高明/gāomíng/1/wise 的/de/5/part. 医学/yīxué/1/medicine ， 从来/cónglái/2/never 不止于/bùzhǐ_yú/4/stops_at 追求/zhuīqiú/1/chasing 极致/jízhì/2/extreme 检出/jiǎnchū/3/detection ， 更/gèng/4/also 懂得/dǒngde/3/knows 何时/héshí/2/when 审慎/shěnshèn/3/wisely 留白/liúbái/2/hold_back 。'), 'Wise medicine pairs sharp detection with disciplined restraint.']
    ],
    questions: [{ prompt: 'What downside of ultra-sensitive screening is noted?', options: ['Zero resolution', 'Harmless incidental findings causing excess anxiety and biopsies', 'Hospitals lose electricity', 'Doctors forget anatomy'], correctIndex: 1, explanation: '“检出大量终生无害的偶发瘤……抵消早期获益。”' }]
  })
];

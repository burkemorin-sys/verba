import { Story } from '../../types';
import { makeZhStory, zhSeg } from './storiesHelper';

export const mandarinStoriesIntermediate: Story[] = [
  // 8 B1 stories
  makeZhStory({
    id: 'zh-st-b1-1', level: 'B1', title: '共享单车改变通勤', subtitle: 'How blue and yellow bikes reshaped last-mile trips', topic: 'City Life', readingTimeMin: 3,
    sentences: [
      [zhSeg('以前/yǐqián/3/previously 从/cóng/2/from 地铁站/dìtiězhàn/4/subway_station 走/zǒu/3/walk 回家/huíjiā/2/home 要/yào/4/take 二十分钟/èrshí_fēnzhōng/4/20_minutes ， 让人/ràng_rén/4/making_people 觉得/juéde/2/feel 很/hěn/3/very 折腾/zhēteng/1/tiring 。'), 'Walking home from the subway used to take twenty tiring minutes.'],
      [zhSeg('自从/zìcóng/4/ever_since 共享单车/gòngxiǎng_dānchē/4/bike-share 普及/pǔjí/3/spread 以后/yǐhòu/3/after ， 扫码/sǎomǎ/3/scan_QR 骑车/qíchē/2/bike 只要/zhǐyào/3/takes_only 五分钟/wǔ_fēnzhōng/3/5_minutes 。'), 'Since bike-sharing caught on, scanning and riding takes just five minutes.'],
      [zhSeg('不过/búguò/2/however ， 高峰期/gāofēngqī/1/rush_hour 乱停乱放/luàntíng_luànfàng/4/sloppy_parking 也/yě/3/also 曾/céng/2/once 堵住/dǔzhù/3/blocked 人行道/rénxíngdào/2/sidewalks 。'), 'Still, messy rush-hour parking once blocked narrow sidewalks.'],
      [zhSeg('现在/xiànzài/4/now 大家/dàjiā/4/everyone 都/dōu/1/all 习惯/xíguàn/2/get_used_to 停/tíng/2/park 在/zài/4/in 电子围栏/diànzǐ_wéilán/4/geo-fenced_zones 里/lǐ/3/inside ， 城市/chéngshì/2/city 整洁/zhěngjié/3/tidy 多了/duō_le/1/much_more 。'), 'Now riders park inside marked zones, leaving sidewalks far tidier.']
    ],
    questions: [{ prompt: 'What problem did bike-sharing initially cause?', options: ['Slow top speeds', 'Blocked sidewalks from messy parking', 'Expensive yearly passes', 'Missing helmets'], correctIndex: 1, explanation: '“高峰期乱停乱放也曾堵住人行道。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b1-2', level: 'B1', title: '深夜食堂的暖意', subtitle: 'A quiet bowl of noodles after overtime', topic: 'Food & Society', readingTimeMin: 3,
    sentences: [
      [zhSeg('加班/jiābān/1/work_overtime 到/dào/4/until 晚上/wǎnshang/3/night 十点/shí_diǎn/2/10_p.m. ， 我/wǒ/3/I 走进/zǒujìn/3/walked_into 街角/jiējiǎo/1/street_corner 一家/yì_jiā/4/a 小面馆/xiǎo_miànguǎn/3/noodle_shop 。'), 'Working late until ten, I stepped into a tiny corner noodle shop.'],
      [zhSeg('老板/lǎobǎn/3/owner 一边/yìbiān/1/while 煮面/zhǔmiàn/3/boiling_noodles 一边/yìbiān/1/and 问/wèn/4/asked 我/wǒ/3/me 要不要/yào_bu_yào/4/want_or_not 加/jiā/1/add 个/gè/4/an 荷包蛋/hébāodàn/2/poached_egg 。'), 'Boiling the noodles, the owner asked if I wanted a poached egg.'],
      [zhSeg('店里/diànlǐ/4/inside 坐着/zuò_zhe/4/sat 几位/jǐ_wèi/3/a_few 陌生人/mòshēngrén/4/strangers ， 大家/dàjiā/4/everyone 安静/ānjìng/1/quietly 喝汤/hētāng/1/sipping_broth ， 互不打扰/hù_bù_dǎrǎo/4/undisturbed 。'), 'Several strangers sipped broth in peaceful silence, nobody rushing.'],
      [zhSeg('那一刻/nà_yí_kè/4/that_moment 我/wǒ/3/I 突然/tūrán/1/suddenly 明白/míngbai/2/understood ， 真正/zhēnzhèng/1/true 治愈/zhìyù/4/healing 人的/rén_de/2/people 往往/wǎngwǎng/3/often 只是一碗/zhǐshì_yì_wǎn/3/is_just_a_bowl 热气腾腾/rèqì_téngténg/4/steaming_hot 的/de/5/part. 阳春面/yángchūnmiàn/2/plain_noodles 。'), 'In that moment I knew healing often takes just one steaming bowl of noodles.']
    ],
    questions: [{ prompt: 'What did the owner offer to add to the noodles?', options: ['Grilled shrimp', 'A poached egg', 'Sweet tofu', 'Spicy peanuts'], correctIndex: 1, explanation: '“问我要不要加个荷包蛋。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b1-3', level: 'B1', title: '第一次独自露营', subtitle: 'Windy stars and hot coffee at dawn', topic: 'Outdoors', readingTimeMin: 3,
    sentences: [
      [zhSeg('为了/wèile/4/in_order_to 逃离/táolí/2/escape 手机/shǒujī/3/phone 通知/tōngzhī/1/alerts ， 我/wǒ/3/I 带上/dàishàng/4/packed 帐篷/zhàngpeng/4/tent 去/qù/4/to 山里/shānlǐ/1/the_mountains 过夜/guòyè/4/camp_overnight 。'), 'To escape phone alerts, I packed a tent for a night in the hills.'],
      [zhSeg('夜里/yèlǐ/4/at_night 山风/shānfēng/1/mountain_wind 吹得/chuī_de/1/blew 帐篷/zhàngpeng/4/tent 沙沙作响/shāshā_zuòxiǎng/1/rustling ， 但/dàn/4/but 星空/xīngkōng/1/starry_sky 亮得/liàng_de/4/shone 惊人/jīngrén/1/astonishingly 。'), 'Wind rustled the tent fabric all night, yet the stars blazed brilliantly.'],
      [zhSeg('清晨/qīngchén/1/dawn 五点/wǔ_diǎn/3/5_a.m. ， 我/wǒ/3/I 烧水/shāoshuǐ/1/boiled_water 泡了/pào_le/4/brewed 一杯/yì_bēi/4/a_cup_of 手冲咖啡/shǒuchōng_kāfēi/3/pour-over_coffee ， 看着/kàn_zhe/4/watching 云海/yúnhǎi/2/sea_of_clouds 翻涌/fānyǒng/1/rolling 。'), 'At five a.m. I brewed pour-over coffee and watched the sea of clouds roll past.'],
      [zhSeg('下山时/xiàshān_shí/4/heading_down 信号/xìnhào/4/signal 恢复了/huīfù_le/1/returned ， 心情/xīnqíng/1/mood 却/què/4/yet 平静/píngjìng/2/calm 了/le/5/part. 许多/xǔduō/3/far_more 。'), 'Cell signal returned down the ridge, yet my mind stayed remarkably calm.']
    ],
    questions: [{ prompt: 'Why did the narrator go camping?', options: ['To escape phone alerts', 'To hunt mushrooms', 'To test a bicycle', 'To film a wedding'], correctIndex: 0, explanation: '“为了逃离手机通知。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b1-4', level: 'B1', title: '给旧物第二次生命', subtitle: 'A Sunday afternoon at a neighborhood repair café', topic: 'Sustainability', readingTimeMin: 3,
    sentences: [
      [zhSeg('我们/wǒmen/3/our 小区/xiǎoqū/3/compound 每月/měiyuè/3/every_month 举办/jǔbàn/3/hosts 一次/yí_cì/2/once 义务/yìwù/4/volunteer 修理集市/xiūlǐ_jíshì/1/repair_fair 。'), 'Our neighborhood hosts a free volunteer repair fair once a month.'],
      [zhSeg('我/wǒ/3/I 把/bǎ/3/ba 坏掉的/huàidiào_de/4/broken 台灯/táidēng/2/desk_lamp 抱过去/bào_guòqù/4/carried_over ， 退休/tuìxiū/4/retired 工程师/gōngchéngshī/1/engineer 十分钟/shí_fēnzhōng/2/ten_minutes 就/jiù/4/right_away 换好了/huànhǎo_le/4/replaced 开关/kāiguān/1/switch 。'), 'I carried over a broken lamp; a retired engineer swapped the switch in ten minutes.'],
      [zhSeg('旁边/pángbiān/2/beside 还有/háiyǒu/2/also 阿姨/āyí/1/auntie 帮忙/bāngmáng/1/helping 缝补/féngbǔ/2/mend 磨破的/mópò_de/2/frayed 帆布包/fānbùbāo/1/canvas_bags 。'), 'Nearby, volunteers stitched up frayed canvas totes.'],
      [zhSeg('修好/xiūhǎo/1/fixing 一件/yí_jiàn/2/one 旧物/jiùwù/4/old_item ， 比/bǐ/3/than 买/mǎi/3/buying 新的/xīn_de/1/new 更有/gèng_yǒu/4/even_more 成就感/chéngjiùgǎn/2/sense_of_pride 。'), 'Repairing something old feels far more rewarding than buying new.']
    ],
    questions: [{ prompt: 'Who fixed the narrator’s desk lamp?', options: ['A college student', 'A retired engineer', 'A store clerk', 'A courier'], correctIndex: 1, explanation: '“退休工程师十分钟就换好了开关。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b1-5', level: 'B1', title: '播客陪我学外语', subtitle: 'Turning commute minutes into listening practice', topic: 'Learning', readingTimeMin: 3,
    sentences: [
      [zhSeg('过去/guòqù/4/previously 我/wǒ/3/I 通勤/tōngqín/1/commuting 时/shí/2/while 总爱/zǒng_ài/3/always_loved 刷/shuā/1/scrolling 短视频/duǎnshìpín/3/short_video ， 下车/xiàchē/4/getting_off 只觉得/zhǐ_juéde/3/only_felt 脑子/nǎozi/3/head 发空/fākōng/1/foggy 。'), 'I used to scroll short videos on my commute and step off feeling drained.'],
      [zhSeg('半年/bànnián/4/half_a_year 前/qián/2/ago 我/wǒ/3/I 改听/gǎi_tīng/3/switched_to 文化类/wénhuàlèi/2/culture 播客/bōkè/1/podcasts ， 顺便/shùnbiàn/4/along_the_way 把/bǎ/3/ba 语速/yǔsù/3/speech_speed 调成/tiáochéng/2/set_to 原速/yuánsù/2/normal_speed 。'), 'Six months ago I switched to culture podcasts at normal speed.'],
      [zhSeg('一开始/yì_kāishǐ/4/at_first 只听懂/zhǐ_tīngdǒng/3/understood 六成/liùchéng/4/sixty_percent ， 遇到/yùdào/4/hitting 好表达/hǎo_biǎodá/3/neat_phrases 就/jiù/4/then 暂停/zàntíng/4/pause 记下来/jì_xiàlái/4/jot_down 。'), 'At first I caught sixty percent, pausing to note handy phrases.'],
      [zhSeg('没想到/méi_xiǎngdào/2/unexpectedly 坚持/jiānchí/1/sticking_with_it 六个月/liù_gè_yuè/4/six_months 后/hòu/4/after ， 聊起/liáoqǐ/2/chatting_about 陌生话题/mòshēng_huàtí/4/new_topics 也/yě/3/also 流畅/liúchàng/2/fluent 多了/duō_le/1/much_more 。'), 'Six months later, chatting about unfamiliar topics flows far smoother.']
    ],
    questions: [{ prompt: 'How much did the narrator understand at first?', options: ['Thirty percent', 'Sixty percent', 'Ninety percent', 'Every single word'], correctIndex: 1, explanation: '“一开始只听懂六成。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b1-6', level: 'B1', title: '社区图书馆的夜晚', subtitle: 'A quiet lantern for late readers', topic: 'Community', readingTimeMin: 3,
    sentences: [
      [zhSeg('我家/wǒjiā/3/my_home 附近/fùjìn/4/nearby 的/de/5/part. 社区图书馆/shèqū_túshūguǎn/4/branch_library 今年/jīnnián/1/this_year 把/bǎ/3/ba 闭馆/bìguǎn/4/closing_time 延长/yáncháng/2/extended 到/dào/4/until 晚上/wǎnshang/3/night 十点/shí_diǎn/2/ten 。'), 'This year our local branch extended evening hours until ten p.m.'],
      [zhSeg('每晚/měiwǎn/3/every_night 里面/lǐmiàn/3/inside 都/dōu/1/all 坐满/zuòmǎn/4/filled_with 了/le/5/part. 备考/bèikǎo/4/exam-prepping 青年/qīngnián/1/young_adults 、 上班族/shàngbānzú/4/office_workers 和/hé/2/and 喜欢/xǐhuan/3/fond_of 看报/kànbào/4/reading_papers 的/de/5/part. 老人/lǎorén/3/seniors 。'), 'Every evening it fills with students, workers, and newspaper-reading seniors.'],
      [zhSeg('有人/yǒurén/3/some 轻轻/qīngqīng/1/softly 翻页/fānyè/1/turning_pages ， 有人/yǒurén/3/others 戴着/dài_zhe/4/wearing 耳机/ěrjī/3/headphones 记笔记/jì_bǐjì/4/taking_notes ， 氛围/fēnwéi/1/mood 安静/ānjìng/1/quiet 又/yòu/4/and 温暖/wēnnuǎn/1/warm 。'), 'Pages turn softly and headphones hum — quiet yet deeply welcoming.'],
      [zhSeg('不需要/bù_xūyào/4/no_need_to 消费/xiāofèi/1/buy_anything 就/jiù/4/just 能/néng/2/can 安坐/ānzuò/1/sit_peacefully 的/de/5/part. 公共空间/gōnggòng_kōngjiān/1/public_space 真/zhēn/1/truly 珍贵/zhēnguì/1/precious 。'), 'A free public room where you can simply sit and think is priceless.']
    ],
    questions: [{ prompt: 'Until what time is the library now open?', options: ['Eight p.m.', 'Nine p.m.', 'Ten p.m.', 'Midnight'], correctIndex: 2, explanation: '“延长到晚上十点。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b1-7', level: 'B1', title: '一顿难忘的早茶', subtitle: 'Three generations around bamboo steamers', topic: 'Food & Family', readingTimeMin: 3,
    sentences: [
      [zhSeg('周日/Zhōurì/1/Sunday 上午/shàngwǔ/4/morning 我们/wǒmen/3/we 陪/péi/2/accompanied 爷爷/yéye/2/Grandpa 去/qù/4/to 老茶楼/lǎo_chálóu/3/heritage_teahouse 喝早茶/hē_zǎochá/1/have_dim_sum 。'), 'On Sunday morning we took Grandpa to a heritage teahouse for dim sum.'],
      [zhSeg('服务员/fúwùyuán/2/server 推着/tuī_zhe/1/pushing 冒热气/mào_rèqì/4/steaming 的/de/5/part. 小推车/xiǎo_tuīchē/3/trolley 走过/zǒuguò/3/rolled_by ， 虾饺/xiājiǎo/1/shrimp_dumplings 和/hé/2/and 凤爪/fèngzhuǎ/4/braised_claws 摆得/bǎi_de/3/laid_out 满满当当/mǎnmǎn_dāngdāng/3/packed_full 。'), 'Steaming carts rolled past brimming with shrimp dumplings and savory classics.'],
      [zhSeg('爷爷/yéye/2/Grandpa 轻叩/qīngkòu/1/lightly_tapped 桌面/zhuōmiàn/1/tabletop 致谢/zhìxiè/4/to_thank ， 我/wǒ/3/I 才/cái/2/only_then 学会/xuéhuì/2/learned 这套/zhè_tào/4/this 岭南/Lǐngnán/3/Cantonese 茶礼/chálǐ/2/tea_etiquette 。'), 'Watching Grandpa tap two fingers on the table taught me the Cantonese tea-thank gesture.'],
      [zhSeg('一壶/yì_hú/4/a_pot_of 普洱/Pǔ’ěr/3/pu-erh 喝了/hē_le/1/lasted 两小时/liǎng_xiǎoshí/3/two_hours ， 聊的/liáo_de/2/talked_of 全是/quánshì/2/all 家族/jiāzú/1/family 旧事/jiùshì/4/old_stories 。'), 'One pot of pu-erh stretched two full hours of family stories.']
    ],
    questions: [{ prompt: 'What custom did the narrator learn from Grandpa?', options: ['Holding chopsticks upright', 'Tapping fingers to thank for poured tea', 'Standing while sipping soup', 'Pouring water before guests sit'], correctIndex: 1, explanation: '“爷爷轻叩桌面致谢。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b1-8', level: 'B1', title: '学会适时按暂停', subtitle: 'Why resting properly beats forcing overtime', topic: 'Wellbeing', readingTimeMin: 3,
    sentences: [
      [zhSeg('以前/yǐqián/3/previously 项目/xiàngmù/4/project 一忙/yì_máng/4/once_busy ， 我/wǒ/3/I 就/jiù/4/would 连续/liánxù/2/straight 熬夜/áoyè/2/stay_up_late ， 以为/yǐwéi/3/thinking 拼命/pīnmìng/1/pushing_hard 就是/jiùshì/4/equals 高效/gāoxiào/1/efficiency 。'), 'Whenever projects grew busy, I pulled straight late nights mistaking exhaustion for efficiency.'],
      [zhSeg('结果/jiéguǒ/3/result 不仅/bùjǐn/4/not_only 出错/chūcuò/1/mistakes 增多/zēngduō/1/rose ， 脾气/píqi/2/temper 也/yě/3/also 越来越/yuèláiyuè/4/increasingly 焦躁/jiāozào/1/irritable 。'), 'Errors climbed alongside my irritability.'],
      [zhSeg('后来/hòulái/4/later 我/wǒ/3/I 尝试/chángshì/2/tried 每晚/měiwǎn/3/nightly 提前/tíqián/2/early 合上/héshàng/2/closing 电脑/diànnǎo/4/laptop 去/qù/4/to 快走/kuàizǒu/4/brisk_walk 三十分钟/sānshí_fēnzhōng/1/30_min 。'), 'Later I started closing my laptop early for a brisk thirty-minute walk.'],
      [zhSeg('没想到/méi_xiǎngdào/2/surprisingly 第二天/dì-èr_tiān/4/next_day 反而/fǎn’ér/3/actually 思路/sīlù/1/thinking 清醒/qīngxǐng/1/sharp ， 一小时/yì_xiǎoshí/4/one_hour 做完/zuòwán/4/finished 过去/guòqù/4/prior 半天的活/bàntiān_de_huó/4/half-day_work 。'), 'Surprisingly, my mind ran sharper next morning — clearing half a day’s work in one hour.']
    ],
    questions: [{ prompt: 'What changed after the narrator started evening walks?', options: ['Focus improved next morning', 'Deadlines were canceled', 'Laptop battery improved', 'Sleep got shorter'], correctIndex: 0, explanation: '“第二天反而思路清醒。”' }]
  }),
  // 8 B2 stories
  makeZhStory({
    id: 'zh-st-b2-1', level: 'B2', title: '海绵城市留住雨水', subtitle: 'Designing permeable streets for cloudbursts', topic: 'Urbanism', readingTimeMin: 4,
    sentences: [
      [zhSeg('面对/miànduì/4/facing 极端/jíduān/2/extreme 暴雨/bàoyǔ/4/cloudbursts 频发/pínfā/2/occurring_often ， 传统/chuántǒng/2/legacy 硬化/yìnghuà/4/impervious 水泥路/shuǐnílù/3/concrete_roads 愈发/yùfā/4/increasingly 难堪/nánkān/2/overwhelmed 重负/zhòngfù/4/load 。'), 'As extreme cloudbursts intensify, sealed concrete roads buckle under runoff.'],
      [zhSeg('所谓/suǒwèi/3/so-called 海绵城市/hǎimián_chéngshì/3/sponge_city 理念/lǐniàn/3/concept ， 核心/héxīn/2/core 在于/zàiyú/4/lies_in 以/yǐ/3/using 下沉/xiàchén/4/sunken 绿地/lǜdì/4/bioswales 与/yǔ/3/and 透水/tòushuǐ/4/permeable 砖/zhuān/1/pavers 吸纳/xīnà/1/absorb 雨水/yǔshuǐ/3/rainwater 。'), 'Sponge-city planning pairs sunken green beds with permeable paving to drink rain where it falls.'],
      [zhSeg('大雨/dàyǔ/4/storm 过后/guòhòu/4/after ， 蓄存/xùcún/4/stored 水源/shuǐyuán/3/water 既/jì/4/both 能/néng/2/can 灌溉/guàngài/4/irrigate 行道树/xíngdàoshù/2/street_trees ， 亦/yì/4/also 缓解/huǎnjiě/3/eases 热岛/rèdǎo/4/heat-island 效应/xiàoyìng/4/effect 。'), 'Afterward, banked rainwater irrigates street trees and cools urban heat islands.'],
      [zhSeg('这/zhè/4/this 提醒/tíxǐng/2/reminds 规划者/guīhuàzhě/1/planners ： 与其/yǔqí/3/rather_than 筑堤/zhùdī/4/dike 硬抗/yìngkàng/4/resist ， 不如/bùrú/4/better 留出/liúchū/2/leave 弹性/tánxìng/2/resilient 呼吸/hūxī/1/breathing 空间/kōngjiān/1/room 。'), 'Better than bracing rigidly against water is designing elastic room to breathe.']
    ],
    questions: [{ prompt: 'What is a key benefit of sponge-city design after a storm?', options: ['Blocking all sunlight', 'Reusing stored rainwater to irrigate trees', 'Replacing subways with ferries', 'Raising street noise'], correctIndex: 1, explanation: '“蓄存水源既能灌溉行道树，亦缓解热岛效应。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b2-2', level: 'B2', title: '算法茧房里的阅读', subtitle: 'Rediscovering serendipity beyond recommendation feeds', topic: 'Tech & Media', readingTimeMin: 4,
    sentences: [
      [zhSeg('个性化/gèxìnghuà/4/personalized 推荐/tuījiàn/1/feeds 确实/quèshí/4/truly 懂/dǒng/3/know 我们/wǒmen/3/us 爱看/ài_kàn/4/love_watching 什么/shénme/2/what ， 却/què/4/yet 悄悄/qiāoqiāo/1/quietly 收窄了/shōuzhǎi_le/1/narrowed 偶遇/ǒuyù/3/serendipitous 陌生/mòshēng/4/unfamiliar 观点/guāndiǎn/1/ideas 的/de/5/part. 窗口/chuāngkǒu/1/window 。'), 'Personalized feeds know what we click while quietly shrinking room for surprise.'],
      [zhSeg('久而久之/jiǔ’érjiǔzhī/3/over_time ， 我们/wǒmen/3/we 容易/róngyì/2/easily 误以为/wù_yǐwéi/4/mistakenly_assume 全世界/quánshìjiè/2/the_whole_world 都/dōu/1/all 持有/chíyǒu/2/hold 相似/xiāngsì/1/similar 看法/kànfǎ/4/views 。'), 'Over time it becomes easy to mistake our feed for the entire world’s view.'],
      [zhSeg('打破/dǎpò/3/breaking 茧房/jiǎnfáng/3/echo_chamber 并不/bìngbù/4/not 复杂/fùzá/4/hard ： 每周/měizhōu/3/weekly 随机/suíjī/2/randomly 翻开/fānkāi/1/open 一本/yì_běn/4/a 陌生/mòshēng/4/unfamiliar 领域/lǐngyù/3/field 的/de/5/part. 纸书/zhǐshū/3/print_book 。'), 'Cracking the bubble is simple: each week crack open a print book outside your lane.'],
      [zhSeg('真正/zhēnzhèng/1/real 启发/qǐfā/3/insight 往往/wǎngwǎng/3/often 躲在/duǒ_zài/3/hides_in 你/nǐ/3/you 从未/cóngwèi/2/never 搜索过/sōusuǒ_guo/1/searched_for 的/de/5/part. 那一页/nà_yí_yè/4/that_page 。'), 'Real insight hides on the page you never thought to search for.']
    ],
    questions: [{ prompt: 'How does the essay suggest breaking out of echo chambers?', options: ['Delete all email', 'Read a book from an unfamiliar field weekly', 'Only read headlines', 'Turn off dark mode'], correctIndex: 1, explanation: '“每周随机翻开一本陌生领域的纸书。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b2-3', level: 'B2', title: '老厂房的新呼吸', subtitle: 'Industrial heritage reborn as a community arts hub', topic: 'Architecture', readingTimeMin: 4,
    sentences: [
      [zhSeg('上世纪/shàngshìjì/4/last_century 的/de/5/part. 纺织厂/fǎngzhīchǎng/3/textile_mill 曾/céng/2/once 面临/miànlín/4/faced 拆除/chāichú/1/demolition 命运/mìngyùn/4/fate ， 居民/jūmín/1/residents 却/què/4/yet 联名/liánmíng/2/petitioned 呼吁/hūyù/1/urging 保留/bǎoliú/2/preservation 。'), 'An old textile mill faced demolition until neighbors petitioned to save it.'],
      [zhSeg('建筑师/jiànzhùshī/4/architects 摒弃/bìngqì/4/skipped 大拆大建/dàchāi_dàjiàn/4/teardown , 保留/bǎoliú/2/kept 锯齿形/jùchǐxíng/4/sawtooth 天窗/tiānchuāng/1/skylights 和/hé/2/and 斑驳/bānbó/1/weathered 红砖墙/hóngzhuānqiáng/2/red_brick_walls 。'), 'Skipping teardown, architects kept the sawtooth skylights and weathered brick.'],
      [zhSeg('如今/rújīn/2/today 车间/chējiān/1/workshops 里/lǐ/3/inside 既有/jìyǒu/4/host_both 陶艺/táoyì/2/pottery 工坊/gōngfāng/1/studios 和/hé/2/and 独立书店/dúlì_shūdiàn/2/indie_bookshop ， 也/yě/3/also 常/cháng/2/often 办/bàn/4/host 公益/gōngyì/1/free 音乐会/yīnyuèhuì/1/concerts 。'), 'Today the halls house pottery studios, an indie bookshop, and free concerts.'],
      [zhSeg('真正/zhēnzhèng/1/true 城市更新/chéngshì_gēngxīn/2/urban_renewal 不是/búshì/2/is_not 抹去/mǒqù/3/erasing 记忆/jìyì/4/memory ， 而是/érshì/2/but 让/ràng/4/letting 旧砖/jiùzhuān/4/old_bricks 接住/jiēzhù/1/hold 新生活/xīn_shēnghuó/1/new_life 。'), 'True renewal never erases memory; it lets old brick cradle new life.']
    ],
    questions: [{ prompt: 'Which original feature of the textile mill was preserved?', options: ['Coal furnaces', 'Sawtooth skylights and weathered brick', 'Steel smokestacks only', 'Parking garages'], correctIndex: 1, explanation: '“保留锯齿形天窗和斑驳红砖墙。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b2-4', level: 'B2', title: '跨文化谈判的留白', subtitle: 'Reading nuance behind a polite nod', topic: 'Business', readingTimeMin: 4,
    sentences: [
      [zhSeg('初到/chūdào/1/newly_arrived 东亚/Dōngyà/1/East_Asia 洽谈/qiàtán/4/negotiating 合作/hézuò/2/deals ， 不少/bùshǎo/4/many 外国/wàiguó/4/foreign 经理/jīnglǐ/1/managers 把/bǎ/3/ba 对方/duìfāng/4/counterparts 的/de/5/part. 点头/diǎntóu/3/nod 误读成/wùdú_chéng/4/misread_as 签约/qiānyuē/1/signing_on 。'), 'New to East Asia, many managers mistake a polite nod for full agreement.'],
      [zhSeg('其实/qíshí/2/actually 在/zài/4/in 很多/hěnduō/3/many 语境/yǔjìng/3/contexts 里/lǐ/3/inside ， “我再研究研究”/wǒ_zài_yánjiū_yánjiū/3/let_me_study_it 往往/wǎngwǎng/3/often 是/shì/4/is 温和/wēnhé/1/gentle 的/de/5/part. 保留意见/bǎoliú_yìjiàn/3/hesitation 。'), 'Often “let me study it further” politely signals real reservation.'],
      [zhSeg('与其/yǔqí/3/rather_than 当场/dāngchǎng/1/on_the_spot 追问/zhuīwèn/1/press_hard 表态/biǎotài/3/for_a_yes ， 不如/bùrú/4/better 留出/liúchū/2/grant 体面/tǐmiàn/3/dignified 台阶/táijiē/2/grace_space 并/bìng/4/and 会后/huìhòu/4/afterward 细聊/xìliáo/4/check_in 。'), 'Better than pressing for a verdict live is leaving graceful room to follow up privately.'],
      [zhSeg('听懂/tīngdǒng/1/hearing 没说出口/méi_shuō_chūkǒu/2/left_unsaid 的/de/5/part. 顾虑/gùlǜ/4/concerns ， 才是/cáishì/2/is_truly 成熟/chéngshú/2/mature 沟通/gōutōng/1/communication 的/de/5/part. 起点/qǐdiǎn/3/starting_line 。'), 'Hearing what remains unsaid marks the start of mature communication.']
    ],
    questions: [{ prompt: 'What does “let me study it further” often signal?', options: ['Immediate acceptance', 'Polite hesitation or reservation', 'Urgent cancellation', 'Price approval'], correctIndex: 1, explanation: '“往往是温和的保留意见。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b2-5', level: 'B2', title: '守护消失的方言', subtitle: 'Archiving elders’ voices before they fade', topic: 'Linguistics', readingTimeMin: 4,
    sentences: [
      [zhSeg('几位/jǐ_wèi/3/several 语言学/yǔyánxué/3/linguistics 研究生/yánjiūshēng/2/grad_students 带着/dài_zhe/4/carrying 录音笔/lùyīnbǐ/4/recorders 走访/zǒufǎng/3/visited 了/le/5/part. 十二个/shí’èr_gè/2/twelve 山村/shāncūn/1/mountain_villages 。'), 'Linguistics students carried recorders into twelve mountain villages.'],
      [zhSeg('他们/tāmen/1/they 发现/fāxiàn/1/found 当地/dāngdì/1/local 童谣/tóngyáo/2/nursery_rhymes 里/lǐ/3/inside 保留/bǎoliú/2/preserved 许多/xǔduō/3/many 古汉语/gǔ_Hànyǔ/3/classical_Chinese 韵脚/yùnjiǎo/4/rhymes 。'), 'Local nursery rhymes preserved ancient Chinese rhymes long lost in standard speech.'],
      [zhSeg('村里/cūnlǐ/1/village 老人/lǎorén/3/elders 笑着/xiào_zhe/4/smiling 说/shuō/1/said ， 原来/yuánlái/2/turns_out 自己/zìjǐ/4/their 随口/suíkǒu/2/casual 哼唱/hēngchàng/1/humming 竟是/jìngshì/4/turned_out 活化石/huóhuàshí/2/living_fossils 。'), 'Elders laughed learning their casual songs were living linguistic fossils.'],
      [zhSeg('留住/liúzhù/2/saving 一种/yì_zhǒng/4/a 方言/fāngyán/1/dialect ， 就是/jiùshì/4/means 留住/liúzhù/2/keeping 一方/yìfāng/1/a_whole 水土/shuǐtǔ/3/homeland 的/de/5/part. 幽默/yōumò/1/humor 与/yǔ/3/and 记忆/jìyì/4/memory 。'), 'Saving a dialect keeps an entire homeland’s humor and memory alive.']
    ],
    questions: [{ prompt: 'What did the researchers find preserved inside local nursery rhymes?', options: ['Lost recipes', 'Ancient Chinese rhymes', 'Map coordinates', 'Trade tariffs'], correctIndex: 1, explanation: '“保留许多古汉语韵脚。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b2-6', level: 'B2', title: '医疗里的温柔技术', subtitle: 'AI triage paired with human listening', topic: 'Medicine', readingTimeMin: 4,
    sentences: [
      [zhSeg('在/zài/4/in 放射科/fàngshèkē/4/radiology ， 智能/zhìnéng/4/smart 辅助/fǔzhù/3/assist 软件/ruǎnjiàn/3/software 已能/yǐ_néng/3/can_now 快速/kuàisù/4/swiftly 标出/biāochū/1/flag 微小/wēixiǎo/1/tiny 结节/jiéjié/2/nodules 。'), 'In radiology, assistive software already flags tiny nodules swiftly.'],
      [zhSeg('不过/búguò/2/yet 医生们/yīshēngmen/1/physicians 清楚/qīngchu/1/know ， 算法/suànfǎ/4/algorithms 看得见/kàn_de_jiàn/4/see 像素/xiàngsù/4/pixels ， 却/què/4/yet 看不见/kàn_bu_jiàn/4/cannot_see 患者/huànzhě/4/patients 眼底/yǎndǐ/3/eyes 的/de/5/part. 担忧/dānyōu/1/worry 。'), 'Yet doctors know algorithms read pixels, never the worry in a patient’s eyes.'],
      [zhSeg('省下来/shěng_xiàlái/3/saved 的/de/5/part. 十分钟/shí_fēnzhōng/2/ten_minutes ， 正好/zhènghǎo/4/perfectly 用来/yònglái/4/used_to 耐心/nàixīn/4/patiently 解释/jiěshì/3/explain 方案/fāng’àn/1/options 和/hé/2/and 安抚/ānfǔ/1/reassure 家属/jiāshǔ/1/family 。'), 'Those saved ten minutes let physicians explain options calmly and ease families.'],
      [zhSeg('最好/zuìhǎo/4/best 的/de/5/part. 技术/jìshù/4/tech 从不/cóngbù/2/never 替代/tìdài/4/replaces 医者/yīzhě/1/healers ， 而是/érshì/2/but 帮/bāng/1/helps 他们/tāmen/1/them 找回/zhǎohuí/3/reclaim 人文/rénwén/2/human 温度/wēndù/1/warmth 。'), 'The best technology never replaces clinicians — it returns room for human warmth.']
    ],
    questions: [{ prompt: 'How do doctors use the time saved by assistive software?', options: ['To close clinics early', 'To explain options and reassure families', 'To skip reading scans', 'To cut appointments completely'], correctIndex: 1, explanation: '“正好用来耐心解释方案和安抚家属。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b2-7', level: 'B2', title: '宋代瓷器的留白', subtitle: 'How kiln flaws became crackle poetry', topic: 'Art & History', readingTimeMin: 4,
    sentences: [
      [zhSeg('参观/cānguān/1/visiting 博物馆/bówùguǎn/2/museum 时/shí/2/when ， 最/zuì/4/most 吸引/xīyǐn/1/captivating 我/wǒ/3/me 的/de/5/part. 并非/bìngfēi/4/was_not 金光闪闪/jīnguāng_shǎnshǎn/1/gleaming 的/de/5/part. 珍宝/zhēnbǎo/1/treasures 。'), 'What held me longest at the museum was never gleaming gold.'],
      [zhSeg('反而/fǎn’ér/3/rather 是/shì/4/was 一只/yì_zhī/4/a 布满/bùmǎn/4/veined_with 细密/xìmì/4/fine 冰裂纹/bīnglièwén/1/ice-crackle 的/de/5/part. 宋代/Sòngdài/4/Song_dynasty 青瓷/qīngcí/1/celadon 洗/xǐ/3/brush-washer 。'), 'It was a Song celadon basin netted in delicate ice-crackle lines.'],
      [zhSeg('讲解员/jiǎngjiěyuán/3/docent 说/shuō/1/said ， 开片/kāipiàn/1/crackle 最初/zuìchū/4/originally 只是/zhǐshì/3/was_only 胎釉/tāiyòu/1/clay-and-glaze 收缩/shōusuō/1/shrinkage 不均/bùjūn/4/uneven 的/de/5/part. 意外/yìwài/4/flaw 。'), 'The docent explained crackle began as an accident of mismatched clay and glaze shrinkage.'],
      [zhSeg('匠人/jiàngrén/4/potters 没有/méiyǒu/2/did_not 丢弃/diūqì/1/discard 它/tā/1/it ， 反而/fǎn’ér/3/instead 顺着/shùn_zhe/4/following 裂纹/lièwén/4/cracks 点化出/diǎnhuà_chū/3/transformed 千年/qiānnián/1/millennial 美学/měixué/3/beauty 。'), 'Potters kept the flaw and turned chance cracks into a thousand years of beauty.']
    ],
    questions: [{ prompt: 'How did Song celadon crackle glazes originate?', options: ['Carved with diamond knives', 'Mismatched clay and glaze shrinkage', 'Painted with silver ink', 'Frozen in winter snow'], correctIndex: 1, explanation: '“胎釉收缩不均的意外。”' }]
  }),
  makeZhStory({
    id: 'zh-st-b2-8', level: 'B2', title: '长期复利的耐心', subtitle: 'Small daily habits compound across seasons', topic: 'Mindset', readingTimeMin: 4,
    sentences: [
      [zhSeg('很多/hěnduō/3/many 人/rén/2/people 学语言/xué_yǔyán/2/learning_languages 头两周/tóu_liǎng_zhōu/2/first_two_weeks 热情/rèqíng/4/energy 高涨/gāozhǎng/1/soaring ， 恨不得/hènbude/4/eager_to 每天/měitiān/3/daily 背/bèi/4/memorize 一百词/yìbǎi_cí/4/100_words 。'), 'Many learners charge hard for two weeks hoping to memorize a hundred words daily.'],
      [zhSeg('可/kě/3/yet 不到/búdào/2/within_a 月/yuè/4/month 精力/jīnglì/1/energy 见底/jiàndǐ/4/runs_dry ， 书本/shūběn/1/books 便/biàn/4/then 悄然/qiǎorán/3/quietly 落灰/luòhuī/4/collect_dust 。'), 'Before a month ends energy bottoms out and books gather dust.'],
      [zhSeg('其实/qíshí/2/truthfully 每天/měitiān/3/daily 坚持/jiānchí/1/steady 十五分钟/shíwǔ_fēnzhōng/2/15_minutes 听读/tīngdú/1/listen-and-read ， 一年/yì_nián/4/one_year 下来/xiàlái/4/adds_up 足以/zúyǐ/2/enough 跨过/kuàguò/4/cross 两大/liǎng_dà/3/two_major 台阶/táijiē/2/tiers 。'), 'Fifteen steady minutes daily adds up over a year to jump two full levels.'],
      [zhSeg('语言/yǔyán/3/language 从不/cóngbù/2/never 辜负/gūfù/1/betrays 慢工/màngōng/4/patient_craft ， 时间/shíjiān/2/time 自会/zìhuì/4/naturally 给出/gěichū/3/delivers 最慷慨/zuì_kāngkǎi/4/generous 回报/huíbào/2/reward 。'), 'Language never betrays steady patience; time compounds the richest reward.']
    ],
    questions: [{ prompt: 'What habit beats short bursts of memorizing 100 words daily?', options: ['Studying only before exams', 'Fifteen steady minutes every day', 'Skipping audio entirely', 'Switching apps weekly'], correctIndex: 1, explanation: '“每天坚持十五分钟听读。”' }]
  })
];

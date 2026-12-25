import { DeckCard } from '../../types';
import { zhDeckA1Extra } from './deckA1Extra';
import { zhDeckA2Extra } from './deckA2Extra';
import { zhDeckB1Extra } from './deckB1Extra';
import { zhDeckB2Extra } from './deckB2Extra';
import { zhDeckC1Extra } from './deckC1Extra';
import { zhDeckC2Extra } from './deckC2Extra';

export type ZhDeckTuple = [
  id: string,
  sentence: string,
  clozeTarget: string,
  pinyin: string,
  translation: string,
  literalNote: string,
  grammarTag: string
];

export function mapZhDeck(
  level: DeckCard['level'],
  freqBand: DeckCard['freqBand'],
  rows: ZhDeckTuple[]
): DeckCard[] {
  return rows.map(([id, sentence, clozeTarget, pinyin, translation, literalNote, grammarTag]) => ({
    id,
    level,
    freqBand,
    sentence,
    clozeTarget,
    pinyin,
    translation,
    literalNote,
    grammarTag
  }));
}

const zhDeckCoreA1: DeckCard[] = mapZhDeck('A1', 'top-500', [
  ['zh-1', '你好！很高兴认识你。', '很高兴', 'Nǐ hǎo! Hěn gāoxìng rènshi nǐ.', 'Hello! Very glad to meet you.', '很 links subjects to adjectives naturally.', 'Greetings'],
  ['zh-2', '我是医生，每天学中文。', '是医生', 'Wǒ shì yīshēng, měitiān xué Zhōngwén.', 'I am a doctor and study Chinese every day.', 'No articles needed before professions.', 'Identity'],
  ['zh-3', '请问，我要一杯热咖啡。', '一杯', 'Qǐngwèn, wǒ yào yì bēi rè kāfēi.', 'Excuse me, I would like a cup of hot coffee.', '杯 = measure word for cups.', 'Café'],
  ['zh-4', '谢谢你，不客气！', '不客气', 'Xièxie nǐ, bú kèqi!', 'Thank you — you are welcome!', '不 shifts to bú before 4th tone.', 'Politeness'],
  ['zh-5', '对不起，我来晚了。', '对不起', 'Duìbuqǐ, wǒ lái wǎn le.', 'Sorry, I arrived late.', 'Sentence-final 了 marks new fact.', 'Politeness'],
  ['zh-6', '没关系，请坐吧。', '没关系', 'Méi guānxi, qǐng zuò ba.', 'No problem, please have a seat.', '吧 softens invitations.', 'Politeness'],
  ['zh-7', '你叫什么名字？', '什么名字', 'Nǐ jiào shénme míngzi?', 'What is your name?', 'Question words stay in place.', 'Questions'],
  ['zh-8', '我叫王明，来自北京。', '来自', 'Wǒ jiào Wáng Míng, láizì Běijīng.', 'My name is Wang Ming; I come from Beijing.', '来自 = hail from.', 'Identity'],
  ['zh-9', '请问，洗手间在哪儿？', '在哪儿', 'Qǐngwèn, xǐshǒujiān zài nǎr?', 'Excuse me, where is the restroom?', '哪儿 = where.', 'Navigation'],
  ['zh-10', '现在是早上八点半。', '八点半', 'Xiànzài shì zǎoshang bā diǎn bàn.', 'It is 8:30 in the morning now.', '半 = half past.', 'Time'],
  ['zh-11', '这个杯子多少钱？', '多少钱', 'Zhège bēizi duōshao qián?', 'How much is this cup?', 'Classic price question.', 'Shopping'],
  ['zh-12', '太贵了，能便宜一点吗？', '便宜一点', 'Tài guì le, néng piányi yìdiǎn ma?', 'Too expensive — can it be a little cheaper?', '太……了 adds emphasis.', 'Shopping'],
  ['zh-13', '我不吃辣，谢谢。', '不吃辣', 'Wǒ bù chī là, xièxie.', 'I do not eat spicy food, thanks.', 'Essential restaurant line.', 'Dining'],
  ['zh-14', '服务员，买单！', '买单', 'Fúwùyuán, mǎidān!', 'Server, check please!', 'mǎidān = pay the bill.', 'Dining'],
  ['zh-15', '我家有四口人。', '四口人', 'Wǒ jiā yǒu sì kǒu rén.', 'There are four people in my family.', '口 counts household members.', 'Family'],
  ['zh-16', '今天天气非常好。', '非常好', 'Jīntiān tiānqì fēicháng hǎo.', 'Today’s weather is really great.', '非常 = very / extremely.', 'Weather'],
  ['zh-17', '明天会下雨吗？', '下雨', 'Míngtiān huì xiàyǔ ma?', 'Will it rain tomorrow?', '会 predicts likely weather.', 'Weather'],
  ['zh-18', '我去过上海和杭州。', '去过', 'Wǒ qù guo Shànghǎi hé Hángzhōu.', 'I have been to Shanghai and Hangzhou.', 'Verb + 过 = life experience.', 'Aspect'],
  ['zh-19', '我在看一本中文书。', '在看', 'Wǒ zài kàn yì běn Zhōngwén shū.', 'I am reading a Chinese book right now.', '在 marks ongoing action.', 'Aspect'],
  ['zh-20', '慢走，下次再见！', '再见', 'Màn zǒu, xiàcì zàijiàn!', 'Take care, see you next time!', '慢走 = warm farewell to guests.', 'Politeness']
]);

export const mandarinDeck: DeckCard[] = [
  ...zhDeckCoreA1,
  ...zhDeckA1Extra,
  ...zhDeckA2Extra,
  ...zhDeckB1Extra,
  ...zhDeckB2Extra,
  ...zhDeckC1Extra,
  ...zhDeckC2Extra
];

import { LanguagePack, Story, StorySentence, StoryToken } from '../types';
import { resolveDialect } from './text';

export interface PastedPassage {
  id: string;
  langId: string;
  title: string;
  rawText: string;
  createdAt: number;
}

export interface LookupEntry {
  lemma: string;
  pos?: string;
  en: string;
  note?: string;
}

const STORAGE_KEY = 'verba_pasted_texts_v1';

// Compact high-frequency Spanish-English fallback dictionary for pasted texts
const COMMON_ES_DICT: Record<string, LookupEntry> = {
  'el': { lemma: 'el', pos: 'art.', en: 'the (m.)' },
  'la': { lemma: 'la', pos: 'art.', en: 'the (f.) / her' },
  'los': { lemma: 'los', pos: 'art.', en: 'the (m. pl.)' },
  'las': { lemma: 'las', pos: 'art.', en: 'the (f. pl.)' },
  'un': { lemma: 'un', pos: 'art.', en: 'a / an (m.)' },
  'una': { lemma: 'una', pos: 'art.', en: 'a / an (f.)' },
  'unos': { lemma: 'unos', pos: 'art.', en: 'some (m.)' },
  'unas': { lemma: 'unas', pos: 'art.', en: 'some (f.)' },
  'de': { lemma: 'de', pos: 'prep.', en: 'of / from' },
  'del': { lemma: 'de + el', pos: 'contr.', en: 'of the / from the' },
  'a': { lemma: 'a', pos: 'prep.', en: 'to / at' },
  'al': { lemma: 'a + el', pos: 'contr.', en: 'to the' },
  'en': { lemma: 'en', pos: 'prep.', en: 'in / on / at' },
  'y': { lemma: 'y', pos: 'conj.', en: 'and' },
  'e': { lemma: 'e', pos: 'conj.', en: 'and (before i/hi)' },
  'o': { lemma: 'o', pos: 'conj.', en: 'or' },
  'u': { lemma: 'u', pos: 'conj.', en: 'or (before o/ho)' },
  'que': { lemma: 'que', pos: 'conj.', en: 'that / which / than' },
  'qué': { lemma: 'qué', pos: 'pron.', en: 'what / how' },
  'con': { lemma: 'con', pos: 'prep.', en: 'with' },
  'sin': { lemma: 'sin', pos: 'prep.', en: 'without' },
  'por': { lemma: 'por', pos: 'prep.', en: 'for / by / through' },
  'para': { lemma: 'para', pos: 'prep.', en: 'for / in order to' },
  'pero': { lemma: 'pero', pos: 'conj.', en: 'but' },
  'sino': { lemma: 'sino', pos: 'conj.', en: 'but rather' },
  'porque': { lemma: 'porque', pos: 'conj.', en: 'because' },
  'como': { lemma: 'como', pos: 'conj.', en: 'like / as / since' },
  'cómo': { lemma: 'cómo', pos: 'adv.', en: 'how' },
  'cuando': { lemma: 'cuando', pos: 'conj.', en: 'when' },
  'cuándo': { lemma: 'cuándo', pos: 'adv.', en: 'when?' },
  'donde': { lemma: 'donde', pos: 'adv.', en: 'where' },
  'dónde': { lemma: 'dónde', pos: 'adv.', en: 'where?' },
  'quien': { lemma: 'quien', pos: 'pron.', en: 'who / whom' },
  'quién': { lemma: 'quién', pos: 'pron.', en: 'who?' },
  'si': { lemma: 'si', pos: 'conj.', en: 'if / whether' },
  'sí': { lemma: 'sí', pos: 'adv.', en: 'yes' },
  'no': { lemma: 'no', pos: 'adv.', en: 'no / not' },
  'ni': { lemma: 'ni', pos: 'conj.', en: 'neither / nor' },
  'muy': { lemma: 'muy', pos: 'adv.', en: 'very' },
  'más': { lemma: 'más', pos: 'adv.', en: 'more / most' },
  'menos': { lemma: 'menos', pos: 'adv.', en: 'less / fewer' },
  'también': { lemma: 'también', pos: 'adv.', en: 'also / too' },
  'tampoco': { lemma: 'tampoco', pos: 'adv.', en: 'neither / not either' },
  'siempre': { lemma: 'siempre', pos: 'adv.', en: 'always' },
  'nunca': { lemma: 'nunca', pos: 'adv.', en: 'never' },
  'todavía': { lemma: 'todavía', pos: 'adv.', en: 'still / yet' },
  'aún': { lemma: 'aún', pos: 'adv.', en: 'still / yet' },
  'ya': { lemma: 'ya', pos: 'adv.', en: 'already / now' },
  'ahora': { lemma: 'ahora', pos: 'adv.', en: 'now' },
  'hoy': { lemma: 'hoy', pos: 'adv.', en: 'today' },
  'ayer': { lemma: 'ayer', pos: 'adv.', en: 'yesterday' },
  'mañana': { lemma: 'mañana', pos: 'n./adv.', en: 'tomorrow / morning' },
  'aquí': { lemma: 'aquí', pos: 'adv.', en: 'here' },
  'allí': { lemma: 'allí', pos: 'adv.', en: 'there' },
  'entonces': { lemma: 'entonces', pos: 'adv.', en: 'then / so' },
  'luego': { lemma: 'luego', pos: 'adv.', en: 'then / later' },
  'después': { lemma: 'después', pos: 'adv.', en: 'after / later' },
  'antes': { lemma: 'antes', pos: 'adv.', en: 'before' },
  'mientras': { lemma: 'mientras', pos: 'conj.', en: 'while' },
  'aunque': { lemma: 'aunque', pos: 'conj.', en: 'although / even though' },
  'hasta': { lemma: 'hasta', pos: 'prep.', en: 'until / up to / even' },
  'desde': { lemma: 'desde', pos: 'prep.', en: 'from / since' },
  'entre': { lemma: 'entre', pos: 'prep.', en: 'between / among' },
  'sobre': { lemma: 'sobre', pos: 'prep.', en: 'on / about / over' },
  'hacia': { lemma: 'hacia', pos: 'prep.', en: 'toward' },
  'contra': { lemma: 'contra', pos: 'prep.', en: 'against' },
  'durante': { lemma: 'durante', pos: 'prep.', en: 'during' },
  'según': { lemma: 'según', pos: 'prep.', en: 'according to' },
  'yo': { lemma: 'yo', pos: 'pron.', en: 'I' },
  'tú': { lemma: 'tú', pos: 'pron.', en: 'you (informal)' },
  'él': { lemma: 'él', pos: 'pron.', en: 'he' },
  'ella': { lemma: 'ella', pos: 'pron.', en: 'she' },
  'usted': { lemma: 'usted', pos: 'pron.', en: 'you (formal)' },
  'nosotros': { lemma: 'nosotros', pos: 'pron.', en: 'we' },
  'ellos': { lemma: 'ellos', pos: 'pron.', en: 'they (m.)' },
  'ellas': { lemma: 'ellas', pos: 'pron.', en: 'they (f.)' },
  'ustedes': { lemma: 'ustedes', pos: 'pron.', en: 'you all' },
  'me': { lemma: 'me', pos: 'pron.', en: 'me / myself' },
  'te': { lemma: 'te', pos: 'pron.', en: 'you / yourself' },
  'se': { lemma: 'se', pos: 'pron.', en: 'himself / herself / passive' },
  'nos': { lemma: 'nos', pos: 'pron.', en: 'us / ourselves' },
  'le': { lemma: 'le', pos: 'pron.', en: 'to him / her / you' },
  'les': { lemma: 'les', pos: 'pron.', en: 'to them / you all' },
  'lo': { lemma: 'lo', pos: 'pron.', en: 'it / him / what' },
  'mi': { lemma: 'mi', pos: 'adj.', en: 'my' },
  'mis': { lemma: 'mi', pos: 'adj.', en: 'my (pl.)' },
  'tu': { lemma: 'tu', pos: 'adj.', en: 'your' },
  'su': { lemma: 'su', pos: 'adj.', en: 'his / her / their / your' },
  'sus': { lemma: 'su', pos: 'adj.', en: 'his / her / their (pl.)' },
  'nuestro': { lemma: 'nuestro', pos: 'adj.', en: 'our (m.)' },
  'nuestra': { lemma: 'nuestro', pos: 'adj.', en: 'our (f.)' },
  'este': { lemma: 'este', pos: 'adj.', en: 'this (m.)' },
  'esta': { lemma: 'este', pos: 'adj.', en: 'this (f.)' },
  'ese': { lemma: 'ese', pos: 'adj.', en: 'that (m.)' },
  'esa': { lemma: 'ese', pos: 'adj.', en: 'that (f.)' },
  'esto': { lemma: 'esto', pos: 'pron.', en: 'this' },
  'eso': { lemma: 'eso', pos: 'pron.', en: 'that' },
  'todo': { lemma: 'todo', pos: 'adj./pron.', en: 'all / everything' },
  'toda': { lemma: 'todo', pos: 'adj.', en: 'all / whole (f.)' },
  'todos': { lemma: 'todo', pos: 'pron.', en: 'all / everyone' },
  'cada': { lemma: 'cada', pos: 'adj.', en: 'each / every' },
  'otro': { lemma: 'otro', pos: 'adj.', en: 'other / another (m.)' },
  'otra': { lemma: 'otro', pos: 'adj.', en: 'other / another (f.)' },
  'mismo': { lemma: 'mismo', pos: 'adj.', en: 'same' },
  'algo': { lemma: 'algo', pos: 'pron.', en: 'something' },
  'nada': { lemma: 'nada', pos: 'pron.', en: 'nothing' },
  'alguien': { lemma: 'alguien', pos: 'pron.', en: 'someone' },
  'nadie': { lemma: 'nadie', pos: 'pron.', en: 'nobody' },
  'ser': { lemma: 'ser', pos: 'v.', en: 'to be (identity)' },
  'estar': { lemma: 'estar', pos: 'v.', en: 'to be (state/place)' },
  'tener': { lemma: 'tener', pos: 'v.', en: 'to have' },
  'hacer': { lemma: 'hacer', pos: 'v.', en: 'to do / make' },
  'poder': { lemma: 'poder', pos: 'v.', en: 'to be able to / can' },
  'decir': { lemma: 'decir', pos: 'v.', en: 'to say / tell' },
  'ir': { lemma: 'ir', pos: 'v.', en: 'to go' },
  'ver': { lemma: 'ver', pos: 'v.', en: 'to see' },
  'dar': { lemma: 'dar', pos: 'v.', en: 'to give' },
  'saber': { lemma: 'saber', pos: 'v.', en: 'to know (fact/skill)' },
  'querer': { lemma: 'querer', pos: 'v.', en: 'to want / love' },
  'llegar': { lemma: 'llegar', pos: 'v.', en: 'to arrive' },
  'pasar': { lemma: 'pasar', pos: 'v.', en: 'to pass / happen / spend' },
  'deber': { lemma: 'deber', pos: 'v.', en: 'must / should / owe' },
  'poner': { lemma: 'poner', pos: 'v.', en: 'to put / place' },
  'parecer': { lemma: 'parecer', pos: 'v.', en: 'to seem' },
  'quedar': { lemma: 'quedar', pos: 'v.', en: 'to stay / remain / fit' },
  'creer': { lemma: 'creer', pos: 'v.', en: 'to believe / think' },
  'hablar': { lemma: 'hablar', pos: 'v.', en: 'to speak / talk' },
  'llevar': { lemma: 'llevar', pos: 'v.', en: 'to carry / wear / take' },
  'dejar': { lemma: 'dejar', pos: 'v.', en: 'to leave / let' },
  'seguir': { lemma: 'seguir', pos: 'v.', en: 'to follow / continue' },
  'encontrar': { lemma: 'encontrar', pos: 'v.', en: 'to find' },
  'llamar': { lemma: 'llamar', pos: 'v.', en: 'to call' },
  'venir': { lemma: 'venir', pos: 'v.', en: 'to come' },
  'pensar': { lemma: 'pensar', pos: 'v.', en: 'to think' },
  'salir': { lemma: 'salir', pos: 'v.', en: 'to leave / go out' },
  'volver': { lemma: 'volver', pos: 'v.', en: 'to return' },
  'tomar': { lemma: 'tomar', pos: 'v.', en: 'to take / drink' },
  'conocer': { lemma: 'conocer', pos: 'v.', en: 'to know (person/place)' },
  'vivir': { lemma: 'vivir', pos: 'v.', en: 'to live' },
  'sentir': { lemma: 'sentir', pos: 'v.', en: 'to feel' },
  'tratar': { lemma: 'tratar', pos: 'v.', en: 'to try / treat' },
  'mirar': { lemma: 'mirar', pos: 'v.', en: 'to look at / watch' },
  'contar': { lemma: 'contar', pos: 'v.', en: 'to tell / count' },
  'empezar': { lemma: 'empezar', pos: 'v.', en: 'to begin / start' },
  'esperar': { lemma: 'esperar', pos: 'v.', en: 'to wait / hope' },
  'buscar': { lemma: 'buscar', pos: 'v.', en: 'to look for' },
  'entrar': { lemma: 'entrar', pos: 'v.', en: 'to enter' },
  'trabajar': { lemma: 'trabajar', pos: 'v.', en: 'to work' },
  'escribir': { lemma: 'escribir', pos: 'v.', en: 'to write' },
  'leer': { lemma: 'leer', pos: 'v.', en: 'to read' },
  'comer': { lemma: 'comer', pos: 'v.', en: 'to eat' },
  'beber': { lemma: 'beber', pos: 'v.', en: 'to drink' },
  'dormir': { lemma: 'dormir', pos: 'v.', en: 'to sleep' },
  'comprar': { lemma: 'comprar', pos: 'v.', en: 'to buy' },
  'pagar': { lemma: 'pagar', pos: 'v.', en: 'to pay' },
  'necesitar': { lemma: 'necesitar', pos: 'v.', en: 'to need' },
  'ayudar': { lemma: 'ayudar', pos: 'v.', en: 'to help' },
  'aprender': { lemma: 'aprender', pos: 'v.', en: 'to learn' },
  'entender': { lemma: 'entender', pos: 'v.', en: 'to understand' },
  'tiempo': { lemma: 'tiempo', pos: 'n. (m.)', en: 'time / weather' },
  'vida': { lemma: 'vida', pos: 'n. (f.)', en: 'life' },
  'mundo': { lemma: 'mundo', pos: 'n. (m.)', en: 'world' },
  'persona': { lemma: 'persona', pos: 'n. (f.)', en: 'person' },
  'gente': { lemma: 'gente', pos: 'n. (f.)', en: 'people' },
  'hombre': { lemma: 'hombre', pos: 'n. (m.)', en: 'man' },
  'mujer': { lemma: 'mujer', pos: 'n. (f.)', en: 'woman' },
  'casa': { lemma: 'casa', pos: 'n. (f.)', en: 'house / home' },
  'ciudad': { lemma: 'ciudad', pos: 'n. (f.)', en: 'city' },
  'país': { lemma: 'país', pos: 'n. (m.)', en: 'country' },
  'día': { lemma: 'día', pos: 'n. (m.)', en: 'day' },
  'noche': { lemma: 'noche', pos: 'n. (f.)', en: 'night' },
  'año': { lemma: 'año', pos: 'n. (m.)', en: 'year' },
  'vez': { lemma: 'vez', pos: 'n. (f.)', en: 'time / occasion' },
  'parte': { lemma: 'parte', pos: 'n. (f.)', en: 'part' },
  'cosa': { lemma: 'cosa', pos: 'n. (f.)', en: 'thing' },
  'trabajo': { lemma: 'trabajo', pos: 'n. (m.)', en: 'work / job' },
  'agua': { lemma: 'agua', pos: 'n. (f.)', en: 'water' },
  'comida': { lemma: 'comida', pos: 'n. (f.)', en: 'food / meal' },
  'familia': { lemma: 'familia', pos: 'n. (f.)', en: 'family' },
  'amigo': { lemma: 'amigo', pos: 'n. (m.)', en: 'friend' },
  'libro': { lemma: 'libro', pos: 'n. (m.)', en: 'book' },
  'palabra': { lemma: 'palabra', pos: 'n. (f.)', en: 'word' },
  'historia': { lemma: 'historia', pos: 'n. (f.)', en: 'story / history' },
  'dinero': { lemma: 'dinero', pos: 'n. (m.)', en: 'money' },
  'mano': { lemma: 'mano', pos: 'n. (f.)', en: 'hand' },
  'ojo': { lemma: 'ojo', pos: 'n. (m.)', en: 'eye' },
  'ojos': { lemma: 'ojo', pos: 'n. (m.)', en: 'eyes' },
  'bueno': { lemma: 'bueno', pos: 'adj.', en: 'good' },
  'malo': { lemma: 'malo', pos: 'adj.', en: 'bad' },
  'grande': { lemma: 'grande', pos: 'adj.', en: 'big / great' },
  'pequeño': { lemma: 'pequeño', pos: 'adj.', en: 'small' },
  'nuevo': { lemma: 'nuevo', pos: 'adj.', en: 'new' },
  'viejo': { lemma: 'viejo', pos: 'adj.', en: 'old' },
  'primero': { lemma: 'primero', pos: 'adj.', en: 'first' },
  'último': { lemma: 'último', pos: 'adj.', en: 'last / latest' },
  'mejor': { lemma: 'mejor', pos: 'adj.', en: 'better / best' },
  'peor': { lemma: 'peor', pos: 'adj.', en: 'worse / worst' },
  'mucho': { lemma: 'mucho', pos: 'adj./adv.', en: 'much / a lot' },
  'poco': { lemma: 'poco', pos: 'adj./adv.', en: 'little / few' },
  'bien': { lemma: 'bien', pos: 'adv.', en: 'well' },
  'mal': { lemma: 'mal', pos: 'adv.', en: 'badly' }
};

function stripAccents(s: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

const lookupCache = new Map<string, Map<string, LookupEntry>>();

export function buildWordLookup(pack: LanguagePack): Map<string, LookupEntry> {
  const cached = lookupCache.get(pack.meta.id);
  if (cached) return cached;

  const map = new Map<string, LookupEntry>();

  // 1. Base compact dictionary for Spanish
  if (pack.meta.id === 'es') {
    for (const [k, v] of Object.entries(COMMON_ES_DICT)) {
      map.set(k.toLowerCase(), v);
    }
  }

  // 2. Review deck glosses (clozeTarget -> literalNote)
  for (const card of pack.deck) {
    const tgt = resolveDialect(card.clozeTarget, pack.meta.defaultDialect).trim().toLowerCase();
    if (!tgt || tgt.includes(' ')) continue;
    if (!map.has(tgt) && card.literalNote) {
      // Extract concise meaning before middot if present
      const noteStr = resolveDialect(card.literalNote, pack.meta.defaultDialect);
      const firstPart = noteStr.split('·')[0].trim();
      const eqIdx = firstPart.indexOf('=');
      const en = eqIdx >= 0 ? firstPart.slice(eqIdx + 1).trim() : firstPart;
      if (en) {
        map.set(tgt, { lemma: tgt, pos: card.grammarTag, en });
      }
    }
  }

  // 3. All story tokens (highest precision — overwrites generic fallbacks)
  for (const story of pack.stories) {
    for (const sent of story.sentences) {
      for (const tok of sent.tokens) {
        if (tok.punct || !tok.en || tok.pos === 'word') continue;
        const key = tok.text.toLowerCase();
        map.set(key, {
          lemma: tok.lemma || key,
          pos: tok.pos,
          en: tok.en,
          note: tok.note
        });
      }
    }
  }

  lookupCache.set(pack.meta.id, map);
  return map;
}

export function lookupWord(map: Map<string, LookupEntry>, word: string): LookupEntry | undefined {
  const lower = word.toLowerCase();
  const exact = map.get(lower);
  if (exact) return exact;
  // Accent-insensitive fallback
  const stripped = stripAccents(lower);
  if (stripped !== lower) {
    const direct = map.get(stripped);
    if (direct) return direct;
  }
  return undefined;
}

export function loadPastedPassages(langId: string): PastedPassage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PastedPassage[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((p) => p.langId === langId).sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
}

export function savePastedPassage(passage: PastedPassage): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const all: PastedPassage[] = raw ? JSON.parse(raw) : [];
    const next = [passage, ...all.filter((p) => p.id !== passage.id)];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
}

export function deletePastedPassage(id: string): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const all: PastedPassage[] = JSON.parse(raw);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all.filter((p) => p.id !== id)));
  } catch {
    // ignore
  }
}

export function splitIntoSentences(rawText: string): string[] {
  const cleaned = rawText.replace(/\r\n/g, '\n').trim();
  if (!cleaned) return [];
  const paragraphs = cleaned.split(/\n+/).map((p) => p.trim()).filter(Boolean);
  const out: string[] = [];
  for (const para of paragraphs) {
    const matches = para.match(/[^.!?…]+[.!?…]+["»”)]*|[^.!?…]+$/g) || [para];
    for (const m of matches) {
      const s = m.trim();
      if (s) out.push(s);
    }
  }
  return out;
}

export function tokenizePastedSentence(sentence: string, lookup: Map<string, LookupEntry>): StoryToken[] {
  const parts = sentence.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+|[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+/g) || [];
  return parts.map((part) => {
    const isWord = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(part);
    if (!isWord) return { text: part, punct: true };
    const hit = lookupWord(lookup, part);
    if (hit) {
      return { text: part, lemma: hit.lemma, pos: hit.pos, en: hit.en, note: hit.note };
    }
    return { text: part, lemma: part.toLowerCase(), pos: undefined, en: undefined };
  });
}

export function passageToStory(passage: PastedPassage, pack: LanguagePack): Story {
  const lookup = buildWordLookup(pack);
  const sents = splitIntoSentences(passage.rawText);
  const sentences: StorySentence[] = sents.map((text, idx) => ({
    id: `${passage.id}-s${idx + 1}`,
    text,
    english: '',
    tokens: tokenizePastedSentence(text, lookup)
  }));
  const wordCount = passage.rawText.trim().split(/\s+/).filter(Boolean).length;
  return {
    id: passage.id,
    level: 'A2',
    title: passage.title.trim() || 'Pasted Text',
    subtitle: `Your pasted text · ${sentences.length} ${sentences.length === 1 ? 'sentence' : 'sentences'}`,
    category: 'Pasted Text',
    readingMin: Math.max(1, Math.round(wordCount / 90)),
    sentences
  };
}

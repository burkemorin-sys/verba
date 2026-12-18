import { LanguageId, LanguagePack } from '../types';
import { spanishPack } from './es';
import { germanPack } from './de';
import { portuguesePack } from './pt';
import { frenchPack } from './fr';
import { mandarinPack } from './zh';

export const LANGUAGE_PACKS: Record<LanguageId, LanguagePack> = {
  es: spanishPack,
  de: germanPack,
  pt: portuguesePack,
  fr: frenchPack,
  zh: mandarinPack
};

export const LANGUAGE_LIST: LanguagePack[] = [
  spanishPack,
  germanPack,
  portuguesePack,
  frenchPack,
  mandarinPack
];

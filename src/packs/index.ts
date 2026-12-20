import { LanguageId, LanguagePack } from '../types';
import { spanishPack } from './es';
import { germanPack } from './de';
import { portuguesePack } from './pt';
import { frenchPack } from './fr';

export const LANGUAGE_PACKS: Record<LanguageId, LanguagePack> = {
  es: spanishPack,
  de: germanPack,
  pt: portuguesePack,
  fr: frenchPack
};

export const LANGUAGE_LIST: LanguagePack[] = [
  spanishPack,
  germanPack,
  portuguesePack,
  frenchPack
];

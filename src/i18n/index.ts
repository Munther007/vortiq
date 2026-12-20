import { ar, type Dict } from './ar.ts';
import { de } from './de.ts';
import { en } from './en.ts';
import { fa } from './fa.ts';
import { fr } from './fr.ts';
import type { Locale } from './locales.ts';
import { pt } from './pt.ts';
import { zh } from './zh.ts';

export * from './locales.ts';
export type { Dict };
export const dictionaries: Record<Locale, Dict> = { ar, en, fr, de, zh, pt, fa };

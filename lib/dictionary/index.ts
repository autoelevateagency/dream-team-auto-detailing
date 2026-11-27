import { en } from "@/lib/dictionary/en";
import { ur } from "@/lib/dictionary/ur";
import type { Dictionary } from "@/lib/dictionary/types";

export type Locale = "EN" | "UR";

export const dictionaries: Record<Locale, Dictionary> = {
  EN: en,
  UR: ur,
};

export const DEFAULT_LOCALE: Locale = "EN";

export const getDictionary = (locale: Locale = DEFAULT_LOCALE): Dictionary =>
  dictionaries[locale] ?? dictionaries[DEFAULT_LOCALE];

export type { Dictionary };

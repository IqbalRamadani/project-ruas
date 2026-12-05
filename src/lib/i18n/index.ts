import { ar } from "./ar";
import { id, type Dictionary } from "./id";

export const locales = ["id", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "id";

const dictionaries: Record<Locale, Dictionary> = { id, ar };

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const getDictionary = (locale: Locale) => dictionaries[locale];
export const dir = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

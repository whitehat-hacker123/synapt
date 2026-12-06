export const locales = ["en", "ko"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
/** Remembers the language a visitor picked with the header switch. */
export const localeCookie = "lang";
export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

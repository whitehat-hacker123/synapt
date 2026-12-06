"use client";

import { createContext, useContext } from "react";
import { defaultLocale, type Locale } from "./config";
import { dictionaries } from "./dictionaries";

const LocaleContext = createContext<Locale>(defaultLocale);

export function LocaleProvider({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return <LocaleContext value={lang}>{children}</LocaleContext>;
}

export const useLang = () => useContext(LocaleContext);
/** Dictionaries hold functions, so client components look them up here instead of receiving them as props. */
export const useDict = () => dictionaries[useLang()];

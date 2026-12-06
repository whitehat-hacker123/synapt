import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { hasLocale, locales } from "./config";
import { dictionaries } from "./dictionaries";
import type { Dictionary } from "./en";

export async function getLocale() {
  const value = await lang();
  if (!value || !hasLocale(value)) notFound();
  return value;
}

export const getDict = async () => dictionaries[await getLocale()];

/** Links each page to its versions in the other languages. `path` is without the language prefix. */
export async function alternates(path: string): Promise<Metadata["alternates"]> {
  const current = await getLocale();
  return { canonical: `/${current}${path}`, languages: Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])) };
}

export async function pageMetadata(page: keyof Dictionary["meta"]["pages"]): Promise<Metadata> {
  return { ...(await getDict()).meta.pages[page], alternates: await alternates(`/${page}`) };
}

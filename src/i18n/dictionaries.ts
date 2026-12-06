import type { Locale } from "./config";
import { en, type Dictionary } from "./en";
import { ko } from "./ko";

export const dictionaries: Record<Locale, Dictionary> = { en, ko };

"use client";

import Link from "next/link";
import { useLang } from "@/i18n/client";

/** A link inside the site. `href` is written without the language prefix, such as "/pricing". */
export function LocaleLink({ href, ...props }: Omit<React.ComponentProps<typeof Link>, "href"> & { href: string }) {
  const lang = useLang();
  return <Link href={`/${lang}${href === "/" ? "" : href}`} {...props} />;
}

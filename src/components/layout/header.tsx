"use client";

import { LocaleLink } from "@/components/locale-link";
import { useDict, useLang } from "@/i18n/client";
import { localeCookie, locales } from "@/i18n/config";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type LinksProps = { pathname: string; onSelect?: () => void };

function Links({ pathname, onSelect }: LinksProps) {
  const lang = useLang();
  const labels = useDict().layout.nav;
  return site.nav.map((href) => {
    const active = pathname.startsWith(`/${lang}${href}`);
    return (
      <LocaleLink
        key={href}
        href={href}
        onClick={onSelect}
        aria-current={active ? "page" : undefined}
        className={cn(
          "border-b-2 px-3 py-2 text-sm font-medium transition-colors hover:text-fg",
          active ? "border-fg text-fg" : "border-transparent text-muted",
        )}
      >
        {labels[href]}
      </LocaleLink>
    );
  });
}

function ActiveLinks({ onSelect }: { onSelect?: () => void }) {
  return <Links pathname={usePathname()} onSelect={onSelect} />;
}

function Nav({ onSelect }: { onSelect?: () => void }) {
  return (
    <Suspense fallback={<Links pathname="" onSelect={onSelect} />}>
      <ActiveLinks onSelect={onSelect} />
    </Suspense>
  );
}

const languageNames = { en: "English", ko: "한국어" };

/* A plain link: switching language reloads the page so the whole document, including <html lang>, changes. */
function LanguageLinks({ pathname }: { pathname: string }) {
  const lang = useLang();
  const label = useDict().layout.language;
  const rest = pathname.replace(/^\/(en|ko)(?=\/|$)/, "");
  return (
    <div role="group" aria-label={label} className="flex rounded-sm border border-line p-0.5 text-xs font-semibold">
      {locales.map((code) => (
        <a
          key={code}
          href={`/${code}${rest}`}
          hrefLang={code}
          lang={code}
          aria-label={languageNames[code]}
          aria-current={code === lang ? "true" : undefined}
          onClick={() => {
            document.cookie = `${localeCookie}=${code}; path=/; max-age=31536000; samesite=lax`;
          }}
          className={cn("grid h-8 w-8 place-items-center rounded-sm uppercase", code === lang ? "bg-fg text-panel" : "text-muted hover:text-fg")}
        >
          {code}
        </a>
      ))}
    </div>
  );
}

function ActiveLanguageLinks() {
  return <LanguageLinks pathname={usePathname()} />;
}

export function Header() {
  const t = useDict().layout;
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="glass-header sticky top-0 z-50 border-b border-line"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="flex h-16 w-full items-center justify-between px-[5%]">
        <LocaleLink href="/" onClick={close} aria-label={t.home(site.name)}>
          <Logo />
        </LocaleLink>
        <nav aria-label={t.mainMenu} className="hidden items-center gap-1 lg:flex">
          <Nav />
        </nav>
        <div className="flex items-center gap-2">
          <Suspense fallback={<LanguageLinks pathname="" />}>
            <ActiveLanguageLinks />
          </Suspense>
          <LocaleLink href="/contact" onClick={close} className="btn btn-solid min-h-9 px-3 whitespace-nowrap sm:px-4">
            {t.contact}
          </LocaleLink>
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center rounded-sm border border-fg/40 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label={t.mobileMenu} className="grid gap-1 border-t border-line p-4 lg:hidden">
          <Nav onSelect={close} />
        </nav>
      )}
    </header>
  );
}

import { Logo } from "./logo";
import { LocaleLink } from "@/components/locale-link";
import { getDict } from "@/i18n/server";
import { site } from "@/lib/site";

export async function Footer() {
  const { layout: t, meta } = await getDict();
  return (
    <footer className="border-t border-fg bg-panel">
      <div className="frame grid gap-10 py-14 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{meta.description}</p>
        </div>
        <nav aria-label={t.footerMenu} className="grid grid-cols-2 gap-3 text-sm">
          {[...site.nav.map((href) => ({ href, label: t.nav[href] })), { href: "/contact", label: t.contact }].map((item) => (
            <LocaleLink key={item.href} href={item.href} className="text-muted hover:text-fg">
              {item.label}
            </LocaleLink>
          ))}
        </nav>
        <p className="border-t border-line pt-6 text-xs leading-relaxed text-muted sm:col-span-2">{t.disclaimer(site.name)}</p>
      </div>
    </footer>
  );
}

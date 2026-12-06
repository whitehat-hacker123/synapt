import type { Metadata, Viewport } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/motion";
import { LocaleProvider } from "@/i18n/client";
import { locales } from "@/i18n/config";
import { getDict, getLocale } from "@/i18n/server";
import { site } from "@/lib/site";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getDict();
  return {
    metadataBase: new URL(site.url),
    title: { default: meta.homeTitle, template: `%s | ${site.name}` },
    description: meta.description,
    openGraph: { siteName: site.name, locale: meta.ogLocale, type: "website" },
  };
}

export const viewport: Viewport = { themeColor: "#000000" };

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await getLocale();
  const t = await getDict();
  return (
    <html lang={lang} className="antialiased">
      <body className="flex min-h-dvh flex-col">
        <LocaleProvider lang={lang}>
          <MotionProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-sm focus:bg-fg focus:px-4 focus:py-2 focus:text-panel"
            >
              {t.layout.skip}
            </a>
            <Header />
            <main id="main" className="flex-1">{children}</main>
            <Footer />
          </MotionProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}

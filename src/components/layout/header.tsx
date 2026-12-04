"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type LinksProps = { pathname: string; onSelect?: () => void };

function Links({ pathname, onSelect }: LinksProps) {
  return site.nav.map((item) => {
    const active = pathname.startsWith(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onSelect}
        aria-current={active ? "page" : undefined}
        className={cn(
          "border-b-2 px-3 py-2 text-sm font-medium transition-colors hover:text-fg",
          active ? "border-fg text-fg" : "border-transparent text-muted",
        )}
      >
        {item.label}
      </Link>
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

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="glass-header sticky top-0 z-50 border-b border-line"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="flex h-16 w-full items-center justify-between px-[5%]">
        <Link href="/" onClick={close} aria-label={`${site.name} home`}>
          <Logo />
        </Link>
        <nav aria-label="Main menu" className="hidden items-center gap-1 lg:flex">
          <Nav />
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/contact" onClick={close} className="btn btn-solid min-h-9 px-4">
            Contact
          </Link>
          <button
            type="button"
            className="grid size-10 cursor-pointer place-items-center rounded-sm border border-fg/40 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile menu" className="grid gap-1 border-t border-line p-4 lg:hidden">
          <Nav onSelect={close} />
        </nav>
      )}
    </header>
  );
}

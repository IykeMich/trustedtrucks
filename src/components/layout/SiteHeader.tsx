"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Wordmark } from "@/components/brand/Mark";
import { links, nav } from "@/content/site";
import { localize, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LanguageSwitcher } from "./LanguageSwitcher";

type HeaderText = Dictionary["header"] & { nav: Dictionary["nav"]; signIn: string; language: string };

export function SiteHeader({ lang, t }: { lang: Locale; t: HeaderText }) {
  const pathname = usePathname();
  const href = (path: string) => localize(lang, path);
  const overHero = pathname === href("/");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const transparent = overHero && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-300 ${
        transparent
          ? "on-dark bg-transparent text-paper"
          : "bg-paper/92 text-ink shadow-[0_1px_0_rgba(22,21,27,0.1)] backdrop-blur-md"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded focus:bg-amber focus:px-3 focus:py-2 focus:text-ink"
      >
        {t.skip}
      </a>
      <div className="wrap flex h-18 items-center justify-between gap-2 sm:gap-6">
        <Link href={href("/")} aria-label={t.homeLabel} className="shrink-0">
          <Wordmark />
        </Link>

        <nav aria-label={t.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-4 whitespace-nowrap text-[0.88rem] font-medium xl:gap-7 xl:text-[0.92rem]">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={href(item.href)}
                  aria-current={pathname.startsWith(href(item.href)) ? "page" : undefined}
                  className="relative py-2 opacity-85 transition-opacity hover:opacity-100 aria-[current=page]:opacity-100 aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:-bottom-0.5 aria-[current=page]:after:h-px aria-[current=page]:after:bg-current"
                >
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-4 lg:gap-3 xl:gap-4">
          <span className="hidden sm:inline-flex">
            <LanguageSwitcher lang={lang} label={t.language} compact />
          </span>
          <a
            href={links.signIn}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 text-[0.92rem] font-medium opacity-85 hover:opacity-100 sm:inline-flex"
          >
            {t.signIn} <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only">{t.signInNewTab}</span>
          </a>
          <a
            href={links.join}
            target="_blank"
            rel="noopener noreferrer"
            data-track="join_network_click"
            data-track-location="header"
            aria-label={t.joinLabel}
            className="btn btn-amber min-h-10.5! whitespace-nowrap px-3! text-[0.88rem] max-[399px]:text-[0.8rem]! sm:px-4!"
          >
            <span className="md:hidden lg:inline xl:hidden">{t.joinShort}</span>
            <span className="hidden md:inline lg:hidden xl:inline">{t.joinLong}</span>
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="grid h-11 w-10 shrink-0 place-items-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="h-[calc(100dvh-72px)] overflow-y-auto border-t border-ink/10 bg-paper lg:hidden"
      >
        {/* Any link click inside closes the menu. */}
        <nav aria-label={t.mobileNav} className="wrap flex flex-col py-6" onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}>
          <ul>
            {nav.map((item, i) => (
              <li key={item.href} className="border-b border-ink/10">
                <Link href={href(item.href)} className="flex items-baseline gap-4 py-5 text-3xl font-semibold tracking-tight">
                  <span className="eyebrow text-mut">0{i + 1}</span>
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
            <li className="border-b border-ink/10">
              <Link href={href("/faq")} className="flex items-baseline gap-4 py-5 text-3xl font-semibold tracking-tight">
                <span className="eyebrow text-mut">06</span>{t.nav.faq}
              </Link>
            </li>
          </ul>
          <div className="mt-8">
            <LanguageSwitcher lang={lang} label={t.language} />
          </div>
          <a href={links.signIn} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-4 justify-center">
            {t.signIn} <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}

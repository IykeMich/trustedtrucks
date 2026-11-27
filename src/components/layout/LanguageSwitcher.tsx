"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe } from "lucide-react";
import { LOCALE_COOKIE, localeInfo, locales, type Locale } from "@/i18n/config";

// Remembered for visits to an unprefixed URL (see src/proxy.ts).
const remember = (l: Locale) => (document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`);

// Options are plain links (same page, other language), so they work before hydration and can be prefetched.
// `compact`: header pill + dropdown card (disclosure pattern). Otherwise: a grid of pills for the mobile menu.
export function LanguageSwitcher({ lang, label, compact = false }: { lang: Locale; label: string; compact?: boolean }) {
  const pathname = usePathname();
  const to = (l: Locale) => pathname.replace(/^\/[^/]+/, `/${l}`);

  if (!compact) {
    return (
      <nav aria-label={label}>
        <p className="eyebrow flex items-center gap-2 text-mut">
          <Globe size={14} aria-hidden="true" /> {label}
        </p>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {locales.map((l) => (
            <li key={l}>
              <Link
                href={to(l)}
                hrefLang={localeInfo[l].htmlLang}
                lang={localeInfo[l].htmlLang}
                aria-current={l === lang ? "true" : undefined}
                onClick={() => remember(l)}
                className="flex flex-col items-center rounded-full border border-ink/15 py-2 transition-colors hover:border-ink aria-[current=true]:border-amber aria-[current=true]:bg-amber"
              >
                <span className="font-display text-lg font-bold leading-none">{l.toUpperCase()}</span>
                <span className="text-[0.7rem] text-ink/65 [[aria-current=true]_&]:text-ink">{localeInfo[l].name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );
  }
  return <Dropdown lang={lang} label={label} to={to} />;
}

function Dropdown({ lang, label, to }: { lang: Locale; label: string; to: (l: Locale) => string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();

  // Close on outside click and on Escape (focus returns to the trigger).
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const links = () => [...(root.current?.querySelectorAll<HTMLAnchorElement>("[data-lang-option]") ?? [])];
  // Arrow keys move through the options; ArrowDown on the trigger opens the list at the current language.
  const onKeyDown = (e: KeyboardEvent) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    if (!open) {
      setOpen(true);
      requestAnimationFrame(() => links()[locales.indexOf(lang)]?.focus());
      return;
    }
    const all = links();
    const i = all.indexOf(document.activeElement as HTMLAnchorElement);
    const next = e.key === "Home" ? 0 : e.key === "End" ? all.length - 1 : (i + (e.key === "ArrowDown" ? 1 : -1) + all.length) % all.length;
    all[next]?.focus();
  };

  return (
    <div ref={root} className="relative" onKeyDown={onKeyDown}>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`${label}: ${localeInfo[lang].name}`}
        onClick={() => setOpen((v) => !v)}
        className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-[0.85rem] font-semibold transition-colors ${
          open ? "border-amber bg-amber text-ink" : "border-current/25 hover:border-current"
        }`}
      >
        <Globe size={15} aria-hidden="true" />
        <span className="font-display text-base font-bold leading-none tracking-wide">{lang.toUpperCase()}</span>
        <ChevronDown size={14} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      <div
        id={id}
        hidden={!open}
        className="absolute right-0 top-full mt-3 w-64 origin-top-right border-t-4 border-amber bg-paper text-ink shadow-[0_24px_60px_-12px_rgba(17,14,24,0.45)] motion-safe:animate-[lang-in_220ms_cubic-bezier(0.16,1,0.3,1)]"
      >
        <p className="eyebrow flex items-center gap-2 border-b border-ink/10 px-5 py-3 text-mut">
          <Globe size={13} aria-hidden="true" /> {label}
        </p>
        <ul className="py-2">
          {locales.map((l) => {
            const current = l === lang;
            return (
              <li key={l}>
                <Link
                  data-lang-option
                  href={to(l)}
                  hrefLang={localeInfo[l].htmlLang}
                  aria-current={current ? "true" : undefined}
                  onClick={() => {
                    remember(l);
                    setOpen(false);
                  }}
                  className="group flex items-center gap-4 px-5 py-2.5 outline-offset-[-2px] transition-colors hover:bg-paper-2 focus-visible:bg-paper-2 aria-[current=true]:bg-violet/8"
                >
                  <span className="w-7 font-display text-xl font-bold leading-none text-violet-ink">{l.toUpperCase()}</span>
                  <span lang={localeInfo[l].htmlLang} className="flex-1 font-medium">
                    {localeInfo[l].name}
                  </span>
                  {/* The amber dot marks where you are, as it does for the load elsewhere on the site. */}
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition-colors ${current ? "bg-amber" : "border border-ink/25 group-hover:border-violet"}`}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

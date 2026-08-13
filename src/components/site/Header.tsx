import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { LOCALES, LOCALE_LABELS, useLocale } from "@/lib/i18n";
import { nav, site, ui } from "@/content/site";
import aitcLogo from "@/assets/aitc-logo.svg";

function PartyMark() {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-indigo-ink/15 bg-background p-1.5 shadow-sm sm:size-12">
      <img
        src={aitcLogo}
        alt="All India Trinamool Congress emblem"
        width={64}
        height={64}
        className="h-full w-full object-contain"
      />
    </span>
  );
}

function LanguageSelector({ id }: { id: string }) {
  const { locale, setLocale, t } = useLocale();
  return (
    <div className="flex items-center gap-2">
      <label htmlFor={id} className="sr-only">
        {t(ui.language)}
      </label>
      <Globe aria-hidden="true" className="size-4 text-civic" />
      <select
        id={id}
        value={locale}
        onChange={(e) => setLocale(e.target.value as (typeof LOCALES)[number])}
        className="border border-input bg-background px-2 py-1.5 text-sm text-foreground"
      >
        {LOCALES.map((l) => (
          <option key={l} value={l}>
            {LOCALE_LABELS[l]}
          </option>
        ))}
      </select>
    </div>
  );
}

export function Header() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const mainNav = nav.slice(1);
  const concernNav = nav.find((n) => n.to === "/concern")!;
  const infoNav = nav.find((n) => n.to === "/public-information")!;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-indigo-ink/15 transition-colors duration-300",
          scrolled ? "paper-white/95 bg-background/95 backdrop-blur" : "paper",
        )}
      >
        <div aria-hidden="true" className="flex h-1 w-full">
          <span className="w-7/12 bg-civic" />
          <span className="w-2/12 bg-background" />
          <span className="w-3/12 bg-grass" />
        </div>
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="group flex min-w-0 shrink-0 items-center gap-3">
            <PartyMark />
            <span className="min-w-0">
              <span className="bn-display block truncate text-lg leading-tight text-indigo-ink sm:text-xl">
                {site.nameBn}
              </span>
              <span className="archive-caption block truncate">
                {t(site.person)} <span aria-hidden="true">·</span> {t(site.role)}
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="mx-auto hidden items-center gap-1 xl:flex">
            {mainNav.map((item) => {
              const active = pathname === item.to || pathname.startsWith(`${item.to}/`);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="relative px-2.5 py-2 text-sm font-medium text-indigo-ink/85 transition-colors hover:text-civic"
                >
                  {t(item.label)}
                  {active ? (
                    reduced ? (
                      <span className="absolute inset-x-2.5 -bottom-0.5 h-px bg-civic" />
                    ) : (
                      <motion.span
                        layoutId="nav-ink"
                        className="absolute inset-x-2.5 -bottom-0.5 h-px bg-civic"
                      />
                    )
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-3 xl:ml-0">
            <div className="hidden lg:block">
              <LanguageSelector id="lang-desktop" />
            </div>
            <Link
              to="/concern"
              className="ink-spread hidden bg-civic px-4 py-2 text-sm font-semibold text-primary-foreground md:inline-flex"
            >
              {t(concernNav.label)}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 border border-indigo-ink/25 px-3 text-sm font-medium text-indigo-ink xl:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
              <span className="hidden sm:inline">{t(ui.menu)}</span>
            </button>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="h-px w-full bg-linear-to-r from-transparent via-indigo-ink/25 to-transparent"
        />
        <div className="border-t border-saffron/20 bg-[#fff8e8] px-4 py-1.5 text-center text-[10px] font-semibold tracking-[0.13em] text-terracotta uppercase sm:text-xs">
          {t({
            bn: "প্রেজেন্টেশন প্রোটোটাইপ · প্রকাশের আগে কার্যালয়ের অনুমোদন প্রয়োজন",
            en: "Presentation prototype · Office approval required before public launch",
            hi: "प्रेज़ेंटेशन प्रोटोटाइप · सार्वजनिक लॉन्च से पहले कार्यालय की स्वीकृति आवश्यक",
          })}
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="menu"
            role="dialog"
            aria-modal="true"
            aria-label={t(ui.menu)}
            className="paper fixed inset-0 z-60 overflow-y-auto"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="mx-auto max-w-3xl px-5 py-6">
              <div className="flex items-center justify-between">
                <span className="bn-display text-xl text-indigo-ink">{site.nameBn}</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 border border-indigo-ink/25 px-3 text-sm"
                >
                  <X aria-hidden="true" className="size-5" />
                  {t(ui.close)}
                </button>
              </div>

              <Link
                to="/public-information"
                className="mt-6 flex items-center justify-between border border-civic/40 bg-blue-wash px-4 py-4 text-base font-semibold text-civic"
              >
                {t(infoNav.label)}
                <span aria-hidden="true">→</span>
              </Link>

              <nav
                aria-label="Mobile"
                className="mt-4 divide-y divide-indigo-ink/12 border-y border-indigo-ink/12"
              >
                {nav.map((item, i) => (
                  <Link key={item.to} to={item.to} className="flex items-baseline gap-4 py-4">
                    <span className="section-number w-8 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="bn-display text-2xl text-indigo-ink">{t(item.label)}</span>
                  </Link>
                ))}
              </nav>

              <div className="mt-6">
                <LanguageSelector id="lang-mobile" />
              </div>
              <p className="archive-caption mt-8 normal-case tracking-normal">
                {t(site.disclaimer)}
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

import { Link } from "@tanstack/react-router";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocale, type LocalizedText } from "@/lib/i18n";
import { ui } from "@/content/site";

/* ---------- Motion: page/section reveal ---------- */

export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
}) {
  const reduced = useReducedMotion();
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/* ---------- Alpana ink divider that draws itself ---------- */

export function AlpanaDivider({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  return (
    <svg
      ref={ref}
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1200 40"
      className={cn("h-8 w-full text-civic/50", className)}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M0 20 H360 C400 20 400 4 440 4 C480 4 480 36 520 36 C560 36 560 4 600 4 C640 4 640 36 680 36 C720 36 720 20 760 20 H1200"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        initial={reduced ? false : { pathLength: 0 }}
        animate={{ pathLength: inView || reduced ? 1 : 0 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      <circle cx="600" cy="20" r="2.5" fill="currentColor" />
    </svg>
  );
}

/* ---------- Grass & flower botanical line art ---------- */

export function BotanicalLine({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 220 120"
      className={cn("text-grass/70", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
    >
      <path d="M10 118 C 24 76 34 58 30 20" />
      <path d="M30 62 C 46 52 58 42 62 26" />
      <path d="M30 84 C 14 74 8 62 6 46" />
      <path d="M70 118 C 84 84 96 70 96 40" />
      <path d="M96 70 C 112 62 122 52 126 34" />
      <path d="M140 118 C 150 92 158 78 160 56" />
      <circle cx="160" cy="50" r="6" />
      <path d="M160 44 v-8 M166 50 h8 M154 50 h-8 M160 56 v8" />
      <path d="M190 118 C 198 90 204 76 206 52" />
      <circle cx="206" cy="46" r="4.5" />
    </svg>
  );
}

/* ---------- Editorial section heading ---------- */

export function SectionHeading({
  number,
  bengali,
  caption,
  align = "left",
}: {
  number: string;
  bengali: string;
  caption: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p className="section-number">
        {number} <span className="mx-2 opacity-40">—</span> {caption}
      </p>
      <h2 className="bn-display mt-3 text-3xl leading-tight text-indigo-ink sm:text-4xl md:text-5xl">
        {bengali}
      </h2>
    </div>
  );
}

/* ---------- Archive caption ---------- */

export function ArchiveCaption({ children }: { children: ReactNode }) {
  return <p className="archive-caption mt-2">{children}</p>;
}

/* ---------- Source + last-updated line ---------- */

export function SourceLine({ href, updated }: { href: string; updated?: string }) {
  const { t } = useLocale();
  const external = href.startsWith("http");
  return (
    <p className="archive-caption mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="ink-link inline-flex items-center gap-1 text-civic"
        >
          {t(ui.viewSource)}
          <ArrowUpRight aria-hidden="true" className="size-3" />
        </a>
      ) : (
        <Link to={href} className="ink-link text-civic">
          {t(ui.viewSource)}
        </Link>
      )}
      {updated ? (
        <span>
          {t(ui.lastUpdated)}: {updated}
        </span>
      ) : null}
    </p>
  );
}

/* ---------- External official link ---------- */

export function OfficialLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const { t } = useLocale();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-1.5 text-sm font-medium text-civic ink-link",
        className,
      )}
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-3.5" />
      <span className="sr-only"> ({t(ui.externalNote)})</span>
    </a>
  );
}

/* ---------- Counting statistic ---------- */

export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(reduced ? to : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 1100, 1);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, to]);

  return (
    <span ref={ref} className="en-display tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

/* ---------- Tram-destination style marquee ---------- */

export function LocalityMarquee({ items }: { items: string[] }) {
  const reduced = useReducedMotion();
  const row = (
    <span className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="archive-caption flex items-center px-6 py-3 text-ivory/80">
          {item}
          <span aria-hidden="true" className="ml-6 text-saffron">
            ✦
          </span>
        </span>
      ))}
    </span>
  );
  return (
    <div
      className="overflow-hidden border-y border-ivory/15 bg-indigo-deep"
      role="marquee"
      aria-label="Localities of Maheshtala"
    >
      <div className={cn("flex w-max", !reduced && "marquee-track")}>
        {row}
        {row}
      </div>
    </div>
  );
}

/* ---------- Arch-masked image frame ---------- */

export function ArchFrame({
  children,
  className,
  caption,
}: {
  children: ReactNode;
  className?: string;
  caption?: string;
}) {
  return (
    <figure className={className}>
      <div className="arch border border-indigo-ink/20 bg-parchment shadow-[var(--shadow-lift)]">
        {children}
      </div>
      {caption ? <figcaption className="archive-caption mt-2">{caption}</figcaption> : null}
    </figure>
  );
}

/* ---------- Status pill ---------- */

export function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: "blue" | "green" | "saffron" | "muted";
}) {
  const tones: Record<typeof tone, string> = {
    blue: "border-civic/40 text-civic bg-blue-wash",
    green: "border-grass/40 text-grass-deep bg-grass/10",
    saffron: "border-saffron/50 text-terracotta bg-saffron/10",
    muted: "border-border text-muted-foreground bg-muted",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.14em]",
        tones[tone],
      )}
    >
      {label}
    </span>
  );
}

/* ---------- Locale-aware text ---------- */

export function T({ value, className }: { value: LocalizedText; className?: string }) {
  const { t } = useLocale();
  return <span className={className}>{t(value)}</span>;
}

/* ---------- Page shell ---------- */

export function PageHeader({
  number,
  bengali,
  english,
  caption,
}: {
  number: string;
  bengali: string;
  english: string;
  caption: string;
}) {
  return (
    <header className="paper border-b border-indigo-ink/15">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
        <Reveal>
          <p className="section-number">
            {number} <span className="mx-2 opacity-40">—</span> {english}
          </p>
          <h1 className="bn-display mt-3 text-4xl leading-tight text-indigo-ink sm:text-5xl md:text-6xl">
            {bengali}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">{caption}</p>
        </Reveal>
      </div>
      <AlpanaDivider className="-mb-4" />
    </header>
  );
}

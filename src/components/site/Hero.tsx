import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLocale } from "@/lib/i18n";
import { useDemoContent } from "@/lib/demo-content";
import { hero, site, electionFacts, ui } from "@/content/site";
import mansion from "@/assets/mansion-arch.jpg";
import portrait from "@/assets/subhasis-das-portrait.jpg";
import aitcLogo from "@/assets/aitc-logo.svg";
import { BotanicalLine } from "./primitives";
import { CinematicIntro } from "./CinematicIntro";

const PORTRAIT_SOURCE = "https://www.myneta.info/WestBengal2026/candidate.php?candidate_id=879";

function Portrait() {
  const { t } = useLocale();
  const reduced = useReducedMotion();

  return (
    <figure className="relative mx-auto max-w-md lg:ml-auto">
      <motion.div
        className="arch relative overflow-hidden border border-indigo-ink/25 bg-parchment shadow-2xl shadow-indigo-ink/15"
        initial={reduced ? false : { opacity: 0, x: 26, rotate: 1.5 }}
        animate={{ opacity: 1, x: 0, rotate: 0 }}
        transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 flex h-1.5">
          <span className="w-7/12 bg-civic" />
          <span className="w-2/12 bg-ivory" />
          <span className="w-3/12 bg-grass" />
        </div>
        <img
          src={portrait}
          alt={t({
            bn: "মহেশতলার বিধায়ক শুভাশিস দাস",
            en: "Subhasis Das, MLA for Maheshtala",
            hi: "महेशतला के विधायक शुभाशीष दास",
          })}
          width={275}
          height={348}
          fetchPriority="high"
          className="aspect-4/5 w-full bg-ivory object-cover object-top grayscale-[8%]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-indigo-deep via-indigo-deep/80 to-transparent px-6 pb-7 pt-20 text-ivory">
          <p className="bn-display text-3xl">শুভাশিস দাস</p>
          <p className="mt-1 text-sm text-ivory/75">
            {t({
              bn: "বিধায়ক · মহেশতলা বিধানসভা কেন্দ্র",
              en: "MLA · Maheshtala Assembly Constituency",
              hi: "विधायक · महेशतला विधानसभा क्षेत्र",
            })}
          </p>
        </div>
      </motion.div>

      <motion.a
        href="https://aitcofficial.org/member/subhasis-das/"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute -left-3 top-16 z-20 flex items-center gap-2 border border-indigo-ink/15 bg-background/95 px-3 py-2 shadow-lg backdrop-blur sm:-left-8"
        initial={reduced ? false : { opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.55 }}
      >
        <img src={aitcLogo} alt="" className="size-8 object-contain" />
        <span>
          <span className="archive-caption block">All India Trinamool Congress</span>
          <span className="block text-xs font-semibold text-civic">Official member profile</span>
        </span>
      </motion.a>

      <figcaption className="mt-3 text-right">
        <a
          href={PORTRAIT_SOURCE}
          target="_blank"
          rel="noopener noreferrer"
          className="archive-caption inline-flex items-center gap-1 text-civic"
        >
          Portrait source
          <ArrowUpRight aria-hidden="true" className="size-3" />
        </a>
      </figcaption>
      <span
        aria-hidden="true"
        className="absolute -bottom-6 left-1/2 h-16 w-px -translate-x-1/2 bg-civic/50"
      />
    </figure>
  );
}

export function Hero() {
  const { t, locale } = useLocale();
  const reduced = useReducedMotion();
  const demo = useDemoContent();
  const [ctaPrimary, ctaSecondary, ctaTertiary] = hero.ctas as [
    (typeof hero.ctas)[0],
    (typeof hero.ctas)[0],
    (typeof hero.ctas)[0],
  ];
  const dynamicHeadline =
    locale === "bn" ? demo.heroBn : locale === "hi" ? demo.heroHi : demo.heroEn;

  return (
    <>
      <CinematicIntro />
      <section className="paper relative min-h-[calc(100svh-5rem)] overflow-hidden">
        <img
          src={mansion}
          alt=""
          aria-hidden="true"
          width={1408}
          height={1008}
          className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-3/5 object-cover opacity-15 mix-blend-multiply lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 top-16 size-80 rounded-full bg-grass/10 blur-3xl"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 600 400"
          className="pointer-events-none absolute -left-24 top-10 w-[520px] text-civic/25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <motion.path
            d="M20 380 C 120 300 60 200 160 160 C 260 120 300 220 380 180 C 460 140 420 60 540 40"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
          />
          <circle cx="160" cy="160" r="3" fill="currentColor" />
          <circle cx="380" cy="180" r="3" fill="currentColor" />
        </svg>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 md:py-20 lg:grid-cols-[1.3fr_0.8fr] lg:py-24">
          <div>
            <motion.div
              className="inline-flex items-center gap-3 border border-civic/20 bg-background/75 px-3 py-2 backdrop-blur"
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img src={aitcLogo} alt="" className="size-7 object-contain" />
              <p className="section-number">
                {t(site.constituency)} <span className="mx-1 opacity-40">·</span> AITC
              </p>
            </motion.div>

            <motion.h1
              className="bn-display mt-5 max-w-4xl text-[2.65rem] leading-[1.12] text-indigo-ink sm:text-6xl lg:text-7xl"
              initial={reduced ? false : { opacity: 0, y: 20, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              {dynamicHeadline}
            </motion.h1>

            <motion.p
              className="en-display mt-5 max-w-xl text-xl text-indigo-ink/80 sm:text-2xl"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              {t(hero.caption)}
            </motion.p>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">{t(hero.support)}</p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.75 }}
            >
              <Link
                to={ctaPrimary.to}
                className="ink-spread inline-flex min-h-11 items-center bg-civic px-6 text-sm font-semibold text-primary-foreground"
              >
                {t(ctaPrimary.label)}
              </Link>
              <Link
                to={ctaSecondary.to}
                className="inline-flex min-h-11 items-center border border-civic bg-ivory px-6 text-sm font-semibold text-civic transition-colors hover:bg-blue-wash"
              >
                {t(ctaSecondary.label)}
              </Link>
              <Link
                to={ctaTertiary.to}
                className="ink-link inline-flex min-h-11 items-center px-2 text-sm font-semibold text-indigo-ink"
              >
                {t(ctaTertiary.label)}
              </Link>
            </motion.div>

            <dl className="mt-10 grid gap-x-6 gap-y-4 border-t border-indigo-ink/15 pt-6 sm:grid-cols-3">
              {electionFacts.map((fact) => (
                <div key={fact.label.en}>
                  <dt className="archive-caption">{t(fact.label)}</dt>
                  <dd className="en-display mt-1 text-xl text-indigo-ink">{t(fact.value)}</dd>
                  <a
                    href={fact.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="archive-caption ink-link text-civic"
                  >
                    {t(ui.viewSource)}
                  </a>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <Portrait />
            <BotanicalLine className="pointer-events-none absolute -bottom-4 -left-10 h-24 w-40 opacity-80" />
          </div>
        </div>
      </section>
    </>
  );
}

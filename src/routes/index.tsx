import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import {
  communityStories,
  concernTrends,
  events,
  journey,
  localities,
  mediaItems,
  priorities,
  resources,
  site,
  ui,
  workItems,
  workStatuses,
  type WorkStatus,
} from "@/content/site";
import { Hero } from "@/components/site/Hero";
import { PeopleJourney } from "@/components/site/PeopleJourney";
import { StayConnected } from "@/components/site/StayConnected";
import { useDemoContent } from "@/lib/demo-content";
import {
  AlpanaDivider,
  ArchiveCaption,
  BotanicalLine,
  LocalityMarquee,
  Reveal,
  SectionHeading,
  SourceLine,
  StatusPill,
  OfficialLink,
} from "@/components/site/primitives";
import river from "@/assets/river-alpana.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maheshtala Connect — Subhasis Das, MLA" },
      {
        name: "description",
        content:
          "Presentation prototype for public information, community stories and office-reviewed work updates in Maheshtala. Privately managed — not a government portal.",
      },
      { property: "og:title", content: "Maheshtala Connect — Subhasis Das, MLA" },
      {
        property: "og:description",
        content: "A digital bridge between people, place and public leadership in Maheshtala.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Subhasis Das",
          jobTitle: "Member of the Legislative Assembly, Maheshtala",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Maheshtala",
            addressRegion: "West Bengal",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Home,
});

const statusTone: Record<WorkStatus, "blue" | "green" | "saffron" | "muted"> = {
  announced: "saffron",
  in_progress: "blue",
  completed: "green",
  awaited: "muted",
};

function Home() {
  const { t } = useLocale();
  const demo = useDemoContent();
  const upcoming = events.filter((e) => new Date(e.date) >= new Date("2026-08-11")).slice(0, 3);

  return (
    <>
      <Hero />
      <LocalityMarquee items={localities} />
      <PeopleJourney />

      {/* Journey */}
      <section className="paper-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <SectionHeading
            number="০৩"
            bengali="পথ থেকে বিধানসভা"
            caption={t({
              bn: "যাত্রাপথ",
              en: "From the streets to the Assembly",
              hi: "सड़क से विधानसभा तक",
            })}
          />
          <ol className="mt-12 space-y-0">
            {journey.map((item, i) => (
              <Reveal as="li" key={item.year} delay={i * 0.05}>
                <div
                  className={`grid gap-4 border-t border-indigo-ink/15 py-8 md:grid-cols-[8rem_1fr] ${
                    i % 2 ? "wash -mx-4 px-4" : ""
                  }`}
                >
                  <div>
                    <span className="inline-flex items-center border border-brass/50 bg-brass/10 px-3 py-1 text-sm font-semibold tracking-[0.18em] text-terracotta">
                      {item.year}
                    </span>
                  </div>
                  <div>
                    <h3 className="bn-display text-2xl text-indigo-ink">{t(item.title)}</h3>
                    <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t(item.body)}</p>
                    <SourceLine href={item.source} />
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
          <div className="mt-10">
            <Link to="/about" className="ink-link text-sm font-semibold text-civic">
              {t({
                bn: "সম্পূর্ণ পরিচিতি দেখুন",
                en: "Read the full profile",
                hi: "पूरा परिचय पढ़ें",
              })}
            </Link>
          </div>
        </div>
      </section>

      {/* Work & Updates */}
      <section className="paper-white border-t border-indigo-ink/15">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <SectionHeading
            number="০৪"
            bengali="কাজ ও জনআপডেট"
            caption={t({
              bn: "তথ্য প্রকাশের নমুনা",
              en: "Work-ledger prototype",
              hi: "कार्य-लेजर प्रोटोटाइप",
            })}
          />
          <p className="mt-4 max-w-3xl border-l-2 border-saffron pl-4 text-xs text-muted-foreground">
            {t({
              bn: "নীচের কাজের কার্ডগুলি তথ্য কীভাবে প্রকাশ করা হবে তার নমুনা। জনসমক্ষে প্রকাশের আগে প্রতিটি প্রকল্প, অবস্থা, তারিখ ও ভূমিকা কার্যালয়কে যাচাই করতে হবে।",
              en: "The cards below demonstrate how work information will be presented. The office must verify every project, status, date and role before public launch.",
              hi: "नीचे दिए गए कार्ड कार्य-सूचना प्रस्तुत करने का नमूना हैं। सार्वजनिक लॉन्च से पहले कार्यालय को हर परियोजना, स्थिति, तारीख़ और भूमिका सत्यापित करनी होगी।",
            })}
          </p>
          <Reveal className="mt-10 overflow-hidden border border-civic/25 bg-blue-wash shadow-lg shadow-civic/5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-civic/15 bg-background/70 px-5 py-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-civic uppercase">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-grass opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-grass-deep" />
                </span>
                Live editorial spotlight
              </span>
              <span className="archive-caption">
                {demo.updateWard} · {demo.updatedAt}
              </span>
            </div>
            <div className="grid gap-5 p-5 sm:p-7 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <h3 className="bn-display text-2xl text-indigo-ink sm:text-3xl">
                  {t({ bn: demo.updateTitleBn, en: demo.updateTitleEn, hi: demo.updateTitleHi })}
                </h3>
                <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
                  {t({
                    bn: demo.updateSummaryBn,
                    en: demo.updateSummaryEn,
                    hi: demo.updateSummaryHi,
                  })}
                </p>
              </div>
              <Link
                to="/work"
                className="inline-flex min-h-11 items-center justify-center bg-civic px-5 text-sm font-semibold text-primary-foreground"
              >
                {t({ bn: "সব আপডেট", en: "All updates", hi: "सभी अपडेट" })}
              </Link>
            </div>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {workItems.slice(0, 6).map((w, i) => (
              <Reveal
                as="article"
                key={w.slug}
                delay={i * 0.04}
                className="clipping flex flex-col p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <StatusPill label={t(workStatuses[w.status])} tone={statusTone[w.status]} />
                  <span className="archive-caption">{w.ward}</span>
                </div>
                <h3 className="bn-display mt-4 text-xl text-indigo-ink">{t(w.title)}</h3>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{t(w.summary)}</p>
                <SourceLine href={w.source} updated={w.updated} />
                <Link
                  to="/work/$slug"
                  params={{ slug: w.slug }}
                  className="ink-link mt-4 self-start text-sm font-semibold text-civic"
                >
                  {t(ui.readMore)}
                </Link>
              </Reveal>
            ))}
          </div>
          <Link
            to="/work"
            className="mt-10 inline-flex min-h-11 items-center border border-civic bg-ivory px-6 text-sm font-semibold text-civic"
          >
            {t({ bn: "সব আপডেট দেখুন", en: "See all updates", hi: "सभी अपडेट देखें" })}
          </Link>
        </div>
      </section>

      {/* Maheshtala Speaks */}
      <section className="wash border-y border-indigo-ink/15">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <SectionHeading
            number="০৫"
            bengali="মহেশতলা বলছে"
            caption={t({
              bn: "নামহীন সামগ্রিক প্রবণতা",
              en: "Anonymous aggregated trends",
              hi: "अनाम समग्र रुझान",
            })}
          />
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            {t({
              bn: "কেবল বিভাগভিত্তিক অনুপাত দেখানো হয়। কোনও নাম, ফোন নম্বর বা ব্যক্তিগত বার্তা প্রকাশ করা হয় না। এটি কোনও সমাধান-কর্মক্ষমতার তালিকা নয়।",
              en: "Only category-level shares are shown. No names, phone numbers or individual messages are published. This is not a resolution-performance dashboard.",
              hi: "केवल श्रेणी-स्तरीय हिस्सेदारी दिखाई जाती है। कोई नाम, फ़ोन नंबर या व्यक्तिगत संदेश प्रकाशित नहीं होता। यह समाधान-प्रदर्शन डैशबोर्ड नहीं है।",
            })}
          </p>
          <ul className="mt-10 space-y-4">
            {concernTrends.map((c, i) => (
              <Reveal as="li" key={c.id} delay={i * 0.05}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm font-medium text-indigo-ink">{t(c.label)}</span>
                  <span className="archive-caption">
                    {c.share}%{" "}
                    <span className={c.delta >= 0 ? "text-grass-deep" : "text-muted-foreground"}>
                      {c.delta >= 0 ? "▲" : "▼"} {Math.abs(c.delta)}
                    </span>
                  </span>
                </div>
                <div className="mt-2 h-2 w-full bg-background">
                  <div
                    className={`h-full ${c.delta > 0 ? "bg-grass" : "bg-civic"}`}
                    style={{ width: `${c.share * 3}%`, maxWidth: "100%" }}
                  />
                </div>
              </Reveal>
            ))}
          </ul>
          <ArchiveCaption>
            {t({
              bn: "নমুনা সমষ্টিগত তথ্য — লাইভ সংকেত এলে হালনাগাদ হবে।",
              en: "Demo aggregate — updates as live signals arrive.",
              hi: "नमूना समुच्चय — लाइव संकेत आने पर अद्यतन।",
            })}
          </ArchiveCaption>
        </div>
      </section>

      {/* Community */}
      <section className="paper relative overflow-hidden">
        <img
          src={river}
          alt=""
          aria-hidden="true"
          loading="lazy"
          width={1408}
          height={912}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-multiply"
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <SectionHeading
            number="০৬"
            bengali="মহেশতলার মানুষ"
            caption={t({
              bn: "কমিউনিটি স্পটলাইট",
              en: "Community spotlight",
              hi: "सामुदायिक स्पॉटलाइट",
            })}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {communityStories.slice(0, 4).map((s, i) => (
              <Reveal
                as="article"
                key={s.slug}
                delay={i * 0.05}
                className="clipping bg-background/90 p-6"
              >
                <p className="archive-caption text-terracotta">{t(s.kind)}</p>
                <h3 className="bn-display mt-2 text-2xl text-indigo-ink">{t(s.title)}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{t(s.body)}</p>
                <p className="archive-caption mt-4">
                  {s.name} <span aria-hidden="true">·</span>{" "}
                  {t({ bn: "সম্মতি", en: "Consent", hi: "सहमति" })}: {s.consent}
                </p>
              </Reveal>
            ))}
          </div>
          <Link
            to="/community"
            className="ink-link mt-10 inline-block text-sm font-semibold text-civic"
          >
            {t({ bn: "সব কাহিনি দেখুন", en: "See all stories", hi: "सभी कहानियाँ देखें" })}
          </Link>
        </div>
      </section>

      <AlpanaDivider />

      {/* Events */}
      <section className="paper-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <SectionHeading
            number="০৭"
            bengali="আসন্ন অনুষ্ঠান"
            caption={t({
              bn: "জনসভা ও শিবির",
              en: "Public meetings and camps",
              hi: "जनसभा और शिविर",
            })}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {upcoming.map((e, i) => (
              <Reveal as="article" key={e.slug} delay={i * 0.05} className="clipping flex flex-col">
                <div className="flex items-center justify-between border-b border-dashed border-indigo-ink/30 bg-parchment/60 px-5 py-3">
                  <span className="en-display text-2xl text-indigo-ink">
                    {new Date(e.date).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                    })}
                  </span>
                  <span className="archive-caption">{e.time}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="bn-display text-xl text-indigo-ink">{t(e.title)}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{t(e.venue)}</p>
                  <Link
                    to="/events/$slug"
                    params={{ slug: e.slug }}
                    className="ink-link mt-4 self-start text-sm font-semibold text-civic"
                  >
                    {t(ui.readMore)}
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="archive-caption mt-6 normal-case tracking-normal">{t(ui.eventNotice)}</p>
        </div>
      </section>

      {/* Public information CTA */}
      <section className="bg-indigo-deep text-ivory">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.2fr_1fr] md:py-24">
          <div>
            <p className="section-number text-ivory/60">
              ০৮ <span className="mx-2 opacity-40">—</span>{" "}
              {t({ bn: "জনতথ্য কেন্দ্র", en: "Public information hub", hi: "जन सूचना केंद्र" })}
            </p>
            <h2 className="bn-display mt-3 text-3xl leading-tight sm:text-5xl">
              সঠিক দপ্তর, সঠিক নম্বর, এক জায়গায়।
            </h2>
            <p className="mt-4 max-w-xl text-sm text-ivory/75">
              {t({
                bn: "জরুরি নম্বর, পৌরসভা, স্বাস্থ্য, বিদ্যুৎ, প্রকল্প ও সরকারি অভিযোগ ব্যবস্থার যাচাই করা লিঙ্ক। প্রতিটি লিঙ্ক প্রকৃত সরকারি ডোমেনে খোলে।",
                en: "Verified links for emergency numbers, the municipality, health, electricity, schemes and official grievance systems. Every link opens on a genuine government domain.",
                hi: "आपातकालीन नंबर, नगरपालिका, स्वास्थ्य, बिजली, योजनाओं और आधिकारिक शिकायत प्रणालियों के सत्यापित लिंक। हर लिंक वास्तविक सरकारी डोमेन पर खुलता है।",
              })}
            </p>
            <Link
              to="/public-information"
              className="ink-spread mt-8 inline-flex min-h-11 items-center bg-ivory px-6 text-sm font-semibold text-indigo-deep hover:text-ivory"
            >
              {t({ bn: "জনতথ্য খুলুন", en: "Open public information", hi: "जन सूचना खोलें" })}
            </Link>
            <BotanicalLine className="mt-8 h-20 w-40 text-grass/60" />
          </div>
          <ul className="space-y-3">
            {resources.slice(0, 5).map((r) => (
              <li
                key={r.id}
                className="flex items-center justify-between gap-4 border-b border-ivory/15 pb-3"
              >
                <span className="text-sm text-ivory/85">{t(r.name)}</span>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="archive-caption inline-flex items-center gap-1 text-ivory/70 hover:text-ivory"
                >
                  {r.phone ?? t(ui.officialLink)}
                  <ArrowUpRight aria-hidden="true" className="size-3" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Media */}
      <section className="paper-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
          <SectionHeading
            number="০৯"
            bengali="মিডিয়া দেওয়াল"
            caption={t({
              bn: "ভিডিও, বক্তৃতা ও সংবাদ",
              en: "Video, speeches and press",
              hi: "वीडियो, भाषण और प्रेस",
            })}
          />
          <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {mediaItems.map((m) => (
              <a
                key={m.id}
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                className="clipping mb-5 block break-inside-avoid p-5"
              >
                <p className="archive-caption text-terracotta">{t(m.kind)}</p>
                <p className="bn-display mt-2 text-lg text-indigo-ink">{t(m.title)}</p>
                <p className="archive-caption mt-3">
                  {t(m.outlet)} <span aria-hidden="true">·</span> {m.date}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Priorities */}
      <section className="paper border-y border-indigo-ink/15">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-20">
          <SectionHeading
            number="১০"
            bengali="জন অগ্রাধিকার"
            caption={t({
              bn: "ঘোষিত অগ্রাধিকার",
              en: "Stated public priorities",
              hi: "घोषित प्राथमिकताएँ",
            })}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {priorities.map((p, i) => (
              <Reveal key={p.title.en} delay={i * 0.05}>
                <div className="border-t border-indigo-ink/25 pt-4">
                  <h3 className="bn-display text-xl text-indigo-ink">{t(p.title)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t(p.body)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stay connected */}
      <section className="paper-white">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 md:py-24">
          <SectionHeading
            number="১১"
            bengali="যুক্ত থাকুন"
            caption={t({
              bn: "সম্মতি সাপেক্ষে আপডেট",
              en: "Opt-in updates",
              hi: "सहमति आधारित अपडेट",
            })}
          />
          <div className="mt-8">
            <StayConnected />
          </div>
          <p className="mt-10 border-t border-indigo-ink/15 pt-6 text-xs text-muted-foreground">
            {t(site.disclaimer)}
          </p>
          <div className="mt-4">
            <OfficialLink href="https://pgportal.gov.in/">
              {t({
                bn: "আনুষ্ঠানিক অভিযোগ পোর্টাল",
                en: "Official grievance portal",
                hi: "आधिकारिक शिकायत पोर्टल",
              })}
            </OfficialLink>
          </div>
        </div>
      </section>
    </>
  );
}

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { workCategories, workItems, workStatuses, ui, type WorkStatus } from "@/content/site";
import {
  AlpanaDivider,
  OfficialLink,
  Reveal,
  SourceLine,
  StatusPill,
} from "@/components/site/primitives";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const item = workItems.find((w) => w.slug === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Update unavailable — Maheshtala Connect" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const title = `${loaderData.item.title.en} — Maheshtala Connect`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.item.summary.en },
        { name: "robots", content: "noindex, nofollow" },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.item.summary.en },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/work/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/work/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: loaderData.item.title.en,
            dateModified: loaderData.item.updated,
          }),
        },
      ],
    };
  },
  notFoundComponent: WorkNotFound,
  component: WorkDetail,
});

const statusTone: Record<WorkStatus, "blue" | "green" | "saffron" | "muted"> = {
  announced: "saffron",
  in_progress: "blue",
  completed: "green",
  awaited: "muted",
};

function WorkNotFound() {
  return (
    <div className="paper px-5 py-24 text-center">
      <h1 className="bn-display text-3xl text-indigo-ink">এই আপডেটটি পাওয়া যায়নি।</h1>
      <Link to="/work" className="ink-link mt-4 inline-block text-sm font-semibold text-civic">
        Back to Work &amp; Updates
      </Link>
    </div>
  );
}

function WorkDetail() {
  const { item } = Route.useLoaderData();
  const { t } = useLocale();
  const category = workCategories.find((c) => c.id === item.category);
  const related = workItems
    .filter((w) => w.category === item.category && w.slug !== item.slug)
    .slice(0, 3);

  return (
    <article>
      <div className="border-b border-saffron/30 bg-[#fff8e8] px-5 py-3 text-center text-xs font-semibold text-terracotta">
        {t({
          bn: "ডেমো কাজের নথি — জনসমক্ষে প্রকাশের আগে কার্যালয়ের যাচাই প্রয়োজন",
          en: "Demo work record — office verification required before publication",
          hi: "डेमो कार्य रिकॉर्ड — प्रकाशन से पहले कार्यालय सत्यापन आवश्यक",
        })}
      </div>
      <header className="paper border-b border-indigo-ink/15">
        <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
          <p className="section-number">
            {category ? t(category.label) : ""} <span className="mx-2 opacity-40">—</span>{" "}
            {item.ward}
          </p>
          <h1 className="bn-display mt-3 text-3xl leading-tight text-indigo-ink sm:text-5xl">
            {t(item.title)}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <StatusPill label={t(workStatuses[item.status])} tone={statusTone[item.status]} />
            <span className="archive-caption">
              {t(ui.lastUpdated)}: {item.updated}
            </span>
          </div>
        </div>
        <AlpanaDivider className="-mb-4" />
      </header>

      <div className="paper-white">
        <div className="mx-auto grid max-w-4xl gap-8 px-5 py-12 sm:px-8">
          <p className="en-display text-xl text-indigo-ink">{t(item.summary)}</p>
          <p className="text-base text-muted-foreground">{t(item.detail)}</p>

          <dl className="grid gap-5 border-y border-indigo-ink/15 py-6 sm:grid-cols-2">
            <div>
              <dt className="archive-caption">
                {t({
                  bn: "দায়িত্বপ্রাপ্ত কর্তৃপক্ষ",
                  en: "Responsible authority",
                  hi: "ज़िम्मेदार प्राधिकरण",
                })}
              </dt>
              <dd className="mt-1 text-sm text-indigo-ink">{t(item.authority)}</dd>
            </div>
            <div>
              <dt className="archive-caption">
                {t({
                  bn: "বিধায়ক কার্যালয়ের ভূমিকা",
                  en: "MLA office's stated role",
                  hi: "विधायक कार्यालय की भूमिका",
                })}
              </dt>
              <dd className="mt-1 text-sm text-indigo-ink">{t(item.officeRole)}</dd>
            </div>
          </dl>

          <div className="border border-dashed border-indigo-ink/25 p-6">
            <p className="archive-caption">{t({ bn: "ছবি", en: "Photographs", hi: "तस्वीरें" })}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {t({
                bn: "প্রকৃত কাজের ছবি আপলোডের জন্য সংরক্ষিত স্থান। কোনও কৃত্রিম বা সাধারণ স্টক ছবি ব্যবহার করা হয় না।",
                en: "Reserved upload slot for authentic photographs of this work. No artificial or generic stock imagery is used.",
                hi: "इस कार्य की वास्तविक तस्वीरों के लिए आरक्षित स्थान। कोई कृत्रिम या सामान्य स्टॉक छवि नहीं।",
              })}
            </p>
          </div>

          <SourceLine href={item.source} updated={item.updated} />
          <div className="flex flex-wrap items-center gap-5">
            <OfficialLink href={item.source}>{t(ui.officialLink)}</OfficialLink>
            <Link to="/correction" className="ink-link text-sm font-semibold text-indigo-ink">
              {t(ui.requestCorrection)}
            </Link>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard?.writeText(window.location.href);
              }}
              className="ink-link text-sm font-semibold text-indigo-ink"
            >
              {t({ bn: "লিঙ্ক কপি করুন", en: "Copy link", hi: "लिंक कॉपी करें" })}
            </button>
          </div>
        </div>
      </div>

      {related.length ? (
        <section className="paper border-t border-indigo-ink/15">
          <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
            <p className="archive-caption">
              {t({ bn: "সম্পর্কিত আপডেট", en: "Related updates", hi: "संबंधित अपडेट" })}
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {related.map((r, i) => (
                <Reveal key={r.slug} delay={i * 0.05}>
                  <Link
                    to="/work/$slug"
                    params={{ slug: r.slug }}
                    className="clipping block h-full p-4"
                  >
                    <span className="bn-display text-lg text-indigo-ink">{t(r.title)}</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}

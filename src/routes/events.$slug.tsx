import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { useLocale } from "@/lib/i18n";
import { events, ui } from "@/content/site";
import { ArchiveCaption, OfficialLink } from "@/components/site/primitives";

export const Route = createFileRoute("/events/$slug")({
  loader: ({ params }) => {
    const item = events.find((e) => e.slug === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData)
      return {
        meta: [
          { title: "Event unavailable — Maheshtala Connect" },
          { name: "robots", content: "noindex" },
        ],
      };
    const title = `${loaderData.item.title.en} — Maheshtala Connect`;
    const desc = `${loaderData.item.date} at ${loaderData.item.venue.en}, organised by ${loaderData.item.organiser.en}.`;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/events/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/events/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: loaderData.item.title.en,
            startDate: `${loaderData.item.date}T${loaderData.item.time}`,
            location: {
              "@type": "Place",
              name: loaderData.item.venue.en,
              address: "Maheshtala, South 24 Parganas",
            },
          }),
        },
      ],
    };
  },
  notFoundComponent: EventNotFound,
  component: EventDetail,
});

function EventNotFound() {
  return (
    <div className="paper px-5 py-24 text-center">
      <h1 className="bn-display text-3xl text-indigo-ink">এই অনুষ্ঠানটি পাওয়া যায়নি।</h1>
      <Link to="/events" className="ink-link mt-4 inline-block text-sm font-semibold text-civic">
        All events
      </Link>
    </div>
  );
}

function EventDetail() {
  const { item } = Route.useLoaderData();
  const { t } = useLocale();
  const [noted, setNoted] = useState(false);

  return (
    <article className="paper-white">
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
        <ArchiveCaption>{t(item.type)}</ArchiveCaption>
        <h1 className="bn-display mt-2 text-3xl text-indigo-ink sm:text-5xl">{t(item.title)}</h1>
        <dl className="mt-8 grid gap-5 border-y border-indigo-ink/15 py-6 sm:grid-cols-2">
          <div>
            <dt className="archive-caption">
              {t({ bn: "তারিখ ও সময়", en: "Date and time", hi: "तिथि और समय" })}
            </dt>
            <dd className="mt-1 text-sm text-indigo-ink">
              {item.date} · {item.time}
            </dd>
          </div>
          <div>
            <dt className="archive-caption">{t({ bn: "স্থান", en: "Venue", hi: "स्थान" })}</dt>
            <dd className="mt-1 text-sm text-indigo-ink">{t(item.venue)}</dd>
          </div>
          <div>
            <dt className="archive-caption">{t({ bn: "আয়োজক", en: "Organiser", hi: "आयोजक" })}</dt>
            <dd className="mt-1 text-sm text-indigo-ink">{t(item.organiser)}</dd>
          </div>
          <div>
            <dt className="archive-caption">
              {t({ bn: "প্রবেশযোগ্যতা", en: "Accessibility", hi: "सुलभता" })}
            </dt>
            <dd className="mt-1 text-sm text-indigo-ink">{t(item.accessibility)}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <OfficialLink href={item.map}>
            {t({ bn: "মানচিত্রে দেখুন", en: "View on map", hi: "मानचित्र पर देखें" })}
          </OfficialLink>
          <button
            type="button"
            onClick={() => setNoted(true)}
            className="inline-flex min-h-11 items-center border border-civic bg-civic px-5 text-sm font-semibold text-ivory"
          >
            {noted
              ? t({
                  bn: "ডেমো মাত্র — পাঠানো হয়নি",
                  en: "Demo only — not submitted",
                  hi: "केवल डेमो — भेजा नहीं गया",
                })
              : t(ui.interested)}
          </button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{t(ui.eventNotice)}</p>
      </div>
    </article>
  );
}

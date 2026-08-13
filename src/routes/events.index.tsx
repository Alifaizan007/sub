import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { events, ui } from "@/content/site";
import { PageHeader, Reveal, ArchiveCaption } from "@/components/site/primitives";

export const Route = createFileRoute("/events/")({
  head: () => ({
    meta: [
      { title: "Events & Public Programmes — Maheshtala Connect" },
      {
        name: "description",
        content:
          "Upcoming public meetings, health camps and civic programmes across Maheshtala, with venue, organiser and accessibility details.",
      },
      { property: "og:title", content: "Events & Public Programmes — Maheshtala Connect" },
      {
        property: "og:description",
        content: "Upcoming public meetings, camps and civic programmes in Maheshtala.",
      },
      { property: "og:url", content: "/events" },
    ],
    links: [{ rel: "canonical", href: "/events" }],
  }),
  component: EventsIndex,
});

function EventsIndex() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader
        number="০৫"
        english="Events"
        bengali="অনুষ্ঠান"
        caption={t({
          bn: "স্থান, সময়, আয়োজক ও প্রবেশযোগ্যতার তথ্যসহ আসন্ন জনসভা ও শিবির।",
          en: "Upcoming public meetings and camps, with venue, time, organiser and accessibility information.",
          hi: "स्थान, समय, आयोजक और सुलभता जानकारी सहित आगामी जनसभाएँ और शिविर।",
        })}
      />
      <section className="paper-white">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 md:py-20">
          <ol className="grid gap-5">
            {events.map((e, i) => (
              <Reveal as="li" key={e.slug} delay={i * 0.04}>
                <Link
                  to="/events/$slug"
                  params={{ slug: e.slug }}
                  className="clipping grid gap-4 p-6 md:grid-cols-[9rem_1fr]"
                >
                  <div>
                    <p className="en-display text-3xl text-terracotta">{e.date.slice(8)}</p>
                    <ArchiveCaption>
                      {e.date.slice(0, 7)} · {e.time}
                    </ArchiveCaption>
                  </div>
                  <div>
                    <ArchiveCaption>{t(e.type)}</ArchiveCaption>
                    <h2 className="bn-display mt-1 text-2xl text-indigo-ink">{t(e.title)}</h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {t(e.venue)} · {t(e.organiser)}
                    </p>
                    <p className="archive-caption mt-2">{t(e.accessibility)}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 text-sm text-muted-foreground">{t(ui.eventNotice)}</p>
        </div>
      </section>
    </>
  );
}

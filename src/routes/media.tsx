import { createFileRoute } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { mediaItems } from "@/content/site";
import { PageHeader, Reveal, OfficialLink, ArchiveCaption } from "@/components/site/primitives";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media & Archive — Maheshtala Connect" },
      {
        name: "description",
        content:
          "Assembly clips, interviews, press coverage and office archive material relating to Maheshtala, each linked to its source.",
      },
      { property: "og:title", content: "Media & Archive — Maheshtala Connect" },
      {
        property: "og:description",
        content: "Assembly clips, interviews and press coverage, each linked to its source.",
      },
      { property: "og:url", content: "/media" },
    ],
    links: [{ rel: "canonical", href: "/media" }],
  }),
  component: Media,
});

function Media() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader
        number="০৮"
        english="Media"
        bengali="মিডিয়া"
        caption={t({
          bn: "প্রতিটি ভুক্তি তার মূল সূত্রে যুক্ত। কোনও কৃত্রিম ছবি বা ভিডিও ব্যবহার করা হয়নি।",
          en: "Every entry links to its original source. No artificial imagery or video is used.",
          hi: "हर प्रविष्टि अपने मूल स्रोत से जुड़ी है। कोई कृत्रिम छवि या वीडियो नहीं।",
        })}
      />
      <section className="paper-white">
        <div className="mx-auto max-w-6xl columns-1 gap-5 px-5 py-14 sm:columns-2 sm:px-8 lg:columns-3">
          {mediaItems.map((m, i) => (
            <Reveal key={m.id} delay={i * 0.03} className="mb-5 break-inside-avoid">
              <article className="clipping p-5">
                <div
                  className={`mb-4 w-full border border-dashed border-indigo-ink/25 ${m.orientation === "portrait" ? "aspect-[3/4]" : "aspect-video"} grid place-items-center`}
                >
                  <span className="archive-caption px-4 text-center">
                    {t({
                      bn: "প্রকৃত ছবি/ভিডিওর জন্য সংরক্ষিত",
                      en: "Reserved for authentic media",
                      hi: "वास्तविक मीडिया हेतु आरक्षित",
                    })}
                  </span>
                </div>
                <ArchiveCaption>
                  {t(m.kind)} · {m.date}
                </ArchiveCaption>
                <h2 className="bn-display mt-2 text-xl text-indigo-ink">{t(m.title)}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{t(m.outlet)}</p>
                <div className="mt-3">
                  <OfficialLink href={m.href}>
                    {t({ bn: "সূত্র দেখুন", en: "View source", hi: "स्रोत देखें" })}
                  </OfficialLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

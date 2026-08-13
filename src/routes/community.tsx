import { createFileRoute, Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { communityStories } from "@/content/site";
import { PageHeader, Reveal, ArchiveCaption } from "@/components/site/primitives";

export const Route = createFileRoute("/community")({
  head: () => ({
    meta: [
      { title: "Community Stories — Maheshtala Connect" },
      {
        name: "description",
        content:
          "Consent-based stories of residents, clubs and collectives across Maheshtala: education, craft, sport and neighbourhood initiative.",
      },
      { property: "og:title", content: "Community Stories — Maheshtala Connect" },
      {
        property: "og:description",
        content: "Consent-based stories of residents and collectives across Maheshtala.",
      },
      { property: "og:url", content: "/community" },
    ],
    links: [{ rel: "canonical", href: "/community" }],
  }),
  component: Community,
});

function Community() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader
        number="০৪"
        english="Community"
        bengali="কমিউনিটি"
        caption={t({
          bn: "প্রতিটি কাহিনি সংশ্লিষ্ট ব্যক্তির লিখিত সম্মতিতে প্রকাশিত। সম্মতি যে কোনও সময় প্রত্যাহার করা যায়।",
          en: "Every story is published with the written consent of the person concerned. Consent can be withdrawn at any time.",
          hi: "हर कहानी संबंधित व्यक्ति की लिखित सहमति से प्रकाशित है। सहमति कभी भी वापस ली जा सकती है।",
        })}
      />

      <section className="paper-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <div className="grid gap-6 md:grid-cols-2">
            {communityStories.map((s, i) => (
              <Reveal
                as="article"
                key={s.slug}
                delay={i * 0.05}
                className="clipping flex flex-col p-6"
              >
                <ArchiveCaption>{t(s.kind)}</ArchiveCaption>
                <h2 className="bn-display mt-3 text-2xl text-indigo-ink">{t(s.title)}</h2>
                <p className="mt-3 flex-1 text-sm text-muted-foreground">{t(s.body)}</p>
                <footer className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-indigo-ink/15 pt-3">
                  <span className="en-display text-base text-indigo-ink">{s.name}</span>
                  <span className="archive-caption">
                    {t({
                      bn: "ডেমো সম্মতি চিহ্ন",
                      en: "Demo consent marker",
                      hi: "डेमो सहमति संकेत",
                    })}
                    : {s.consent}
                  </span>
                </footer>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 border border-dashed border-indigo-ink/25 p-8">
            <h2 className="bn-display text-2xl text-indigo-ink">
              {t({
                bn: "আপনার পাড়ার গল্প বলুন",
                en: "Tell your neighbourhood's story",
                hi: "अपने मोहल्ले की कहानी बताएँ",
              })}
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              {t({
                bn: "স্কুল, ক্লাব, স্বনির্ভর গোষ্ঠী বা পাড়ার উদ্যোগের কথা কার্যালয়ে জানানো যায়। প্রকাশের আগে সম্মতি নেওয়া হয় এবং কোনও ব্যক্তিগত যোগাযোগের তথ্য প্রকাশ করা হয় না।",
                en: "Schools, clubs, self-help groups and neighbourhood initiatives can write to the office. Consent is taken before publishing and no personal contact details are ever published.",
                hi: "स्कूल, क्लब, स्वयं सहायता समूह और मोहल्ला पहल कार्यालय को लिख सकते हैं। प्रकाशन से पहले सहमति ली जाती है।",
              })}
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex min-h-11 items-center border border-civic bg-civic px-5 text-sm font-semibold text-ivory"
            >
              {t({
                bn: "যোগাযোগের তথ্য দেখুন",
                en: "View contact information",
                hi: "संपर्क जानकारी देखें",
              })}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

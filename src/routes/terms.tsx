import { createFileRoute } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { PageHeader } from "@/components/site/primitives";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — Maheshtala Connect" },
      {
        name: "description",
        content: "Terms governing use of this privately managed public-information platform.",
      },
      { property: "og:title", content: "Terms of Use — Maheshtala Connect" },
      {
        property: "og:description",
        content: "Terms governing use of this privately managed public-information platform.",
      },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: Page,
});

function Page() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader
        number="১০"
        english="Terms of Use"
        bengali="ব্যবহারের শর্তাবলি"
        caption={t({
          bn: "বেসরকারিভাবে পরিচালিত এই জনতথ্য প্ল্যাটফর্ম ব্যবহারের শর্ত।",
          en: "Terms governing use of this privately managed public-information platform.",
          hi: "इस निजी रूप से संचालित जन-सूचना मंच के उपयोग की शर्तें।",
        })}
      />
      <section className="paper-white">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          <div className="divide-y divide-indigo-ink/15 border-y border-indigo-ink/15">
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "প্রকৃতি", en: "Nature of this site", hi: "প্রকৃতি" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                A privately managed public-information platform. It is not a government portal and
                issues no official document.
              </p>
            </div>
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "কোনও নিশ্চয়তা নয়", en: "No guarantees", hi: "কোনও নিশ্চয়তা নয়" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Nothing here guarantees a service outcome, appointment, benefit or timeline.
                Official portals remain authoritative.
              </p>
            </div>
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "বিষয়বস্তুর নির্ভুলতা", en: "Accuracy", hi: "বিষয়বস্তুর নির্ভুলতা" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Entries carry a source and a last-updated date. Errors can be reported for
                correction.
              </p>
            </div>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            {t({
              bn: "অনুমোদিত যোগাযোগের ঠিকানা জনসমক্ষে প্রকাশের আগে যোগ করা হবে। আপাতত যোগাযোগ পাতাটি দেখুন।",
              en: "Approved contact details will be added before public launch. Until then, use the Contact page.",
              hi: "स्वीकृत संपर्क विवरण सार्वजनिक लॉन्च से पहले जोड़े जाएँगे। तब तक संपर्क पृष्ठ देखें।",
            })}
          </p>
        </div>
      </section>
    </>
  );
}

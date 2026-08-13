import { createFileRoute } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { PageHeader } from "@/components/site/primitives";

export const Route = createFileRoute("/data-policy")({
  head: () => ({
    meta: [
      { title: "Data Policy — Maheshtala Connect" },
      {
        name: "description",
        content:
          "What is stored, for how long, who can see it, and how aggregate figures are produced.",
      },
      { property: "og:title", content: "Data Policy — Maheshtala Connect" },
      {
        property: "og:description",
        content:
          "What is stored, for how long, who can see it, and how aggregate figures are produced.",
      },
      { property: "og:url", content: "/data-policy" },
    ],
    links: [{ rel: "canonical", href: "/data-policy" }],
  }),
  component: Page,
});

function Page() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader
        number="১০"
        english="Data Policy"
        bengali="তথ্য নীতি"
        caption={t({
          bn: "কী সংরক্ষিত হয়, কতদিন, কে দেখতে পারে এবং সামগ্রিক পরিসংখ্যান কীভাবে তৈরি হয়।",
          en: "What is stored, for how long, who can see it, and how aggregate figures are produced.",
          hi: "क्या संग्रहित होता है, कब तक और समग्र आँकड़े कैसे बनते हैं।",
        })}
      />
      <section className="paper-white">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          <div className="divide-y divide-indigo-ink/15 border-y border-indigo-ink/15">
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "সংরক্ষণকাল", en: "Retention", hi: "সংরক্ষণকাল" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Form submissions are retained for twelve months, then reduced to anonymous counts.
              </p>
            </div>
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "দৃশ্যমানতা", en: "Visibility", hi: "দৃশ্যমানতা" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Individual messages are never published. Only category and ward level shares are
                shown publicly.
              </p>
            </div>
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "নিরাপত্তা", en: "Security", hi: "নিরাপত্তা" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Production access will be limited to authorised staff and administrative actions
                will be audit logged. The current presentation build stores demo edits only in the
                local browser.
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

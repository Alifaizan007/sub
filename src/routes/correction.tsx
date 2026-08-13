import { createFileRoute } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { PageHeader } from "@/components/site/primitives";

export const Route = createFileRoute("/correction")({
  head: () => ({
    meta: [
      { title: "Request a Correction — Maheshtala Connect" },
      {
        name: "description",
        content: "Ask the office to correct or remove any information published on this website.",
      },
      { property: "og:title", content: "Request a Correction — Maheshtala Connect" },
      {
        property: "og:description",
        content: "Ask the office to correct or remove any information published on this website.",
      },
      { property: "og:url", content: "/correction" },
    ],
    links: [{ rel: "canonical", href: "/correction" }],
  }),
  component: Page,
});

function Page() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader
        number="১০"
        english="Request a Correction"
        bengali="সংশোধনের অনুরোধ"
        caption={t({
          bn: "এই ওয়েবসাইটে প্রকাশিত যে কোনও তথ্য সংশোধন বা অপসারণের অনুরোধ।",
          en: "Ask the office to correct or remove any information published on this website.",
          hi: "इस वेबसाइट पर प्रकाशित किसी भी जानकारी में सुधार का अनुरोध।",
        })}
      />
      <section className="paper-white">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          <div className="divide-y divide-indigo-ink/15 border-y border-indigo-ink/15">
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "কী জানাবেন", en: "What to include", hi: "কী জানাবেন" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                The page address, the exact text you believe is incorrect, and the correct
                information with a source if you have one.
              </p>
            </div>
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "সময়সীমা", en: "Timeline", hi: "সময়সীমা" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Corrections are reviewed and, if accepted, published with an updated last-modified
                date.
              </p>
            </div>
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "অপসারণ", en: "Removal", hi: "অপসারণ" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Anyone featured in a community story may ask for it to be removed at any time,
                without giving a reason.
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

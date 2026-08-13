import { createFileRoute } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { PageHeader } from "@/components/site/primitives";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility Statement — Maheshtala Connect" },
      {
        name: "description",
        content:
          "Our WCAG 2.2 AA commitments, known limitations and how to report an access barrier.",
      },
      { property: "og:title", content: "Accessibility Statement — Maheshtala Connect" },
      {
        property: "og:description",
        content:
          "Our WCAG 2.2 AA commitments, known limitations and how to report an access barrier.",
      },
      { property: "og:url", content: "/accessibility" },
    ],
    links: [{ rel: "canonical", href: "/accessibility" }],
  }),
  component: Page,
});

function Page() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader
        number="১০"
        english="Accessibility Statement"
        bengali="প্রবেশগম্যতা বিবৃতি"
        caption={t({
          bn: "WCAG 2.2 AA অঙ্গীকার, সীমাবদ্ধতা ও বাধা জানানোর উপায়।",
          en: "Our WCAG 2.2 AA commitments, known limitations and how to report an access barrier.",
          hi: "WCAG 2.2 AA प्रतिबद्धताएँ और बाधा की सूचना कैसे दें।",
        })}
      />
      <section className="paper-white">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          <div className="divide-y divide-indigo-ink/15 border-y border-indigo-ink/15">
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "লক্ষ্য", en: "Our target", hi: "লক্ষ্য" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                WCAG 2.2 AA: keyboard operability, visible focus, sufficient contrast, resizable
                text and reduced-motion support.
              </p>
            </div>
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "ভাষা", en: "Language", hi: "ভাষা" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                All primary content is available in Bengali, English and Hindi.
              </p>
            </div>
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "বাধা জানান", en: "Report a barrier", hi: "বাধা জানান" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                The production site will publish an approved channel for reporting the page and the
                difficulty. A response target will be stated only after office approval.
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

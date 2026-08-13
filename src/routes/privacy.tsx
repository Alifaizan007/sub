import { createFileRoute } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { PageHeader } from "@/components/site/primitives";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Maheshtala Connect" },
      {
        name: "description",
        content:
          "How this platform collects, stores and limits personal data, and how to withdraw consent.",
      },
      { property: "og:title", content: "Privacy Policy — Maheshtala Connect" },
      {
        property: "og:description",
        content:
          "How this platform collects, stores and limits personal data, and how to withdraw consent.",
      },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: Page,
});

function Page() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader
        number="১০"
        english="Privacy Policy"
        bengali="গোপনীয়তা নীতি"
        caption={t({
          bn: "কোন তথ্য সংগ্রহ করা হয়, কীভাবে সংরক্ষিত হয় এবং কীভাবে সম্মতি প্রত্যাহার করা যায়।",
          en: "How this platform collects, stores and limits personal data, and how to withdraw consent.",
          hi: "यह मंच कौन-सा डेटा एकत्र करता है और सहमति कैसे वापस लें।",
        })}
      />
      <section className="paper-white">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          <div className="divide-y divide-indigo-ink/15 border-y border-indigo-ink/15">
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "সংগৃহীত তথ্য", en: "Information collected", hi: "সংগৃহীত তথ্য" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Only what you type into a form: topic, ward, message and an optional name or
                contact. No tracking cookies, no advertising profiles.
              </p>
            </div>
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "ব্যবহারের উদ্দেশ্য", en: "How it is used", hi: "ব্যবহারের উদ্দেশ্য" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                To understand broad civic sentiment and to reply when you ask for a reply. Never
                sold or shared with third parties.
              </p>
            </div>
            <div className="py-6">
              <h2 className="bn-display text-xl text-indigo-ink">
                {t({ bn: "সম্মতি প্রত্যাহার", en: "Withdrawing consent", hi: "সম্মতি প্রত্যাহার" })}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                A verified withdrawal channel will be published before submissions or community
                stories are enabled in production.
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

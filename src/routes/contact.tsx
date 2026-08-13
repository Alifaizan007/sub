import { createFileRoute } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { site } from "@/content/site";
import { PageHeader } from "@/components/site/primitives";
import { StayConnected } from "@/components/site/StayConnected";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Office Hours — Maheshtala Connect" },
      {
        name: "description",
        content:
          "Office address, public hours and correspondence details for the Maheshtala MLA public liaison office, with emergency numbers listed separately.",
      },
      { property: "og:title", content: "Contact & Office Hours — Maheshtala Connect" },
      {
        property: "og:description",
        content: "Office address, public hours and correspondence details.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader
        number="০৯"
        english="Contact"
        bengali="যোগাযোগ"
        caption={t({
          bn: "জরুরি প্রয়োজনে সরাসরি সরকারি হেল্পলাইনে যোগাযোগ করুন। এই কার্যালয় কোনও জরুরি পরিষেবা নয়।",
          en: "In an emergency, contact the official helplines directly. This office is not an emergency service.",
          hi: "आपात स्थिति में सीधे आधिकारिक हेल्पलाइन से संपर्क करें। यह कार्यालय आपातकालीन सेवा नहीं है।",
        })}
      />
      <section className="paper-white">
        <div className="mx-auto grid max-w-5xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-2">
          <div className="border border-indigo-ink/15 p-6">
            <p className="archive-caption">
              {t({ bn: "কার্যালয়", en: "Office", hi: "कार्यालय" })}
            </p>
            <p className="bn-display mt-2 text-2xl text-indigo-ink">{t(site.office)}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t(site.constituency)}</p>
          </div>
          <div className="border border-indigo-ink/15 p-6">
            <p className="archive-caption">
              {t({ bn: "জনসাক্ষাতের সময়", en: "Public hours", hi: "जनसंपर्क समय" })}
            </p>
            <p className="mt-2 text-sm text-indigo-ink">{t(site.hours)}</p>
            <p className="mt-4 border-l-2 border-saffron pl-3 text-xs text-muted-foreground">
              {t({
                bn: "ডেমোর এই যোগাযোগের তথ্য প্রকাশের আগে কার্যালয়ের লিখিত অনুমোদন নিয়ে আপডেট করুন।",
                en: "Update this demo with office-approved contact details before public launch.",
                hi: "सार्वजनिक लॉन्च से पहले इस डेमो में कार्यालय द्वारा स्वीकृत संपर्क विवरण अपडेट करें।",
              })}
            </p>
          </div>
        </div>
      </section>
      <StayConnected />
    </>
  );
}

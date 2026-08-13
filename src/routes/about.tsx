import { createFileRoute, Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { journey, priorities, site } from "@/content/site";
import {
  PageHeader,
  Reveal,
  SourceLine,
  SectionHeading,
  BotanicalLine,
} from "@/components/site/primitives";
import portrait from "@/assets/subhasis-das-portrait.jpg";
import aitcLogo from "@/assets/aitc-logo.svg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Subhasis Das — Maheshtala Connect" },
      {
        name: "description",
        content:
          "A factual, source-referenced profile of Subhasis Das, MLA for Maheshtala: public journey, stated priorities and constituency relationship.",
      },
      { property: "og:title", content: "About Subhasis Das — Maheshtala Connect" },
      {
        property: "og:description",
        content: "Public journey, stated priorities and constituency relationship, with sources.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  const { t } = useLocale();
  return (
    <>
      <PageHeader
        number="০১"
        english="About"
        bengali="পরিচিতি"
        caption={t({
          bn: "যাচাইযোগ্য তথ্য ও সূত্রসহ একটি সংক্ষিপ্ত পরিচিতি। কোনও অতিরঞ্জিত দাবি নয়।",
          en: "A short, source-referenced profile. No superlatives, no guaranteed outcomes.",
          hi: "स्रोत-संदर्भित संक्षिप्त परिचय। कोई अतिशयोक्ति नहीं।",
        })}
      />

      <section className="paper-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr] md:py-20">
          <div>
            <h2 className="bn-display text-3xl text-indigo-ink">জীবনপরিচয়</h2>
            <div className="mt-4 space-y-4 text-base text-muted-foreground">
              <p>
                {t({
                  bn: "শুভাশিস দাস মহেশতলা বিধানসভা কেন্দ্রের নির্বাচিত বিধায়ক। প্রকাশিত পরিচিতি অনুযায়ী, বিধানসভায় নির্বাচিত হওয়ার আগে তিনি ওয়ার্ড, জোন ও পৌর স্তরে দায়িত্ব পালন করেছেন।",
                  en: "Subhasis Das is the elected MLA for the Maheshtala Assembly constituency. His published profile records ward, zone and municipal responsibilities before his election to the Assembly.",
                  hi: "शुभाशीष दास महेशतला विधानसभा क्षेत्र के निर्वाचित विधायक हैं। उनके प्रकाशित परिचय में विधानसभा चुनाव से पहले वार्ड, ज़ोन और नगरपालिका स्तर की ज़िम्मेदारियाँ दर्ज हैं।",
                })}
              </p>
              <p>
                {t({
                  bn: "এই ডেমোর তথ্য প্রকাশিত নির্বাচনী ও দলীয় সূত্র থেকে সংকলিত। জনসমক্ষে প্রকাশের আগে কার্যালয়ের অনুমোদন এবং সংশোধন প্রক্রিয়া সম্পূর্ণ করা উচিত।",
                  en: "This demo compiles information from published election and party sources. Office approval and a correction review should be completed before public launch.",
                  hi: "यह डेमो प्रकाशित चुनावी और पार्टी स्रोतों से जानकारी संकलित करता है। सार्वजनिक लॉन्च से पहले कार्यालय की स्वीकृति और सुधार समीक्षा पूरी की जानी चाहिए।",
                })}
              </p>
            </div>
            <SourceLine href="https://aitcofficial.org/member/subhasis-das/" updated="2026-08-13" />
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://www.myneta.info/WestBengal2026/candidate.php?candidate_id=879"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center border border-civic bg-ivory px-5 text-sm font-semibold text-civic"
              >
                {t({
                  bn: "সরকারি নথি দেখুন",
                  en: "View official record",
                  hi: "आधिकारिक अभिलेख देखें",
                })}
              </a>
              <Link
                to="/correction"
                className="ink-link inline-flex min-h-11 items-center px-1 text-sm font-semibold text-indigo-ink"
              >
                {t({ bn: "সংশোধনের অনুরোধ", en: "Request a correction", hi: "सुधार का अनुरोध" })}
              </Link>
            </div>
          </div>

          <aside className="paper overflow-hidden border border-indigo-ink/15">
            <figure className="relative bg-blue-wash">
              <img
                src={portrait}
                alt={t({
                  bn: "শুভাশিস দাসের প্রতিকৃতি",
                  en: "Portrait of Subhasis Das",
                  hi: "शुभाशीष दास का चित्र",
                })}
                width={275}
                height={348}
                className="mx-auto aspect-4/5 w-full max-w-sm object-cover object-top"
              />
              <img
                src={aitcLogo}
                alt=""
                className="absolute bottom-4 right-4 size-14 rounded-full bg-background p-1.5 shadow-lg"
              />
            </figure>
            <div className="p-6">
              <p className="archive-caption">
                {t({ bn: "সংক্ষেপে", en: "At a glance", hi: "एक नज़र में" })}
              </p>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="archive-caption">
                    {t({ bn: "বর্তমান দায়িত্ব", en: "Current public role", hi: "वर्तमान भूमिका" })}
                  </dt>
                  <dd className="mt-1 text-indigo-ink">{t(site.role)}</dd>
                </div>
                <div>
                  <dt className="archive-caption">
                    {t({ bn: "কেন্দ্র", en: "Constituency", hi: "क्षेत्र" })}
                  </dt>
                  <dd className="mt-1 text-indigo-ink">{t(site.constituency)}</dd>
                </div>
                <div>
                  <dt className="archive-caption">
                    {t({ bn: "কার্যালয়", en: "Office", hi: "कार्यालय" })}
                  </dt>
                  <dd className="mt-1 text-indigo-ink">{t(site.office)}</dd>
                </div>
              </dl>
              <BotanicalLine className="mt-6 h-20 w-36" />
              <a
                href="https://aitcofficial.org/member/subhasis-das/"
                target="_blank"
                rel="noopener noreferrer"
                className="ink-link mt-2 inline-block text-sm font-semibold text-civic"
              >
                {t({
                  bn: "অফিসিয়াল AITC প্রোফাইল",
                  en: "Official AITC profile",
                  hi: "आधिकारिक AITC प्रोफ़ाइल",
                })}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="wash border-y border-indigo-ink/15">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <SectionHeading
            number="০২"
            bengali="জনযাত্রা"
            caption={t({ bn: "সময়রেখা", en: "Timeline", hi: "समयरेखा" })}
          />
          <ol className="mt-10">
            {journey.map((j, i) => (
              <Reveal as="li" key={j.year} delay={i * 0.04}>
                <div className="grid gap-3 border-t border-indigo-ink/20 py-7 md:grid-cols-[7rem_1fr]">
                  <span className="en-display text-2xl text-terracotta">{j.year}</span>
                  <div>
                    <h3 className="bn-display text-xl text-indigo-ink">{t(j.title)}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{t(j.body)}</p>
                    <SourceLine href={j.source} />
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="paper-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <SectionHeading
            number="০৩"
            bengali="ঘোষিত অগ্রাধিকার"
            caption={t({ bn: "কাজের দিশা", en: "Stated priorities", hi: "घोषित प्राथमिकताएँ" })}
          />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {priorities.map((p) => (
              <div key={p.title.en} className="border-t border-indigo-ink/25 pt-4">
                <h3 className="bn-display text-xl text-indigo-ink">{t(p.title)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t(p.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

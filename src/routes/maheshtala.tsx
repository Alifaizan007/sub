import { createFileRoute } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { localities, wards } from "@/content/site";
import {
  PageHeader,
  Reveal,
  LocalityMarquee,
  SectionHeading,
  SourceLine,
  CountUp,
} from "@/components/site/primitives";

export const Route = createFileRoute("/maheshtala")({
  head: () => ({
    meta: [
      { title: "Maheshtala — People, Place and Heritage" },
      {
        name: "description",
        content:
          "A civic portrait of Maheshtala in South 24 Parganas: geography, wards, livelihoods, heritage and everyday life, with official sources.",
      },
      { property: "og:title", content: "Maheshtala — People, Place and Heritage" },
      {
        property: "og:description",
        content: "Geography, wards, livelihoods and heritage of the Maheshtala constituency.",
      },
      { property: "og:url", content: "/maheshtala" },
    ],
    links: [{ rel: "canonical", href: "/maheshtala" }],
  }),
  component: Maheshtala,
});

function Maheshtala() {
  const { t } = useLocale();

  const sections = [
    {
      title: { bn: "ভূগোল ও অবস্থান", en: "Geography and setting", hi: "भूगोल और स्थिति" },
      body: {
        bn: "গঙ্গার পূর্ব পাড় ঘেঁষে দক্ষিণ ২৪ পরগনার উত্তর প্রান্তে মহেশতলা। কলকাতা ও বজবজের মাঝে অবস্থান শহর ও নদীজীবনের মিশ্রণ তৈরি করেছে।",
        en: "Maheshtala sits along the eastern bank of the Hooghly at the northern edge of South 24 Parganas, between Kolkata and Budge Budge — a mix of urban and riverine life.",
        hi: "महेशतला हुगली के पूर्वी तट पर, दक्षिण 24 परगना के उत्तरी छोर पर, कोलकाता और बजबज के बीच स्थित है।",
      },
      source: "https://south24parganas.gov.in/",
    },
    {
      title: { bn: "মানুষ ও জীবিকা", en: "People and livelihoods", hi: "लोग और आजीविका" },
      body: {
        bn: "চর্মশিল্প, ছোট কারখানা, দোকান, পরিবহণ ও গৃহভিত্তিক কারুশিল্প — বহু ধর্ম ও ভাষার মানুষ পাশাপাশি বসবাস করেন।",
        en: "Leather work, small manufacturing, shops, transport and home-based crafts sustain a population of many faiths and languages living side by side.",
        hi: "चर्म उद्योग, छोटे कारखाने, दुकानें, परिवहन और घरेलू शिल्प — अनेक धर्मों और भाषाओं के लोग साथ रहते हैं।",
      },
      source: "https://censusindia.gov.in/",
    },
    {
      title: { bn: "ঐতিহ্য ও সংস্কৃতি", en: "Heritage and culture", hi: "विरासत और संस्कृति" },
      body: {
        bn: "পুরনো মন্দির ও মসজিদ, পাড়ার পাঠাগার, দুর্গাপূজা ও ঈদের যৌথ আয়োজন, নদীর ঘাট — এই সব মিলিয়ে মহেশতলার নিজস্ব ছন্দ।",
        en: "Old temples and mosques, neighbourhood libraries, shared Durga Puja and Eid observances, and the river ghats give Maheshtala its own rhythm.",
        hi: "पुराने मंदिर और मस्जिद, मोहल्ला पुस्तकालय, साझा दुर्गा पूजा और ईद, और नदी घाट महेशतला को अपनी लय देते हैं।",
      },
      source: "https://wbtourism.gov.in/",
    },
    {
      title: { bn: "প্রশাসনিক কাঠামো", en: "Administrative structure", hi: "प्रशासनिक ढाँचा" },
      body: {
        bn: "মহেশতলা পৌরসভা স্থানীয় পরিষেবা দেখাশোনা করে; বিধানসভা কেন্দ্রটি দক্ষিণ ২৪ পরগনা জেলার অন্তর্গত। পরিষেবা-ভিত্তিক অভিযোগ সংশ্লিষ্ট দপ্তরে জানাতে হয়।",
        en: "Maheshtala Municipality oversees local services; the assembly constituency lies within South 24 Parganas district. Service complaints go to the relevant department.",
        hi: "महेशतला नगरपालिका स्थानीय सेवाएँ देखती है; विधानसभा क्षेत्र दक्षिण 24 परगना ज़िले में है।",
      },
      source: "https://www.wbdma.gov.in/",
    },
  ];

  const stats = [
    {
      value: wards.length,
      label: { bn: "পৌর ওয়ার্ড", en: "Municipal wards", hi: "नगर वार्ड" },
      note: "https://www.wbdma.gov.in/",
    },
    {
      value: 1,
      label: {
        bn: "বিধানসভা কেন্দ্র (১৫৫)",
        en: "Assembly constituency (155)",
        hi: "विधानसभा क्षेत्र (155)",
      },
      note: "https://results.eci.gov.in/ResultAcGenMay2026/ConstituencywiseS25155.htm",
    },
    {
      value: 15,
      label: { bn: "প্রধান জনপদ", en: "Principal localities listed", hi: "प्रमुख इलाके" },
      note: "https://south24parganas.gov.in/",
    },
  ];

  return (
    <>
      <PageHeader
        number="০৩"
        english="Maheshtala"
        bengali="মহেশতলা"
        caption={t({
          bn: "স্থান, মানুষ ও প্রশাসনের একটি সংক্ষিপ্ত নাগরিক পরিচয় — সরকারি সূত্রসহ।",
          en: "A short civic portrait of place, people and administration — with official sources.",
          hi: "स्थान, लोग और प्रशासन का संक्षिप्त नागरिक परिचय — आधिकारिक स्रोतों सहित।",
        })}
      />

      <LocalityMarquee items={localities} />

      <section className="paper-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <div className="grid gap-8 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label.en} className="border-t border-indigo-ink/25 pt-4">
                <p className="en-display text-5xl text-civic">
                  <CountUp to={s.value} />
                </p>
                <p className="mt-2 text-sm text-indigo-ink">{t(s.label)}</p>
                <SourceLine href={s.note} />
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            {sections.map((s, i) => (
              <Reveal key={s.title.en} delay={i * 0.05}>
                <article className="paper h-full border border-indigo-ink/15 p-6">
                  <h2 className="bn-display text-2xl text-indigo-ink">{t(s.title)}</h2>
                  <p className="mt-3 text-sm text-muted-foreground">{t(s.body)}</p>
                  <SourceLine href={s.source} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wash border-y border-indigo-ink/15">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 md:py-20">
          <SectionHeading
            number="০৪"
            bengali="ওয়ার্ড তালিকা"
            caption={t({ bn: "পৌর ওয়ার্ড", en: "Municipal wards", hi: "नगर वार्ड" })}
          />
          <ul className="mt-8 flex flex-wrap gap-2">
            {wards.map((w) => (
              <li
                key={w}
                className="border border-indigo-ink/20 bg-background px-3 py-1.5 text-xs tracking-wide text-indigo-ink"
              >
                {w}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-sm text-muted-foreground">
            {t({
              bn: "ওয়ার্ড সীমানা ও প্রতিনিধি সংক্রান্ত সরকারি তথ্যের জন্য পৌরসভার ওয়েবসাইট দেখুন।",
              en: "For official ward boundaries and representatives, refer to the municipality's website.",
              hi: "आधिकारिक वार्ड सीमाओं के लिए नगरपालिका की वेबसाइट देखें।",
            })}
          </p>
          <SourceLine href="https://www.wbdma.gov.in/" updated="2026-06-20" />
        </div>
      </section>
    </>
  );
}

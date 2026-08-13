import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { useLocale } from "@/lib/i18n";
import { concernCategories, concernTrends, resources, wards, ui } from "@/content/site";
import { PageHeader, OfficialLink, Reveal } from "@/components/site/primitives";

export const Route = createFileRoute("/concern")({
  head: () => ({
    meta: [
      { title: "Share a Concern — Maheshtala Connect" },
      {
        name: "description",
        content:
          "Prototype authority-discovery flow for local concerns. It is not a complaint portal and does not transmit or store submissions.",
      },
      { property: "og:title", content: "Share a Concern — Maheshtala Connect" },
      {
        property: "og:description",
        content: "Find the responsible authority and share anonymous, aggregate civic sentiment.",
      },
      { property: "og:url", content: "/concern" },
    ],
    links: [{ rel: "canonical", href: "/concern" }],
  }),
  component: Concern,
});

const schema = z.object({
  category: z.string().min(1),
  ward: z.string().min(1),
  message: z.string().trim().min(10).max(600),
  name: z.string().trim().max(80).optional(),
});

function Concern() {
  const { t } = useLocale();
  const [category, setCategory] = useState("");
  const [ward, setWard] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const authority = useMemo(() => {
    const c = concernCategories.find((x) => x.id === category);
    return c ? resources.find((r) => r.id === c.resource) : undefined;
  }, [category]);

  return (
    <>
      <PageHeader
        number="০৭"
        english="Share a Concern"
        bengali="আপনার কথা"
        caption={t({
          bn: "এটি কোনও অভিযোগ নিষ্পত্তির ব্যবস্থা নয়। প্রোটোটাইপটি দায়িত্বপ্রাপ্ত কর্তৃপক্ষের লিঙ্ক দেখায়; এখানে লেখা কোনও বার্তা পাঠানো বা সংরক্ষণ করা হয় না।",
          en: "This is not a grievance-redressal system. The prototype shows the responsible authority; nothing entered here is transmitted or stored.",
          hi: "यह शिकायत निवारण प्रणाली नहीं है। प्रोटोटाइप ज़िम्मेदार प्राधिकरण दिखाता है; यहाँ भरी गई कोई जानकारी भेजी या संग्रहीत नहीं होती।",
        })}
      />

      <section className="paper-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_1fr] md:py-20">
          <form
            className="space-y-6"
            onSubmit={(e) => {
              e.preventDefault();
              const parsed = schema.safeParse({ category, ward, message, name });
              if (!parsed.success) {
                setError(
                  t({
                    bn: "অনুগ্রহ করে বিভাগ, ওয়ার্ড এবং অন্তত ১০ অক্ষরের একটি বার্তা দিন।",
                    en: "Please choose a category and ward, and write at least 10 characters.",
                    hi: "कृपया श्रेणी और वार्ड चुनें और कम से कम 10 अक्षर लिखें।",
                  }),
                );
                return;
              }
              setError("");
              setDone(true);
            }}
          >
            <div className="border border-saffron/30 bg-[#fff8e8] p-4 text-sm text-indigo-ink">
              {t({
                bn: "প্রোটোটাইপ মোড: এখানে লেখা কোনও তথ্য পাঠানো বা সংরক্ষণ করা হয় না। নীচের ধাপগুলি কেবল সঠিক দপ্তর খুঁজে দেওয়ার অভিজ্ঞতা দেখায়।",
                en: "Prototype mode: nothing entered here is transmitted or stored. This flow only demonstrates how residents can discover the appropriate authority.",
                hi: "प्रोटोटाइप मोड: यहाँ भरी गई कोई जानकारी भेजी या संग्रहीत नहीं होती। यह प्रवाह केवल उचित विभाग खोजने का अनुभव दिखाता है।",
              })}
            </div>
            <div>
              <label htmlFor="c-cat" className="archive-caption">
                {t({ bn: "১ — বিষয়", en: "1 — Topic", hi: "1 — विषय" })}
              </label>
              <select
                id="c-cat"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full border border-input bg-background px-3 py-3 text-sm"
              >
                <option value="">{t({ bn: "নির্বাচন করুন", en: "Select", hi: "चुनें" })}</option>
                {concernCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {t(c.label)}
                  </option>
                ))}
              </select>
            </div>

            {authority ? (
              <div className="border-l-2 border-civic bg-civic-wash p-5">
                <p className="archive-caption">
                  {t({
                    bn: "দায়িত্বপ্রাপ্ত কর্তৃপক্ষ",
                    en: "Responsible authority",
                    hi: "ज़िम्मेदार प्राधिकरण",
                  })}
                </p>
                <p className="bn-display mt-1 text-xl text-indigo-ink">{t(authority.name)}</p>
                {authority.phone ? (
                  <a
                    href={`tel:${authority.phone}`}
                    className="en-display mt-1 block text-2xl text-civic"
                  >
                    {authority.phone}
                  </a>
                ) : null}
                <div className="mt-3">
                  <OfficialLink href={authority.href}>{t(ui.officialLink)}</OfficialLink>
                </div>
              </div>
            ) : null}

            <div>
              <label htmlFor="c-ward" className="archive-caption">
                {t({ bn: "২ — ওয়ার্ড", en: "2 — Ward", hi: "2 — वार्ड" })}
              </label>
              <select
                id="c-ward"
                required
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="mt-1.5 w-full border border-input bg-background px-3 py-3 text-sm"
              >
                <option value="">{t({ bn: "নির্বাচন করুন", en: "Select", hi: "चुनें" })}</option>
                {wards.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="c-msg" className="archive-caption">
                {t({ bn: "৩ — আপনার কথা", en: "3 — Your message", hi: "3 — आपकी बात" })}
              </label>
              <textarea
                id="c-msg"
                required
                rows={5}
                maxLength={600}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full border border-input bg-background px-3 py-3 text-sm"
              />
              <p className="archive-caption mt-1">{message.length}/600</p>
            </div>

            <div>
              <label htmlFor="c-name" className="archive-caption">
                {t({ bn: "নাম (ঐচ্ছিক)", en: "Name (optional)", hi: "नाम (वैकल्पिक)" })}
              </label>
              <input
                id="c-name"
                value={name}
                maxLength={80}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full border border-input bg-background px-3 py-3 text-sm"
              />
            </div>

            {error ? (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            ) : null}
            {done ? (
              <p
                role="status"
                className="border-l-2 border-civic-green bg-background p-4 text-sm text-indigo-ink"
              >
                {t({
                  bn: "ডেমো সম্পূর্ণ। কোনও বার্তা পাঠানো বা সংরক্ষণ করা হয়নি। আনুষ্ঠানিক বিষয়ে উপরের সরকারি লিঙ্ক ব্যবহার করুন।",
                  en: "Demo complete. No message was transmitted or stored. For a formal matter, use the official link above.",
                  hi: "डेमो पूरा हुआ। कोई संदेश भेजा या संग्रहीत नहीं किया गया। औपचारिक विषय के लिए ऊपर दिया आधिकारिक लिंक उपयोग करें।",
                })}
              </p>
            ) : null}

            <button
              type="submit"
              className="inline-flex min-h-11 items-center border border-civic bg-civic px-6 text-sm font-semibold text-ivory"
            >
              {t({
                bn: "দপ্তর খোঁজার ডেমো",
                en: "Preview authority routing",
                hi: "विभाग खोजने का डेमो",
              })}
            </button>
          </form>

          <aside>
            <h2 className="bn-display text-2xl text-indigo-ink">
              {t({ bn: "সামগ্রিক জনমত", en: "Aggregate public sentiment", hi: "समग्र जनभावना" })}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {t({
                bn: "নামহীন, শুধুমাত্র বিভাগভিত্তিক অনুপাত। নমুনা তথ্য।",
                en: "Anonymous, category-level shares only. Demo figures.",
                hi: "गुमनाम, केवल श्रेणीवार अनुपात। नमूना आँकड़े।",
              })}
            </p>
            <ul className="mt-6 space-y-4">
              {concernTrends.map((c, i) => (
                <Reveal as="li" key={c.id} delay={i * 0.04}>
                  <div className="flex items-baseline justify-between text-sm text-indigo-ink">
                    <span>{t(c.label)}</span>
                    <span className="en-display">{c.share}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full bg-indigo-ink/10">
                    <div className="h-full bg-civic" style={{ width: `${c.share}%` }} />
                  </div>
                </Reveal>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}

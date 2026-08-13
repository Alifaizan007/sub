import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { resourceCategories, resources, ui, faqs } from "@/content/site";
import { PageHeader, Reveal, OfficialLink, SourceLine } from "@/components/site/primitives";

export const Route = createFileRoute("/public-information")({
  head: () => ({
    meta: [
      { title: "Public Information Hub — Maheshtala Connect" },
      {
        name: "description",
        content:
          "Verified helplines, municipal, police, health, electricity, scheme and grievance links for Maheshtala residents, each with the responsible authority.",
      },
      { property: "og:title", content: "Public Information Hub — Maheshtala Connect" },
      {
        property: "og:description",
        content: "Verified official helplines and service links for Maheshtala residents.",
      },
      { property: "og:url", content: "/public-information" },
    ],
    links: [{ rel: "canonical", href: "/public-information" }],
  }),
  component: PublicInfo,
});

function PublicInfo() {
  const { t } = useLocale();
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");

  const list = useMemo(
    () =>
      resources.filter((r) => {
        if (cat !== "all" && r.category !== cat) return false;
        if (
          q.trim() &&
          !`${t(r.name)} ${t(r.authority)} ${r.phone ?? ""}`.toLowerCase().includes(q.toLowerCase())
        )
          return false;
        return true;
      }),
    [cat, q, t],
  );

  return (
    <>
      <PageHeader
        number="০৬"
        english="Public Information"
        bengali="জনতথ্য"
        caption={t({
          bn: "প্রতিটি তথ্যের সঙ্গে দায়িত্বপ্রাপ্ত কর্তৃপক্ষ ও যাচাইয়ের তারিখ। এটি কোনও সরকারি পোর্টাল নয়।",
          en: "Each entry carries the responsible authority and a verification date. This is not a government portal.",
          hi: "हर प्रविष्टि के साथ ज़िम्मेदार प्राधिकरण और सत्यापन तिथि। यह सरकारी पोर्टल नहीं है।",
        })}
      />

      <section className="paper-white">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          <div className="grid gap-4 border border-indigo-ink/15 p-5 sm:grid-cols-2">
            <div>
              <label htmlFor="r-q" className="archive-caption">
                {t(ui.search)}
              </label>
              <input
                id="r-q"
                value={q}
                maxLength={80}
                onChange={(e) => setQ(e.target.value)}
                className="mt-1.5 w-full border border-input bg-background px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="r-cat" className="archive-caption">
                {t({ bn: "বিভাগ", en: "Category", hi: "श्रेणी" })}
              </label>
              <select
                id="r-cat"
                value={cat}
                onChange={(e) => setCat(e.target.value)}
                className="mt-1.5 w-full border border-input bg-background px-3 py-2.5 text-sm"
              >
                <option value="all">{t(ui.all)}</option>
                {resourceCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {t(c.label)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {list.length === 0 ? (
            <p className="mt-10 border border-dashed border-indigo-ink/25 p-10 text-center text-muted-foreground">
              {t(ui.noResults)}
            </p>
          ) : (
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {list.map((r, i) => (
                <Reveal
                  as="article"
                  key={r.id}
                  delay={i * 0.02}
                  className="clipping flex flex-col p-5"
                >
                  <p className="archive-caption">{t(r.authority)}</p>
                  <h2 className="bn-display mt-2 text-xl text-indigo-ink">{t(r.name)}</h2>
                  {r.note ? (
                    <p className="mt-2 text-sm text-muted-foreground">{t(r.note)}</p>
                  ) : null}
                  {r.phone ? (
                    <a
                      href={`tel:${r.phone}`}
                      className="en-display mt-3 inline-flex min-h-11 items-center text-3xl text-civic"
                    >
                      {r.phone}
                    </a>
                  ) : null}
                  <div className="mt-auto pt-4">
                    <OfficialLink href={r.href}>{t(ui.officialLink)}</OfficialLink>
                    <SourceLine href={r.href} updated={r.verified} />
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="wash border-t border-indigo-ink/15">
        <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
          <h2 className="bn-display text-3xl text-indigo-ink">
            {t({ bn: "সাধারণ প্রশ্ন", en: "Frequently asked questions", hi: "सामान्य प्रश्न" })}
          </h2>
          <dl className="mt-6 divide-y divide-indigo-ink/15 border-y border-indigo-ink/15">
            {faqs.map((f) => (
              <div key={f.q.en} className="py-5">
                <dt className="bn-display text-lg text-indigo-ink">{t(f.q)}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{t(f.a)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

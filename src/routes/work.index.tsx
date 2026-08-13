import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { ui, workCategories, workItems, workStatuses, type WorkStatus } from "@/content/site";
import { PageHeader, Reveal, SourceLine, StatusPill } from "@/components/site/primitives";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work & Updates — Maheshtala Connect" },
      {
        name: "description",
        content:
          "Prototype work ledger for Maheshtala showing the planned authority, status, source and last-updated structure.",
      },
      { property: "og:title", content: "Work & Updates — Maheshtala Connect" },
      {
        property: "og:description",
        content: "Filter public work updates by category, ward and status.",
      },
      { property: "og:url", content: "/work" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
  component: WorkIndex,
});

const statusTone: Record<WorkStatus, "blue" | "green" | "saffron" | "muted"> = {
  announced: "saffron",
  in_progress: "blue",
  completed: "green",
  awaited: "muted",
};

function WorkIndex() {
  const { t } = useLocale();
  const [category, setCategory] = useState("all");
  const [ward, setWard] = useState("all");
  const [status, setStatus] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      workItems.filter((w) => {
        if (category !== "all" && w.category !== category) return false;
        if (ward !== "all" && w.ward !== ward) return false;
        if (status !== "all" && w.status !== status) return false;
        if (query.trim()) {
          const q = query.toLowerCase();
          const hay = `${t(w.title)} ${t(w.summary)} ${w.ward}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      }),
    [category, ward, status, query, t],
  );

  const usedWards = Array.from(new Set(workItems.map((w) => w.ward))).sort();

  return (
    <>
      <PageHeader
        number="০২"
        english="Work & Updates"
        bengali="কাজ ও আপডেট"
        caption={t({
          bn: "প্রেজেন্টেশন নমুনা: প্রকাশের আগে প্রতিটি কাজ, অবস্থা ও কার্যালয়ের ভূমিকা যাচাই করতে হবে।",
          en: "Presentation sample: every project, status and office role must be verified before publication.",
          hi: "प्रेज़ेंटेशन नमूना: प्रकाशन से पहले हर परियोजना, स्थिति और कार्यालय की भूमिका सत्यापित करनी होगी।",
        })}
      />

      <section className="paper-white">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
          <p className="mb-5 border border-saffron/30 bg-[#fff8e8] p-4 text-sm text-indigo-ink">
            {t({
              bn: "এই তালিকার বিষয়বস্তু ডেমো। কার্যালয়ের অনুমোদিত প্রকল্প-নথি না পাওয়া পর্যন্ত এটিকে সম্পন্ন কাজের দাবি হিসেবে ব্যবহার করবেন না।",
              en: "This ledger contains demo content. Do not present it as a record of completed work until office-approved project evidence is supplied.",
              hi: "इस सूची में डेमो सामग्री है। कार्यालय द्वारा स्वीकृत परियोजना प्रमाण मिलने तक इसे पूरे हुए कार्य का रिकॉर्ड न मानें।",
            })}
          </p>
          <div className="grid gap-4 border border-indigo-ink/15 bg-background p-5 md:grid-cols-4">
            <div>
              <label htmlFor="f-q" className="archive-caption">
                {t(ui.search)}
              </label>
              <input
                id="f-q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                maxLength={80}
                className="mt-1.5 w-full border border-input bg-background px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="f-cat" className="archive-caption">
                {t({ bn: "বিভাগ", en: "Category", hi: "श्रेणी" })}
              </label>
              <select
                id="f-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1.5 w-full border border-input bg-background px-3 py-2.5 text-sm"
              >
                <option value="all">{t(ui.all)}</option>
                {workCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {t(c.label)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-ward" className="archive-caption">
                {t({ bn: "ওয়ার্ড", en: "Ward", hi: "वार्ड" })}
              </label>
              <select
                id="f-ward"
                value={ward}
                onChange={(e) => setWard(e.target.value)}
                className="mt-1.5 w-full border border-input bg-background px-3 py-2.5 text-sm"
              >
                <option value="all">{t(ui.all)}</option>
                {usedWards.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="f-status" className="archive-caption">
                {t({ bn: "অবস্থা", en: "Status", hi: "स्थिति" })}
              </label>
              <select
                id="f-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1.5 w-full border border-input bg-background px-3 py-2.5 text-sm"
              >
                <option value="all">{t(ui.all)}</option>
                {(Object.keys(workStatuses) as WorkStatus[]).map((s) => (
                  <option key={s} value={s}>
                    {t(workStatuses[s])}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="archive-caption mt-4">
            {filtered.length} / {workItems.length} {t({ bn: "আপডেট", en: "updates", hi: "अपडेट" })}
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            {t({
              bn: "সব ওয়ার্ড",
              en: `${wards.length} wards in the constituency`,
              hi: `${wards.length} वार्ड`,
            })}
          </p>

          {filtered.length === 0 ? (
            <p className="mt-10 border border-dashed border-indigo-ink/25 p-10 text-center text-muted-foreground">
              {t(ui.noResults)}
            </p>
          ) : (
            <div className="mt-6 grid gap-5 pb-16 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((w, i) => (
                <Reveal
                  as="article"
                  key={w.slug}
                  delay={i * 0.03}
                  className="clipping flex flex-col p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <StatusPill label={t(workStatuses[w.status])} tone={statusTone[w.status]} />
                    <span className="archive-caption">{w.ward}</span>
                  </div>
                  <h2 className="bn-display mt-4 text-xl text-indigo-ink">{t(w.title)}</h2>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">{t(w.summary)}</p>
                  <SourceLine href={w.source} updated={w.updated} />
                  <Link
                    to="/work/$slug"
                    params={{ slug: w.slug }}
                    className="ink-link mt-4 self-start text-sm font-semibold text-civic"
                  >
                    {t(ui.readMore)}
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, RefreshCcw, Save, ShieldCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import {
  defaultDemoContent,
  getDemoContent,
  resetDemoContent,
  saveDemoContent,
  type DemoContent,
} from "@/lib/demo-content";
import aitcLogo from "@/assets/aitc-logo.svg";

export const Route = createFileRoute("/admin/demo")({
  head: () => ({
    meta: [
      { title: "Presentation Studio — Maheshtala Connect" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: DemoStudio,
});

function DemoStudio() {
  const [form, setForm] = useState<DemoContent>(defaultDemoContent);
  const [saved, setSaved] = useState(false);

  useEffect(() => setForm(getDemoContent()), []);

  function update<K extends keyof DemoContent>(key: K, value: DemoContent[K]) {
    setSaved(false);
    setForm((current) => ({ ...current, [key]: value }));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveDemoContent(form);
    setSaved(true);
  }

  function reset() {
    resetDemoContent();
    setForm(defaultDemoContent);
    setSaved(false);
  }

  return (
    <main className="min-h-dvh bg-[#eef3fb] text-charcoal">
      <header className="sticky top-0 z-20 border-b border-indigo-ink/15 bg-background/95 backdrop-blur">
        <div aria-hidden="true" className="flex h-1">
          <span className="w-7/12 bg-civic" />
          <span className="w-2/12 bg-background" />
          <span className="w-3/12 bg-grass" />
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-5 py-4 sm:px-8">
          <img src={aitcLogo} alt="" className="size-11 object-contain" />
          <div>
            <p className="text-sm font-bold text-indigo-ink">Maheshtala Connect</p>
            <p className="archive-caption">Presentation Studio</p>
          </div>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex min-h-11 items-center gap-2 border border-civic bg-background px-4 text-sm font-semibold text-civic"
          >
            Open website
            <ExternalLink aria-hidden="true" className="size-4" />
          </a>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="mb-7 flex items-start gap-3 border border-saffron/35 bg-[#fff8e8] p-4">
          <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-terracotta" />
          <div>
            <p className="text-sm font-semibold text-indigo-ink">
              Demo control — local browser only
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              This is a safe presentation tool, not a production CMS. Changes stay in this browser
              and instantly update any open website tab. Real staff login, database and publishing
              approval require the production backend described in the handoff guide.
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-7">
            <section className="bg-background p-5 shadow-sm sm:p-7">
              <p className="section-number">01 — Hero message</p>
              <h1 className="mt-2 text-2xl font-bold text-indigo-ink">Edit the opening line</h1>
              <div className="mt-6 space-y-5">
                <label className="block text-sm font-semibold text-indigo-ink">
                  Bengali
                  <textarea
                    value={form.heroBn}
                    onChange={(event) => update("heroBn", event.target.value)}
                    rows={2}
                    className="mt-2 w-full border border-input bg-background px-3 py-2 font-bengali text-lg font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-indigo-ink">
                  English
                  <input
                    value={form.heroEn}
                    onChange={(event) => update("heroEn", event.target.value)}
                    className="mt-2 min-h-11 w-full border border-input bg-background px-3 font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-indigo-ink">
                  Hindi
                  <input
                    value={form.heroHi}
                    onChange={(event) => update("heroHi", event.target.value)}
                    className="mt-2 min-h-11 w-full border border-input bg-background px-3 font-normal"
                  />
                </label>
              </div>
            </section>

            <section className="bg-background p-5 shadow-sm sm:p-7">
              <p className="section-number">02 — Live field update</p>
              <h2 className="mt-2 text-2xl font-bold text-indigo-ink">
                Publish a meeting demo update
              </h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-indigo-ink">
                  Location / Ward
                  <input
                    value={form.updateWard}
                    onChange={(event) => update("updateWard", event.target.value)}
                    className="mt-2 min-h-11 w-full border border-input bg-background px-3 font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-indigo-ink">
                  Date
                  <input
                    type="date"
                    value={form.updatedAt}
                    onChange={(event) => update("updatedAt", event.target.value)}
                    className="mt-2 min-h-11 w-full border border-input bg-background px-3 font-normal"
                  />
                </label>
              </div>

              <div className="mt-5 space-y-5">
                <label className="block text-sm font-semibold text-indigo-ink">
                  Bengali title
                  <input
                    value={form.updateTitleBn}
                    onChange={(event) => update("updateTitleBn", event.target.value)}
                    className="mt-2 min-h-11 w-full border border-input bg-background px-3 font-bengali text-lg font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-indigo-ink">
                  Bengali summary
                  <textarea
                    value={form.updateSummaryBn}
                    onChange={(event) => update("updateSummaryBn", event.target.value)}
                    rows={3}
                    className="mt-2 w-full border border-input bg-background px-3 py-2 font-bengali font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-indigo-ink">
                  English title
                  <input
                    value={form.updateTitleEn}
                    onChange={(event) => update("updateTitleEn", event.target.value)}
                    className="mt-2 min-h-11 w-full border border-input bg-background px-3 font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-indigo-ink">
                  English summary
                  <textarea
                    value={form.updateSummaryEn}
                    onChange={(event) => update("updateSummaryEn", event.target.value)}
                    rows={3}
                    className="mt-2 w-full border border-input bg-background px-3 py-2 font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-indigo-ink">
                  Hindi title
                  <input
                    value={form.updateTitleHi}
                    onChange={(event) => update("updateTitleHi", event.target.value)}
                    className="mt-2 min-h-11 w-full border border-input bg-background px-3 font-normal"
                  />
                </label>
                <label className="block text-sm font-semibold text-indigo-ink">
                  Hindi summary
                  <textarea
                    value={form.updateSummaryHi}
                    onChange={(event) => update("updateSummaryHi", event.target.value)}
                    rows={3}
                    className="mt-2 w-full border border-input bg-background px-3 py-2 font-normal"
                  />
                </label>
              </div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden bg-indigo-deep text-ivory shadow-xl shadow-indigo-ink/15">
              <div className="border-b border-ivory/15 px-6 py-4">
                <p className="archive-caption text-ivory/55">Live preview · Bengali</p>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.18em] text-grass uppercase">
                  Maheshtala · AITC
                </p>
                <h2 className="bn-display mt-4 text-4xl leading-tight">{form.heroBn}</h2>
                <div className="mt-10 border-t border-ivory/15 pt-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-grass">
                      <span className="size-2 rounded-full bg-grass" /> Live update
                    </span>
                    <span className="archive-caption text-ivory/55">
                      {form.updateWard} · {form.updatedAt}
                    </span>
                  </div>
                  <h3 className="bn-display mt-4 text-2xl">{form.updateTitleBn}</h3>
                  <p className="mt-3 text-sm text-ivory/70">{form.updateSummaryBn}</p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 bg-civic px-5 text-sm font-bold text-primary-foreground"
              >
                <Save aria-hidden="true" className="size-4" />
                Publish demo update
              </button>
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-indigo-ink/25 bg-background px-5 text-sm font-semibold text-indigo-ink"
              >
                <RefreshCcw aria-hidden="true" className="size-4" />
                Reset demo
              </button>
            </div>

            {saved ? (
              <p
                role="status"
                className="mt-4 border border-grass/30 bg-[#edf8f0] p-3 text-sm font-semibold text-grass-deep"
              >
                Published in this browser. The open website tab updates instantly.
              </p>
            ) : null}
          </aside>
        </form>
      </div>
    </main>
  );
}

import { Link } from "@tanstack/react-router";
import { useLocale } from "@/lib/i18n";
import { nav, site } from "@/content/site";
import { BotanicalLine } from "./primitives";

const legal = [
  { to: "/privacy", label: { bn: "গোপনীয়তা নীতি", en: "Privacy Policy", hi: "गोपनीयता नीति" } },
  { to: "/terms", label: { bn: "ব্যবহারের শর্তাবলী", en: "Terms of Use", hi: "उपयोग की शर्तें" } },
  { to: "/accessibility", label: { bn: "অভিগম্যতা", en: "Accessibility", hi: "सुगम्यता" } },
  {
    to: "/data-policy",
    label: { bn: "তথ্য ও সূত্র নীতি", en: "Data & Source Policy", hi: "डेटा और स्रोत नीति" },
  },
  {
    to: "/correction",
    label: { bn: "সংশোধনের অনুরোধ", en: "Correction Request", hi: "सुधार अनुरोध" },
  },
] as const;

export function Footer() {
  const { t } = useLocale();
  return (
    <footer className="relative overflow-hidden bg-indigo-deep text-ivory">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 1200 60"
        className="w-full text-ivory/20"
        preserveAspectRatio="none"
      >
        <path
          d="M0 40 C120 10 200 60 320 40 C440 20 520 58 640 38 C760 18 840 58 960 38 C1080 18 1140 44 1200 30"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          className="draw-stroke"
        />
      </svg>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="bn-display text-3xl leading-tight">{site.nameBn}</p>
          <p className="en-display mt-1 text-lg text-ivory/70">{site.nameEn}</p>
          <p className="mt-4 max-w-sm text-sm text-ivory/75">{t(site.office)}</p>
          {site.phone || site.email ? (
            <p className="mt-2 text-sm text-ivory/75">
              {site.phone ? (
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="ink-link">
                  {site.phone}
                </a>
              ) : null}
              {site.phone && site.email ? (
                <span aria-hidden="true" className="mx-2 opacity-40">
                  ·
                </span>
              ) : null}
              {site.email ? (
                <a href={`mailto:${site.email}`} className="ink-link">
                  {site.email}
                </a>
              ) : null}
            </p>
          ) : null}
          <BotanicalLine className="mt-6 h-20 w-40 text-grass/60" />
        </div>

        <nav aria-label="Footer">
          <p className="archive-caption text-ivory/60">Navigate</p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="ink-link text-ivory/85">
                  {t(item.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="archive-caption text-ivory/60">Policies</p>
          <ul className="mt-3 space-y-2 text-sm">
            {legal.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="ink-link text-ivory/85">
                  {t(item.label)}
                </Link>
              </li>
            ))}
          </ul>
          <p className="archive-caption mt-6 text-ivory/60">Social</p>
          <ul className="mt-3 flex flex-wrap gap-3 text-sm">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="ink-link text-ivory/85"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8">
          <p className="max-w-4xl text-xs leading-relaxed text-ivory/75">{t(site.disclaimer)}</p>
          <p className="archive-caption mt-4 text-ivory/50">
            © {new Date().getFullYear()} {site.nameEn}. Privately managed. Not a government website.
          </p>
        </div>
      </div>
    </footer>
  );
}

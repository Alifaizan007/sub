import type { ReactNode } from "react";
import { useLocale } from "@/lib/i18n";
import { ui } from "@/content/site";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function SiteLayout({ children }: { children: ReactNode }) {
  const { t, locale } = useLocale();
  return (
    <div className={locale === "en" ? "font-sans" : "bn-ui"}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:bg-civic focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {t(ui.skip)}
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}

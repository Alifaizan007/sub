import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const LOCALES = ["bn", "en", "hi"] as const;
export type Locale = (typeof LOCALES)[number];

export type LocalizedText = Record<Locale, string>;

export const LOCALE_LABELS: Record<Locale, string> = {
  bn: "বাংলা",
  en: "English",
  hi: "हिन्दी",
};

const STORAGE_KEY = "mc-locale";

type Ctx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (text: LocalizedText | undefined) => string;
};

const LocaleContext = createContext<Ctx | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("bn");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && (LOCALES as readonly string[]).includes(stored)) {
      setLocaleState(stored as Locale);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* storage unavailable — locale stays for this session */
    }
  }, []);

  const t = useCallback(
    (text: LocalizedText | undefined) => (text ? text[locale] || text.en || text.bn : ""),
    [locale],
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
}

/** Font class for the active locale's UI text. */
export function localeFontClass(locale: Locale) {
  return locale === "en" ? "font-sans" : "bn-ui";
}

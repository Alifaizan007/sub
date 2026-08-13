import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { useLocale } from "@/lib/i18n";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(255).optional().or(z.literal("")),
  mobile: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/u, "Enter a 10-digit mobile number")
    .optional()
    .or(z.literal("")),
});

const channels = [
  {
    id: "whatsapp",
    label: { bn: "হোয়াটসঅ্যাপ আপডেট", en: "WhatsApp updates", hi: "व्हाट्सएप अपडेट" },
  },
  { id: "sms", label: { bn: "এসএমএস আপডেট", en: "SMS updates", hi: "एसएमएस अपडेट" } },
  { id: "email", label: { bn: "ইমেল নিউজলেটার", en: "Email newsletter", hi: "ईमेल न्यूज़लेटर" } },
] as const;

export function StayConnected() {
  const { t } = useLocale();
  const [values, setValues] = useState({ name: "", email: "", mobile: "" });
  const [opts, setOpts] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  const anyChannel = channels.some((c) => opts[c.id]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    const next: Record<string, string> = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
    }
    if (!anyChannel)
      next["consent"] = t({
        bn: "অন্তত একটি মাধ্যম বেছে নিন।",
        en: "Choose at least one channel.",
        hi: "कम से कम एक माध्यम चुनें।",
      });
    if ((opts["whatsapp"] || opts["sms"]) && !values.mobile) {
      next["mobile"] = t({
        bn: "মোবাইল নম্বর দিন।",
        en: "Please add a mobile number.",
        hi: "कृपया मोबाइल नंबर दें।",
      });
    }
    if (opts["email"] && !values.email) {
      next["email"] = t({
        bn: "ইমেল ঠিকানা দিন।",
        en: "Please add an email address.",
        hi: "कृपया ईमेल पता दें।",
      });
    }
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    window.setTimeout(() => {
      setBusy(false);
      setDone(true);
      toast.success(
        t({
          bn: "ডেমো সম্পূর্ণ — কোনও তথ্য পাঠানো বা সংরক্ষণ করা হয়নি।",
          en: "Demo complete — nothing was transmitted or stored.",
          hi: "डेमो पूरा हुआ — कोई जानकारी भेजी या संग्रहीत नहीं की गई।",
        }),
      );
    }, 600);
  }

  if (done) {
    return (
      <div className="border border-grass/40 bg-grass/8 p-6">
        <p className="bn-display text-2xl text-grass-deep">
          {t({ bn: "ধন্যবাদ।", en: "Thank you.", hi: "धन्यवाद।" })}
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {t({
            bn: "এটি অপ্ট-ইন অভিজ্ঞতার প্রিভিউ। কোনও তথ্য পাঠানো বা সংরক্ষণ করা হয়নি। প্রোডাকশন ব্যাকএন্ড চালু হলে সম্মতির নিয়ম প্রযোজ্য হবে।",
            en: "This is a preview of the opt-in experience. Nothing was transmitted or stored. Consent rules will apply when the production backend is enabled.",
            hi: "यह ऑप्ट-इन अनुभव का प्रीव्यू है। कोई जानकारी भेजी या संग्रहीत नहीं हुई। प्रोडक्शन बैकएंड चालू होने पर सहमति नियम लागू होंगे।",
          })}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <p className="border border-saffron/30 bg-[#fff8e8] p-3 text-xs text-indigo-ink">
        {t({
          bn: "প্রোটোটাইপ মোড: এই ফর্ম কোনও ব্যক্তিগত তথ্য পাঠায় বা সংরক্ষণ করে না।",
          en: "Prototype mode: this form does not transmit or store personal information.",
          hi: "प्रोटोटाइप मोड: यह फ़ॉर्म व्यक्तिगत जानकारी भेजता या संग्रहीत नहीं करता।",
        })}
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        <Field id="sc-name" label={t({ bn: "নাম", en: "Name", hi: "नाम" })} error={errors["name"]}>
          <input
            id="sc-name"
            value={values.name}
            onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
            maxLength={80}
            className="w-full border border-input bg-background px-3 py-2.5"
            autoComplete="name"
          />
        </Field>
        <Field
          id="sc-email"
          label={t({ bn: "ইমেল (ঐচ্ছিক)", en: "Email (optional)", hi: "ईमेल (वैकल्पिक)" })}
          error={errors["email"]}
        >
          <input
            id="sc-email"
            type="email"
            value={values.email}
            onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
            maxLength={255}
            className="w-full border border-input bg-background px-3 py-2.5"
            autoComplete="email"
          />
        </Field>
        <Field
          id="sc-mobile"
          label={t({ bn: "মোবাইল (ঐচ্ছিক)", en: "Mobile (optional)", hi: "मोबाइल (वैकल्पिक)" })}
          error={errors["mobile"]}
        >
          <input
            id="sc-mobile"
            inputMode="numeric"
            value={values.mobile}
            onChange={(e) =>
              setValues((v) => ({ ...v, mobile: e.target.value.replace(/\D/g, "").slice(0, 10) }))
            }
            className="w-full border border-input bg-background px-3 py-2.5"
            autoComplete="tel-national"
          />
        </Field>
      </div>

      <fieldset>
        <legend className="archive-caption">
          {t({ bn: "আলাদা সম্মতি", en: "Separate consent", hi: "अलग सहमति" })}
        </legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {channels.map((c) => (
            <label
              key={c.id}
              className="flex min-h-11 items-center gap-3 border border-input px-3 text-sm"
            >
              <input
                type="checkbox"
                checked={!!opts[c.id]}
                onChange={(e) => setOpts((o) => ({ ...o, [c.id]: e.target.checked }))}
                className="size-4 accent-[var(--civic-blue)]"
              />
              {t(c.label)}
            </label>
          ))}
        </div>
        {errors["consent"] ? (
          <p className="mt-2 text-sm text-destructive">{errors["consent"]}</p>
        ) : null}
      </fieldset>

      <p className="text-xs text-muted-foreground">
        {t({
          bn: "প্রোডাকশনে কাউকে স্বয়ংক্রিয়ভাবে যুক্ত করা হবে না; স্পষ্ট সম্মতি এবং প্রত্যাহারের সুবিধা আবশ্যক হবে।",
          en: "In production, nobody will be subscribed automatically; explicit consent and an opt-out path will be required.",
          hi: "प्रोडक्शन में किसी को स्वतः सदस्य नहीं बनाया जाएगा; स्पष्ट सहमति और ऑप्ट-आउट व्यवस्था आवश्यक होगी।",
        })}
      </p>

      <div>
        <button
          type="submit"
          disabled={busy}
          className="ink-spread inline-flex min-h-11 items-center bg-civic px-6 text-sm font-semibold text-primary-foreground disabled:opacity-60"
        >
          {busy
            ? t({ bn: "পাঠানো হচ্ছে…", en: "Submitting…", hi: "भेजा जा रहा है…" })
            : t({ bn: "অপ্ট-ইন ডেমো দেখুন", en: "Preview opt-in", hi: "ऑप्ट-इन डेमो देखें" })}
        </button>
      </div>
    </form>
  );
}

export function Field({
  id,
  label,
  error,
  children,
  hint,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
  hint?: string | undefined;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-indigo-ink">
        {label}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint ? <p className="mt-1 text-xs text-muted-foreground">{hint}</p> : null}
      {error ? (
        <p role="alert" className="mt-1 text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

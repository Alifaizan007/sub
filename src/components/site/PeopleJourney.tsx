import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useLocale } from "@/lib/i18n";
import peoplePhoto from "@/assets/subhasis-das-people.jpg";
import tributePhoto from "@/assets/subhasis-das-tribute.jpg";
import portraitPhoto from "@/assets/subhasis-das-portrait.jpg";
import { Reveal, SectionHeading } from "./primitives";

const sources = {
  people: "https://www.instagram.com/p/DYCzaWiklH9/",
  tribute: "https://www.facebook.com/subhasis.das.7/",
  portrait: "https://www.myneta.info/WestBengal2026/candidate.php?candidate_id=879",
};

function SourceLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="archive-caption inline-flex items-center gap-1 text-current opacity-75 transition-opacity hover:opacity-100"
    >
      {children}
      <ArrowUpRight aria-hidden="true" className="size-3" />
    </a>
  );
}

export function PeopleJourney() {
  const { t } = useLocale();
  const reduced = useReducedMotion();

  return (
    <section className="paper relative overflow-hidden border-b border-indigo-ink/15">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1 opacity-85">
        <span className="w-7/12 bg-civic" />
        <span className="w-2/12 bg-background" />
        <span className="w-3/12 bg-grass" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <SectionHeading
          number="০২"
          bengali="মানুষের সঙ্গে পথচলা"
          caption={t({
            bn: "ছবিতে জনসংযোগ",
            en: "Journey with the people",
            hi: "लोगों के साथ सफ़र",
          })}
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.55fr_0.85fr]">
          <Reveal className="group relative min-h-[22rem] overflow-hidden bg-indigo-deep sm:min-h-[34rem]">
            <motion.img
              src={peoplePhoto}
              alt={t({
                bn: "মহেশতলায় মানুষের সঙ্গে হাঁটছেন শুভাশিস দাস",
                en: "Subhasis Das walking with people in Maheshtala",
                hi: "महेशतला में लोगों के साथ चलते शुभाशीष दास",
              })}
              width={607}
              height={341}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-90"
              whileHover={reduced ? undefined : { scale: 1.035 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
            <div className="absolute inset-0 bg-linear-to-t from-indigo-deep via-indigo-deep/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-ivory sm:p-9">
              <p className="section-number text-ivory/60">Field note · Maheshtala</p>
              <h3 className="bn-display mt-2 max-w-2xl text-3xl leading-tight sm:text-5xl">
                মানুষের মাঝে, প্রতিদিন।
              </h3>
              <p className="mt-3 max-w-xl text-sm text-ivory/75">
                {t({
                  bn: "শোনা, বোঝা এবং সঠিক দপ্তরের কাছে মানুষের কথা পৌঁছে দেওয়া—জনসংযোগের প্রতিটি দিনের নথি।",
                  en: "Listening, understanding and carrying local voices to the appropriate authority—an everyday record of public contact.",
                  hi: "सुनना, समझना और लोगों की बात सही विभाग तक पहुँचाना—जनसंपर्क के हर दिन का अभिलेख।",
                })}
              </p>
              <div className="mt-4 text-ivory">
                <SourceLink href={sources.people}>Official AITC post</SourceLink>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            <Reveal className="grid min-h-[15rem] grid-cols-[0.9fr_1.1fr] overflow-hidden border border-indigo-ink/15 bg-background">
              <img
                src={tributePhoto}
                alt={t({
                  bn: "শ্রদ্ধার্ঘ্য নিবেদন করছেন শুভাশিস দাস",
                  en: "Subhasis Das paying tribute",
                  hi: "श्रद्धांजलि अर्पित करते शुभाशीष दास",
                })}
                width={720}
                height={720}
                loading="lazy"
                className="h-full min-h-[15rem] w-full object-cover"
              />
              <div className="flex flex-col justify-end p-5">
                <p className="section-number">Public life</p>
                <h3 className="bn-display mt-2 text-2xl text-indigo-ink">ঐতিহ্যের প্রতি শ্রদ্ধা</h3>
                <p className="mt-2 text-xs text-muted-foreground">
                  {t({
                    bn: "স্মৃতি, সংস্কৃতি ও জনজীবনের বন্ধন।",
                    en: "A bond with memory, culture and public life.",
                    hi: "स्मृति, संस्कृति और सार्वजनिक जीवन का संबंध।",
                  })}
                </p>
                <div className="mt-3 text-civic">
                  <SourceLink href={sources.tribute}>Profile source</SourceLink>
                </div>
              </div>
            </Reveal>

            <Reveal className="relative min-h-[15rem] overflow-hidden bg-blue-wash p-5">
              <div className="grid h-full grid-cols-[1fr_0.82fr] items-end gap-4">
                <div className="relative z-10">
                  <p className="section-number">The representative</p>
                  <h3 className="bn-display mt-2 text-2xl text-indigo-ink">শুভাশিস দাস</h3>
                  <p className="mt-1 text-sm text-indigo-ink/70">
                    {t({ bn: "বিধায়ক · মহেশতলা", en: "MLA · Maheshtala", hi: "विधायक · महेशतला" })}
                  </p>
                  <div className="mt-4 text-civic">
                    <SourceLink href={sources.portrait}>Election profile</SourceLink>
                  </div>
                </div>
                <img
                  src={portraitPhoto}
                  alt={t({
                    bn: "শুভাশিস দাসের প্রতিকৃতি",
                    en: "Portrait of Subhasis Das",
                    hi: "शुभाशीष दास का चित्र",
                  })}
                  width={275}
                  height={348}
                  loading="lazy"
                  className="arch h-52 w-full border border-indigo-ink/20 object-cover object-top shadow-xl shadow-indigo-ink/10"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <p className="mt-5 max-w-3xl text-xs text-muted-foreground">
          {t({
            bn: "প্রকাশের আগে কার্যালয়ের অনুমোদিত উচ্চ-রেজোলিউশনের ছবি দিয়ে এই প্রদর্শনী আপডেট করা উচিত। উৎস-লিঙ্কগুলি স্বচ্ছতার জন্য দেওয়া হয়েছে।",
            en: "Before public launch, replace these with office-approved high-resolution originals. Source links are retained for transparency.",
            hi: "सार्वजनिक लॉन्च से पहले इन्हें कार्यालय द्वारा स्वीकृत उच्च-रिज़ॉल्यूशन मूल चित्रों से बदलें। पारदर्शिता के लिए स्रोत लिंक दिए गए हैं।",
          })}
        </p>
      </div>
    </section>
  );
}

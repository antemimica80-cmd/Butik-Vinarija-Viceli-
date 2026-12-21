import type { Locale } from "@/i18n/routing";
import { familyPage as F } from "@content/family";
import { archiveExhibit as A } from "@content/archive-exhibit";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SuitcaseOpen } from "./SuitcaseOpen";

/**
 * From Our Family Archives — a small private museum (owner, 21 Dec 2026: trial version approved).
 * The suitcase opens on scroll, then the documents in chronological order with museum labels.
 */
export function ArchiveExhibit({ locale }: { locale: Locale }) {
  const l = (x: { en: string; hr: string }) => x[locale];
  let n = 0;

  return (
    <section
      id="archive"
      data-nav-tone="dark"
      aria-labelledby="archive-title"
      className="surface-shade grain scroll-mt-[var(--nav-h)] overflow-x-clip"
    >
      {/* ── Opening ── */}
      <div className="container-x pt-24 pb-10 md:pt-36">
        <Reveal className="max-w-4xl">
          <p className="label text-sun">{l(A.eyebrow)}</p>
          <h2
            id="archive-title"
            lang="en"
            className="mt-6 text-[clamp(2.75rem,1.2rem+6vw,7rem)] leading-[0.95] font-light tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {l(A.title)}
          </h2>
          {locale === "hr" && (
            <p className="mt-4 text-lede text-bone/55 italic">{A.titleHr}</p>
          )}
          {F.archive.intro.map((p, i) => (
            <p key={i} className="mt-8 max-w-2xl text-lede text-bone/75">
              {l(p)}
            </p>
          ))}
        </Reveal>
      </div>

      {/* ── The suitcase opens ── */}
      <SuitcaseOpen
        closed={
          <ImageSlot
            id="archive-suitcase"
            fill
            sizes="(min-width: 768px) 45vw, 80vw"
          />
        }
        open={
          <ImageSlot
            id="archive-suitcase-open"
            fill
            sizes="(min-width: 768px) 45vw, 80vw"
          />
        }
        caption={l(A.suitcaseCaption)}
        hint={l(A.scrollHint)}
      />

      {/* ── The exhibition, in chronological order ── */}
      {A.chapters.map((ch) => (
        <section
          key={ch.year}
          aria-labelledby={`y-${ch.year}`}
          className="border-t border-bone/10 py-20 md:py-32"
        >
          <div className="container-x">
            <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:gap-10">
              <h3
                id={`y-${ch.year}`}
                className="text-[clamp(5.5rem,3rem+12vw,14rem)] leading-[0.8] font-extralight tracking-[-0.04em] text-sun-pale/90"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {ch.year}
              </h3>
              <p className="font-mono text-xs tracking-[0.2em] text-bone/60 uppercase md:pb-4">
                {l(ch.era)}
              </p>
            </Reveal>

            <ol className="mt-16 space-y-24 md:mt-24 md:space-y-36">
              {ch.exhibits.map((ex) => {
                const flip = n++ % 2 === 1;
                return (
                  <li
                    key={ex.slot}
                    className="grid items-center gap-10 md:grid-cols-12 md:gap-16"
                  >
                    <Reveal
                      className={`md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}
                    >
                      <figure className="bg-[#1c1a17] p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] ring-1 ring-bone/10 md:p-4">
                        <ImageSlot
                          id={ex.slot}
                          zoom="archive-exhibit"
                          caption={l(ex.zoomCaption)}
                          ratio="3/4"
                          sizes="(min-width: 768px) 45vw, 92vw"
                        />
                      </figure>
                    </Reveal>
                    <Reveal
                      delay={150}
                      className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}
                    >
                      <dl className="space-y-6">
                        {ex.terms.map((t) => (
                          <div
                            key={t.original}
                            className="border-l border-sun/50 pl-5"
                          >
                            <dt
                              lang="hr"
                              className="font-mono text-sm tracking-[0.12em] text-sun uppercase md:text-base"
                            >
                              {t.original}
                            </dt>
                            {t.meaning[locale] !== t.original && (
                              <dd className="mt-1 text-bone/60 italic">
                                {l(t.meaning)}
                              </dd>
                            )}
                          </div>
                        ))}
                      </dl>
                      <p className="mt-8 text-lede text-bone/80">
                        {l(ex.text)}
                      </p>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      ))}

      {/* ── Closing ── */}
      <div className="border-t border-bone/10 py-28 text-center md:py-40">
        <Reveal className="container-x">
          <p
            lang="en"
            className="mx-auto max-w-5xl text-[clamp(2.25rem,1rem+5.5vw,6.5rem)] leading-[1] font-light tracking-[-0.02em]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="block">Generations change.</span>
            <span className="block text-sun-pale italic">
              The land remains.
            </span>
          </p>
          {locale === "hr" && (
            <p className="mt-8 text-lede text-bone/60 italic">
              {F.archive.closingHr}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

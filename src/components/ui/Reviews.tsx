import type { Locale } from '@/i18n/routing';
import { testimonials, reviewsCopy as R } from '@content/testimonials';
import { site } from '@content/site';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRight } from '@/components/ui/icons';

type Tone = 'light' | 'dark';

/**
 * Guest reviews from Google: an editorial row of quotes. Swipeable sideways on phones
 * (scroll-snap, no script; no vertical scroll or bounce inside the row), three columns from md up.
 */
export function Reviews({ locale, tone = 'light', paper = 'limestone', limit }: { locale: Locale; tone?: Tone; paper?: 'limestone' | 'sun'; limit?: number }) {
  const l = (x: { en: string; hr: string }) => x[locale];
  const dark = tone === 'dark';
  const list = limit ? testimonials.slice(0, limit) : testimonials;
  const accent = dark ? 'text-sun' : 'text-sun-deep';
  const soft = dark ? 'text-bone/60' : 'text-ink-soft';
  const rule = dark ? 'border-bone/15' : 'border-basalt/15';

  return (
    <section className={`${dark ? 'surface-cellar text-bone' : `surface-${paper}`} grain overflow-hidden py-20 md:py-28`} aria-labelledby="reviews-title">
      <div className="container-x">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className={`label ${accent}`}>{l(R.eyebrow)}</p>
            <h2 id="reviews-title" className="mt-6 text-display-m font-light">
              {l(R.title)}
            </h2>
          </div>
          <p className={`flex items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase ${soft}`}>
            <span className={`text-base tracking-[0.2em] ${accent}`} aria-hidden="true">
              ★★★★★
            </span>
            {l(R.stars)}
          </p>
        </Reveal>

        <Reveal>
        <ul
          tabIndex={0}
          aria-label={l(R.title)}
          className={`mt-12 focus-visible:outline-2 focus-visible:outline-offset-4 flex snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-hidden overscroll-x-contain [touch-action:pan-x_pan-y] pb-4 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-0 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden border-t ${rule}`}
        >
          {list.map((r) => (
            <li
              key={r.author}
              className={`flex w-[84%] shrink-0 snap-start flex-col justify-between gap-8 pt-8 md:w-auto md:border-b md:py-12 ${rule} md:pr-10 md:[&:not(:nth-child(3n+1))]:border-l md:[&:not(:nth-child(3n+1))]:pl-10`}
            >
              <figure>
                <span className={`block h-8 font-light text-display-m leading-[0.9] ${accent}`} aria-hidden="true">
                  “
                </span>
                <blockquote className="text-lede font-light" lang={locale === 'hr' ? 'hr' : 'en'}>
                  {locale === 'hr' ? r.quoteHr : r.quote}
                </blockquote>
                <figcaption className={`mt-6 font-mono text-xs tracking-[0.14em] uppercase ${soft}`}>
                  {r.author} · {r.platform}
                  {locale === 'hr' && <span className="mt-1 block normal-case tracking-normal italic">{l(R.translated)}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        </Reveal>

        <Reveal className="mt-10">
          <a href={site.tasting.reviewsUrl} target="_blank" rel="noopener noreferrer" className={`btn-link ${dark ? 'text-bone' : ''}`}>
            {l(R.more)} <ArrowRight size={14} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

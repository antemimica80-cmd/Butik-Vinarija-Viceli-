import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { familyPage as F } from '@content/family';
import { historyClaims } from '@content/history-claims';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { Filmstrip } from '@/components/ui/Filmstrip';
import { ArrowRight } from '@/components/ui/icons';
import { alternates } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/family'>): Promise<Metadata> {
  const { locale } = await params;
  const l = (x: { en: string; hr: string }) => x[locale as Locale];
  return { title: `${l(F.hero.title)} — ${l(F.hero.eyebrow)}`.replace('. —', ' —'), description: l(F.meta.description), alternates: alternates(locale as Locale, '/family') };
}

export default async function FamilyPage({ params }: PageProps<'/[locale]/family'>) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const l = (x: { en: string; hr: string }) => x[locale];

  return (
    <>
      {/* ── Hero ── */}
      <section data-nav-tone="dark" className="surface-shade grain pt-[calc(var(--nav-h)+4rem)] pb-16 md:pt-[calc(var(--nav-h)+7rem)] md:pb-28">
        <div className="container-x">
          <Reveal immediate>
            <p className="label text-sun">{l(F.hero.eyebrow)}</p>
            <h1 className="mt-10 pt-[0.12em] text-[clamp(3.25rem,1rem+12vw,12rem)] leading-[0.85] font-light tracking-[-0.03em]">{l(F.hero.title)}</h1>
            <p className="mt-10 max-w-2xl text-display-s font-light text-bone/80 italic">{l(F.hero.lede)}</p>
          </Reveal>
        </div>
      </section>

      {/* ── Mateo ── */}
      <section className="surface-sun grain py-24 md:py-36">
        <div className="container-x grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <ImageSlot id="mateo-portrait" zoom="family" priority sizes="(min-width: 1024px) 40vw, 100vw" />
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="label text-sun-deep">{l(F.mateo.label)}</p>
              <h2 className="mt-5 text-display-l font-light">{F.mateo.name}</h2>
              <p className="mt-8 text-lede text-ink-soft">{l(F.mateo.body)}</p>
            </Reveal>
            <Reveal delay={150}>
              <figure className="mt-12 border-l-2 border-sun pl-6">
                <blockquote className={`text-display-s font-light italic ${F.mateo.quotePlaceholder ? 'text-ink-soft' : ''}`}>
                  <p>“{l(F.mateo.quote)}”</p>
                </blockquote>
                <figcaption className="label mt-4 text-ink-soft">
                  {F.mateo.name}
                  {F.mateo.quotePlaceholder ? ` · ${locale === 'hr' ? 'rezervirano mjesto' : 'placeholder'}` : ` · ${F.mateo.quoteSource}`}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="surface-limestone grain py-24 md:py-36">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+3rem)]">
              <p className="label text-sun-deep">{l(F.timeline.label)}</p>
              <h2 className="mt-5 text-display-l font-light">{l(F.timeline.title)}</h2>
              <figure className="mt-10 max-w-sm">
                <ImageSlot id="dingac-1957" zoom="family" sizes="(min-width: 1024px) 30vw, 90vw" />
                <figcaption className="mt-3">
                  <span className="label block text-sun-deep">{F.cta.archiveCaption.title}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{F.cta.archiveCaption[locale]}</span>
                </figcaption>
              </figure>
            </div>
          </Reveal>
          <ol className="relative border-l border-basalt/20 lg:col-span-7 lg:col-start-6">
            {F.timeline.beats.map((b, i) => {
              const claim = 'claim' in b ? historyClaims[b.claim] : null;
              const story = 'claim' in b ? null : b;
              const c = claim as { year: string; yearHr?: string } | null;
              const year = c ? (locale === 'hr' && c.yearHr ? c.yearHr : c.year) : l(story!.year);
              const title = story ? l(story.title) : null;
              const text = claim ? l(claim.text) : l(story!.text);
              const placeholder = Boolean(story?.placeholder);
              return (
                <Reveal as="li" key={i} delay={i * 80} className="relative pb-16 pl-8 last:pb-0 md:pl-12">
                  <span aria-hidden className="absolute top-3 -left-[5px] size-[9px] rounded-full bg-plavac ring-4 ring-limestone" />
                  <p className={`font-mono text-sm ${placeholder ? 'text-ink-soft' : 'text-sun-deep'}`}>{year}</p>
                  {title && <h3 className="mt-3 text-display-s font-light">{title}</h3>}
                  <p className={`mt-3 max-w-xl ${title ? 'text-ink-soft' : 'text-display-s font-light'}`}>{text}</p>
                  {b.slot && (
                    <div className="mt-6 w-40 md:w-48">
                      <ImageSlot id={b.slot} zoom="archive-timeline" ratio="3/4" sizes="12rem" />
                    </div>
                  )}
                  {claim && !claim.verified && (
                    <p className="mt-2 font-mono text-xs text-ink-soft">{locale === 'hr' ? 'Izvor će biti dodan' : 'Source to be added'}</p>
                  )}
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── Heritage: the great-grandfather's business card ── */}
      <section className="surface-sun grain py-24 md:py-36" aria-labelledby="heritage-title">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <figure>
              <ImageSlot id="business-card-mato" zoom="heritage" sizes="(min-width: 1024px) 45vw, 100vw" />
              <figcaption className="mt-4 font-mono text-xs tracking-[0.14em] text-ink-soft uppercase">
                {F.heritage.card.join(' · ')}
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
            <p className="label text-sun-deep">{l(F.heritage.label)}</p>
            <h2 id="heritage-title" className="mt-5 text-display-m font-light">
              {l(F.heritage.title)}
            </h2>
            {F.heritage.body.map((p, i) => (
              <p key={i} className="mt-6 text-lede text-ink-soft">
                {l(p)}
              </p>
            ))}
            <p className="mt-8 text-display-s font-light italic">{F.heritage.signature}</p>
          </Reveal>
        </div>
      </section>

      {/* ── From Our Family Archives (owner, 21 Dec 2026) ── */}
      <section className="surface-shade grain overflow-hidden py-24 md:py-36" aria-labelledby="archive-title">
        <div className="container-x">
          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <ImageSlot id="archive-suitcase" zoom="archive" sizes="(min-width: 1024px) 45vw, 100vw" />
            </Reveal>
            <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
              <p className="label text-sun">{l(F.archive.label)}</p>
              <h2 id="archive-title" className="mt-5 text-display-l font-light">
                {l(F.archive.title)}
              </h2>
              {F.archive.intro.map((p, i) => (
                <p key={i} className="mt-6 text-lede text-bone/75">
                  {l(p)}
                </p>
              ))}
              <div className="mt-10 w-2/3 max-w-xs">
                <ImageSlot id="archive-suitcase-open" zoom="archive" sizes="(min-width: 1024px) 20vw, 60vw" />
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-20 md:mt-28">
            <p className="label mb-6 text-bone/55">{l(F.archive.hint)}</p>
            <Filmstrip label={l(F.archive.title)} prev={locale === 'hr' ? 'Prethodni' : 'Previous'} next={locale === 'hr' ? 'Sljedeći' : 'Next'}>
              {F.archive.items.map((it) => (
                <figure key={it.slot}>
                  <ImageSlot id={it.slot} zoom="archive" ratio="3/4" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 44vw, 78vw" />
                  <figcaption className="mt-4">
                    <span className="block font-mono text-sm text-sun">{l(it.year)}</span>
                    <span className="mt-1 block text-sm text-bone/70">{l(it.caption)}</span>
                  </figcaption>
                </figure>
              ))}
            </Filmstrip>
          </Reveal>

          <Reveal className="mt-24 border-t border-bone/15 pt-20 text-center md:mt-32 md:pt-28">
            <p lang="en" className="mx-auto max-w-5xl text-[clamp(2.25rem,1rem+5.5vw,6.5rem)] leading-[1] font-light tracking-[-0.02em]" style={{ fontFamily: 'var(--font-display)' }}>
              {F.archive.closing.split('. ').map((part, i, all) => (
                <span key={i} className={`block ${i === 1 ? 'text-sun-pale italic' : ''}`}>
                  {part}
                  {i < all.length - 1 ? '.' : ''}
                </span>
              ))}
            </p>
            {locale === 'hr' && <p className="mt-8 text-lede text-bone/60 italic">{F.archive.closingHr}</p>}
          </Reveal>
        </div>
      </section>

      {/* ── Philosophy ── */}
      <section id="farming" className="surface-shade grain scroll-mt-[var(--nav-h)] py-24 md:py-36">
        <div className="container-x">
          <Reveal>
            <p className="label text-sun">{l(F.philosophy.label)}</p>
            <h2 className="mt-5 max-w-3xl text-display-l font-light">{l(F.philosophy.title)}</h2>
          </Reveal>
          <ol className="mt-16 grid gap-px bg-bone/10 sm:grid-cols-2 lg:grid-cols-4">
            {F.philosophy.rules.map((r, i) => (
              <Reveal as="li" key={r.name.en} delay={i * 120} className="bg-basalt p-6 md:p-8">
                <p className="font-mono text-sm text-sun">0{i + 1}</p>
                <h3 className="mt-8 text-display-s font-light">{l(r.name)}</h3>
                <p className="mt-4 text-bone/70">{l(r.text)}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-16">
            <ImageSlot id="vines-to-sea" zoom="family" ratio="16/9" sizes="100vw" />
          </Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="surface-plavac grain py-24 md:py-36">
        <div className="container-x flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <Reveal>
            <h2 className="text-display-xl font-light">{l(F.cta.title)}</h2>
            <p className="mt-6 max-w-xl text-lede text-bone/80">{l(F.cta.body)}</p>
            <ul className="mt-8 space-y-2">
              {F.cta.keys.map((k) => (
                <li key={k.en} className="label text-sun-pale">
                  {l(k)}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150} className="flex flex-col gap-3 sm:flex-row">
            <Link href={{ pathname: '/experience/[slug]', params: { slug: 'vineyard-table' }, hash: 'book' }} className="btn btn-sun">
              {l(F.cta.book)} <ArrowRight size={16} />
            </Link>
            <Link href="/experience" className="btn btn-ghost">
              {l(F.cta.all)}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { experiencePage as P, faq } from '@content/booking';
import { experiences } from '@content/experiences';
import { site } from '@content/site';
import { experienceQuote, fiftyBest, pressCopy } from '@content/press';
import type { ImageSlotId } from '@content/image-slots';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { MapBlock } from '@/components/ui/MapBlock';
import { Reviews } from '@/components/ui/Reviews';
import { HelicopterArrival } from '@/components/experience/HelicopterArrival';
import { ExperienceFilm } from '@/components/experience/ExperienceFilm';
import { ArrowRight } from '@/components/ui/icons';
import { TradeForm } from '@/components/booking/TradeForm';
import { Compare, duration, signatureTier } from '@/components/experience/parts';
import { formatEur } from '@/lib/format';
import { absolute, alternates, jsonLd, siteUrl } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/experience'>): Promise<Metadata> {
  const { locale } = await params;
  const l = (x: { en: string; hr: string }) => x[locale as Locale];
  return {
    title: l(P.title),
    description: l(P.heroLede),
    alternates: alternates(locale as Locale, '/experience'),
  };
}

export default async function ExperiencePage({ params }: PageProps<'/[locale]/experience'>) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const l = <T,>(x: { en: T; hr: T }) => x[locale];

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq
      .filter((f) => !l(f.a).startsWith('TODO'))
      .map((f) => ({ '@type': 'Question', name: l(f.q), acceptedAnswer: { '@type': 'Answer', text: l(f.a) } })),
  };

  const faqOrder = ['Can we bring children?', 'Dietary requirements', 'Getting here', 'Cancellation'];
  const faqOrdered = [...faq].sort((a, b) => (faqOrder.indexOf(a.q.en) + 1 || 99) - (faqOrder.indexOf(b.q.en) + 1 || 99));
  const signature = experiences.length > 1 ? experiences.find((e) => e.tier === signatureTier) : undefined;
  const first = experiences.find((e) => e !== signature);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqLd)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          '@context': 'https://schema.org',
          '@type': 'TouristAttraction',
          name: locale === 'hr' ? `Degustacija vina — ${site.nameHr}` : `Wine tasting — ${site.nameEn}`,
          description: l(P.heroLede),
          url: absolute(locale, '/experience'),
          touristType: ['Wine lovers', 'Visitors to Dubrovnik and Pelješac'],
          isAccessibleForFree: false,
          image: `${siteUrl}/media/terrace-sea-view.jpg`,
          address: { '@type': 'PostalAddress', streetAddress: site.tasting.name, addressLocality: 'Dingač, Pelješac', addressCountry: 'HR' },
          geo: { '@type': 'GeoCoordinates', latitude: site.tasting.geo.lat, longitude: site.tasting.geo.lng },
          hasMap: site.tasting.reviewsUrl,
          provider: { '@id': `${siteUrl}/#winery` },
          makesOffer: experiences
            .filter((e) => typeof e.pricePerPerson === 'number')
            .map((e) => ({ '@type': 'Offer', name: e.name, description: l(e.tagline), price: e.pricePerPerson, priceCurrency: 'EUR', url: absolute(locale, { pathname: '/experience/[slug]', params: { slug: e.slug } }) })),
        })}
      />

      {/* ── Cinematic hero ── */}
      <section data-nav-tone="dark" className="surface-shade relative flex min-h-[58svh] md:min-h-[64svh] items-end overflow-hidden">
        <ImageSlot id="experience-hero" fill priority labelTop sizes="100vw" position="object-[30%_0%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-basalt via-basalt/35 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-basalt/70 to-transparent md:h-56" />
        <div className="container-x relative pt-[var(--nav-h)] pb-12 md:pb-16">
          <p className="label gate-in text-sun-pale">{l(P.eyebrow)}</p>
          <h1 className="gate-in mt-6 text-[clamp(3.25rem,1.5rem+7.5vw,9.5rem)] leading-[0.9] font-light tracking-[-0.02em] uppercase">
            <span className="block">{l(P.heroTitle)[0]}</span>
            <span className="block text-[0.62em] tracking-[0] normal-case italic">{l(P.heroTitle)[1]}</span>
          </h1>
          <p className="gate-in mt-10 max-w-md text-lede text-bone/85">{l(P.heroLede)}</p>
        </div>
      </section>

      {/* ── The World's 50 Best: 50 Best Discovery (owner, 22 Dec 2026) ── */}
      <section className="surface-limestone grain border-b border-basalt/10 py-10 md:py-14" aria-labelledby="fiftybest-title">
        <Reveal className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-12">
          <div className="flex items-start gap-5 md:gap-7">
            <span aria-hidden className="mt-1 grid size-16 shrink-0 place-items-center rounded-full border border-sun-deep/60 text-center font-mono text-[10px] leading-tight tracking-[0.12em] text-sun-deep uppercase md:size-20 md:text-[11px]">
              50
              <br />
              Best
            </span>
            <div>
              <p className="font-mono text-xs tracking-[0.18em] text-sun-deep uppercase">
                {fiftyBest.label} · {fiftyBest.source}
              </p>
              <h2 id="fiftybest-title" lang={locale === 'hr' ? 'hr' : 'en'} className="mt-3 text-display-s font-light md:text-display-m">
                {l(fiftyBest.title)}
              </h2>
              <p className="mt-2 max-w-2xl text-ink-soft">{l(fiftyBest.text)}</p>
            </div>
          </div>
          <a href={fiftyBest.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost shrink-0 self-start md:self-center">
            {l(fiftyBest.link)} ↗
          </a>
        </Reveal>
      </section>

      {/* ── The tastings at a glance: tap one for its page ── */}
      <section id="tastings" className="surface-sun grain scroll-mt-[var(--nav-h)] py-14 md:py-24" aria-labelledby="tastings-title">
        <div className="container-x">
          <h2 id="tastings-title" className="label text-sun-deep">
            {l(P.choose)}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
            {experiences.map((e) => {
              const dark = e === signature;
              const href = { pathname: '/experience/[slug]', params: { slug: e.slug } } as const;
              return (
                <Reveal as="li" key={e.slug} className={`flex flex-col ${dark ? 'surface-cellar text-bone' : 'bg-limestone ring-1 ring-basalt/10'}`}>
                  <Link href={href} className="group grid flex-1 grid-cols-[6.5rem_1fr] gap-4 p-4 sm:grid-cols-[9rem_1fr] sm:gap-6 sm:p-6">
                    <div className="self-start overflow-hidden">
                      <div className="transition-transform duration-700 group-hover:scale-[1.04]">
                        <ImageSlot id={e.imageSlot as ImageSlotId} ratio="1/1" compact sizes="(min-width: 640px) 144px, 104px" />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className={`font-mono text-xs ${dark ? 'text-sun' : 'text-sun-deep'}`}>{['I', 'II', 'III'][e.tier - 1]}</p>
                      <h3 className="mt-1 text-[1.6rem] leading-tight font-light sm:text-display-s" style={{ fontFamily: 'var(--font-display)' }}>
                        {e.name}
                      </h3>
                      <p className={`mt-2 text-[0.95rem] leading-snug italic ${dark ? 'text-bone/75' : 'text-ink-soft'}`} style={{ fontFamily: 'var(--font-display)' }}>
                        {l(e.tagline)}
                      </p>
                      <p className={`mt-3 text-sm ${dark ? 'text-bone' : 'text-basalt'}`}>
                        <span className="font-medium">{typeof e.pricePerPerson === 'number' ? formatEur(e.pricePerPerson, locale) : 'TBD'}</span> {l(P.perPerson)} · {duration(e.durationMinutes, locale)} ·{' '}
                        {e.winesIncluded} {l(P.metaWines)}
                      </p>
                      <span className={`btn-link mt-4 text-sm ${dark ? 'text-bone' : ''}`}>
                        {l(P.details)} <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                  <Link href={{ ...href, hash: 'book' }} className={`btn m-4 mt-0 sm:m-6 sm:mt-0 ${dark ? 'btn-sun' : 'btn-primary'}`}>
                    {l(P.bookShort)} <ArrowRight size={16} />
                  </Link>
                </Reveal>
              );
            })}
          </ul>
          <Reveal className="mt-14 md:mt-20">
            <p className="mx-auto max-w-3xl text-center text-display-s font-light text-ink-soft">{l(P.lede)}</p>
          </Reveal>
        </div>
      </section>

      {/* ── Press: The Boston Globe on the tasting (owner, 21 Dec 2026) ── */}
      <section className="surface-shade grain py-20 md:py-28" aria-label={l(pressCopy.eyebrow)}>
        <Reveal className="container-x text-center">
          <p className="label text-sun-pale">{l(pressCopy.eyebrow)}</p>
          <figure className="mx-auto mt-8 max-w-4xl">
            <blockquote className="text-[clamp(2rem,1rem+4vw,4.5rem)] leading-[1.05] font-light italic">
              <p lang="en">“{experienceQuote.quote.replace(/-/g, '\u2011')}”</p>
            </blockquote>
            <figcaption className="label mt-8 text-bone/70">
              {experienceQuote.author} · {experienceQuote.role}
            </figcaption>
          </figure>
          {experienceQuote.url && (
            <a href={experienceQuote.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm text-sun-pale underline underline-offset-4 hover:text-bone">
              {l(pressCopy.readArticle)} ↗
            </a>
          )}
        </Reveal>
      </section>

      {/* ── Guests at the estate: people, not only landscapes ── */}
      <section className="surface-limestone grain py-16 md:py-24" aria-labelledby="moments-title">
        <div className="container-x">
          <Reveal>
            <p className="label text-sun-deep">{l(P.moments.eyebrow)}</p>
            <h2 id="moments-title" className="mt-4 text-display-m font-light">
              {l(P.moments.title)}
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12 md:gap-6">
            <div className="col-span-2 md:col-span-8">
              <ImageSlot id="guests-long-table" zoom="moments" ratio="3/2" sizes="(min-width: 768px) 66vw, 100vw" />
            </div>
            <div className="col-span-1 md:col-span-4">
              <ImageSlot id="guests-three-toast" zoom="moments" ratio="3/4" sizes="(min-width: 768px) 33vw, 50vw" />
            </div>
            <div className="col-span-1 md:col-span-4">
              <ImageSlot id="guests-couple-toast" zoom="moments" ratio="3/4" sizes="(min-width: 768px) 33vw, 50vw" />
            </div>
            <div className="col-span-2 md:col-span-8">
              <ImageSlot id="guests-group" zoom="moments" ratio="3/2" sizes="(min-width: 768px) 66vw, 100vw" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Short films from the estate (owner's Dingač album, 21 Dec 2026) ── */}
      <ExperienceFilm locale={locale} />

      {/* ── Compare: why the Vineyard Table costs more ── */}
      {signature && first && <Compare a={first} b={signature} locale={locale} />}
      {experiences.some((e) => e.proposalValues) && <p className="surface-sun container-x py-4 text-center text-xs text-ink-soft">{l(P.proposal)}</p>}

      {/* ── Helicopter arrivals: cinematic aerial film ── */}
      <HelicopterArrival locale={locale} />

      {/* ── Guests: Google reviews ── */}
      <Reviews locale={locale} tone="dark" />

      {/* ── Where: travel editorial ── */}
      <section aria-labelledby="where-title">
        <div data-nav-tone="dark" className="surface-shade relative flex min-h-[70svh] items-end overflow-hidden">
          <ImageSlot id="experience-deck" fill sizes="100vw" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-basalt/90 via-basalt/30 to-transparent" />
          <div className="container-x relative py-16 md:py-24">
            <Reveal>
              <p className="label text-sun-pale">{l(P.where.eyebrow)}</p>
              <h2 id="where-title" className="mt-6 text-display-l font-light">
                <span className="block">{l(P.whereOverlay)[0]}</span>
                <span className="block text-bone/85 italic">{l(P.whereOverlay)[1]}</span>
              </h2>
            </Reveal>
          </div>
        </div>
        <div className="surface-sun grain py-20 md:py-28">
          <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <ul className="border-t border-basalt/20" aria-label={l(P.where.eyebrow)}>
                {P.route.map((stop) => (
                  <li key={stop.name.en} className="flex items-baseline justify-between gap-4 border-b border-basalt/20 py-5">
                    <span className="text-display-s font-light">{l(stop.name)}</span>
                    <span className="font-mono text-sm text-ink-soft">{l(stop.time)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-10 text-display-s font-light">{site.tasting.name}</p>
              <p className="mt-1 text-ink-soft">{site.tasting.place[locale]}</p>
              <p className="mt-4 text-ink-soft">{l(P.where.location)}</p>
            </div>
            <div className="lg:col-span-7">
              <MapBlock locale={locale} />
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ: light accordion ── */}
      <section className="surface-limestone grain py-20 md:py-28" aria-labelledby="faq-title">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 id="faq-title" className="text-display-s font-light lg:col-span-4">
            {l(P.faqTitle)}
          </h2>
          <div className="lg:col-span-7 lg:col-start-6">
            {faqOrdered.map((f) => (
              <details key={f.q.en} className="group border-b border-basalt/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                  <span>{l(f.q)}</span>
                  <span aria-hidden className="font-mono text-lg text-sun-deep transition-transform duration-500 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-ink-soft">{l(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trade: slim banner ── */}
      <section className="surface-shade" aria-labelledby="trade-title">
        <details className="group container-x">
          <summary className="flex cursor-pointer list-none flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between [&::-webkit-details-marker]:hidden">
            <span>
              <span id="trade-title" className="label block text-sun">
                {l(P.tradeBanner.label)}
              </span>
              <span className="mt-2 block text-bone/75">{l(P.tradeBanner.text)}</span>
            </span>
            <span className="btn-link shrink-0 self-start text-bone sm:self-auto">
              {l(P.tradeBanner.cta)} <ArrowRight size={14} />
            </span>
          </summary>
          <div className="grid grid-cols-1 gap-10 border-t border-bone/15 py-12 lg:grid-cols-12 lg:gap-16">
            <p className="text-bone/75 lg:col-span-4">{l(P.trade.body)}</p>
            <div className="lg:col-span-8">
              <TradeForm locale={locale} />
            </div>
          </div>
        </details>
      </section>
    </>
  );
}

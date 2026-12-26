import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { experiencePage as P } from '@content/booking';
import { experiences } from '@content/experiences';
import { availability } from '@content/availability';
import type { ImageSlotId } from '@content/image-slots';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reviews } from '@/components/ui/Reviews';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRight } from '@/components/ui/icons';
import { BookingWidget } from '@/components/booking/BookingWidget';
import { Details, Gallery, Price, duration, metaLine, signatureTier, toWidget } from '@/components/experience/parts';
import { todayIn } from '@/lib/booking/time';
import { stripeEnabled } from '@/lib/stripe';
import { absolute, alternates, jsonLd, siteUrl } from '@/lib/seo';
import { formatEur } from '@/lib/format';
import { mediaUrl } from '@/lib/static';
import { site } from '@content/site';
import { experienceSeo } from '@content/seo';

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => experiences.map((e) => ({ locale, slug: e.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/experience/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  const e = experiences.find((x) => x.slug === slug);
  if (!e) return {};
  const l = (x: { en: string; hr: string }) => x[locale as Locale];
  return {
    title: { absolute: l(experienceSeo[slug].title) },
    description: l(experienceSeo[slug].description),
    alternates: alternates(locale as Locale, { pathname: '/experience/[slug]', params: { slug } }),
  };
}

export default async function TastingPage({ params }: PageProps<'/[locale]/experience/[slug]'>) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const e = experiences.find((x) => x.slug === slug);
  if (!e) notFound();
  const l = <T,>(x: { en: T; hr: T }) => x[locale];
  const dark = e.tier === signatureTier && experiences.length > 1;
  const other = experiences.find((x) => x.slug !== e.slug);
  const url = absolute(locale, { pathname: '/experience/[slug]', params: { slug } });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: e.name,
          description: l(e.description),
          url,
          image: `${siteUrl}/media/vidikovac-deck.jpg`,
          offers: typeof e.pricePerPerson === 'number' ? { '@type': 'Offer', price: e.pricePerPerson, priceCurrency: 'EUR', url } : undefined,
          provider: { '@id': `${siteUrl}/#winery` },
        })}
      />

      {/* ── Hero ── */}
      <section data-nav-tone="dark" className="surface-shade relative flex min-h-[62svh] items-end overflow-hidden md:min-h-[70svh]">
        <ImageSlot id={e.imageSlot as ImageSlotId} fill priority sizes="100vw" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-basalt via-basalt/35 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-basalt/70 to-transparent md:h-56" />
        <div aria-hidden className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-basalt/55 via-basalt/20 to-transparent md:w-3/4" />
        <div className="container-x relative pt-[var(--nav-h)] pb-12 md:pb-16">
          <Link href="/experience" className="btn-link gate-in text-sm text-bone/80">
            ← {l(P.choose)}
          </Link>
          <p className="label gate-in mt-8 text-sun-pale">
            <span className="font-mono tracking-normal">{['I', 'II', 'III'][e.tier - 1]}</span> — {metaLine(e, locale)}
          </p>
          <h1 className="gate-in mt-4 text-display-l font-light">{e.name}</h1>
          <p className="gate-in mt-4 max-w-xl text-display-s font-light text-bone/85 italic">{l(e.tagline)}</p>
          <div className="gate-in mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Price e={e} locale={locale} dark />
            <a href="#book" className="btn btn-sun">
              {l(P.bookShort)} <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ── What it is: description, menu, what is included ── */}
      <section className={`${dark ? 'surface-cellar text-bone' : 'surface-sun'} grain py-20 md:py-28`}>
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <p className={`text-lede ${dark ? 'text-bone/85' : 'text-ink-soft'}`}>{l(e.description)}</p>
            <h2 className={`label mt-12 ${dark ? 'text-sun' : 'text-sun-deep'}`}>{l(P.includes)}</h2>
            <ul className={`mt-4 space-y-2 ${dark ? 'text-bone/85' : ''}`}>
              {e.includes.map((x) => (
                <li key={x.en} className="flex gap-3">
                  <span aria-hidden className={dark ? 'text-sun' : 'text-sun-deep'}>
                    —
                  </span>
                  {l(x)}
                </li>
              ))}
            </ul>
            <p className={`mt-10 text-sm ${dark ? 'text-bone/70' : 'text-ink-soft'}`}>
              {l(P.shipHome)}{' '}
              <a href={mediaUrl(site.exportShop.flyer)} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                {l(P.shipHomeLink)}
              </a>
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6">
            <Details e={e} locale={locale} dark={dark} />
          </Reveal>
        </div>
        {e.gallery && (
          <div className="container-x mt-16">
            <Gallery ids={e.gallery} cols={e.gallery.length > 3 ? 'wide' : 3} />
          </div>
        )}
      </section>

      {/* ── Guests: Google reviews ── */}
      <Reviews locale={locale} tone={dark ? 'light' : 'dark'} paper="sun" limit={3} />

      {/* ── Booking ── */}
      <section id="book" className="surface-limestone grain scroll-mt-[var(--nav-h)] py-20 md:py-28" aria-labelledby="book-title">
        <div className="container-x">
          <p className="label text-sun-deep">{l(P.bookingEyebrow)}</p>
          <h2 id="book-title" className="mt-4 mb-10 max-w-3xl text-display-m font-light">
            {l(P.bookingTitle)}
          </h2>
          <BookingWidget locale={locale} experiences={experiences.map((x) => toWidget(x, locale))} initial={e.slug} today={todayIn(availability.timezone)} demo={!stripeEnabled()} />
          {e.proposalValues && <p className="mt-10 text-xs text-ink-soft">{l(P.proposal)}</p>}
        </div>
      </section>

      {/* ── The other tasting ── */}
      {other && (
        <section className="surface-sun grain py-14 md:py-20">
          <div className="container-x">
            <Link
              href={{ pathname: '/experience/[slug]', params: { slug: other.slug } }}
              className="group grid grid-cols-[6.5rem_1fr] items-center gap-5 bg-limestone p-4 ring-1 ring-basalt/10 sm:grid-cols-[9rem_1fr] sm:p-6"
            >
              <ImageSlot id={other.imageSlot as ImageSlotId} ratio="1/1" compact sizes="144px" />
              <div>
                <p className="label text-sun-deep">{l(P.other)}</p>
                <p className="mt-2 text-display-s font-light">{other.name}</p>
                <p className="mt-1 text-sm text-ink-soft">
                  {typeof other.pricePerPerson === 'number' ? formatEur(other.pricePerPerson, locale) : 'TBD'} {l(P.perPerson)} · {duration(other.durationMinutes, locale)}
                </p>
                <span className="btn-link mt-3 text-sm">
                  {l(P.details)} <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}
    </>
  );
}

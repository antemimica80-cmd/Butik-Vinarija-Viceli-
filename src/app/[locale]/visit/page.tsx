import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { visitPage as V } from '@content/visit';
import { home } from '@content/home';
import { site } from '@content/site';
import { MapBlock } from '@/components/ui/MapBlock';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRight, WhatsAppIcon } from '@/components/ui/icons';
import { alternates, jsonLd, wineryLd } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/visit'>): Promise<Metadata> {
  const { locale } = await params;
  const l = (x: { en: string; hr: string }) => x[locale as Locale];
  return { title: l(V.eyebrow), description: l(V.meta.description), alternates: alternates(locale as Locale, '/visit') };
}

export default async function VisitPage({ params }: PageProps<'/[locale]/visit'>) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const l = (x: { en: string; hr: string }) => x[locale];
  const a = site.address;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(wineryLd(locale))} />
      <section data-nav-tone="dark" className="surface-shade grain pt-[calc(var(--nav-h)+4rem)] pb-16 md:pt-[calc(var(--nav-h)+7rem)] md:pb-24">
        <div className="container-x">
          <Reveal immediate>
            <p className="label text-sun">{l(V.eyebrow)}</p>
            <h1 className="mt-6 text-display-xl font-light">{l(V.title)}</h1>
            <p className="mt-8 max-w-2xl text-lede text-bone/80">{l(V.lede)}</p>
          </Reveal>
          <Reveal immediate delay={150} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-sun">
              <WhatsAppIcon size={16} /> {l(V.whatsapp)}
            </a>
            <a href={site.phoneHref} className="btn btn-ghost">
              {l(V.call)} · {site.phone}
            </a>
          </Reveal>
        </div>
      </section>

      <section className="surface-sun grain pt-16 md:pt-28">
        <div className="container-x grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <ImageSlot id="terrace-swing" zoom="visit" ratio="9/8" sizes="(min-width: 768px) 55vw, 100vw" />
          </Reveal>
          <Reveal delay={150} className="md:col-span-5">
            <ImageSlot id="guests-couple" zoom="visit" ratio="4/5" sizes="(min-width: 768px) 40vw, 100vw" />
          </Reveal>
        </div>
      </section>

      {/* ── The entrance: what guests see when they arrive (owner, 21 Dec 2026) ── */}
      <section className="surface-sun grain pt-16 md:pt-28" aria-labelledby="entrance-title">
        <div className="container-x">
          <Reveal>
            <h2 id="entrance-title" className="max-w-3xl text-display-l font-light">
              {l(V.entrance.title)}
            </h2>
          </Reveal>
          <Reveal delay={120} className="mt-10 md:mt-14">
            <figure>
              <ImageSlot id="entrance-sign" zoom="visit" ratio="3/2" sizes="100vw" />
              <figcaption className="mt-4 max-w-2xl text-ink-soft">{l(V.entrance.caption)}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ── Where the tastings are: the vineyard at Dingač (primary) ── */}
      <section className="surface-sun grain py-16 md:py-28" aria-labelledby="tasting-location">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-10 lg:col-span-4">
            <div>
              <h2 id="tasting-location" className="label text-sun-deep">
                {l(V.tasting.label)}
              </h2>
              <p className="mt-3 text-display-s font-light">{site.tasting.name}</p>
              <p className="mt-1 text-ink-soft">{site.tasting.place[locale]}</p>
              <p className="mt-4">{l(V.tasting.text)}</p>
              <a href={site.tasting.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6">
                {l(V.tasting.directions)} <ArrowRight size={16} />
              </a>
            </div>
            <div>
              <h2 className="label text-sun-deep">{l(V.season)}</h2>
              <p className="mt-3 text-lede">{l(V.seasonText)}</p>
              <p className="mt-2 text-ink-soft">{l(V.seasonNote)}</p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <MapBlock locale={locale} directionsLabel={l(V.tasting.directions)} />
          </div>
        </div>
      </section>

      {/* ── The winery & cellar in Pijavičino (kept apart so nobody drives to the wrong place) ── */}
      <section className="surface-limestone grain py-16 md:py-20" aria-labelledby="winery-title">
        <div className="container-x grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="border border-basalt/15 p-6 sm:p-8">
            <h2 id="winery-title" className="label text-ink-soft">
              {l(V.winery.label)}
            </h2>
            <address className="mt-3 text-lede not-italic">
              {locale === 'hr' ? site.nameHr : site.nameEn}
              <br />
              {a.street}
              <br />
              {a.postalCode} {a.city}, {a.region}
              <br />
              {locale === 'hr' ? a.countryHr : a.country}
            </address>
            <p className="mt-4 text-sm text-ink-soft">{l(V.winery.text)}</p>
          </div>
          <div>
            <h2 className="label text-sun-deep">{l(V.contact)}</h2>
            <ul className="mt-3 space-y-1">
              <li>
                <a className="hover:underline" href={site.phoneHref}>
                  {site.phone}
                </a>
              </li>
              <li>
                <a className="hover:underline" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <a className="break-all hover:underline" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
              <li>
                <a className="hover:underline" href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                  Instagram {site.instagram.handle}
                </a>
              </li>
              <li>
                <a className="hover:underline" href={site.facebook.url} target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="surface-limestone grain py-16 md:py-28" aria-labelledby="route-title">
        <div className="container-x">
          <p className="label text-sun-deep">{l(V.directions)}</p>
          <h2 id="route-title" className="mt-4 max-w-3xl text-display-m font-light">
            {l(home.route.title)}
          </h2>
          <ol className="mt-12 grid gap-8 md:grid-cols-2">
            {home.route.legs.map((leg, i) => (
              <Reveal as="li" key={leg.from.en} delay={i * 120} className="border-t border-basalt/20 pt-6">
                <p className="font-mono text-sm text-sun-deep">0{i + 1}</p>
                <h3 className="mt-3 text-display-s font-light">{l(leg.from)}</h3>
                <p className="mt-3 font-mono text-sm">{l(leg.time)}</p>
              </Reveal>
            ))}
          </ol>
          <Link href="/experience" className="btn btn-primary mt-8">
            {l(V.book)} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}

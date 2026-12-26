import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { HeroVideo } from '@/components/ui/HeroVideo';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRight, WhatsAppIcon } from '@/components/ui/icons';
import { home, organic } from '@content/home';
import { Leaf, OrganicBadge } from '@/components/ui/OrganicBadge';
import { OrganicLedger } from '@/components/signature/OrganicLedger';
import { site } from '@content/site';
import { accolades, awardImages, decanter2015, pressCopy } from '@content/press';
import { ArticleViewer } from '@/components/ui/ArticleViewer';
import { mediaUrl } from '@/lib/static';
import { Carousel } from '@/components/ui/Carousel';
import type { ImageSlotId } from '@content/image-slots';
import type { Metadata } from 'next';
import { absolute, alternates, jsonLd, siteUrl, wineryLd } from '@/lib/seo';
import { seo } from '@content/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  const l = (x: L) => x[locale as Locale];
  return { title: { absolute: l(seo.home.title) }, description: l(seo.home.description), alternates: alternates(locale as Locale, '/') };
}

type L = { en: string; hr: string };

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations();
  const l = (x: L) => x[locale];
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t('whatsapp.prefill'))}`;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(wineryLd(locale))} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          '@id': `${siteUrl}/#website`,
          name: site.nameEn,
          alternateName: site.nameHr,
          url: absolute(locale, '/'),
          inLanguage: locale === 'hr' ? 'hr-HR' : 'en',
          publisher: { '@id': `${siteUrl}/#winery` },
        })}
      />

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section data-nav-tone="dark" className="surface-shade relative flex min-h-[100svh] items-end overflow-hidden">
        <HeroVideo />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-basalt via-basalt/40 to-basalt/10" />
        <div aria-hidden className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-basalt/70 to-transparent md:h-56" />
        <div className="container-x relative pt-[var(--nav-h)] pb-36 md:pb-28">
          <OrganicBadge locale={locale} tone="dark" className="gate-in bg-basalt/30 backdrop-blur-sm" />
          <h1 className="gate-in mt-8 text-display-xl font-light">
            {home.hero.title[locale].map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="gate-in mt-6 max-w-xl text-lede text-bone/80">{l(home.hero.lede)}</p>
          <div className="gate-in mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/experience" className="btn btn-sun">
              {t('home.heroPrimary')} <ArrowRight size={16} />
            </Link>
            <Link href="/wines" className="btn btn-ghost">
              {l(home.hero.secondary)}
            </Link>
          </div>
        </div>
      </section>

      {/* ── How we farm: certified organic Dingač ───── */}
      <section className="surface-limestone grain py-24 md:py-36" aria-labelledby="organic-title">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-6">
            <p className="label text-sun-deep">{l(home.farming.eyebrow)}</p>
            <h2 id="organic-title" className="mt-6 text-display-l font-light">
              <span className="block">{organic.title[locale][0]}</span>
              <span className="block text-sun-deep italic">{organic.title[locale][1]}</span>
            </h2>
            <p className="mt-8 max-w-xl text-lede text-ink-soft">{l(organic.body)}</p>
            <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {organic.points.map((pt) => (
                <li key={pt.en} className="flex items-center gap-3 border-t border-basalt/15 pt-4">
                  <span className="text-sun-deep">
                    <Leaf size={16} />
                  </span>
                  {l(pt)}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-ink-soft">
              {l(organic.certificate.line)}
            </p>
            <Link href={{ pathname: '/family', hash: 'farming' }} className="btn-link mt-8">
              {l(home.farming.cta)} <ArrowRight size={14} />
            </Link>
          </Reveal>
          <OrganicLedger locale={locale} className="mx-auto w-full max-w-md lg:col-span-5 lg:col-start-8" />
        </div>
      </section>

      {/* ── Three doors: visit, wines, the place ─────────────── */}
      <section className="surface-shade" aria-label={t('nav.primary')}>
        <ul className="grid md:grid-cols-3">
          {home.tiles.map((tile, i) => (
            <Reveal as="li" key={tile.href} delay={i * 120}>
              <Link href={tile.href} className="group relative block aspect-[4/5] overflow-hidden md:aspect-[3/4]">
                <div className="absolute inset-0 transition-transform duration-[1.6s] ease-[var(--ease-settle)] group-hover:scale-[1.04]">
                  <ImageSlot id={tile.slot as ImageSlotId} fill compact sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-basalt/90 via-basalt/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-bone md:p-8 lg:p-10">
                  <p className="label text-sun-pale">{l(tile.eyebrow)}</p>
                  <h2 className="mt-3 text-display-m font-light">{l(tile.title)}</h2>
                  <span className="btn-link mt-5 text-bone">
                    {l(tile.cta)} <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ── Recognition: awards and the London merchant ────── */}
      <section className="surface-limestone grain py-20 md:py-28" aria-labelledby="press-title">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="label text-sun-deep">{l(pressCopy.eyebrow)}</p>
            <h2 id="press-title" className="mt-6 text-display-m font-light">
              {l(pressCopy.title)}
            </h2>
            <ul className="mt-10 border-t border-basalt/15">
              {accolades.map((a) => (
                <li key={a.source + a.year} className="grid gap-1 border-b border-basalt/15 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <span className="font-mono text-xs tracking-[0.14em] text-ink-soft uppercase sm:pt-1">
                    {a.source.replace(' World Wine Awards', ' WWA')} · {a.year}
                  </span>
                  <span>
                    <span className="block">{l(a.title)}</span>
                    <span className="block text-sm text-ink-soft">{l(a.detail)}</span>
                    {a.source === 'Decanter' && a.year === '2015' && (
                      <ArticleViewer
                        label={l(decanter2015.link)}
                        pages={decanter2015.pages.map((p) => ({ src: mediaUrl(p.src), alt: l(p.alt), caption: l(p.caption) }))}
                        className="mt-2 block text-left text-sm text-sun-deep"
                      />
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-ink-soft">{l(pressCopy.stockist)}</p>
            <Link href={{ pathname: '/wines/[slug]', params: { slug: 'dingac' } }} className="btn-link mt-8">
              {l(home.press.cta)} <ArrowRight size={14} />
            </Link>
          </Reveal>
          <Reveal delay={150} className="mx-auto w-full max-w-sm lg:col-span-4 lg:col-start-9">
            <Carousel label={l(pressCopy.eyebrow)} prev={locale === 'hr' ? 'Prethodna' : 'Previous'} next={locale === 'hr' ? 'Sljedeća' : 'Next'}>
              {awardImages.map((id) => (
                <ImageSlot key={id} id={id} zoom="awards" ratio="1/1" sizes="(min-width: 1024px) 30vw, 80vw" />
              ))}
            </Carousel>
          </Reveal>
        </div>
      </section>

      {/* ── The place: one terroir, three suns ─────────────────── */}
      <section className="surface-sun grain py-24 md:py-36" aria-labelledby="story-title">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <ImageSlot id="ridge-view" zoom sizes="(min-width: 1024px) 50vw, 100vw" />
          </Reveal>
          <Reveal delay={150} className="lg:col-span-5 lg:col-start-8">
            <p className="label text-sun-deep">{l(home.story.eyebrow)}</p>
            <h2 id="story-title" className="mt-6 text-display-l font-light">
              {l(home.story.title)}
            </h2>
            <p className="label mt-5 text-sun-deep">{l(home.story.subtitle)}</p>
            <p className="mt-8 text-lede text-ink-soft">{l(home.story.body)}</p>
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              <Link href="/dingac" className="btn-link">
                {l(home.story.dingac)} <ArrowRight size={14} />
              </Link>
              <Link href="/family" className="btn-link">
                {l(home.story.family)} <ArrowRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Final call ───────────────────────────────────────── */}
      <section className="grain bg-adriatic py-24 text-bone md:py-36" aria-labelledby="final-title">
        <div className="container-x">
          <Reveal>
            <p className="label text-sun-pale">{l(home.final.eyebrow)}</p>
            <h2 id="final-title" className="mt-6 text-display-xl font-light">
              {l(home.final.title)}
            </h2>
            <p className="mt-8 max-w-2xl text-lede text-bone/80">{l(home.final.body)}</p>
            <p className="label mt-10 space-y-2 text-sun-pale">
              {home.final.promise[locale].map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <Link href="/experience" className="btn btn-sun">
              {l(home.final.cta)} <ArrowRight size={16} />
            </Link>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-link text-bone">
              <WhatsAppIcon size={16} /> {l(home.final.whatsapp)}
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

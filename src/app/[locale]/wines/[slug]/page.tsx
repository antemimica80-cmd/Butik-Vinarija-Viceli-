import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing, type Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { wines, winesCopy as W } from '@content/wines';
import { experiences } from '@content/experiences';
import type { ImageSlotId } from '@content/image-slots';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRight } from '@/components/ui/icons';
import { Seal } from '@/components/wines/Seal';
import { OrganicBadge } from '@/components/ui/OrganicBadge';
import { AddToCart } from '@/components/shop/AddToCart';
import { proposalPrices, shopCopy as S } from '@content/products';
import { products } from '@/lib/shop/catalog';
import { absolute, alternates, jsonLd } from '@/lib/seo';
import { productLd } from '@/lib/shop/ld';
import { accolades, decanter2015, featuredRecognition, pressCopy, pressQuotes } from '@content/press';
import { ArticleViewer } from '@/components/ui/ArticleViewer';
import { mediaUrl } from '@/lib/static';
import { wineSeo } from '@content/seo';

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/wines/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  const w = wines.find((x) => x.slug === slug);
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  const l = (x: { en: string; hr: string }) => x[locale as Locale];
  if (!w) return { title: p.name, description: l(p.summary), alternates: alternates(locale as Locale, { pathname: '/wines/[slug]', params: { slug } }) };
  return {
    title: { absolute: l(wineSeo[slug].title) },
    description: l(wineSeo[slug].description),
    alternates: alternates(locale as Locale, { pathname: '/wines/[slug]', params: { slug } }),
  };
}

type L = { en: string; hr: string };

export default async function Dossier({ params }: PageProps<'/[locale]/wines/[slug]'>) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const product = products.find((x) => x.slug === slug);
  if (!product) notFound();
  const index = wines.findIndex((x) => x.slug === slug);
  const w = wines[index];
  const l = (x: L) => x[locale];
  const n = (x: number) => new Intl.NumberFormat(locale === 'hr' ? 'hr-HR' : 'en-US').format(x);
  const bottles = (s: { bottles: number; bottlesMax?: number }) => (s.bottlesMax ? `${n(s.bottles)}–${n(s.bottlesMax)}` : n(s.bottles));
  const no = String(index + 1).padStart(2, '0');
  const prev = wines[(index - 1 + wines.length) % wines.length];
  const next = wines[(index + 1) % wines.length];
  const tbd = <span className="text-ink-soft italic">— {l(W.tbd)}</span>;
  const val = (v: string | L) => {
    const s = typeof v === 'string' ? v : l(v);
    return s === 'TBD' ? tbd : s;
  };

  const sheetRows: [keyof typeof W.fields, string | L | undefined][] = [
    ['parcel', w.sheet.parcel],
    ['soil', w.sheet.soil],
    ['area', 'area' in w.sheet ? w.sheet.area : undefined],
    ['variety', w.sheet.variety],
    ['planted', 'planted' in w.sheet ? w.sheet.planted : undefined],
    ['rootstock', 'rootstock' in w.sheet ? w.sheet.rootstock : undefined],
    ['density', 'density' in w.sheet ? w.sheet.density : undefined],
    ['training', 'training' in w.sheet ? w.sheet.training : undefined],
    ['harvest', w.sheet.harvest],
    ['fermentation', w.sheet.fermentation],
    ['ageing', w.sheet.ageing],
    ['alcohol', 'alcohol' in w.sheet ? w.sheet.alcohol : undefined],
    ['sugar', 'sugar' in w.sheet ? w.sheet.sugar : undefined],
  ];
  const sheet = sheetRows.filter((r): r is [keyof typeof W.fields, string | L] => r[1] !== undefined);
  const serve: [keyof typeof W.fields, string | L][] = [
    ['glass', w.serve.glass],
    ['temperature', w.serve.temperature],
    ['pairing', w.serve.pairing],
    ['drink', w.serve.ageing],
  ];
  const tastingWith = experiences.filter((e) => e.wines.includes(w.slug)).length;
  // Owner, Dec 2026: all three wines are certified organic (CONTENT_TODO: rosé on the certificate).
  const certified = true;
  const quotes = pressQuotes.filter((q) => q.wine === w.slug);
  const awards = accolades.filter((a) => a.wine === w.slug);
  const feat = featuredRecognition[w.slug as keyof typeof featuredRecognition];
  const featAward = feat?.award ? awards.find((a) => `${a.source} ${a.year}` === feat.award) : undefined;
  const featQuote = feat?.firstQuote ? quotes[0] : feat?.quoteAuthor ? quotes.find((q) => q.author === feat.quoteAuthor) : undefined;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(productLd(w.slug, locale, absolute(locale, { pathname: '/wines/[slug]', params: { slug: w.slug } })))} />
      {/* ── File header ── */}
      <section className="surface-limestone grain pt-[calc(var(--nav-h)+2.5rem)] md:pt-[calc(var(--nav-h)+4rem)]">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-basalt/20 py-3 font-mono text-xs tracking-[0.14em] text-ink-soft uppercase">
            <span>
              {l(W.estate)} · Vicelić · Dingač, Pelješac
            </span>
            <span>
              {l(W.dossier)} Nº {no} / {String(wines.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </section>

      <article className="surface-limestone grain pb-20 md:pb-32">
        <div className="container-x grid gap-12 pt-10 md:pt-16 lg:grid-cols-12 lg:gap-16">
          {/* Bottle */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
              <Reveal immediate className="relative mx-auto w-1/2 max-w-64 lg:w-full">
                <ImageSlot id={(("dossierSlot" in w && w.dossierSlot) || w.bottleSlot) as ImageSlotId} zoom={`wine-${w.slug}`} priority sizes="(min-width: 1024px) 25vw, 50vw" />
                <Seal text={certified ? "VICELIĆ · DINGAČ · PELJEŠAC · ORGANIC · " : "VICELIĆ · DINGAČ · PELJEŠAC · VICELIĆ · "} center={no} className="absolute -right-6 -bottom-6 size-24 rotate-[-12deg] text-plavac/70 md:size-28 lg:-right-10" />
              </Reveal>
              <div id="buy" className="mt-12 scroll-mt-[calc(var(--nav-h)+1rem)] border-t-2 border-basalt pt-6">
                <p className="font-mono text-xs tracking-[0.14em] text-ink-soft uppercase">
                  {l(W.vintage)}: {String(w.vintage) === 'TBD' ? tbd : w.vintage}
                </p>
                {w.slug === 'dingac-selekcija' && <p className="label mt-2 text-sun-deep">{l(W.limited)}</p>}
                <div className="mt-6">
                  <AddToCart formats={product.formats} locale={locale} />
                </div>
                <div className="mt-6 space-y-1 text-xs text-ink-soft">
                  <p>{l(S.shipsTo)}</p>
                  {proposalPrices && <p>{l(S.proposal)}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* The file */}
          <div className="lg:col-span-8">
            <Reveal immediate>
              {w.slug === 'dingac' && <OrganicBadge locale={locale} className="mb-6" />}
              <p className="label text-sun-deep">{l(w.style)}</p>
              <h1 className="mt-5 text-display-xl font-light">{w.name}</h1>
              <p className="mt-8 max-w-2xl text-lede text-ink-soft">{l(w.summary)}</p>
              {'story' in w &&
                w.story?.map((p, i) => (
                  <p key={i} className="mt-5 max-w-2xl text-ink-soft">
                    {l(p)}
                  </p>
                ))}
              <p className="mt-6 font-mono text-xs tracking-[0.1em] text-ink-soft uppercase">{l(certified ? W.method : W.methodUncertified)}</p>
            </Reveal>

            <Reveal delay={100} className="mt-16">
              <h2 className="label flex items-center gap-4 text-basalt">
                <span className="font-mono tracking-normal text-sun-deep">A</span>
                {l(W.tasting)}
              </h2>
              <p className="mt-6 max-w-2xl text-display-s font-light italic">{l(w.tasting)}</p>
            </Reveal>

            <Reveal delay={150} className="mt-16">
              <h2 className="label flex items-center gap-4 text-basalt">
                <span className="font-mono tracking-normal text-sun-deep">B</span>
                {l(W.sheet)}
              </h2>
              <dl className="mt-6 border-t-2 border-basalt font-mono text-sm">
                {sheet.map(([k, v], i) => (
                  <div key={k} className="grid grid-cols-[2rem_1fr] gap-x-4 gap-y-1 border-b border-basalt/15 py-3.5 sm:grid-cols-[3rem_13rem_1fr]">
                    <dt className="contents">
                      <span className="text-ink-soft">{String(i + 1).padStart(2, '0')}</span>
                      <span className="text-[0.75rem] tracking-[0.14em] text-ink-soft uppercase">{l(W.fields[k])}</span>
                    </dt>
                    <dd className="col-start-2 sm:col-start-auto">{val(v)}</dd>
                  </div>
                ))}
                <div className="grid grid-cols-[2rem_1fr] items-baseline gap-x-4 gap-y-1 border-b-2 border-basalt py-5 sm:grid-cols-[3rem_13rem_1fr]">
                  <dt className="contents">
                    <span className="text-ink-soft">{String(sheet.length + 1).padStart(2, '0')}</span>
                    <span className="text-[0.75rem] tracking-[0.14em] text-ink-soft uppercase">{l(W.fields.bottles)}</span>
                  </dt>
                  <dd className="col-start-2 text-display-s font-light sm:col-start-auto" style={{ fontFamily: 'var(--font-display)' }}>
                    {bottles(w.sheet)}
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={150} className="mt-16">
              <h2 className="label flex items-center gap-4 text-basalt">
                <span className="font-mono tracking-normal text-sun-deep">C</span>
                {l(W.serve)}
              </h2>
              <dl className="mt-6 grid gap-px bg-basalt/15 sm:grid-cols-2 lg:grid-cols-4">
                {serve.map(([k, v]) => (
                  <div key={k} className="bg-limestone p-5">
                    <dt className="font-mono text-xs tracking-[0.14em] text-ink-soft uppercase">{l(W.fields[k])}</dt>
                    <dd className="mt-3">{val(v)}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Owner, 21 Dec 2026: recognition instead of extra photos; omitted when there is none. */}
            {(featAward || featQuote) && (
              <Reveal delay={150} className="mt-16">
                <h2 className="label flex items-center gap-4 text-basalt">
                  <span className="font-mono tracking-normal text-sun-deep">D</span>
                  {l(pressCopy.featured)}
                </h2>
                <div className="mt-6 border-l-2 border-sun pl-6">
                  {featAward && (
                    <p>
                      <span className="block font-mono text-xs tracking-[0.14em] text-ink-soft uppercase">
                        {featAward.source} · {featAward.year}
                      </span>
                      <span className="mt-2 block text-display-s font-light">{l(featAward.title)}</span>
                      <span className="mt-1 block text-sm text-ink-soft">{l(featAward.detail)}</span>
                    </p>
                  )}
                  {featQuote && (
                    <figure className={featAward ? 'mt-8' : ''}>
                      <blockquote className="text-lede font-light italic">
                        <p lang="en">“{featQuote.quote}”</p>
                      </blockquote>
                      {featQuote.author && (
                        <figcaption className="label mt-4 text-ink-soft">
                          {featQuote.author} · {featQuote.role}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </article>

      {/* ── Press: what critics and merchants wrote ── */}
      {(quotes.length > 0 || awards.length > 0) && (
        <section className="surface-sun grain py-20 md:py-28" aria-labelledby="press-title">
          <div className="container-x">
            <p className="label text-sun-deep">{l(pressCopy.eyebrow)}</p>
            <h2 id="press-title" className="mt-4 text-display-m font-light">
              {l(pressCopy.quotes)}
            </h2>
            {awards.length > 0 && (
              <ul className="mt-10 grid gap-px bg-basalt/15 sm:grid-cols-3">
                {awards.map((a) => (
                  <li key={a.source + a.year} className="bg-limestone p-5">
                    <p className="font-mono text-xs tracking-[0.14em] text-ink-soft uppercase">
                      {a.source} · {a.year}
                    </p>
                    <p className="mt-3 text-display-s font-light">{l(a.title)}</p>
                    <p className="mt-2 text-sm text-ink-soft">{l(a.detail)}</p>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {quotes.map((q) => (
                <figure key={q.quote.slice(0, 40)} className="border-t border-basalt/20 pt-6">
                  <blockquote className="text-lede font-light italic">
                    <p lang="en">“{q.quote}”</p>
                  </blockquote>
                  <figcaption className="label mt-4 text-ink-soft">
                    {q.author && `${q.author} · ${q.role}`}
                    {q.url && (
                      <a href={q.url} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sun-deep underline underline-offset-4 hover:text-ink">
                        {l(pressCopy.readArticle)} ↗
                      </a>
                    )}
                  </figcaption>
                  {q.article === 'decanter-2015' && (
                    <div className="mt-6 border-l-2 border-sun pl-4">
                      <p className="font-mono text-xs tracking-[0.14em] text-ink-soft uppercase">{decanter2015.meta}</p>
                      <p lang="en" className="mt-2 text-display-s font-light">
                        {decanter2015.title}
                      </p>
                      <ArticleViewer
                        label={l(decanter2015.link)}
                        pages={decanter2015.pages.map((p) => ({ src: mediaUrl(p.src), alt: l(p.alt), caption: l(p.caption) }))}
                        className="label mt-3 text-sun-deep"
                      />
                    </div>
                  )}
                </figure>
              ))}
            </div>
            {w.slug === 'dingac' && <p className="mt-10 text-sm text-ink-soft">{l(pressCopy.stockist)}</p>}
          </div>
        </section>
      )}

      {/* ── Scarcity + actions ── */}
      <section className="surface-plavac grain py-20 md:py-32">
        <div className="container-x grid items-end gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className={`${w.sheet.bottlesMax ? 'text-[clamp(3rem,1rem+9vw,8.5rem)]' : 'text-[clamp(4rem,2rem+10vw,11rem)]'} leading-[0.85] font-extralight tracking-[-0.04em]`} style={{ fontFamily: 'var(--font-display)' }}>
              {bottles(w.sheet)}
            </p>
            <p className="mt-4 text-display-m font-light">
              {l(W.bottlesLine)} <span className="text-sun-pale italic">{l(W.worldwide)}</span>
            </p>
          </Reveal>
          <Reveal delay={150} className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9">
            <a href="#buy" className="btn btn-sun">
              {l(W.buy)} <ArrowRight size={16} />
            </a>
            {tastingWith > 0 && (
              <Link href="/experience" className="btn btn-ghost">
                {l(W.taste)}
              </Link>
            )}
          </Reveal>
        </div>
      </section>

      {/* ── Other files ── */}
      <nav aria-label={l(W.all)} className="surface-sun grain">
        <div className="container-x grid grid-cols-2 divide-x divide-basalt/15 border-b border-basalt/15">
          {[
            [prev, l(W.prev), 'left'],
            [next, l(W.next), 'right'],
          ].map(([x, label, side]) => {
            const wine = x as (typeof wines)[number];
            const i = wines.indexOf(wine);
            return (
              <Link
                key={String(side)}
                href={{ pathname: '/wines/[slug]', params: { slug: wine.slug } }}
                className={`group py-10 md:py-14 ${side === 'right' ? 'pl-6 text-right md:pl-10' : 'pr-6 md:pr-10'}`}
              >
                <span className="label block text-ink-soft">
                  {label as string} · Nº {String(i + 1).padStart(2, '0')}
                </span>
                <span className="mt-3 block text-display-s font-light transition-colors duration-500 group-hover:text-plavac" style={{ fontFamily: 'var(--font-display)' }}>
                  {wine.name}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

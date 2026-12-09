/** Shared pieces of the tasting pages (overview and one page per tasting). */
import type { Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { experiencePage as P } from '@content/booking';
import { experiences } from '@content/experiences';
import type { ImageSlotId } from '@content/image-slots';
import type { Experience } from '@/lib/content-schema';
import type { WidgetExperience } from '@/components/booking/BookingWidget';
import { ImageSlot } from '@/components/ui/ImageSlot';
import { Reveal } from '@/components/ui/Reveal';
import { ArrowRight } from '@/components/ui/icons';
import { formatEur } from '@/lib/format';

export function duration(min: number, locale: Locale) {
  if (min < 90) return `${min} min`;
  const h = min / 60;
  return `${Number.isInteger(h) ? h : h.toFixed(1).replace('.', locale === 'hr' ? ',' : '.')} h`;
}

export type L = { en: string; hr: string };

/** The highest tier is presented as the signature experience. */
export const signatureTier = Math.max(...experiences.map((e) => e.tier));

/** "75 MIN · 3 WINES · 1–12 GUESTS" */
export function metaLine(e: Experience, locale: Locale) {
  const l = (x: L) => x[locale];
  const parts = [duration(e.durationMinutes, locale), `${e.winesIncluded} ${l(P.metaWines)}`];
  if (e.food) parts.push(l(P.metaFood));
  parts.push(e.tier === signatureTier ? `${l(P.metaPrivate)} · ${e.minGuests}–${e.maxGuests}` : `${e.minGuests}–${e.maxGuests} ${l(P.metaGuests)}`);
  return parts.join(' · ');
}

/** The menu (wine with what is served alongside) and the practical facts — always visible. */
export function Details({ e, locale, dark }: { e: Experience; locale: Locale; dark?: boolean }) {
  const l = (x: L) => x[locale];
  const muted = dark ? 'text-bone/65' : 'text-ink-soft';
  const accent = dark ? 'text-sun' : 'text-sun-deep';
  const rule = dark ? 'border-bone/15' : 'border-basalt/15';
  return (
    <div className="mt-12">
      <h3 className={`label ${accent}`}>{l(P.menu)}</h3>
      <ol className={`mt-4 border-t ${rule}`}>
        {e.pairings.map((p) => (
          <li key={p.wine.en} className={`border-b py-3 ${rule}`}>
            <span className="block text-[1.05rem] leading-snug">{l(p.wine)}</span>
            <span className={`block text-[0.95rem] italic ${muted}`}>{l(p.food)}</span>
          </li>
        ))}
      </ol>
      <dl className={`mt-6 grid grid-cols-2 gap-x-6 gap-y-4 text-[0.9rem] ${muted}`}>
        <div>
          <dt className="label">{l(P.duration)}</dt>
          <dd className={`mt-1 ${dark ? 'text-bone' : 'text-basalt'}`}>{duration(e.durationMinutes, locale)}</dd>
        </div>
        <div>
          <dt className="label">{l(P.languages)}</dt>
          <dd className={`mt-1 ${dark ? 'text-bone' : 'text-basalt'}`}>{e.languages.map((x) => P.langNames[locale][x]).join(', ')}</dd>
        </div>
        <div className="col-span-2">
          <dt className="label">{l(P.children)}</dt>
          <dd className="mt-1">{l(e.childPolicy)}</dd>
        </div>
      </dl>
    </div>
  );
}

export function Gallery({ ids, cols }: { ids: string[]; cols: 3 | 'wide' }) {
  return (
    <Reveal delay={150} className={`grid gap-4 sm:gap-6 ${cols === 3 ? 'grid-cols-3' : 'grid-cols-2 md:grid-cols-3'}`}>
      {ids.map((id) => (
        <ImageSlot key={id} id={id as ImageSlotId} zoom="experience" ratio="1/1" compact sizes="(min-width: 768px) 33vw, 50vw" />
      ))}
    </Reveal>
  );
}

export function Compare({ a, b, locale }: { a: Experience; b: Experience; locale: Locale }) {
  const l = (x: L) => x[locale];
  const C = P.compare;
  const rows: { label: string; a: string; b: string }[] = [
    { label: l(C.price), a: typeof a.pricePerPerson === 'number' ? formatEur(a.pricePerPerson, locale) : 'TBD', b: typeof b.pricePerPerson === 'number' ? formatEur(b.pricePerPerson, locale) : 'TBD' },
    { label: l(C.length), a: duration(a.durationMinutes, locale), b: duration(b.durationMinutes, locale) },
    { label: l(C.format), a: l(C.formatA), b: l(C.formatB) },
    ...a.pairings
      .map((p, i) => ({ label: l(p.wine), a: l(p.food), b: b.pairings[i] ? l(b.pairings[i].food) : '' }))
      .filter((row) => row.a !== row.b), // the same in both (olive oil with bread) says nothing
  ];
  return (
    <section id="compare" className="surface-limestone grain scroll-mt-[var(--nav-h)] py-24 md:py-36" aria-labelledby="compare-title">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <p className="label text-sun-deep">{l(C.eyebrow)}</p>
          <h2 id="compare-title" className="mt-5 text-display-l font-light">{l(C.title)}</h2>
          <p className="mt-6 text-lede text-ink-soft">{l(C.lede)}</p>
        </Reveal>
        <Reveal delay={120} className="mt-14">
          <div className="grid grid-cols-2 gap-x-4 border-b border-basalt/20 pb-5 sm:grid-cols-[minmax(10rem,1fr)_2fr_2fr] sm:gap-x-8">
            <span className="hidden sm:block" />
            <p className="text-display-s font-light">{a.name}</p>
            <p className="rounded-sm bg-plavac-deep px-3 py-2 text-display-s font-light text-bone sm:-my-2">{b.name}</p>
          </div>
          <dl>
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-2 gap-x-4 border-b border-basalt/15 py-4 sm:grid-cols-[minmax(10rem,1fr)_2fr_2fr] sm:gap-x-8">
                <dt className="col-span-2 mb-1 label text-ink-soft sm:col-span-1 sm:mb-0 sm:pt-1">{row.label}</dt>
                <dd className="text-ink-soft">{row.a}</dd>
                <dd className="font-medium text-basalt">{row.b}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-[minmax(10rem,1fr)_2fr_2fr] sm:gap-x-8">
            <span className="hidden sm:block" />
            <Link href={{ pathname: '/experience/[slug]', params: { slug: a.slug } }} className="btn btn-ghost max-w-full whitespace-normal text-center">
              {a.name}
            </Link>
            <Link href={{ pathname: '/experience/[slug]', params: { slug: b.slug } }} className="btn btn-primary max-w-full whitespace-normal text-center">
              {b.name} <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Price({ e, locale, dark }: { e: Experience; locale: Locale; dark?: boolean }) {
  return (
    <p className="flex items-baseline gap-3">
      <span className="text-display-m font-light">{typeof e.pricePerPerson === 'number' ? formatEur(e.pricePerPerson, locale) : 'TBD'}</span>
      <span className={`label ${dark ? 'text-bone/60' : 'text-ink-soft'}`}>/ {P.perPerson[locale]}</span>
    </p>
  );
}

export function toWidget(e: Experience, locale: Locale): WidgetExperience {
  const l = (x: L) => x[locale];
  return {
    slug: e.slug,
    name: e.name,
    tier: e.tier,
    price: typeof e.pricePerPerson === 'number' ? e.pricePerPerson : 0,
    minGuests: e.minGuests,
    maxGuests: e.maxGuests,
    durationLabel: duration(e.durationMinutes, locale),
    winterSlots: e.seasons.find((s) => s.onRequestOnly)?.slots ?? [],
    tagline: l(e.tagline),
    menu: e.pairings.map((p) => ({ wine: l(p.wine), food: l(p.food) })),
  };
}

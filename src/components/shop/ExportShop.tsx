import { site } from '@content/site';
import { shopCopy as S } from '@content/products';
import { mediaUrl } from '@/lib/static';
import { ArrowRight } from '@/components/ui/icons';

/** Orders outside the EU (US, UK, CH, NO) go through the partner shop: link, QR code and flyer. */
export function ExportShop({ locale }: { locale: 'en' | 'hr' }) {
  const l = (x: { en: string; hr: string }) => x[locale];
  const E = S.exportShop;
  const X = site.exportShop;
  return (
    <section className="mt-12 grid items-center gap-8 bg-limestone p-6 ring-1 ring-basalt/10 sm:grid-cols-[1fr_auto] sm:p-8" aria-labelledby="export-title">
      <div>
        <p className="label text-sun-deep">{l(E.eyebrow)}</p>
        <h2 id="export-title" className="mt-3 text-display-s font-light">
          {l(E.title)}
        </h2>
        <p className="mt-4 max-w-2xl text-ink-soft">{l(E.body)}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
          <a href={X.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            {l(E.cta)} <ArrowRight size={16} />
          </a>
          <a href={mediaUrl(X.flyer)} target="_blank" rel="noopener noreferrer" className="btn-link self-start sm:self-auto">
            {l(E.flyer)}
          </a>
        </div>
      </div>
      <figure className="mx-auto w-40 text-center sm:w-44">
        {/* eslint-disable-next-line @next/next/no-img-element -- a plain QR code, no optimisation needed */}
        <img src={mediaUrl(X.qr)} alt={l(E.qr)} width={176} height={176} className="w-full bg-white p-2 [image-rendering:pixelated]" />
        <figcaption className="mt-2 text-xs text-ink-soft">{l(E.qr)}</figcaption>
      </figure>
    </section>
  );
}

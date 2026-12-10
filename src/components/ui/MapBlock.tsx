'use client';

import { useEffect, useState } from 'react';
import { site } from '@content/site';
import { CONSENT_EVENT } from '@/components/layout/ConsentBanner';
import { getConsent } from '@/lib/consent';

/**
 * The tasting location (Vicelić Grand Vineyard Dingač) on Google Maps.
 * The Google map is third-party content: it loads only after a click on "Show map"
 * or when the visitor has accepted all cookies. Directions always open Google Maps
 * with the owner's exact location link.
 */
export function MapBlock({ locale, directionsLabel }: { locale: 'en' | 'hr'; directionsLabel?: string }) {
  const [show, setShow] = useState(false);
  const T = site.tasting;

  useEffect(() => {
    const sync = () => setShow((s) => s || getConsent() === 'all');
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  const t = {
    directions: directionsLabel ?? (locale === 'hr' ? 'Upute u Google kartama' : 'Get directions on Google Maps'),
    load: locale === 'hr' ? 'Prikaži kartu' : 'Show map',
    note: locale === 'hr' ? 'Lokacija degustacija · karta se učitava s Google Maps' : 'Tasting location · the map loads from Google Maps',
  };

  return (
    <div className="grain relative aspect-[4/5] overflow-hidden bg-[#d9d1c3] text-ink-soft sm:aspect-[4/3] md:aspect-[16/10]">
      {show ? (
        <>
          <iframe
            title={`${T.name} — Google Maps`}
            className="absolute inset-0 size-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent(T.mapQuery)}&z=14&output=embed`}
          />
          <a href={T.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary absolute bottom-4 left-4 min-h-11 px-5 shadow-lg">
            {t.directions}
          </a>
        </>
      ) : (
        <>
          <div className="absolute inset-3 border border-current opacity-20 md:inset-5" aria-hidden />
          <div className="absolute inset-x-6 bottom-6 md:inset-x-8 md:bottom-8">
            <p className="label">{t.note}</p>
            <p className="mt-3 text-display-s font-light text-basalt">{T.name}</p>
            <p className="mt-1 text-sm">{T.place[locale]}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={T.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary min-h-11 px-5">
                {t.directions}
              </a>
              <button type="button" className="btn btn-ghost min-h-11 px-5" onClick={() => setShow(true)}>
                {t.load}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

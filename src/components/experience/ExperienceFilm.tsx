'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/i18n/routing';
import { filmCopy as C, films } from '@content/experience-film';
import { mediaUrl } from '@/lib/static';
import { Reveal } from '@/components/ui/Reveal';

/**
 * Short vertical films from the estate (phone footage, so kept upright): a tall
 * framed film beside the title from md up, full width on phones. Nothing loads
 * until the visitor nears the section; each film is ~3 MB at 720p, muted, looping.
 * With more than one film a small switcher appears under it.
 */
export function ExperienceFilm({ locale }: { locale: Locale }) {
  const l = (x: { en: string; hr: string }) => x[locale];
  const ref = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const near = useRef(false);
  const [playing, setPlaying] = useState(false);
  const film = films[index];

  // Load (or switch to) the current film once the visitor nears the section, so it never
  // slows the page; it does not start on its own under reduced motion.
  useEffect(() => {
    const v = ref.current;
    if (!v || !film) return;
    const load = () => {
      near.current = true;
      v.src = mediaUrl(film.src);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      v.play().catch(() => {});
    };
    if (near.current || !('IntersectionObserver' in window)) return load();
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: '400px 0px' },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [film]);

  if (!film) return null;

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section data-nav-tone="dark" className="surface-shade grain overflow-hidden py-16 md:py-24" aria-labelledby="film-title">
      <div className="container-x grid items-center gap-10 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-6 md:col-start-1 lg:col-span-5">
          <p className="label text-sun">{l(C.eyebrow)}</p>
          <h2 id="film-title" className="mt-4 text-display-l font-light md:mt-5">
            {l(C.title)}
          </h2>
          <p className="mt-6 max-w-md text-lede text-bone/80">{l(C.lede)}</p>
        </Reveal>

        <Reveal delay={120} className="md:col-span-6 lg:col-span-5 lg:col-start-8">
          <figure className="mx-auto w-full max-w-[min(100%,calc(82svh*9/16))]">
            <div className="relative aspect-[9/16] overflow-hidden bg-basalt ring-1 ring-bone/10">
              <video
                ref={ref}
                className="absolute inset-0 size-full object-cover"
                poster={mediaUrl(film.poster)}
                muted
                loop
                playsInline
                preload="none"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                aria-label={l(film.alt)}
              />
              <button
                type="button"
                onClick={toggle}
                aria-label={playing ? l(C.pause) : l(C.play)}
                className="absolute right-3 bottom-3 z-10 grid size-11 place-items-center rounded-full border border-bone/40 bg-basalt/40 text-bone backdrop-blur-sm hover:bg-basalt/60"
              >
                {playing ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><rect x="2" y="1" width="3.5" height="12" fill="currentColor" /><rect x="8.5" y="1" width="3.5" height="12" fill="currentColor" /></svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M3 1l10 6-10 6z" fill="currentColor" /></svg>
                )}
              </button>
            </div>
            {films.length > 1 && (
              <figcaption className="mt-4">
                <span className="sr-only">{l(C.choose)}</span>
                <ul className="flex flex-wrap justify-center gap-2">
                  {films.map((f, i) => (
                    <li key={f.id}>
                      <button
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-pressed={i === index}
                        className={`label rounded-full border px-4 py-2 transition-colors ${i === index ? 'border-sun bg-sun text-basalt' : 'border-bone/30 text-bone/80 hover:border-bone/60 hover:text-bone'}`}
                      >
                        <span className="font-mono">{['I', 'II', 'III', 'IV'][i]}</span> · {l(f.label)}
                      </button>
                    </li>
                  ))}
                </ul>
              </figcaption>
            )}
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

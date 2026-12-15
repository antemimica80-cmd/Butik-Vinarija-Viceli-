'use client';

import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/i18n/routing';
import { helicopter as H } from '@content/helicopter';
import { site } from '@content/site';
import { mediaUrl } from '@/lib/static';
import { Reveal } from '@/components/ui/Reveal';
import { WhatsAppIcon } from '@/components/ui/icons';

/**
 * Full-width cinematic section: a muted, looping aerial film with the title over it,
 * a pause control, and a WhatsApp enquiry. Phones get the 720p file; under
 * prefers-reduced-motion the film does not start on its own.
 */
export function HelicopterArrival({ locale }: { locale: Locale }) {
  const l = (x: { en: string; hr: string }) => x[locale];
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const has = Boolean(H.video);
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(l(H.prefill))}`;
  const poster = mediaUrl(H.video?.poster ?? H.still);

  // Load nothing until the visitor nears the section; then pick the file for the screen
  // and start it (not under reduced motion), so the film never slows the page down.
  useEffect(() => {
    const v = ref.current;
    const video = H.video;
    if (!v || !video) return;
    const upright = Boolean(video.srcVertical) && window.matchMedia('(max-width: 768px) and (orientation: portrait)').matches;
    const small = window.matchMedia('(max-width: 1024px)').matches;
    v.poster = mediaUrl((upright && video.posterVertical) || video.poster);
    const load = () => {
      v.src = mediaUrl((upright && video.srcVertical) || (small ? video.src720 : video.src1080));
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      v.play().catch(() => {});
    };
    if (!('IntersectionObserver' in window)) return load();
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
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const heading = (id?: string) => (
    <>
      <p className="label text-sun">{l(H.eyebrow)}</p>
      <h2 id={id} className="mt-4 text-display-l font-light md:mt-5">
        {l(H.title)}
      </h2>
    </>
  );

  return (
    <section data-nav-tone="dark" className="surface-shade relative overflow-hidden md:flex md:min-h-[88svh] md:items-end" aria-labelledby="heli-title">
      {/* Film: its own full screen on phones (title only over it), the backdrop from md up. */}
      <div className="relative h-[92svh] md:absolute md:inset-0 md:h-auto">
        <picture>
          {H.video?.posterVertical && <source media="(max-width: 768px) and (orientation: portrait)" srcSet={mediaUrl(H.video.posterVertical)} />}
          <img src={poster} alt={l(H.alt)} className="absolute inset-0 size-full object-cover" loading="lazy" />
        </picture>
        {has && <video ref={ref} className="absolute inset-0 size-full object-cover" muted loop playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-hidden />}
        <div className="absolute inset-0 bg-gradient-to-t from-basalt via-basalt/0 to-basalt/0 md:via-basalt/35" aria-hidden />
        <div className="container-x absolute inset-x-0 bottom-0 pb-8 md:hidden" aria-hidden>{heading()}</div>
        {has && (
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? l(H.pause) : l(H.play)}
            className="absolute top-[calc(var(--nav-h)+1rem)] right-4 z-10 grid size-11 place-items-center rounded-full border border-bone/40 bg-basalt/40 text-bone backdrop-blur-sm hover:bg-basalt/60 md:right-8"
          >
            {playing ? (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><rect x="2" y="1" width="3.5" height="12" fill="currentColor" /><rect x="8.5" y="1" width="3.5" height="12" fill="currentColor" /></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden><path d="M3 1l10 6-10 6z" fill="currentColor" /></svg>
            )}
          </button>
        )}
      </div>

      <div className="container-x relative pt-6 pb-16 md:pt-40 md:pb-20">
        <Reveal className="max-w-2xl">
          <div className="sr-only md:not-sr-only">{heading('heli-title')}</div>
          <p className="text-display-s font-light text-bone/90 md:mt-6">{l(H.lede)}</p>
          <p className="mt-4 text-lede text-bone/80">{l(H.body)}</p>
          <p className="label mt-6 text-sun-pale">{l(H.note)}</p>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-sun mt-8 max-w-full py-3 text-center whitespace-normal">
            <WhatsAppIcon size={18} /> {l(H.cta)}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

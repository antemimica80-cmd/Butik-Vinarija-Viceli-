'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/**
 * A discreet "opening" of the family suitcase while scrolling: the closed suitcase
 * gives way to the open one, with a soft warm light rising from inside.
 * Pure CSS variables driven by scroll; with reduced motion the open suitcase is shown.
 */
export function SuitcaseOpen({ closed, open, caption, hint }: { closed: ReactNode; open: ReactNode; caption: string; hint: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.setProperty('--p', '1');
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      // ease in-out, opening happens in the middle of the scroll span
      const t = Math.min(1, Math.max(0, (p - 0.15) / 0.6));
      el.style.setProperty('--p', (t * t * (3 - 2 * t)).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className="relative h-[220svh]" style={{ '--p': 0 } as CSSProperties}>
      <div className="sticky top-0 flex h-svh flex-col items-center justify-center px-4 pt-[var(--nav-h)]">
        <div className="relative w-[min(78vw,calc((100svh-var(--nav-h)-8rem)*0.75))]">
          {/* warm light from inside the suitcase */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-[20%] rounded-full bg-[radial-gradient(closest-side,rgba(214,170,98,0.28),transparent)]"
            style={{ opacity: 'var(--p)' }}
          />
          <div className="relative aspect-[3/4] overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
            <div className="absolute inset-0" style={{ opacity: 'clamp(0, calc(1.3 - var(--p) * 2), 1)', transform: 'scale(calc(1 + var(--p) * 0.05))' }}>
              {closed}
            </div>
            <div className="absolute inset-0" style={{ opacity: 'clamp(0, calc(var(--p) * 2 - 0.7), 1)', transform: 'scale(calc(1.06 - var(--p) * 0.06))' }}>
              {open}
            </div>
          </div>
        </div>
        <p className="mt-6 max-w-md text-center text-sm text-bone/70 italic" style={{ opacity: 'calc(0.35 + var(--p) * 0.65)' }}>
          {caption}
        </p>
        <p aria-hidden className="label mt-3 text-bone/40" style={{ opacity: 'calc(1 - var(--p))' }}>
          {hint} ↓
        </p>
      </div>
    </div>
  );
}

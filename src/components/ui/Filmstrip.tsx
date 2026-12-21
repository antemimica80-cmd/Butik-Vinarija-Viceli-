'use client';

import { Children, useRef, type ReactNode } from 'react';
import { ArrowRight } from './icons';

/**
 * A horizontal, swipeable strip of cards with scroll snapping and prev/next buttons.
 * Native scrolling only moves sideways, so it never "floats" on touch screens.
 */
export function Filmstrip({ children, label, prev, next }: { children: ReactNode; label: string; prev: string; next: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const step = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector('li');
    const w = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: d * w, behavior: 'smooth' });
  };
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul ref={ref} tabIndex={0} className="flex snap-x snap-mandatory gap-6 overflow-x-auto overflow-y-hidden overscroll-x-contain pb-2 [scrollbar-width:none] [touch-action:pan-x_pan-y] focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-scrollbar]:hidden">
        {Children.toArray(children).map((c, i) => (
          <li key={i} className="w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[30%]">
            {c}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" onClick={() => step(-1)} aria-label={prev} className="inline-flex size-11 items-center justify-center border border-bone/25 hover:border-bone/60">
          <ArrowRight size={16} className="rotate-180" />
        </button>
        <button type="button" onClick={() => step(1)} aria-label={next} className="inline-flex size-11 items-center justify-center border border-bone/25 hover:border-bone/60">
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

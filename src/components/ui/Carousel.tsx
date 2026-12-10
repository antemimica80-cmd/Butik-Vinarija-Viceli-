'use client';

import { Children, useState, type ReactNode } from 'react';
import { ArrowRight } from './icons';

/**
 * A quiet, manually navigated carousel: one slide at a time, arrows and dots.
 * Slides stay mounted (only hidden), so images inside keep their own zoom/lightbox.
 */
export function Carousel({ children, label, prev, next }: { children: ReactNode; label: string; prev: string; next: string }) {
  const slides = Children.toArray(children);
  const [i, setI] = useState(0);
  const go = (d: number) => setI((n) => (n + d + slides.length) % slides.length);

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="relative">
        {slides.map((s, n) => (
          <div key={n} hidden={n !== i} aria-roledescription="slide" aria-label={`${n + 1} / ${slides.length}`}>
            {s}
          </div>
        ))}
      </div>
      {slides.length > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <button type="button" onClick={() => go(-1)} aria-label={prev} className="inline-flex size-11 items-center justify-center border border-basalt/20 hover:border-basalt/50">
            <ArrowRight size={16} className="rotate-180" />
          </button>
          <div className="flex gap-2">
            {slides.map((_, n) => (
              <button
                key={n}
                type="button"
                onClick={() => setI(n)}
                aria-label={`${n + 1} / ${slides.length}`}
                aria-current={n === i}
                className={`size-2.5 rounded-full transition-colors ${n === i ? 'bg-plavac' : 'bg-basalt/20 hover:bg-basalt/40'}`}
              />
            ))}
          </div>
          <button type="button" onClick={() => go(1)} aria-label={next} className="inline-flex size-11 items-center justify-center border border-basalt/20 hover:border-basalt/50">
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

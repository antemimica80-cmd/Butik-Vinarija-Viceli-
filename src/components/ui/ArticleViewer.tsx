'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';

export type ArticlePage = { src: string; alt: string; caption: string };

const t = {
  close: { en: 'Close', hr: 'Zatvori' },
  prev: { en: 'Previous page', hr: 'Prethodna stranica' },
  next: { en: 'Next page', hr: 'Sljedeća stranica' },
  zoomIn: { en: 'Tap the page to enlarge it for reading', hr: 'Dodirnite stranicu za povećanje' },
  zoomOut: { en: 'Tap again to fit the screen', hr: 'Ponovno dodirnite za prikaz cijele stranice' },
};

/**
 * A text link that opens scanned pages of an article in a full-screen viewer:
 * page through with arrows/keys/swipe, tap a page to read it at full size (scrollable).
 */
export function ArticleViewer({ label, pages, className = '' }: { label: string; pages: ArticlePage[]; className?: string }) {
  const locale = useLocale() as 'en' | 'hr';
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = (d: number) => {
    setZoomed(false);
    setI((n) => (n + d + pages.length) % pages.length);
  };
  const open = () => {
    setI(0);
    setZoomed(false);
    dialog.current?.showModal();
  };

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    el.addEventListener('keydown', onKey);
    return () => el.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pages.length]);

  const p = pages[i];

  return (
    <>
      <button type="button" onClick={open} className={`underline underline-offset-4 hover:text-ink ${className}`}>
        {label} ↗
      </button>
      <dialog
        ref={dialog}
        aria-label={label}
        className="zoom-dialog m-0 h-full max-h-none w-full max-w-none bg-transparent p-0"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null || zoomed) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        <div className={`h-full w-full bg-basalt/[0.97] ${zoomed ? 'overflow-auto' : 'flex flex-col items-center justify-center gap-3 p-4 md:p-10'}`}>
          {p && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- scanned page shown at full size for reading */}
              <img
                src={p.src}
                alt={p.alt}
                onClick={() => setZoomed((z) => !z)}
                className={zoomed ? 'mx-auto block w-[min(1190px,200vw)] max-w-none cursor-zoom-out md:w-[1190px]' : 'max-h-[calc(100%-5rem)] max-w-full cursor-zoom-in object-contain shadow-2xl'}
              />
              {!zoomed && (
                <div className="text-center">
                  <p className="text-sm text-bone/85">{p.caption}</p>
                  <p className="mt-1 font-mono text-xs text-bone/50">
                    {i + 1} / {pages.length} · {t.zoomIn[locale]}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
        {zoomed && <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-basalt/80 px-3 py-1 font-mono text-xs text-bone/70">{t.zoomOut[locale]}</p>}
        <button type="button" onClick={() => dialog.current?.close()} aria-label={t.close[locale]} className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-bone/10 text-bone hover:bg-bone/20">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        {!zoomed && pages.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={t.prev[locale]} className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-bone/10 text-bone hover:bg-bone/20 md:left-6">
              <span aria-hidden>←</span>
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t.next[locale]} className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-bone/10 text-bone hover:bg-bone/20 md:right-6">
              <span aria-hidden>→</span>
            </button>
          </>
        )}
      </dialog>
    </>
  );
}

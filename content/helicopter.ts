/**
 * Wine Experience · helicopter arrivals (owner, 12 Dec 2026, change 15). Text is the owner's.
 * Always communicated as available on prior arrangement only.
 */
export const helicopter = {
  /** Cinematic loop cut from the estate's helicopter film (Drive: Vicelić/Heli/Compilation.mp4), no audio. */
  video: {
    src1080: '/media/heli/heli-1080.mp4',
    src720: '/media/heli/heli-720.mp4',
    poster: '/media/heli/heli-poster.jpg',
    /** 9:16 cut of the same film for phones held upright (crop chosen per shot). */
    srcVertical: '/media/heli/heli-vertical.mp4',
    posterVertical: '/media/heli/heli-poster-vertical.jpg',
  } as null | { src1080: string; src720: string; poster: string; srcVertical?: string; posterVertical?: string },
  /** Aerial still of the Dingač slope (VIDIKOVAC album), used as poster / fallback. */
  still: '/media/vidikovac/vk-137.jpg',
  eyebrow: { en: 'Private helicopter arrivals', hr: 'Privatni dolazak helikopterom' }, // REVIEW
  title: { en: 'Arrive in extraordinary style.', hr: 'Stignite na izniman način.' }, // REVIEW
  lede: { en: 'Arrive by helicopter directly at our vineyards in Dingač.', hr: 'Doletite helikopterom ravno u naše vinograde na Dingaču.' }, // REVIEW
  body: {
    en: 'Experience the breathtaking beauty of the Pelješac peninsula and the Adriatic coastline from above before joining us for an exclusive private wine tasting, personally hosted by the winemaker.',
    hr: 'Doživite zadivljujuću ljepotu poluotoka Pelješca i jadranske obale iz zraka, a zatim nam se pridružite na ekskluzivnoj privatnoj degustaciji koju osobno vodi vinar.', // REVIEW
  },
  note: {
    en: 'Helicopter arrivals are available upon prior arrangement only.',
    hr: 'Dolazak helikopterom moguć je isključivo uz prethodni dogovor i potvrdu.', // REVIEW
  },
  cta: { en: 'Enquire about helicopter arrival', hr: 'Upit za dolazak helikopterom' }, // REVIEW
  prefill: {
    en: 'Hello, I would like to enquire about a helicopter arrival for a private tasting at Vicelić.',
    hr: 'Pozdrav, zanima me dolazak helikopterom na privatnu degustaciju kod Vicelića.',
  },
  pause: { en: 'Pause video', hr: 'Zaustavi video' },
  play: { en: 'Play video', hr: 'Pokreni video' },
  alt: {
    en: 'The steep Dingač vineyards and the Adriatic seen from the air.',
    hr: 'Strmi vinogradi Dingača i Jadran iz zraka.', // REVIEW
  },
};

/**
 * Core facts about the estate. Source: vicelic.hr (to be verified by the owner).
 * Anything marked TODO is also listed in CONTENT_TODO.md.
 */
export const site = {
  brand: 'Vicelić',
  nameEn: 'Vicelić Boutique Winery',
  nameHr: 'Butik vinarija Vicelić',
  legalName: 'OPG Mateo Vicelić',
  oib: 'TODO', // TODO: OIB for imprint / invoices
  winemaker: 'Mateo Vicelić',
  address: {
    street: 'Pijavičino 33',
    postalCode: '20243',
    city: 'Kuna',
    region: 'Pelješac',
    country: 'Croatia',
    countryHr: 'Hrvatska',
    countryCode: 'HR',
    geo: null as { lat: number; lng: number } | null,
  },
  /**
   * Where every tasting takes place (owner, Dec 2026). NOT the winery in Pijavičino —
   * use this for anything tasting-related: pages, confirmations, calendar, directions.
   */
  tasting: {
    name: 'Vicelić Grand Vineyard Dingač',
    place: { en: 'Dingač · Pelješac · Croatia', hr: 'Dingač · Pelješac · Hrvatska' },
    mapsUrl: 'https://maps.app.goo.gl/xx2khkmUK3qKoag17',
    /** Search used for the embedded Google map (the short link cannot be embedded). */
    mapQuery: 'Vicelić Grand Vineyard Dingač',
  },
  phone: '+385 95 396 8114',
  phoneHref: 'tel:+385953968114',
  whatsapp: '385953968114',
  email: 'mvicelic@gmail.com',
  instagram: { handle: '@butik_vinaria_vicelic', url: 'https://www.instagram.com/butik_vinaria_vicelic/' },
  facebook: { handle: 'boutiquewineryvicelic', url: 'https://www.facebook.com/boutiquewineryvicelic' }, // from the 2025 brochure
  vatRegistered: true,
  vatRate: 0.25,
  currency: 'EUR',
} as const;

export type Site = typeof site;

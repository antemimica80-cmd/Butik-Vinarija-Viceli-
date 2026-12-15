/**
 * Core facts about the estate. Source: vicelic.hr (to be verified by the owner).
 * Anything marked TODO is also listed in CONTENT_TODO.md.
 */
export const site = {
  brand: 'Vicelić',
  nameEn: 'Vicelić Boutique Winery',
  nameHr: 'Butik vinarija Vicelić',
  legalName: 'OPG Mateo Vicelić',
  oib: '41630406160', // owner, 15 Dec 2026
  mibpg: '174617',
  vatId: 'HR41630406160', // the OPG is in the VAT system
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
    /** Exact spot of the tasting terrace (client, 11 Dec 2026): 42°55'01.1"N 17°22'36.9"E. */
    geo: { lat: 42.916959, lng: 17.376922 },
    /** "Get directions": Google Maps navigation straight to the coordinates. */
    mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=42.916959%2C17.376922',
    /** The Google Maps listing (reviews). Earlier short link from the owner: https://maps.app.goo.gl/xx2khkmUK3qKoag17 */
    reviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Vicelić%20Grand%20Vineyard%20Dingač',
    /** Used for the embedded Google map. */
    mapQuery: '42.916959,17.376922',
  },
  phone: '+385 95 396 8114',
  phoneHref: 'tel:+385953968114',
  whatsapp: '385953968114',
  email: 'mvicelic@gmail.com',
  instagram: { handle: '@butik_vinaria_vicelic', url: 'https://www.instagram.com/butik_vinaria_vicelic/' },
  /**
   * Orders outside the EU (owner, Dec 2026): the partner shop by Craft Technology
   * handles the United States, United Kingdom, Switzerland and Norway, duties included.
   * EU orders go through our own shop.
   */
  exportShop: {
    url: 'https://www.wineandmore.com/b2b-shop/?store_id=38981&store_key=IIiN8PPbzauR8AGIC1lqJHlm',
    countries: ['US', 'GB', 'CH', 'NO'],
    qr: '/media/export-shop-qr.png',
    flyer: '/media/vicelic-export-flyer.pdf',
  },
  facebook: { handle: 'boutiquewineryvicelic', url: 'https://www.facebook.com/boutiquewineryvicelic' }, // from the 2025 brochure
  vatRegistered: true,
  vatRate: 0.25,
  currency: 'EUR',
} as const;

export type Site = typeof site;

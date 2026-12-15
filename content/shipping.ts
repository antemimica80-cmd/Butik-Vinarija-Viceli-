/**
 * Shipping zones (owner, 15 Dec 2026): delivery is included in the bottle price; courier DPD.
 * Delivery times and the maximum bottles per order are still to be set by the owner.
 *
 * ⚠ EU: selling wine to consumers in other EU countries means excise duty is due in
 * the buyer's country, usually through a tax representative. The owner switched the
 * EU zone ON (15 Dec 2026, free delivery like Croatia) and will check the excise and
 * admin duties himself before shipping orders. See CONTENT_TODO.md.
 *
 * Outside the EU (US, UK, CH, NO): orders go through the partner shop in site.exportShop.
 */
export type Zone = {
  id: 'hr' | 'eu' | 'pickup';
  enabled: boolean;
  name: { en: string; hr: string };
  countries: string[]; // ISO 3166-1 alpha-2
  rate: number; // EUR, VAT incl., per order
  freeFromBottles: number | null;
  maxBottles: number;
};

export const zones: Zone[] = [
  {
    id: 'hr',
    enabled: true,
    name: { en: 'Croatia', hr: 'Hrvatska' },
    countries: ['HR'],
    rate: 0,
    freeFromBottles: null,
    maxBottles: 60, // TODO: owner to set the maximum per order
  },
  {
    id: 'eu',
    // On, free delivery like Croatia (owner, 15 Dec 2026); excise duties checked by the owner per order.
    enabled: true,
    name: { en: 'European Union', hr: 'Europska unija' },
    countries: ['AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR', 'GR', 'HU', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PL', 'PT', 'RO', 'SE', 'SI', 'SK'],
    rate: 0,
    freeFromBottles: null,
    maxBottles: 60,
  },
  {
    id: 'pickup',
    enabled: true,
    name: { en: 'Collect at the estate', hr: 'Preuzimanje na imanju' },
    countries: [],
    rate: 0,
    freeFromBottles: null,
    maxBottles: 120,
  },
];

export function zoneFor(country: string): Zone | undefined {
  if (country === 'PICKUP') return zones.find((z) => z.id === 'pickup' && z.enabled);
  return zones.find((z) => z.enabled && z.countries.includes(country));
}

export function shippingCost(zone: Zone, bottles: number) {
  if (zone.freeFromBottles !== null && bottles >= zone.freeFromBottles) return 0;
  return zone.rate;
}

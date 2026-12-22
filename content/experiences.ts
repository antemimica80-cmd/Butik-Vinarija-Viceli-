/**
 * Tasting experiences — the estate's two "Wine, vineyard and food pairing" selections
 * (owner's document "Vicelić vineyard tasting selections", 2025). Names, prices (VAT incl.),
 * durations, wines and pairings are the owner's. Prices, guest numbers, times, seasons and the
 * child policy confirmed by the owner on 15 Dec 2026. Winter: on request (location to be set).
 *
 * days: 0 = Sunday … 6 = Saturday. Seasons are MM-DD ranges and may wrap the new year.
 */
import type { Experience } from '../src/lib/content-schema';

const everyDay = [0, 1, 2, 3, 4, 5, 6];
const winter = { en: 'Winter', hr: 'Zima' };
const summer = { en: 'April – October', hr: 'Travanj – listopad' };

export const experiences = [
  {
    slug: 'vineyard-tasting',
    name: 'The Vineyard Tasting',
    tier: 1,
    tagline: {
      en: 'Four wines and olive oil, each with a bite from Pelješac.',
      hr: 'Četiri vina i maslinovo ulje, svako uz zalogaj s Pelješca.', // REVIEW
    },
    description: {
      en: 'A private tasting among the Dingač vines, hosted by the winemaker himself: our winemaking philosophy, our family’s history, and four wines, each paired with a small snack — from this year’s rosé to our Dingač Selekcija.',
      hr: 'Privatna degustacija u vinogradima Dingača koju vodi sam vinar: naša filozofija proizvodnje, povijest naše obitelji i četiri vina, svako uz malu zakusku — od ovogodišnjeg roséa do naše Dingač Selekcije.', // REVIEW
    },
    durationMinutes: 90,
    winesIncluded: 4,
    wines: ['opolo-rose', 'plavac-mali', 'dingac', 'dingac-selekcija'],
    food: {
      en: 'Vicelić olive oil and bread · anchovies and olives · pancetta · hard cheese · dark chocolate',
      hr: 'Vicelić maslinovo ulje i kruh · inćuni i masline · panceta · tvrdi sir · crna čokolada',
    },
    includes: [
      { en: 'Four estate wines, Dingač Selekcija among them', hr: 'Četiri naša vina, među njima Dingač Selekcija' }, // owner, 15 Dec 2026; REVIEW
      { en: 'Vicelić extra virgin olive oil', hr: 'Vicelić ekstra djevičansko maslinovo ulje' },
      { en: 'A snack with every wine', hr: 'Zakuska uz svako vino' },
      { en: 'Private, hosted by the winemaker himself', hr: 'Privatno, uz samog vinara' }, // REVIEW
    ],
    minGuests: 1,
    maxGuests: 30,
    pricePerPerson: 75,
    childPolicy: {
      en: 'Children under 18 come free, with grape juice for them.',
      hr: 'Djeca mlađa od 18 godina ne plaćaju; za njih je sok od grožđa.', // REVIEW
    },
    depositPercent: 30, // owner, 22 Dec 2026: 30 % deposit by Stripe (to be confirmed)
    languages: ['en', 'hr'],
    seasons: [
      { name: summer, from: '04-01', to: '10-31', days: everyDay, slots: ['10:00', '12:00', '14:00', '16:00', '18:00'], onRequestOnly: false }, // owner, 22 Dec 2026
      { name: winter, from: '11-01', to: '03-31', days: everyDay, slots: ['10:00', '12:00', '14:00', '16:00', '18:00'], onRequestOnly: true }, // preferred times for a request
    ],
    capacityPerSlot: 30,
    pairings: [
      { wine: { en: 'Vicelić extra virgin olive oil', hr: 'Vicelić ekstra djevičansko maslinovo ulje' }, food: { en: 'with bread', hr: 's kruhom' } },
      { wine: { en: 'Opolo Rosé 2025', hr: 'Opolo rosé 2025' }, food: { en: 'anchovies and olives', hr: 'inćuni i masline' } },
      { wine: { en: 'Plavac Mali 2025', hr: 'Plavac mali 2025' }, food: { en: 'pancetta', hr: 'panceta' } },
      { wine: { en: 'Dingač Superiore 2022', hr: 'Dingač Superiore 2022' }, food: { en: 'hard cheese', hr: 'tvrdi sir' } },
      { wine: { en: 'Dingač Selekcija 2024', hr: 'Dingač Selekcija 2024' }, food: { en: 'dark chocolate', hr: 'crna čokolada' } },
    ],
    imageSlot: 'guests-vineyard-sip', // owner, 15 Dec 2026
    gallery: ['guests-three-vineyard', 'guests-dingac-board', 'guests-couple', 'guests-girl-glass-vineyard', 'guests-terrace-sea', 'guests-vineyard-glass-sea'], // owner, 21 Dec 2026: replace 859/860/861
    proposalValues: false,
  },
  {
    slug: 'vineyard-table',
    name: 'The Vineyard Table',
    tier: 2,
    tagline: {
      en: 'An intimate private lunch or dinner among the vines.',
      hr: 'Intimni privatni ručak ili večera među trsovima.', // REVIEW
    },
    description: {
      en: 'Our four wines, each served with a course of the Adriatic — wild oysters, Dalmatian sea bass, beef carpaccio, bottarga — at a private table in the Dingač vineyard, with the story of the wines and the family.',
      hr: 'Naša četiri vina, svako uz jedno jelo Jadrana — divlje kamenice, dalmatinski brancin, goveđi carpaccio, butarga — za privatnim stolom u vinogradu Dingač, uz priču o vinima i obitelji.', // REVIEW
    },
    durationMinutes: 120,
    winesIncluded: 4,
    wines: ['opolo-rose', 'plavac-mali', 'dingac', 'dingac-selekcija'],
    food: {
      en: 'Olive oil and bread · wild oysters · sea bass sashimi · beef carpaccio · bottarga',
      hr: 'Maslinovo ulje i kruh · divlje kamenice · sashimi od brancina · goveđi carpaccio · butarga', // REVIEW
    },
    includes: [
      { en: 'Four estate wines, Dingač Selekcija among them', hr: 'Četiri naša vina, među njima Dingač Selekcija' }, // owner, 15 Dec 2026; REVIEW
      { en: 'A private lunch or dinner, five courses', hr: 'Privatni ručak ili večera, pet sljedova' }, // REVIEW
      { en: 'A table set in the vineyard', hr: 'Stol postavljen u vinogradu' }, // REVIEW
      { en: 'Private, hosted by the winemaker himself', hr: 'Privatno, uz samog vinara' }, // REVIEW
    ],
    minGuests: 2,
    maxGuests: 15,
    pricePerPerson: 150,
    childPolicy: {
      en: 'Children under 18 come free, with grape juice for them.',
      hr: 'Djeca mlađa od 18 godina ne plaćaju; za njih je sok od grožđa.', // REVIEW
    },
    depositPercent: 30, // owner, 22 Dec 2026: 30 % deposit by Stripe (to be confirmed)
    languages: ['en', 'hr'],
    seasons: [
      { name: summer, from: '04-01', to: '10-31', days: everyDay, slots: ['11:00', '13:30', '16:00', '18:30'], onRequestOnly: false }, // owner, 22 Dec 2026
      { name: winter, from: '11-01', to: '03-31', days: everyDay, slots: ['11:00', '13:30', '16:00', '18:30'], onRequestOnly: true }, // preferred times for a request
    ],
    capacityPerSlot: 15,
    pairings: [
      { wine: { en: 'Vicelić extra virgin olive oil', hr: 'Vicelić ekstra djevičansko maslinovo ulje' }, food: { en: 'with bread', hr: 's kruhom' } },
      { wine: { en: 'Opolo Rosé 2025', hr: 'Opolo rosé 2025' }, food: { en: 'wild oysters', hr: 'divlje kamenice' } },
      { wine: { en: 'Plavac Mali 2025', hr: 'Plavac mali 2025' }, food: { en: 'Dalmatian sea bass sashimi', hr: 'dalmatinski sashimi od brancina' } },
      { wine: { en: 'Dingač Superiore 2022', hr: 'Dingač Superiore 2022' }, food: { en: 'beef carpaccio', hr: 'goveđi carpaccio' } },
      { wine: { en: 'Dingač Selekcija 2024', hr: 'Dingač Selekcija 2024' }, food: { en: 'bottarga — cured coastal caviar', hr: 'butarga — sušeni kavijar s obale' } },
    ],
    imageSlot: 'guests-three-table', // owner, 15 Dec 2026
    gallery: ['guests-two-toast-sea', 'guests-couple-laugh', 'guests-board-bottle', 'vineyard-tasting', 'guests-rose-glass', 'rose-toast-swing'], // owner, 21 Dec 2026: 14 + 9 replace decanter + olive oil
    proposalValues: false,
  },
] satisfies Experience[];

export const lowestPrice = Math.min(...experiences.map((e) => (typeof e.pricePerPerson === 'number' ? e.pricePerPerson : Infinity)));

/**
 * Tasting experiences — the estate's two "Wine, vineyard and food pairing" selections
 * (owner's document "Vicelić vineyard tasting selections", 2025). Names, prices (VAT incl.),
 * durations, wines and pairings are the owner's. Guest numbers, times, seasons and the
 * child policy are still PROPOSAL VALUES (proposalValues: true) — see CONTENT_TODO.md.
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
      en: 'A guided tasting among the Dingač vines: our winemaking philosophy, our family’s history, and four wines, each paired with a small snack — from this year’s rosé to an archive Dingač.',
      hr: 'Vođena degustacija u vinogradima Dingača: naša filozofija proizvodnje, povijest naše obitelji i četiri vina, svako uz malu zakusku — od ovogodišnjeg roséa do arhivskog Dingača.', // REVIEW
    },
    durationMinutes: 90,
    winesIncluded: 4,
    wines: ['opolo-rose', 'plavac-mali', 'dingac', 'dingac-archive'],
    food: {
      en: 'Vicelić olive oil and bread · anchovies and olives · pancetta · hard cheese · dark chocolate',
      hr: 'Vicelić maslinovo ulje i kruh · inćuni i masline · panceta · tvrdi sir · crna čokolada',
    },
    includes: [
      { en: 'Four estate wines, one from the archive', hr: 'Četiri vina, jedno iz arhive' }, // REVIEW
      { en: 'Vicelić extra virgin olive oil', hr: 'Vicelić ekstra djevičansko maslinovo ulje' },
      { en: 'A snack with every wine', hr: 'Zakuska uz svako vino' },
      { en: 'A guided tasting in the vineyard', hr: 'Vođena degustacija u vinogradu' },
    ],
    minGuests: 1,
    maxGuests: 12,
    pricePerPerson: 70,
    childPolicy: {
      en: 'Children welcome. Grape juice for them, free of charge.',
      hr: 'Djeca su dobrodošla. Za njih sok od grožđa, besplatno.', // REVIEW
    },
    depositPercent: 100,
    languages: ['en', 'hr'],
    seasons: [
      { name: summer, from: '04-01', to: '10-31', days: everyDay, slots: ['11:00', '14:00', '17:30'], onRequestOnly: false },
      { name: winter, from: '11-01', to: '03-31', days: everyDay, slots: ['12:00'], onRequestOnly: true },
    ],
    capacityPerSlot: 12,
    schedule: [
      { minute: 0, text: { en: 'Welcome in the vineyard. Vicelić extra virgin olive oil with bread.', hr: 'Dobrodošlica u vinogradu. Vicelić ekstra djevičansko maslinovo ulje s kruhom.' } }, // REVIEW
      { minute: 15, text: { en: 'Opolo Rosé 2024 with anchovies and olives.', hr: 'Opolo rosé 2024 uz inćune i masline.' } },
      { minute: 35, text: { en: 'Plavac Mali 2020 with pancetta.', hr: 'Plavac mali 2020 uz pancetu.' } },
      { minute: 55, text: { en: 'Dingač 2020 with hard cheese.', hr: 'Dingač 2020 uz tvrdi sir.' } },
      { minute: 75, text: { en: 'Archive Dingač Selection 2018 with dark chocolate.', hr: 'Arhivska selekcija Dingač 2018 uz crnu čokoladu.' } },
    ],
    imageSlot: 'keepers-table-food',
    proposalValues: true,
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
    wines: ['opolo-rose', 'plavac-mali', 'dingac', 'dingac-archive'],
    food: {
      en: 'Olive oil and bread · wild oysters · sea bass sashimi · beef carpaccio · bottarga',
      hr: 'Maslinovo ulje i kruh · divlje kamenice · sashimi od brancina · goveđi carpaccio · butarga', // REVIEW
    },
    includes: [
      { en: 'Four estate wines, one from the archive', hr: 'Četiri vina, jedno iz arhive' }, // REVIEW
      { en: 'A private lunch or dinner, five courses', hr: 'Privatni ručak ili večera, pet sljedova' }, // REVIEW
      { en: 'A table set in the vineyard', hr: 'Stol postavljen u vinogradu' }, // REVIEW
      { en: 'A guided tasting with the family', hr: 'Vođena degustacija s obitelji' }, // REVIEW
    ],
    minGuests: 2,
    maxGuests: 8,
    pricePerPerson: 150,
    childPolicy: {
      en: 'Children welcome. Grape juice for them, free of charge.',
      hr: 'Djeca su dobrodošla. Za njih sok od grožđa, besplatno.', // REVIEW
    },
    depositPercent: 100,
    languages: ['en', 'hr'],
    seasons: [
      { name: summer, from: '04-01', to: '10-31', days: everyDay, slots: ['13:00', '19:00'], onRequestOnly: false },
      { name: winter, from: '11-01', to: '03-31', days: everyDay, slots: ['13:00'], onRequestOnly: true },
    ],
    capacityPerSlot: 8,
    schedule: [
      { minute: 0, text: { en: 'To the table in the vineyard. Vicelić olive oil with bread.', hr: 'Za stol u vinogradu. Vicelić maslinovo ulje s kruhom.' } }, // REVIEW
      { minute: 20, text: { en: 'Opolo Rosé 2024 with wild oysters.', hr: 'Opolo rosé 2024 uz divlje kamenice.' } },
      { minute: 45, text: { en: 'Plavac Mali 2020 with Dalmatian sea bass sashimi.', hr: 'Plavac mali 2020 uz dalmatinski sashimi od brancina.' } }, // REVIEW
      { minute: 70, text: { en: 'Dingač 2020 with beef carpaccio.', hr: 'Dingač 2020 uz goveđi carpaccio.' } },
      { minute: 95, text: { en: 'Archive Dingač Selection 2018 with bottarga.', hr: 'Arhivska selekcija Dingač 2018 uz butargu.' } }, // REVIEW
    ],
    imageSlot: 'vineyard-tasting',
    proposalValues: true,
  },
] satisfies Experience[];

export const lowestPrice = Math.min(...experiences.map((e) => (typeof e.pricePerPerson === 'number' ? e.pricePerPerson : Infinity)));

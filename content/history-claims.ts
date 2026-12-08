/**
 * Every historical or scientific claim used on the site lives here, once.
 * Pages reference claims by id — never restate them in other copy.
 *
 * `verified: false` until the owner (or a cited source) confirms it.
 * Wording rule: Dingač is presented as "Croatia's grand cru" / "the grand cru of the Adriatic"
 * as a positioning. Croatia has NO legal "Grand Cru" classification — never imply one.
 */
import type { HistoryClaim } from '../src/lib/content-schema';

export const historyClaims = {
  'pdo-1961': {
    year: '1961',
    text: {
      en: 'Dingač became the first Croatian wine with a legally protected designation of origin.',
      hr: 'Dingač je postao prvo hrvatsko vino sa zakonski zaštićenim podrijetlom.', // REVIEW
    },
    source: 'TODO: cite the 1961 protection (e.g. official gazette or a wine authority source)',
    verified: false,
  },
  'bordeaux-19c': {
    year: '19th c.',
    yearHr: '19. st.',
    text: {
      en: 'Dingač wine was traded to Bordeaux, where it was used for blending.',
      hr: 'Vino s Dingača prodavalo se u Bordeaux, gdje se koristilo za kupažu.', // REVIEW
    },
    source: 'TODO: historical source for the Bordeaux trade',
    verified: false,
  },
  'mirosevic-interview': {
    year: '2020',
    text: {
      en: '“For a number of reasons Dingač is a story of its own. It must not be mixed with the rest of Pelješac, nor with the other terroirs where Plavac Mali thrives… Dingač is the authentic Croatian grand cru.” — Dr. Nikola Mirošević',
      hr: '„Dingač je zbog niza razloga priča za sebe. On se ne smije miješati s ostatkom Pelješca, kao ni s drugim terroirima na kojima uspijeva plavac mali… Dingač je autentični hrvatski grand cru.” — dr. Nikola Mirošević',
    },
    // An expert's opinion in an interview, quoted and attributed — not a legal classification.
    source: 'Dr. Nikola Mirošević, interview “Hrvatska bi trebala dobiti svoje grand i premier cru položaje”, Kult Plave Kamenice, 5 January 2020.',
    verified: true,
  },
  'tunnel-1973': {
    year: '1973',
    text: {
      en: 'The growers of Dingač dug a tunnel through the hill by hand to reach their vineyards.',
      hr: 'Vinogradari s Dingača ručno su prokopali tunel kroz brdo kako bi došli do svojih vinograda.', // REVIEW
    },
    source: 'TODO: local history source for the Dingač tunnel (year and how it was dug)',
    verified: false,
  },
  'organic-certified': {
    year: '2017',
    text: {
      en: 'Since 2017 the Vicelić vineyards have been certified organic.',
      hr: 'Od 2017. godine vinogradi obitelji Vicelić imaju ekološki certifikat.', // REVIEW
    },
    // Corrected 24 Nov 2026: it is NOT the only certified organic Dingač — never claim exclusivity.
    source: 'Owner\'s "Our Story" (HR) text; certificate HR-EKO-04.191-0001428.2025.001, control body Biotechnicon Poduzetnički centar d.o.o. (HR-EKO-04), valid 30 Dec 2025 – 31 Dec 2026 (Dingač and Plavac Mali wines, grapes).',
    verified: true,
  },
  'cadastre-1836': {
    year: '1836',
    text: {
      en: 'On the Austrian cadastral map of 1836, Dingač is divided into Superior, Inferior and Dingač; the Vicelić parcels lie in Dingač Superior.',
      hr: 'Na austrijskoj katastarskoj karti iz 1836. Dingač je podijeljen na Superior, Inferior i Dingač; parcele obitelji Vicelić nalaze se u Dingaču Superior.', // REVIEW
    },
    source: 'Slobodna Dalmacija, 11 Feb 2024 (interview with Mateo Vicelić; map found by his father). TODO: a copy of the map.',
    verified: true,
  },
  'prague-1935': {
    year: '1935',
    text: {
      en: 'The family\'s bottled Dingač was exported and drunk in Prague — the largest wine production on Pelješac at the time.',
      hr: 'Obiteljski Dingač u bocama izvozio se i pio u Pragu — bila je to tada najveća proizvodnja vina na Pelješcu.', // REVIEW
    },
    source: 'Estate catalogue and the owner\'s wine texts (Drive, Dec 2026). TODO: archive document or photograph, if one exists.',
    verified: true,
  },
} satisfies Record<string, HistoryClaim & { yearHr?: string }>;

export type ClaimId = keyof typeof historyClaims;

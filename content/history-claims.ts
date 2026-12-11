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
  'pdo-1964': {
    year: '1964',
    text: {
      en: 'Dingač was Croatia’s first protected wine-growing area, granted international protection under the Geneva Convention in 1964.',
      hr: 'Dingač je bio prvo zaštićeno vinogorje u Hrvatskoj, s međunarodnom zaštitom prema Ženevskoj konvenciji iz 1964. godine.', // REVIEW
    },
    // Owner, Dec 2026 (replaces the earlier 1961 / 1962 dates).
    source: 'Owner (Dec 2026); Dingač – čuveno dalmatinsko vino, Matica hrvatska, Split, 1964.',
    verified: true,
  },
  'ragusa-15c': {
    year: '15th century · Republic of Ragusa',
    yearHr: '15. stoljeće · Dubrovačka Republika',
    text: {
      en: 'As early as the 15th century, during the Republic of Ragusa, Dingač wines commanded three to four times the price of other fine Dalmatian wines.',
      hr: 'Već u 15. stoljeću, u doba Dubrovačke Republike, vina s Dingača postizala su tri do četiri puta višu cijenu od drugih vrhunskih dalmatinskih vina.', // REVIEW
    },
    source: 'Official Dingač PDO specification, Croatian Ministry of Agriculture; Dingač – čuveno dalmatinsko vino, Matica hrvatska, Split, 1964 (https://www.tehnologijahrane.com/knjiga/dingac-cuveno-dalmatinsko-vino).',
    verified: true,
  },
  'bordeaux-19c': {
    year: '19th c.',
    yearHr: '19. st.',
    text: {
      en: 'Dingač wine was traded to Bordeaux, where it was used for blending.',
      hr: 'Vino s Dingača prodavalo se u Bordeaux, gdje se koristilo za kupažu.', // REVIEW
    },
    // Source given by the client, 11 Dec 2026 (the page could not be opened from the build environment).
    source: 'Hrvatska enciklopedija, “vinska klauzula”, Leksikografski zavod Miroslav Krleža (https://www.enciklopedija.hr/clanak/vinska-klauzula).',
    verified: true,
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
    // Local common knowledge; no source needed (client, 11 Dec 2026). Shown without a footnote.
    source: 'Local history of Dingač (owner).',
    verified: true,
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

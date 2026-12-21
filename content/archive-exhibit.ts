/**
 * Trial version (owner, 21 Dec 2026, mail "THE FAMILY – Family Archives"): the family archive as a
 * small private museum — chronological, original Croatian names kept, with a short English explanation.
 * Shown on /family/archive only (noindex) until the owner chooses between this and the current section.
 * Facts are only what can be read on the documents or what the owner wrote; nothing is added.
 */
import type { ImageSlotId } from './image-slots';

type L = { en: string; hr: string };
/** An original name or figure as printed/written on the document, with its meaning. */
export type Term = { original: string; meaning: L };
export type Exhibit = { slot: ImageSlotId; terms: Term[]; text: L; zoomCaption: L };
export type Chapter = { year: string; era: L; exhibits: Exhibit[] };

export const archiveExhibit = {
  meta: {
    title: { en: 'From Our Family Archives', hr: 'Iz našeg obiteljskog arhiva' },
    description: {
      en: 'Original documents from the Vicelić family archive: cooperative papers from 1914, 1960 and 1967, grape purchase cards and handwritten harvest records.',
      hr: 'Originalni dokumenti iz arhiva obitelji Vicelić: zadružni papiri iz 1914., 1960. i 1967., otkupne kartice grožđa i rukom pisane evidencije berbi.', // REVIEW
    },
  },
  preview: { en: 'Trial version · for comparison', hr: 'Probna verzija · za usporedbu' },
  eyebrow: { en: 'From Our Family Archives', hr: 'Iz našeg obiteljskog arhiva' },
  title: { en: 'History, preserved on paper.', hr: 'History, preserved on paper.' }, // owner's line, kept in English
  titleHr: 'Povijest, sačuvana na papiru.', // REVIEW
  suitcaseCaption: {
    en: 'The old leather family suitcase — opened after decades.',
    hr: 'Stari obiteljski kožni kovčeg — otvoren nakon desetljeća.', // REVIEW
  },
  scrollHint: { en: 'Scroll to open', hr: 'Pomaknite za otvaranje' },
  chapters: [
    {
      year: '1914',
      era: { en: 'Austro-Ugarska · Austria-Hungary', hr: 'Austro-Ugarska' },
      exhibits: [
        {
          slot: 'archive-1914-savez',
          terms: [
            { original: 'Zadružni savez u Splitu', meaning: { en: 'The Cooperative Union in Split', hr: 'Zadružni savez u Splitu' } },
            { original: 'Austro-Ugarska, 1914.', meaning: { en: 'Austria-Hungary, 1914', hr: 'Austro-Ugarska, 1914.' } },
          ],
          text: {
            en: 'The engraved letterhead of the Cooperative Union in Split, from the last years of Austria-Hungary — kept in the family suitcase with the stamps still on the papers.',
            hr: 'Gravirano zaglavlje Zadružnog saveza u Splitu iz posljednjih godina Austro-Ugarske — sačuvano u obiteljskom kovčegu, s pečatima još na papirima.', // REVIEW
          },
          zoomCaption: { en: 'Zadružni savez u Splitu — the Cooperative Union in Split, Austria-Hungary.', hr: 'Zadružni savez u Splitu, Austro-Ugarska.' },
        },
        {
          slot: 'archive-1914-letter',
          terms: [
            { original: 'Seoska blagajna', meaning: { en: 'The village savings bank', hr: 'Seoska blagajna' } },
            { original: 'Split, 22. rujna 1914.', meaning: { en: 'Split, 22 September 1914', hr: 'Split, 22. rujna 1914.' } },
          ],
          text: {
            en: 'A typed letter from the Cooperative Union to the Seoska blagajna, the village savings bank — dated Split, 22 September 1914.',
            hr: 'Strojem pisano pismo Zadružnog saveza Seoskoj blagajni — Split, 22. rujna 1914.', // REVIEW
          },
          zoomCaption: { en: 'Seoska blagajna — a letter to the village savings bank, Split, 22 September 1914.', hr: 'Pismo Seoskoj blagajni, Split, 22. rujna 1914.' },
        },
      ],
    },
    {
      year: '1960',
      era: { en: 'PZ Gornji Dingač – Pijavičino', hr: 'PZ Gornji Dingač – Pijavičino' },
      exhibits: [
        {
          slot: 'archive-1960',
          terms: [
            { original: 'PZ Gornji Dingač – Pijavičino', meaning: { en: 'The Gornji Dingač agricultural cooperative, Pijavičino', hr: 'Poljoprivredna zadruga Gornji Dingač, Pijavičino' } },
            { original: 'Domaćinstvo Vicelić', meaning: { en: 'The Vicelić household', hr: 'Domaćinstvo Vicelić' } },
            { original: '4. VIII. 1960.', meaning: { en: '4 August 1960', hr: '4. kolovoza 1960.' } },
          ],
          text: {
            en: 'After the war the family carried on within the cooperative. On the green Gornji Dingač letterhead, a certificate made out to the Vicelić household — Pijavičino, 4 August 1960.',
            hr: 'Nakon rata obitelj nastavlja unutar zadruge. Na zelenom zaglavlju Gornjeg Dingača, potvrda na ime domaćinstva Vicelić — Pijavičino, 4. kolovoza 1960.', // REVIEW
          },
          zoomCaption: { en: 'PZ Gornji Dingač, Pijavičino, 4 August 1960 — made out to the Vicelić household.', hr: 'PZ Gornji Dingač, Pijavičino, 4. 8. 1960. — na ime domaćinstva Vicelić.' },
        },
        {
          slot: 'archive-grape-statement',
          terms: [{ original: 'Obračun otkupljenog grožđa', meaning: { en: 'Statement of the grapes bought by the cooperative', hr: 'Obračun otkupljenog grožđa' } }],
          text: {
            en: 'Every harvest ended on paper: the cooperative’s statement of the grapes it bought, the kilos and totals entered by hand.',
            hr: 'Svaka berba završila je na papiru: zadružni obračun otkupljenog grožđa, s kilogramima i ukupnim iznosima upisanima rukom.', // REVIEW
          },
          zoomCaption: { en: 'Obračun otkupljenog grožđa — the statement of purchased grapes.', hr: 'Obračun otkupljenog grožđa.' },
        },
      ],
    },
    {
      year: '1967',
      era: { en: 'Dingač – Poljoprivredna zadruga Potomje', hr: 'Dingač – Poljoprivredna zadruga Potomje' },
      exhibits: [
        {
          slot: 'archive-1967-potomje',
          terms: [
            { original: '„Dingač” – Poljoprivredna zadruga Potomje', meaning: { en: 'The Dingač agricultural cooperative, Potomje', hr: 'Poljoprivredna zadruga „Dingač”, Potomje' } },
            { original: 'Grožđe · Datum', meaning: { en: 'Grapes · date — each card dated by hand, 1967', hr: 'Grožđe · datum — svaka kartica datirana rukom, 1967.' } },
          ],
          text: {
            en: 'A card for every delivery of grapes to the cooperative in Potomje, the original dates written in by hand.',
            hr: 'Kartica za svaku isporuku grožđa zadruzi u Potomju, s originalnim datumima upisanima rukom.', // REVIEW
          },
          zoomCaption: { en: '“Dingač” – Potomje: grape purchase cards, 1967.', hr: 'Otkupne kartice „Dingač” – Potomje, 1967.' },
        },
        {
          slot: 'archive-1967-sugar-26',
          terms: [
            { original: 'Vicelić Mato', meaning: { en: 'The family name, handwritten', hr: 'Prezime obitelji, napisano rukom' } },
            { original: 'Šećera 24 · 26', meaning: { en: 'Grape sugar readings of 24 and 26 — exceptionally high', hr: 'Slador grožđa 24 i 26 — iznimno visoko' } },
          ],
          text: {
            en: 'Made out to Mato Vicelić. The sugar in his grapes was recorded at 24 — and 26. Exceptionally high values, then as now.',
            hr: 'Na ime Mata Vicelića. Slador njegova grožđa zabilježen je na 24 — i 26. Iznimno visoke vrijednosti, i tada i danas.', // REVIEW
          },
          zoomCaption: { en: 'Vicelić Mato — grape sugar 24 and 26, written by hand.', hr: 'Vicelić Mato — slador 24 i 26, upisano rukom.' },
        },
        {
          slot: 'archive-1967-sugar-25',
          terms: [{ original: 'VICELIĆ · Šećera 25', meaning: { en: 'The surname in capitals, sugar 25', hr: 'Prezime velikim slovima, slador 25' } }],
          text: {
            en: 'Another card, another hand: VICELIĆ in capitals, sugar 25.',
            hr: 'Još jedna kartica, druga ruka: VICELIĆ velikim slovima, slador 25.', // REVIEW
          },
          zoomCaption: { en: 'VICELIĆ — grape sugar 25.', hr: 'VICELIĆ — slador 25.' },
        },
        {
          slot: 'archive-1967-bundles',
          terms: [{ original: 'Evidencije berbi', meaning: { en: 'Handwritten harvest records', hr: 'Rukom pisane evidencije berbi' } }],
          text: {
            en: 'Bundles of cards and harvest records, tied and kept for decades — the paper memory of the vineyard.',
            hr: 'Snopovi kartica i evidencija berbi, svezani i čuvani desetljećima — papirnato pamćenje vinograda.', // REVIEW
          },
          zoomCaption: { en: 'Bundles of purchase cards and handwritten harvest records.', hr: 'Snopovi otkupnih kartica i rukom pisanih evidencija berbi.' },
        },
      ],
    },
  ] as Chapter[],
  closing: 'Generations change. The land remains.',
  back: { en: 'Back to The Family', hr: 'Natrag na Obitelj' },
};

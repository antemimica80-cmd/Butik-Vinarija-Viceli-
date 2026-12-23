/**
 * The Dingač page — the authority page. Historical and scientific statements come
 * ONLY from history-claims.ts (by id) and are footnoted to their source.
 * Wording rule: "grand cru" is a positioning, never a legal classification.
 */
import type { ClaimId } from './history-claims';

export const dingacPage = {
  meta: {
    description: {
      en: 'Dingač: a singular terroir on Pelješac, Croatia’s first protected wine origin. Three suns, white stone, a tunnel dug by hand.',
      hr: 'Dingač: jedinstven terroir na Pelješcu, prvo zaštićeno podrijetlo vina u Hrvatskoj. Tri sunca, bijeli kamen, tunel iskopan rukama.', // REVIEW
    },
  },
  hero: {
    eyebrow: { en: 'The grand cru of the Adriatic', hr: 'Grand cru Jadrana' }, // REVIEW
    title: { en: 'Dingač.', hr: 'Dingač.' },
    lede: {
      en: 'One slope on the Pelješac peninsula, falling from the ridge straight into the sea. It has been known for its wine for longer than anyone here can remember.',
      hr: 'Jedan obronak na poluotoku Pelješcu koji pada s grebena ravno u more. Po vinu je poznat dulje nego što se itko ovdje može sjetiti.', // REVIEW
    },
  },
  slope: {
    label: { en: 'I · The terroir', hr: 'I · Terroir' },
    title: { en: 'Too steep for machines. Just right for the vine.', hr: 'Prestrmo za strojeve. Taman za lozu.' }, // REVIEW
    body: {
      en: 'The vines stand alone, each one trained low as a bush — en gobelet — so the wind cannot take them and the stone can warm them. Everything is done by hand: pruning, tending, harvest. The terroir decides how much it will give.',
      hr: 'Trsovi stoje sami, svaki uzgojen nisko kao grm — u gobelet — da ih vjetar ne odnese, a kamen ugrije. Sve se radi rukama: rezidba, njega, berba. Terroir odlučuje koliko će dati.', // REVIEW
    },
  },
  stone: {
    label: { en: 'II · The stone', hr: 'II · Kamen' },
    title: { en: 'White limestone, red earth, very little of either.', hr: 'Bijeli vapnenac, crvena zemlja, vrlo malo i jednog i drugog.' }, // REVIEW
    body: {
      en: 'The soil is shallow, red and stony. Roots go down into the rock looking for water. The stone holds the day’s heat and gives it back to the vines after the sun has gone.',
      hr: 'Tlo je plitko, crveno i kamenito. Korijenje ide duboko u stijenu tražeći vodu. Kamen zadržava dnevnu toplinu i vraća je lozi kad sunce zađe.', // REVIEW
    },
  },
  suns: {
    label: { en: 'III · Three suns', hr: 'III · Tri sunca' },
    title: { en: 'Sky, sea, stone.', hr: 'Nebo, more, kamen.' }, // REVIEW
    subtitle: { en: 'We call it triple insolation.', hr: 'Mi to zovemo trostruka insolacija.' }, // owner, Dec 2026; HR REVIEW
    body: {
      en: 'In Dingač the vine gets three suns: the sun from the sky, the sun thrown back off the sea, and the heat stored in the white stone. It is why the grapes ripen as they do here, and nowhere else quite the same way.',
      hr: 'Na Dingaču loza dobiva tri sunca: sunce s neba, sunce koje se odbija od mora i toplinu pohranjenu u bijelom kamenu. Zato grožđe ovdje sazrijeva onako kako sazrijeva, i nigdje drugdje baš tako.', // REVIEW
    },
  },
  protected: {
    label: { en: 'IV · Protected', hr: 'IV · Zaštićeno' },
    claim: 'pdo-1964' as ClaimId,
    title: { en: 'Croatia’s first protected wine origin.', hr: 'Prvo zaštićeno podrijetlo vina u Hrvatskoj.' }, // REVIEW
  },
  tunnel: {
    label: { en: 'V · The tunnel', hr: 'V · Tunel' },
    claim: 'tunnel-1973' as ClaimId,
    body: {
      en: 'The hill stands between the village and the vines. The growers went through it.',
      hr: 'Brdo stoji između sela i vinograda. Vinogradari su prošli kroz njega.', // REVIEW
    },
  },
  /**
   * Owner, 14 Dec 2026 (change 16): the Austrian cadastre of 1836. All Vicelić vineyards in Dingač lie
   * within the area marked "Dingac Superiore". Speak ONLY of Dingac Superiore — no other positions.
   * The owner's EN/HR texts were not attached; this wording is ours, owner to approve.
   */
  superiore: {
    label: { en: 'VI · Dingac Superiore', hr: 'VI · Dingac Superiore' },
    year: '1836',
    title: { en: 'Written on the map in 1836.', hr: 'Upisano na kartu 1836.' }, // REVIEW
    body: [
      {
        en: 'In 1836 surveyors of the Austrian Empire mapped Pelješac parcel by parcel for the land cadastre. On the sheet for Pijavičino, a clerk wrote two words across our slope by hand: Dingac Superiore.',
        hr: 'Godine 1836. geodeti Austrijskog Carstva izmjerili su Pelješac česticu po česticu za zemljišni katastar. Na listu za Pijavičino službenik je preko naše padine rukom upisao dvije riječi: Dingac Superiore.', // REVIEW
      },
      {
        en: 'Every one of our vineyards in Dingač lies within that area. Already then, its parcels were coloured lilac and drawn with small vine symbols: recorded as vineyard.',
        hr: 'Svi naši vinogradi na Dingaču nalaze se unutar tog područja. Već su tada njegove čestice obojene ljubičasto i ucrtane malim simbolima vinove loze: upisane kao vinograd.', // REVIEW
      },
      {
        en: 'Nearly two centuries later, our family still cultivates the same hillside and the same plots, vine by vine, by hand.', // owner, 15 Dec 2026
        hr: 'Gotovo dva stoljeća kasnije, naša obitelj i dalje obrađuje istu padinu i iste parcele, trs po trs, rukama.', // owner, 15 Dec 2026
      },
    ],
    caption: {
      en: 'Original Austrian cadastral maps of 1836, showing the historic vineyard plots of Dingac Superiore, marked in lilac with vine symbols.',
      hr: 'Originalne austrijske katastarske karte iz 1836., s povijesnim vinogradarskim česticama Dingac Superiore, označenima ljubičasto sa simbolima vinove loze.', // REVIEW
    },
    details: [
      { slot: 'ks-hand', title: { en: 'The name, in the surveyor’s hand', hr: 'Ime, rukom geodeta' } },
      // Owner, 14 Dec 2026 (16.2): only OUR vineyard parcels (lilac, with vine symbols), cut from his circled map.
      { slot: 'ks-vines', title: { en: 'Our vineyards in 1836: lilac, with vine symbols', hr: 'Naši vinogradi 1836.: ljubičasto, sa simbolima loze' } },
      { slot: 'ks-vines-2', title: { en: 'Our vineyards lower on the slope', hr: 'Naši vinogradi niže na padini' } },
      { slot: 'ks-piavicino', title: { en: 'Pijavičino, 1836', hr: 'Pijavičino, 1836.' } },
    ],
    wide: [
      { slot: 'ks-area', title: { en: 'The vineyard slope of Dingac Superiore', hr: 'Vinogradarska padina Dingac Superiore' } },
      { slot: 'ks-coast', title: { en: 'The sheet for Pijavičino and the coast', hr: 'List za Pijavičino i obalu' } },
    ],
    openFull: { en: 'Open the full map', hr: 'Otvori cijelu kartu' }, // REVIEW
    closing: { en: 'Documented in 1836. Cultivated for generations.', hr: 'Zabilježeno 1836. Njegovano generacijama.' }, // REVIEW
  },
  science: {
    label: { en: 'VII · The record', hr: 'VII · Zapis' }, // REVIEW
    title: { en: 'What the record shows.', hr: 'Što pokazuje zapis.' }, // REVIEW
    claims: ['ragusa-15c', 'bordeaux-19c', 'mirosevic-interview'] as ClaimId[],
  },
  sources: {
    title: { en: 'Sources', hr: 'Izvori' },
    pending: { en: 'Source to be added — claim not yet verified.', hr: 'Izvor će biti dodan — tvrdnja još nije provjerena.' },
  },
  cta: {
    title: { en: 'Stand on it.', hr: 'Stanite na njega.' }, // REVIEW
    body: { en: 'The best way to understand Dingač is a glass of it, on its terroir.', hr: 'Dingač se najbolje razumije uz čašu, na njegovom terroiru.' }, // REVIEW
    book: { en: 'Book a tasting', hr: 'Rezerviraj degustaciju' },
    wines: { en: 'The wines', hr: 'Vina' },
  },
};

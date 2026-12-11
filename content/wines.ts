/**
 * The three wines. Technical data from vicelic.hr — the owner should check it against the labels.
 * Prices and vintages are TBD (see CONTENT_TODO.md).
 */
import type { Wine } from '../src/lib/content-schema';

export const wines = [
  {
    slug: 'dingac',
    name: 'Dingač',
    style: { en: 'Red · Dingač PDO', hr: 'Crno · ZOI Dingač' }, // REVIEW
    vintage: 'TBD',
    price: 'TBD',
    bottleSlot: 'bottle-dingac',
    dossierSlot: 'dossier-dingac',
    summary: {
      en: 'The estate wine, certified organic. Old gobelet vines on shallow red soil and white stone, above the sea.',
      hr: 'Vino imanja, ekološki certificirano. Stari trsovi u gobeletu na plitkoj crvenici i bijelom kamenu, iznad mora.', // REVIEW
    },
    sheet: {
      parcel: { en: 'Dingač', hr: 'Dingač' },
      soil: { en: 'Red, shallow, stony', hr: 'Crvenica, plitka, kamenita' }, // REVIEW
      area: '4 ha', // owner, Dec 2026: four hectares
      variety: 'Plavac Mali',
      rootstock: 'Richter 110',
      density: { en: '10,000 vines/ha', hr: '10.000 trsova/ha' }, // REVIEW
      training: { en: 'En gobelet', hr: 'Gobelet' },
      harvest: { en: 'By hand, with selection', hr: 'Ručna berba i selekcija' }, // REVIEW
      fermentation: {
        en: 'Stainless steel, temperature-controlled. Wild yeast.',
        hr: 'Inox, uz kontrolu temperature. Divlji kvasci.', // REVIEW
      },
      ageing: {
        en: '14–18 months in 225 L barriques, French and American oak, 50% new, 50% used',
        hr: '14–18 mjeseci u barrique bačvama od 225 L, francuski i američki hrast, 50 % novih, 50 % korištenih', // REVIEW
      },
      bottles: 10000, // owner, Dec 2026: 10,000–15,000 depending on the vintage
      bottlesMax: 15000,
    },
    tasting: {
      en: 'Black cherry, plum, dried fig. Mediterranean herbs, wild sage, dried lavender. With age: dark chocolate, tobacco, sweet spice, a mineral line.',
      hr: 'Crna trešnja, šljiva, suha smokva. Mediteransko bilje, divlja kadulja, suha lavanda. S godinama: tamna čokolada, duhan, slatki začini, mineralnost.', // REVIEW
    },
    serve: {
      glass: { en: 'Burgundy glass', hr: 'Čaša za burgundac' }, // REVIEW
      temperature: '18 °C',
      // Dec 2026: from the estate's tasting menus and Croatian pairing guides (Total Croatia News, Wine&more).
      pairing: {
        en: 'Pašticada, lamb from under the peka, game and wild boar, aged hard cheese',
        hr: 'Pašticada, janjetina ispod peke, divljač i vepar, zreli tvrdi sir', // REVIEW
      },
      ageing: { en: 'Drinking now. Will age.', hr: 'Spremno sada. Može odležati.' }, // REVIEW
    },
  },
  {
    slug: 'plavac-mali',
    name: 'Plavac Mali',
    style: { en: 'Red', hr: 'Crno' },
    vintage: 'TBD',
    price: 'TBD',
    bottleSlot: 'bottle-plavac',
    dossierSlot: 'dossier-plavac',
    summary: {
      en: 'Light, almost translucent. The terroir at its most direct. Serve it slightly cool.',
      hr: 'Lagano, gotovo prozirno. Terroir u najizravnijem obliku. Poslužite lagano rashlađeno.', // REVIEW
    },
    sheet: {
      parcel: { en: 'TBD', hr: 'TBD' }, // TODO: parcel name
      soil: { en: 'Red, deep, little stone', hr: 'Crvenica, duboka, malo kamena' }, // REVIEW
      area: '1 ha',
      variety: 'Plavac Mali',
      rootstock: 'Richter 110',
      density: { en: '10,000 vines/ha', hr: '10.000 trsova/ha' }, // REVIEW
      training: { en: 'En gobelet', hr: 'Gobelet' },
      harvest: { en: 'By hand', hr: 'Ručna berba' },
      fermentation: { en: 'Wild yeast', hr: 'Divlji kvasci' },
      ageing: {
        en: '10–12 months in used French and American oak',
        hr: '10–12 mjeseci u korištenim bačvama od francuskog i američkog hrasta', // REVIEW
      },
      bottles: 3500,
    },
    tasting: {
      en: 'Light in body, almost transparent in colour. Lots of red fruit and herbs, minimal tannin. A summer red that can be served chilled.',
      hr: 'Lagano tijelo, gotovo prozirna boja. Puno crvenog voća i bilja, minimalno tanina. Ljetno crno vino koje se može poslužiti rashlađeno.', // REVIEW
    },
    serve: {
      glass: { en: 'Burgundy glass', hr: 'Čaša za burgundac' }, // REVIEW
      temperature: '15 °C',
      pairing: {
        en: 'Tuna steak, grilled lamb and beef, Dalmatian pršut and pancetta',
        hr: 'Odrezak tune, janjetina i govedina s gradela, dalmatinski pršut i panceta', // REVIEW
      },
      ageing: { en: 'Ready to drink. Will keep.', hr: 'Spremno sada. Može odležati.' }, // REVIEW
    },
  },
  {
    slug: 'opolo-rose',
    name: 'Opolo Rosé',
    style: { en: 'Rosé', hr: 'Rosé' },
    vintage: 'TBD',
    price: 'TBD',
    bottleSlot: 'bottle-rose',
    dossierSlot: 'dossier-rose',
    summary: {
      en: 'Plavac Mali, pale and dry. Limestone terraces, a short time on the skins.',
      hr: 'Plavac mali, blijed i suh. Vapnenačke terase, kratka maceracija.', // REVIEW
    },
    sheet: {
      parcel: { en: 'TBD', hr: 'TBD' }, // TODO: parcel name
      soil: { en: 'Limestone and terra rossa, well drained', hr: 'Vapnenac i crvenica, dobro drenirano' }, // REVIEW
      area: '0.8 ha',
      variety: 'Plavac Mali',
      rootstock: 'Richter 110',
      density: { en: '9,000 vines/ha', hr: '9.000 trsova/ha' }, // REVIEW
      training: { en: 'En gobelet', hr: 'Gobelet' },
      harvest: { en: 'By hand', hr: 'Ručna berba' },
      fermentation: { en: 'Wild yeast. Short skin contact.', hr: 'Divlji kvasci. Kratka maceracija.' }, // REVIEW
      ageing: { en: '4–6 months on fine lees in steel', hr: '4–6 mjeseci na finom talogu u inoxu' }, // REVIEW
      bottles: 2500,
    },
    tasting: {
      en: 'Bright, pale salmon. Wild strawberries, rose petals, citrus peel and a touch of Mediterranean herbs. Crisp and refreshing, juicy red berries over a subtle mineral backbone; medium acidity, an elegant finish.',
      hr: 'Svijetla, blijedo lososova boja. Šumske jagode, latice ruže, korica citrusa i dašak mediteranskog bilja. Svježe i pitko, sočno crveno bobičasto voće uz suptilnu mineralnost; srednja kiselost, elegantan završetak.', // REVIEW
    },
    serve: {
      glass: { en: 'Tulip glass', hr: 'Čaša u obliku tulipana' }, // REVIEW
      temperature: '10–12 °C',
      pairing: {
        en: 'Ston oysters, grilled fish and prawns, anchovies and olives, summer salads',
        hr: 'Stonske kamenice, riba i škampi s gradela, inćuni i masline, ljetne salate', // REVIEW
      },
      ageing: { en: 'Drink young', hr: 'Piti mlado' }, // REVIEW
    },
  },
] satisfies Wine[];

export const totalBottles = wines.reduce((n, w) => n + w.sheet.bottles, 0);

/** Labels for the wine overview and the dossier pages. */
export const winesCopy = {
  overview: {
    eyebrow: { en: 'The Wines', hr: 'Vina' },
    title: { en: 'Three wines. One grape. No shortcuts.', hr: 'Tri vina. Jedna sorta. Bez prečaca.' }, // REVIEW
    lede: {
      en: 'Three expressions of Plavac Mali, grown in our own vineyards on the Pelješac peninsula. Hand-harvested, fermented exclusively with wild yeasts and crafted with minimal intervention. All our wines — Dingač, Plavac Mali and Rosé — are certified organic. We ship our wines directly to customers across Croatia and the European Union, and through our partner shop to the United States, the United Kingdom, Switzerland and Norway.',
      hr: 'Tri izraza plavca malog, uzgojena u našim vinogradima na poluotoku Pelješcu. Ručno brana, fermentirana isključivo divljim kvascima i rađena uz minimalnu intervenciju. Sva naša vina — Dingač, Plavac mali i Rosé — ekološki su certificirana. Vina šaljemo izravno kupcima diljem Hrvatske i Europske unije, a preko partnerskog shopa i u SAD, Ujedinjeno Kraljevstvo, Švicarsku i Norvešku.', // owner, Dec 2026; HR REVIEW
    },
    open: { en: 'View & buy', hr: 'Pogledajte i kupite' }, // REVIEW
    total: { en: 'bottles in all, the three wines together', hr: 'boca ukupno, sva tri vina zajedno' }, // REVIEW
  },
  dossier: { en: 'Dossier', hr: 'Dosje' },
  estate: { en: 'Estate file', hr: 'Spis imanja' }, // REVIEW
  vintage: { en: 'Current vintage', hr: 'Trenutna berba' },
  price: { en: 'Price', hr: 'Cijena' },
  tbd: { en: 'to be confirmed', hr: 'za potvrdu' },
  tasting: { en: 'Tasting note', hr: 'Opis okusa' }, // REVIEW
  sheet: { en: 'Technical sheet', hr: 'Tehnički list' },
  serve: { en: 'Serving', hr: 'Posluživanje' },
  fields: {
    parcel: { en: 'Parcel', hr: 'Položaj' },
    soil: { en: 'Soil', hr: 'Tlo' },
    area: { en: 'Area', hr: 'Površina' },
    variety: { en: 'Variety', hr: 'Sorta' },
    rootstock: { en: 'Rootstock', hr: 'Podloga' },
    density: { en: 'Density', hr: 'Gustoća sadnje' },
    training: { en: 'Training', hr: 'Uzgoj' },
    harvest: { en: 'Harvest', hr: 'Berba' },
    fermentation: { en: 'Fermentation', hr: 'Fermentacija' },
    ageing: { en: 'Ageing', hr: 'Dozrijevanje' },
    bottles: { en: 'Bottles produced', hr: 'Proizvedeno boca' },
    glass: { en: 'Glass', hr: 'Čaša' },
    temperature: { en: 'Temperature', hr: 'Temperatura' },
    pairing: { en: 'At the table', hr: 'Uz jelo' }, // REVIEW
    drink: { en: 'Drink', hr: 'Pijenje' }, // REVIEW
  },
  method: {
    en: 'Certified organic · Hand-harvested · Wild yeast · No enzymes, no additives',
    hr: 'Ekološki certificirano · Ručna berba · Divlji kvasci · Bez enzima i dodataka', // REVIEW
  },
  /** For a wine that is not on the organic certificate (Opolo Rosé, Dec 2026). */
  methodUncertified: {
    en: 'Hand-harvested · Wild yeast · No enzymes, no additives',
    hr: 'Ručna berba · Divlji kvasci · Bez enzima i dodataka', // REVIEW
  },
  bottlesLine: { en: 'bottles.', hr: 'boca.' },
  worldwide: { en: 'Worldwide.', hr: 'Na cijelom svijetu.' }, // REVIEW
  buy: { en: 'Buy bottles', hr: 'Kupite boce' },
  gallery: { en: 'More of this wine', hr: 'Još o ovom vinu' }, // REVIEW
  taste: { en: 'Taste it on its terroir', hr: 'Kušajte ga na njegovom terroiru' }, // REVIEW
  shopSoon: { en: 'Online shop: prices to be confirmed.', hr: 'Web-trgovina: cijene za potvrdu.' }, // REVIEW
  prev: { en: 'Previous dossier', hr: 'Prethodni dosje' },
  next: { en: 'Next dossier', hr: 'Sljedeći dosje' },
  all: { en: 'All wines', hr: 'Sva vina' },
};

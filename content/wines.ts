/**
 * The four wines. Vintages, positions and technical data from the owner (15 Dec 2026);
 * anything still unconfirmed stays as it was on vicelic.hr. All wines certified organic since 2017.
 */
import type { Wine } from '../src/lib/content-schema';

export const wines = [
  {
    slug: 'dingac',
    name: 'Dingač Superiore',
    style: { en: 'Red · Dingač PDO · the modern expression', hr: 'Crno · ZOI Dingač · moderni izraz' }, // REVIEW
    vintage: 2022,
    price: 35,
    bottleSlot: 'bottle-dingac',
    dossierSlot: 'dossier-dingac',
    summary: {
      en: 'The modern expression of traditional Dingač. Elegant, complex and easy to drink, with a creamy texture — and the authentic character of the position kept intact.',
      hr: 'Moderan izraz tradicionalnog Dingača. Elegantno, kompleksno i pitko vino kremaste teksture, uz očuvan autentičan karakter položaja.', // REVIEW
    },
    // Owner, 15 Dec 2026.
    story: [
      {
        en: 'We make it with today’s tools — stainless-steel tanks and temperature-controlled fermentation — so that the fruit and the place speak clearly. The grapes come from our vineyards within the historic position of Dingac Superiore, named on the Austrian cadastre of 1836.',
        hr: 'Radimo ga uz današnju tehnologiju — inox tankove i kontrolu temperature fermentacije — kako bi voće i položaj jasno progovorili. Grožđe dolazi iz naših vinograda unutar povijesnog položaja Dingac Superiore, upisanog u austrijski katastar iz 1836.', // REVIEW
      },
    ],
    sheet: {
      parcel: { en: 'Dingač Superiore', hr: 'Dingač Superiore' },
      soil: { en: 'Red, shallow, stony', hr: 'Crvenica, plitka, kamenita' }, // REVIEW
      area: '4 ha', // owner, Dec 2026: four hectares
      variety: 'Plavac Mali',
      rootstock: 'Richter 110',
      density: { en: '10,000 vines/ha', hr: '10.000 trsova/ha' }, // REVIEW
      training: { en: 'En gobelet', hr: 'Gobelet' },
      harvest: { en: 'By hand, with selection', hr: 'Ručna berba i selekcija' }, // REVIEW
      fermentation: {
        en: 'Spontaneous, with natural yeasts. Stainless steel, temperature-controlled.',
        hr: 'Spontana, na prirodnim kvascima. Inox, uz kontrolu temperature.', // REVIEW
      },
      ageing: {
        en: '14–18 months in 225 L French and American oak barrels, about 50% new',
        hr: '14–18 mjeseci u bačvama od 225 L, francuski i američki hrast, oko 50 % novih', // REVIEW
      },
      sugar: { en: 'About 2 g/L', hr: 'Oko 2 g/L' },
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
    vintage: 2025,
    price: 18,
    bottleSlot: 'bottle-plavac',
    dossierSlot: 'dossier-plavac',
    summary: {
      en: 'Light, almost translucent. The terroir at its most direct. Serve it slightly cool.',
      hr: 'Lagano, gotovo prozirno. Terroir u najizravnijem obliku. Poslužite lagano rashlađeno.', // REVIEW
    },
    sheet: {
      parcel: { en: 'Sut Andrija', hr: 'Sut Andrija' },
      soil: { en: 'Deep red soil (terra rossa)', hr: 'Duboka crvenica' }, // REVIEW
      area: '1 ha',
      variety: 'Plavac Mali',
      planted: '2008',
      rootstock: 'Richter 110',
      density: { en: '10,000 vines/ha', hr: '10.000 trsova/ha' }, // REVIEW
      training: { en: 'En gobelet', hr: 'Gobelet' },
      harvest: { en: 'By hand', hr: 'Ručna berba' },
      fermentation: { en: 'Spontaneous, with natural yeasts', hr: 'Spontana, na prirodnim kvascima' }, // REVIEW
      ageing: {
        en: '10–12 months in used 225 L oak barrels',
        hr: '10–12 mjeseci u korištenim hrastovim bačvama od 225 L', // REVIEW
      },
      alcohol: '13%',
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
    vintage: 2025,
    price: 18,
    bottleSlot: 'bottle-rose',
    dossierSlot: 'dossier-rose',
    summary: {
      en: 'Plavac Mali, pale and dry. From the same vineyard as our Plavac Mali, a short time on the skins.',
      hr: 'Plavac mali, blijed i suh. Iz istog vinograda kao naš Plavac mali, uz kratku maceraciju.', // REVIEW
    },
    sheet: {
      // Owner, 15 Dec 2026: same vineyard and vineyard data as the Plavac Mali.
      parcel: { en: 'Sut Andrija', hr: 'Sut Andrija' },
      soil: { en: 'Deep red soil (terra rossa)', hr: 'Duboka crvenica' }, // REVIEW
      variety: 'Plavac Mali',
      planted: '2008',
      rootstock: 'Richter 110',
      density: { en: '10,000 vines/ha', hr: '10.000 trsova/ha' }, // REVIEW
      training: { en: 'En gobelet', hr: 'Gobelet' },
      harvest: { en: 'By hand', hr: 'Ručna berba' },
      fermentation: { en: 'Natural yeasts. Short skin contact.', hr: 'Prirodni kvasci. Kratka maceracija.' }, // REVIEW
      ageing: { en: '4–6 months on fine lees in steel', hr: '4–6 mjeseci na finom talogu u inoxu' }, // REVIEW — not yet confirmed by the owner
      alcohol: '12.8%',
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
  {
    // Owner, 15 Dec 2026: the fourth wine. 65 € incl. VAT and delivery, about 500 bottles a year, limited.
    // Never show how many bottles are left. Bottle photo: owner, 16 Dec 2026.
    slug: 'dingac-selekcija',
    name: 'Dingač Selekcija',
    style: { en: 'Red · Dingač PDO · the traditional expression', hr: 'Crno · ZOI Dingač · tradicionalni izraz' }, // REVIEW
    vintage: 2024, // owner, 15 Dec 2026 (poured at the tastings as Dingač Selekcija 2024)
    price: 65,
    bottleSlot: 'bottle-selekcija',
    dossierSlot: 'dossier-selekcija',
    summary: {
      en: 'Dingač as our great-grandfather made it. Traditional and rustic, from our oldest vineyard in the heart of Dingac Superiore.',
      hr: 'Dingač kakav je radio naš pradjed. Tradicionalan i rustikalan, iz našeg najstarijeg vinograda u srcu Dingača Superiore.', // REVIEW
    },
    story: [
      {
        en: 'The grapes come from the vineyard our great-grandfather planted some 120 to 130 years ago — the oldest we have, in the heart of Dingac Superiore.',
        hr: 'Grožđe dolazi iz vinograda koji je naš pradjed posadio prije otprilike 120 do 130 godina — našeg najstarijeg, u srcu Dingača Superiore.', // REVIEW
      },
      {
        en: 'We make it the way it was made in our family then: the wine ferments on its own, with natural yeasts, in large vessels and without temperature control, then rests two years in used barrique barrels. It reaches about 17% alcohol by itself and keeps around 10 g/L of residual sugar.',
        hr: 'Radimo ga onako kako se u našoj obitelji nekad radilo: vino spontano fermentira na prirodnim kvascima, u velikim posudama i bez kontrole temperature, a zatim dvije godine odležava u korištenim barrique bačvama. Samo od sebe dosegne oko 17 % alkohola i zadrži oko 10 g/L ostatka šećera.', // REVIEW
      },
      {
        // Owner, 21 Dec 2026: in his own voice.
        en: 'It is the wine that keeps our family’s traditional way of making Dingač alive — and the one closest to my heart. Only around 500 bottles are produced each year.',
        hr: 'To je vino koje čuva tradicionalni način na koji naša obitelj radi Dingač — i ono koje mi je najbliže srcu. Svake godine proizvede se samo oko 500 boca.', // REVIEW
      },
    ],
    sheet: {
      parcel: { en: 'Dingač Superiore — our oldest vineyard', hr: 'Dingač Superiore — naš najstariji vinograd' }, // REVIEW
      soil: { en: 'Red, shallow, stony', hr: 'Crvenica, plitka, kamenita' }, // REVIEW
      variety: 'Plavac Mali',
      planted: 'c. 1895–1905',
      training: { en: 'En gobelet', hr: 'Gobelet' },
      harvest: { en: 'By hand', hr: 'Ručna berba' },
      fermentation: {
        en: 'Spontaneous, natural yeasts, large vessels, no temperature control',
        hr: 'Spontana, prirodni kvasci, velike posude, bez kontrole temperature', // REVIEW
      },
      ageing: { en: 'Two years in used barriques', hr: 'Dvije godine u korištenim barrique bačvama' }, // REVIEW
      alcohol: 'c. 17%',
      sugar: { en: 'About 10 g/L (official category to follow the analysis)', hr: 'Oko 10 g/L (službena kategorija prema analizi)' }, // REVIEW
      bottles: 500,
    },
    tasting: {
      en: 'A powerful, traditional Dingač: naturally high in alcohol, with a touch of sweetness. Full tasting note with the current vintage.',
      hr: 'Snažan, tradicionalni Dingač: prirodno visokog alkohola, s dozom slatkoće. Puni opis okusa uz trenutnu berbu.', // REVIEW
    },
    serve: {
      glass: { en: 'Burgundy glass', hr: 'Čaša za burgundac' }, // REVIEW
      temperature: '16–18 °C',
      pairing: {
        en: 'Aged hard cheese, dark chocolate, dried figs',
        hr: 'Zreli tvrdi sir, tamna čokolada, suhe smokve', // REVIEW
      },
      ageing: { en: 'Drinking now. Will age for many years.', hr: 'Spremno sada. Može dugo odležati.' }, // REVIEW
    },
  },
] satisfies Wine[];

export const totalBottles = wines.reduce((n, w) => n + w.sheet.bottles, 0);

/** Labels for the wine overview and the dossier pages. */
export const winesCopy = {
  overview: {
    eyebrow: { en: 'The Wines', hr: 'Vina' },
    title: { en: 'Four wines. One grape. No shortcuts.', hr: 'Četiri vina. Jedna sorta. Bez prečaca.' }, // REVIEW
    lede: {
      en: 'Four expressions of Plavac Mali, grown in our own vineyards on the Pelješac peninsula — two of them Dingač: the modern Dingač Superiore and the traditional Dingač Selekcija. Hand-harvested, fermented with natural yeasts and crafted with minimal intervention. All our wines are certified organic since 2017. Delivery across Croatia and the European Union is included in the price; through our partner shop we also ship to the United States, the United Kingdom, Switzerland and Norway.',
      hr: 'Četiri izraza plavca malog, uzgojena u našim vinogradima na poluotoku Pelješcu — od toga dva Dingača: moderni Dingač Superiore i tradicionalna Dingač Selekcija. Ručno brana, fermentirana na prirodnim kvascima i rađena uz minimalnu intervenciju. Sva naša vina ekološki su certificirana od 2017. Dostava na području Hrvatske i Europske unije uključena je u cijenu, a preko partnerskog shopa šaljemo i u SAD, Ujedinjeno Kraljevstvo, Švicarsku i Norvešku.', // owner, Dec 2026; HR REVIEW
    },
    open: { en: 'View & buy', hr: 'Pogledajte i kupite' }, // REVIEW
    total: { en: 'bottles in all, the four wines together', hr: 'boca ukupno, sva četiri vina zajedno' }, // REVIEW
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
    planted: { en: 'Planted', hr: 'Godina sadnje' },
    alcohol: { en: 'Alcohol', hr: 'Alkohol' },
    sugar: { en: 'Residual sugar', hr: 'Ostatak šećera' },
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
  limited: { en: 'Limited availability', hr: 'Ograničena dostupnost' }, // REVIEW
  prev: { en: 'Previous dossier', hr: 'Prethodni dosje' },
  next: { en: 'Next dossier', hr: 'Sljedeći dosje' },
  all: { en: 'All wines', hr: 'Sva vina' },
};

/**
 * Shop catalogue. Prices are VAT-inclusive EUR. PROPOSAL VALUES (proposalPrices: true)
 * chosen for the pitch — the owner confirms them (see CONTENT_TODO.md).
 * A "case" is n bottles of one wine. (No gift box: not on offer — owner, Dec 2026.)
 */
type L = { en: string; hr: string };

/** Retail prices confirmed by the owner (15 Dec 2026): VAT and delivery included. */
export const proposalPrices = false;

/** Price of one bottle, per wine. */
export const bottlePrice: Record<string, number> = {
  dingac: 35,
  'plavac-mali': 18,
  'opolo-rose': 18,
  'dingac-selekcija': 65,
};

/**
 * Availability, not stock counts (owner, 15 Dec 2026: never show how many bottles are left).
 * Each wine is either Available (OPEN_STOCK bottles) or Sold Out (0), switched in /admin.
 */
export const OPEN_STOCK = 10000;
export const initialStock: Record<string, number> = Object.fromEntries(Object.keys(bottlePrice).map((w) => [w, OPEN_STOCK]));

export type Format = { sku: string; label: L; bottles: Record<string, number>; price: number };
export type Product = {
  slug: string;
  name: string;
  kind: 'wine' | 'gift';
  bottleSlot: string;
  /** Optional extra images on the product page. */
  detailSlots?: string[];
  summary: L;
  formats: Format[];
};

export const caseOf = (wine: string, n: 1 | 3 | 6): Format => ({
  sku: `${wine}-${n}`,
  label: n === 1 ? { en: 'Bottle, 0.75 L', hr: 'Boca, 0,75 L' } : { en: `Case of ${n}`, hr: `Kutija od ${n} boca` }, // REVIEW
  bottles: { [wine]: n },
  price: bottlePrice[wine] * n,
});

export const shopCopy = {
  eyebrow: { en: 'Shop', hr: 'Trgovina' },
  title: { en: 'From the cellar, to your table.', hr: 'Iz podruma, na vaš stol.' }, // REVIEW
  lede: {
    en: 'Any number of bottles, mixed as you like. Delivery across Croatia is included in the price.',
    hr: 'Bilo koji broj boca, kombinirajte po želji. Dostava diljem Hrvatske uključena je u cijenu.', // REVIEW
  },
  proposal: { en: 'Proposal prices — to be confirmed by the estate.', hr: 'Predložene cijene — potvrđuje vinarija.' },
  from: { en: 'from', hr: 'od' },
  vatIncl: { en: 'incl. VAT and delivery in Croatia', hr: 's PDV-om i dostavom po Hrvatskoj' }, // REVIEW
  format: { en: 'Format', hr: 'Pakiranje' },
  quantity: { en: 'Quantity', hr: 'Količina' },
  add: { en: 'Add to cart', hr: 'Dodaj u košaricu' },
  added: { en: 'Added', hr: 'Dodano' },
  viewCart: { en: 'View cart', hr: 'Pogledaj košaricu' },
  soldOut: { en: 'Sold out', hr: 'Rasprodano' },
  left: { en: 'Only {n} left', hr: 'Još samo {n}' }, // REVIEW
  dossier: { en: 'Read the dossier', hr: 'Pročitajte dosje' },
  giftEyebrow: { en: 'Gift', hr: 'Poklon' },
  shipsTo: {
    en: 'Free delivery across Croatia, or collect at the estate. Other EU countries: write to us and we will arrange it. United States, United Kingdom, Switzerland and Norway: through our partner shop.',
    hr: 'Besplatna dostava diljem Hrvatske ili preuzimanje na imanju. Ostale zemlje EU: pišite nam i dogovorit ćemo dostavu. SAD, Ujedinjeno Kraljevstvo, Švicarska i Norveška: putem našeg partnerskog shopa.', // REVIEW
  },
  exportShop: {
    eyebrow: { en: 'Outside the EU', hr: 'Izvan EU' },
    title: { en: 'United States, United Kingdom, Switzerland, Norway.', hr: 'SAD, Ujedinjeno Kraljevstvo, Švicarska, Norveška.' },
    body: {
      en: 'For these countries we ship through our partner shop (Craft Technology). Prices include all export costs — excise, customs and the labels each country requires — and the delivery cost to your door is shown upfront. Order online, or at the winery after your tasting.',
      hr: 'U ove zemlje šaljemo preko našeg partnerskog shopa (Craft Technology). Cijene uključuju sve izvozne troškove — trošarine, carine i oznake koje svaka zemlja traži — a trošak dostave do vrata vidi se unaprijed. Naručite online ili u vinariji nakon degustacije.', // REVIEW
    },
    cta: { en: 'Open the partner shop', hr: 'Otvorite partnerski shop' },
    qr: { en: 'Scan to open the shop on your phone', hr: 'Skenirajte za otvaranje shopa na mobitelu' },
    flyer: { en: 'Download the flyer (PDF)', hr: 'Preuzmite letak (PDF)' },
    cart: {
      en: 'For this country we ship through our partner shop, with all export costs included.',
      hr: 'U ovu zemlju šaljemo preko našeg partnerskog shopa, sa svim uključenim izvoznim troškovima.', // REVIEW
    },
    group: { en: 'Outside the EU — partner shop', hr: 'Izvan EU — partnerski shop' },
  },
  cart: {
    title: { en: 'Your cart', hr: 'Vaša košarica' },
    empty: { en: 'Your cart is empty.', hr: 'Vaša je košarica prazna.' },
    browse: { en: 'Browse the wines', hr: 'Pogledajte vina' }, // REVIEW
    remove: { en: 'Remove', hr: 'Ukloni' },
    subtotal: { en: 'Subtotal', hr: 'Međuzbroj' },
    shipping: { en: 'Shipping', hr: 'Dostava' },
    free: { en: 'Free', hr: 'Besplatno' },
    total: { en: 'Total', hr: 'Ukupno' },
    vatNote: { en: 'Includes {vat} VAT (25%)', hr: 'Uključuje {vat} PDV-a (25 %)' },
    freeFrom: { en: 'Free shipping in Croatia from {n} bottles.', hr: 'Besplatna dostava u Hrvatskoj od {n} boca.' }, // REVIEW
    bottles: { en: '{n} bottles', hr: 'boca: {n}' },
    more: { en: 'Add more wines', hr: 'Dodajte još vina' }, // REVIEW
    add: { en: 'Add', hr: 'Dodaj' },
    inCart: { en: '{n} in cart', hr: 'u košarici: {n}' }, // REVIEW
    continue: { en: 'Continue shopping', hr: 'Nastavite kupovati' }, // REVIEW
  },
  checkout: {
    delivery: { en: 'Delivery', hr: 'Dostava' },
    country: { en: 'Country', hr: 'Država' },
    pickup: { en: 'Collect at the estate (free)', hr: 'Preuzimanje na imanju (besplatno)' }, // REVIEW
    name: { en: 'Full name', hr: 'Ime i prezime' },
    email: { en: 'Email', hr: 'E-pošta' },
    phone: { en: 'Phone', hr: 'Telefon' },
    phoneHint: { en: 'For the courier.', hr: 'Za dostavljača.' },
    street: { en: 'Street and number', hr: 'Ulica i broj' },
    postal: { en: 'Postal code', hr: 'Poštanski broj' },
    city: { en: 'City', hr: 'Grad' },
    notes: { en: 'Delivery notes', hr: 'Napomena za dostavu' },
    terms: {
      en: 'I am 18 or older and accept the {terms}. An adult must sign for the delivery.',
      hr: 'Imam 18 ili više godina i prihvaćam {terms}. Pošiljku mora preuzeti punoljetna osoba.', // REVIEW
    },
    termsLink: { en: 'terms of purchase', hr: 'uvjete kupnje' },
    pay: { en: 'Pay {total} securely', hr: 'Platite {total} sigurno' },
    paying: { en: 'Opening secure payment…', hr: 'Otvaramo sigurno plaćanje…' },
    notAvailable: {
      en: 'For delivery to other EU countries, write to us (mvicelic@gmail.com or WhatsApp +385 95 396 8114) and we will arrange it.',
      hr: 'Za dostavu u ostale zemlje EU pišite nam (mvicelic@gmail.com ili WhatsApp +385 95 396 8114) i dogovorit ćemo dostavu.', // REVIEW
    },
    other: { en: 'Other EU country — write to us', hr: 'Druga država EU — pišite nam' }, // REVIEW
    errors: {
      out_of_stock: { en: 'Some bottles just sold out. Please check your cart.', hr: 'Dio boca upravo je rasprodan. Provjerite košaricu.' }, // REVIEW
      zone: { en: 'We cannot ship to that country.', hr: 'U tu državu ne možemo slati.' },
      invalid: { en: 'Please check the highlighted fields.', hr: 'Provjerite označena polja.' },
      generic: { en: 'Something went wrong. Please try again.', hr: 'Nešto nije u redu. Pokušajte ponovno.' },
    },
  },
  ordered: {
    eyebrow: { en: 'Order confirmed', hr: 'Narudžba potvrđena' },
    title: { en: 'The bottles are on their way.', hr: 'Boce su na putu.' }, // REVIEW
    pickupTitle: { en: 'Your bottles are waiting at the estate.', hr: 'Vaše boce čekaju na imanju.' }, // REVIEW
    sentTo: { en: 'A confirmation has been sent to {email}.', hr: 'Potvrda je poslana na {email}.' },
    reference: { en: 'Order', hr: 'Narudžba' },
    pendingTitle: { en: 'Confirming your payment…', hr: 'Potvrđujemo vaše plaćanje…' },
    failedTitle: { en: 'This order was not completed.', hr: 'Ova narudžba nije dovršena.' },
    failedBody: { en: 'No payment was taken.', hr: 'Ništa nije naplaćeno.' },
    deliverTo: { en: 'Delivery to', hr: 'Dostava na' },
    pickup: { en: 'Collect at the estate', hr: 'Preuzimanje na imanju' },
  },
};

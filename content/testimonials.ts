/**
 * Guest reviews — real, public Google Maps reviews of "Vicelić Grand Vineyard Dingač"
 * (screenshots from the client, 11 Dec 2026). All five stars.
 *
 * Rules: quote the guest's own words exactly (the English original); never invent or polish
 * a quote. The HR text is our translation and is labelled as one on the page.
 * Names are shortened to first name + initial.
 */
export type Testimonial = {
  /** The guest's own words, exactly as written (original language: English). */
  quote: string;
  /** Our Croatian translation, shown on the HR site with a "translated" note. */
  quoteHr: string;
  author: string;
  platform: 'Google' | 'Tripadvisor';
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Stunning views and great wine tasting/pairing with little tapas-style dishes. Mateo, the winemaker, has a remarkable story everyone should hear and the wines he makes are just amazing. Even if you don't like Plavac too much, you're gonna love his!",
    quoteHr:
      'Prekrasan pogled i odlična degustacija vina uz male zalogaje u stilu tapasa. Mateo, vinar, ima izvanrednu priču koju bi svatko trebao čuti, a vina koja radi jednostavno su nevjerojatna. Čak i ako vam plavac nije osobito drag, njegov ćete zavoljeti!', // REVIEW
    author: 'Srdjan M.',
    platform: 'Google',
  },
  {
    quote: 'The view. The food. Mateo. The wine. Idyllic doesn’t begin to describe it.',
    quoteHr: 'Pogled. Hrana. Mateo. Vino. Idilično je preslaba riječ.', // REVIEW
    author: 'Jay M.',
    platform: 'Google',
  },
  {
    quote:
      'If you come to Croatia, you must come to this vineyard. The wine fantastic and the host and the food pairings with each of the wines you taste are out of this world. And the view is spectacular almost otherworldly.',
    quoteHr:
      'Ako dođete u Hrvatsku, morate doći u ovaj vinograd. Vino je fantastično, a domaćin i jela uz svako vino koje kušate nisu s ovog svijeta. A pogled je spektakularan, gotovo nestvaran.', // REVIEW
    author: 'Steve G.',
    platform: 'Google',
  },
  {
    quote: 'Fantastic private tasting. Great wines and great views.',
    quoteHr: 'Fantastična privatna degustacija. Odlična vina i prekrasan pogled.', // REVIEW
    author: 'Lacy M.',
    platform: 'Google',
  },
  {
    quote: 'This is a must see stop when visiting Croatia! The wine and view is out of this world!!!!!',
    quoteHr: 'Ovo je obavezna stanica kad posjetite Hrvatsku! Vino i pogled nisu s ovog svijeta!', // REVIEW
    author: 'Pat M.',
    platform: 'Google',
  },
  {
    quote: 'Amazing views and great wine. A must do!',
    quoteHr: 'Nevjerojatan pogled i odlično vino. Obavezno!', // REVIEW
    author: 'Cassandra M.',
    platform: 'Google',
  },
];

export const reviewsCopy = {
  eyebrow: { en: 'Guests in the vineyard', hr: 'Gosti u vinogradu' }, // REVIEW
  title: { en: 'In their own words.', hr: 'Njihovim riječima.' }, // REVIEW
  stars: { en: 'Five stars on Google', hr: 'Pet zvjezdica na Googleu' }, // REVIEW
  translated: { en: '', hr: 'Prevedeno s engleskog' },
  more: { en: 'Read all reviews on Google', hr: 'Sve recenzije na Googleu' }, // REVIEW
  prev: { en: 'Previous review', hr: 'Prethodna recenzija' },
  next: { en: 'Next review', hr: 'Sljedeća recenzija' },
};

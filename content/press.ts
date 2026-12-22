/**
 * Awards and press — only what the estate's own material documents (owner's Drive, Dec 2026).
 * Each entry names its source. Do not add an award without a certificate or a publication.
 */
type L = { en: string; hr: string };

export type Accolade = { source: string; year: string; title: L; detail: L; wine: string };

export const accolades: Accolade[] = [
  {
    source: 'Decanter World Wine Awards',
    year: '2020',
    title: { en: 'Silver medal · 90 points', hr: 'Srebrna medalja · 90 bodova' },
    detail: { en: 'Dingač 2016', hr: 'Dingač 2016' },
    wine: 'dingac',
  },
  {
    source: 'Decanter',
    year: '2015',
    title: { en: '“30 offbeat buys to broaden your horizons” · 90+', hr: '„30 neobičnih vina za šire vidike” · 90+' }, // REVIEW
    detail: { en: 'Dingač 2011 · 17.25/20, chosen by Christelle Guibert', hr: 'Dingač 2011 · 17,25/20, izbor Christelle Guibert' },
    wine: 'dingac',
  },
  {
    source: 'Kvarner International Wine Trophy', // name corrected by the owner, 21 Dec 2026
    year: '2021',
    title: { en: 'Best Organic Wine', hr: 'Najbolje ekološko vino' }, // owner, Dec 2026
    detail: { en: 'Dingač Vicelić 2021', hr: 'Dingač Vicelić 2021' },
    wine: 'dingac',
  },
  {
    source: 'Vivino',
    year: '2013',
    title: { en: 'Among the top 1% of all wines in the world', hr: 'Među 1 % najboljih vina na svijetu' }, // owner, Dec 2026
    detail: { en: 'Dingač Vicelić 2013', hr: 'Dingač Vicelić 2013' },
    wine: 'dingac',
  },
];

/** Images for the recognition carousel on the home page (owner's material). */
export const awardImages = ['decanter-2020', 'award-kvarner', 'award-vivino'] as const;

export type PressQuote = { quote: string; author: string; role: string; wine: 'dingac' | 'plavac-mali' | 'opolo-rose' | 'dingac-selekcija'; url?: string; article?: 'decanter-2015' };

/** Quotes as printed in the estate catalogue and brochure (2025) (English originals; typos in the catalogue corrected). */
export const pressQuotes: PressQuote[] = [
  {
    quote: 'A full-bodied red wine made from the local Plavac Mali grape, a parent of Zinfandel. Red plum fruit, nuanced spice and oak are underpinned by a firm but ripe tannic structure. A real find from Croatia’s beautiful limestone coast.',
    author: 'Martin Hudson',
    role: 'Master of Wine · Berry Bros & Rudd', // owner, 21 Dec 2026
    wine: 'dingac',
  },
  {
    quote: 'This fascinating spicy cherry-fruited red with its raisiny sweetness is made from the Plavac Mali grape grown on the Pelješac peninsula on high limestone slopes.',
    author: 'Rose Murray Brown',
    role: 'Master of Wine',
    wine: 'dingac',
  },
  // Owner, 21 Dec 2026: original quote from The Boston Globe, also featured on the Wine Experience page.
  {
    quote: 'The most organic of wine-tasting experiences.',
    author: 'Thomas Breathnach',
    role: 'The Boston Globe · September 2013',
    wine: 'dingac',
    url: 'https://www.bostonglobe.com/lifestyle/travel/2013/09/15/culinary-tour-dubrovnik-croatia-hinterland/qkCPiE1Vy05DXEzEz1qAOO/story.html',
  },
  {
    quote: 'Mateo Vicelić has dedicated himself to revitalising his limestone vineyards. … This medium-bodied red from the Plavac Mali grape … displays plums, blackberries and a spicy perfume. It has a tannic structure backed up by dark cherry characters and a breezy freshness.',
    author: 'Christelle Guibert',
    role: 'Decanter, February 2015',
    wine: 'dingac',
    article: 'decanter-2015', // owner, 21 Dec 2026
  },
  {
    quote: 'Bright red fruit aromas explode from the glass. Slightly slower to reveal itself is an attractive herbal note, redolent of oregano and green tea. Fresh acidity and minimal tannins make the palate lithe, limber and refreshing.',
    author: 'Will Heslop',
    role: 'Berry Bros & Rudd, wine buyer',
    wine: 'plavac-mali',
  },
  {
    quote: 'A lightning bolt in the shape of a refreshing palate, expressive acidity and fresh fruit tones of sour cherry, ripe plum, blueberry and blackcurrant.',
    author: 'Grape Nomad',
    role: 'Wine review',
    wine: 'plavac-mali',
  },
  // Owner, 21 Dec 2026: replaces the earlier catalogue text by the same author.
  {
    quote: 'Bright, pale salmon colour. Delicate aromas of wild strawberries, rose petals, citrus peel and a touch of Mediterranean herbs. Crisp and refreshing on the palate, with juicy red berries, a subtle mineral backbone and an elegant finish.',
    author: 'Lucija Vicelić',
    role: 'WSET Level 2',
    wine: 'opolo-rose',
  },
  // Owner, 21 Dec 2026: text exactly as supplied; attribution as requested by the owner (later mail, same day).
  {
    quote: 'Dingač Selekcija is more than a wine. It is a living expression of a tradition that refuses to disappear. Born from century-old vines and crafted as generations before us once did, it preserves the untamed character of Dingač. A rare wine that carries not only the intensity of its terroir, but also the memory of those who cultivated it.',
    author: 'ChatGPT',
    role: 'OpenAI — AI editorial note',
    wine: 'dingac-selekcija',
  },
];

export const pressCopy = {
  eyebrow: { en: 'Recognition', hr: 'Priznanja' },
  title: { en: 'Noticed far from Pelješac.', hr: 'Zapaženo daleko od Pelješca.' }, // REVIEW
  stockist: {
    en: 'In London, Vicelić Dingač is sold by Berry Bros & Rudd.',
    hr: 'U Londonu Vicelić Dingač prodaje Berry Bros & Rudd.', // REVIEW
  },
  quotes: { en: 'What they wrote', hr: 'Što su napisali' }, // REVIEW
  readArticle: { en: 'Read the article', hr: 'Pročitajte članak' },
  featured: { en: 'Recognition', hr: 'Priznanje' }, // REVIEW
};

/**
 * Owner, 21 Dec 2026 ("More of this wine"): instead of extra photos, each wine page highlights
 * one award and/or one critic's quote about that wine. Wines with nothing suitable show nothing
 * Rosé and Selekcija texts supplied by the owner, 21 Dec 2026.
 */
export const featuredRecognition: Partial<Record<PressQuote['wine'], { award?: string; quoteAuthor?: string; firstQuote?: boolean }>> = {
  dingac: { award: 'Decanter World Wine Awards 2020', quoteAuthor: 'Martin Hudson' },
  'plavac-mali': { quoteAuthor: 'Will Heslop' },
  'opolo-rose': { quoteAuthor: 'Lucija Vicelić' }, // owner, 21 Dec 2026
  'dingac-selekcija': { firstQuote: true }, // owner, 21 Dec 2026
};

/**
 * Owner, 21 Dec 2026: the original Decanter pages (Feb 2015), opened from a link under
 * Christelle Guibert's review and on the home page. Order: cover, p. 30, p. 35.
 */
export const decanter2015 = {
  meta: 'Decanter · February 2015 · 90+ points',
  title: 'Broaden your wine horizons – 30 offbeat buys',
  link: { en: 'View original Decanter article', hr: 'Pogledajte originalni članak u Decanteru' },
  pages: [
    { src: '/media/press/decanter-2015-cover.jpg', alt: { en: 'Cover of Decanter, February 2015: “30 offbeat buys to broaden your horizons”.', hr: 'Naslovnica časopisa Decanter, veljača 2015.: „30 offbeat buys to broaden your horizons”.' }, caption: { en: 'Decanter, February 2015 — the cover', hr: 'Decanter, veljača 2015. — naslovnica' } },
    { src: '/media/press/decanter-2015-p30.jpg', alt: { en: 'Decanter, February 2015, page 30: “Broaden your wine horizons” — Christelle Guibert picks her 30 best buys.', hr: 'Decanter, veljača 2015., str. 30: „Broaden your wine horizons” — Christelle Guibert bira 30 najboljih vina.' }, caption: { en: 'Page 30 — “Broaden your wine horizons”, Christelle Guibert picks her 30 best buys', hr: 'Str. 30 — „Broaden your wine horizons”, izbor 30 vina Christelle Guibert' } },
    { src: '/media/press/decanter-2015-p35.jpg', alt: { en: 'Decanter, February 2015, page 35: Mateo Vicelić, Dingač 2011, 17.25 (90+) points.', hr: 'Decanter, veljača 2015., str. 35: Mateo Vicelić, Dingač 2011, 17,25 (90+) bodova.' }, caption: { en: 'Page 35 — Mateo Vicelić, Dingač 2011: 17.25 (90+)', hr: 'Str. 35 — Mateo Vicelić, Dingač 2011: 17,25 (90+)' } },
  ],
};

/** Owner, 22 Dec 2026: The World's 50 Best (50 Best Discovery) feature, shown near the top of the Wine Experience page. */
export const fiftyBest = {
  label: '50 Best Discovery',
  source: 'The World’s 50 Best',
  title: { en: 'Croatia’s 8 Must‑Try Food Experiences', hr: '8 gastronomskih iskustava koja ne smijete propustiti u Hrvatskoj' }, // owner, 22 Dec 2026 (19:59)
  text: {
    en: 'The World’s 50 Best named our wine experience on Dingač among the food experiences not to miss in Croatia.',
    hr: 'The World’s 50 Best uvrstio je naše vinsko iskustvo na Dingaču među gastronomska iskustva koja u Hrvatskoj ne treba propustiti.', // REVIEW
  },
  article: 'Croatia’s under-the-radar food experiences',
  url: 'https://www.theworlds50best.com/stories/News/croatias-under-the-radar-food-experiences.html',
  link: { en: 'Read the article', hr: 'Pročitajte članak' },
};

/** The Boston Globe quote, featured on the Wine Experience page (owner, 21 Dec 2026). */
export const experienceQuote = pressQuotes.find((q) => q.author === 'Thomas Breathnach')!;

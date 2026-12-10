/**
 * English UI strings — the source of truth for message keys.
 * hr.ts must mirror this shape exactly (enforced by TypeScript).
 */
const en = {
  meta: {
    siteName: 'Vicelić Boutique Winery',
    defaultTitle: 'Vicelić — certified organic Dingač. Pelješac, Croatia.',
    defaultDescription:
      'Certified organic Dingač. A family winery on the Dingač terroir of Pelješac, Croatia — private tastings in the Dingač vineyard, hosted by the winemaker, by appointment.',
  },
  masterLine: 'Certified organic. Grown on Dingač.',
  nav: {
    experience: 'Wine Experience',
    dingac: 'Dingač',
    family: 'The Family',
    wines: 'The Wines',
    shop: 'Shop',
    visit: 'Visit',
    book: 'Book a tasting',
    bookShort: 'Book',
    menu: 'Menu',
    close: 'Close',
    cart: 'Cart',
    cartCount: '{count, plural, =0 {Cart, empty} one {Cart, # item} other {Cart, # items}}',
    home: 'Vicelić — home',
    skipToContent: 'Skip to content',
    primary: 'Primary',
  },
  locale: {
    label: 'Language',
    en: 'English',
    hr: 'Hrvatski',
  },
  ageGate: {
    eyebrow: 'Dingač · Pelješac',
    title: 'Before you enter',
    question: 'Are you of legal drinking age in your country?',
    note: 'You must be 18 or older to visit this site.',
    confirm: 'I am 18 or older',
    deny: 'Not yet',
    deniedTitle: 'Come back in a few years.',
    deniedBody: 'The vines will still be here. They have waited longer.',
    back: 'Go back',
  },
  consent: {
    title: 'Cookies',
    body: 'We use only what the site needs to work. With your permission we also load maps and video from third parties.',
    accept: 'Allow all',
    necessary: 'Necessary only',
    policy: 'Cookie policy',
  },
  whatsapp: {
    label: 'Message us on WhatsApp',
    prefill: 'Hello, I would like to ask about a wine tasting at Vicelić.',
  },
  footer: {
    tagline: 'Plavac Mali only. Hand-harvested. Wild yeast. Nothing added.',
    visit: 'Visit',
    contact: 'Contact',
    explore: 'Explore',
    legal: 'Legal',
    season: 'Private tastings · By appointment only',
    experience: 'Wine Experience',
    winery: 'Winery & Cellar',
    maps: 'Google Maps — tasting location',
    responsible: 'Please enjoy wine responsibly. Not for sale to persons under 18.',
    rights: 'All rights reserved.',
    terms: 'Terms of purchase',
    privacy: 'Privacy policy',
    cookies: 'Cookie policy',
    imprint: 'Imprint',
    cookieSettings: 'Cookie settings',
  },
  common: {
    placeholder: 'Placeholder',
    comingInStage: 'This page is built in stage {stage}.',
    backHome: 'Back to home',
  },
  stub: {
    experience: { eyebrow: 'Tastings', title: 'The Experience' },
    dingac: { eyebrow: 'The grand cru of the Adriatic', title: 'Dingač' },
    family: { eyebrow: 'Dingač · Pelješac', title: 'The Family' },
    wines: { eyebrow: 'Three wines', title: 'The Wines' },
    shop: { eyebrow: 'Bottles', title: 'Shop' },
    visit: { eyebrow: 'Dingač, Pelješac', title: 'Visit' },
    legal: { eyebrow: 'Legal', title: 'Legal' },
  },
  home: {
    heroEyebrow: 'Dingač · Pelješac · Croatia',
    heroPrimary: 'Book a tasting',
    heroSecondary: 'Discover Dingač',
  },
};

export default en;

type DeepString<T> = { [K in keyof T]: T[K] extends string ? string : DeepString<T[K]> };
export type Messages = DeepString<typeof en>;

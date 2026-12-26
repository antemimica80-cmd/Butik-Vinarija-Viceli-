/**
 * Page titles and descriptions for Google (approved by Ante, 26 Dec 2026).
 * Facts come from the other content files. Titles: up to 65 characters. Descriptions: up to 160.
 * Opolo Rosé is not on the organic certificate, so never call it organic here.
 */
type L = { en: string; hr: string };
export type Seo = { title: L; description: L };

export const seo = {
  home: {
    title: { en: 'Vicelić Winery | Organic Dingač Wine, Pelješac, Croatia', hr: 'Vinarija Vicelić | Ekološki Dingač, Pelješac' }, // HR REVIEW
    description: {
      en: 'Family winery on Pelješac, Croatia. Certified organic Dingač and private wine tastings in the vineyard above the Adriatic, hosted by the winemaker.',
      hr: 'Obiteljska vinarija na Pelješcu. Ekološki certificirani Dingač i privatne degustacije u vinogradu iznad Jadrana, uz samog vinara.', // HR REVIEW
    },
  },
  experience: {
    title: { en: 'Private Wine Tasting in Dingač, Pelješac | Vicelić Winery', hr: 'Privatna degustacija vina na Dingaču | Vinarija Vicelić' }, // HR REVIEW
    description: {
      en: 'Private wine tasting in our Dingač vineyard above the Adriatic, hosted by the winemaker. About 1 h 15 min from Dubrovnik. By appointment. Book online.',
      hr: 'Privatna degustacija vina u vinogradu na Dingaču, iznad Jadrana, uz samog vinara. Oko 1 h 15 min od Dubrovnika. Uz najavu, rezervacija online.', // HR REVIEW
    },
  },
  dingac: {
    title: { en: 'Dingač: Croatia’s First Protected Wine Origin | Vicelić', hr: 'Dingač: prvo zaštićeno podrijetlo vina u Hrvatskoj | Vicelić' }, // HR REVIEW
    description: {
      en: 'Dingač: a singular terroir on Pelješac, Croatia’s first protected wine origin. Three suns, white stone, a tunnel dug by hand.',
      hr: 'Dingač: jedinstven terroir na Pelješcu, prvo zaštićeno podrijetlo vina u Hrvatskoj. Tri sunca, bijeli kamen, tunel iskopan rukama.', // REVIEW
    },
  },
  wines: {
    title: { en: 'Buy Dingač & Plavac Mali Wine | Vicelić Winery, Croatia', hr: 'Kupite Dingač i Plavac mali | Vinarija Vicelić' }, // HR REVIEW
    description: {
      en: 'Dingač Superiore, Dingač Selekcija, Plavac Mali and Opolo Rosé from our own vineyards on Pelješac. Hand-harvested, wild yeast. Buy direct from the winery.',
      hr: 'Dingač Superiore, Dingač Selekcija, Plavac mali i Opolo Rosé iz vlastitih vinograda na Pelješcu. Ručna berba, divlji kvasci. Kupite izravno od vinarije.', // HR REVIEW
    },
  },
  family: {
    title: { en: 'The Vicelić Family & Winemaker Mateo | Dingač, Pelješac', hr: 'Obitelj Vicelić i vinar Mateo | Dingač, Pelješac' }, // HR REVIEW
    description: {
      en: 'The Vicelić family makes something rare in Dingač: organic Plavac Mali, wild yeast, nothing added. The family behind a certified organic Dingač.',
      hr: 'Obitelj Vicelić stvara nešto rijetko na Dingaču: ekološki plavac mali, divlji kvasci, ništa dodano. Obitelj iza ekološki certificiranog Dingača.', // REVIEW
    },
  },
  visit: {
    title: { en: 'Visit Vicelić Winery on Pelješac | Map & Directions', hr: 'Posjetite vinariju Vicelić na Pelješcu | Karta i upute' }, // HR REVIEW
    description: {
      en: 'How to find our Dingač vineyard on Pelješac, about 1 h 15 min by car from Dubrovnik. Map, directions and contact. Tastings by appointment only.',
      hr: 'Kako do našeg vinograda na Dingaču, oko 1 h 15 min autom iz Dubrovnika. Karta, upute i kontakt. Degustacije isključivo uz najavu.', // HR REVIEW
    },
  },
} satisfies Record<string, Seo>;

export const experienceSeo: Record<string, Seo> = {
  'vineyard-tasting': {
    title: { en: 'The Vineyard Tasting | Private Wine Tasting in Dingač', hr: 'The Vineyard Tasting | Degustacija vina na Dingaču' }, // HR REVIEW
    description: {
      en: 'Four wines and olive oil, each with a bite from Pelješac. A private 90-minute tasting among the Dingač vines, hosted by the winemaker himself.',
      hr: 'Četiri vina i maslinovo ulje, svako uz zalogaj s Pelješca. Privatna degustacija od 90 minuta među trsovima Dingača, uz samog vinara.', // HR REVIEW
    },
  },
  'vineyard-table': {
    title: { en: 'The Vineyard Table | Private Lunch or Dinner in Dingač', hr: 'The Vineyard Table | Ručak ili večera u vinogradu, Dingač' }, // HR REVIEW
    description: {
      en: 'A private lunch or dinner among the vines above the Adriatic: four wines, each with a course, at your own table in our Dingač vineyard on Pelješac.',
      hr: 'Privatni ručak ili večera među trsovima iznad Jadrana: četiri vina, svako uz jedno jelo, za vašim stolom u vinogradu na Dingaču.', // HR REVIEW
    },
  },
};

export const wineSeo: Record<string, Seo> = {
  dingac: {
    title: { en: 'Dingač Superiore | Organic Croatian Red Wine | Vicelić', hr: 'Dingač Superiore | Ekološko crno vino | Vicelić' }, // HR REVIEW
    description: {
      en: 'Organic Dingač from Pelješac, Croatia. Black cherry, plum, dried fig and Mediterranean herbs. Aged 14–18 months in oak. Buy direct from the winery.',
      hr: 'Ekološki Dingač s Pelješca. Crna trešnja, šljiva, suha smokva i mediteransko bilje. Odležan 14–18 mjeseci u hrastu. Kupite izravno od vinarije.', // HR REVIEW
    },
  },
  'plavac-mali': {
    title: { en: 'Plavac Mali | Light Organic Croatian Red | Vicelić', hr: 'Plavac mali | Lagano ekološko crno vino | Vicelić' }, // HR REVIEW
    description: {
      en: 'A light, almost translucent Plavac Mali from Pelješac. Red fruit and herbs, minimal tannin. A summer red to serve chilled. Buy direct from the winery.',
      hr: 'Lagan, gotovo proziran Plavac mali s Pelješca. Crveno voće i bilje, minimalno tanina. Ljetno crno vino, odlično i rashlađeno. Kupite izravno od vinarije.', // HR REVIEW
    },
  },
  'opolo-rose': {
    title: { en: 'Opolo Rosé | Dry Plavac Mali Rosé, Croatia | Vicelić', hr: 'Opolo Rosé | Suhi rosé od plavca malog | Vicelić' }, // HR REVIEW
    description: {
      en: 'Pale, dry rosé of Plavac Mali from Pelješac, Croatia. Wild strawberries, rose petals and citrus peel. Crisp and refreshing. Buy direct from the winery.',
      hr: 'Blijed, suh rosé od plavca malog s Pelješca. Šumske jagode, latice ruže i korica citrusa. Svjež i pitak. Kupite izravno od vinarije.', // HR REVIEW
    },
  },
  'dingac-selekcija': {
    title: { en: 'Dingač Selekcija | Old-Vine Traditional Dingač | Vicelić', hr: 'Dingač Selekcija | Tradicionalni Dingač, stari trsovi' }, // HR REVIEW
    description: {
      en: 'Traditional Dingač from the vineyard our great-grandfather planted some 120 years ago. Two years in barrique, only around 500 bottles a year.',
      hr: 'Tradicionalni Dingač iz vinograda koji je naš pradjed posadio prije oko 120 godina. Dvije godine u barriqueu, samo oko 500 boca godišnje.', // HR REVIEW
    },
  },
};

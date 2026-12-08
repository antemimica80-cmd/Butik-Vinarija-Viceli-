/**
 * Every photograph / video on the site is a named slot.
 * REAL PHOTOGRAPHY ONLY — never AI-generated imagery. (Estate material from the owner's
 * Drive folder "Vicelić", Dec 2026; processed copies live in /public/media.)
 *
 * To fill a slot: put the file in /public/media/ and set `src` (e.g. '/media/hero-ridge.jpg').
 * Until then a neutral placeholder with the art-direction label is rendered.
 * This file doubles as the photographer's shot list.
 */
import type { ImageSlotDef } from '../src/lib/content-schema';

export const imageSlots = {
  'hero-video': {
    kind: 'video',
    ratio: '16/9',
    mobileRatio: '4/5',
    tone: 'shade',
    shot: 'Dingač slope from the ridge down to the sea, slow drone descent or locked-off wide. Muted, looping, 12–20 s.',
    light: 'First light or last light — long shadows across the white stone.',
    alt: {
      en: 'The Dingač slope falling steeply from the ridge to the Adriatic at dawn.',
      hr: 'Obronak Dingača koji se strmo spušta od grebena do Jadrana u zoru.', // REVIEW
    },
    src: null,
    poster: null,
  },
  'hero-still': {
    kind: 'image',
    ratio: '16/9',
    tone: 'shade',
    shot: 'Drone, high above Dingač: terraced vineyards, the steep slope, the sea and the Pelješac coast (estate photo DJI_0674).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Dingač from above: terraced vineyards on the steep slope above the deep blue sea, the Pelješac coast beyond.',
      hr: 'Dingač iz zraka: terasasti vinogradi na strmom obronku iznad dubokog plavog mora, a dalje obala Pelješca.', // REVIEW
    },
    src: '/media/dingac-hero-drone.jpg',
  },
  'ridge-view': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'The Dingač vineyards with a small stone house among the vines, the sea and the mountains (estate photo vicelic-dingac-0018).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'The vineyards of Dingač running down the slope, a small stone house among the vines, the sea and mountains beyond.',
      hr: 'Vinogradi Dingača niz obronak, kamena kućica među trsovima, a iza more i planine.', // REVIEW
    },
    src: '/media/vidikovac-slope.jpg',
  },
  'stone-macro': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Macro of the white limestone scree between two vine trunks. Texture, not a postcard.',
    light: 'Hard midday sun, bleached, almost overexposed.',
    alt: {
      en: 'White limestone scree around the base of an old gobelet vine.',
      hr: 'Bijelo vapnenačko kamenje oko stabla stare loze uzgojene u gobelet.', // REVIEW
    },
    src: null,
  },
  'vine-gobelet': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Single en gobelet Plavac Mali vine, full frame, sea behind out of focus.',
    light: 'Late afternoon, warm side light.',
    alt: {
      en: 'A single Plavac Mali vine trained en gobelet on the steep slope.',
      hr: 'Jedan trs plavca malog uzgojen u gobelet na strmom obronku.', // REVIEW
    },
    src: null,
  },
  'tunnel-interior': {
    kind: 'image',
    ratio: '21/9',
    mobileRatio: '3/4',
    tone: 'shade',
    shot: 'Inside the Dingač tunnel looking toward the bright exit. Rough hand-cut walls.',
    light: 'Available light only — black interior, blown-out opening.',
    alt: {
      en: 'The hand-dug Dingač tunnel, dark walls framing the light at its exit.',
      hr: 'Ručno iskopan tunel Dingač, tamni zidovi uokviruju svjetlo na izlazu.', // REVIEW
    },
    src: null,
  },
  'tunnel-exit': {
    kind: 'image',
    ratio: '16/9',
    mobileRatio: '4/5',
    tone: 'sun',
    shot: 'Emerging from the tunnel: the slope and the sea in full light.',
    light: 'Full sun, high key.',
    alt: {
      en: 'The vineyard slope in full sun, running down to the sea.',
      hr: 'Vinogradi na obronku na punom suncu, sve do mora.', // REVIEW
    },
    src: '/media/dingac-slope-sea.jpg',
  },
  'mateo-portrait': {
    kind: 'image',
    ratio: '4/5',
    tone: 'shade',
    shot: 'Mateo Vicelić tasting on the terrace (estate photo _STO3547).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Winemaker Mateo Vicelić with a glass of red wine on the tasting terrace.',
      hr: 'Vinar Mateo Vicelić s čašom crnog vina na terasi za kušanje.', // REVIEW
    },
    src: '/media/mateo-tasting.jpg',
  },
  'hands-harvest': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'Hands cutting a Plavac Mali bunch at harvest. Crate of grapes.',
    light: 'Early morning harvest light.',
    alt: {
      en: 'Hands harvesting a bunch of Plavac Mali grapes.',
      hr: 'Ruke beru grozd plavca malog.', // REVIEW
    },
    src: null,
  },
  'archive-1935': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Archival document or photograph relating to the 1935 export to Prague (if it exists). Scan, not a reproduction.',
    light: 'Flat scan.',
    alt: {
      en: 'Archival record of Vicelić wine, 1935.',
      hr: 'Arhivski zapis o vinu Vicelić, 1935.', // REVIEW
    },
    src: null,
  },
  'cellar-barrels': {
    kind: 'image',
    ratio: '3/4',
    tone: 'shade',
    shot: 'Dingač in three bottle sizes in front of barriques in the cellar (estate photo IMAG1153).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Dingač in three bottle sizes in front of oak barriques in the family cellar.',
      hr: 'Dingač u tri veličine boce ispred hrastovih barrique bačava u obiteljskom podrumu.', // REVIEW
    },
    src: '/media/cellar-dingac-formats.jpg',
  },
  'bottle-dingac': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Packshot from the estate label render.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A bottle of Vicelić Dingač.',
      hr: 'Boca vina Vicelić Dingač.', // REVIEW
    },
    src: '/media/bottle-dingac-real.jpg',
  },
  'bottle-plavac': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Packshot from the estate label render.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A bottle of Vicelić Plavac Mali.',
      hr: 'Boca vina Vicelić Plavac mali.', // REVIEW
    },
    src: '/media/bottle-plavac-real.jpg',
  },
  'bottle-rose': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Packshot from the estate label render.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A bottle of Vicelić Opolo Rosé.',
      hr: 'Boca vina Vicelić Opolo rosé.', // REVIEW
    },
    src: '/media/bottle-rose-real.jpg',
  },
  'tasting-table': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'The tasting table set with glasses, sea view behind. Guests optional, hands only.',
    light: 'Golden hour.',
    alt: {
      en: 'Guests raising glasses of red wine at the tasting table.',
      hr: 'Gosti nazdravljaju crnim vinom za stolom za degustaciju.', // REVIEW
    },
    src: '/media/guests-toast-table.jpg',
  },
  'keepers-table-food': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Overhead: Pelješac cheese, prosciutto, Ston oysters beside a glass of Plavac.',
    light: 'Natural daylight, soft shadows.',
    alt: {
      en: 'Local cheese and prosciutto being served above the vineyards and the sea.',
      hr: 'Posluživanje domaćeg sira i pršuta iznad vinograda i mora.', // REVIEW
    },
    src: '/media/serving-cheese-prosciutto.jpg',
  },
  'road-peljesac': {
    kind: 'image',
    ratio: '16/9',
    tone: 'sun',
    shot: 'The road along Pelješac towards Potomje, from the Dubrovnik direction.',
    light: 'Any clear day.',
    alt: {
      en: 'The coastal road across the Pelješac peninsula.',
      hr: 'Cesta preko poluotoka Pelješca.', // REVIEW
    },
    src: null,
  },
  'dingac-slope': {
    kind: 'image',
    ratio: '3/2',
    tone: 'shade',
    shot: 'Drone along the Dingač slope: vineyards between the mountain and the sea (estate photo DJI_0678).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'The Dingač slope from above: vineyards between the limestone mountain and the sea.',
      hr: 'Obronak Dingača iz zraka: vinogradi između vapnenačke planine i mora.', // REVIEW
    },
    src: '/media/dingac-slope-drone.jpg',
  },
  'private-pour': {
    kind: 'image',
    ratio: '4/5',
    tone: 'shade',
    shot: 'Mateo pouring from a decanter at a tasting (estate photo _STO3584).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Mateo Vicelić pouring red wine from a decanter at a tasting on the terrace.',
      hr: 'Mateo Vicelić toči crno vino iz dekantera na kušanju na terasi.', // REVIEW
    },
    src: '/media/tasting-decanter-pour.jpg',
  },
  'guests-couple': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Two guests toasting under the wooden roof of the terrace.',
    light: 'Soft daylight.',
    alt: {
      en: 'Two guests toasting with red wine under the terrace roof.',
      hr: 'Dvoje gostiju nazdravlja crnim vinom pod krovom terase.', // REVIEW
    },
    src: '/media/guests-toast-couple.jpg',
  },
  'gift-box': {
    kind: 'image',
    ratio: '4/5',
    tone: 'shade',
    shot: 'The three wines together (estate label render).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'The three Vicelić wines side by side: Dingač, Plavac Mali and Opolo Rosé.',
      hr: 'Tri vina Vicelić jedno do drugoga: Dingač, Plavac mali i Opolo rosé.', // REVIEW
    },
    src: '/media/three-bottles-dark.jpg',
  },
  'experience-hero': {
    kind: 'image',
    ratio: '16/9',
    tone: 'sun',
    shot: 'Vines and the sea from the tasting terrace (estate photo Dingač Medium).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Young vines and the open sea seen from the tasting terrace on Dingač.',
      hr: 'Mlada loza i otvoreno more s terase za kušanje na Dingaču.', // REVIEW
    },
    src: '/media/vidikovac-deck.jpg',
  },
  'three-wines': {
    kind: 'image',
    ratio: '4/5',
    tone: 'shade',
    shot: 'The three wines together on dark (estate label render).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'The three Vicelić wines: Dingač, Plavac Mali and Opolo Rosé.',
      hr: 'Tri vina Vicelić: Dingač, Plavac mali i Opolo rosé.', // REVIEW
    },
    src: '/media/three-bottles-dark.jpg',
  },
  'dingac-harvest': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'Harvest on the Dingač slope: a picker carrying a full sack up through the vines, the sea below.',
    light: 'Natural daylight.',
    alt: {
      en: 'A picker carrying a full sack of grapes up the steep Dingač slope, the sea and the mountains behind.',
      hr: 'Berač nosi punu vreću grožđa uz strmi obronak Dingača, iza njega more i planine.', // REVIEW
    },
    src: '/media/dingac-harvest.jpg',
  },
  'dingac-vines-sea': {
    kind: 'image',
    ratio: '4/3',
    tone: 'sun',
    shot: 'Young Plavac Mali vines above the Adriatic on a clear day.',
    light: 'Natural daylight.',
    alt: {
      en: 'Young Plavac Mali vines on Dingač above the blue Adriatic, islands on the horizon.',
      hr: 'Mladi trsovi plavca malog na Dingaču iznad plavog Jadrana, otoci na obzoru.', // REVIEW
    },
    src: '/media/dingac-vines-sea.jpg',
  },
  'vineyard-tasting': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Tasting among the vines on the slope.',
    light: 'Natural daylight.',
    alt: {
      en: 'Two people tasting wine among the vines on the slope, the mountain behind.',
      hr: 'Dvoje ljudi kuša vino među trsovima na obronku, iza njih planina.', // REVIEW
    },
    src: '/media/vineyard-tasting.jpg',
  },
  'dingac-stony-vines': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Vines growing out of white stony ground above the sea; a guest tasting among them.',
    light: 'Natural daylight.',
    alt: {
      en: 'Low vines growing out of white, stony ground on Dingač, a guest with a glass among them and the sea beyond.',
      hr: 'Niski trsovi rastu iz bijelog kamenitog tla na Dingaču, gošća s čašom među njima, a iza more.', // REVIEW
    },
    src: '/media/dingac-stony-vines.jpg',
  },
  'dossier-dingac': {
    kind: 'image',
    ratio: '2/3',
    tone: 'shade',
    shot: 'Designer render of the Dingač label across three bottles.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Three bottles of Vicelić Dingač, the gold brushstroke name running across them.',
      hr: 'Tri boce vina Vicelić Dingač, zlatni potez imena preko sve tri.', // REVIEW
    },
    src: '/media/dingac-three-bottles.jpg',
  },
  'dossier-plavac': {
    kind: 'image',
    ratio: '2/3',
    tone: 'shade',
    shot: 'Designer render of the Plavac Mali label across three bottles.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Three bottles of Vicelić Plavac Mali, the red brushstroke name running across them.',
      hr: 'Tri boce vina Vicelić Plavac mali, crveni potez imena preko sve tri.', // REVIEW
    },
    src: '/media/plavac-three-bottles.jpg',
  },
  'dossier-rose': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Designer render of the Opolo label across three bottles.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Three bottles of Vicelić Opolo Rosé, the white brushstroke name running across them.',
      hr: 'Tri boce vina Vicelić Opolo rosé, bijeli potez imena preko sve tri.', // REVIEW
    },
    src: '/media/rose-three-bottles.jpg',
  },
  'dingac-2021-stone': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Dingač 2021 and a glass on the stony red soil (estate shoot 21).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A bottle of Dingač 2021 and a glass of red wine on the stony red soil between the vines.',
      hr: 'Boca Dingača 2021 i čaša crnog vina na kamenitoj crvenici među trsovima.', // REVIEW
    },
    src: '/media/dingac-2021-stone.jpg',
  },
  'cellar-bottles-barrel': {
    kind: 'image',
    ratio: '16/9',
    tone: 'shade',
    shot: 'Dingač and Plavac Mali bottles on a barrel in the stone cellar (estate photo IMAG1552).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Bottles of Dingač and Plavac Mali on an oak barrel in the stone cellar.',
      hr: 'Boce Dingača i Plavca malog na hrastovoj bačvi u kamenom podrumu.', // REVIEW
    },
    src: '/media/cellar-bottles-barrel.jpg',
  },
  'rose-bottle-single': {
    kind: 'image',
    ratio: '1/2',
    tone: 'sun',
    shot: 'Single bottle of Opolo Rosé on white (estate photo).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A bottle of Vicelić Opolo Rosé.',
      hr: 'Boca vina Vicelić Opolo rosé.', // REVIEW
    },
    src: '/media/rose-bottle-white.jpg',
  },
  'rose-toast-swing': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'Two guests toasting with rosé on the swing bed above the sea (estate shoot 10).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Two guests toasting with glasses of rosé on a hanging day bed, the vineyards and the sea below.',
      hr: 'Dvije gošće nazdravljaju rozeom na visećem ležaju, ispod vinogradi i more.', // REVIEW
    },
    src: '/media/rose-toast-swing.jpg',
  },
  'decanter-2020': {
    kind: 'image',
    ratio: '1/1',
    tone: 'shade',
    shot: 'Decanter World Wine Awards 2020 silver medal card for Dingač 2016 (estate material).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Decanter World Wine Awards 2020: silver medal and 90 points for Vicelić Dingač 2016.',
      hr: 'Decanter World Wine Awards 2020: srebrna medalja i 90 bodova za Vicelić Dingač 2016.', // REVIEW
    },
    src: '/media/decanter-2020-silver.jpg',
  },
  'mateo-decanting': {
    kind: 'image',
    ratio: '2/3',
    tone: 'shade',
    shot: 'Mateo with a decanter at a tasting (estate photo _STO3519).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Mateo Vicelić swirling red wine in a decanter at a tasting.',
      hr: 'Mateo Vicelić vrti crno vino u dekanteru na kušanju.', // REVIEW
    },
    src: '/media/mateo-decanting.jpg',
  },
  'tasting-table-sun': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Pouring olive oil at the tasting table, a glass of red in the sun (estate photo _STO3562).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A glass of red wine on a sunlit table; olive oil is poured over dark chocolate beside it.',
      hr: 'Čaša crnog vina na suncem obasjanom stolu; maslinovo ulje lijeva se preko tamne čokolade.', // REVIEW
    },
    src: '/media/tasting-table-sun.jpg',
  },
  'vines-golden-hour': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'Gobelet vines on stony ground at golden hour, the sea and an islet below (estate photo _STO3609).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Low gobelet vines on white stony ground in the evening light, the sea and a small islet below.',
      hr: 'Niski trsovi u gobeletu na bijelom kamenitom tlu u večernjem svjetlu, ispod more i otočić.', // REVIEW
    },
    src: '/media/vines-golden-hour.jpg',
  },
  'vines-limestone-cliffs': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Vines under the white limestone cliffs of the ridge (estate photo _STO3383).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Vines in full leaf under the white limestone cliffs of the Dingač ridge.',
      hr: 'Loza u punom listu ispod bijelih vapnenačkih litica grebena Dingača.', // REVIEW
    },
    src: '/media/vines-limestone-cliffs.jpg',
  },
  'vine-flowering': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Plavac Mali in flower, close up (estate photo _STO3348).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A Plavac Mali grape cluster in flower, close up.',
      hr: 'Grozd plavca malog u cvatu, izbliza.', // REVIEW
    },
    src: '/media/vine-flowering.jpg',
  },
} satisfies Record<string, ImageSlotDef>;

export type ImageSlotId = keyof typeof imageSlots;

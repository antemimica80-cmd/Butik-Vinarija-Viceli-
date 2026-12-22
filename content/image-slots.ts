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
    shot: 'Poster frame / fallback for the hero video. The cover photo of the first version, kept as it was.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Dingač from above: terraced vineyards on the steep slope above the deep blue sea, the Pelješac coast beyond.',
      hr: 'Dingač iz zraka: terasasti vinogradi na strmom obronku iznad dubokog plavog mora, a dalje obala Pelješca.', // REVIEW
    },
    src: '/media/dingac-aerial.jpg',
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
    src: '/media/studio/white/dingac.jpg', // owner, 21 Dec 2026: unified studio set on white (black alternative: /media/studio/black/dingac.jpg; render: /media/renders/dingac.jpg) (previous packshot: /media/bottle-dingac-real.jpg),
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
    src: '/media/studio/white/plavac-mali.jpg', // owner, 21 Dec 2026: unified studio set on white (black alternative: /media/studio/black/plavac-mali.jpg; render: /media/renders/plavac-mali.jpg) (previous packshot: /media/bottle-plavac-real.jpg),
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
    src: '/media/studio/white/opolo-rose.jpg', // owner, 21 Dec 2026: unified studio set on white (black alternative: /media/studio/black/opolo-rose.jpg; render: /media/renders/opolo-rose.jpg) (previous packshot: /media/bottle-rose-real.jpg),
  },
  'tasting-table': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Guests toasting at the terrace table, bread and snacks on the board (estate photo).',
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
    shot: 'Cheese and prosciutto served with the wines (estate photo).',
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
    shot: 'Drone along the Dingač slope: vineyards between the mountain and the sea (estate photo DJI_0668).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'The Dingač terraces and tracks from above, the deep blue sea beside them.',
      hr: 'Terase i putovi Dingača odozgo, uz njih tamnoplavo more.', // REVIEW
    },
    src: '/media/dingac-aerial-0668.jpg',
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
    shot: 'Two glasses of red raised over the vines and the sea (estate photo shoot).',
    light: 'Soft daylight.',
    alt: {
      en: 'Two glasses of red wine raised in a toast above the vines, the sea below.',
      hr: 'Dvije čaše crnog vina podignute u zdravici iznad trsova, ispod njih more.', // REVIEW
    },
    src: '/media/toast-over-sea.jpg',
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
    tone: 'shade',
    shot: 'Drone over the Dingač vineyards, the sea and an islet above (estate photo DJI_0668, client 13 Dec 2026).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'The Dingač vineyards from the air: vines, white tracks and pines running down to the deep blue sea.',
      hr: 'Vinogradi Dingača iz zraka: trsovi, bijeli putovi i borovi koji se spuštaju do tamnoplavog mora.', // REVIEW
    },
    src: '/media/dingac-aerial-0668.jpg',
  },
  'experience-deck': {
    kind: 'image',
    ratio: '16/9',
    tone: 'sun',
    shot: 'Vines and the sea from the tasting terrace (estate photo Dingač Medium) — formerly the Wine Experience hero.',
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
    shot: 'The wines together on dark (estate label render), Dingač Selekcija added as the fourth bottle (16 Dec 2026; three-bottle original: /media/three-bottles-dark.jpg).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'The four Vicelić wines: Dingač, Plavac Mali, Opolo Rosé and Dingač Selekcija.',
      hr: 'Četiri vina Vicelić: Dingač, Plavac mali, Opolo rosé i Dingač Selekcija.', // REVIEW
    },
    src: '/media/four-bottles-dark.jpg',
  },
  'wines-video': {
    kind: 'video',
    ratio: '29/43',
    tone: 'shade',
    shot: 'Owner video, 16 Dec 2026, with Dingač Selekcija added as the fourth bottle (looped, muted). Three-bottle original: /media/three-wines-smoke.mp4.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'The four Vicelić wines, Dingač, Plavac Mali, Opolo Rosé and Dingač Selekcija, in a cellar with drifting smoke.',
      hr: 'Četiri vina Vicelić, Dingač, Plavac mali, Opolo rosé i Dingač Selekcija, u podrumu s dimom.', // REVIEW
    },
    src: '/media/four-wines-smoke.mp4',
    poster: '/media/four-wines-smoke-poster.jpg',
  },
  'vineyard-tasting': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'A glass poured in the vineyard (estate photo shoot).',
    light: 'Natural daylight.',
    alt: {
      en: 'Red wine poured for a guest in a white dress, sitting among the Dingač vines.',
      hr: 'Crno vino toči se gošći u bijeloj haljini koja sjedi među trsovima Dingača.', // REVIEW
    },
    src: '/media/vineyard-pour.jpg',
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
    src: '/media/rose-bottle-cutout.png', // owner's packshot, white background removed (transparent PNG)
  },
  'rose-terrace': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Owner render (VIDIKOVAC album): chilled Opolo Rosé with a glass and strawberries on a sunlit terrace; label year set to 2025.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A chilled bottle of Opolo Rosé 2025 with a glass of rosé and strawberries on a sunlit terrace above the sea.',
      hr: 'Ohlađena boca Opolo roséa 2025 s čašom roséa i jagodama na sunčanoj terasi iznad mora.', // REVIEW
    },
    src: '/media/renders/opolo-rose-terrace.jpg',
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
  'vine-tendril': {
    kind: 'image',
    ratio: '4/3',
    tone: 'sun',
    shot: 'A young vine shoot above the sea (estate photo _STO3298).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A young vine shoot reaching up, the sea and the vineyard behind.',
      hr: 'Mladi izdanak loze, iza njega more i vinograd.', // REVIEW
    },
    src: '/media/vine-tendril.jpg',
  },
  'vines-to-sea': {
    kind: 'image',
    ratio: '16/9',
    tone: 'sun',
    shot: 'Rows of vines running down to the sea (estate photo _STO3470).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Vines in full leaf running down the slope towards the sea.',
      hr: 'Trsovi u punom listu spuštaju se obronkom prema moru.', // REVIEW
    },
    src: '/media/vines-to-sea.jpg',
  },
  'vines-sea-islands': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'Vines on the Dingač slope above the sea and the islands (estate photo STO3611).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Low gobelet vines on the Dingač slope, the open sea and the islands beyond.',
      hr: 'Niski trsovi u gobeletu na obronku Dingača, iza njih otvoreno more i otoci.', // REVIEW
    },
    src: '/media/vines-sea-islands.jpg',
  },
  'vineyard-blue-sea': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Vineyard rows above the deep blue sea, midday (estate photo vd-0008).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Green vineyard rows on the Dingač slope above the deep blue Adriatic.',
      hr: 'Zeleni redovi vinograda na Dingaču iznad tamnoplavog Jadrana.', // REVIEW
    },
    src: '/media/vineyard-blue-sea.jpg',
  },
  'vineyard-road': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'A vineyard track running down towards the sea (estate photo STO3602).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A white track between the vines, running down the slope towards the sea.',
      hr: 'Bijeli put među trsovima spušta se obronkom prema moru.', // REVIEW
    },
    src: '/media/vineyard-road.jpg',
  },
  'terrace-swing': {
    kind: 'image',
    ratio: '9/8',
    tone: 'sun',
    shot: 'The swing on the tasting terrace above the sea (estate photo).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A swing bed under the pergola of the tasting terrace, the blue sea and the islands beyond.',
      hr: 'Ležaljka-ljuljačka pod pergolom terase za kušanje, iza nje plavo more i otoci.', // REVIEW
    },
    src: '/media/terrace-swing.jpg',
  },
  'pouring-wine': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Red wine poured into a glass by the terrace swing (estate photo).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Dingač poured into a glass on the tasting terrace.',
      hr: 'Dingač se toči u čašu na terasi za kušanje.', // REVIEW
    },
    src: '/media/pouring-wine.jpg',
  },
  'award-kvarner': {
    kind: 'image',
    ratio: '1/1',
    tone: 'sun',
    shot: 'Kvarner Trophy 2021 certificate and trophy (owner image).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Kvarner International Wine Trophy 2021: Best Organic Wine in Croatia, Dingač Vicelić 2021.',
      hr: 'Kvarner International Wine Trophy 2021: najbolje ekološko vino u Hrvatskoj, Dingač Vicelić 2021.', // REVIEW
    },
    src: '/media/kvarner-eco-wine-trophy-2021.jpg',
  },
  'award-vivino': {
    kind: 'image',
    ratio: '1/1',
    tone: 'cellar',
    shot: 'Vivino: Dingač 2013 among the top 1% of wines in the world (owner image).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Vivino: Dingač Vicelić 2013 among the top 1% of all wines in the world.',
      hr: 'Vivino: Dingač Vicelić 2013 među 1 % najboljih vina na svijetu.', // REVIEW
    },
    src: '/media/vivino-top1-dingac-2013.jpg',
  },
  'dingac-1957': {
    kind: 'image',
    ratio: '4/5',
    tone: 'cellar',
    shot: 'The 1957 Dingač in its 20-litre glass demijohn, family cellar in Pijavičino (owner photo).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'The 1957 Dingač in a dusty 20-litre glass demijohn on a barrel in the family cellar.',
      hr: 'Dingač iz 1957. u prašnjavoj staklenoj demižani od 20 litara na bačvi u obiteljskom podrumu.', // REVIEW
    },
    src: '/media/dingac-1957-demijohn.jpg',
  },
  'dingac-panorama': {
    kind: 'image',
    ratio: '3/2',
    tone: 'shade',
    shot: 'Drone panorama of the Dingač slopes above the Adriatic (owner photo Dingac1).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'The steep Dingač vineyards from the air, between the mountain and the Adriatic, islands in the distance.',
      hr: 'Strmi vinogradi Dingača iz zraka, između planine i Jadrana, u daljini otoci.', // REVIEW
    },
    src: '/media/dingac-hero-panorama.jpg',
  },
  'vk-terroir': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'Vines on the steep Dingač slope, the sea and an islet below (VIDIKOVAC album).',
    light: 'As supplied by the estate (owner, 12 Dec 2026: Dingač page photos from the VIDIKOVAC album).',
    alt: {
      en: 'Green gobelet vines on the Dingač slope, the blue sea and a small island below.',
      hr: 'Zeleni trsovi u gobeletu na obronku Dingača, ispod plavo more i otočić.', // REVIEW
    },
    src: '/media/vidikovac/vk-39.jpg',
  },
  'vk-stone': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Limestone cliffs above the Dingač vineyards and the sea (VIDIKOVAC album).',
    light: 'As supplied by the estate (owner, 12 Dec 2026: Dingač page photos from the VIDIKOVAC album).',
    alt: {
      en: 'White limestone cliffs above the steep Dingač vineyards, the sea and the islands beyond.',
      hr: 'Bijele vapnenačke litice iznad strmih vinograda Dingača, iza njih more i otoci.', // REVIEW
    },
    src: '/media/vidikovac/vk-68.jpg',
  },
  'vk-wide': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'The tasting terrace swing above the vines and the sea (VIDIKOVAC album).',
    light: 'As supplied by the estate (owner, 12 Dec 2026: Dingač page photos from the VIDIKOVAC album).',
    alt: {
      en: 'The swing under the wooden pergola above the vines, the sea and the islands.',
      hr: 'Ljuljačka pod drvenom pergolom iznad trsova, mora i otoka.', // REVIEW
    },
    src: '/media/vidikovac/vk-35.jpg',
  },
  'vk-tri-1': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Looking down the Dingač slope to the sea and a sailing boat (VIDIKOVAC album).',
    light: 'As supplied by the estate (owner, 12 Dec 2026: Dingač page photos from the VIDIKOVAC album).',
    alt: {
      en: 'Looking down the Dingač vineyards to the sea, a sailing boat on the water.',
      hr: 'Pogled niz vinograde Dingača na more i jedrilicu.', // REVIEW
    },
    src: '/media/vidikovac/vk-44.jpg',
  },
  'vk-tri-2': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Vines, pines and an islet in the blue sea (VIDIKOVAC album).',
    light: 'As supplied by the estate (owner, 12 Dec 2026: Dingač page photos from the VIDIKOVAC album).',
    alt: {
      en: 'Vines and pines on the slope, an islet and a boat in the blue sea below.',
      hr: 'Trsovi i borovi na obronku, ispod otočić i brod u plavom moru.', // REVIEW
    },
    src: '/media/vidikovac/vk-45.jpg',
  },
  'vk-tri-3': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Young vine leaves against the open sea (VIDIKOVAC album).',
    light: 'As supplied by the estate (owner, 12 Dec 2026: Dingač page photos from the VIDIKOVAC album).',
    alt: {
      en: 'Young vine leaves in the foreground, the vineyard and the open sea behind.',
      hr: 'Mladi listovi loze u prvom planu, iza vinograd i otvoreno more.', // REVIEW
    },
    src: '/media/vidikovac/vk-50.jpg',
  },
  'business-card-mato': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: "Mato Vicelić's business cards in their original box, over 100 years old (owner photo, 14 Dec 2026).",
    light: 'As supplied by the estate — no retouching.',
    alt: {
      en: 'A stack of Mato Vicelić’s business cards — Mato Vicelić, Posjednik, Pijavičino, Pelješac — in their worn original box.',
      hr: 'Snop posjetnica Mate Vicelića — Mato Vicelić, Posjednik, Pijavičino, Pelješac — u izlizanoj originalnoj kutiji.', // REVIEW
    },
    src: '/media/vizitka-box.jpg',
  },
  'business-card-flat': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: "One of Mato Vicelić's business cards on an old wooden table (owner photo, 14 Dec 2026).",
    light: 'As supplied by the estate — no retouching.',
    alt: {
      en: 'Mato Vicelić’s business card: Mato Vicelić, Posjednik, Pijavičino, Pelješac.',
      hr: 'Posjetnica Mate Vicelića: Mato Vicelić, Posjednik, Pijavičino, Pelješac.', // REVIEW
    },
    src: '/media/vizitka-card.jpg',
  },
  'business-card-cellar': {
    kind: 'image',
    ratio: '3/2',
    tone: 'shade',
    shot: "Mato Vicelić's business card on old Dingač bottles in the family cellar (owner photo, 14 Dec 2026).",
    light: 'As supplied by the estate — no retouching.',
    alt: {
      en: 'Mato Vicelić’s business card resting on dusty Dingač bottles in the family cellar.',
      hr: 'Posjetnica Mate Vicelića na prašnjavim bocama Dingača u obiteljskom podrumu.', // REVIEW
    },
    src: '/media/vizitka-cellar.jpg',
  },
  'ks-main': {
    kind: 'image',
    ratio: '1914/1113',
    tone: 'sun',
    shot: 'Austrian cadastre 1836: the sheet with the handwritten name Dingac Superiore (owner, 14 Dec 2026).',
    light: 'Scan as supplied by the owner — original colours, no retouching.',
    alt: {
      en: 'Austrian cadastral map of 1836: lilac vineyard parcels with vine symbols and the handwritten name Dingac Superiore.',
      hr: 'Austrijska katastarska karta iz 1836.: ljubičaste vinogradarske čestice sa simbolima loze i rukom pisan naziv Dingac Superiore.', // REVIEW
    },
    src: '/media/katastar/katastar-1836-dingac-superiore.jpg',
  },
  'ks-hand': {
    kind: 'image',
    ratio: '640/200',
    tone: 'sun',
    shot: 'Detail: the handwritten name Dingac Superiore.',
    light: 'Scan as supplied by the owner — original colours, no retouching.',
    alt: {
      en: 'Detail of the 1836 map: Dingac Superiore written by hand.',
      hr: 'Detalj karte iz 1836.: rukom pisano Dingac Superiore.', // REVIEW
    },
    src: '/media/katastar/detail-handwriting.jpg',
  },
  'ks-vines': {
    kind: 'image',
    ratio: '313/224',
    tone: 'sun',
    shot: 'Detail: the Vicelić vineyard parcels (upper area circled by the owner), lilac with vine symbols.',
    light: 'Scan as supplied by the owner — original colours, enlarged only.',
    alt: {
      en: 'Detail of the 1836 map: the Vicelić vineyard parcels, coloured lilac and drawn with small vine symbols.',
      hr: 'Detalj karte iz 1836.: vinogradarske čestice obitelji Vicelić, obojene ljubičasto i ucrtane malim simbolima loze.', // REVIEW
    },
    src: '/media/katastar/detail-vines.jpg',
  },
  'ks-vines-2': {
    kind: 'image',
    ratio: '290/250',
    tone: 'sun',
    shot: 'Detail: the Vicelić vineyard parcels lower on the slope (circled by the owner), lilac with vine symbols.',
    light: 'Scan as supplied by the owner — original colours, enlarged only.',
    alt: {
      en: 'Detail of the 1836 map: more Vicelić vineyard parcels lower on the slope, lilac with vine symbols.',
      hr: 'Detalj karte iz 1836.: još vinogradarskih čestica obitelji Vicelić niže na padini, ljubičasto sa simbolima loze.', // REVIEW
    },
    src: '/media/katastar/detail-vines-2.jpg',
  },
  'ks-piavicino': {
    kind: 'image',
    ratio: '370/170',
    tone: 'sun',
    shot: 'Detail: the Pijavičino label with the year 1836.',
    light: 'Scan as supplied by the owner — original colours, no retouching.',
    alt: {
      en: 'Detail of the 1836 map: the cadastral municipality of Pijavičino, 1836.',
      hr: 'Detalj karte iz 1836.: katastarska općina Pijavičino, 1836.', // REVIEW
    },
    src: '/media/katastar/detail-piavicino.jpg',
  },
  'ks-area': {
    kind: 'image',
    ratio: '1921/1100',
    tone: 'sun',
    shot: 'Wider view of the 1836 sheet: the vineyard slope above the sea.',
    light: 'Scan as supplied by the owner — original colours, no retouching.',
    alt: {
      en: 'Wider view of the 1836 cadastral map: the lilac vineyard slope of Dingac Superiore above the sea.',
      hr: 'Širi prikaz katastarske karte iz 1836.: ljubičasta vinogradarska padina Dingac Superiore iznad mora.', // REVIEW
    },
    src: '/media/katastar/katastar-1836-dingac.jpg',
  },
  'ks-coast': {
    kind: 'image',
    ratio: '1902/1122',
    tone: 'sun',
    shot: 'The 1836 cadastre along the Pelješac coast with Pijavičino.',
    light: 'Scan as supplied by the owner — original colours, no retouching.',
    alt: {
      en: 'The 1836 cadastral sheets along the Pelješac coast, with Pijavičino and the Adriatic.',
      hr: 'Katastarski listovi iz 1836. uz obalu Pelješca, s Pijavičinom i Jadranom.', // REVIEW
    },
    src: '/media/katastar/katastar-1836-peljesac.jpg',
  },
  'guests-vineyard-sip': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Owner photo 67280435: a guest tasting wine among the vines above the sea (Vineyard Tasting card, 15 Dec 2026).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A guest in a white dress tasting wine among the vines, the sea below.',
      hr: 'Gošća u bijeloj haljini kuša vino među trsovima, a ispod je more.', // REVIEW
    },
    src: '/media/guests/vineyard-sip.jpg',
    position: 'object-[50%_42%]',
  },
  'guests-three-table': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'Owner photo 67432487: three guests at the table under the pergola with red wine (Vineyard Table card).',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Three guests laughing at the table under the wooden pergola, glasses of red wine in hand.',
      hr: 'Tri gošće se smiju za stolom pod drvenom pergolom, s čašama crnog vina.', // REVIEW
    },
    src: '/media/guests/three-table.jpg',
    position: 'object-[50%_60%]',
  },
  'guests-three-toast': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Owner photo 67295120: three guests toasting at the table, bread and cured meats.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Three guests raising their glasses at the table, with bread and cured meats.',
      hr: 'Tri gošće nazdravljaju za stolom uz kruh i suhomesnato.', // REVIEW
    },
    src: '/media/guests/three-toast.jpg',
  },
  'guests-three-vineyard': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Owner photo 67306525: three guests with glasses in the vineyard, the limestone ridge behind.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Three guests with glasses of wine in the vineyard, the limestone ridge behind them.',
      hr: 'Tri gošće s čašama vina u vinogradu, iza njih vapnenački greben.', // REVIEW
    },
    src: '/media/guests/three-vineyard.jpg',
    position: 'object-[50%_35%]',
  },
  'guests-couple-toast': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Owner photo 67408662: a couple toasting under the pergola.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A couple toasting with red wine under the wooden pergola.',
      hr: 'Par nazdravlja crnim vinom pod drvenom pergolom.', // REVIEW
    },
    src: '/media/guests/couple-toast.jpg',
    position: 'object-[50%_40%]',
  },
  'guests-rose-glass': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Owner photo 9 (mail 21 Dec 2026): a glass of rosé held by a guest in a white dress, vineyard behind.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A guest in a white lace dress holding a glass of Opolo Rosé, sitting on a stone wall above the vineyard.',
      hr: 'Gošća u bijeloj čipkastoj haljini drži čašu Opolo roséa, sjedeći na kamenom zidu iznad vinograda.', // REVIEW
    },
    src: '/media/guests/rose-glass-vineyard.jpg',
    position: 'object-[50%_45%]',
  },
  'guests-two-toast-sea': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Owner photo 14 (mail 21 Dec 2026): two guests toasting in the vineyard, the sea behind.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Two guests raising their glasses in the vineyard, with a view of the sea.',
      hr: 'Dvije gošće nazdravljaju u vinogradu s pogledom na more.', // REVIEW
    },
    src: '/media/guests/two-toast-sea.jpg',
    position: 'object-[50%_38%]',
  },
  'guests-girl-glass-vineyard': {
    kind: 'image',
    ratio: '2/3',
    tone: 'sun',
    shot: 'Owner photo 12 (mail 21 Dec 2026): a young woman with a glass of wine in the vineyard.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A young woman in a white dress and headscarf holding a glass of rosé in the vineyard, the sea behind.',
      hr: 'Djevojka u bijeloj haljini i s maramom drži čašu roséa u vinogradu, iza nje more.', // REVIEW
    },
    src: '/media/guests/girl-glass-vineyard.jpg',
    position: 'object-[50%_35%]',
  },
  'guests-terrace-sea': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'Owner photo (mail 21 Dec 2026): a guest looking out to sea from the terrace.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A guest sitting on the terrace, looking out over the open sea.',
      hr: 'Gošća sjedi na terasi i gleda prema otvorenom moru.', // REVIEW
    },
    src: '/media/guests/terrace-sea-view-guest.jpg',
    position: 'object-[45%_50%]',
  },
  'guests-vineyard-glass-sea': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Owner photo (mail 21 Dec 2026): a guest tasting wine among the Dingač vines, the sea below.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A guest in a white dress tasting wine among the Dingač vines, the sea below.',
      hr: 'Gošća u bijeloj haljini kuša vino među trsovima Dingača, ispod nje more.', // REVIEW
    },
    src: '/media/guests/vineyard-glass-sea.jpg',
    position: 'object-[40%_45%]',
  },
  'entrance-sign': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'Owner photo 109 (mail 21 Dec 2026): the stone pillar and wooden sign “Vinogradi Vicelić” at the entrance, the sea behind.',
    light: 'As supplied by the estate — original colours and composition.',
    alt: {
      en: 'The entrance to the estate: a dry-stone pillar with a hanging wooden sign “Vinogradi Vicelić”, the sea and islands behind.',
      hr: 'Ulaz na imanje: kameni stup s visećim drvenim natpisom „Vinogradi Vicelić”, iza njega more i otoci.', // REVIEW
    },
    src: '/media/entrance-sign.jpg',
  },
  'stone-1889': {
    kind: 'image',
    ratio: '4/3',
    tone: 'shade',
    shot: 'Owner photo (mail 22 Dec 2026): the stone window frame of the old cellar in Pijavičino with the carved initials M V and the year 1889.',
    light: 'As supplied by the estate — original colours.',
    alt: {
      en: 'Weathered stone window frame of the old family cellar in Pijavičino, with the initials M V (Mato Vicelić) and the year 1889 carved into it.',
      hr: 'Istrošeni kameni okvir prozora starog obiteljskog podruma u Pijavičinu, s uklesanim inicijalima M V (Mato Vicelić) i godinom 1889.', // REVIEW
    },
    src: '/media/stone-1889.jpg',
  },
  'guests-couple-laugh': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Owner photo 67520088: a couple laughing at the tasting table.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A couple laughing at the tasting table, glasses of red wine in hand.',
      hr: 'Par se smije za stolom za degustaciju, s čašama crnog vina.', // REVIEW
    },
    src: '/media/guests/couple-laugh.jpg',
    position: 'object-[50%_45%]',
  },
  'guests-long-table': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'Owner photo 67586021: guests around the long table, Mateo hosting.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Guests around the long table under the pergola, sharing bread, cheese and Dingač, with Mateo hosting.',
      hr: 'Gosti oko dugog stola pod pergolom dijele kruh, sir i Dingač, a Mateo ih ugošćuje.', // REVIEW
    },
    src: '/media/guests/long-table.jpg',
  },
  'guests-group': {
    kind: 'image',
    ratio: '3/2',
    tone: 'sun',
    shot: 'Owner photo 67559429: a group of guests with children on the terrace, vineyard behind.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A group of guests, children among them, smiling on the stone terrace with the vineyard behind.',
      hr: 'Skupina gostiju s djecom smiješi se na kamenoj terasi, iza je vinograd.', // REVIEW
    },
    src: '/media/guests/group-terrace.jpg',
  },
  'guests-dingac-board': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Owner photo 67419707: Dingač bottle and a tasting board, two guests behind.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'A bottle of Dingač and a tasting board on the table, two guests behind.',
      hr: 'Boca Dingača i daska s narescima na stolu, iza dvoje gostiju.', // REVIEW
    },
    src: '/media/guests/dingac-board-couple.jpg',
    position: 'object-[50%_60%]',
  },
  'guests-board-bottle': {
    kind: 'image',
    ratio: '4/5',
    tone: 'sun',
    shot: 'Owner photo 67031478: cured meats, cheese and a bottle of Dingač on the table.',
    light: 'As supplied by the estate.',
    alt: {
      en: 'Cured ham, cheese and dried tomatoes on a wooden board beside a bottle of Dingač.',
      hr: 'Pršut, sir i sušene rajčice na drvenoj dasci uz bocu Dingača.', // REVIEW
    },
    src: '/media/guests/board-bottle.jpg',
    position: 'object-[50%_70%]',
  },
  'bottle-selekcija': {
    kind: 'image',
    ratio: '2/3',
    tone: 'cellar',
    shot: 'Dingač Selekcija 2024: the owner\'s photo (16 Dec 2026), cut out of the straw box, straightened and set like the other packshots; label untouched.',
    light: 'As photographed by the estate (no colour changes).',
    alt: {
      en: 'A bottle of Vicelić Dingač Selekcija 2024 with its gold label.',
      hr: 'Boca Vicelić Dingač Selekcija 2024 sa zlatnom etiketom.', // REVIEW
    },
    src: '/media/studio/white/dingac-selekcija.jpg', // owner, 21 Dec 2026: unified studio set on white (black alternative: /media/studio/black/dingac-selekcija.jpg; render: /media/renders/dingac-selekcija.jpg) (previous packshot: /media/bottle-selekcija-real.jpg),
  },
  'dossier-selekcija': {
    kind: 'image',
    ratio: '2/3',
    tone: 'cellar',
    shot: 'Owner photo Winery_Vicelic17 (mail 21 Dec 2026): bottles of Dingač Selekcija in the estate gift box (previous: /media/selekcija/selekcija-three.jpg).',
    light: 'As photographed by the estate.',
    alt: {
      en: 'Bottles of Vicelić Dingač Selekcija with gold labels lying in the estate’s cardboard box printed “Selekcija Dingač”.',
      hr: 'Boce Vicelić Dingač Selekcije sa zlatnim etiketama položene u kartonsku kutiju vinarije s natpisom „Selekcija Dingač”.', // REVIEW
    },
    src: '/media/selekcija/selekcija-gift-box.jpg',
  },
  'selekcija-straw-box': {
    kind: 'image',
    ratio: '3/4',
    tone: 'cellar',
    shot: 'Owner photo, 16 Dec 2026: Dingač Selekcija 2024 in a wooden box of straw (original, uncut).',
    light: 'As photographed by the estate.',
    alt: {
      en: 'Dingač Selekcija 2024 with its gold label, in a wooden box of straw.',
      hr: 'Dingač Selekcija 2024 sa zlatnom etiketom u drvenoj kutiji sa slamom.', // REVIEW
    },
    src: '/media/selekcija/selekcija-straw-box.jpg',
  },
  'selekcija-lying': {
    kind: 'image',
    ratio: '3/4',
    tone: 'cellar',
    shot: 'Owner photo, 16 Dec 2026: the bottle lying in the straw box (turned upright for the gallery; no other changes).',
    light: 'As photographed by the estate.',
    alt: {
      en: 'A bottle of Dingač Selekcija 2024 resting in straw in a wooden box.',
      hr: 'Boca Dingač Selekcije 2024 položena na slamu u drvenoj kutiji.', // REVIEW
    },
    src: '/media/selekcija/selekcija-lying.jpg',
  },
  // Owner, 21 Dec 2026 (mail "Izmjene", THE FAMILY): From Our Family Archives.
  'archive-suitcase': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'The old family leather suitcase on a stone floor (owner photo, 20 Dec 2026).',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'The old leather family suitcase in which many of our documents were kept.',
      hr: 'Stari obiteljski kožni kovčeg u kojem su sačuvani brojni dokumenti.', // REVIEW
    },
    src: '/media/archive/suitcase.jpg',
  },
  'archive-suitcase-open': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'The suitcase opened: diplomas, certificates and framed photographs inside.',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'The suitcase opened, full of old diplomas, certificates and framed family photographs.',
      hr: 'Otvoreni kovčeg pun starih diploma, svjedodžbi i uokvirenih obiteljskih fotografija.', // REVIEW
    },
    src: '/media/archive/suitcase-open.jpg',
  },
  'archive-1914-savez': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'Letterhead of the Zadružni savez u Splitu, Austria-Hungary.',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'A document of the Cooperative Union in Split (Zadružni savez u Splitu) from the time of Austria-Hungary.',
      hr: 'Dokument Zadružnog saveza u Splitu iz vremena Austro-Ugarske.', // REVIEW
    },
    src: '/media/archive/1914-zadruzni-savez.jpg',
  },
  'archive-1914-letter': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'Typed letter dated Split, 22 rujna 1914.',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'A typed letter of the Cooperative Union, dated Split, 22 September 1914.',
      hr: 'Strojem pisano pismo Zadružnog saveza, Split, 22. rujna 1914.', // REVIEW
    },
    src: '/media/archive/1914-split-letter.jpg',
  },
  'archive-1960': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'PZ Gornji Dingač letter, Pijavičino, 4.VIII.1960, naming the Vicelić household.',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'A document of the Gornji Dingač cooperative, Pijavičino, dated 4 August 1960, naming the Vicelić household.',
      hr: 'Dokument zadruge Gornji Dingač, Pijavičino, od 4. kolovoza 1960., na ime domaćinstva Vicelić.', // REVIEW
    },
    src: '/media/archive/1960-gornji-dingac.jpg',
  },
  'archive-1960-letterhead': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'Green Gornji Dingač letterhead with a grape-vine emblem.',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'The green Gornji Dingač letterhead with its grapevine emblem, Pijavičino, 1960.',
      hr: 'Zeleno zaglavlje zadruge Gornji Dingač s grozdom, Pijavičino, 1960.', // REVIEW
    },
    src: '/media/archive/1960-letterhead.jpg',
  },
  'archive-grape-statement': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'Printed form "Obračun otkupljenog grožđa" with handwritten totals (owner photo IMG_20261220_110926, mail 21 Dec 2026).',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'A cooperative form from 1965 titled “Obračun otkupljenog grožđa” (statement of purchased grapes) with handwritten figures, among old purchase cards.',
      hr: 'Zadružni obrazac iz 1965. „Obračun otkupljenog grožđa” s rukom upisanim brojkama, među starim otkupnim karticama.', // REVIEW
    },
    src: '/media/archive/grape-statement.jpg',
  },
  'archive-1967-potomje': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'Pink grape purchase cards stamped "Dingač" – Potomje, 1967.',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'Pink grape purchase cards of the “Dingač” cooperative in Potomje, 1967.',
      hr: 'Ružičaste otkupne kartice grožđa zadruge „Dingač” u Potomju, 1967.', // REVIEW
    },
    src: '/media/archive/1967-dingac-potomje.jpg',
  },
  'archive-1967-cards': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'A fan of 1967 purchase cards in the name of Vicelić Mato.',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'Purchase cards in the name of Vicelić Mato, with the weights and sugar readings of each delivery.',
      hr: 'Otkupne kartice na ime Vicelić Mato, s težinom i sladorom svake isporuke.', // REVIEW
    },
    src: '/media/archive/1967-cards.jpg',
  },
  'archive-1967-sugar-26': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'Card detail: Šećera 26 %, Vicelić Mato.',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'A card made out to Vicelić Mato recording a grape sugar reading of 26.',
      hr: 'Kartica na ime Vicelić Mato sa zabilježenim sladorom grožđa od 26.', // REVIEW
    },
    src: '/media/archive/1967-sugar-26.jpg',
  },
  'archive-1967-sugar-25': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'Card detail: Šećera 25 %, VICELIĆ.',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'A card made out to Vicelić recording a grape sugar reading of 25.',
      hr: 'Kartica na ime Vicelić sa zabilježenim sladorom grožđa od 25.', // REVIEW
    },
    src: '/media/archive/1967-sugar-25.jpg',
  },
  'archive-1967-bundles': {
    kind: 'image',
    ratio: '3/4',
    tone: 'sun',
    shot: 'Bundles of old purchase cards and harvest records.',
    light: 'Owner photo from the family archive (21 Dec 2026) — original colours, no retouching.',
    alt: {
      en: 'Bundles of old purchase cards and handwritten harvest records, kept for decades.',
      hr: 'Snopovi starih otkupnih kartica i rukom pisanih evidencija berbi, čuvani desetljećima.', // REVIEW
    },
    src: '/media/archive/1967-bundles.jpg',
  },
} satisfies Record<string, ImageSlotDef>;

export type ImageSlotId = keyof typeof imageSlots;

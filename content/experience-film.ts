/**
 * Wine Experience · short films cut from the owner's Google Photos album
 * "Dingač – Wine Experience Video" (owner, 21 Dec 2026). Vertical phone footage,
 * stabilised, 17–20 s each, 720×1280, no audio, 2.5–3.5 MB.
 * The owner will choose one; until then all three are shown with a switcher.
 * To keep only the chosen film, delete the other entries.
 */
export type Film = {
  id: string;
  src: string;
  poster: string;
  label: { en: string; hr: string };
  alt: { en: string; hr: string };
};

export const films: Film[] = [
  {
    id: 'table',
    src: '/media/film/table.mp4',
    poster: '/media/film/table.jpg',
    label: { en: 'The table', hr: 'Stol' },
    alt: {
      en: 'Glasses and Dingač bottles on the long table under the pergola, the Adriatic behind.',
      hr: 'Čaše i boce Dingača na dugom stolu pod pergolom, iza Jadran.',
    },
  },
  {
    id: 'vineyards',
    src: '/media/film/vineyards.mp4',
    poster: '/media/film/vineyards.jpg',
    label: { en: 'Vineyards & sunset', hr: 'Vinogradi i zalazak' },
    alt: {
      en: 'The sea from the Dingač slope, the vineyards and the sun setting over the islands.',
      hr: 'More s padine Dingača, vinogradi i zalazak sunca nad otocima.',
    },
  },
  {
    id: 'tasting',
    src: '/media/film/tasting.mp4',
    poster: '/media/film/tasting.jpg',
    label: { en: 'The tasting', hr: 'Degustacija' },
    alt: {
      en: 'Wine poured above the sea, fish on the grill and guests toasting at the long table.',
      hr: 'Vino se toči iznad mora, riba na gradelama i gosti nazdravljaju za dugim stolom.',
    },
  },
];

export const filmCopy = {
  eyebrow: { en: 'Wine Experience · Dingač', hr: 'Wine Experience · Dingač' },
  title: { en: 'An afternoon above the sea.', hr: 'Popodne iznad mora.' }, // REVIEW
  lede: {
    en: 'Vineyards falling to the Adriatic, a long table under the pergola, and our wines poured by the family.',
    hr: 'Vinogradi koji se spuštaju prema Jadranu, dugi stol pod pergolom i naša vina koja toči obitelj.', // REVIEW
  },
  choose: { en: 'Films', hr: 'Filmovi' },
  pause: { en: 'Pause video', hr: 'Zaustavi video' },
  play: { en: 'Play video', hr: 'Pokreni video' },
};

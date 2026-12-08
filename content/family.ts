/**
 * The Family page — the people behind a certified organic Dingač. Dated history comes from history-claims.ts.
 * Anything the owner has not yet told us is a visible placeholder, never invented.
 */
import type { ClaimId } from './history-claims';

type L = { en: string; hr: string };
export type Beat = { claim: ClaimId } | { year: L; title: L; text: L; placeholder?: boolean };

export const familyPage = {
  meta: {
    description: {
      en: 'The Vicelić family makes something rare on Dingač: organic Plavac Mali, wild yeast, nothing added. The family behind a certified organic Dingač.',
      hr: 'Obitelj Vicelić stvara nešto rijetko na Dingaču: ekološki plavac mali, divlji kvasci, ništa dodano. Obitelj iza ekološki certificiranog Dingača.', // REVIEW
    },
  },
  hero: {
    eyebrow: { en: 'The Family', hr: 'Obitelj' },
    title: { en: 'The Winemaker.', hr: 'Vinar.' }, // REVIEW
    lede: {
      en: 'Some families make wine. This one makes it from Dingač — organically, by hand, with no shortcuts.',
      hr: 'Neke obitelji rade vino. Ova ga radi s Dingača — ekološki, rukama, bez prečaca.', // REVIEW
    },
  },
  mateo: {
    label: { en: 'The winemaker', hr: 'Vinar' },
    name: 'Mateo Vicelić',
    body: {
      en: 'Mateo is the fourth generation. His great-grandfather made wine on these same plots; his grandfather and his father were sea captains. In 2008 Mateo came back to the vineyards and replanted the old family plots — most of the vines today are his, and some of the old ones are 120 years old. He makes the wines himself: Plavac Mali only, organic, fermented with wild yeasts, nothing added.',
      hr: 'Mateo je četvrta generacija. Njegov pradjed radio je vino na istim parcelama; djed i otac bili su kapetani. Mateo se 2008. vratio vinogradima i ponovno zasadio stare obiteljske parcele — većinu današnjih trsova posadio je sam, a neki od starih imaju i 120 godina. Vina radi sam: samo plavac mali, ekološki, divlji kvasci, ništa dodano.', // REVIEW
    },
    quote: {
      en: 'My great-grandfather was a winemaker, my grandfather was a captain, my father was a captain — and I am the fourth generation, the one who came back to wine.',
      hr: 'Meni je pradida bija vinar, dida je bija kapetan, i otac mi je bija kapetan, a ja san sad četvrta generacija koja se, eto, vratila vinarstvu.',
    },
    quoteSource: 'Slobodna Dalmacija, 2024',
    quotePlaceholder: false,
  },
  timeline: {
    label: { en: 'The story', hr: 'Priča' },
    title: { en: 'A long patience.', hr: 'Dugo strpljenje.' }, // REVIEW
    beats: [
      { claim: 'prague-1935' },
      {
        year: { en: 'The war', hr: 'Rat' }, // REVIEW
        title: { en: 'Production stops', hr: 'Proizvodnja staje' }, // REVIEW
        text: { en: 'In the Second World War production was shut down. For decades the family made wine only for its own table — but the vineyards were never abandoned.', hr: 'U Drugom svjetskom ratu proizvodnja je ugašena. Desetljećima je obitelj radila vino samo za svoj stol — ali vinogradi nikad nisu bili zapušteni.' }, // REVIEW
      },
      {
        year: { en: '2008', hr: '2008.' },
        title: { en: 'Mateo comes back', hr: 'Mateo se vraća' }, // REVIEW
        text: { en: 'Mateo Vicelić replants the old family plots on Dingač and starts making wine again — the fourth generation.', hr: 'Mateo Vicelić ponovno sadi stare obiteljske parcele na Dingaču i opet počinje raditi vino — četvrta generacija.' }, // REVIEW
      },
      { claim: 'organic-certified' },
      {
        year: { en: 'Today', hr: 'Danas' },
        title: { en: 'Very little, very carefully', hr: 'Vrlo malo, vrlo pažljivo' }, // REVIEW
        text: { en: 'Three wines from one grape, about 3.5 hectares of vines, a barrique cellar in Pijavičino. A few thousand bottles of each.', hr: 'Tri vina od jedne sorte, oko 3,5 hektara vinograda, barrique podrum u Pijavičinu. Nekoliko tisuća boca svakoga.' }, // REVIEW
      },
    ] as Beat[],
  },
  philosophy: {
    label: { en: 'How we work', hr: 'Kako radimo' }, // REVIEW
    title: { en: 'Four rules. No exceptions.', hr: 'Četiri pravila. Bez iznimaka.' }, // REVIEW
    rules: [
      {
        name: { en: 'Organic', hr: 'Ekološki' },
        text: { en: 'Certified. No pesticides, no herbicides, no synthetic fertilisers on the terroir.', hr: 'Certificirano. Na terroiru nema pesticida, herbicida ni umjetnih gnojiva.' }, // REVIEW
      },
      {
        name: { en: 'Wild yeast', hr: 'Divlji kvasci' },
        text: { en: 'Spontaneous fermentation with the yeasts that live on the grapes and in the cellar.', hr: 'Spontana fermentacija kvascima koji žive na grožđu i u podrumu.' }, // REVIEW
      },
      {
        name: { en: 'Nothing added', hr: 'Ništa dodano' },
        text: { en: 'No enzymes, no additives. Minimal intervention: the wine is guided, not corrected.', hr: 'Bez enzima i dodataka. Minimalna intervencija: vino se vodi, ne ispravlja.' }, // REVIEW
      },
      {
        name: { en: 'Small batches', hr: 'Male serije' },
        text: { en: 'Each wine is made in small lots, by hand, and there is only so much of it.', hr: 'Svako vino radi se u malim serijama, rukama, i ima ga samo toliko.' }, // REVIEW
      },
    ],
  },
  cta: {
    title: { en: 'Meet Mateo.', hr: 'Upoznajte Matea.' }, // REVIEW
    body: {
      en: 'The Vineyard Table: four wines and a private lunch or dinner among the vines, with the story of the family.',
      hr: 'The Vineyard Table: četiri vina i privatni ručak ili večera među trsovima, uz priču o obitelji.', // REVIEW
    },
    book: { en: 'Book The Vineyard Table', hr: 'Rezervirajte The Vineyard Table' },
    all: { en: 'All tastings', hr: 'Sve degustacije' },
  },
};

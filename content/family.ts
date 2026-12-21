/**
 * The Family page — the people behind a certified organic Dingač. Dated history comes from history-claims.ts.
 * Anything the owner has not yet told us is a visible placeholder, never invented.
 */
import type { ClaimId } from './history-claims';
import type { ImageSlotId } from './image-slots';

type L = { en: string; hr: string };
export type Beat = ({ claim: ClaimId } | { year: L; title: L; text: L; placeholder?: boolean }) & { slot?: ImageSlotId };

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
      en: 'Some families make wine. This one makes Dingač — organically, by hand, with no shortcuts.',
      hr: 'Neke obitelji rade vino. Ova radi Dingač — ekološki, rukama, bez prečaca.', // REVIEW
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
      // Owner, 21 Dec 2026 (mail "Izmjene", THE FAMILY): new dated beats from the family archive. Existing beats stay.
      {
        year: { en: '1914', hr: '1914.' },
        title: { en: 'A cooperative document from Austria-Hungary', hr: 'Zadružni dokument iz doba Austro-Ugarske' }, // REVIEW
        text: {
          en: 'A document of the Cooperative Union in Split (Zadružni savez u Splitu), dated 22 September 1914, from the time of Austria-Hungary, kept in our family archive.',
          hr: 'Dokument Zadružnog saveza u Splitu od 22. rujna 1914., iz vremena Austro-Ugarske, sačuvan u našem obiteljskom arhivu.', // REVIEW
        },
        slot: 'archive-1914-letter',
      },
      { claim: 'prague-1935' },
      {
        year: { en: 'The war', hr: 'Rat' }, // REVIEW
        title: { en: 'Production stops', hr: 'Proizvodnja staje' }, // REVIEW
        text: { en: 'In the Second World War production was shut down. For decades the family made wine only for its own table — but the vineyards were never abandoned.', hr: 'U Drugom svjetskom ratu proizvodnja je ugašena. Desetljećima je obitelj radila vino samo za svoj stol — ali vinogradi nikad nisu bili zapušteni.' }, // REVIEW
      },
      {
        year: { en: 'After the Second World War', hr: 'Nakon Drugog svjetskog rata' },
        title: { en: 'Within the cooperative', hr: 'Unutar zadruge' }, // REVIEW
        text: {
          en: 'With the change of the social and economic system, the family carried its winegrowing tradition on within the cooperative system.',
          hr: 'Promjenom društvenog i gospodarskog sustava obitelj nastavlja vinogradarsku tradiciju unutar zadružnog sustava.',
        },
      },
      {
        year: { en: '1957', hr: '1957.' },
        title: { en: 'The oldest known preserved Dingač.', hr: 'Najstariji poznati sačuvani Dingač.' }, // REVIEW
        text: {
          en: 'The Vicelić family is the proud custodian of what is believed to be the oldest preserved vintage of Dingač, dating back to 1957. This remarkable piece of Croatian winemaking history is preserved in a 20-litre glass demijohn in our family cellar in Pijavičino.',
          hr: 'Obitelj Vicelić s ponosom čuva ono što se smatra najstarijom sačuvanom berbom Dingača, iz 1957. godine. Ovaj iznimni dio hrvatske vinarske povijesti čuva se u staklenoj demižani od 20 litara u našem obiteljskom podrumu u Pijavičinu.', // REVIEW
        },
      },
      {
        year: { en: '1960', hr: '1960.' },
        title: { en: 'PZ Gornji Dingač, Pijavičino', hr: 'PZ Gornji Dingač, Pijavičino' },
        text: {
          en: 'An original document of the Gornji Dingač agricultural cooperative in Pijavičino, dated 4 August 1960.',
          hr: 'Originalni dokument Poljoprivredne zadruge Gornji Dingač u Pijavičinu od 4. kolovoza 1960.', // REVIEW
        },
        slot: 'archive-1960',
      },
      {
        year: { en: 'The 1960s', hr: 'Šezdesete' },
        title: { en: '128 families. 28.2 hectares.', hr: '128 obitelji. 28,2 hektara.' },
        text: {
          en: 'In the 1960s, 128 winegrowing families worked just 28.2 hectares of vineyards on Dingač.',
          hr: 'Šezdesetih godina 128 vinogradarskih obitelji obrađivalo je svega 28,2 hektara vinograda na Dingaču.',
        },
      },
      { claim: 'pdo-1964' },
      {
        year: { en: '1967', hr: '1967.' },
        title: { en: 'Grape cards in the name of Mato Vicelić', hr: 'Otkupne kartice na ime Mata Vicelića' }, // REVIEW
        text: {
          en: 'Original grape purchase cards of the PZ Dingač cooperative in Potomje, made out to Mato Vicelić. They record exceptionally high grape sugar readings — 24, 25 and even 26.',
          hr: 'Originalne otkupne kartice grožđa PZ Dingač u Potomju, na ime Mata Vicelića. Na njima su zabilježeni iznimno visoki sladori grožđa — 24, 25, pa i 26.', // REVIEW
        },
        slot: 'archive-1967-sugar-26',
      },
      {
        year: { en: '2008', hr: '2008.' },
        title: { en: 'Mateo comes back', hr: 'Mateo se vraća' }, // REVIEW
        text: { en: 'Mateo Vicelić replants the old family plots on Dingač and starts making wine again — the fourth generation.', hr: 'Mateo Vicelić ponovno sadi stare obiteljske parcele na Dingaču i opet počinje raditi vino — četvrta generacija.' }, // REVIEW
      },
      { claim: 'organic-certified' },
      {
        year: { en: 'Today', hr: 'Danas' },
        title: { en: 'A boutique winery. A family legacy.', hr: 'Butik vinarija. Obiteljsko nasljeđe.' }, // owner, Dec 2026; HR REVIEW
        text: {
          en: 'Today, Vicelić is a family-owned boutique winery cultivating four hectares of certified organic vineyards and producing between 15,000 and 20,000 bottles annually. Four distinctive wines from one indigenous grape variety — Plavac Mali.',
          hr: 'Danas je Vicelić obiteljska butik vinarija koja obrađuje četiri hektara ekološki certificiranih vinograda i proizvodi između 15.000 i 20.000 boca godišnje. Četiri osebujna vina od jedne autohtone sorte — plavca malog.', // REVIEW
        },
      },
    ] as Beat[],
  },
  /** Owner, 21 Dec 2026 (mail "Izmjene", THE FAMILY): original documents from the family archive. */
  archive: {
    label: { en: 'The Family', hr: 'Obitelj' },
    title: { en: 'From Our Family Archives', hr: 'Iz našeg obiteljskog arhiva' }, // REVIEW
    intro: [
      {
        en: 'In an old leather family suitcase we found what generations had kept: cooperative certificates, grape purchase cards and handwritten harvest records.',
        hr: 'U starom obiteljskom kožnom kovčegu pronašli smo ono što su generacije čuvale: stare zadružne potvrde, otkupne kartice grožđa i rukom pisane evidencije berbi.', // REVIEW
      },
      {
        en: 'They do not change our story. They prove it — in the original dates, the cooperative stamps and the name Vicelić, written by hand.',
        hr: 'Oni ne mijenjaju našu priču. Oni je potvrđuju — originalnim datumima, zadružnim pečatima i imenom Vicelić, napisanim rukom.', // REVIEW
      },
    ],
    hint: { en: 'Swipe through the documents · tap to enlarge', hr: 'Listajte dokumente · dodirnite za povećanje' }, // REVIEW
    items: [
      { slot: 'archive-1914-savez', year: { en: '1914', hr: '1914.' }, caption: { en: 'Zadružni savez u Splitu — Cooperative Union in Split, Austria-Hungary', hr: 'Zadružni savez u Splitu, Austro-Ugarska' } },
      { slot: 'archive-1914-letter', year: { en: '22 Sept 1914', hr: '22. 9. 1914.' }, caption: { en: 'A letter of the Cooperative Union, dated Split, 22 September 1914', hr: 'Pismo Zadružnog saveza, Split, 22. rujna 1914.' } },
      { slot: 'archive-1960', year: { en: '4 Aug 1960', hr: '4. 8. 1960.' }, caption: { en: 'PZ Gornji Dingač, Pijavičino — naming the Vicelić household', hr: 'PZ Gornji Dingač, Pijavičino — na ime domaćinstva Vicelić' } },
      { slot: 'archive-grape-statement', year: { en: 'Obračun', hr: 'Obračun' }, caption: { en: 'Obračun otkupljenog grožđa — the cooperative’s statement for the grapes it bought', hr: 'Obračun otkupljenog grožđa' } }, // owner, 21 Dec 2026
      { slot: 'archive-1967-potomje', year: { en: '1967', hr: '1967.' }, caption: { en: 'Grape purchase cards of PZ “Dingač”, Potomje', hr: 'Otkupne kartice grožđa PZ „Dingač”, Potomje' } },
      { slot: 'archive-1967-cards', year: { en: '1967', hr: '1967.' }, caption: { en: 'Cards in the name of Vicelić Mato — sugar readings of 24 and 26', hr: 'Kartice na ime Vicelić Mato — sladori 24 i 26' } },
      { slot: 'archive-1967-sugar-26', year: { en: 'Sugar 26', hr: 'Slador 26' }, caption: { en: 'An exceptionally high grape sugar reading: 26', hr: 'Iznimno visok slador grožđa: 26' } },
      { slot: 'archive-1967-sugar-25', year: { en: 'Sugar 25', hr: 'Slador 25' }, caption: { en: 'Another card for Vicelić: sugar 25', hr: 'Još jedna kartica na ime Vicelić: slador 25' } },
      { slot: 'archive-1967-bundles', year: { en: 'The harvests', hr: 'Berbe' }, caption: { en: 'Bundles of purchase cards and handwritten harvest records', hr: 'Snopovi otkupnih kartica i rukom pisanih evidencija berbi' } },
    ] as { slot: ImageSlotId; year: L; caption: L }[],
    closing: 'Generations change. The land remains.', // owner's line, kept in English on both locales
    closingHr: 'Generacije se mijenjaju. Zemlja ostaje.', // REVIEW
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
  /** Owner, 12 Dec 2026 (change 14): the great-grandfather's business card. Text is the owner's. */
  heritage: {
    label: { en: 'A century of heritage', hr: 'Stoljeće nasljeđa' }, // REVIEW
    title: { en: 'A piece of our history. Over a century old.', hr: 'Djelić naše povijesti. Star više od stoljeća.' }, // REVIEW
    card: ['Mato Vicelić', 'Posjednik', 'Pijavičino, Pelješac'],
    body: [
      {
        en: 'More than a century ago, my great-grandfather, Mato Vicelić, carried this business card bearing his name, the title “Posjednik” (landowner), and the name of our family’s village, Pijavičino, Pelješac.',
        hr: 'Prije više od stotinu godina moj pradjed, Mato Vicelić, nosio je ovu posjetnicu s vlastitim imenom, titulom „Posjednik” i imenom našeg obiteljskog sela, Pijavičino, Pelješac.', // REVIEW
      },
      // Owner, 14 Dec 2026 (mail "Vizitka"): winemaker, landowner, one of the larger wine merchants
      // on Pelješac; exports to Vienna and Prague; cards found in the old family cellar. Wording ours — approved by the owner 14 Dec 2026.
      {
        en: 'He was a winemaker, a landowner and one of the larger wine merchants on Pelješac. In his day, our family’s wines travelled as far as Vienna and Prague.',
        hr: 'Bio je vinar, posjednik i jedan od većih vinskih trgovaca na Pelješcu. U njegovo doba vina naše obitelji putovala su sve do Beča i Praga.', // REVIEW
      },
      {
        en: 'We found his cards, still in their original box, in our old family cellar in Pijavičino.',
        hr: 'Njegove posjetnice pronašli smo, još u originalnoj kutiji, u našem starom obiteljskom podrumu u Pijavičinu.', // REVIEW
      },
      {
        en: 'Preserved by our family for generations, this small piece of history is a tangible connection to our roots and a reminder of our family’s longstanding connection to this land.',
        hr: 'Sačuvan u obitelji kroz generacije, ovaj mali djelić povijesti opipljiva je veza s našim korijenima i podsjetnik na dugu povezanost naše obitelji s ovom zemljom.', // REVIEW
      },
    ],
    signature: '— Mateo Vicelić',
  },
  cta: {
    title: { en: 'Meet Mateo.', hr: 'Upoznajte Matea.' }, // REVIEW
    body: {
      en: 'Join Mateo Vicelić for an exclusive private wine tasting in our Grand Dingač vineyard, overlooking the Adriatic Sea. Discover our certified organic wines, the exceptional Dingač terroir and the story behind every bottle, personally guided by the winemaker himself.',
      hr: 'Pridružite se Mateu Viceliću na ekskluzivnoj privatnoj degustaciji u našem vinogradu na Dingaču, s pogledom na Jadransko more. Otkrijte naša ekološki certificirana vina, izniman terroir Dingača i priču iza svake boce, uz vodstvo samog vinara.', // REVIEW
    },
    keys: [
      { en: 'Private & exclusive wine experience', hr: 'Privatno i ekskluzivno vinsko iskustvo' },
      { en: 'Hosted by the winemaker himself', hr: 'Vodi ga sam vinar' },
      { en: 'By appointment only', hr: 'Isključivo uz najavu' },
    ], // REVIEW
    archiveCaption: {
      title: 'Dingač · 1957',
      en: 'The oldest known preserved Dingač, kept in our family cellar in Pijavičino.',
      hr: 'Najstariji poznati sačuvani Dingač, čuva se u našem obiteljskom podrumu u Pijavičinu.', // REVIEW
    },
    book: { en: 'Book The Vineyard Table', hr: 'Rezervirajte The Vineyard Table' },
    all: { en: 'All tastings', hr: 'Sve degustacije' },
  },
};

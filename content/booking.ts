/**
 * Copy for the Experience page, the booking widget, confirmations and emails.
 * Policies confirmed by the owner, 15 Dec 2026.
 */
type L = { en: string; hr: string };

export const experiencePage = {
  eyebrow: { en: 'Private Wine Tasting Experience', hr: 'Ekskluzivno vinsko iskustvo' }, // owner's wording (Final.docx)
  title: { en: 'The Experience', hr: 'Degustacije' }, // REVIEW — used for the page title / SEO
  heroTitle: { en: ['Taste Dingač', 'where it is born.'], hr: ['Kušajte Dingač', 'ondje gdje nastaje.'] }, // REVIEW
  heroLede: {
    en: 'The most organic of wine-tasting experiences: two private tastings in our Grand Dingač vineyard, above the Adriatic — always hosted by the winemaker himself, by appointment only.',
    hr: 'Vinsko iskustvo u svom najprirodnijem obliku: dvije privatne degustacije u našem vinogradu na Dingaču, iznad Jadrana — uvijek uz samog vinara, isključivo uz najavu.', // first clause: owner, 15 Dec 2026
  },
  heroCta: { en: 'Book a tasting', hr: 'Rezerviraj degustaciju' },
  heroSecondary: { en: 'The two tastings', hr: 'Dvije degustacije' }, // REVIEW
  archiveWine: { en: 'Dingač Selekcija 2024', hr: 'Dingač Selekcija 2024' },
  metaWines: { en: 'wines', hr: 'vina' },
  metaGuests: { en: 'guests', hr: 'gostiju' },
  metaFood: { en: 'food pairing', hr: 'sparivanje s hranom' }, // REVIEW
  metaPrivate: { en: 'private', hr: 'privatno' },
  bookNamed: { en: 'Book {name}', hr: 'Rezerviraj {name}' },
  viewExperience: { en: 'View the experience', hr: 'Pogledajte iskustvo' }, // REVIEW
  menu: { en: 'The menu', hr: 'Meni' },
  choose: { en: 'Choose your tasting', hr: 'Odaberite degustaciju' },
  /** Guests at the estate (owner's photos, 15 Dec 2026). */
  moments: {
    eyebrow: { en: 'Guests at the estate', hr: 'Gosti na imanju' }, // REVIEW
    title: { en: 'Around our table.', hr: 'Za našim stolom.' }, // REVIEW
  },
  details: { en: 'See the tasting', hr: 'Pogledajte degustaciju' }, // REVIEW
  bookShort: { en: 'Book', hr: 'Rezerviraj' },
  other: { en: 'The other tasting', hr: 'Druga degustacija' },
  includes: { en: 'Included', hr: 'Uključeno' },
  shipHome: {
    en: 'Flying home? Order the wines you tasted at the winery — we ship them to your door across the EU, and to the United Kingdom, the United States, Norway and Switzerland, with all export costs included.',
    hr: 'Putujete avionom? Vina koja ste kušali naručite u vinariji — šaljemo ih na kućnu adresu diljem EU te u Ujedinjeno Kraljevstvo, SAD, Norvešku i Švicarsku, sa svim uključenim izvoznim troškovima.', // REVIEW
  },
  shipHomeLink: { en: 'How shipping works (PDF)', hr: 'Kako funkcionira dostava (PDF)' },
  compare: {
    eyebrow: { en: 'Which one?', hr: 'Koju odabrati?' }, // REVIEW
    title: { en: 'The same four wines. Two ways to meet them.', hr: 'Ista četiri vina. Dva načina da ih upoznate.' }, // REVIEW
    lede: {
      en: 'The Vineyard Table turns the tasting into an intimate private lunch or dinner in the vineyard: half an hour longer, and every wine meets its own dish of the Adriatic instead of a snack.',
      hr: 'The Vineyard Table degustaciju pretvara u intimni privatni ručak ili večeru u vinogradu: pola sata dulje, a svako vino umjesto zakuske dobiva svoje jelo Jadrana.', // REVIEW
    },
    price: { en: 'Per person', hr: 'Po osobi' },
    length: { en: 'Duration', hr: 'Trajanje' },
    format: { en: 'At the table', hr: 'Za stolom' },
    formatA: { en: 'Private tasting with a snack for each wine', hr: 'Privatna degustacija uz zakusku za svako vino' }, // REVIEW
    formatB: { en: 'Intimate private lunch or dinner in the vineyard', hr: 'Intimni privatni ručak ili večera u vinogradu' }, // REVIEW
  },
  hideExperience: { en: 'Close', hr: 'Zatvori' },
  signature: {
    label: { en: 'The signature experience', hr: 'Ekskluzivno iskustvo' }, // REVIEW
    detail: { en: 'Private · max {max} guests', hr: 'Privatno · najviše {max} gostiju' }, // REVIEW
  },
  bookingEyebrow: { en: 'Reserve', hr: 'Rezervacija' },
  bookingTitle: { en: 'Choose your day on the terroir.', hr: 'Odaberite svoj dan na terroiru.' }, // REVIEW
  whereOverlay: {
    en: ['Above the Adriatic.', 'On the southern slopes of Pelješac.'],
    hr: ['Iznad Jadrana.', 'Na južnim obroncima Pelješca.'], // REVIEW
  },
  route: [
    { name: { en: 'Dubrovnik', hr: 'Dubrovnik' }, time: { en: '~1 h 15 min', hr: '~1 h 15 min' } },
    { name: { en: 'Split', hr: 'Split' }, time: { en: '~2 h', hr: '~2 h' } },
  ],
  tradeBanner: {
    label: { en: 'For hotels, concierges & private drivers', hr: 'Za hotele, concierge službe i privatne vozače' }, // REVIEW
    text: { en: 'Trade bookings and private arrangements.', hr: 'Partnerske rezervacije i privatni dogovori.' }, // REVIEW
    cta: { en: 'Enquire', hr: 'Upit' },
  },
  lede: {
    en: 'Come and taste our vintages while enjoying the spectacular sea views, and get to know our terroir in the most unique and organic way — in the grand vineyards of Dingač. Each selection includes a private, assisted wine tasting, with the presentation of our winemaking philosophy and our family’s winemaking history.',
    hr: 'Dođite i kušajte naša vina uz spektakularan pogled na more i upoznajte naš terroir na jedinstven i organski način — u velebnim vinogradima Dingača. Svaki odabir uključuje vođeno kušanje vina uz predstavljanje naše filozofije proizvodnje i povijesti naše obitelji u vinarstvu.', // owner's text (Wine Experience.docx); REVIEW
  },
  jump: { en: 'Choose a date', hr: 'Odaberite datum' }, // REVIEW
  perPerson: { en: 'per person', hr: 'po osobi' },
  duration: { en: 'Duration', hr: 'Trajanje' },
  group: { en: 'Group', hr: 'Grupa' },
  wines: { en: 'Wines', hr: 'Vina' },
  food: { en: 'Food', hr: 'Hrana' },
  languages: { en: 'Languages', hr: 'Jezici' },
  included: { en: 'Included', hr: 'Uključeno' },
  children: { en: 'Children', hr: 'Djeca' },
  guestsRange: { en: '{min}–{max} guests', hr: '{min}–{max} gostiju' }, // REVIEW
  noFood: { en: 'Wine only', hr: 'Samo vino' },
  expect: { en: 'What to expect', hr: 'Što vas očekuje' }, // REVIEW
  book: { en: 'Book this tasting', hr: 'Rezerviraj ovu degustaciju' }, // REVIEW
  proposal: { en: 'Prices from the estate’s 2025 list, VAT included. Times and group sizes to be confirmed by the estate.', hr: 'Cijene iz cjenika vinarije za 2025., PDV uključen. Termine i veličinu grupe potvrđuje vinarija.' }, // REVIEW
  langNames: { en: { en: 'English', hr: 'Croatian' }, hr: { en: 'engleski', hr: 'hrvatski' } },
  where: {
    eyebrow: { en: 'Where', hr: 'Gdje' },
    title: { en: 'On the Pelješac peninsula, above the sea.', hr: 'Na poluotoku Pelješcu, iznad mora.' }, // REVIEW
    directions: { en: 'Directions', hr: 'Upute za dolazak' },
    location: {
      en: 'All our private wine tastings take place in our Grand Dingač vineyard, not at the winery in Pijavičino. Please use the Google Maps location for directions.',
      hr: 'Sve naše privatne degustacije održavaju se u našem vinogradu na Dingaču, a ne u vinariji u Pijavičinu. Za upute koristite lokaciju u Google kartama.', // REVIEW
    },
  },
  faqTitle: { en: 'Before you come', hr: 'Prije dolaska' }, // REVIEW
  trade: {
    eyebrow: { en: 'For concierges & tour operators', hr: 'Za concierge službe i turoperatore' }, // REVIEW
    title: { en: 'Booking for your guests?', hr: 'Rezervirate za svoje goste?' }, // REVIEW
    body: {
      en: 'Hotels, private drivers and agencies: tell us who you are and we will send trade rates and a direct line for your bookings.',
      hr: 'Hoteli, privatni vozači i agencije: javite nam tko ste i poslat ćemo vam partnerske cijene i izravan kontakt za rezervacije.', // REVIEW
    },
    fields: {
      company: { en: 'Company / hotel', hr: 'Tvrtka / hotel' },
      role: { en: 'Your role', hr: 'Vaša uloga' },
      name: { en: 'Name', hr: 'Ime i prezime' },
      email: { en: 'Email', hr: 'E-pošta' },
      phone: { en: 'Phone / WhatsApp', hr: 'Telefon / WhatsApp' },
      volume: { en: 'Guests per season (approx.)', hr: 'Gostiju po sezoni (okvirno)' }, // REVIEW
      message: { en: 'Anything else', hr: 'Napomena' },
    },
    roles: [
      { en: 'Hotel concierge', hr: 'Hotelski concierge' },
      { en: 'Private driver', hr: 'Privatni vozač' },
      { en: 'Tour operator / agency', hr: 'Turoperator / agencija' },
      { en: 'Other', hr: 'Ostalo' },
    ],
    submit: { en: 'Request trade rates', hr: 'Zatražite partnerske cijene' }, // REVIEW
    sent: { en: 'Thank you. We will reply within one working day.', hr: 'Hvala. Odgovorit ćemo unutar jednog radnog dana.' }, // REVIEW
  },
};

export const widget = {
  title: { en: 'Book a tasting', hr: 'Rezervirajte degustaciju' }, // REVIEW
  step: { en: 'Step', hr: 'Korak' },
  chooseTasting: { en: 'Tasting', hr: 'Degustacija' },
  chooseDate: { en: 'Date', hr: 'Datum' },
  chooseTime: { en: 'Time', hr: 'Vrijeme' },
  guests: { en: 'Guests', hr: 'Gosti' },
  adults: { en: 'Adults', hr: 'Odrasli' },
  adultsNote: { en: '18+ · {price} each', hr: '18+ · {price} po osobi' }, // REVIEW
  childrenLabel: { en: 'Children', hr: 'Djeca' },
  childrenNote: { en: 'Under 18 · free · grape juice', hr: 'Mlađi od 18 · besplatno · sok od grožđa' }, // REVIEW
  details: { en: 'Your details', hr: 'Vaši podaci' },
  name: { en: 'Full name', hr: 'Ime i prezime' },
  email: { en: 'Email', hr: 'E-pošta' },
  phone: { en: 'Phone / WhatsApp', hr: 'Telefon / WhatsApp' },
  phoneHint: { en: 'So we can reach you on the day.', hr: 'Kako bismo vas mogli dobiti na dan dolaska.' }, // REVIEW
  notes: { en: 'Notes — dietary needs, occasion', hr: 'Napomena — prehrana, prigoda' }, // REVIEW
  terms: {
    en: 'I accept the {terms}.',
    hr: 'Prihvaćam {terms}.', // REVIEW
  },
  /** Owner, 22 Dec 2026: deposit online, the rest at the tasting; cancellation shown clearly. */
  deposit: { en: 'Deposit today ({pct} %)', hr: 'Polog danas ({pct} %)' }, // REVIEW
  balance: { en: 'Remaining, paid at the tasting (cash or card)', hr: 'Ostatak, na degustaciji (gotovina ili kartica)' }, // owner, 22 Dec 2026
  confirmPay: { en: 'Confirm & Pay Deposit', hr: 'Potvrdi i plati polog' }, // REVIEW
  available: { en: 'Available', hr: 'Slobodno' },
  cancelTitle: { en: 'Cancellation', hr: 'Otkazivanje' },
  cancelTerms: {
    en: 'Cancel 48 hours or more before your tasting and we refund your deposit in full. Later cancellations and no-shows: the deposit is not refunded, but we will always try to move you to another day.',
    hr: 'Otkažete li najkasnije 48 sati prije degustacije, vraćamo cijeli polog. Kod kasnijeg otkaza ili nedolaska polog se ne vraća, ali uvijek ćemo vas pokušati premjestiti na drugi dan.', // REVIEW
  },
  experienceLabel: { en: 'Wine experience', hr: 'Vinsko iskustvo' },
  termsLink: { en: 'terms of booking', hr: 'uvjete rezervacije' },
  total: { en: 'Total', hr: 'Ukupno' },
  vat: { en: 'VAT included', hr: 'PDV uključen' },
  pay: { en: 'Pay {total} securely', hr: 'Platite {total} sigurno' }, // REVIEW
  bookSecurely: { en: 'Book securely', hr: 'Rezerviraj sigurno' }, // REVIEW
  book: { en: 'Book', hr: 'Rezerviraj' },
  guestsCount: { en: '{n} guests', hr: 'gostiju: {n}' }, // REVIEW
  paying: { en: 'Opening secure payment…', hr: 'Otvaramo sigurno plaćanje…' }, // REVIEW
  secure: { en: 'Card, Apple Pay or Google Pay · processed by Stripe', hr: 'Kartica, Apple Pay ili Google Pay · obrađuje Stripe' }, // REVIEW
  demoNote: { en: 'Demo mode — no real payment is taken.', hr: 'Demo način — ne naplaćuje se stvarno.' },
  prevMonth: { en: 'Previous month', hr: 'Prethodni mjesec' },
  nextMonth: { en: 'Next month', hr: 'Sljedeći mjesec' },
  loading: { en: 'Checking availability…', hr: 'Provjeravamo dostupnost…' }, // REVIEW
  noDate: { en: 'Choose a date to see times.', hr: 'Odaberite datum za prikaz termina.' }, // REVIEW
  seatsLeft: { en: '{n} left', hr: 'još {n}' }, // REVIEW
  full: { en: 'Full', hr: 'Popunjeno' },
  tooLate: { en: 'Too soon', hr: 'Prekasno' }, // REVIEW
  unavailable: { en: 'Unavailable', hr: 'Nedostupno' },
  legend: { open: { en: 'Available', hr: 'Slobodno' }, full: { en: 'Full', hr: 'Popunjeno' }, request: { en: 'On request', hr: 'Na upit' } },
  leadTime: { en: 'Bookings close 12 hours before each tasting.', hr: 'Rezervacije se zatvaraju 12 sati prije svake degustacije.' }, // REVIEW
  request: {
    title: { en: 'Winter tastings are by appointment.', hr: 'Zimske degustacije su uz najavu.' }, // REVIEW
    body: {
      en: 'From November to March tastings are on request. Tell us the day and the size of your group: we confirm within a day, then send you a link to pay the 30 % deposit.',
      hr: 'Od studenoga do ožujka degustacije su na upit. Javite nam dan i veličinu grupe: potvrdit ćemo unutar jednog dana i poslati vam poveznicu za uplatu pologa od 30 %.', // REVIEW
    },
    time: { en: 'Preferred time', hr: 'Željeno vrijeme' },
    submit: { en: 'Send request', hr: 'Pošaljite upit' },
    sent: { en: 'Request sent. We will write to you within a day.', hr: 'Upit je poslan. Javit ćemo vam se unutar jednog dana.' }, // REVIEW
  },
  errors: {
    generic: { en: 'Something went wrong. Please try again, or message us on WhatsApp.', hr: 'Nešto nije u redu. Pokušajte ponovno ili nam pišite na WhatsApp.' }, // REVIEW
    not_enough_seats: { en: 'Those seats were just taken. Please choose another time.', hr: 'Ta su mjesta upravo zauzeta. Odaberite drugi termin.' }, // REVIEW
    slot_unavailable: { en: 'That time is no longer available.', hr: 'Taj termin više nije dostupan.' }, // REVIEW
    date_unavailable: { en: 'That date is no longer available.', hr: 'Taj datum više nije dostupan.' }, // REVIEW
    too_few_guests: { en: 'This tasting needs at least {min} guests.', hr: 'Za ovu degustaciju potrebno je najmanje {min} gostiju.' }, // REVIEW
    too_many_guests: { en: 'For more than {max} guests, please contact us.', hr: 'Za više od {max} gostiju, javite nam se.' }, // REVIEW
    invalid: { en: 'Please check the highlighted fields.', hr: 'Provjerite označena polja.' }, // REVIEW
  },
  selected: { en: 'Your tasting', hr: 'Vaša degustacija' },
  pickDate: { en: 'Choose a date', hr: 'Odaberite datum' },
  steps: {
    label: { en: 'Booking steps', hr: 'Koraci rezervacije' },
    when: { en: 'Date & time', hr: 'Datum i vrijeme' },
    review: { en: 'Review', hr: 'Pregled' },
    next: { en: 'Next', hr: 'Dalje' },
    back: { en: 'Back', hr: 'Natrag' },
    pay: { en: 'Pay', hr: 'Plati' },
  },
  change: { en: 'Change', hr: 'Promijeni' },
  perPerson: { en: 'per person', hr: 'po osobi' },
  review: {
    open: { en: 'Review booking', hr: 'Pregled rezervacije' },
    title: { en: 'Review your booking', hr: 'Pregled rezervacije' },
    lede: { en: 'Check the details below, then continue to secure payment.', hr: 'Provjerite podatke, zatim nastavite na sigurno plaćanje.' }, // REVIEW
    date: { en: 'Date', hr: 'Datum' },
    time: { en: 'Time', hr: 'Vrijeme' },
    guests: { en: 'Guests', hr: 'Gosti' },
    guestsLine: { en: '{adults} adults · {children} children', hr: 'odrasli: {adults} · djeca: {children}' }, // REVIEW
    contact: { en: 'Booked by', hr: 'Rezervira' },
    edit: { en: 'Edit', hr: 'Uredi' },
    continue: { en: 'Continue to payment', hr: 'Nastavi na plaćanje' },
  },
  weekdaysShort: { en: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'], hr: ['Po', 'Ut', 'Sr', 'Če', 'Pe', 'Su', 'Ne'] },
};

export const confirmation = {
  eyebrow: { en: 'Booking confirmed', hr: 'Rezervacija potvrđena' }, // REVIEW
  title: { en: 'The terroir is expecting you.', hr: 'Terroir vas očekuje.' }, // REVIEW
  pendingTitle: { en: 'Confirming your payment…', hr: 'Potvrđujemo vaše plaćanje…' }, // REVIEW
  pendingBody: { en: 'This takes a few seconds. You can refresh this page.', hr: 'To traje nekoliko sekundi. Možete osvježiti stranicu.' }, // REVIEW
  failedTitle: { en: 'This booking was not completed.', hr: 'Ova rezervacija nije dovršena.' }, // REVIEW
  failedBody: { en: 'No payment was taken. The seats have been released.', hr: 'Ništa nije naplaćeno. Mjesta su oslobođena.' }, // REVIEW
  tryAgain: { en: 'Choose another time', hr: 'Odaberite drugi termin' },
  sentTo: { en: 'A confirmation has been sent to {email}.', hr: 'Potvrda je poslana na {email}.' }, // REVIEW
  reference: { en: 'Reference', hr: 'Broj rezervacije' },
  when: { en: 'When', hr: 'Kada' },
  guests: { en: 'Guests', hr: 'Gosti' },
  paid: { en: 'Paid', hr: 'Plaćeno' },
  depositPaid: { en: 'Deposit paid', hr: 'Plaćeni polog' }, // REVIEW
  balanceDue: { en: 'To pay at the tasting (cash or card)', hr: 'Za platiti na degustaciji (gotovina ili kartica)' }, // owner, 22 Dec 2026
  totalPrice: { en: 'Total price', hr: 'Ukupna cijena' },
  where: { en: 'Where', hr: 'Gdje' },
  addToCalendar: { en: 'Add to calendar', hr: 'Dodaj u kalendar' },
  directions: { en: 'Directions', hr: 'Upute za dolazak' },
  whatsapp: { en: 'Message us on WhatsApp', hr: 'Pišite nam na WhatsApp' },
  whatsappText: { en: 'Hello, this is about my booking {ref}.', hr: 'Dobar dan, javljam se u vezi rezervacije {ref}.' }, // REVIEW
  cancellation: {
    en: 'Plans change. Cancel 48 hours or more before your tasting and we refund your deposit in full — just reply to the confirmation email or message us. Later cancellations and no-shows: the deposit is not refunded.',
    hr: 'Planovi se mijenjaju. Otkažite najkasnije 48 sati prije degustacije i vraćamo cijeli polog — odgovorite na e-poruku s potvrdom ili nam pišite. Kod kasnijeg otkaza ili nedolaska polog se ne vraća.', // REVIEW
  },
  // EN plural forms are chosen in code (adult/adults, child/children); HR uses a count form that needs no plural.
  adultsChildren: { en: '{adults} {adultWord}, {children} {childWord}', hr: 'odraslih: {adults}, djece: {children}' }, // REVIEW
  adultsOnly: { en: '{adults} {adultWord}', hr: 'odraslih: {adults}' }, // REVIEW
};

export const email = {
  guestSubject: { en: 'Your tasting at Vicelić — {when}', hr: 'Vaša degustacija u vinariji Vicelić — {when}' }, // REVIEW
  greeting: { en: 'Dear {name},', hr: 'Poštovani/a {name},' }, // REVIEW
  intro: {
    en: 'Your tasting in Dingač is booked. We look forward to welcoming you.',
    hr: 'Vaša degustacija na Dingaču je rezervirana. Veselimo se vašem dolasku.', // REVIEW
  },
  ics: { en: 'The calendar invitation is attached.', hr: 'Pozivnica za kalendar je u privitku.' }, // REVIEW
  signoff: { en: 'See you on the terroir,', hr: 'Vidimo se na terroiru,' }, // REVIEW
  family: { en: 'The Vicelić family', hr: 'Obitelj Vicelić' },
  wineryNew: { en: 'New booking', hr: 'Nova rezervacija' },
  wineryOverbooked: {
    en: 'WARNING: this payment arrived after the seat hold expired and the slot is now over capacity. Please contact the guest.',
    hr: 'UPOZORENJE: plaćanje je stiglo nakon isteka zadržavanja i termin je sada prebukiran. Molimo kontaktirajte gosta.',
  },
};

export const faq: { q: L; a: L }[] = [
  {
    q: { en: 'Can we bring children?', hr: 'Možemo li povesti djecu?' }, // REVIEW
    a: {
      en: 'Yes. Children under 18 do not pay for the tasting; they get grape juice instead. Please add them when you book so we set a place.',
      hr: 'Da. Djeca mlađa od 18 godina ne plaćaju degustaciju; za njih je sok od grožđa. Dodajte ih pri rezervaciji kako bismo pripremili mjesto.', // REVIEW
    },
  },
  {
    q: { en: 'Accessibility', hr: 'Pristupačnost' }, // REVIEW
    a: {
      en: 'We have two tasting terraces: one can be reached without steps, the other by stairs. Tell us when you book and we will adapt the tasting for guests with limited mobility.',
      hr: 'Imamo dvije terase za degustacije: do jedne se dolazi bez stepenica, a do druge stepenicama. Javite nam pri rezervaciji i prilagodit ćemo degustaciju gostima smanjene pokretljivosti.', // REVIEW
    },
  },
  {
    q: { en: 'Dietary requirements', hr: 'Posebna prehrana' }, // REVIEW
    a: {
      en: "Tell us in the booking notes — vegetarian, no shellfish, allergies. Both tastings are adapted for you.",
      hr: 'Navedite u napomeni uz rezervaciju — vegetarijanska prehrana, bez školjaka, alergije. Obje degustacije prilagodit ćemo vama.', // REVIEW
    },
  },
  {
    q: { en: 'Cancellation', hr: 'Otkazivanje' }, // REVIEW
    a: {
      en: 'When you book you pay a 30 % deposit; the rest is paid at the tasting, in cash or by card. Cancel 48 hours or more before your tasting and we refund the deposit in full. Later than that, the deposit cannot be refunded, but we will always try to move you to another day.',
      hr: 'Pri rezervaciji plaćate polog od 30 %, a ostatak na degustaciji, gotovinom ili karticom. Otkažete li najkasnije 48 sati prije degustacije, vraćamo cijeli polog. Nakon toga polog se ne vraća, ali uvijek ćemo vas pokušati premjestiti na drugi dan.', // REVIEW
    },
  },
  {
    q: { en: 'Getting here', hr: 'Kako doći' }, // REVIEW
    a: {
      en: 'All tastings take place at Vicelić Grand Vineyard Dingač — not at the winery in Pijavičino. By car: about 1 h 15 min from Dubrovnik, about 2 h from Split. “Get directions on Google Maps” opens the exact location. There is parking at the vineyard for two minibuses and two cars.',
      hr: 'Sve degustacije održavaju se u vinogradu Vicelić Grand Vineyard Dingač — ne u vinariji u Pijavičinu. Automobilom: oko 1 h 15 min iz Dubrovnika, oko 2 h iz Splita. „Upute u Google kartama” otvaraju točnu lokaciju. Kod vinograda je parking za dva kombija i dva osobna automobila.', // REVIEW
    },
  },
  {
    q: { en: 'Who drives?', hr: 'Tko vozi?' }, // REVIEW
    a: {
      en: 'Please plan a designated driver — drink-driving limits in Croatia are strict. There is water and a spittoon on every table.',
      hr: 'Molimo dogovorite vozača koji neće piti — ograničenja za vožnju pod utjecajem alkohola u Hrvatskoj su stroga. Na svakom stolu su voda i posuda za izlijevanje.', // REVIEW
    },
  },
];

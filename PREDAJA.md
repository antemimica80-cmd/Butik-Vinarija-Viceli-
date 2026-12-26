# Predaja web-stranice — Vicelić Boutique Winery

Za: Mateo Vicelić · Pripremio: Ante Mimica (uz Claude Code) · 22. prosinca 2026.

Ovaj dokument opisuje što je napravljeno, što još treba za objavu na **vicelic.hr** i kako
nastaviti rad u **tvom Claude Code računu**. Stranicu je izradio Claude Code, pa je najlakše da
ga i ti koristiš za izmjene: otvoriš ovaj kod i napišeš mu na hrvatskom što želiš.

> **Lozinke nisu u ovom dokumentu ni u kodu.** cPanel, WordPress i web@vicelic.hr pristupi su u
> tvom mailu od 22. 12. 2026. Nikad ih ne upisuj u kod. Upiši ih samo u postavke hostinga
> (Environment Variables). Budući da su poslani običnim mailom, preporuka je **promijeniti ih** nakon selidbe.

---

## 1. Što je napravljeno

| Dio | Stanje |
|---|---|
| Cijela stranica na EN i HR: naslovnica, Wine Experience, Dingač, Obitelj i arhiv, Vina, Posjet, Trgovina, pravne stranice | gotovo |
| **Booking** za The Vineyard Tasting i The Vineyard Table: termini, dvije terase + 30 min pripreme, polog 30 % preko Stripea, ostatak na degustaciji (gotovina ili kartica), uvjeti otkazivanja 48 h | gotovo, testirano u demo načinu |
| Zimske degustacije (studeni – ožujak) na upit. U adminu potvrdiš upit, a gost dobiva link za polog (termin je rezerviran 5 dana) | gotovo |
| Potvrde e-poštom gostu (s .ics kalendarom) i obavijest vinariji | gotovo, treba ključ za slanje maila (Resend) |
| **Webshop** (boce i kutije, košarica, Stripe, zalihe) | gotovo, treba potvrditi cijene dostave i zalihe |
| **/admin**: rezervacije, blokiranje dana i termina, promjena termina, zimski upiti, narudžbe i zalihe | gotovo |
| SEO: naslovi, opisi, hreflang, sitemap.xml, robots.txt, strukturirani podaci, Open Graph slike | gotovo |
| Pregled dizajna: https://antemimica80-cmd.github.io/Butik-Vinarija-Viceli-/ (samo izgled, ne može se plaćati) | radi |

---

## 2. Hosting: postojeći cPanel ili nešto drugo?

Nova stranica **nije WordPress**. Rađena je u **Next.js** (Node.js), a booking, Stripe i webshop
trebaju server koji pokreće Node.js te bazu **PostgreSQL**. Klasični cPanel hosting obično ima
samo PHP i MySQL, pa se stranica na njemu najčešće ne može pokrenuti.

**Preporuka: Hostinger, plan Business (ili Cloud Startup) + baza Neon Postgres.**

- **Stranica:** **Hostinger** na Business planu ili jačem pokreće Node.js aplikacije, a Next.js je
  izričito podržan (build, server i API rute). Cijena je fiksna, bez naplate po prometu.
  Najjeftiniji planovi (Single, Premium) **nemaju** Node.js. Ako stranica bude spora, prelazi se na Cloud Startup.
- **Baza:** **Neon Postgres** (neon.tech). Za ovu veličinu besplatni plan je dovoljan, a radi s bilo kojim hostingom.
  Hostingerova MySQL baza ne odgovara jer stranica koristi Postgres.
- **Domena i e-pošta:** ostaju gdje jesu, kod Šime. Mijenjaju se **samo DNS zapisi za web** (A/CNAME
  prema Hostingeru). **MX zapisi za mail se ne diraju**, pa web@vicelic.hr i preusmjeravanje na Gmail
  rade kao i dosad.
- Stranica je provjerena lokalno, ali **na Hostingeru još nije isprobana**. Zato se prvo postavlja
  na Hostingerovu privremenu adresu s demo plaćanjem i tamo se provjere booking i shop.

**Alternative:**
- **Vercel Pro** (oko 20 $ mjesečno, tvrtka koja razvija Next.js). Isti kod radi bez ikakvih izmjena.
- Šimin cPanel, ali samo ako ima „Setup Node.js App” s Node.js 20+ i SSH pristup.
  To je manje stabilno i teže za održavanje.

### Pitanja za Šimu Fabrisa
1. Kod kojeg je registra domena vicelic.hr i možeš li mijenjati DNS zapise (A, CNAME, TXT) da web pokazuje na Hostinger?
2. Molim **potpunu sigurnosnu kopiju** (cPanel → Backup → Full Backup) i izvoz WordPressa prije promjene.
3. Gdje su MX zapisi i postavke maila? Moraju ostati netaknuti.
4. Možeš li dodati TXT/CNAME zapise za slanje maila sa stranice (Resend: SPF i DKIM za vicelic.hr)?

Od Gregić Advisory i Glorije Lukačić ne treba ništa, osim ako imaju originalne fotografije ili
popis stranica za koje se plaćaju Google Ads kampanje.

---

## 3. Prije zamjene stare stranice (sigurnost, mail, SEO, Google Ads)

**Sigurnosna kopija:** napraviti i sačuvati izvan servera (na Google Drive) sljedeće:
- cPanel Full Backup (datoteke, baze, mail);
- WordPress izvoz (Alati → Izvoz);
- popis svih adresa stare stranice: `https://vicelic.hr/sitemap.xml` ili `wp-sitemap.xml`, sačuvati kao datoteku.

**E-pošta:**
- Ne mijenjati MX zapise ni postavke maila.
- Za slanje potvrda koristi se Resend, s adresom npr. `rezervacije@vicelic.hr`. Resend traži samo
  nekoliko TXT/CNAME zapisa, a postojeći mail ostaje kako je.

**SEO (vrijednost domene):**
- Svaka stara adresa dobiva **301 preusmjeravanje** na odgovarajuću novu stranicu
  (u `next.config.ts` → `redirects`). Popis se radi iz sitemapa stare stranice.
- `NEXT_PUBLIC_SITE_URL=https://vicelic.hr`, kako bi canonical, sitemap i hreflang pokazivali na pravu domenu.
- Nakon objave: Google Search Console → dodati sitemap `https://vicelic.hr/sitemap.xml` i pratiti pogreške.

**Google Ads i HTTP 500:**
- Uzrok greške 500 bila je stara WordPress stranica (dodaci ili PHP na hostingu). Nova stranica
  se izvodi drugačije: stranice su unaprijed izrađene, a server je potreban samo za plaćanje i rezervacije.
- **Prije** objave: dobiti popis odredišnih adresa (Final URL) iz Google Adsa i za svaku napraviti
  301 na novu stranicu.
- **Nakon** objave: svaku odredišnu adresu provjeriti da vraća **200**, ne 404 ili 500. Claude
  Code to može provjeriti jednom naredbom. Zatim u Google Adsu pokrenuti provjeru URL-ova.
- Provjera dobi (age gate) prikazuje se preko stranice i ne blokira Googlea ni Ads robote.

---

## 4. Što treba za pravi booking, Stripe i webshop

Sve se upisuje kao **Environment Variables** na hostingu (Hostinger hPanel → Websites → Node.js app → Environment variables).
Popis je u datoteci `.env.example`.

| Varijabla | Odakle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://vicelic.hr` |
| `DATABASE_URL` | Neon Postgres: neon.tech → projekt (regija EU, Frankfurt) → Connection string |
| `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe račun **na OPG Mateo Vicelić** → Developers → API keys (prvo test, pa live) |
| `STRIPE_WEBHOOK_SECRET` | Stripe → Webhooks → endpoint `https://vicelic.hr/api/stripe/webhook`, događaji: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired` |
| `RESEND_API_KEY`, `EMAIL_FROM` | resend.com: dodati i potvrditi domenu vicelic.hr, npr. `Vicelić <rezervacije@vicelic.hr>` |
| `WINERY_NOTIFY_EMAIL` | kamo stižu obavijesti o rezervacijama i narudžbama (npr. mvicelic@gmail.com) |
| `ADMIN_PASSWORD` | lozinka za `https://vicelic.hr/admin` (korisnik `admin`) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | neobavezno: analitika bez kolačića (plausible.io) |

Bez Stripe ključeva stranica radi u **demo načinu** (ne naplaćuje se ništa). Tako se sve može
isprobati prije prave naplate. Testna kartica je `4242 4242 4242 4242`.

**Prije prvih pravih uplata:**
- **Fiskalizacija:** naplata karticom preko weba traži fiskalizirani račun. Dogovoriti s računovođom
  kako se izdaju računi za polog i za vino (npr. Stripe uplate + račun iz knjigovodstvenog programa).
- **Pravnik:** pregledati Uvjete, Privatnost, Kolačiće i Impresum (`content/legal.ts`).
  Nakon toga staviti `draft: false`, čime nestaje natpis „Nacrt”.
- **Slanje vina u EU:** trošarine i porezni zastupnik u zemlji kupca. Dok to nije riješeno,
  EU zona u `content/shipping.ts` ostaje isključena.

---

## 5. Što je još otvoreno na stranici

Sve se mijenja u mapi `content/`. Dovoljno je reći Claude Codeu što želiš.

- [ ] **Pravne stranice:** datum „Zadnja izmjena”; rok dostave vina; pružatelj hostinga i baze
      (Hostinger i Neon); rok čuvanja podataka (računovođa); autori fotografija; tko je izradio stranicu.
- [ ] **Webshop:** najveći broj boca po narudžbi (sada provizorno 60); cijene dostave; zalihe;
      berba za svako vino.
- [ ] **Fotografije:** dopuštenje i navod fotografa za profesionalne fotografije; fotografija
      tunela za stranicu Dingač; video za naslovnicu (12–20 s, do 8 MB).
- [ ] **Videi za Wine Experience:** izbor verzije i pristanak gostiju koji se vide u videu.
- [ ] **Hrvatski tekstovi:** jednom pročitati cijelu HR verziju (redovi označeni `// REVIEW` u kodu).
- [x] **Preusmjeravanja** sa starih WordPress adresa: napravljena 26. 12. 2026. u `next.config.ts` (`oldPages`), prema
      sitemapu i izborniku stare stranice. Još provjeriti popis adresa iz Google Adsa.

Detaljniji, ali stariji popis je u `CONTENT_TODO.md`. Ovaj popis ima prednost.

---

## 6. Kako nastaviti u svom Claude Code računu

1. **GitHub račun** (besplatno, github.com). Ante ti predaje kopiju koda u **tvoj privatni
   repozitorij**, npr. `vicelic-web`.
2. **Claude račun** s Claude Codeom (plan Pro ili Max) → otvori **claude.ai/code**, poveži GitHub
   i odaberi repozitorij `vicelic-web`.
3. Claude Code sam pročita datoteku `CLAUDE.md` u kodu: tamo piše kako je stranica složena i
   kako se radi. Ti mu samo napišeš što želiš, npr.:
   - „Promijeni cijenu The Vineyard Table na 160 € od 1. 4. 2027.”
   - „Napravi 301 preusmjeravanja sa starih adresa iz ovog sitemapa: …”
   - „Pripremi stranicu za objavu na Hostingeru s domenom vicelic.hr i reci mi korak po korak što trebam kliknuti.”
4. **Hostinger:**
   - Uzmi plan **Business** ili Cloud.
   - U hPanelu: *Websites → Add website → Node.js app* → poveži GitHub i odaberi `vicelic-web`, granu `main`.
   - Postavke: Node.js **22** (ili barem 20), build naredba `npm run build`, start naredba `npm start`.
   - Upiši Environment Variables iz točke 4 (baza s neon.tech).
   - Svaka izmjena koju Claude Code spremi (push na `main`) objavi se sama.
   - Ako nešto zapne, Claude Codeu kopiraj poruku greške iz Hostingerovog loga i reci mu da to popravi.
5. **Domena** (zadnji korak, kad je sve isprobano na Hostingerovoj privremenoj adresi):
   - U hPanelu poveži `vicelic.hr` i `www.vicelic.hr` s aplikacijom.
   - Šime upiše **A/CNAME** zapise koje hPanel pokaže. **MX zapisi ostaju isti.**
   - HTTPS (SSL) Hostinger uključuje besplatno.

**Redoslijed objave:**
1. sigurnosna kopija;
2. Hostinger s demo plaćanjem i bazom Neon;
3. provjera cijele stranice;
4. Stripe test, pa Stripe live;
5. 301 preusmjeravanja;
6. DNS;
7. provjera Google Ads URL-ova i Search Consolea.

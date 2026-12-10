# Max Out – tekninen dokumentaatio

## 1. Arkkitehtuuri

| Kerros | Teknologia | Huom. |
|---|---|---|
| UI | Preact 11 + TypeScript (strict) | Kevyt (≈ 3 kB ydin), JSX |
| Reititys | Oma hash-reititin (`src/app/hooks.ts`, `useRoute`) | `#/polku/osa?kysely` – toimii staattisella hostingilla ja offline-tilassa |
| Tila | `useSyncExternalStore` + oma store (`src/data/store.ts`) | Kaikki listat muistissa, IndexedDB on totuuden lähde |
| Tallennus | IndexedDB (`src/data/db.ts`), tietokanta `maxout` | 15 tietovarastoa, ks. `STORES` |
| Offline | Oma service worker (`scripts/sw-template.js` + `scripts/sw-plugin.ts`) | Esivälimuisti koko sovellukselle, sisältötiivisteversio |
| Käännös | Vite 8 | Staattinen `dist/`, suhteelliset polut |
| Testit | Vitest 5 + jsdom + fake-indexeddb | `tests/` |

Ulkoisia ajonaikaisia palveluita ei ole. Ainoa verkkoyhteys on käyttäjän itse avaama YouTube-upotus (`youtube-nocookie.com`), joka ladataan vasta napautuksesta. Content Security Policy (`index.html`) estää muut ulkoiset yhteydet.

## 2. Tietomalli

Määritelmät: `src/data/models.ts`. Tärkeimmät varastot:

| Varasto | Sisältö |
|---|---|
| `profile` | Yksi tietue (`id: 'me'`): lähtötiedot, aikabudjetti, välineet, paikat, osa-alueiden tuntijako, polkujen vaiheet |
| `settings` | Teema, äänet, värinä, esimerkkidatan näkyvyys, varmuuskopiomuistutus |
| `checkins` | Päivittäiset tilannearviot |
| `plan` | Suunnitellut sessiot (`PlannedSession` + lohkot) |
| `workouts` | Toteutuneet harjoitukset (sRPE, kesto, harjoitekohtaiset tulokset) |
| `shotSessions`, `shots` | Lyöntidata (nopeus, launch monitor, Swing Lab -testit) |
| `hypotheses` | Käyttäjän hypoteesikerrokset (tila, muistiinpanot, omat hypoteesit) |
| `videos` | Omat videot (Blob laitteella) + piirretyt apuviivat |
| `rounds` | Kierrokset (yhteenveto tai reiäittäin), `scramble`-merkintä |
| `assessments` | Fyysiset testikerrat |
| `goals`, `events` | Tavoitteet ja kilpailut / poissaolot |
| `customDrills`, `drillLinks` | Omat harjoitteet ja omat videolinkit |

Esimerkkidata merkitään `demo: true`. Se suodatetaan näkyvistä asetuksella ja poistetaan yhdellä toiminnolla (`src/data/demo.ts`). Profiiliin esimerkkidata ei koske.

**Kumoaminen:** `save()` ja `remove()` (`store.ts`) tallentavat edellisen tilan kumouspinoon. Toimintoilmoituksessa on *Kumoa*-painike.

**Migraatiot:** `SCHEMA_VERSION` (`models.ts`) ja `src/data/migrations.ts`. Migraatiot ajetaan sekä käynnistyksessä että varmuuskopion palautuksessa.

## 3. Ohjelmointi ja periodisaatio (`src/engine/`)

### Kausi (`phase.ts`)
- **Talvijakso 16 vk:** Perusta (1–4) → Rakenne (5–8) → Nopeus (9–12) → Siirto (13–16).
- Viikkotyypit: testi (vk 1, 8, 16), nousu, kevennys (vk 4, 12, volyymi 60 %).
- **Pelikausi:** 4 viikon syklit (3 normaalia + 1 kevyempi). Voimaharjoittelu ylläpitotasolla.
- Kausi valitaan automaattisesti päivämäärästä tai käsin.

### Viikko (`planner.ts`)
1. Osa-alueiden viikkotunnit (`winterAllocation` / `seasonAllocation`) skaalataan **viikon aikabudjettiin** (budjetti on yläraja, ei velvoite) ja kerrotaan viikkotyypin volyymilla.
2. Tunnit jaetaan yksiköiksi: voima 1–3 ×, nopeus 1–3 × (ei peräkkäisinä päivinä voiman kanssa), svingi, puttaus, lähipeli, simulaattori / kenttä ja analyysi.
3. Yksiköt sijoitetaan harjoituspäiville kuormaa tasaten. **Lepopäivät pysyvät vapaina.**
4. Harjoitteet valitaan polkujen nykyvaiheesta, välineiden ja paikkojen mukaan. Valinta on deterministinen: sama viikko tuottaa saman ohjelman.
5. Pyöristysten aiheuttama ylitys karsitaan joustavimmista lohkoista (`trimToBudget`).
6. Käyttäjän muokkaamia sessioita (`edited: true`) ei ylikirjoiteta uudelleengeneroinnissa.

### Päivän mukautus (`adaptSession`)
Tilannearvio (`readiness.ts`) antaa tason: *normaali / kevyempi / tekniikka / liikkuvuus / lepo*. Vaikutukset:
- määrä kerrotaan tason kertoimella (1 → 0,75 → 0,6 → 0,4 → 0)
- intensiteettiä rajoitetaan
- kipualueita kuormittavat harjoitteet vaihdetaan.

Pisteytys alkaa sadasta. Vain neutraalia huonommat vastaukset (asteikolla 1–5) vähentävät pisteitä. Uni alle 7 h, ACWR > 1,5 ja kipu vaikuttavat erikseen. **Terävä kipu tai kipu ≥ 4/10 ohittaa pisteet** ja ohjaa kevyeen tekemiseen. Kipu ≥ 7/10 tarkoittaa lepoa ja ohjausta ammattilaiselle.

### Eteneminen (`progression.ts`)
- Kun harjoitteen onnistumiskriteeri täyttyy kahdessa kolmesta viimeisestä kerrasta, sovellus ehdottaa seuraavaa vaihetta.
- Kolme peräkkäistä epäonnistumista johtaa helpotusehdotukseen.
- Vaihe vaihtuu vain käyttäjän hyväksynnällä.

### Kuorma (`load.ts`)
- Session kuorma on sRPE × minuutit (Foster ym. 2001).
- ACWR lasketaan viimeisen 7 päivän kuormasumman suhteena 28 päivän viikkokeskiarvoon. Se on suuntaa antava varoitusmerkki, ei loukkaantumisennuste.

## 4. Tilastot ja analyysi

- `src/lib/stats.ts`: keskiarvo, mediaani, otoskeskihajonta (n−1), kvantiilit, lineaarinen regressio, Welchin t-testi (Studentin t-jakauman CDF epätäydellisen beetafunktion kautta), Brown–Forsythe-hajontatesti.
- **Swing Lab (`engine/lab.ts`):**
  - Lohkot järjestetään tasapainotetusti (ABBA…), jotta väsymys ja lämpeneminen jakautuvat tasan.
  - Vertailu edellyttää vähintään 8 + 8 hyväksyttyä lyöntiä.
  - "Todennäköinen ero" vaatii, että p < 0,05 ja efektikoko |d| ≥ 0,5. Tällöinkin tulos pitää toistaa toisena päivänä.
  - Sivuttaispoikkeamasta verrataan hajontaa, ei keskiarvoa.
- **Golf (`engine/golfstats.ts`):**
  - Tasoitusarvio WHS-periaatteella: paras N / viimeiset 20 differentiaalia, net double bogey -korjaus, kun reikäkohtaiset tiedot ja SI ovat saatavilla.
  - Scramble- ja simulaattorikierrokset eivät ole mukana arviossa.
  - Putting strokes gained: Broadien PGA Tour -perustaso. Se lasketaan vain, kun ensimmäisen putin etäisyys on kirjattu.

## 5. Animaatiot (`src/anim/`)

- `rig.ts`: 2D-luuranko, käsien ja jalkojen kahden nivelen käänteiskinematiikka (IK), avainkehysten interpolointi (easing).
- `clips.ts`: klipit (golf face-on / sivulta, voima- ja liikkuvuusliikkeet).
- `Figure.tsx`: SVG-renderöinti. **Kaikki figuurit ovat miespuolisia:** V-vartalo, leveät hartiat, kapea lantio, lippalakki.
- Toisto: nopeudet 1× / ½× / ¼×, pysäytys ja liukusäätimellä selaus. Animaatio pysähtyy, kun se on poissa näkyvistä, ja kunnioittaa `prefers-reduced-motion`-asetusta.

## 6. Video (Swing Lab)

- Video tallennetaan laitteelle Blobina (IndexedDB). Tiedosto valitaan kamerasta (`capture="environment"`) tai galleriasta.
- Toisto: nopeudet 1 / ½ / ¼ / 0,1×, ruutu kerrallaan ±1/30 s, aikajana, apuviivat (tallentuvat).
- Vertailu rinnakkain synkronoiduilla ohjaimilla.
- **Automaattista liikeanalyysiä ei ole.** Sovellus ei väitä tunnistavansa videolta asentoja tai kulmia.

## 7. Service worker ja päivitykset

- Käännösvaiheessa `sw-plugin.ts` listaa kaikki tiedostot, laskee sisällöstä SHA-256-version ja kirjoittaa `sw.js`:n sekä `version.json`:n.
- Kaikki sovelluksen tiedostot esivälimuistetaan. Ladattujen fonttien kyrilliset, kreikkalaiset ja WOFF1-varaversiot jätetään pois.
- Navigointipyynnöt palvellaan välimuistista, joten sovellus toimii ilman verkkoa.
- Uusi versio jää odottamaan. Käyttäjä ottaa sen käyttöön ilmoituksesta (`SKIP_WAITING`), ja vanha välimuisti poistetaan aktivoinnissa.

## 8. Varmuuskopio (`src/data/backup.ts`, `src/lib/zip.ts`)

- **JSON:** `{ format: 'maxout-backup', schemaVersion, appVersion, exportedAt, counts, data }`.
- **ZIP:** oma toteutus, STORE-tila (ei pakkausta, videot ovat valmiiksi pakattuja). Sisältää `backup.json`:n ja `videos/<id>.<ext>`-tiedostot. CRC-32 tarkistetaan lukiessa.
- **CSV:** UTF-8 BOM, puolipiste-erotin, desimaalipilkku. Yksi tiedosto per taulukko, paketoituna ZIPiksi.
- **Palautus:**
  1. muodon tunnistus (ZIP-otsake / JSON)
  2. validointi
  3. migraatio
  4. *korvaa* (yksi transaktio) tai *yhdistä* (put tunnisteittain).

## 9. Sisältö (`src/content/`)

- Harjoitteet: polku, vaihe, tavoite, ohjeet, annostus, mittari, onnistumiskriteeri, etenemis- ja helpotusohje, välineet, paikat, animaatio, syvällinen selitys, näyttötaso ja lähteet.
- Näyttötasot: `tutkimus`, `asiantuntija`, `valmennusmielikuva`, `hypoteesi`.
- **Videolinkit:** sisällössä on vain käyttäjän antama Hogan-video. Muille harjoitteille tarjotaan YouTube-haku (ei keksittyjä linkkejä). Käyttäjä voi lisätä omia linkkejä.
- Sisällön eheys tarkistetaan testeillä (`tests/content.test.ts`).

## 10. Laajentaminen

- **Uusi harjoite:** lisää `src/content/drills-*.ts`-tiedostoon. Testit tarkistavat viittaukset.
- **Uusi animaatio:** lisää klippi `clips.ts`-tiedostoon ja viittaa siihen harjoitteen `animation`-kentällä.
- **Uusi tietovarasto:**
  1. Lisää tyyppi ja `STORES`-merkintä.
  2. Kasvata `SCHEMA_VERSION`-arvoa.
  3. Lisää migraatio.

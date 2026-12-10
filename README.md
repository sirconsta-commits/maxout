# MAX OUT – henkilökohtainen golfvalmentaja

> **Maximize your potential.**

**Sovellus:** https://sirconsta-commits.github.io/maxout/ – avaa puhelimen Chromessa ja valitse ⋮ → *Asenna sovellus*.

Max Out on suomenkielinen, offline-tilassa toimiva verkkosovellus (PWA) golfin kokonaisvaltaiseen harjoitteluun: svingi (Hogan-polku), draiveri ja mailanpään nopeus, fysiikka, lähipeli, puttaus, pelaaminen, palautuminen sekä omien svingihypoteesien testaus (Swing Lab).

- **Ei tiliä, palvelinta, mainoksia eikä seurantaa.** Kaikki data on vain laitteella (IndexedDB).
- **Ei riippuvuutta tekoälypalveluihin.** Valmentaja on sääntöpohjainen ja läpinäkyvä. Jokainen väite on merkitty: *todettu / arvio / hypoteesi / tavoite*.
- **Toimii ilman verkkoa** asennuksen jälkeen. Verkkoa tarvitaan vain YouTube-videoihin ja päivityksiin.
- Suunniteltu **Samsung Galaxy Z Fold6:lle**: kansinäyttö (kapea) ja sisänäyttö (leveä, sivupalkkinavigaatio).

---

## Sisällys

1. [Pikaohje](#pikaohje)
2. [Asennus puhelimeen (Fold6)](#asennus-puhelimeen-fold6)
3. [Kehitysympäristö ja käännös](#kehitysympäristö-ja-käännös)
4. [Julkaisu](#julkaisu)
5. [Päivittäminen](#päivittäminen)
6. [Varmuuskopio ja palautus](#varmuuskopio-ja-palautus)
7. [Testaus](#testaus)
8. [Kansiorakenne](#kansiorakenne)
9. [Tunnetut rajoitukset](#tunnetut-rajoitukset)

Lisädokumentit: [docs/TEKNINEN.md](docs/TEKNINEN.md) (arkkitehtuuri ja laskenta), [docs/LISENSSIT.md](docs/LISENSSIT.md) (riippuvuudet ja lisenssit), [docs/TESTAUSRAPORTTI.md](docs/TESTAUSRAPORTTI.md) (mitä on testattu ja mitä ei).

---

## Pikaohje

Tarvitset [Node.js](https://nodejs.org/) 20 tai uudemman (testattu 24.19).

```powershell
npm install
npm run dev        # kehityspalvelin: http://localhost:5173
npm test           # automaattiset testit
npm run build      # tuotantokäännös kansioon dist/
npm run preview    # tuotantoversion esikatselu: http://localhost:4173
```

---

## Asennus puhelimeen (Fold6)

PWA:n asennus ja offline-tila vaativat, että sovellus avataan **HTTPS-osoitteesta** (tai `localhost`-osoitteesta). Vaihtoehdot:

### A) Ilmainen staattinen HTTPS-hosting (suositus)

Julkaise `dist/`-kansio esim. GitHub Pagesiin, Cloudflare Pagesiin tai Netlifyyn (ks. [Julkaisu](#julkaisu)). Sen jälkeen:

1. Avaa osoite puhelimen **Chromessa** (tai Samsung Internetissä).
2. Valikko ⋮ → **Asenna sovellus** / **Lisää aloitusnäyttöön**.
3. Avaa Max Out aloitusnäytöltä. Ensimmäisen avauksen jälkeen se toimii ilman verkkoa.

Hosting jakaa vain sovelluksen tiedostot. **Omat tietosi eivät koskaan lähde puhelimesta.**

### B) Ilman julkista osoitetta: USB-kaapeli ja Chromen porttiohjaus

1. Ota puhelimessa käyttöön *Kehittäjäasetukset → USB-vianetsintä*.
2. Tietokoneella: `npm run build` ja `npm run preview`.
3. Tietokoneen Chromessa: `chrome://inspect/#devices` → *Port forwarding* → `4173` → `localhost:4173`.
4. Puhelimen Chromessa: avaa `http://localhost:4173` ja asenna kuten yllä.

Asennettu sovellus toimii tämän jälkeen offline-tilassa myös ilman kaapelia. Päivitykset vaativat saman toimenpiteen uudelleen.

### Taitettava näyttö

- **Kansinäyttö** (~ 380–410 px): alanavigaatio, yksi sarake.
- **Sisänäyttö** (~ 700–880 px): sivupalkkinavigaatio ja leveämmät näkymät.

Näkymä mukautuu automaattisesti, kun puhelin avataan tai suljetaan.

---

## Kehitysympäristö ja käännös

| Komento | Toiminto |
|---|---|
| `npm run dev` | Vite-kehityspalvelin, pikapäivitys |
| `npm run typecheck` | TypeScript-tarkistus (strict) |
| `npm test` | Vitest: logiikka-, sisältö- ja varmuuskopiotestit |
| `npm run build` | Tyyppitarkistus + tuotantokäännös `dist/`-kansioon, service worker generoidaan automaattisesti |
| `npm run preview` | Käännetyn version paikallinen palvelin |
| `node scripts/make-icons.mjs` | Luo PNG-kuvakkeet uudelleen (vaatii `sharp`) |

Käännös on täysin staattinen: `dist/` sisältää kaiken, eikä sovellus tarvitse palvelinlogiikkaa. Polut ovat suhteellisia (`base: './'`), joten sovellus toimii myös alikansiossa (esim. `https://käyttäjä.github.io/maxout/`).

---

## Julkaisu

Mikä tahansa staattinen HTTPS-palvelin kelpaa. Esimerkkejä (kaikissa on maksuton taso; tarkista ehdot itse):

**GitHub Pages (käytössä)**
- Työnkulku `.github/workflows/pages.yml` ajaa testit, kääntää ja julkaisee automaattisesti jokaisesta `main`-haaran päivityksestä. Jos testit epäonnistuvat, julkaisua ei tehdä.

**Cloudflare Pages / Netlify**
- Raahaa `dist/`-kansio palvelun hallintapaneelin "Deploy"-kohtaan, tai yhdistä repositorio: build-komento `npm run build`, julkaisukansio `dist`.

Palvelimelle ei tarvitse asettaa mitään erityistä. Suositus: `sw.js` ja `version.json` ilman pitkää välimuistia (`Cache-Control: no-cache`). Muut tiedostot ovat sisältötiivisteellä nimettyjä ja voivat olla välimuistissa pitkään.

---

## Päivittäminen

1. Tee muutokset ja aja `npm test` ja `npm run build`.
2. Julkaise uusi `dist/`.
3. Sovellus tarkistaa päivitykset käynnistyessä ja tunnin välein (service workerin `sw.js` vaihtuu aina, kun sisältö muuttuu). Uuden version löytyessä näytetään ilmoitus **"Päivitys saatavilla"**. Päivitys otetaan käyttöön vasta, kun painat sitä, joten kesken oleva harjoitus ei keskeydy.
4. Voit myös tarkistaa käsin: *Oma valmentaja → Varmuuskopio → Tarkista päivitykset*.

Tietokannan rakenne versioidaan (`SCHEMA_VERSION`). Uusi versio ajaa migraatiot automaattisesti, eikä vanhaa dataa hävitetä. **Ota silti varmuuskopio ennen isoja päivityksiä.**

---

## Varmuuskopio ja palautus

*Oma valmentaja → Varmuuskopio*

| Muoto | Sisältö | Käyttö |
|---|---|---|
| **ZIP** (suositus) | Kaikki data + omat videot | Täydellinen varmuuskopio / laitteen vaihto |
| **JSON** | Kaikki data ilman videotiedostoja | Kevyt varmuuskopio, luettava teksti |
| **CSV (ZIP)** | Taulukot: kierrokset, lyönnit, harjoitukset, tilannearviot, testit | Excel / Google Sheets (puolipiste, desimaalipilkku) |

**Palautus:** valitse tiedosto ja jokin tavoista:
- **Korvaa** – nykyinen data poistetaan ja tilalle tulee varmuuskopion data (vahvistetaan ennen suoritusta).
- **Yhdistä** – varmuuskopion tietueet lisätään. Saman tunnisteen tietueet päivitetään varmuuskopion versioon, muut säilyvät.

Palautuksen jälkeen näytetään raportti palautetuista määristä ja mahdollisista varoituksista. Sovellus muistuttaa varmuuskopiosta asetetun välin mukaan (oletus 14 pv).

> **Tärkeää:** Data on vain tällä laitteella. Jos sovelluksen tiedot tyhjennetään (selaimen asetukset, sovelluksen poisto, tehdasasetukset), data häviää ilman varmuuskopiota. Sovellus pyytää selaimelta pysyvää tallennustilaa (*persistent storage*), mikä vähentää riskiä mutta ei poista sitä.

Palautus on testattu automaattisesti (`tests/backup.test.ts`): data → ZIP/JSON → tietokannan tyhjennys → palautus → vertailu tavu tavulta (myös video).

---

## Testaus

```powershell
npm test
```

Testit (39 kpl, `tests/`):

| Tiedosto | Mitä testataan |
|---|---|
| `stats.test.ts` | Keskiarvo, mediaani, SD, Welchin t-testi, hajontatesti |
| `readiness.test.ts` | Valmiusarvio: neutraali päivä, kevennys, kipusäännöt |
| `planner.test.ts` | 16 viikon talvijakso: lepopäivä, aikabudjetti, kevennysviikot, testiviikot, deterministisyys |
| `lab.test.ts` | Tasapainotettu lohkojärjestys, vähimmäisotos 8 + 8, eron tunnistus |
| `golf.test.ts` | WHS-arvio, scramble-kierroksen poissulku, course handicap, putting-perustaso |
| `csv.test.ts` | Launch monitor -CSV:n sarakkeiden tunnistus, desimaalipilkku, L/R |
| `content.test.ts` | Sisällön eheys: id:t, polut, animaatiot, viittaukset, näyttötasot, videolinkit |
| `backup.test.ts` | Varmuuskopio ja palautus (ZIP, JSON, yhdistäminen, virheellinen tiedosto, CSV) |

Selaintestauksen tulokset ja **testaamattomat asiat** on kirjattu: [docs/TESTAUSRAPORTTI.md](docs/TESTAUSRAPORTTI.md).

---

## Kansiorakenne

```
maxout/
├─ index.html            sovelluksen kuori (CSP, manifesti)
├─ public/               manifesti, kuvakkeet, teeman esilataus
├─ scripts/              service worker -generaattori, kuvakegeneraattori
├─ src/
│  ├─ app/               reititys, kehys, PWA-rekisteröinti
│  ├─ anim/              miesfiguurin 2D-animaatiot (rig, klipit, renderöinti)
│  ├─ content/           harjoitteet, polut, testit, tietopankki, hypoteesit (suomeksi)
│  ├─ data/              IndexedDB, tila, varmuuskopio, migraatiot, esimerkkidata
│  ├─ engine/            ohjelmointi, periodisaatio, valmius, kuorma, golf-tilastot, Lab-analyysi
│  ├─ lib/               apufunktiot (tilastot, päivämäärät, ZIP)
│  ├─ styles/            design tokens + komponenttityylit (tumma/vaalea)
│  ├─ ui/                käyttöliittymäkomponentit, kuvakkeet, kaaviot
│  └─ views/             näkymät: Tänään, Harjoittelu, Swing Lab, Kehitys, Oma valmentaja
├─ tests/                automaattiset testit
└─ docs/                 tekninen dokumentaatio, lisenssit, testausraportti
```

---

## Tunnetut rajoitukset

- **Ei testattu oikealla Fold6-laitteella.** Testattu selaimessa emuloiduilla näyttöko'oilla (375 px ja 884 px). Ks. testausraportti.
- **Videoanalyysi ei ole automaattinen.** Swing Lab tarjoaa hidastuksen, ruutu ruudulta -selauksen, vertailun ja viivatyökalun. Sovellus ei väitä tunnistavansa liikettä videosta.
- **Tasoitus on arvio** omista kirjauksista (WHS-periaate). Virallinen tasoitus tulee liiton järjestelmästä.
- **Strokes gained** lasketaan vain puttaukselle ja vain, jos ensimmäisen putin etäisyys on kirjattu reiäittäin. Muille osa-alueille ei ole luotettavaa perustasoa ilman lyöntikohtaista dataa.
- **Animaatiot ovat kaavamaisia** havainnollistuksia, eivät biomekaanisesti tarkkoja malleja.
- **iOS:** toimii pääosin, mutta Safari voi tyhjentää datan, jos sovellusta ei käytetä pitkään aikaan. Varmuuskopioi säännöllisesti.

---

Max Out ei anna lääketieteellisiä diagnooseja. **Terävä tai paheneva kipu → lopeta ja hakeudu ammattilaiselle.**

# Testausraportti – Max Out 1.0.0

Päivämäärä: 10.12.2026. Ympäristö: Windows 11, Node 24.19, Chromium-pohjainen selain (Claude-sovelluksen selainpaneeli) näyttökokoemulaatiolla.

> **Sovellusta ei ole testattu oikealla Samsung Galaxy Z Fold6 -laitteella.** Kaikki alla oleva on testattu tietokoneella. Ennen kuin sovellusta voi pitää valmiina, se pitää testata puhelimessa (ks. kohta 4).

## 1. Automaattiset testit – 39/39 läpi

`npm test` → 9 testitiedostoa, 39 testiä. Kattavuus on kuvattu README:ssä. Keskeisimmät:

- **Varmuuskopion palautus oikeaa IndexedDB-rajapintaa vasten:** data → ZIP → tyhjennys → palautus → vertailu (myös videotiedosto tavu tavulta). Samoin JSON, yhdistäminen, virheellisen tiedoston hylkäys ja CSV-muoto.
  - Huom: Testi ajetaan Node-ympäristössä, koska jsdom:n Blob-toteutus ei tue `arrayBuffer()`-metodia. Selaimessa Blob tukee sitä.
- **Ohjelma 16 viikolle:**
  - lepopäivä pysyy vapaana
  - viikon minuutit eivät ylitä aikabudjettia
  - kevennysviikot ovat kevyempiä
  - testiviikkoja on vähintään 3
  - kaikki ohjelman harjoitteet ovat olemassa.
- **Valmiusarvio:** neutraali päivä = normaali. Terävä kipu pysäyttää aina kovan harjoittelun, ja kipu ≥ 7 tarkoittaa lepoa.
- **Sisällön eheys:** 180 harjoitetta, viittaukset, animaatiot ja näyttötasot. Videolinkkejä on vain YouTubesta.

## 2. Selaintestaus

Näyttökoot: **375 × 812** (kansinäyttöä vastaava) ja **884 × 1000** (sisänäyttöä vastaava). Teemat: tumma ja vaalea.

| Alue | Testattu | Tulos |
|---|---|---|
| Käyttöönotto (6 vaihetta) → ohjelman luonti | Läpikäynti | ✅ |
| Kaikki päänäkymät ja alanäkymät (≈ 40 reittiä) | Avaus, JS-virheiden seuranta | ✅ ei virheitä |
| Vaakavieritys / ylivuoto sisänäytön leveydellä | Mittaus kaikilla reiteillä | ✅ korjattu (Harjoitteet, Tietopankki) |
| Esimerkkidatan lisäys ja merkintä | Asetuksista | ✅ "Esimerkki"-merkinnät näkyvät |
| Harjoitussessio: ajastin, tuntuma, video-, vaihto- ja lisätietopaneelit, lopetus, RPE, tallennus | Kokonainen kulku | ✅ tallentuu, keskeneräinen tila poistuu |
| Päivittäinen tilannearvio | Täyttö ja tallennus | ✅ (löydetty ja korjattu virhe, ks. alla) |
| Swing Lab: uusi vertailutesti, lyöntien kirjaus oikealla näppäilyllä | Kulku | ✅ (löydetty ja korjattu virhe, ks. alla) |
| Swing Lab: video – lataus, toisto, ¼× hidastus, ruutu eteen/taakse, poisto | Selaimessa tallennettu testivideo | ✅ |
| Animoitu miesfiguuri, toisto, nopeus, selaus | Silmämääräisesti | ✅ |
| Teeman vaihto tumma / vaalea | Molemmat | ✅ |
| Tuotantokäännös, service worker, esivälimuisti (25 tiedostoa) | `npm run build` + preview | ✅ |
| **Offline:** palvelin pysäytetty → sivun uudelleenlataus | Sovellus käynnistyi välimuistista, fontit mukana | ✅ |

### Testauksessa löydetyt ja korjatut virheet

1. **Valmiusarvio oli liian ankara:** neutraalit vastaukset (3/5) johtivat "kevyempi päivä" -suositukseen. Asteikko kalibroitiin niin, että vain neutraalia huonommat vastaukset vähentävät pisteitä.
2. **Viikon aikabudjetti ei rajannut ohjelmaa:** 10 h budjetti tuotti saman ohjelman kuin 28 h. Nyt osa-alueiden tunnit skaalataan budjettiin, ja pyöristysylitys karsitaan.
3. **Numerokentän arvo tallentui vasta kentästä poistuttaessa:** Tallenna-painike oli harmaana kirjoittamisen jälkeen. Arvo välittyy nyt heti, ja desimaalipilkku säilyy.
4. **Numerokentät ylittivät kortin reunan** kapealla näytöllä (kaksi saraketta). Korjattu.
5. **Harjoitteet- ja Tietopankki-näkymät vierivät sivuttain** leveällä näytöllä. Korjattu.
6. **"Paras 18 r" -luku oli harhaanjohtava.** Se näytti valkoisten tiiden tuloksen ilman tiitietoa, ja tiit näytetään nyt otsikossa.
7. Kirjoitusvirhe ("svinki") ja tuplapiste päivän yhteenvedossa.
8. Hahmon ylävartalo oli kulmikas laatikko. Muotoiltiin urheilulliseksi V-vartaloksi.

## 3. Ei testattu (rehellisesti)

| Asia | Miksi | Riski |
|---|---|---|
| **Oikea Fold6** (kosketus, taitto kesken käytön, näytön mittasuhteet, Samsungin selain) | Ei laitetta käytettävissä | Keskisuuri: asettelu voi vaatia hienosäätöä |
| PWA:n **asennus** aloitusnäytölle | Vaatii HTTPS-osoitteen ja puhelimen | Pieni |
| **Kamera** (`capture`) ja puhelimen videoformaatit (HEVC / .mov) | Testattu vain WebM-testivideolla | Keskisuuri: kaikki selaimet eivät toista HEVC-videota |
| **Isot videot** (> 200 Mt) ja tallennustilan rajat | Ei testattu | Keskisuuri |
| Värinä, äänimerkit, näytön pito päällä (Wake Lock) | Ei tueta emulaatiossa | Pieni |
| Varmuuskopion **lataus / jako puhelimessa** (Android-jakovalikko) | Logiikka testattu automaattisesti, lataus- ja jakokäyttöliittymää ei | Pieni |
| CSV-tuonti oikealla launch monitor -tiedostolla | Testattu esimerkkiaineistolla, ei oikealla laitteen viennillä | Keskisuuri: sarakenimet vaihtelevat valmistajittain |
| YouTube-upotuksen toisto | Upotus latautuu napautuksesta, toistoa ei testattu | Pieni |
| Pitkäaikainen käyttö (kuukausien data, migraatiot tuleviin versioihin) | Ei mahdollista | – |
| iOS / Safari | Ei kohdealusta | – |

## 4. Suositeltu testi puhelimessa (≈ 20 min)

1. Asenna sovellus (README → Asennus) ja tee käyttöönotto.
2. Avaa ja sulje puhelin muutaman kerran eri näkymissä.
3. Tee yksi lyhyt harjoite alusta loppuun, ruutu lukittuna ja auki.
4. Kuvaa 5 sekunnin video Swing Labissa ja kokeile hidastusta ja ruutu kerrallaan -selausta.
5. Ota ZIP-varmuuskopio ja tallenna se Driveen tai tiedostoihin.
6. Laita lentotila päälle ja käynnistä sovellus uudelleen.
7. Palauta varmuuskopio *Yhdistä*-tilassa ja tarkista, että data säilyi.

Kirjaa havainnot. Ne korjataan seuraavassa versiossa.

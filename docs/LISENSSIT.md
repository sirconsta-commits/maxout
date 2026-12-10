# Riippuvuudet ja lisenssit

## Sovellukseen sisältyvät (ajonaikaiset)

Nämä päätyvät käännettyyn sovellukseen (`dist/`). Lisenssitekstit kopioidaan julkaisuun kansioon `licenses/`.

| Paketti | Versio | Lisenssi | Käyttö | Lisenssiteksti |
|---|---|---|---|---|
| [preact](https://preactjs.com/) | 11.3.0 | MIT | Käyttöliittymäkirjasto | `public/licenses/preact-MIT.txt` |
| [@fontsource-variable/inter](https://fontsource.org/fonts/inter) | 5.3.1 | SIL OFL 1.1 | Leipätekstin fontti (Inter, © The Inter Project Authors) | `public/licenses/inter-OFL.txt` |
| [@fontsource/barlow-condensed](https://fontsource.org/fonts/barlow-condensed) | 5.3.1 | SIL OFL 1.1 | Otsikkofontti (Barlow Condensed, © The Barlow Project Authors) | `public/licenses/barlow-condensed-OFL.txt` |

Fontit on paketoitu sovellukseen, joten niitä ei ladata Googlesta tai muualta ajon aikana.

## Kehitystyökalut (eivät sisälly sovellukseen)

| Paketti | Versio | Lisenssi | Käyttö |
|---|---|---|---|
| vite | 8.4.2 | MIT | Kehityspalvelin ja käännös |
| @preact/preset-vite | 2.10.6 | MIT | Preact-tuki Vitelle |
| typescript | 7.0.2 | Apache-2.0 | Tyyppitarkistus |
| vitest | 5.1.2 | MIT | Testit |
| jsdom | 31.0.1 | MIT | DOM-ympäristö testeille |
| fake-indexeddb | 6.2.9 | Apache-2.0 | IndexedDB testeissä |
| sharp | 0.35.6 | Apache-2.0 (libvips: LGPL-3.0) | Kuvakkeiden luonti (`scripts/make-icons.mjs`), vain kehityskoneella |

Epäsuorien riippuvuuksien täydellinen lista ja versiot ovat tiedostossa `package-lock.json`. Lisenssiluettelon saa esimerkiksi komennolla `npx license-checker --summary`.

## Oma koodi ja sisältö

- **Sovelluksen lähdekoodi, tekstit, harjoitekuvaukset, tietopankki, kuvakkeet ja animaatiot** on kirjoitettu tätä sovellusta varten. Lisenssi: `UNLICENSED` (yksityinen käyttö). Omistaja voi vaihtaa lisenssin.
- **Lähdeviitteet:** Tietopankki viittaa tutkimuksiin ja kirjoihin (tekijä, vuosi, nimi, julkaisu). Viitattuja teoksia ei ole kopioitu, vaan sisältö on kirjoitettu omin sanoin. Lyhyet numeeriset perustasot (esim. Broadien putting-perustaso, WHS-taulukko) ovat tosiasiatietoja, ja lähde on mainittu.
- **Videot:** Sovellus ei sisällä kolmansien osapuolten videoita.
  - Hogan-harjoitteessa on käyttäjän antama YouTube-linkki (https://youtu.be/xiRVXQ2t8SM). Se upotetaan YouTuben omalla soittimella (`youtube-nocookie.com`) vasta käyttäjän napautuksesta.
  - Muille harjoitteille tarjotaan YouTube-haku, ei suoria linkkejä.
- **Nimet:** Ben Hogan, Athletic Motion Golf ym. mainitaan opetusideoiden lähteinä. Sovellus ei esitä olevansa niihin liittyvä tai niiden hyväksymä.
- **Figuurit:** Kaikki ihmishahmot ovat sovellusta varten piirrettyjä geometrisia miesfiguureja. Valokuvia tai kolmansien osapuolten kuvituksia ei ole.

# Max Out – sisällöntuotannon yhteinen ohje (content agents)

Sovellus: henkilökohtainen golfvalmennus-PWA "Max Out" yhdelle käyttäjälle. Kieli: **suomi** (golfin vakiintuneet englanninkieliset mittarit kuten smash factor, attack angle, club path, face-to-path, carry, spin, launch saa jättää englanniksi).

## Käyttäjä
- Mies, 37 v, 1 täysi pelivuosi, tasoitus 20,9. Draiverin mailanpään nopeus ~96 mph (arvio, ei mitattu).
- Parhaat: punaiset 84, keltaiset 89, valkoiset 97.
- 25–30 h/vko harjoitusaikaa. Suomi: talvi (nov–huhti) simulaattori/halli/kuntosali, kesä (touko–loka) kenttä.
- Ei oletettua kehityskattoa. 105 mph on ensimmäinen välitavoite, ei katto.
- Svingifilosofia: Hoganin kompakti, yhtenäinen liike (molemmat kädet yhtenä yksikkönä, kyynärpäiden yhteys vartaloon – **yhteys, ei jäykkyys/puristus**), vartalon kierto välittyy mailaan, maila kiihtyy vapaasti, vähän tietoista kontrollia, rento mutta räjähtävä.
- Henkilökohtaiset hypoteesit: (C) kahden käden tennislyönnin mielikuva, (D) oikean olkavarren kiertyminen + kyynärpään laskeutuminen downswingissä, (E) oikean kyynärpään kärki osoittaa osumassa enemmän taaksepäin / vasemman kyynärpään kärki enemmän kohteeseen päin. Näitä käsitellään **hypoteeseina**, ei varmistettuina totuuksina.
- Käyttäjän lähettämät referenssit:
  1. Ben Hogan "Best Drill" -video https://youtu.be/xiRVXQ2t8SM – lyhyt nopea edestakainen svingi kädet lantion korkeudella, kyynärpäät lähellä kylkiä, vartalo kiertyy oikealta vasemmalle; Hogan näyttää, miten siitä laajennetaan täysi svingi.
  2. Athletic Motion Golf: "Unlock Hidden Speed Hiding Inside of You!" (YouTube, n. 4:15–4:53, kappale "The light bulb: they rotate the arm"). Tekstityksen sisältö (parafraasi): hyvät pelaajat eivät aja oikeaa käsivartta poikittain vartalon eteen vaan kiertävät käsivartta; kierto vie kyynärpään "out away from you", pitää sen "behind your hip" ja päästää energian mailanpäähän. Seuraava kappale: "The two-way miss: low hooks and…". HUOM: AMG sanoo kyynärpään pysyvän "lonkan takana", käyttäjä taas haluaa, ettei kyynärpää "jää jumiin lonkan taakse" – nämä voivat olla yhteensopivia (kyynärpää seuraa lantion kiertoa jäämättä jumiin), mutta jännite pitää tuoda rehellisesti esiin.

## Laatuvaatimukset
- Ammattimainen, perusteltu, suora. Ei ylipositiivisuutta, ei lupauksia.
- Erota näytön taso: `tutkimus` / `asiantuntija` / `valmennusmielikuva` / `hypoteesi`.
- **Harjoitustilanteen ohjeet (cues) lyhyitä**: 2–4 kpl, max ~12 sanaa. Syvä tieto kenttään `deep`.
- **Älä keksi videolinkkejä.** Käytä kenttää `searchQuery` (englanninkielinen YouTube-hakulauseke). Kenttään `videos` saa laittaa vain yllä olevan Hogan-linkin (sopiviin Hogan-harjoitteisiin).
- Älä kopioi tekijänoikeudellista tekstiä (esim. Hoganin kirja) – parafrasoi, korkeintaan hyvin lyhyitä lainauksia lähdeviitteen kanssa.
- Lähteet: käytä todellisia, tunnettuja lähteitä (esim. Hogan: Five Lessons 1957; TPI; Trackman University; Broadie: Every Shot Counts; Pelz; motorisen oppimisen tutkimus kuten Wulf (ulkoinen fokus), Guadagnoli & Lee (challenge point), Schmidt & Lee; nopeusharjoittelu: esim. overspeed-tutkimukset; Lehman/biomekaniikka: Nesbit, Kwon, MacKenzie; Gatt/ACWR kritiikki). Jos et ole varma lähteestä, älä keksi sitä – käytä yleisempää kuvausta tai jätä pois. Älä keksi DOI:ta tai URL:eja; URL vain jos olet varma.
- Turvallisuus: ei diagnooseja. Terävä kipu → keskeytä ja hakeudu ammattilaiselle.
- Henkilöitä kuvaavat kuvaukset ovat miehiä (sovelluksen kuvitus on vain miespuolisia hahmoja) – tekstissä tämä ei yleensä tule esiin.

## Tekninen
- Kirjoita TypeScript-tiedosto, joka tuo tyypit: `import type { Drill } from './types';` jne. Tyypit: `src/content/types.ts` (LUE SE ENSIN).
- Viejä: nimetty `export const XXX: Drill[] = [...]`.
- Tarkista lopuksi: `npx tsc --noEmit -p .` projektin juuressa (maxout/). Korjaa omat virheesi. Muiden tiedostojen virheet eivät ole sinun.
- Id:t kebab-case, uniikkeja. Ristiviittaukset (`nextId`, `alternatives`, `drills`, `ifLimited`) saavat osoittaa vain omiin id:ihisi tai alla lueteltuihin **varattuihin id:ihin**.

## Animaatioklipit (kenttä `animation`)
Käytä vain näitä id:itä (renderöidään SVG-miesfiguurilla):
Golf: `hogan-mini`, `swing-half`, `swing-34`, `swing-full`, `swing-driver`, `swing-speed`, `pump-drill`, `step-drill`, `feet-together`, `right-arm-only`, `left-arm-only`, `tennis-two-hand`, `arm-rotation`, `chip`, `pitch`, `bunker`, `putt`, `address`.
Voima/liikkuvuus: `squat`, `split-squat`, `hinge`, `single-leg-hinge`, `hip-thrust`, `row`, `pulldown`, `press`, `push-up-plus`, `face-pull`, `band-er`, `band-ir`, `pallof`, `cable-rotation`, `medball-throw`, `medball-slam`, `jump`, `lateral-bound`, `single-leg-balance`, `carry`, `forearm-rotation`, `wrist-curl`, `grip`, `plank`, `side-plank`, `dead-bug`, `open-book`, `hip-90-90`, `ankle-knee-wall`, `cat-cow`, `worlds-greatest`, `shoulder-cars`, `t-spine-seated`, `walk`, `breathing`.

## Varatut id:t (eri tiedostojen välillä)
Swing/driver/speed (tiedosto drills-swing.ts):
`hogan-mini-noclub`, `hogan-mini-club`, `two-hand-unit`, `tennis-two-hand-swing`, `right-arm-rotation`, `elbow-direction-check`, `hogan-mini-ball`, `half-swing`, `three-quarter-swing`, `full-swing-tempo`, `strike-location-ladder`, `start-line-gate`, `curve-control`, `trajectory-windows`, `pressure-ladder`, `driver-setup-attack`, `driver-center-strike`, `driver-start-line`, `driver-fairway-game`, `iron-to-driver-bridge`, `speed-baseline-test`, `overspeed-protocol`, `step-through-speed`, `speed-under-control`.
Lähipeli/putt/strategia/henkinen (drills-shortgame.ts):
`chip-landing-spot`, `pitch-clock-system`, `wedge-matrix`, `bunker-line-drill`, `putt-start-gate`, `putt-ladder-distance`, `putt-circle-3ft`, `putt-lag-zone`, `green-reading-fall-line`, `pre-shot-routine`, `post-shot-routine`, `pressure-putting-game`, `course-strategy-plan`, `worst-ball-game`, `sim-scoring-round`.
Fysiikka (drills-fitness.ts):
`band-external-rotation`, `band-internal-rotation`, `single-arm-pulldown`, `single-arm-cable-press`, `push-up-plus`, `face-pull`, `single-arm-row`, `forearm-pro-sup`, `wrist-flex-ext`, `grip-strength`, `medball-rotational-throw`, `pallof-press`, `cable-rotation`, `bulgarian-split-squat`, `goblet-squat`, `trap-bar-deadlift`, `romanian-deadlift`, `hip-thrust`, `single-leg-rdl`, `countermovement-jump`, `lateral-bound`, `open-book`, `hip-90-90`, `ankle-knee-to-wall`, `warmup-range`, `warmup-round`, `warmup-gym`, `post-session-recovery`, `dead-bug`, `side-plank`.
Tietopankin artikkelit (kb-*.ts) voivat viitata näihin id:ihin.

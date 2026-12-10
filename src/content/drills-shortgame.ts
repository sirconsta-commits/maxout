/**
 * Max Out – lähipeli, wedget, bunkkeri, puttaus, kenttästrategia ja henkinen valmennus.
 * Sisältö: harjoitteet (Drill) ja etenemispolut (Track).
 * Huom: Ei keksittyjä videolinkkejä – käytä searchQuery-kenttää.
 */
import type { Drill, Track } from './types';

export const SHORTGAME_TRACKS: Track[] = [
  {
    id: 'wedges',
    name: 'Wedget ja pituuskontrolli',
    category: 'wedges',
    description:
      'Oma wedge-matriisi (3 mailaa × 3 svingipituutta), 30–90 m pituuskontrolli, satunnaistetut etäisyydet ja lentokorkeuden hallinta. Tavoite: tiedät jokaiselle etäisyydelle mailan ja svingin – ja osut sinne myös kentällä.',
  },
  {
    id: 'shortgame',
    name: 'Lähipeli: chip, pitch ja lob',
    category: 'shortgame',
    description:
      'Laskeutumispisteeseen perustuva chippaus, mailavalinta rullaus/lento-suhteella, kellojärjestelmän pitchit, lob ja vaikeat makuut. Mittarina par 18 ja up-and-down-prosentti.',
  },
  {
    id: 'bunker',
    name: 'Bunkkeri',
    category: 'bunker',
    description:
      'Hiekan osumakohdan hallinta viivaharjoituksella, bunkkerilyöntien pituuskontrolli, Suomen kova ja märkä hiekka sekä väyläbunkkerin perusteet.',
  },
  {
    id: 'putting',
    name: 'Puttaus',
    category: 'putting',
    description:
      'Aloitussuunta, lavan asento ja osumakohta, pituuskontrolli, lyhyet putit, viheriön lukeminen ja puttaaminen paineen alla. Talvella sisämatto, kesällä oikea viheriö. Mitattavat testit kertovat kehityksen.',
  },
  {
    id: 'strategy',
    name: 'Kenttästrategia',
    category: 'strategy',
    description:
      'Pelisuunnitelma oman hajontakuvion pohjalta, turvalliset kohteet, päätöksenteko virheen jälkeen ja harjoituskierrosformaatit, jotka siirtävät taidon tulokseksi.',
  },
  {
    id: 'mental',
    name: 'Henkinen peli',
    category: 'mental',
    description:
      'Lyöntiä edeltävä ja sen jälkeinen rutiini, hengitys, ulkoinen fokus, itsepuhe, epäonnistumisten käsittely ja paineen simulointi. Tavoite: pelaava tila kentällä, tekninen tila vain harjoituksessa.',
  },
];

// ---------------------------------------------------------------------------
// WEDGET
// ---------------------------------------------------------------------------
const WEDGE_DRILLS: Drill[] = [
  {
    id: 'wedge-matrix',
    name: 'Wedge-matriisi: 3 mailaa × 3 svingiä',
    category: 'wedges',
    track: 'wedges',
    phase: 1,
    goal: 'Mitata ja tallentaa omat carry-pituudet yhdeksälle wedge-lyönnille.',
    cues: [
      'Sama tempo kaikissa – vain svingin pituus muuttuu.',
      'Kädet 8:00, 9:00 ja 10:30 -asentoon.',
      'Kirjaa carry, ei kokonaispituutta.',
    ],
    feel: 'Vartalo kääntyy, kädet pysyvät rinnan edessä.',
    dose: { durationMin: 45, sets: 9, reps: '7 palloa / lyönti', balls: 63, restSec: 30 },
    club: 'PW, 50–52°, 56°',
    intensity: 2,
    metric: {
      label: 'Carry-hajonta (keskimmäiset 5/7)',
      type: 'distance',
      unit: 'm',
      target: '≤ 6 m hajonta / lyönti',
      targetValue: 6,
      higherIsBetter: false,
    },
    successCriteria:
      'Jokaiselle 9 lyönnille on tallennettu keskiarvo-carry, ja keskimmäisten viiden pallon hajonta on enintään 6 m. Saman mailan svingipituuksien välillä on vähintään 8 m porras.',
    commonErrors: [
      'Lyhyissä lyönneissä hidastetaan osumaan – syntyy töksähdys ja vaihteleva pituus.',
      'Mitataan kokonaispituus; rullaus vaihtelee alustan mukaan, carry ei.',
      'Svingin pituus "valuu" lyöntien välillä – kännykkävideo selän takaa auttaa.',
      'Matriisia ei päivitetä kauden aikana tai sisä- ja ulkoarvot sekoitetaan.',
    ],
    progression:
      'Kun matriisi on tallennettu ja hajonta ≤ 6 m, siirry pituusportaisiin ja satunnaistettuihin etäisyyksiin. Päivitä matriisi 4–6 viikon välein ja kauden vaihtuessa.',
    regression:
      'Aloita yhdellä mailalla (56°) ja kahdella svingipituudella. Lisää mailat kun hajonta pysyy alle 8 m.',
    nextId: 'wedge-distance-30-90',
    alternatives: ['wedge-sim-test', 'pitch-clock-system'],
    equipment: ['club', 'balls', 'launch-monitor', 'alignment-sticks'],
    locations: ['shortgame-area', 'sim'],
    animation: 'pitch',
    deep: `## Miksi matriisi
Lyhyiden lyöntien pituusvirhe on tasoitus 20 -pelaajalla usein suurempi kuin suuntavirhe. Matriisi tekee pituudesta **valinnan**, ei arvauksen: tiedät, että 56° kellossa 9:00 lentää esim. 52 m.

## Rakenne
- **Mailat:** PW, 50–52° ja 56° (tai oma setti).
- **Svingipituudet:** vasemman käden asento takaswingissä noin 8:00, 9:00 ja 10:30 (kello katsottuna edestä). Täysi svingi on oma rivinsä, mutta tarkkuuslyönnit tehdään yleensä vajailla svingeillä.
- **Tempo vakio.** Pituutta säädetään svingin pituudella, ei nopeudella. Tämä on Pelzin järjestelmän ydin.

## Mittaus
- Simulaattorissa/mittalaitteella: kirjaa carry-keskiarvo ja hajonta.
- Kentällä: kohdeliput tai alignment-kepit 5 m välein, arvioi laskeutumispiste.
- Hylkää selvät hutit (alle 5 % lyönneistä), älä parhaita.

## Suomi
Talvella sisähallin matto antaa usein hieman pidemmän carryn kuin märkä kevätnurmi. Pidä erilliset arvot sisälle ja ulos, ja tarkista matriisi toukokuussa.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books – kellojärjestelmä ja vakiotempo.',
      'Broadie, M. (2014). Every Shot Counts. Gotham Books – lähestymisten etäisyysvirheiden merkitys.',
    ],
    tags: ['wedge', 'carry', 'pituuskontrolli', 'matriisi', 'talvi'],
    searchQuery: 'wedge distance control clock system matrix drill',
  },
  {
    id: 'wedge-distance-30-90',
    name: 'Pituusportaat 30–90 m',
    category: 'wedges',
    track: 'wedges',
    phase: 2,
    goal: 'Osua 10 m välein oleviin pituuksiin 30–90 m ilman täyttä svingiä.',
    cues: [
      'Valitse matriisista maila ja svingi ennen lyöntiä.',
      'Katse laskeutumispisteeseen, ei lippuun.',
      'Läpilyönti yhtä pitkä kuin takaswingi.',
    ],
    dose: { durationMin: 35, sets: 2, reps: '7 etäisyyttä × 3 palloa', balls: 42, restSec: 20 },
    club: 'PW–56°',
    intensity: 2,
    metric: {
      label: 'Lyöntejä ±5 m sisällä / 21',
      type: 'count',
      unit: '/21',
      target: '14/21',
      targetValue: 14,
    },
    successCriteria: 'Vähintään 14/21 palloa laskeutuu ±5 m tavoite-etäisyydestä kahdella peräkkäisellä kerralla.',
    commonErrors: [
      'Pituutta säädetään käsien nopeudella, jolloin osuma ja spin vaihtelevat.',
      'Ylöspäin "nostaminen" lyhyissä lyönneissä – painopiste jää takajalalle.',
      'Ei sitouduta valintaan: svingi muuttuu kesken liikkeen.',
    ],
    progression: 'Kun 14/21 onnistuu, kavenna ikkuna ±4 m:iin tai siirry satunnaiseen järjestykseen.',
    regression: 'Käytä vain kolmea etäisyyttä (40, 60, 80 m) ja 5 palloa kuhunkin.',
    nextId: 'wedge-random-distances',
    alternatives: ['wedge-matrix', 'wedge-sim-test'],
    equipment: ['club', 'balls', 'launch-monitor'],
    locations: ['shortgame-area', 'sim'],
    animation: 'pitch',
    deep: `## Miksi 30–90 m
Tämä on alue, jossa harrastaja yleensä menettää eniten lyöntejä suhteessa siihen, kuinka helpolta lyönti näyttää. Täysi svingi ei sovi, mutta lyönti on liian pitkä chipiksi. Broadien aineistossa lähestymisetäisyyden kasvaessa myös keskimääräinen jäävä putti kasvaa – jokainen metri pituusvirhettä näkyy putin pituutena.

## Toteutus
- Etäisyydet 30, 40, 50, 60, 70, 80, 90 m. Kolme palloa kuhunkin, sitten järjestys takaisin alas.
- Ennen jokaista palloa: sano ääneen maila + svingipituus matriisista.
- Arvioi laskeutumispiste, ei pysähtymispiste.

## Tekninen ydin
Lyhyissä wedge-lyönneissä rintakehän kierto vie liikettä läpi; kädet pysyvät rinnan edessä. Tämä sopii yhteen kompaktin, yhtenäisen svingifilosofian kanssa: kädet ja vartalo yhtenä yksikkönä, ei erillistä käsiliikettä.

## Tulkinta
Jos tietty etäisyys toistuvasti epäonnistuu, matriisista puuttuu porras. Lisää väli-svingi (esim. 9:30) tai lyhennä otetta 2–3 cm.`,
    evidence: 'asiantuntija',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
    ],
    tags: ['wedge', 'pituuskontrolli', '30-90 m'],
    searchQuery: 'wedge distance control drill 30 to 90 yards',
  },
  {
    id: 'wedge-random-distances',
    name: 'Satunnaistetut wedge-etäisyydet',
    category: 'wedges',
    track: 'wedges',
    phase: 3,
    goal: 'Siirtää matriisin tieto pelinomaiseen tilanteeseen, jossa jokainen lyönti on eri.',
    cues: [
      'Uusi etäisyys joka pallolle – sovellus tai noppa arpoo.',
      'Täysi rutiini jokaiseen lyöntiin.',
      'Kirjaa virhe metreinä, lyhyt vai pitkä.',
    ],
    dose: { durationMin: 30, reps: '20 palloa', balls: 20 },
    club: 'PW–56°',
    intensity: 3,
    metric: {
      label: 'Keskimääräinen etäisyysvirhe',
      type: 'distance',
      unit: 'm',
      target: '≤ 5 m',
      targetValue: 5,
      higherIsBetter: false,
    },
    successCriteria: 'Keskimääräinen absoluuttinen etäisyysvirhe 20 pallosta on enintään 5 m.',
    commonErrors: [
      'Lyödään useita palloja samaan kohteeseen "lämmittelyksi" – menettää satunnaistuksen hyödyn.',
      'Rutiini lyhenee väsyessä.',
      'Kirjataan vain onnistumiset; tarvitset myös virheen suunnan (lyhyt/pitkä).',
    ],
    progression: 'Kun keskivirhe ≤ 5 m kolmella kerralla, laajenna alue 25–100 m:iin ja lisää korkeusvaatimus.',
    regression: 'Arvo kolmesta etäisyydestä yksi (blokki- ja satunnaisharjoittelun välimuoto).',
    nextId: 'wedge-trajectory-control',
    alternatives: ['wedge-sim-test', 'wedge-one-ball-game'],
    equipment: ['club', 'balls', 'launch-monitor'],
    locations: ['shortgame-area', 'sim'],
    animation: 'pitch',
    deep: `## Satunnaistuksen hyöty
Motorisen oppimisen tutkimuksissa satunnainen (vaihteleva) harjoittelu heikentää usein suoritusta harjoituksen aikana, mutta parantaa säilymistä ja siirtymää – ns. **kontekstuaalisen interferenssin** ilmiö (Shea & Morgan 1979). Golfissa Porter & Magill (2010) havaitsivat, että asteittain kasvava vaihtelu tuotti hyvän oppimistuloksen.

## Challenge point
Guadagnoli & Leen (2004) haastepistemallin mukaan harjoituksen vaikeus kannattaa säätää taitotason mukaan: liian helppo ei opeta, liian vaikea ei anna käyttökelpoista palautetta. Siksi tämä harjoite tulee matriisin ja portaiden jälkeen.

## Toteutus
- Arvo etäisyys 30–90 m (5 m tarkkuudella).
- Tee koko rutiini: etäisyys → maila + svingi → harjoitusliike → lyönti.
- Kirjaa virhe (+/– m). Laske keskiarvo ja myös suunta: jos virhe on systemaattisesti lyhyt, matriisi on liian optimistinen.

## Simulaattori
Simulaattorissa satunnaistus on helppoa ja mittaus tarkka. Matolta lyöminen antaa kuitenkin anteeksi paksuja osumia – tarkista osumajälki (pallo ensin).`,
    evidence: 'tutkimus',
    sources: [
      'Shea, J. B., & Morgan, R. L. (1979). Contextual interference effects on the acquisition, retention, and transfer of a motor skill. Journal of Experimental Psychology: Human Learning and Memory, 5(2), 179–187.',
      'Porter, J. M., & Magill, R. A. (2010). Systematically increasing contextual interference is beneficial for learning sport skills. Journal of Sports Sciences, 28(12), 1277–1285.',
      'Guadagnoli, M. A., & Lee, T. D. (2004). Challenge point: a framework for conceptualizing the effects of various practice conditions in motor learning. Journal of Motor Behavior, 36(2), 212–224.',
    ],
    tags: ['wedge', 'satunnainen harjoittelu', 'siirtovaikutus'],
    searchQuery: 'random practice wedge distances golf drill',
  },
  {
    id: 'wedge-trajectory-control',
    name: 'Wedgen lentokorkeudet: matala, keski, korkea',
    category: 'wedges',
    track: 'wedges',
    phase: 4,
    goal: 'Lyödä sama etäisyys kolmella eri lentokorkeudella hallitusti.',
    cues: [
      'Matala: pallo keskeltä, lyhyt läpilyönti, kädet edellä.',
      'Korkea: pallo vähän edempänä, pitkä korkea viimeistely.',
      'Pituus ensin, korkeus toisena.',
    ],
    dose: { durationMin: 30, sets: 3, reps: '3 korkeutta × 4 palloa', balls: 36 },
    club: '52° tai 56°',
    intensity: 3,
    metric: {
      label: 'Oikea korkeus ja ±5 m / 12',
      type: 'count',
      unit: '/12',
      target: '8/12',
      targetValue: 8,
    },
    successCriteria: 'Sarjassa 12 palloa (4 per korkeus) vähintään 8 laskeutuu ±5 m sisään ja oikealla korkeusluokalla.',
    commonErrors: [
      'Matalaa lyöntiä yritetään tehdä painamalla kädet pitkälle eteen – lava sulkeutuu ja pallo vetää vasemmalle.',
      'Korkeaa lyöntiä yritetään nostaa ranteilla – pohjakohta siirtyy taakse.',
      'Unohdetaan, että matala lentää pidemmälle samalla svingillä.',
    ],
    progression: 'Satunnaista korkeus ja etäisyys yhtä aikaa. Kentällä: matala tuuleen, korkea myötätuuleen ja kovalle viheriölle.',
    regression: 'Vain kaksi korkeutta (normaali ja matala) yhdellä etäisyydellä.',
    nextId: 'wedge-one-ball-game',
    alternatives: ['wedge-random-distances'],
    equipment: ['club', 'balls', 'launch-monitor'],
    locations: ['shortgame-area', 'sim'],
    animation: 'pitch',
    deep: `## Mitä korkeus säätelee
Lähtökulma (launch) syntyy pääosin **dynaamisesta loftista** osumassa. Dynaamiseen loftiin vaikuttavat pallon paikka, varren kallistus osumassa ja läpilyönnin muoto. Spin loft (dynaaminen loft – kohtauskulma) vaikuttaa pyörimiseen.

## Kolme versiota
- **Matala ("knockdown"):** pallo keskellä tai hieman takana, ote 2–3 cm lyhyemmäksi, lyhyt ja matala viimeistely. Lentää pidemmälle samalla svingipituudella – valitse pienempi svingi tai loftikkaampi maila.
- **Normaali:** matriisin perusvalinta.
- **Korkea:** pallo hieman edessä, lava aavistuksen auki, pitkä ja korkea viimeistely. Edellyttää hyvää osumaa, koska pohjakohta on lähempänä palloa.

## Mittaus
Simulaattorilla seuraa launch-kulmaa. Esimerkiksi 56°-mailalla matala voi olla noin 24–28°, normaali 30–34° ja korkea 36°+. Arvot ovat suuntaa antavia ja riippuvat mailasta – oma vertailu on tärkein.

## Suomi
Kevään ja syksyn tuulissa matala wedge on usein turvallisin valinta: pienempi spin ja vähemmän tuuliherkkyyttä.`,
    evidence: 'asiantuntija',
    sources: [
      'TrackMan University – dynaaminen loft, spin loft ja launch (opetusmateriaali).',
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
    ],
    tags: ['wedge', 'lentorata', 'launch', 'tuuli'],
    searchQuery: 'wedge trajectory control low medium high drill',
  },
  {
    id: 'wedge-one-ball-game',
    name: 'Yhden pallon wedge-peli',
    category: 'wedges',
    track: 'wedges',
    phase: 5,
    goal: 'Testata wedge-pituuksia pelinomaisesti: yksi pallo, yksi yritys, pisteet.',
    cues: [
      'Yksi yritys per etäisyys – ei uusintoja.',
      'Täysi rutiini, kuten kentällä.',
      'Kirjaa pisteet ja vertaa ennätykseen.',
    ],
    dose: { durationMin: 20, reps: '9 lyöntiä × 2 kierrosta', balls: 18 },
    club: 'PW–56°',
    intensity: 3,
    intensityNote: 'Painepeli – suorituksen laatu ratkaisee, ei määrä.',
    metric: {
      label: 'Pisteet / 18 lyöntiä',
      type: 'number',
      unit: 'p',
      target: '≥ 24 p',
      targetValue: 24,
    },
    successCriteria:
      'Pisteytys: ±3 m = 3 p, ±6 m = 2 p, ±10 m = 1 p, muuten 0 p. Tavoite vähintään 24 p 18 lyönnistä.',
    commonErrors: [
      'Harjoitusliikkeitä ilman palloa "korjaamaan" edellistä – kentällä ei ole uusintaa.',
      'Pisteitä ei kirjata, jolloin kehitys jää näkymättä.',
    ],
    progression: 'Kiristä pisteytys (±2 / ±4 / ±7 m) tai lisää etäisyydet 100–110 m.',
    regression: 'Laajempi pisteytys (±5 / ±10 / ±15 m).',
    alternatives: ['wedge-random-distances', 'wedge-sim-test'],
    equipment: ['club', 'balls', 'launch-monitor'],
    locations: ['shortgame-area', 'sim'],
    animation: 'pitch',
    deep: `## Tarkoitus
Harjoitusalueella samaa lyöntiä voi toistaa, kentällä ei. Yhden pallon peli tuo harjoitukseen saman rakenteen: **yksi mahdollisuus**, mitattava tulos ja pieni seuraamus (pisteet). Tämä on lievää paineharjoittelua, jonka on todettu valmistavan suoritukseen varsinaisessa paineessa (Oudejans & Pijpers 2009).

## Etäisyydet
Esim. 35, 48, 62, 75, 87, 53, 41, 70, 82 m – vältä tasakymmeniä, koska kentällä etäisyydet ovat harvoin tasalukuja.

## Seuranta
Kirjaa pistesumma sovellukseen. Kehityksen merkki on nouseva keskiarvo ja pienempi vaihtelu peräkkäisten kertojen välillä, ei yksittäinen ennätys.

## Pisteytyksen logiikka
Porrastettu pisteytys palkitsee läheltä lyömistä mutta antaa pisteitä myös "pelastavista" lyönneistä. Tämä vastaa kentän todellisuutta: 6 m päähän jäänyt wedge on yhä hyvä lyönti, 15 m ei.`,
    evidence: 'tutkimus',
    sources: [
      'Oudejans, R. R. D., & Pijpers, J. R. (2009). Training with anxiety has a positive effect on expert perceptual–motor performance under pressure. Quarterly Journal of Experimental Psychology, 62(8), 1631–1647.',
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
    ],
    tags: ['wedge', 'peli', 'paine', 'testi'],
    searchQuery: 'wedge scoring game one ball practice',
  },
  {
    id: 'wedge-sim-test',
    name: 'Wedge-testi simulaattorissa (talvi)',
    category: 'wedges',
    track: 'wedges',
    phase: 3,
    goal: 'Mitata wedge-tarkkuus talvella simulaattorissa toistettavalla testillä.',
    cues: [
      'Satunnaiset etäisyydet 30–100 m, yksi pallo kerrallaan.',
      'Tarkista osumajälki matolta: pallo ensin.',
      'Kirjaa keskimääräinen etäisyys lipusta.',
    ],
    dose: { durationMin: 30, reps: '18 palloa', balls: 18 },
    club: 'PW–56°',
    intensity: 3,
    metric: {
      label: 'Keskimääräinen etäisyys lipusta',
      type: 'distance',
      unit: 'm',
      target: '≤ 7 m',
      targetValue: 7,
      higherIsBetter: false,
    },
    successCriteria: 'Keskimääräinen etäisyys lipusta 18 lyönnistä on enintään 7 m (suunta- ja pituusvirhe yhdessä).',
    commonErrors: [
      'Matto antaa anteeksi paksun osuman – tulokset näyttävät paremmilta kuin nurmella.',
      'Testi tehdään eri olosuhteissa joka kerta (eri pallot, eri laite) – tulokset eivät ole vertailukelpoisia.',
      'Unohdetaan rutiini, koska "ollaan vain hallilla".',
    ],
    progression: 'Toista testi 2–4 viikon välein. Kun ≤ 7 m saavutetaan, tavoite ≤ 6 m.',
    regression: 'Rajaa alue 40–80 m:iin.',
    alternatives: ['wedge-random-distances', 'wedge-one-ball-game'],
    equipment: ['club', 'balls', 'simulator', 'mat'],
    locations: ['sim'],
    animation: 'pitch',
    deep: `## Talvikauden mittari
Suomen talvi (marras–huhtikuu) on wedge-pelin kannalta hyvää aikaa: simulaattori antaa carry-tiedon jokaisesta lyönnistä. Kun testi tehdään aina samalla tavalla, siitä tulee luotettava kehitysmittari.

## Testiprotokolla
- Sama laite, samat pallot ja sama lämmittely joka kerta.
- 18 palloa satunnaisiin etäisyyksiin 30–100 m. Useimmissa simulaattoriohjelmistoissa on valmis satunnaistus; muuten arvo itse.
- Kirjaa keskimääräinen etäisyys lipusta ja erikseen pituus- ja suuntavirhe.

## Rajoitteet
- Matto: paksu osuma "liukuu" ja menee usein lähes normaalisti. Laita pyyhe tai tii 3–4 cm pallon taakse varmistamaan, että pallo osutaan ensin.
- Lyhyet lyönnit (< 30 m) ovat monissa simulaattoreissa epätarkkoja – käytä niihin chip-harjoitteita.

## Vertailu
Kiertuepelaajien lähestymiset 50–100 m päästä jäävät tyypillisesti muutaman metrin päähän; harrastajalla keskiarvo on usein moninkertainen. Oma trendi on tärkeämpi kuin vertailu.`,
    evidence: 'asiantuntija',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books – lähestymisten tarkkuus etäisyyden funktiona.',
      'Guadagnoli, M. A., & Lee, T. D. (2004). Challenge point. Journal of Motor Behavior, 36(2), 212–224.',
    ],
    tags: ['wedge', 'simulaattori', 'talvi', 'testi'],
    searchQuery: 'golf simulator wedge test random distances',
  },
];

// ---------------------------------------------------------------------------
// LÄHIPELI
// ---------------------------------------------------------------------------
const SHORTGAME_CORE: Drill[] = [
  {
    id: 'chip-landing-spot',
    name: 'Chip laskeutumispisteeseen',
    category: 'shortgame',
    track: 'shortgame',
    phase: 1,
    goal: 'Laskeutua pallo valittuun pisteeseen ja antaa rullauksen hoitaa loput.',
    cues: [
      'Valitse laskeutumispiste, ei reikää.',
      'Paino etujalalla, kädet pallon kohdalla tai edessä.',
      'Olkapäät heiluttavat – ranteet hiljaa.',
    ],
    feel: 'Pallo "pudotetaan" kolikon päälle.',
    dose: { durationMin: 25, sets: 3, reps: '10 palloa', balls: 30, restSec: 30 },
    club: '56° tai 52°',
    intensity: 2,
    metric: {
      label: 'Laskeutumisia 1 m ympyrään / 10',
      type: 'count',
      unit: '/10',
      target: '6/10',
      targetValue: 6,
    },
    successCriteria: 'Vähintään 6/10 palloa laskeutuu 1 m halkaisijan ympyrään (tai pyyhkeelle) kolmessa sarjassa peräkkäin.',
    commonErrors: [
      'Katse ja ajatus reiässä – laskeutumispiste jää epämääräiseksi.',
      'Pallon "nostaminen" ranteilla – pohjakohta siirtyy pallon taakse, syntyy paksu tai ohut.',
      'Paino siirtyy takajalalle osumassa.',
      'Hidastetaan osumaa kohti.',
    ],
    progression: 'Kun 6/10 onnistuu, vaihda laskeutumispisteen etäisyys joka pallolla (2, 4, 6 m) ja siirry mailavalintaan.',
    regression: 'Laskeutumispiste 2 m:n päässä, kohteena 1,5 m pyyhe.',
    nextId: 'chip-club-selection',
    alternatives: ['shortgame-winter-mat', 'chip-low-point-towel'],
    equipment: ['club', 'balls', 'coins'],
    locations: ['shortgame-area', 'green', 'home', 'sim'],
    animation: 'chip',
    deep: `## Laskeutumispiste on se, mitä hallitset
Reiälle meneminen riippuu rullauksesta, jota ohjaavat viheriön nopeus, kaltevuus ja spin. Laskeutumispiste taas on suoraan lyönnin seuraus. Pelz ja useimmat lähipelivalmentajat rakentavat chippauksen siksi kohteen ympärille: valitse piste, jossa pallo laskeutuu, ja anna rullauksen tehdä loput.

## Perusasento
- Kapea asento, paino 60–70 % etujalalla.
- Pallo asennon keskellä tai hieman takana.
- Varsi kallistuu hieman kohteeseen päin; lava ei kuitenkaan saa kaivautua – käytä mailan pohjaa (bounce) eikä etureunaa.
- Liike lähtee olkapäistä ja rintakehästä. Ranteet pysyvät passiivisina, mutta eivät jäykkinä.

## Ulkoinen fokus
Wulf & Su (2007) osoittivat golfin lähilyönneissä, että huomion kohdistaminen mailan liikkeeseen (ulkoinen fokus) tuotti paremman tarkkuuden kuin huomio omiin käsiin (sisäinen fokus). Laskeutumispiste on luonnollinen ulkoinen kohde.

## Kotiversio
Matto + pyyhe 2–3 m päässä. Pehmeät harjoituspallot riittävät.`,
    evidence: 'tutkimus',
    sources: [
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
      'Wulf, G., & Su, J. (2007). An external focus of attention enhances golf shot accuracy in beginners and experts. Research Quarterly for Exercise and Sport, 78(4), 384–389.',
    ],
    tags: ['chip', 'laskeutumispiste', 'ulkoinen fokus'],
    searchQuery: 'chipping landing spot drill towel',
  },
  {
    id: 'chip-club-selection',
    name: 'Mailavalinta: lento/rullaus-suhde',
    category: 'shortgame',
    track: 'shortgame',
    phase: 2,
    goal: 'Valita chip-maila sen mukaan, kuinka paljon tilaa on lennolle ja rullaukselle.',
    cues: [
      'Sama lyönti, eri maila – rullaus muuttuu.',
      'Laskeudu viheriölle noin metri reunan yli.',
      'Rullaa kun voit, lennätä kun on pakko.',
    ],
    dose: { durationMin: 30, reps: '3 mailaa × 3 etäisyyttä × 3 palloa', balls: 27 },
    club: '9-rauta, PW, 56°',
    intensity: 2,
    metric: {
      label: 'Pallo 1 m sisään / 9',
      type: 'count',
      unit: '/9',
      target: '5/9',
      targetValue: 5,
    },
    successCriteria: 'Kirjattu oma lento/rullaus-suhde kolmelle mailalle. Pelivaiheessa 5/9 palloa pysähtyy 1 m:n sisään.',
    commonErrors: [
      'Yhdellä mailalla kaikki lyönnit – joudutaan muuttamaan tekniikkaa jokaisessa tilanteessa.',
      'Unohdetaan kaltevuus: ylämäkeen rullaus lyhenee, alamäkeen pitenee.',
      'Lyöntiä muutetaan mailan mukana – tarkoitus on pitää liike samana.',
    ],
    progression: 'Satunnaista tilanne: valitse maila itse ennen jokaista palloa ja perustele valinta ääneen.',
    regression: 'Kaksi mailaa (PW ja 56°) ja yksi etäisyys.',
    nextId: 'pitch-clock-system',
    alternatives: ['chip-landing-spot'],
    equipment: ['club', 'balls', 'tees'],
    locations: ['shortgame-area', 'green'],
    animation: 'chip',
    deep: `## Suhdeluvut
Valmennuksessa käytetään tasaiselle, keskinopealle viheriölle karkeita sääntöjä (lento : rullaus):
- 56°: noin 1 : 1
- PW: noin 1 : 2
- 9-rauta: noin 1 : 3
- 7-rauta: noin 1 : 4

Nämä ovat **lähtöarvoja**, eivät lakeja. Mittaa omat suhteesi samalla perusliikkeellä ja kirjaa ne.

## Miksi rullaus
Matalampi lyönti on toleranssiltaan anteeksiantavampi: pieni osumavirhe muuttaa rullaavan pallon lopputulosta vähemmän kuin korkean pallon. Tästä syntyy klassinen periaate "rullaa kun voit, lennätä kun on pakko".

## Säädöt
- Ylämäki: rullaus lyhenee → valitse vähemmän loftia.
- Alamäki tai nopea viheriö: rullaus pitenee → enemmän loftia tai lyhyempi laskeutuminen.
- Märkä kevätviheriö Suomessa: rullaus usein lyhyempi kuin kesällä.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
      'Utley, S. (2006). The Art of the Short Game. Gotham Books.',
    ],
    tags: ['chip', 'mailavalinta', 'rullaus'],
    searchQuery: 'chipping club selection carry roll ratio',
  },
  {
    id: 'pitch-clock-system',
    name: 'Pitch kellojärjestelmällä (10–40 m)',
    category: 'shortgame',
    track: 'shortgame',
    phase: 3,
    goal: 'Hallita 10–40 m pitch-lyöntien pituus svingin pituudella vakiotempolla.',
    cues: [
      'Takaswingi 7:30, 8:00 tai 9:00 – tempo sama.',
      'Läpilyönti vähintään yhtä pitkä kuin takaswingi.',
      'Rintakehä kääntyy kohteeseen viimeistelyssä.',
    ],
    dose: { durationMin: 30, sets: 3, reps: '3 svingiä × 5 palloa', balls: 45 },
    club: '56° tai 60°',
    intensity: 2,
    metric: {
      label: 'Carry-hajonta per svingipituus',
      type: 'distance',
      unit: 'm',
      target: '≤ 3 m',
      targetValue: 3,
      higherIsBetter: false,
    },
    successCriteria: 'Kolmelle svingipituudelle on tallennettu carry, ja jokaisen svingipituuden hajonta on enintään 3 m.',
    commonErrors: [
      'Lyhyt takaswingi ja kiihdytys osumaan – vaikea toistaa.',
      'Pitkä takaswingi ja hidastus – ohut tai paksu osuma.',
      'Kädet ohjaavat, vartalo pysähtyy.',
    ],
    progression: 'Satunnaista etäisyydet 10–40 m ja valitse svingi kellosta. Sen jälkeen lob ja up-and-down-haaste.',
    regression: 'Yksi svingipituus (8:00) kunnes hajonta ≤ 4 m.',
    nextId: 'lob-shot-control',
    alternatives: ['wedge-matrix', 'chip-club-selection'],
    equipment: ['club', 'balls', 'alignment-sticks'],
    locations: ['shortgame-area', 'sim'],
    animation: 'pitch',
    deep: `## Kellojärjestelmä
Pelzin popularisoimassa järjestelmässä vasen käsivarsi (oikeakätisellä) toimii kellon viisarina: 7:30, 9:00 ja 10:30. Tämä harjoite on wedge-matriisin "pieni veli" lyhyille pitcheille 10–40 m.

## Vakiotempo
Pituus säädetään **svingin pituudella**, ei nopeudella. Kun tempo on vakio, mailanpään nopeus osumassa skaalautuu luonnollisesti svingin pituuden mukaan. Tämä vähentää tietoisen kontrollin tarvetta – sopii svingifilosofiaan, jossa maila kiihtyy vapaasti.

## Läpilyönti
Symmetrinen tai hieman pidempi läpilyönti estää hidastamisen. Hidastaminen on lähipelin yleisin yksittäinen virhe, ja se näkyy paksuina ja ohuina osumina.

## Bounce
Käytä mailan pohjaa: hieman avattu lava ja kädet lähellä pallon linjaa antavat bouncen liukua nurmen yli. Liian eteen painetut kädet tuovat etureunan peliin ja kaivavat.

## Simulaattori
Pitchit 15–40 m toimivat simulaattorissa kohtuullisesti; alle 15 m kannattaa harjoitella matolla laskeutumiskohdetta vasten.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
      'Sieckmann, J. (2015). Your Short Game Solution. Gotham Books.',
    ],
    tags: ['pitch', 'kellojärjestelmä', 'tempo'],
    searchQuery: 'pitching clock system drill short game',
  },
  {
    id: 'lob-shot-control',
    name: 'Lob: korkea ja pehmeä',
    category: 'shortgame',
    track: 'shortgame',
    phase: 4,
    goal: 'Lyödä korkea, pehmeästi pysähtyvä lyönti hyvästä makuusta lyhyelle viheriöalueelle.',
    cues: [
      'Lava auki ennen otetta, sitten ote.',
      'Leveämpi asento, pallo vasemman kantapään kohdalla.',
      'Pitkä, rauhallinen svingi – ei nostoa ranteilla.',
    ],
    dose: { durationMin: 20, sets: 2, reps: '10 palloa', balls: 20 },
    club: '58–60°',
    intensity: 3,
    metric: {
      label: 'Pallo 3 m sisään / 10',
      type: 'count',
      unit: '/10',
      target: '5/10',
      targetValue: 5,
    },
    successCriteria: 'Vähintään 5/10 palloa pysähtyy 3 m:n sisään esteen (esim. kassi tai bunkkeri) yli lyötynä 10–20 m:n päähän.',
    commonErrors: [
      'Lobia yritetään huonosta makuusta (tiukka nurmi) – riski etureunan osumaan on suuri.',
      'Lavaa avataan otteen jälkeen kääntämällä käsiä – lava sulkeutuu osumassa.',
      'Svingi on liian lyhyt ja nopea.',
    ],
    progression: 'Lyö vaihtelevista makuista ja lyhennä tilaa lipun takana.',
    regression: 'Normaali pitch 56°-mailalla korkeampaan kohteeseen ilman estettä.',
    nextId: 'shortgame-lie-variety',
    alternatives: ['pitch-clock-system', 'shortgame-lie-variety'],
    equipment: ['club', 'balls'],
    locations: ['shortgame-area'],
    animation: 'pitch',
    deep: `## Milloin lob
Lob on erikoislyönti, ei oletus. Broadien ajattelun mukaan valinta kannattaa tehdä odotettujen lyöntien perusteella: jos rullaava chip tai normaali pitch jättää pallon 4 m päähän ja lob 2 m päähän, mutta lobin riski epäonnistua pahasti (ohut yli viheriön tai jääminen esteeseen) on suuri, normaalilyönti on usein parempi.

## Tekniikka
- Lava avataan **ensin**, ote otetaan avatulle lavalle.
- Asento leveämpi ja hieman auki, pallo edempänä.
- Svingi pidempi kuin etäisyys antaisi olettaa; tempo rauhallinen.
- Mailan pohja (bounce) liukuu nurmen alta. Tarvitaan nurmea pallon alle – tiukasta makuusta lob on riskilyönti.

## Suomi
Kevään pehmeillä viheriöillä korkeaa lyöntiä tarvitaan harvemmin, koska pallo pysähtyy jo normaalillakin pitchillä. Kesän kovilla, nopeilla viheriöillä lob on hyödyllisempi.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
    ],
    safety: 'Lyö vain tyhjälle alueelle – ohut lob-osuma lähtee matalana ja kovaa.',
    tags: ['lob', 'korkea lyönti', 'bounce'],
    searchQuery: 'lob shot technique open face bounce',
  },
  {
    id: 'shortgame-lie-variety',
    name: 'Makuut: karheikko ja tiukka nurmi',
    category: 'shortgame',
    track: 'shortgame',
    phase: 5,
    goal: 'Tunnistaa makuu ja säätää lyönti sen mukaan: karheikko, tiukka makuu ja reunus.',
    cues: [
      'Lue makuu ennen mailan valintaa.',
      'Karheikko: jyrkempi sisääntulo, enemmän loftia.',
      'Tiukka makuu: pieni bounce, liike olkapäistä.',
    ],
    dose: { durationMin: 30, reps: '3 makuuta × 8 palloa', balls: 24 },
    club: 'PW–60°',
    intensity: 3,
    metric: {
      label: 'Pallo 2 m sisään / 24',
      type: 'count',
      unit: '/24',
      target: '12/24',
      targetValue: 12,
    },
    successCriteria: 'Vähintään 12/24 palloa pysähtyy 2 m:n sisään, ja jokaisesta makuusta vähintään 3/8.',
    commonErrors: [
      'Sama lyönti kaikista makuista.',
      'Paksusta karheikosta yritetään rullaavaa chippiä – nurmi tarttuu varteen ja sulkee lavan.',
      'Tiukasta makuusta avataan lavaa ja yritetään lobia.',
    ],
    progression: 'Satunnaista makuu – heitä pallo alueelle ja pelaa siitä, missä se on.',
    regression: 'Kaksi makuuta: hyvä väylämakuu ja kevyt karheikko.',
    nextId: 'shortgame-slopes',
    alternatives: ['par-18-shortgame'],
    equipment: ['club', 'balls'],
    locations: ['shortgame-area'],
    animation: 'chip',
    deep: `## Kolme makuuta
- **Karheikko (pallo istuu):** nurmi tulee lavan ja pallon väliin, spin vähenee ja pallo rullaa enemmän. Jyrkempi sisääntulo, hieman enemmän voimaa, varaudu pidempään rullaukseen. Vältä matalaa rullaavaa lyöntiä paksussa nurmessa.
- **Karheikko (pallo päällä):** vaarana mennä alta läpi. Pidä maila osoitteessa hieman ilmassa (lava nurmen tasolla, ei maassa).
- **Tiukka makuu / paljas maa:** vähän nurmea pallon alla, etureuna osuu helposti maahan. Lava neliössä, olkapäävetoinen putt-tyyppinen liike. Usein paras valinta on matala chip tai putteri.

## Reunus (fringe)
Reunukselta putteri on usein todennäköisin hyvä tulos. Pelz havaitsi mittauksissaan, että harrastajat jäivät usein lähemmäs puttaamalla kuin chippaamalla, kun makuu sen salli.

## Kenttä
Ennen kuin valitset lyönnin, kysy: miten makuu muuttaa spiniä ja kontaktia? Tämä on päätöksentekotaito, ei pelkkä tekniikka.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
      'Sieckmann, J. (2015). Your Short Game Solution. Gotham Books.',
    ],
    tags: ['makuu', 'karheikko', 'tiukka makuu'],
    searchQuery: 'chipping from rough and tight lies',
  },
  {
    id: 'shortgame-slopes',
    name: 'Ylä- ja alamäkimakuut lähipelissä',
    category: 'shortgame',
    track: 'shortgame',
    phase: 6,
    goal: 'Säätää asento ja mailavalinta rinteen mukaan niin, että osuma pysyy puhtaana.',
    cues: [
      'Olkapäät rinteen suuntaisesti.',
      'Ylämäki: vähemmän loftia, lyö pidemmälle.',
      'Alamäki: paino etujalalle, seuraa rinnettä alas.',
    ],
    dose: { durationMin: 25, reps: '2 rinnettä × 10 palloa', balls: 20 },
    club: 'PW–56°',
    intensity: 3,
    metric: {
      label: 'Puhdas osuma ja 3 m sisään / 20',
      type: 'count',
      unit: '/20',
      target: '10/20',
      targetValue: 10,
    },
    successCriteria: 'Vähintään 10/20 lyönnistä on puhdas osuma ja pallo pysähtyy 3 m:n sisään.',
    commonErrors: [
      'Ylämäessä nojataan rinnettä vasten – maila kaivautuu ja pallo jää lyhyeksi.',
      'Alamäessä yritetään nostaa palloa – syntyy ohut osuma.',
      'Unohdetaan, että rinne muuttaa efektiivistä loftia.',
    ],
    progression: 'Lisää sivuttaiskaltevuudet (pallo jalkoja ylempänä/alempana).',
    regression: 'Loivat rinteet ja lyhyt etäisyys (5–10 m).',
    nextId: 'par-18-shortgame',
    alternatives: ['shortgame-lie-variety'],
    equipment: ['club', 'balls'],
    locations: ['shortgame-area', 'course'],
    animation: 'chip',
    deep: `## Periaate
Rinne muuttaa sekä **efektiivistä loftia** että **pohjakohtaa**. Yleisin ratkaisu on asettaa olkapäät rinteen suuntaisesti, jolloin maila kulkee rinteen muotoa myöten.

## Ylämäki
- Efektiivinen loft kasvaa → pallo lentää korkeammalle ja lyhyemmälle.
- Valitse vähemmän loftia (esim. 56° → PW) tai lyö pidemmälle.
- Paino kohtuullisesti takajalalla, jotta et kaivaudu rinteeseen.

## Alamäki
- Efektiivinen loft pienenee → pallo lähtee matalammalle ja rullaa enemmän.
- Paino etujalalla, pallo hieman taaempana.
- Seuraa rinnettä alas läpilyönnissä; älä yritä nostaa palloa.
- Käytä enemmän loftia ja laskeudu lyhyemmälle.

## Sivuttaiskaltevuus
Pallo jalkoja ylempänä: lyönti vetää vasemmalle, ote lyhyemmäksi. Pallo jalkoja alempana: polvet enemmän koukussa, lyönti lähtee helposti oikealle.

Nämä ovat laajaa valmennuskonsensusta, eivät tutkimuslöydöksiä.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
      'Utley, S. (2006). The Art of the Short Game. Gotham Books.',
    ],
    tags: ['rinne', 'ylämäki', 'alamäki', 'makuu'],
    searchQuery: 'uphill downhill chip shot technique',
  },
  {
    id: 'chip-low-point-towel',
    name: 'Pohjakohdan hallinta: pyyhe pallon takana',
    category: 'shortgame',
    track: 'shortgame',
    phase: 2,
    goal: 'Varmistaa, että mailan pohjakohta on pallon kohdalla tai sen edessä.',
    cues: [
      'Pyyhe 15 cm pallon taakse.',
      'Paino etujalalla koko liikkeen ajan.',
      'Rintakehä jatkaa kääntymistä läpi.',
    ],
    dose: { durationMin: 15, sets: 3, reps: '10 palloa', balls: 30 },
    club: '56°',
    intensity: 2,
    metric: {
      label: 'Puhtaita osumia (pyyhe ei kosketa) / 10',
      type: 'count',
      unit: '/10',
      target: '9/10',
      targetValue: 9,
    },
    successCriteria: 'Vähintään 9/10 osumaa ilman, että maila koskettaa pyyhettä, kolmessa sarjassa.',
    commonErrors: [
      'Paino siirtyy takajalalle, kun yritetään "auttaa" palloa ylös.',
      'Ranteet kääntyvät osumassa (flip).',
      'Pyyhe liian kaukana – harjoite ei anna palautetta.',
    ],
    progression: 'Siirrä pyyhe 10 cm:iin tai tee sama pitch-svingillä 8:00.',
    regression: 'Pyyhe 25 cm päähän tai svingaa ilman palloa ja harjaa nurmea pallon kohdalta eteenpäin.',
    nextId: 'chip-landing-spot',
    alternatives: ['shortgame-winter-mat'],
    equipment: ['club', 'balls', 'mat'],
    locations: ['shortgame-area', 'home', 'sim'],
    animation: 'chip',
    deep: `## Miksi pohjakohta
Paksu ja ohut osuma ovat saman virheen kaksi muotoa: mailan alin kohta on pallon takana. Paksussa maila osuu maahan ensin, ohuessa se on jo nousussa osuessaan palloon.

## Pyyhe palautteena
Pyyhe on yksinkertainen ulkoinen palautelaite: se kertoo heti, osuiko maila maahan liian aikaisin. Huomio on mailan ja ympäristön suhteessa, ei kehon osissa – ulkoisen fokuksen periaate.

## Kotiversio (talvi)
Harjoitusmatto + pyyhe + pehmeät pallot. 10 minuuttia päivässä riittää ylläpitämään kontaktia talven aikana. Matto antaa paksun osuman anteeksi, mutta pyyhe ei.

## Yhteys svingifilosofiaan
Kun vartalo jatkaa kiertoa läpi ja kädet pysyvät rinnan edessä, pohjakohta siirtyy luonnostaan eteen. Tämä on sama periaate kuin täydessä svingissä pienessä mittakaavassa.`,
    evidence: 'valmennusmielikuva',
    sources: [
      'Wulf, G. (2013). Attentional focus and motor learning: a review of 15 years. International Review of Sport and Exercise Psychology, 6(1), 77–104.',
      'Sieckmann, J. (2015). Your Short Game Solution. Gotham Books.',
    ],
    tags: ['pohjakohta', 'osuma', 'kotiharjoitus', 'talvi'],
    searchQuery: 'chipping low point towel drill',
  },
  {
    id: 'par-18-shortgame',
    name: 'Par 18 – lähipelin 9 reiän peli',
    category: 'shortgame',
    track: 'shortgame',
    phase: 7,
    goal: 'Mitata lähipelin tulostaso pelinomaisesti: 9 eri tilannetta, jokainen par 2.',
    cues: [
      'Yksi pallo, pelaa reikään asti.',
      'Jokainen tilanne erilainen: makuu, etäisyys, rinne.',
      'Täysi rutiini jokaiseen lyöntiin.',
    ],
    dose: { durationMin: 30, reps: '9 reikää', balls: 1 },
    club: 'Wedget + putteri',
    intensity: 3,
    intensityNote: 'Pelimuoto – keskittyminen ja rutiini ratkaisevat.',
    metric: {
      label: 'Tulos (par 18)',
      type: 'number',
      unit: 'lyöntiä',
      target: '≤ 22',
      targetValue: 22,
      higherIsBetter: false,
    },
    successCriteria: 'Tulos enintään 22 lyöntiä (4 yli parin). Pitkän aikavälin tavoite 18–20.',
    commonErrors: [
      'Helpot tilanteet valitaan alitajuisesti – sovi 9 tilannetta etukäteen tai arvo ne.',
      'Uusitaan epäonnistunut lyönti.',
      'Viimeiset putit lyödään huolimattomasti.',
    ],
    progression: 'Vaikeampia tilanteita (bunkkeri, alamäki, lyhyt tila) tai tavoite ≤ 20.',
    regression: 'Helpommat makuut ja lyhyemmät etäisyydet (5–15 m).',
    nextId: 'shortgame-up-and-down',
    alternatives: ['shortgame-up-and-down', 'pressure-putting-game'],
    equipment: ['club', 'putter', 'balls'],
    locations: ['shortgame-area', 'green'],
    animation: 'chip',
    deep: `## Miksi peli
Blokkiharjoittelu rakentaa liikettä, mutta tuloksen kannalta ratkaisee yhden pallon pelaaminen loppuun. Par 18 yhdistää lyönnin, putin ja päätöksenteon – kuten kentällä.

## Säännöt
- 9 asemaa viheriön ympärillä: 3 helppoa, 3 keskivaikeaa, 3 vaikeaa (esim. karheikko, alamäki, bunkkeri, lyhyt tila).
- Jokainen asema par 2 (chip + putti).
- Pelaa reikään asti, kirjaa tulos.

## Tulkinta
- **≤ 20:** erinomainen lähipeli harrastajalle.
- **21–24:** hyvä, kehitettävää.
- **> 24:** lähipeli maksaa lyöntejä joka kierroksella.

Seuraa myös, missä lyönnit menetetään: ensimmäisessä lyönnissä (liian kaukana) vai putissa (lyhyiden puttien varmuus). Tulkintarajat ovat sovelluksen omia suuntaa-antavia arvoja.

## Talviversio
Sisähallin lähipelialueella tai matolta viheriömatolle. Tulokset eivät ole vertailukelpoisia kesän kanssa, mutta keskittymisen harjoittelu on sama.`,
    evidence: 'asiantuntija',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
      'Porter, J. M., & Magill, R. A. (2010). Systematically increasing contextual interference is beneficial for learning sport skills. Journal of Sports Sciences, 28(12), 1277–1285.',
    ],
    tags: ['peli', 'par 18', 'testi', 'lähipeli'],
    searchQuery: 'short game practice game par 18',
  },
  {
    id: 'shortgame-up-and-down',
    name: 'Up-and-down-haaste',
    category: 'shortgame',
    track: 'shortgame',
    phase: 8,
    goal: 'Nostaa up-and-down-prosenttia: pallo reikään kahdella lyönnillä viheriön ympäriltä.',
    cues: [
      'Yksi pallo, kaksi lyöntiä, ei uusintaa.',
      'Kirjaa onnistuminen ja jäänyt putti metreinä.',
      'Paineessa: rutiini ensin, tulos sitten.',
    ],
    dose: { durationMin: 30, reps: '10 tilannetta', balls: 10 },
    club: 'Wedget + putteri',
    intensity: 4,
    intensityNote: 'Painepeli – sovi seuraamus etukäteen.',
    metric: {
      label: 'Up-and-down-prosentti',
      type: 'percent',
      unit: '%',
      target: '≥ 40 %',
      targetValue: 40,
    },
    successCriteria: 'Vähintään 4/10 tilanteesta onnistuu up-and-downina kahdella peräkkäisellä kerralla.',
    commonErrors: [
      'Ensimmäinen lyönti jätetään lyhyeksi varovaisuudesta.',
      'Toinen putti hoidetaan kiirehtien.',
      'Ei kirjata jäänyttä etäisyyttä – menetetään tieto, onko ongelma chip vai putti.',
    ],
    progression: 'Lisää seuraamus (epäonnistuminen → aloita alusta) tai nosta tavoite 50 %:iin.',
    regression: 'Helpommat makuut ja 5–10 m etäisyydet.',
    alternatives: ['par-18-shortgame', 'pressure-putting-game'],
    equipment: ['club', 'putter', 'balls'],
    locations: ['shortgame-area', 'green', 'course'],
    animation: 'chip',
    deep: `## Up-and-down ja tasoitus
Viheriön ympäriltä pelaaminen on yksi niistä alueista, joissa 20-tasoituksen pelaaja voi nopeimmin säästää lyöntejä. Kiertuepelaajat onnistuvat up-and-downeissa (scrambling) karkeasti 55–65 %:ssa; harrastajilla luku on usein selvästi alhaisempi. Tarkat luvut vaihtelevat lähteen ja määritelmän mukaan.

## Kaksi osataitoa
Up-and-down on **chip + lyhyt putti**. Jos chip jättää pallon keskimäärin 3 m päähän, onnistuminen riippuu 3 m puttien varmuudesta. Siksi kirjaa jäänyt etäisyys: jos se on keskimäärin yli 2 m, kehitä ensimmäistä lyöntiä; jos alle 1,5 m mutta onnistumisia on vähän, kehitä lyhyitä puttejä.

## Paine
Tämä harjoite on sopiva paikka harjoitella paineen alla: sovi seuraamus (esim. 10 punnerrusta epäonnistumisesta tai sarja alkaa alusta). Lievä paine harjoituksessa parantaa suoritusta kilpailutilanteessa (Oudejans & Pijpers 2009).`,
    evidence: 'tutkimus',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
      'Oudejans, R. R. D., & Pijpers, J. R. (2009). Training with anxiety has a positive effect on expert perceptual–motor performance under pressure. Quarterly Journal of Experimental Psychology, 62(8), 1631–1647.',
    ],
    tags: ['up-and-down', 'scrambling', 'paine', 'peli'],
    searchQuery: 'up and down challenge short game drill',
  },
  {
    id: 'shortgame-winter-mat',
    name: 'Talven lähipeli: matto ja simulaattori',
    category: 'shortgame',
    track: 'shortgame',
    phase: 1,
    goal: 'Ylläpitää chip- ja pitch-kontaktia ja lentopituuden hallintaa talvella sisällä.',
    cues: [
      'Laskeutumiskohde matolle tai verkkoon.',
      'Pohjakohta pallon edessä – tarkista pyyhkeellä.',
      'Vaihda etäisyyttä joka pallolla.',
    ],
    dose: { durationMin: 20, sets: 4, reps: '10 palloa', balls: 40 },
    club: '52°–56°',
    intensity: 2,
    metric: {
      label: 'Osumia laskeutumiskohteeseen / 10',
      type: 'count',
      unit: '/10',
      target: '6/10',
      targetValue: 6,
    },
    successCriteria: 'Vähintään 6/10 palloa osuu laskeutumiskohteeseen (pyyhe, rengas tai verkon merkki) kolmella eri etäisyydellä.',
    commonErrors: [
      'Matto peittää paksut osumat – tulos näyttää paremmalta kuin on.',
      'Lyödään samaa lyöntiä tuntikausia – pituuskontrolli ei kehity.',
      'Simulaattorin lyhyiden lyöntien lukemia pidetään tarkkoina.',
    ],
    progression: 'Lisää satunnaisuus ja pistelasku (esim. 3 p kohteeseen, 1 p ±1 m).',
    regression: 'Yksi etäisyys ja isompi kohde.',
    alternatives: ['chip-landing-spot', 'chip-low-point-towel'],
    equipment: ['club', 'balls', 'mat', 'net', 'simulator'],
    locations: ['home', 'sim'],
    animation: 'chip',
    deep: `## Talven realiteetit Suomessa
Marraskuusta huhtikuuhun lähipeliä harjoitellaan pääosin matolla. Mattoharjoittelulla on kaksi ongelmaa: (1) paksut osumat menevät läpi, (2) rullausta ei näe. Siksi talvella painotetaan **kontaktia** ja **lentopituutta**, ei rullausta.

## Asetelma
- Koti: matto, pyyhe 15 cm pallon takana, laskeutumiskohde (pyyhe tai vanne) 3–10 m päässä. Pehmeät pallot, jos tila on pieni.
- Halli/simulaattori: lyhyet lyönnit < 15 m ovat monissa järjestelmissä epätarkkoja. Käytä laskeutumiskohdetta ja tarkista carry 15–40 m lyönneistä.

## Rakenne
1. 10 palloa pohjakohtaharjoitetta.
2. 20 palloa laskeutumiskohteeseen vaihtuvilla etäisyyksillä.
3. 10 palloa pisteytettynä pelinä.

## Kevät
Huhti–toukokuussa ensimmäiset kerrat oikealla nurmella: osumatuntuma on erilainen. Varaa 2–3 harjoituskertaa pelkkään kontaktin siirtämiseen nurmelle ennen tulostavoitteita.`,
    evidence: 'asiantuntija',
    sources: [
      'Wulf, G. (2013). Attentional focus and motor learning: a review of 15 years. International Review of Sport and Exercise Psychology, 6(1), 77–104.',
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
    ],
    tags: ['talvi', 'koti', 'simulaattori', 'chip', 'pitch'],
    searchQuery: 'indoor chipping practice at home mat',
  },
];

// ---------------------------------------------------------------------------
// BUNKKERI
// ---------------------------------------------------------------------------
const BUNKER_DRILLS: Drill[] = [
  {
    id: 'bunker-line-drill',
    name: 'Viivaharjoitus hiekassa',
    category: 'bunker',
    track: 'bunker',
    phase: 1,
    goal: 'Osua hiekkaan joka kerta samaan kohtaan viivan kohdalla.',
    cues: [
      'Piirrä viiva hiekkaan, aluksi ilman palloa.',
      'Mailan pohja osuu viivaan tai hieman sen taakse.',
      'Paino etujalalla, kierto läpi loppuun asti.',
    ],
    feel: 'Heitä hiekka viheriölle – pallo tulee mukana.',
    dose: { durationMin: 20, sets: 3, reps: '10 svingiä', restSec: 30 },
    club: '56° tai 58°',
    intensity: 2,
    metric: {
      label: 'Osumia viivan kohdalle / 10',
      type: 'count',
      unit: '/10',
      target: '8/10',
      targetValue: 8,
    },
    successCriteria:
      'Vähintään 8/10 svingistä osuu hiekkaan viivan kohdalla tai enintään 3 cm sen takana, kolmessa sarjassa. Lisää tämän jälkeen pallot 3–5 cm viivan eteen.',
    commonErrors: [
      'Paino jää takajalalle – maila osuu hiekkaan liian aikaisin.',
      'Hidastetaan hiekkaa kohti – maila jää hiekkaan.',
      'Lava sulkeutuu (etureuna kaivaa) – pallo jää bunkkeriin.',
    ],
    progression: 'Pallo 3–5 cm viivan eteen. Kun 8/10 palloa nousee viheriölle, siirry pituuskontrolliin.',
    regression: 'Lyö ensin pelkkää hiekkaa ilman viivaa ja tunnustele, miten pohja (bounce) liukuu.',
    nextId: 'bunker-distance-control',
    alternatives: ['bunker-firm-wet-sand'],
    equipment: ['club', 'balls'],
    locations: ['bunker'],
    animation: 'bunker',
    deep: `## Bunkkerilyönnin ydin
Viheriön vieressä olevassa bunkkerissa maila ei osu palloon – se osuu **hiekkaan pallon alla**. Pallo lentää hiekan mukana. Ainoa asia, joka pitää hallita, on se, mihin mailan pohja osuu hiekkaan. Viivaharjoitus eristää juuri tämän taidon.

## Toteutus
- Piirrä mailalla 1–2 m viiva hiekkaan kohtisuoraan kohdelinjaa vastaan.
- Asetu niin, että viiva on asennon keskellä tai hieman edessä.
- Svingaa ja katso, mistä jälki alkaa. Tavoite: viivan kohdalta tai hieman sen takaa.
- Siirry askel kerrallaan viivaa pitkin.
- Kun osuma on vakaa, aseta pallot 3–5 cm viivan eteen – nyt viiva on osumakohta.

## Bounce
Hiekkawedgen pohjan kulma (bounce) on suunniteltu liukumaan hiekassa. Avattu lava lisää efektiivistä bouncea. Paino etujalalla pitää osumakohdan vakaana – sama periaate kuin chipissä.

## Ulkoinen fokus
Viiva on ulkoinen kohde: huomio on hiekan osumakohdassa, ei käsissä tai ranteissa. Tämä on sopusoinnussa ulkoisen fokuksen tutkimusten kanssa (Wulf 2013).`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
      'Wulf, G. (2013). Attentional focus and motor learning: a review of 15 years. International Review of Sport and Exercise Psychology, 6(1), 77–104.',
    ],
    tags: ['bunkkeri', 'hiekka', 'osumakohta'],
    searchQuery: 'bunker line drill sand entry point',
  },
  {
    id: 'bunker-distance-control',
    name: 'Bunkkerilyönnin pituuskontrolli',
    category: 'bunker',
    track: 'bunker',
    phase: 2,
    goal: 'Säätää bunkkerilyönnin pituutta 5–25 m svingin pituudella.',
    cues: [
      'Sama hiekan osumakohta, svingin pituus vaihtelee.',
      'Lyhyt: lava enemmän auki. Pitkä: vähemmän auki.',
      'Viimeistely aina loppuun.',
    ],
    dose: { durationMin: 25, reps: '3 etäisyyttä × 6 palloa', balls: 18 },
    club: '56°–58°',
    intensity: 3,
    metric: {
      label: 'Pallo 3 m sisään / 18',
      type: 'count',
      unit: '/18',
      target: '9/18',
      targetValue: 9,
    },
    successCriteria: 'Vähintään 9/18 palloa pysähtyy 3 m:n sisään etäisyyksiltä 8, 15 ja 22 m.',
    commonErrors: [
      'Pituutta säädetään ottamalla enemmän tai vähemmän hiekkaa – epävarmaa.',
      'Pitkässä bunkkerilyönnissä lyödään vain kovempaa säätämättä lavaa.',
      'Lyhyessä lyönnissä hidastetaan.',
    ],
    progression: 'Satunnaista etäisyydet ja lisää makuut (kova hiekka, upponut pallo, rinteet).',
    regression: 'Yksi etäisyys (10–12 m), isompi kohde (5 m).',
    nextId: 'bunker-firm-wet-sand',
    alternatives: ['bunker-line-drill'],
    equipment: ['club', 'balls'],
    locations: ['bunker'],
    animation: 'bunker',
    deep: `## Kolme säädintä
Bunkkerilyönnin pituutta voi säätää:
1. **Svingin pituudella** (vakiotempo) – suositeltavin, koska sama periaate kuin pitch-kellossa.
2. **Lavan avauksella** – enemmän auki = korkeampi ja lyhyempi.
3. **Hiekan määrällä** – epäluotettavin, koska se vaihtelee eniten.

Pelz suosittelee pitämään hiekan osumakohdan vakiona ja säätämään pituutta svingin pituudella.

## Pitkä bunkkerilyönti (20–30 m)
Vaikein lyönti harrastajalle. Vaihtoehtoja: (a) lava vähemmän auki ja pidempi svingi, (b) vaihda mailaa (52° tai PW), jolloin pallo lentää pidemmälle samalla hiekan määrällä.

## Kirjaa
Kirjaa oma taulukko: svingipituus × lavan avaus → pituus. Bunkkerilyönnit ovat harrastajalle niin harvinaisia, että muistiinpanot ovat arvokkaita kentällä.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
      'Sieckmann, J. (2015). Your Short Game Solution. Gotham Books.',
    ],
    tags: ['bunkkeri', 'pituuskontrolli'],
    searchQuery: 'greenside bunker distance control',
  },
  {
    id: 'bunker-firm-wet-sand',
    name: 'Kova ja märkä hiekka (Suomen kevät ja syksy)',
    category: 'bunker',
    track: 'bunker',
    phase: 3,
    goal: 'Sopeuttaa bunkkerilyönti kovaan, märkään tai ohuen hiekan bunkkeriin.',
    cues: [
      'Tunnustele hiekka jaloilla – kova vai pehmeä?',
      'Kova hiekka: lava vähemmän auki, osuma lähemmäs palloa.',
      'Pehmeä hiekka: lava auki, enemmän bouncea.',
    ],
    dose: { durationMin: 20, reps: '2 hiekkatyyppiä × 8 palloa', balls: 16 },
    club: '52°–56°',
    intensity: 3,
    metric: {
      label: 'Pallo viheriölle / 16',
      type: 'count',
      unit: '/16',
      target: '13/16',
      targetValue: 13,
    },
    successCriteria: 'Vähintään 13/16 palloa viheriölle ja puolet niistä 4 m:n sisään.',
    commonErrors: [
      'Kovassa hiekassa käytetään suurta bouncea ja avattua lavaa – maila kimpoaa ja pallo lähtee ohuena.',
      'Märässä hiekassa lyödään liian kovaa – pallo lentää yli viheriön.',
      'Ei tunnustella hiekkaa jaloilla ennen lyöntiä.',
    ],
    progression: 'Lyö vuorotellen pehmeästä ja kovasta osasta samaa bunkkeria.',
    regression: 'Lyhyt (8–10 m) lyönti märästä hiekasta, iso kohde.',
    nextId: 'bunker-plugged-slopes',
    alternatives: ['bunker-line-drill', 'bunker-distance-control'],
    equipment: ['club', 'balls'],
    locations: ['bunker', 'course'],
    animation: 'bunker',
    deep: `## Suomen olosuhteet
Kevään ja syksyn bunkkerit ovat Suomessa usein märkiä, tiivistyneitä tai ohuen hiekkakerroksen bunkkereita. Kesällä kuivina jaksoina hiekka on pehmeää. Sama lyönti ei toimi molemmissa.

## Kova / märkä hiekka
- Maila ei uppoa, vaan kimpoaa. Liika bounce + avattu lava → maila pomppaa ja osuu pallon keskelle.
- Ratkaisu: lava lähes neliössä, osuma lähemmäs palloa (2–3 cm), jyrkempi sisääntulo. Vähemmän bouncea (esim. 52° tai matalan bouncen wedge).
- Pallo lähtee matalammalle ja rullaa enemmän – laskeudu lyhyemmälle.
- Jos hiekkaa on hyvin vähän ja reuna matala, harkitse chippiä tai jopa puttia.

## Pehmeä / pöyheä hiekka
- Maila uppoaa helposti → tarvitaan bouncea. Lava auki, leveämpi asento, pidempi svingi.

## Tunnustelu sääntöjen puitteissa
Golfin säännöt kieltävät hiekan testaamisen mailalla tai kädellä ennen lyöntiä, mutta jalat asettuvat asentoon luonnostaan – siitä saat tiedon hiekan koostumuksesta.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
      'R&A / USGA: Golfin säännöt, sääntö 12 (bunkkeri).',
    ],
    tags: ['bunkkeri', 'märkä hiekka', 'Suomi', 'bounce'],
    searchQuery: 'bunker shot firm wet sand technique',
  },
  {
    id: 'bunker-plugged-slopes',
    name: 'Bunkkerin vaikeat makuut: upponut ja rinteet',
    category: 'bunker',
    track: 'bunker',
    phase: 4,
    goal: 'Saada pallo ulos upponeesta makuusta ja ylä- tai alamäestä yhdellä lyönnillä.',
    cues: [
      'Upponut: lava neliössä tai kiinni, jyrkkä sisääntulo.',
      'Ylämäki: olkapäät rinteen suuntaan, lyö pidemmälle.',
      'Alamäki: paino alarinteeseen, seuraa rinnettä.',
    ],
    dose: { durationMin: 20, reps: '3 makuuta × 5 palloa', balls: 15 },
    club: '56°',
    intensity: 3,
    metric: {
      label: 'Ulos yhdellä lyönnillä / 15',
      type: 'count',
      unit: '/15',
      target: '12/15',
      targetValue: 12,
    },
    successCriteria: 'Vähintään 12/15 palloa ulos bunkkerista ensimmäisellä lyönnillä.',
    commonErrors: [
      'Upponeessa avataan lavaa – maila liukuu pallon yli.',
      'Alamäessä paino jää ylärinteeseen – maila osuu hiekkaan liian aikaisin.',
      'Tavoitellaan reikää, kun tavoitteen pitäisi olla "ulos ja viheriölle".',
    ],
    progression: 'Tavoite: pallo viheriölle 10/15.',
    regression: 'Vain lievästi upponut pallo ja loivat rinteet.',
    alternatives: ['bunker-firm-wet-sand'],
    equipment: ['club', 'balls'],
    locations: ['bunker'],
    animation: 'bunker',
    deep: `## Tavoite muuttuu
Vaikeasta bunkkerimakuusta tavoite on **välttää tuplavirhe**: pallo ulos ja viheriölle. Broadien lähestymistavassa ratkaisevaa on odotettujen lyöntien minimointi, ja bunkkeriin jääminen on kallein lopputulos.

## Upponut pallo
- Lava neliössä tai hieman kiinni, jotta etureuna leikkaa hiekkaan.
- Pallo asennon keskellä, paino etujalalla.
- Jyrkkä takaswingi ja voimakas isku pallon taakse. Läpilyönti voi jäädä lyhyeksi.
- Pallo lähtee matalana ja rullaa paljon.

## Ylämäki
Olkapäät rinteen suuntaisesti, paino enemmän takajalalla. Pallo lentää korkealle ja jää lyhyeksi – lyö pidemmälle.

## Alamäki
Vaikein. Paino etujalalla, olkapäät rinteen suuntaan, pallo taaempana. Seuraa rinnettä alas. Pallo lähtee matalana ja rullaa – laskeudu lyhyelle.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
    ],
    tags: ['bunkkeri', 'upponut pallo', 'rinne'],
    searchQuery: 'plugged lie bunker shot technique',
  },
  {
    id: 'fairway-bunker-basics',
    name: 'Väyläbunkkeri: pallo ensin',
    category: 'bunker',
    track: 'bunker',
    phase: 5,
    goal: 'Lyödä väyläbunkkerista puhdas pallo-ensin-osuma ja selvittää reuna.',
    cues: [
      'Valitse maila reunan korkeuden mukaan, sitten pituus.',
      'Ote 2 cm lyhyemmäksi, jalat kevyesti hiekkaan.',
      'Katse pallon etureunaan – pallo ensin.',
    ],
    dose: { durationMin: 20, reps: '15 palloa', balls: 15 },
    club: '7-rauta – PW',
    intensity: 3,
    metric: {
      label: 'Puhtaita osumia / 15',
      type: 'count',
      unit: '/15',
      target: '10/15',
      targetValue: 10,
    },
    successCriteria: 'Vähintään 10/15 osumaa on pallo ensin, ja pallo selvittää reunan.',
    commonErrors: [
      'Liian vähän loftia reunan korkeuteen nähden – pallo osuu reunaan.',
      'Jalkoja kaivetaan liian syvälle – pohjakohta laskee, syntyy paksu osuma.',
      'Täysi, väkivaltainen svingi – alavartalo liikkuu ja osuma huononee.',
    ],
    progression: 'Pidemmät mailat (hybridi) vain, jos reuna on matala ja makuu puhdas.',
    regression: 'Matala reuna, pallo hiekan päällä, PW tai 9-rauta.',
    alternatives: ['course-strategy-plan'],
    equipment: ['club', 'balls'],
    locations: ['bunker', 'course'],
    animation: 'address',
    deep: `## Eri lyönti kuin viheriöbunkkerissa
Väyläbunkkerissa halutaan **pallo ensin**, ei hiekkaa ensin. Tämä on lähempänä normaalia rautalyöntiä kuin bunkkerilyöntiä.

## Päätöksenteko ensin
1. **Reunan korkeus** määrää minimiloftin. Jos epäilet, ota loftikkaampi maila.
2. **Makuu:** pallo hiekan päällä → normaali lyönti; pallo painautunut → lisää loftia ja hyväksy lyhyempi lyönti.
3. **Pituus:** vasta sen jälkeen.

Broadien aineistossa väyläbunkkerin keskimääräinen kustannus suhteessa väylään on pienempi kuin harrastajat usein luulevat – suurin riski on tuplavirhe (pallo reunaan), ei lyhyeksi jääminen.

## Tekniikka
- Ote 1–2 cm lyhyemmäksi, koska jalat ovat hieman hiekassa.
- Pallo asennon keskellä tai hieman takana.
- Rauhallinen alavartalo, 3/4-svingi. Kompakti, yhtenäinen liike toimii tässä erityisen hyvin.
- Katse pallon etureunaan.

Täysi rautalyöntitekniikka käsitellään svingiharjoitteissa.`,
    evidence: 'asiantuntija',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
      'Pelz, D. (1999). Dave Pelz\'s Short Game Bible. Broadway Books.',
    ],
    tags: ['väyläbunkkeri', 'bunkkeri', 'pallo ensin'],
    searchQuery: 'fairway bunker shot technique ball first',
  },
];

// ---------------------------------------------------------------------------
// PUTTAUS
// ---------------------------------------------------------------------------
const PUTTING_DRILLS: Drill[] = [
  {
    id: 'putt-start-gate',
    name: 'Aloitussuuntaportti',
    category: 'putting',
    track: 'putting',
    phase: 1,
    goal: 'Lähettää pallo valitulle linjalle: pallo kulkee kapean portin läpi.',
    cues: [
      'Portti 30–40 cm pallon edessä, pallon leveys + 1 cm.',
      'Lava neliössä linjaan osumassa.',
      'Katse pysyy pallon kohdalla osuman yli.',
    ],
    dose: { durationMin: 15, sets: 3, reps: '10 puttia', balls: 30, restSec: 20 },
    club: 'Putteri',
    intensity: 2,
    metric: {
      label: 'Puhtaasti portin läpi / 10',
      type: 'count',
      unit: '/10',
      target: '8/10',
      targetValue: 8,
    },
    successCriteria: 'Vähintään 8/10 palloa kulkee portin läpi koskettamatta, kolmessa sarjassa peräkkäin.',
    commonErrors: [
      'Portti liian leveä – harjoite ei anna palautetta.',
      'Keskitytään vartalon liikkeeseen eikä pallon linjaan.',
      'Pää ja hartiat kääntyvät kohteeseen ennen osumaa.',
    ],
    progression: 'Siirrä portti 60 cm:iin tai kavenna. Lisää reikä 2–3 m päähän portin taakse.',
    regression: 'Portti 20 cm päähän ja 2 cm pallon leveyttä leveämmäksi.',
    nextId: 'putt-face-aim-check',
    alternatives: ['putt-indoor-mat-winter', 'putt-strike-center'],
    equipment: ['putter', 'balls', 'tees', 'gate'],
    locations: ['green', 'home'],
    animation: 'putt',
    deep: `## Miksi aloitussuunta
Puttaaminen on kaksi tehtävää: **suunta** ja **pituus**. Suunnasta pääosa syntyy lavan asennosta osumassa. Pelzin mittaukset ja myöhemmät laitepohjaiset analyysit osoittavat, että lavan kulma määrää karkeasti 80–90 % pallon aloitussuunnasta ja putterin rata loput.

## Portti
Kaksi tiitä (tai porttilaite) noin 30–40 cm pallon edessä, juuri pallon levyinen + noin 1 cm. Jos pallo menee puhtaasti läpi, aloitussuunta on oikea – riippumatta siitä, miltä liike tuntui.

## Ulkoinen palaute
Portti on ulkoinen kohde, ei kehon asento. Tämä tukee ulkoisen fokuksen tutkimuksia (Wulf 2013).

## Karlsen ja suunta
Karlsen, Smith & Nilsson (2008) havaitsivat eliittipelaajilla, että itse lyönnin osuus suuntavaihtelusta oli pieni verrattuna viheriön lukemiseen ja tähtäämiseen. Harrastajalla lyönnin osuus on todennäköisesti suurempi, joten porttiharjoittelulla on merkitystä – mutta myös lukeminen on tärkeää.

## Talvi
Toimii täydellisesti sisämatolla – suunta ei riipu maton nopeudesta.`,
    evidence: 'tutkimus',
    sources: [
      'Pelz, D. (2000). Dave Pelz\'s Putting Bible. Doubleday.',
      'Karlsen, J., Smith, G., & Nilsson, J. (2008). The stroke has only a minor influence on direction consistency in golf putting among elite players. Journal of Sports Sciences, 26(3), 243–250.',
      'Wulf, G. (2013). Attentional focus and motor learning: a review of 15 years. International Review of Sport and Exercise Psychology, 6(1), 77–104.',
    ],
    tags: ['puttaus', 'aloitussuunta', 'portti', 'talvi'],
    searchQuery: 'putting gate drill start line',
  },
  {
    id: 'putt-face-aim-check',
    name: 'Lavan tähtäys ja asento: kolikko ja linja',
    category: 'putting',
    track: 'putting',
    phase: 2,
    goal: 'Tarkistaa, että lava osoittaa todella kohdelinjalle osoitteessa ja osumassa.',
    cues: [
      'Aseta lava ensin, sitten jalat.',
      'Kolikko 1 m päähän – lyö pallo kolikon yli.',
      'Tarkista tähtäys kepillä tai laserilla.',
    ],
    dose: { durationMin: 15, sets: 2, reps: '10 puttia', balls: 20 },
    club: 'Putteri',
    intensity: 2,
    metric: {
      label: 'Pallo kolikon yli / 10',
      type: 'count',
      unit: '/10',
      target: '7/10',
      targetValue: 7,
    },
    successCriteria: 'Vähintään 7/10 palloa kulkee kolikon yli 1 m:n päässä, ja tähtäystarkistus näyttää lavan osoittavan kohteeseen.',
    commonErrors: [
      'Asetutaan ensin ja käännetään lava viimeisenä – tähtäys vaihtelee.',
      'Silmät eivät ole pallon päällä, jolloin linja näyttää vinolta.',
      'Toistuva tähtäysvirhe (usein samaan suuntaan) jää huomaamatta ilman tarkistusta.',
    ],
    progression: 'Siirrä kolikko 2 m päähän tai tähtää 3 m reikään ilman apuvälineitä ja tarkista jälkikäteen.',
    regression: 'Käytä alignment-keppiä maassa linjan näyttämiseen.',
    nextId: 'putt-strike-center',
    alternatives: ['putt-start-gate'],
    equipment: ['putter', 'balls', 'coins', 'alignment-sticks'],
    locations: ['green', 'home'],
    animation: 'putt',
    deep: `## Tähtäys ennen liikettä
Moni harrastaja tähtää putterin lavan systemaattisesti ohi kohteesta – Pelz raportoi, että suurella osalla pelaajista on toistuva tähtäysvirhe, jota he eivät itse huomaa. Liike voi olla moitteeton, mutta pallo lähtee silti väärään suuntaan, tai liike alkaa alitajuisesti kompensoida tähtäystä.

## Tarkistusmenetelmät
- **Kolikko:** kolikko 1 m pallon edessä linjalla. Jos pallo kulkee yli, aloitussuunta on oikea.
- **Linjakeppi:** keppi lavan suuntaisesti maahan – katso takaa, osoittaako se kohteeseen.
- **Laser:** putterin lavaan kiinnitettävä laser näyttää tähtäyksen seinään (sisäharjoittelu).

## Silmien asento
Jos silmät ovat pallon ulkopuolella tai sisäpuolella, linja näyttää vinolta. Tarkista pudottamalla pallo silmän kohdalta – sen pitäisi osua pallon kohdalle tai aavistuksen sisäpuolelle.

## Talvi
Erinomainen kotiharjoite: kolikko, matto, laser tai peili.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (2000). Dave Pelz\'s Putting Bible. Doubleday.',
    ],
    tags: ['puttaus', 'tähtäys', 'lavan asento', 'koti'],
    searchQuery: 'putter face aim drill coin',
  },
  {
    id: 'putt-strike-center',
    name: 'Keskiosuma putterin lavalla',
    category: 'putting',
    track: 'putting',
    phase: 2,
    goal: 'Osua pallo putterin lavan keskelle pituuskontrollin parantamiseksi.',
    cues: [
      'Kaksi tiitä lavan kärjen ja kannan ulkopuolelle.',
      'Lyö puttia koskettamatta tiitä.',
      'Rauhallinen tempo, ei nykäystä.',
    ],
    dose: { durationMin: 10, sets: 3, reps: '10 puttia', balls: 30 },
    club: 'Putteri',
    intensity: 2,
    metric: {
      label: 'Puhtaita osumia / 10',
      type: 'count',
      unit: '/10',
      target: '9/10',
      targetValue: 9,
    },
    successCriteria: 'Vähintään 9/10 puttia ilman tiin kosketusta, ja impact tape -jälki keskellä.',
    commonErrors: [
      'Pallon paikka asennossa vaihtelee – osuma siirtyy kärkeen tai kantaan.',
      'Kädet nousevat osumassa.',
    ],
    progression: 'Kavenna tiiväliä 5 mm. Yhdistä pituusharjoitteeseen.',
    regression: 'Leveämpi tiiväli.',
    nextId: 'putt-ladder-distance',
    alternatives: ['putt-start-gate'],
    equipment: ['putter', 'balls', 'tees', 'impact-tape'],
    locations: ['green', 'home'],
    animation: 'putt',
    deep: `## Osuman merkitys pituudelle
Keskiosuma siirtää energian palloon tehokkaimmin. Kärjestä tai kannasta osuttu putti menettää vauhtia, ja lava kääntyy hieman, mikä muuttaa sekä pituutta että suuntaa. Pelzin mittauksissa jo pieni poikkeama keskeltä lyhensi puttia selvästi pitkillä etäisyyksillä.

## Toteutus
- Kaksi tiitä maahan niin, että putterin lava mahtuu niiden väliin noin 1 cm:n väljyydellä molemmin puolin.
- Lyö 3 m puttia; kosketus tiihin = epäonnistuminen.
- Impact tape tai kuivapyyhittävä tussi lavaan näyttää osumakohdan.

## Talvi
Kotimatolla tämä on yksi tehokkaimmista harjoitteista, koska se ei riipu maton nopeudesta. 5 minuuttia osana talven matto-ohjelmaa.`,
    evidence: 'asiantuntija',
    sources: ['Pelz, D. (2000). Dave Pelz\'s Putting Bible. Doubleday.'],
    tags: ['puttaus', 'osuma', 'koti', 'talvi'],
    searchQuery: 'putting center strike tee gate drill',
  },
  {
    id: 'putt-ladder-distance',
    name: 'Pituustikkaat',
    category: 'putting',
    track: 'putting',
    phase: 3,
    goal: 'Hallita pituus: jokainen putti 30–60 cm edellisen ohi, mutta ei takarajan yli.',
    cues: [
      'Ensimmäinen 3 m, jokainen seuraava hieman pidemmälle.',
      'Katse kohteeseen harjoitusliikkeen aikana.',
      'Tempo sama – vain liikkeen pituus kasvaa.',
    ],
    dose: { durationMin: 15, sets: 3, reps: '6 palloa', balls: 18 },
    club: 'Putteri',
    intensity: 2,
    metric: {
      label: 'Onnistuneita portaita / 6',
      type: 'count',
      unit: '/6',
      target: '5/6',
      targetValue: 5,
    },
    successCriteria: 'Vähintään 5/6 palloa pysähtyy 30–60 cm edellisen ohi ja kaikki ennen takarajaa (12 m).',
    commonErrors: [
      'Ensimmäinen putti liian pitkä – tikkaille ei jää tilaa.',
      'Pituutta säädetään nopeudella eikä liikkeen pituudella.',
      'Ei katsota kohdetta ennen lyöntiä.',
    ],
    progression: 'Tee tikkaat alamäkeen tai takaperin (pisimmästä lyhyimpään).',
    regression: 'Kiinteät kohteet 1 m välein (tiit 3, 4, 5, 6 m).',
    nextId: 'putt-lag-zone',
    alternatives: ['putt-lag-zone', 'putt-eyes-target'],
    equipment: ['putter', 'balls', 'tees'],
    locations: ['green'],
    animation: 'putt',
    deep: `## Mitä tikkaat opettavat
Tikkaat pakottavat **hienosäätämään** pituutta: et voi lyödä vain "suunnilleen" oikein, vaan jokaisen putin on oltava hieman edellistä pidempi. Tämä on pituuskontrollin hienomotorinen taso.

## Pituus = liikkeen pituus
Taitavilla puttaajilla rytmi pysyy yleensä melko vakiona, ja pituus säätyy liikkeen pituudella. Tämä on laajaa valmennuskonsensusta ja näkyy myös puttausmittauksissa.

## Katse kohteeseen
Katso kohdetta harjoitusliikkeiden aikana: visuaalinen etäisyystieto ohjaa liikkeen kokoa. Katseen hallinta (quiet eye) on yhdistetty parempaan puttaustarkkuuteen (Vickers 1992; Vine ym. 2011).

## Talvi
Sisämatoilla tikkaat ovat lyhyitä (3–5 m). Silti hyödyllinen: tikkaat 1,5 m:stä 4 m:iin 25 cm portain. Matto on harvoin samannopeuksinen kuin viheriö – pidä pituustuntuman pääpaino kesässä.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (2000). Dave Pelz\'s Putting Bible. Doubleday.',
      'Vickers, J. N. (1992). Gaze control in putting. Perception, 21(1), 117–132.',
      'Vine, S. J., Moore, L. J., & Wilson, M. R. (2011). Quiet eye training facilitates competitive putting performance in elite golfers. Frontiers in Psychology, 2, 8.',
    ],
    tags: ['puttaus', 'pituuskontrolli', 'tikkaat'],
    searchQuery: 'putting ladder drill distance control',
  },
  {
    id: 'putt-lag-zone',
    name: 'Lag zone: pitkät putit vyöhykkeeseen',
    category: 'putting',
    track: 'putting',
    phase: 4,
    goal: 'Jättää pitkät putit (8–15 m) alle 1 m:n päähän reiästä.',
    cues: [
      'Kohteena 1 m säteen vyöhyke, ei reikä.',
      'Kaksi harjoitusliikettä katse reiässä.',
      'Mieluummin 40 cm ohi kuin lyhyeksi.',
    ],
    dose: { durationMin: 20, sets: 3, reps: '3 etäisyyttä × 3 palloa', balls: 27 },
    club: 'Putteri',
    intensity: 2,
    metric: {
      label: 'Pallo vyöhykkeeseen (r = 1 m) / 9',
      type: 'count',
      unit: '/9',
      target: '6/9',
      targetValue: 6,
    },
    successCriteria: 'Vähintään 6/9 palloa pysähtyy 1 m:n säteelle reiästä etäisyyksiltä 8, 11 ja 14 m.',
    commonErrors: [
      'Keskitytään linjaan pitkällä putilla – pituusvirhe on yleensä suurempi.',
      'Lyhyeksi jääminen ylämäkeen.',
      'Hidastus osumassa.',
    ],
    progression: 'Pienennä vyöhyke 75 cm:iin tai lisää satunnaistus ja rinteet.',
    regression: 'Vyöhyke 1,5 m, etäisyydet 6–10 m.',
    nextId: 'putt-no-three-putt',
    alternatives: ['putt-ladder-distance'],
    equipment: ['putter', 'balls', 'tees'],
    locations: ['green'],
    animation: 'putt',
    deep: `## Lag on pituustaito
Pitkillä puteilla pituusvirhe on tyypillisesti selvästi suurempi kuin suuntavirhe. Siksi vyöhyke on ympyrä, ja tärkein tehtävä on oikea nopeus.

## Broadie
Broadien aineistossa kiertuepelaajat kolmen-puttaavat pitkistä (n. 12 m) puteista vain pienen osan ajasta, kun taas harrastajilla kolmen putin osuus on moninkertainen. Ero syntyy pääosin ensimmäisen putin pituusvirheestä.

## Pelz ja oikea nopeus
Pelz suosittelee nopeutta, jolla pallo menisi noin 43 cm (17 tuumaa) reiän ohi, jos se ei uppoaisi. Tämä tasapainottaa uppoamisen todennäköisyyden ja jäävän putin pituuden. Pitkillä puteilla tavoite on vyöhyke – ylämäkeen vyöhykkeen keskipiste voi olla hieman reiän takana.

## Talvi
Sisämatot ovat liian lyhyitä varsinaiseen lag-harjoitteluun. Käytä sisähallin isoa viheriötä, jos sellainen on käytettävissä; muuten keskity talvella suuntaan ja osumaan ja aloita lag-harjoittelu keväällä heti ensimmäisillä viheriöillä.`,
    evidence: 'tutkimus',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
      'Pelz, D. (2000). Dave Pelz\'s Putting Bible. Doubleday.',
    ],
    tags: ['puttaus', 'lag', 'pitkät putit', 'pituus'],
    searchQuery: 'lag putting drill zone distance control',
  },
  {
    id: 'putt-no-three-putt',
    name: 'Kolmen putin välttäminen',
    category: 'putting',
    track: 'putting',
    phase: 5,
    goal: 'Puttaa reikään enintään kahdella putilla satunnaisista 6–18 m:n paikoista.',
    cues: [
      'Lue rinne, valitse nopeus, sitoudu.',
      'Ensimmäinen putti: vyöhyke. Toinen: rutiini loppuun.',
      'Kirjaa jokaiselta reiältä puttien määrä.',
    ],
    dose: { durationMin: 25, reps: '18 reikää', balls: 1 },
    club: 'Putteri',
    intensity: 3,
    metric: {
      label: 'Kolmen putin reikiä / 18',
      type: 'count',
      unit: '/18',
      target: '≤ 1',
      targetValue: 1,
      higherIsBetter: false,
    },
    successCriteria: 'Enintään yksi 3-putti 18 satunnaisesta pitkästä putista.',
    commonErrors: [
      'Toinen putti hoidetaan huolimattomasti, koska "se on vain lyhyt".',
      'Pituusvirhe toistuu samaan suuntaan (aina lyhyt).',
      'Ei lueta rinnettä – pallo jää alapuolelle.',
    ],
    progression: 'Lisää etäisyydet 15–20 m tai pelaa kaksinpelinä panoksella.',
    regression: '9 reikää, etäisyydet 6–12 m.',
    alternatives: ['putt-lag-zone', 'pressure-putting-game'],
    equipment: ['putter', 'balls', 'tees'],
    locations: ['green', 'course'],
    animation: 'putt',
    deep: `## Lyönnit, joita ei pitäisi menettää
Kolmen putin reikä on harrastajalle yksi yleisimmistä "turhista" lyönneistä. Broadien strokes gained -analyysissä pitkien puttien pituusvirhe ja sitä seuraava 1,5–2,5 m:n toinen putti nousevat keskeisiksi syiksi.

## Kaksiosainen tehtävä
1. **Ensimmäinen putti:** nopeus ennen linjaa. Tavoite vyöhyke (r ≈ 1 m).
2. **Toinen putti:** sama rutiini kuin ensimmäisessä. Usein juuri lyhyt putti hoidetaan kiireellä.

## Toteutus
Aseta tiit eri puolille viheriötä 6–18 m:n päähän ja eri rinteisiin. Pelaa jokaisesta yksi pallo reikään.

## Tulkinta
Jos 3-putteja on useita, katso kirjauksista: jäikö ensimmäinen putti liian kauas (> 1,5 m) vai menivätkö lyhyet ohi? Ohjaa harjoittelu sen mukaan: lag zone tai 1 m ympyrä.`,
    evidence: 'tutkimus',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
      'Broadie, M. (2012). Assessing golfer performance on the PGA TOUR. Interfaces, 42(2), 146–165.',
    ],
    tags: ['puttaus', '3-putti', 'pitkät putit', 'peli'],
    searchQuery: 'avoid three putts lag putting practice game',
  },
  {
    id: 'putt-circle-3ft',
    name: '1 m ympyrä',
    category: 'putting',
    track: 'putting',
    phase: 3,
    goal: 'Upottaa 1 m:n putit kaikista suunnista – lyhyiden puttien varmuus.',
    cues: [
      'Kahdeksan palloa ympyrään 1 m reiästä.',
      'Tähtää reiän sisäreunaan, lyö napakasti.',
      'Kuuntele pallo reikään – älä katso.',
    ],
    dose: { durationMin: 10, sets: 3, reps: '8 puttia', balls: 24 },
    club: 'Putteri',
    intensity: 2,
    metric: {
      label: 'Upotuksia / 8',
      type: 'count',
      unit: '/8',
      target: '8/8',
      targetValue: 8,
    },
    successCriteria: 'Kahdeksan peräkkäistä upotusta ympyrästä kolmessa sarjassa. Rinteessä vähintään 7/8.',
    commonErrors: [
      'Lyödään liian hitaasti – pallo kääntyy pois reiästä.',
      'Pää kääntyy katsomaan ennen osumaa.',
      'Rinnettä ei lueta lyhyillä puteilla.',
    ],
    progression: 'Siirry 1,5 m:iin tai 100 peräkkäin -haasteeseen.',
    regression: 'Ympyrä 60 cm:iin.',
    nextId: 'putt-100-in-row',
    alternatives: ['putt-indoor-mat-winter'],
    equipment: ['putter', 'balls', 'tees'],
    locations: ['green', 'home'],
    animation: 'putt',
    deep: `## Miksi 1 m
Broadien PGA Tour -aineistossa noin 1 m:n (3 ft) putit menevät sisään lähes aina; noin 2,5 m:n (8 ft) kohdalla onnistumisprosentti putoaa noin puoleen. Harrastajalla lyhyiden puttien epäonnistumiset ovat erityisen kalliita, koska ne ovat "varmoja" lyöntejä.

## Napakka nopeus
Lyhyillä puteilla napakampi nopeus vähentää rinteen ja viheriön epätasaisuuden vaikutusta. Tähtää reiän sisäreunaan tai keskelle; nopeuden kasvaessa breikin vaikutus pienenee.

## Kuuntele, älä katso
Pään pitäminen paikallaan osuman yli ja pallon kuunteleminen reikään vähentää hartioiden ja lavan kääntymistä. Tämä on yleinen valmennusmielikuva, ja se liittyy quiet eye -tutkimukseen, jossa katseen vakaa pito osuman yli liittyi parempaan tarkkuuteen.

## Talvi
Sisämatolla 1 m:n putit ovat täysin harjoiteltavissa. 10 minuuttia päivässä kotona riittää ylläpitämään varmuuden.`,
    evidence: 'tutkimus',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
      'Vine, S. J., Moore, L. J., & Wilson, M. R. (2011). Quiet eye training facilitates competitive putting performance in elite golfers. Frontiers in Psychology, 2, 8.',
    ],
    tags: ['puttaus', 'lyhyet putit', 'ympyrä'],
    searchQuery: 'three foot circle putting drill',
  },
  {
    id: 'putt-100-in-row',
    name: '100 peräkkäin -haaste',
    category: 'putting',
    track: 'putting',
    phase: 6,
    goal: 'Upottaa 100 peräkkäistä 1 m:n puttia – yksi ohi ja laskuri nollaan.',
    cues: [
      'Täysi rutiini jokaiseen puttiin.',
      'Yksi ohi = alusta.',
      'Pitkä uloshengitys ennen jokaista lyöntiä.',
    ],
    dose: { durationMin: 30, reps: '100 peräkkäin' },
    club: 'Putteri',
    intensity: 4,
    intensityNote: 'Kasvava paine laskurin noustessa – henkinen kestävyysharjoite.',
    metric: {
      label: 'Pisin putki',
      type: 'count',
      unit: 'puttia',
      target: '100',
      targetValue: 100,
    },
    successCriteria: '100 peräkkäistä upotusta 1 m:stä. Kirjaa pisin putki, jos 100 ei täyty 30 minuutissa.',
    commonErrors: [
      'Rutiini lyhenee, kun luku kasvaa.',
      'Jännitys nousee loppua kohti ja liike lyhenee (töksäys).',
      'Harjoitus tehdään väsyneenä – laatu kärsii.',
    ],
    progression: 'Tee sama neljästä pisteestä ympyrässä tai 1,2 m:stä.',
    regression: '50 peräkkäin tai 60 cm.',
    alternatives: ['putt-circle-3ft', 'pressure-putting-game'],
    equipment: ['putter', 'balls', 'putting-mat'],
    locations: ['green', 'home'],
    animation: 'putt',
    deep: `## Paine ilman vastustajaa
Laskurin noustessa jokainen putti on "kalliimpi". Tämä luo luonnollisen paineen ilman ulkoista kilpailua – pelaaja huomaa, miten oma rutiini, hengitys ja ajatukset muuttuvat, kun tulos alkaa merkitä.

## Paine ja tietoinen kontrolli
Beilock & Carr (2001) osoittivat golfputtauksen kokeissa, että paine lisää taipumusta tarkkailla omaa liikettä tietoisesti, mikä voi heikentää automaattista suoritusta. Tämä harjoite on hyvä paikka harjoitella **pysymistä ulkoisessa fokuksessa** (reikä, linja) silloin, kun luku kasvaa.

## Talvi
Klassinen kotiharjoite: sisämatto, 1 m, rutiini. Ei vaadi viheriötä.

## Seuranta
Kirjaa pisin putki. Pitkän aikavälin nousu kertoo sekä teknisestä että henkisestä kehityksestä.`,
    evidence: 'tutkimus',
    sources: [
      'Beilock, S. L., & Carr, T. H. (2001). On the fragility of skilled performance: What governs choking under pressure? Journal of Experimental Psychology: General, 130(4), 701–725.',
      'Oudejans, R. R. D., & Pijpers, J. R. (2009). Training with anxiety has a positive effect on expert perceptual–motor performance under pressure. Quarterly Journal of Experimental Psychology, 62(8), 1631–1647.',
    ],
    tags: ['puttaus', 'paine', 'lyhyet putit', 'haaste', 'koti'],
    searchQuery: '100 putts in a row challenge',
  },
  {
    id: 'green-reading-fall-line',
    name: 'Viheriön lukeminen: fall line',
    category: 'putting',
    track: 'putting',
    phase: 4,
    goal: 'Löytää reiän kohdalla kulkeva jyrkimmän kaltevuuden linja ja käyttää sitä breikin arviointiin.',
    cues: [
      'Etsi kohta, josta putti olisi suora.',
      'Tunne kaltevuus jaloilla reiän ympäriltä.',
      'Breikkiä on yleensä enemmän kuin luulet.',
    ],
    dose: { durationMin: 20, reps: '6 reikää × 4 suuntaa', balls: 24 },
    club: 'Putteri',
    intensity: 2,
    metric: {
      label: 'Fall line löydetty (putti suora) / 6',
      type: 'count',
      unit: '/6',
      target: '5/6',
      targetValue: 5,
    },
    successCriteria: 'Kuudesta reiästä vähintään viidessä löydetty fall line, jolta 1,5 m putti menee suoraan reikään.',
    commonErrors: [
      'Luetaan vain pallon takaa – viheriön kokonaismuoto jää huomaamatta.',
      'Aliarvioidaan breikki – pallo jää alapuolelle.',
      'Unohdetaan, että nopeus vaikuttaa breikkiin.',
    ],
    progression: 'Lyö 3 m puttia fall linen molemmilta puolilta ja vertaa breikkiä.',
    regression: 'Valitse reikä selkeällä rinteellä.',
    nextId: 'green-reading-speed-first',
    alternatives: ['green-reading-speed-first'],
    equipment: ['putter', 'balls', 'tees'],
    locations: ['green', 'course'],
    animation: 'walk',
    deep: `## Fall line
Fall line on viheriön jyrkimmän kaltevuuden linja reiän kohdalla – suunta, johon vesi valuisi. Putit suoraan ylä- tai alamäkeen fall linea pitkin ovat suoria. Kaikki muut kaartuvat kohti fall linea.

## Menetelmä (omin sanoin)
1. Kävele reiän ympäri ja etsi kohta, jossa jalat tuntevat kaltevuuden suoraan ylös tai alas.
2. Tarkista: vieritä pallo hitaasti reiän lähellä ja katso, mihin suuntaan se kääntyy.
3. Kun fall line on tiedossa, tiedät breikin suunnan jokaiselle putille.
4. Jyrkkyys (esim. 1 %, 2 %, 3 %) arvioidaan jaloilla – jalkapohjat ovat herkkiä kaltevuudelle.

Kaltevuuden tunnustelu jaloilla ja sen muuntaminen tähtäyspisteeksi on järjestelmällisimmin kuvattu Mark Sweeneyn kehittämässä AimPoint-opetuksessa. Tässä käytetään vain yleisiä periaatteita.

## Tutkimus
Mackenzie & Sprigings (2005) osoittivat, että ns. plumb-bob-menetelmä (putterin varsi luotilankana) ei ole luotettava tapa lukea breikkiä. Pelzin havaintojen mukaan pelaajat aliarvioivat breikin systemaattisesti.`,
    evidence: 'tutkimus',
    sources: [
      'Mackenzie, S. J., & Sprigings, E. J. (2005). Evaluation of the plumb-bob method for reading greens in putting. Journal of Sports Sciences, 23(1), 81–87.',
      'Pelz, D. (2000). Dave Pelz\'s Putting Bible. Doubleday.',
      'Sweeney, M. – AimPoint-viheriönlukuopetus (lähteenä, ei menetelmän nimenä).',
    ],
    tags: ['puttaus', 'viheriön lukeminen', 'fall line'],
    searchQuery: 'green reading fall line feet',
  },
  {
    id: 'green-reading-speed-first',
    name: 'Nopeus ensin – sitten linja',
    category: 'putting',
    track: 'putting',
    phase: 5,
    goal: 'Päättää putin nopeus ennen linjaa, koska nopeus määrää breikin.',
    cues: [
      'Päätä ensin: kuinka pitkälle reiän ohi?',
      'Sitten: mihin tähtään tällä nopeudella?',
      'Sitoudu – älä muuta linjaa osoitteessa.',
    ],
    dose: { durationMin: 20, reps: '3 nopeutta × 4 palloa', balls: 12 },
    club: 'Putteri',
    intensity: 2,
    metric: {
      label: 'Upotuksia / 12',
      type: 'count',
      unit: '/12',
      target: '4/12',
      targetValue: 4,
    },
    successCriteria: 'Vähintään 4/12 upotusta 3 m:n kaartuvasta putista, ja ohi menneet ovat reiän yläpuolella.',
    commonErrors: [
      'Linja valitaan ensin ja nopeus "säädetään" – pallo kaartuu eri tavalla kuin luettiin.',
      'Lyödään sama linja eri nopeuksilla.',
    ],
    progression: 'Lyö samalta paikalta kolmella nopeudella (kuollut, normaali, napakka) ja valitse kullekin oma linja.',
    regression: 'Loiva breikki, 2 m.',
    alternatives: ['green-reading-fall-line'],
    equipment: ['putter', 'balls', 'tees'],
    locations: ['green'],
    animation: 'putt',
    deep: `## Miksi nopeus ensin
Sama putti kaartuu eri määrän nopeuden mukaan: hitaampi pallo kaartuu enemmän, nopeampi vähemmän. Linja on siis nopeuden **funktio**. Jos linja valitaan ensin, nopeus pitäisi lyödä täsmälleen siihen sopivaksi – mikä on vaikeaa.

## Kolme nopeutta
- **Kuollut nopeus:** pallo pysähtyy reunalle tai putoaa. Suurin breikki, mutta reiän efektiivinen koko suurin.
- **Normaali:** noin 40 cm ohi. Pelzin suositus useimmille puteille.
- **Napakka:** noin 1 m ohi. Vähemmän breikkiä, mutta kapeampi efektiivinen reikä ja pidempi paluuputti.

## Yläpuoli
Kaartuvassa putissa ohi menevän pallon kannattaa mennä yläpuolelta: se on vielä voinut pudota. Pelzin havaintojen mukaan harrastajien putit jäävät valtaosin alapuolelle.

## Kentällä
Rutiiniin: (1) fall line, (2) nopeus, (3) linja, (4) sitoutuminen.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (2000). Dave Pelz\'s Putting Bible. Doubleday.',
      'Karlsen, J., & Nilsson, J. (2008). Distance variability in golf putting among highly skilled players: the role of green reading. International Journal of Sports Science & Coaching, 3(1).',
    ],
    tags: ['puttaus', 'viheriön lukeminen', 'nopeus', 'breikki'],
    searchQuery: 'putting speed determines break drill',
  },
  {
    id: 'putt-eyes-target',
    name: 'Putti katse kohteessa',
    category: 'putting',
    track: 'putting',
    phase: 5,
    goal: 'Vahvistaa pituustuntumaa lyömällä pitkiä puttejä katse reiässä.',
    cues: [
      'Asetu normaalisti, käännä katse reikään.',
      'Lyö katse reiässä – älä katso palloa.',
      'Anna liikkeen pituuden syntyä katseesta.',
    ],
    dose: { durationMin: 10, sets: 2, reps: '10 puttia', balls: 20 },
    club: 'Putteri',
    intensity: 2,
    metric: {
      label: 'Pallo 1 m sisään / 10',
      type: 'count',
      unit: '/10',
      target: '6/10',
      targetValue: 6,
    },
    successCriteria: 'Vähintään 6/10 putista pysähtyy 1 m:n säteelle 8–12 m:n etäisyydeltä.',
    commonErrors: [
      'Osuma huononee – kärkeen tai kantaan.',
      'Katse vilkaisee palloa juuri ennen osumaa.',
    ],
    progression: 'Vuorottele: yksi katse reiässä, yksi normaalisti – vertaa tuloksia.',
    regression: 'Lyhyemmät etäisyydet (5–8 m).',
    alternatives: ['putt-lag-zone', 'putt-ladder-distance'],
    equipment: ['putter', 'balls'],
    locations: ['green'],
    animation: 'putt',
    deep: `## Ajatus
Kun katse on kohteessa, aivot saavat jatkuvaa visuaalista etäisyystietoa liikkeen aikana. Monet pelaajat huomaavat, että pituustuntuma paranee ja liike vapautuu, koska huomio on kokonaan ulkoisessa kohteessa.

## Näyttö
Ulkoisen fokuksen hyödyt ovat hyvin dokumentoituja (Wulf 2013). Katse kohteessa -puttauksen suoria vertailututkimuksia on vähemmän ja tulokset vaihtelevat; siksi tätä kannattaa käyttää **harjoitteena** pituustuntumaan, ei välttämättä kenttätekniikkana. Joillekin pelaajille se toimii myös kentällä pitkillä puteilla.

## Milloin hyödyllinen
- Kun pituus vaihtelee paljon ja pelaaja keskittyy tekniikkaan.
- Kun liike "jäätyy" tai lyhenee paineessa – katse kohteessa vapauttaa.

## Talvi
Ei toimi hyvin lyhyellä matolla; käytä sisähallin isoa viheriötä.`,
    evidence: 'valmennusmielikuva',
    sources: [
      'Wulf, G. (2013). Attentional focus and motor learning: a review of 15 years. International Review of Sport and Exercise Psychology, 6(1), 77–104.',
    ],
    tags: ['puttaus', 'ulkoinen fokus', 'pituus'],
    searchQuery: 'putting looking at the hole drill',
  },
  {
    id: 'pressure-putting-game',
    name: 'Paineputtaus: seuraamuspeli',
    category: 'putting',
    track: 'putting',
    phase: 6,
    goal: 'Puttaa paineen alla: sovittu seuraamus epäonnistumisesta.',
    cues: [
      'Sovi seuraamus ennen kuin aloitat.',
      'Rutiini on sama kuin ilman painetta.',
      'Pitkä uloshengitys ennen lyöntiä.',
    ],
    dose: { durationMin: 20, reps: '5 asemaa (1–3 m) per kierros', balls: 5 },
    club: 'Putteri',
    intensity: 4,
    intensityNote: 'Tarkoituksellinen paine – sykkeen ja jännityksen nousu on toivottu.',
    metric: {
      label: 'Läpäistyjä kierroksia / 3',
      type: 'count',
      unit: '/3',
      target: '2/3',
      targetValue: 2,
    },
    successCriteria:
      'Kierros: 5 puttia (1, 1,5, 2, 2,5 ja 3 m). Kaikki 5 sisään = läpäisy. Epäonnistumisesta seuraamus (esim. 10 punnerrusta ja kierros alusta). Tavoite 2/3 kierrosta läpi.',
    commonErrors: [
      'Seuraamus on niin pieni, ettei se merkitse mitään.',
      'Rutiini muuttuu paineessa (kiire tai vitkuttelu).',
      'Painetta yritetään tukahduttaa – tavoite on toimia paineessa, ei poistaa sitä.',
    ],
    progression: 'Lisää painetta: kaveri katsomaan, pienet panokset tai koko sarja alusta jokaisesta ohilyönnistä.',
    regression: 'Lyhyemmät putit (60 cm – 1,5 m).',
    alternatives: ['putt-100-in-row', 'pressure-simulation'],
    equipment: ['putter', 'balls', 'tees'],
    locations: ['green', 'home'],
    animation: 'putt',
    deep: `## Miksi seuraamus
Oudejans & Pijpers (2009, 2010) osoittivat, että harjoittelu lievässä ahdistuksessa ehkäisee suorituksen romahtamista myöhemmin kovemmassa paineessa. Ilman seuraamusta harjoituspallot ovat "ilmaisia", eikä harjoittelu valmista kilpailutilanteeseen.

## Choking
Beilockin tutkimuksissa paine lisäsi taitavien pelaajien taipumusta tarkkailla omaa liikettään tietoisesti, mikä heikensi automaattista puttausta. Tähän auttavat ulkoinen fokus, vakiorutiini ja hengitys.

## Seuraamuksen valinta
Seuraamuksen pitää tuntua. Esimerkkejä:
- Fyysinen: 10 punnerrusta tai 10 kyykkyä.
- Ajallinen: koko sarja alkaa alusta.
- Sosiaalinen: kaveri katsoo, tai tulos jaetaan.

## Talvi
Toimii sisämatolla 1–2 m etäisyyksillä.`,
    evidence: 'tutkimus',
    sources: [
      'Oudejans, R. R. D., & Pijpers, J. R. (2009). Training with anxiety has a positive effect on expert perceptual–motor performance under pressure. Quarterly Journal of Experimental Psychology, 62(8), 1631–1647.',
      'Oudejans, R. R. D., & Pijpers, J. R. (2010). Training with mild anxiety may prevent choking under higher levels of anxiety. Psychology of Sport and Exercise, 11(1), 44–50.',
      'Beilock, S. L., & Carr, T. H. (2001). On the fragility of skilled performance: What governs choking under pressure? Journal of Experimental Psychology: General, 130(4), 701–725.',
    ],
    tags: ['puttaus', 'paine', 'seuraamus', 'kilpailu'],
    searchQuery: 'pressure putting drill consequences',
  },
  {
    id: 'putt-indoor-mat-winter',
    name: 'Talven sisäputtimatto-ohjelma',
    category: 'putting',
    track: 'putting',
    phase: 1,
    goal: 'Ylläpitää aloitussuunta, osuma ja lyhyiden puttien varmuus talvella kotona.',
    cues: [
      'Suunta ja osuma – ei pituus.',
      'Portti + tiiväli + 1 m upotukset.',
      '15 minuuttia, viisi päivää viikossa.',
    ],
    dose: { durationMin: 15, sets: 3, reps: '5 min / osio' },
    club: 'Putteri',
    intensity: 1,
    metric: {
      label: 'Peräkkäisiä 1 m upotuksia (ennätys)',
      type: 'count',
      unit: 'puttia',
      target: '25',
      targetValue: 25,
    },
    successCriteria: '15 minuutin ohjelma tehty vähintään 4 krt/vko, ja peräkkäisten 1 m upotusten ennätys on vähintään 25.',
    commonErrors: [
      'Matto on eri nopeuksinen kuin viheriö – pituustuntuma vääristyy, jos pituutta harjoitellaan paljon matolla.',
      'Matto ei ole tasainen (sauma, matto alla) – pallo kaartuu.',
      'Harjoitellaan aina samalta etäisyydeltä ilman rutiinia.',
    ],
    progression: 'Lisää painepeli matolle ja 100 peräkkäin -haaste.',
    regression: '10 minuuttia, kolme päivää viikossa.',
    alternatives: ['putt-start-gate', 'putt-strike-center', 'putt-circle-3ft'],
    equipment: ['putter', 'putting-mat', 'balls', 'tees', 'gate', 'coins'],
    locations: ['home'],
    animation: 'putt',
    deep: `## Talven ohjelma (15 min)
1. **Portti (5 min):** portti 30 cm pallon edessä, 2 m putteja. Tavoite 8/10.
2. **Osuma (5 min):** tiiväli putterin ympärillä, 2 m putteja. Tavoite 9/10.
3. **Lyhyet (5 min):** 1 m upotukset peräkkäin, kirjaa ennätys.

## Mitä matolla ei voi harjoitella
- Pituustuntumaa oikeassa mittakaavassa (matto lyhyt, nopeus erilainen).
- Viheriön lukemista.

Pidä nämä kesään. Talvella vahvistetaan **suuntaa, osumaa ja rutiinia**, jotka siirtyvät viheriölle hyvin.

## Matto
Valitse mahdollisimman tasainen alusta. Tarkista suoruus vierittämällä pallo kevyesti – jos se kaartuu, siirrä tai tasoita mattoa.

## Kevät
Ensimmäisillä ulkokerroilla painota pituutta (tikkaat, lag zone), koska talven aikana pituustuntuma heikkenee.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (2000). Dave Pelz\'s Putting Bible. Doubleday.',
    ],
    tags: ['puttaus', 'talvi', 'koti', 'matto'],
    searchQuery: 'indoor putting mat practice routine',
  },
  {
    id: 'putt-test-baseline',
    name: 'Puttaustesti: 6 asemaa',
    category: 'putting',
    track: 'putting',
    phase: 7,
    goal: 'Mitata puttaustaito toistettavalla testillä ja seurata kehitystä.',
    cues: [
      'Sama protokolla joka kerta.',
      'Täysi rutiini jokaiseen puttiin.',
      'Kirjaa pisteet osioittain.',
    ],
    dose: { durationMin: 30, reps: '6 asemaa × 10 puttia', balls: 60 },
    club: 'Putteri',
    intensity: 3,
    metric: {
      label: 'Kokonaispisteet (max 190)',
      type: 'number',
      unit: 'p',
      target: '≥ 70 p',
      targetValue: 70,
    },
    successCriteria:
      'Pisteytys: 1 m ja 2 m: sisään = 2 p. 3,5 m: sisään = 3 p, 50 cm sisään = 1 p. 8, 12 ja 15 m: sisään = 4 p, 50 cm sisään = 3 p, 1 m sisään = 2 p. Max 190 p. Lähtötavoite ≥ 70 p; tärkeintä on oma trendi.',
    commonErrors: [
      'Testi tehdään eri viheriöllä tai eri olosuhteissa – vertailu ei ole luotettava.',
      'Testiä tehdään liian usein, jolloin se muuttuu harjoitteeksi.',
    ],
    progression: 'Testaa 4–6 viikon välein kesäkaudella.',
    regression: 'Tee vain lyhyiden puttien osiot (1, 2 ja 3,5 m).',
    alternatives: ['putt-no-three-putt'],
    equipment: ['putter', 'balls', 'tees'],
    locations: ['green'],
    animation: 'putt',
    deep: `## Testin tarkoitus
Puttaustesti antaa objektiivisen mittarin, joka ei riipu yksittäisen kierroksen sattumasta. Pelz kehitti työssään laajoja puttaus- ja lähipelitestejä pelaajan tason arviointiin; tämä testi noudattaa samaa ajatusta omalla sisällöllä: useita etäisyyksiä, pisteytys ja vertailu itseensä.

## Protokolla
- 6 asemaa: 1 m, 2 m ja 3,5 m (sisäänlyönti) sekä 8 m, 12 m ja 15 m (pituus).
- 10 puttia per asema vaihtelevista suunnista (ylä-, ala- ja sivurinne).
- Sama viheriö ja mahdollisimman samat olosuhteet.

## Tulkinta
- Lyhyet osiot heikot → painota ympyräharjoitteita ja aloitussuuntaa.
- Pitkät osiot heikot → painota tikkaita ja lag zonea.
- Pisteiden suuri heittely testien välillä kertoo myös henkisestä vakaudesta.

## Huomio
Pistetavoitteet ovat sovelluksen omia suuntaa-antavia arvoja, eivät julkaistuja normeja.`,
    evidence: 'asiantuntija',
    sources: [
      'Pelz, D. (2000). Dave Pelz\'s Putting Bible. Doubleday.',
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
    ],
    tags: ['puttaus', 'testi', 'mittari'],
    searchQuery: 'putting test drill scoring handicap',
  },
];

// ---------------------------------------------------------------------------
// KENTTÄSTRATEGIA
// ---------------------------------------------------------------------------
const STRATEGY_DRILLS: Drill[] = [
  {
    id: 'dispersion-pattern-map',
    name: 'Oma hajontakuvio mailoittain',
    category: 'strategy',
    track: 'strategy',
    phase: 1,
    goal: 'Mitata jokaisen mailan todellinen hajonta (pituus ja suunta) strategian pohjaksi.',
    cues: [
      '20 lyöntiä per maila, sama kohde.',
      'Älä hylkää huteja – ne kuuluvat kuvioon.',
      'Kirjaa vasen–oikea ja lyhyt–pitkä leveys.',
    ],
    dose: { durationMin: 60, reps: '20 lyöntiä × 4–6 mailaa', balls: 100 },
    club: 'Draiveri, 7-rauta, PW + 2–3 muuta',
    intensity: 2,
    metric: {
      label: 'Mitattuja mailoja',
      type: 'count',
      unit: 'mailaa',
      target: '≥ 6',
      targetValue: 6,
    },
    successCriteria: 'Vähintään kuudelle mailalle on tallennettu hajontakuvio (keskikohta, leveys vasen–oikea, syvyys lyhyt–pitkä) vähintään 20 lyönnistä.',
    commonErrors: [
      'Hylätään huonot lyönnit – kuvio näyttää kapeammalta kuin kentällä.',
      'Mitataan vain lämmenneenä ja keskittyneenä – kentällä hajonta on suurempi.',
      'Käytetään hajonnan sijasta parasta lyöntiä mailavalinnan perusteena.',
    ],
    progression: 'Päivitä 2–3 kuukauden välein ja vertaa kentällä toteutuneeseen (pelistatistiikka).',
    regression: 'Aloita kolmella mailalla: draiveri, 7-rauta, PW.',
    nextId: 'course-strategy-plan',
    alternatives: ['sim-scoring-round'],
    equipment: ['club', 'balls', 'launch-monitor', 'simulator'],
    locations: ['sim', 'course'],
    animation: 'address',
    deep: `## Miksi hajonta
Jokainen lyönti on otos jakaumasta. Broadie osoitti, että optimaalinen tähtäys riippuu pelaajan **koko hajontakuviosta**, ei parhaasta lyönnistä. Tasoitus 20 -pelaajan 7-raudan hajonta voi olla esim. 30–40 m sivusuunnassa ja 20–25 m pituussuunnassa.

## Mittaus
- Simulaattori/mittalaite: 20 lyöntiä per maila, sama kohde, täysi rutiini.
- Kirjaa: carry-keskiarvo, kokonaispituus, sivuttaishajonta (esim. 80 % lyönneistä sisältävä leveys).
- Älä poista huteja; poista vain selvät "ei-golf" -lyönnit (esim. liukastuminen).

## Kenttämuunnos
Simulaattorissa ja rangella hajonta on yleensä pienempi kuin kentällä. Kerro kenttähajonnan arvio karkeasti 1,2–1,5:llä, kunnes sinulla on omaa kenttädataa.

## Käyttö
Hajontakuvio piirretään kenttäkarttaan: soikio, jonka keskipisteen tähtäät niin, että soikio välttää vesiesteet ja OB:t. Tämä on kenttästrategian perusta (course-strategy-plan).`,
    evidence: 'tutkimus',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books – hajontakuviot ja optimaalinen tähtäys.',
      'Broadie, M. (2012). Assessing golfer performance on the PGA TOUR. Interfaces, 42(2), 146–165.',
    ],
    tags: ['strategia', 'hajonta', 'data', 'talvi'],
    searchQuery: 'golf shot dispersion pattern strategy',
  },
  {
    id: 'course-strategy-plan',
    name: 'Pelisuunnitelma ennen kierrosta',
    category: 'strategy',
    track: 'strategy',
    phase: 2,
    goal: 'Tehdä väyläkohtainen pelisuunnitelma oman hajontakuvion ja riskien perusteella.',
    cues: [
      'Jokaiselle väylälle: tiimaila, kohde ja "älä missaa" -puoli.',
      'Tähtää hajontakuvion keskikohta pois rangaistuksista.',
      'Lähestymisessä: viheriön keskelle, ellei lippu ole helppo.',
    ],
    dose: { durationMin: 45, reps: '18 väylää' },
    intensity: 1,
    metric: {
      label: 'Väyliä, joilla suunnitelmaa noudatettiin',
      type: 'count',
      unit: '/18',
      target: '15/18',
      targetValue: 15,
    },
    successCriteria: 'Suunnitelma tehty kaikille 18 väylälle, ja kierroksella sitä noudatettiin vähintään 15 väylällä (kirjaa poikkeamat).',
    commonErrors: [
      'Suunnitelma tehdään parhaan lyönnin mukaan – ei hajonnan.',
      'Liputtaminen joka lähestymisessä.',
      'Suunnitelma unohtuu ensimmäisen huonon reiän jälkeen.',
      'Draiveri jokaiselta tiiltä, vaikka väylä ei salli hajontaa.',
    ],
    progression: 'Lisää suunnitelmaan tuuli- ja lippupaikkavariaatiot. Analysoi kierroksen jälkeen, missä suunnitelma toimi.',
    regression: 'Suunnittele vain 6 vaikeinta väylää.',
    nextId: 'post-mistake-decision',
    alternatives: ['dispersion-pattern-map', 'score-without-perfect-swing'],
    equipment: ['none'],
    locations: ['home', 'course'],
    animation: 'walk',
    deep: `## Periaatteet (omin sanoin, Broadien analyysin pohjalta)
1. **Vältä rangaistukset ensin.** OB ja vesieste maksavat enemmän kuin karheikko tai bunkkeri. Siirrä hajontakuvio pois niistä, vaikka keskikohta ei olisi väylän keskellä.
2. **Pituus on usein arvokkaampi kuin tarkkuus tiiltä.** Broadien aineistossa lisäpituus tiiltä tuottaa harrastajillekin yleensä enemmän kuin pieni tarkkuuslisä – kunhan rangaistukset vältetään.
3. **Lähestymiset viheriön keskelle.** Harrastajan hajonta on niin laaja, että lippuun tähtääminen kasvattaa riskiä enemmän kuin hyötyä, ellei lippu ole keskellä.
4. **Tunne oma hajontasi.** Tähtäys valitaan kuvion, ei toiveen mukaan.

Scott Fawcettin DECADE-kurssi popularisoi tällaisen datapohjaisen strategian harrastajille; tässä käytetään vain yleisiä periaatteita.

## Toteutus
- Kenttäkortti tai sovellus: väylä, tiimaila, kohde, vaarapuoli, lähestymissuunnitelma.
- Kierroksen jälkeen: noudatettiinko? Missä suunnitelma petti?`,
    evidence: 'tutkimus',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
      'Fawcett, S. – DECADE Golf (kurssimateriaali, lähteenä).',
    ],
    tags: ['strategia', 'pelisuunnitelma', 'kenttä'],
    searchQuery: 'golf course management strategy plan amateur',
  },
  {
    id: 'post-mistake-decision',
    name: 'Virheen jälkeinen päätöksenteko',
    category: 'strategy',
    track: 'strategy',
    phase: 3,
    goal: 'Valita huonon lyönnin jälkeen lyönti, joka minimoi tuplabogin riskin.',
    cues: [
      'Ensin: mikä on huonoin realistinen lopputulos?',
      'Takaisin pelin piiriin – ei sankarilyöntejä.',
      'Bogi on hyvä tulos tästä paikasta.',
    ],
    dose: { durationMin: 30, reps: '10 tilannetta' },
    intensity: 2,
    metric: {
      label: 'Tuplabogeja tai huonompia / kierros',
      type: 'count',
      unit: 'kpl',
      target: '≤ 3',
      targetValue: 3,
      higherIsBetter: false,
    },
    successCriteria: 'Kierroksella enintään 3 tuplabogia tai huonompaa tulosta, ja kirjattu päätös jokaisen virheen jälkeen.',
    commonErrors: [
      'Yritetään korjata virhe yhdellä lyönnillä (puiden välistä viheriölle).',
      'Turhautuminen ohjaa valintaa.',
      'Ei tunnisteta, että sivuttainen paluu väylälle on usein paras valinta.',
    ],
    progression: 'Harjoittele simulaattorissa vaikeista paikoista: valitse lyönti ja perustele ääneen.',
    regression: 'Sääntö: puiden takaa aina lyhin turvallinen reitti väylälle.',
    alternatives: ['mistake-reset', 'course-strategy-plan'],
    equipment: ['club', 'balls'],
    locations: ['course', 'sim'],
    animation: 'walk',
    deep: `## Lyöntien talous
Broadien strokes gained -ajattelussa jokaisella paikalla on odotettu lyöntimäärä. Huono lyönti on jo tapahtunut – ainoa kysymys on, mikä valinta minimoi **tästä paikasta** jäljellä olevat lyönnit. Riskialtis "sankarilyönti" näyttää usein houkuttelevalta, mutta sen epäonnistumisen hinta (uusi rangaistus, puu, bunkkeri) on suuri.

## Päätösrunko
1. **Hengitä ja nollaa** (post-shot-routine).
2. **Huonoin realistinen lopputulos:** jos sankarilyönti epäonnistuu, mitä tapahtuu?
3. **Turvallisin hyvä vaihtoehto:** mihin pääsen 9/10 todennäköisyydellä?
4. **Valitse ja sitoudu.**

## Tuplabogi on vihollinen
Tasoitus 20 -pelaajalla tulos rakentuu pitkälti tuplabogien välttämisestä. Bogi vaikeasta paikasta on hyvä tulos.

## Psykologia
Rotella korostaa, että virheen hyväksyminen on edellytys hyvälle seuraavalle päätökselle. Turhautuminen lisää riskinottoa.`,
    evidence: 'asiantuntija',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
      'Rotella, B. (1995). Golf Is Not a Game of Perfect. Simon & Schuster.',
    ],
    tags: ['strategia', 'päätöksenteko', 'tuplabogi'],
    searchQuery: 'golf course management after bad shot avoid double bogey',
  },
  {
    id: 'worst-ball-game',
    name: 'Worst ball -kierros',
    category: 'strategy',
    track: 'strategy',
    phase: 4,
    goal: 'Pelata kaksi palloa jokaisesta paikasta ja jatkaa huonommasta – paljastaa hajonnan ja vahvistaa luotettavia lyöntejä.',
    cues: [
      'Kaksi palloa, jatka huonommasta.',
      'Valitse lyönnit, jotka kestävät huonon osuman.',
      'Kirjaa tulos ja vertaa normaalikierrokseen.',
    ],
    dose: { durationMin: 120, reps: '9 reikää' },
    intensity: 3,
    metric: {
      label: 'Tulos par 36:ssa',
      type: 'number',
      unit: 'lyöntiä',
      target: '≤ 52',
      targetValue: 52,
      higherIsBetter: false,
    },
    successCriteria: 'Worst ball -tulos 9 reiällä enintään 52 (tavoite laskee tason noustessa).',
    commonErrors: [
      'Tehdään niin vaikeaksi, että turhautuminen vie motivaation.',
      'Ei mukauteta strategiaa – lyödään samat riskit kuin normaalisti.',
    ],
    progression: 'Pelaa 18 reikää tai worst ball vain lähipelissä (viheriön ympärillä).',
    regression: 'Worst ball vain tiilyönneissä tai vain puteissa.',
    alternatives: ['two-ball-game', 'practice-round-formats'],
    equipment: ['club', 'balls'],
    locations: ['course', 'sim'],
    animation: 'walk',
    deep: `## Miksi worst ball
Worst ball pakottaa näkemään oman hajonnan rehellisesti: tulos määräytyy huonommista lyönneistä. Se palkitsee lyöntejä, joiden **huonokin versio** on pelattava – juuri sitä, mitä kenttästrategia tavoittelee.

## Opetukset
- Mailat ja lyönnit, joilla on suuri hajonta, näkyvät heti tuloksessa.
- Pelaaja oppii valitsemaan konservatiivisempia kohteita.
- Lähipelin ja lyhyiden puttien varmuuden merkitys korostuu.

## Muunnelmat
- **Lähipeli worst ball:** viheriön ympärillä kaksi palloa, jatka huonommasta.
- **Puttaus worst ball:** kaksi palloa joka putilla – rakentaa painetta.

## Talvi
Simulaattorissa worst ball toimii hyvin (lyö kaksi palloa, valitse huonompi manuaalisesti tai ohjelmiston mulligan-asetuksilla).

## Psykologia
Tämä on myös henkinen harjoite: miten reagoit, kun hyvä lyönti "hylätään"? Hyväksyntä ja nollaus (post-shot-routine) ovat osa harjoitetta.`,
    evidence: 'asiantuntija',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
      'Porter, J. M., & Magill, R. A. (2010). Systematically increasing contextual interference is beneficial for learning sport skills. Journal of Sports Sciences, 28(12), 1277–1285.',
    ],
    tags: ['strategia', 'harjoituskierros', 'worst ball', 'peli'],
    searchQuery: 'worst ball golf practice game',
  },
  {
    id: 'score-without-perfect-swing',
    name: 'Tulos ilman täydellistä svingiä',
    category: 'strategy',
    track: 'strategy',
    phase: 5,
    goal: 'Tehdä paras mahdollinen tulos sillä svingillä, joka on tänään käytössä.',
    cues: [
      'Ei svingikorjauksia kierroksen aikana.',
      'Tämän päivän virhesuunta = tähtäyksen korjaus.',
      'Lopputulos ratkaisee, ei lyönnin kauneus.',
    ],
    dose: { durationMin: 240, reps: '18 reikää' },
    intensity: 3,
    metric: {
      label: 'Tulos vs. oma keskiarvo',
      type: 'number',
      unit: 'lyöntiä',
      target: '≤ 0 (keskiarvo tai parempi)',
      targetValue: 0,
      higherIsBetter: false,
    },
    successCriteria: 'Kierroksella ei tehty yhtään tietoista svingikorjausta, ja tulos oli oma keskiarvo tai parempi.',
    commonErrors: [
      'Svingiä korjataan kesken kierroksen – kierros muuttuu harjoitukseksi.',
      'Hyvä lyönti → "nyt se löytyi" → uusi ajatus.',
      'Virhesuuntaa ei hyväksytä vaan sitä vastaan taistellaan.',
    ],
    progression: 'Pelaa kilpailukierros samoilla säännöillä.',
    regression: '9 reikää, sallittu yksi svingiajatus koko kierrokselle.',
    nextId: 'sim-scoring-round',
    alternatives: ['play-mode-vs-train-mode', 'one-thought-rule'],
    equipment: ['club', 'balls'],
    locations: ['course', 'sim'],
    animation: 'walk',
    deep: `## Ajatus
Rotellan keskeinen sanoma on, että golf ei ole täydellisyyden peli. Kierroksella tehdään tulosta sillä svingillä, joka on käytössä tänään – ei sillä, jota rakennetaan harjoituksissa.

## Käytännössä
- **Tunnista päivän kuvio** ensimmäisten 3–4 reiän aikana: menevätkö lyönnit oikealle, vasemmalle, matalalle?
- **Säädä tähtäystä, ei svingiä.** Jos pallo kaartuu oikealle, tähtää vasemmalle ja anna sen kaartua.
- **Valitse mailat** päivän kuvion mukaan – esim. hybridi draiverin sijaan, jos draiveri hajoaa.
- **Lähipeli ja puttaus** pelastavat päivän, jolloin svingi ei toimi.

## Miksi tämä on tärkeää
Kesken kierroksen tehty svingikorjaus siirtää huomion sisäiseen fokukseen ja tietoiseen kontrolliin. Wulfin ja Beilockin tutkimusten valossa tämä heikentää automaattista suoritusta erityisesti paineessa.

## Kehitys
Kirjaa kierroksen jälkeen havaittu kuvio ja vie se harjoitukseen. Kentällä pelataan, rangella korjataan.`,
    evidence: 'asiantuntija',
    sources: [
      'Rotella, B. (1995). Golf Is Not a Game of Perfect. Simon & Schuster.',
      'Wulf, G. (2013). Attentional focus and motor learning: a review of 15 years. International Review of Sport and Exercise Psychology, 6(1), 77–104.',
      'Beilock, S. L., & Carr, T. H. (2001). On the fragility of skilled performance: What governs choking under pressure? Journal of Experimental Psychology: General, 130(4), 701–725.',
    ],
    tags: ['strategia', 'pelaava tila', 'kierros'],
    searchQuery: 'how to score when not swinging well golf',
  },
  {
    id: 'sim-scoring-round',
    name: 'Simulaattorikierros tuloksentekoon',
    category: 'strategy',
    track: 'strategy',
    phase: 6,
    goal: 'Pelata talvella simulaattorissa täysi kierros kenttästrategialla ja rutiinilla.',
    cues: [
      'Tee pelisuunnitelma ennen kierrosta.',
      'Täysi rutiini joka lyöntiin, ei mulligeneita.',
      'Putit: oikeasti puttaa tai kiinteä sääntö.',
    ],
    dose: { durationMin: 90, reps: '18 reikää' },
    intensity: 3,
    metric: {
      label: 'Tulos suhteessa pariin',
      type: 'number',
      unit: 'yli parin',
      target: '≤ +18',
      targetValue: 18,
      higherIsBetter: false,
    },
    successCriteria: 'Tulos enintään +18 (tasoitusta vastaava) simulaattorissa vakioasetuksilla, ja kirjattu fairways, GIR, rangaistukset ja tuplabogit.',
    commonErrors: [
      'Gimme-asetus liian anteliaaksi (esim. 3 m) – tulos ei ole vertailukelpoinen.',
      'Mulligeneita "koska on vain sim".',
      'Ei rutiinia – kierros muuttuu rangeksi.',
      'Asetukset vaihtelevat joka kerta (tuuli, viheriön nopeus).',
    ],
    progression: 'Vaikeampi kenttä tai takatiit. Pelaa samalla kentällä 4–6 viikon välein ja vertaa.',
    regression: '9 reikää, keltaiset tiit.',
    alternatives: ['worst-ball-game', 'course-strategy-plan'],
    equipment: ['club', 'balls', 'simulator', 'putter'],
    locations: ['sim'],
    animation: 'walk',
    deep: `## Talvikauden tuloksenteko
Suomen talvella simulaattori on ainoa paikka pelata kierroksia. Jos sitä käytetään vain lyöntien hakkaamiseen, tuloksentekotaito (strategia, rutiini, keskittyminen 4 tunnin ajan) heikkenee talven aikana.

## Vakioasetukset
- Sama kenttä vertailukierroksille (esim. 1 kenttä per kuukausi).
- Gimme-raja: 1 m (tai 0 ja puttaa kaikki).
- Tuuli: pois tai vakio.
- Viheriön nopeus: keskinopea.

## Rakenne
1. Lämmittely 15 min.
2. Pelisuunnitelma (course-strategy-plan).
3. Kierros: täysi rutiini, ei mulligeneita.
4. Kirjaa: tulos, väylät, GIR, rangaistukset, tuplabogit, putit.

## Rajoitteet
Simulaattorin lähipeli ja puttaus eivät vastaa todellisuutta. Arvioi lähipeli- ja puttaustilastot varauksella, ja keskity pitkän pelin päätöksentekoon ja rutiiniin.

## Hyöty
Kierroksen jälkeen näet, mitkä mailat hajosivat ja missä menetettiin lyöntejä – tämä ohjaa seuraavan viikon harjoittelua.`,
    evidence: 'asiantuntija',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
      'Rotella, B. (1995). Golf Is Not a Game of Perfect. Simon & Schuster.',
    ],
    tags: ['strategia', 'simulaattori', 'talvi', 'kierros'],
    searchQuery: 'golf simulator round practice scoring',
  },
  {
    id: 'practice-round-formats',
    name: 'Harjoituskierrosformaatit',
    category: 'strategy',
    track: 'strategy',
    phase: 7,
    goal: 'Käyttää harjoituskierrosta tarkoituksellisesti: yksi teema per kierros.',
    cues: [
      'Valitse yksi teema ennen kierrosta.',
      'Kirjaa teeman mittari jokaisella reiällä.',
      'Tulos on toissijainen – teema ensin.',
    ],
    dose: { durationMin: 120, reps: '9 reikää' },
    intensity: 2,
    metric: {
      label: 'Teeman mittari kirjattu / 9',
      type: 'count',
      unit: '/9',
      target: '9/9',
      targetValue: 9,
    },
    successCriteria: 'Teeman mittari kirjattu jokaiselta reiältä ja kierroksen jälkeen kirjoitettu yksi havainto ja yksi harjoitustehtävä.',
    commonErrors: [
      'Ei teemaa – kierros muuttuu tavalliseksi peliksi.',
      'Liian monta teemaa yhtä aikaa.',
    ],
    progression: 'Vaihda teemaa viikoittain; yhdistä teemoja vasta, kun kukin on hallussa.',
    regression: 'Yksi teema 3 reiällä.',
    alternatives: ['worst-ball-game', 'two-ball-game'],
    equipment: ['club', 'balls'],
    locations: ['course'],
    animation: 'walk',
    deep: `## Teemakierroksia
- **Lähipelikierros:** jokaiselta reiältä heitä pallo viheriön ympärille ja tee up-and-down. Mittari: up-and-down %.
- **Yhden mailan tiikierros:** vain 3-puu tai hybridi tiiltä. Mittari: väylällä %.
- **Lippu vs. keskikohta:** kaksi lähestymistä joka reiällä, toinen lippuun ja toinen viheriön keskelle. Mittari: keskimääräinen etäisyys ja missattu viheriö.
- **Rutiinikierros:** jokainen lyönti täydellä rutiinilla. Mittari: rutiini noudatettu %.
- **Pisteytetty puttaus:** jokainen putti kirjataan etäisyyksineen. Mittari: putit per kierros ja 3-putit.

## Miksi teema
Harjoituskierros ilman teemaa on pelkkä kierros. Teema antaa harjoitukselle tarkoituksen ja mittarin. Tämä on sopusoinnussa tarkoituksellisen harjoittelun (deliberate practice) periaatteiden kanssa: selkeä tavoite, palaute ja keskittyminen.

## Kesä
Arki-iltojen 9 reikää ovat ihanteellisia teemakierroksille.`,
    evidence: 'asiantuntija',
    sources: [
      'Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). The role of deliberate practice in the acquisition of expert performance. Psychological Review, 100(3), 363–406.',
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
    ],
    tags: ['strategia', 'harjoituskierros', 'teema'],
    searchQuery: 'golf practice round formats on course practice',
  },
  {
    id: 'two-ball-game',
    name: 'Kahden pallon peli: konservatiivinen vs. aggressiivinen',
    category: 'strategy',
    track: 'strategy',
    phase: 8,
    goal: 'Vertailla kahta strategiaa samalla reiällä ja oppia, kumpi tuottaa paremman tuloksen.',
    cues: [
      'Pallo A: turvallinen kohde. Pallo B: aggressiivinen.',
      'Pelaa molemmat reikään asti.',
      'Kirjaa erotus reiäittäin.',
    ],
    dose: { durationMin: 150, reps: '9 reikää, 2 palloa' },
    intensity: 2,
    metric: {
      label: 'Reikiä, joilla konservatiivinen voitti',
      type: 'count',
      unit: '/9',
      target: '5/9 (oma vertailu)',
      targetValue: 5,
    },
    successCriteria: 'Molemmat pallot pelattu 9 reiällä ja kirjattu reiäkohtainen erotus. Havainto: millaisilla reiillä aggressiivinen kannattaa?',
    commonErrors: [
      'Pallon B "aggressiivisuus" valitaan epärealistisesti.',
      'Toista palloa pelataan huolimattomasti.',
    ],
    progression: 'Vertaile useamman kierroksen aikana ja päivitä pelisuunnitelma (course-strategy-plan).',
    regression: 'Vertaa vain tiilyöntejä (draiveri vs. hybridi).',
    alternatives: ['worst-ball-game', 'practice-round-formats'],
    equipment: ['club', 'balls'],
    locations: ['course', 'sim'],
    animation: 'walk',
    deep: `## Oma data
Broadien analyysit perustuvat suureen aineistoon, mutta oma pelisi on oma jakaumansa. Kahden pallon peli tuottaa henkilökohtaista dataa siitä, milloin riski kannattaa.

## Tyypilliset havainnot
- Aggressiivinen tiilyönti (draiveri) kannattaa usein, kun rangaistukset ovat kaukana.
- Lippuun tähtääminen kannattaa harvoin, kun lippu on reunalla ja reunan takana on este.
- Lähipelissä rullaava valinta voittaa usein korkean.

## Kirjanpito
Kirjaa reiäittäin: tilanne, A-tulos, B-tulos. 5–10 kierroksen jälkeen syntyy henkilökohtainen "kannattaako?" -taulukko.

## Talvi
Simulaattori on tähän erinomainen: lyö kaksi palloa samasta paikasta ja vertaa.

## Psykologia
Kahden pallon peli opettaa myös hyväksymään sen, että hyvä päätös voi tuottaa huonon lopputuloksen – ja päinvastoin. Päätösten laatua arvioidaan pitkällä aikavälillä.`,
    evidence: 'asiantuntija',
    sources: [
      'Broadie, M. (2014). Every Shot Counts. Gotham Books.',
    ],
    tags: ['strategia', 'riskit', 'peli', 'data'],
    searchQuery: 'golf two ball practice strategy conservative aggressive',
  },
];

// ---------------------------------------------------------------------------
// HENKINEN PELI
// ---------------------------------------------------------------------------
const MENTAL_DRILLS: Drill[] = [
  {
    id: 'pre-shot-routine',
    name: 'Lyöntiä edeltävä rutiini: ajattele – sitoudu – lyö',
    category: 'mental',
    track: 'mental',
    phase: 1,
    goal: 'Rakentaa vakiokestoinen rutiini, jossa päätökset tehdään ennen palloon astumista.',
    cues: [
      'Päätösalue: etäisyys, maila, kohde, lyönnin muoto.',
      'Viiva maassa: sen yli astuessa vain kohde.',
      'Yksi harjoitusliike, katse kohteeseen, lyö.',
    ],
    feel: 'Päätös on tehty – nyt vain pelaan.',
    dose: { durationMin: 20, reps: '20 lyöntiä täydellä rutiinilla', balls: 20 },
    intensity: 2,
    metric: {
      label: 'Rutiinin kesto (keskihajonta)',
      type: 'time',
      unit: 's',
      target: '≤ 3 s vaihtelu',
      targetValue: 3,
      higherIsBetter: false,
    },
    successCriteria: 'Rutiinin kesto palloon astumisesta lyöntiin vaihtelee enintään ±3 s 20 lyönnin aikana (mittaa puhelimella tai kaverilla).',
    commonErrors: [
      'Päätöksiä muutetaan osoitteessa – epäröinti.',
      'Rutiini venyy paineessa (lisää vilkaisuja, harjoitusliikkeitä).',
      'Teknisiä ajatuksia osoitteessa.',
    ],
    progression: 'Käytä rutiinia kaikissa lyönneissä myös harjoituksessa, ja mittaa kesto kierroksella.',
    regression: 'Aloita vain putteihin.',
    nextId: 'post-shot-routine',
    alternatives: ['one-thought-rule', 'external-focus-target'],
    equipment: ['club', 'balls'],
    locations: ['course', 'sim', 'green', 'shortgame-area'],
    animation: 'address',
    deep: `## Kaksi aluetta
Ajatus on peräisin Pia Nilssonin ja Lynn Marriottin valmennuksesta (Every Shot Must Have a Purpose, 2005): lyönti jaetaan **ajattelualueeseen** ja **pelialueeseen**. Kuvataan se tässä omin sanoin:
- **Ajattelualue (pallon takana):** analysoi – etäisyys, tuuli, makuu, maila, kohde, lyönnin muoto. Tee päätös.
- **Raja:** kuviteltu viiva maassa. Kun astut sen yli, päätös on lukittu.
- **Pelialue (pallon luona):** vain kohde ja tuntuma. Ei analyysia, ei teknisiä ajatuksia.

Jos epäilys tulee pelialueella, astu takaisin ajattelualueelle ja aloita alusta.

## Tutkimus
Rutiinien hyödyistä on kohtuullista näyttöä (Cotterill 2010): ne vähentävät häiriötekijöitä ja auttavat ylläpitämään keskittymistä ja vakaata suoritustilaa. Vakiokestoisuus on hyödyllisempi kuin rutiinin yksittäiset osat.

## Rakenne (esimerkki)
1. Tiedot ja päätös (10–20 s).
2. Harjoitusliike tuntumaan, katse kohteessa.
3. Asetu: lava ensin, sitten jalat.
4. Katse kohteeseen 1–2 kertaa, pitkä uloshengitys.
5. Lyö 2–3 s sisällä viimeisestä katseesta.`,
    evidence: 'tutkimus',
    sources: [
      'Cotterill, S. T. (2010). Pre-performance routines in sport: current understanding and future directions. International Review of Sport and Exercise Psychology, 3(2), 132–153.',
      'Nilsson, P., & Marriott, L. (2005). Every Shot Must Have a Purpose. Gotham Books.',
      'Rotella, B. (1995). Golf Is Not a Game of Perfect. Simon & Schuster.',
    ],
    tags: ['henkinen', 'rutiini', 'keskittyminen'],
    searchQuery: 'golf pre shot routine think box play box',
  },
  {
    id: 'post-shot-routine',
    name: 'Lyönnin jälkeinen rutiini: tunne – arvioi – nollaa',
    category: 'mental',
    track: 'mental',
    phase: 2,
    goal: 'Käsitellä jokainen lyönti hallitusti, jotta edellinen ei vaikuta seuraavaan.',
    cues: [
      'Tunnetila: salli reaktio 5 sekuntia.',
      'Arvio: yksi asia – päätös, toteutus vai sattuma?',
      'Nollaus: pitkä uloshengitys, katse kauas.',
    ],
    dose: { durationMin: 10, reps: 'jokainen lyönti kierroksella' },
    intensity: 1,
    metric: {
      label: 'Rutiini tehty (% lyönneistä)',
      type: 'percent',
      unit: '%',
      target: '≥ 80 %',
      targetValue: 80,
    },
    successCriteria: 'Lyönnin jälkeinen rutiini tehty vähintään 80 %:ssa kierroksen lyönneistä (kirjaa reikäkohtaisesti merkinnällä).',
    commonErrors: [
      'Huonoa lyöntiä vatvotaan seuraavalle tiille asti.',
      'Hyvää lyöntiä ei vahvisteta – vain virheet jäävät mieleen.',
      'Tekninen analyysi kesken kierroksen.',
    ],
    progression: 'Lisää hyviin lyönteihin tietoinen "tallennus" (katso pallon lentoa ja muista tuntuma).',
    regression: 'Vain nollaus (uloshengitys + katse kauas) huonon lyönnin jälkeen.',
    nextId: 'breathing-long-exhale',
    alternatives: ['mistake-reset'],
    equipment: ['none'],
    locations: ['course', 'sim', 'green'],
    animation: 'breathing',
    deep: `## Kolme vaihetta
1. **Tunnetila (≤ 5 s):** reaktio on luonnollinen. Sen tukahduttaminen vie enemmän energiaa kuin sen salliminen hetkeksi.
2. **Arvio (yksi lause):** oliko virhe päätöksessä (väärä maila/kohde), toteutuksessa (sitoutuminen, rutiini) vai sattumaa (hyvä lyönti, huono pomppu)? Ei teknistä analyysia.
3. **Nollaus:** pitkä uloshengitys, katse kauas maisemaan, siirry seuraavaan. Kävely seuraavalle lyönnille on "vapaa-aikaa".

## Hyvät lyönnit
Rotella ja Nilsson & Marriott korostavat hyvien lyöntien tietoista tallentamista: katso pallon lentoa loppuun ja muista tuntuma. Muisti on luonnostaan virhepainotteinen.

## Miksi
Tunnereaktiot ja negatiivinen ajattelu edellisestä lyönnistä kuormittavat työmuistia. Beilockin tutkimuksissa työmuistin kuormitus liittyi suorituksen heikkenemiseen paineessa. Lyönnin jälkeinen rutiini vapauttaa työmuistin seuraavaa lyöntiä varten.`,
    evidence: 'asiantuntija',
    sources: [
      'Rotella, B. (1995). Golf Is Not a Game of Perfect. Simon & Schuster.',
      'Nilsson, P., & Marriott, L. (2005). Every Shot Must Have a Purpose. Gotham Books.',
      'Beilock, S. (2010). Choke: What the Secrets of the Brain Reveal About Getting It Right When You Have To. Free Press.',
    ],
    tags: ['henkinen', 'rutiini', 'tunteet', 'nollaus'],
    searchQuery: 'golf post shot routine emotional reset',
  },
  {
    id: 'breathing-long-exhale',
    name: 'Hengitys: pidennetty uloshengitys',
    category: 'mental',
    track: 'mental',
    phase: 3,
    goal: 'Laskea vireystilaa ja lihasjännitystä ennen lyöntiä tai paineen hetkellä.',
    cues: [
      'Sisään nenän kautta 4 s.',
      'Ulos suun kautta 6–8 s.',
      'Hartiat laskeutuvat uloshengityksellä.',
    ],
    dose: { durationMin: 5, sets: 1, reps: '6 hengitystä (≈ 1 min) × 5', workSec: 60 },
    intensity: 1,
    metric: {
      label: 'Hengityksiä minuutissa',
      type: 'number',
      unit: '/min',
      target: '≈ 6',
      targetValue: 6,
      higherIsBetter: false,
    },
    successCriteria: 'Pystyt hengittämään rauhallisesti noin 6 hengitystä minuutissa 3 minuutin ajan. Kierroksella yksi pidennetty uloshengitys ennen jokaista lyöntiä.',
    commonErrors: [
      'Liian syvä sisäänhengitys – huimaus.',
      'Hengitys tehdään hätäisesti juuri ennen lyöntiä.',
      'Harjoitellaan vain kentällä – taito ei ole valmis paineeseen.',
    ],
    progression: 'Yhdistä hengitys rutiiniin: yksi pidennetty uloshengitys aina ennen viimeistä katsetta kohteeseen.',
    regression: 'Sisään 3 s, ulos 5 s.',
    nextId: 'external-focus-target',
    alternatives: ['post-shot-routine'],
    equipment: ['none'],
    locations: ['home', 'course', 'sim', 'green'],
    animation: 'breathing',
    deep: `## Fysiologia
Hidas hengitys, jossa uloshengitys on sisäänhengitystä pidempi, aktivoi parasympaattista hermostoa ja liittyy sydämen sykevälivaihtelun kasvuun. Zaccaro ym. (2018) kokosivat systemaattisessa katsauksessa näyttöä siitä, että hidas hengitys (noin 6 hengitystä/min) liittyy rauhallisempaan vireystilaan ja parempaan tunteiden säätelyyn.

## Golfissa
- Lyönnin edellä: yksi pidennetty uloshengitys laskee olkapäiden ja käsivarsien jännitystä. Tämä tukee rentoa, yhtenäistä liikettä.
- Huonon lyönnin jälkeen: 2–3 pitkää uloshengitystä osana nollausta.
- Paineessa (1. tii, viimeinen putti): 3–6 rauhallista hengitystä ennen rutiinia.

## Harjoittelu
Taito pitää rakentaa ennen kuin sitä tarvitaan. Harjoittele kotona 5 min päivässä, esim. iltaisin. Talvi on hyvä aika rakentaa tämä taito.

## Huomio
Hengitysharjoitukset ovat turvallisia, mutta jos koet huimausta, palaa normaaliin hengitykseen.`,
    evidence: 'tutkimus',
    sources: [
      'Zaccaro, A., Piarulli, A., Laurino, M., ym. (2018). How breath-control can change your life: a systematic review on psycho-physiological correlates of slow breathing. Frontiers in Human Neuroscience, 12, 353.',
    ],
    safety: 'Lopeta, jos tunnet huimausta. Älä pidätä hengitystä pitkään.',
    tags: ['henkinen', 'hengitys', 'vireystila', 'talvi', 'koti'],
    searchQuery: 'golf breathing technique pressure long exhale',
  },
  {
    id: 'external-focus-target',
    name: 'Ulkoinen fokus: kohde, ei keho',
    category: 'mental',
    track: 'mental',
    phase: 4,
    goal: 'Siirtää huomio lyönnin aikana ulkoiseen kohteeseen tai pallon lentoon.',
    cues: [
      'Valitse pieni, tarkka kohde.',
      'Lyönnin aikana ajattele pallon lentoa tai kohdetta.',
      'Kehoajatukset jätetään harjoitusliikkeeseen.',
    ],
    dose: { durationMin: 20, sets: 2, reps: '10 lyöntiä', balls: 20 },
    intensity: 2,
    metric: {
      label: 'Lyöntejä ulkoisella fokuksella / 10',
      type: 'count',
      unit: '/10',
      target: '8/10',
      targetValue: 8,
    },
    successCriteria: 'Vähintään 8/10 lyönnistä pelaaja raportoi huomion olleen kohteessa tai pallon lennossa (rehellinen itsearvio heti lyönnin jälkeen).',
    commonErrors: [
      'Kohde on liian laaja ("väylä") – huomio karkaa.',
      'Svingiajatus hiipii takaisin osoitteessa.',
      'Ulkoinen fokus ymmärretään "älä ajattele mitään" -ohjeeksi.',
    ],
    progression: 'Vertaa sarjoja: 10 lyöntiä sisäisellä ja 10 ulkoisella fokuksella, ja kirjaa tulos (esim. etäisyys kohteesta).',
    regression: 'Aloita puteilla ja chipeillä.',
    nextId: 'one-thought-rule',
    alternatives: ['pre-shot-routine', 'putt-eyes-target'],
    equipment: ['club', 'balls'],
    locations: ['course', 'sim', 'green', 'shortgame-area'],
    animation: 'address',
    deep: `## Tutkimusnäyttö
Gabriele Wulfin tutkimusryhmän laaja kirjallisuus (katsaus 2013) osoittaa, että huomion kohdistaminen liikkeen vaikutukseen ympäristössä (ulkoinen fokus) tuottaa yleensä paremman suorituksen ja oppimisen kuin huomio omiin kehonosiin (sisäinen fokus). Golfissa Wulf & Su (2007) havaitsivat tämän sekä aloittelijoilla että taitavilla pelaajilla.

## Selitys
Constrained action -hypoteesin mukaan sisäinen fokus häiritsee automaattisia liikeprosesseja; ulkoinen fokus antaa liikkeen järjestyä itsestään.

## Käytännössä
- **Kohde:** pieni ja tarkka – puun latva, lipun vasen reuna, ruohotuppo viheriöllä.
- **Lentorata:** mielikuva pallon lennosta.
- **Mailan tai pallon liike:** "maila liukuu nurmen läpi" on ulkoinen, "ranteet pysyvät" on sisäinen.

## Svingifilosofia
Vähän tietoista kontrollia ja maila, joka kiihtyy vapaasti, sopivat ulkoiseen fokukseen hyvin. Kehollisia hypoteeseja (esim. kyynärpään suunta) testataan harjoituksessa, ei pelatessa.`,
    evidence: 'tutkimus',
    sources: [
      'Wulf, G. (2013). Attentional focus and motor learning: a review of 15 years. International Review of Sport and Exercise Psychology, 6(1), 77–104.',
      'Wulf, G., & Su, J. (2007). An external focus of attention enhances golf shot accuracy in beginners and experts. Research Quarterly for Exercise and Sport, 78(4), 384–389.',
    ],
    tags: ['henkinen', 'ulkoinen fokus', 'keskittyminen'],
    searchQuery: 'external focus of attention golf',
  },
  {
    id: 'one-thought-rule',
    name: '"Yksi ajatus" -sääntö',
    category: 'mental',
    track: 'mental',
    phase: 5,
    goal: 'Rajata lyönnin aikainen ajattelu yhteen, mieluiten ulkoiseen tai tuntumaa kuvaavaan ajatukseen.',
    cues: [
      'Yksi ajatus per lyönti – ei listaa.',
      'Kierroksella sama ajatus koko päivän.',
      'Mieluummin tuntuma tai kohde kuin mekaniikka.',
    ],
    dose: { durationMin: 15, reps: '20 lyöntiä', balls: 20 },
    intensity: 2,
    metric: {
      label: 'Lyöntejä vain yhdellä ajatuksella / 20',
      type: 'count',
      unit: '/20',
      target: '18/20',
      targetValue: 18,
    },
    successCriteria: 'Vähintään 18/20 lyönnistä pelaaja raportoi vain yhden ajatuksen lyönnin aikana.',
    commonErrors: [
      'Ajatuksia kertyy: "pää alas, paino vasemmalle, kädet edelle".',
      'Ajatusta vaihdetaan jokaisen huonon lyönnin jälkeen.',
      'Valitaan mekaaninen ajatus, joka lisää jännitystä.',
    ],
    progression: 'Kokeile kierrosta, jolla ainoa ajatus on kohde.',
    regression: 'Kaksi ajatusta: yksi asetuksessa, yksi lyönnissä.',
    nextId: 'play-mode-vs-train-mode',
    alternatives: ['external-focus-target'],
    equipment: ['club', 'balls'],
    locations: ['course', 'sim', 'shortgame-area'],
    animation: 'address',
    deep: `## Miksi yksi
Työmuistin kapasiteetti on rajallinen. Useat samanaikaiset tekniset ajatukset kuormittavat sitä ja siirtävät huomion sisäiseen fokukseen. Masters (1992) osoitti golfputtauksen kokeessa, että eksplisiittisellä (sääntöpohjaisella) tiedolla opitut taidot hajosivat paineessa helpommin kuin implisiittisesti opitut.

## Millainen ajatus
- **Paras:** kohde tai pallon lento ("lipun vasen reuna", "matala lento").
- **Hyvä:** tuntuma tai rytmi ("tasainen", "kädet yhtenä").
- **Varovaisesti:** mekaaninen ajatus – vain harjoituksessa tai jos se toimii luotettavasti.

## Svingifilosofia
Hoganin kompaktin, yhtenäisen liikkeen ajatus toimii hyvin yhtenä tuntumana: "yksi yksikkö" tai "vartalo vie". Henkilökohtaiset hypoteesit (esim. tennislyönti-mielikuva) voivat olla hyviä yhden ajatuksen kandidaatteja, mutta niiden toimivuus testataan harjoituksessa ennen kenttää.

## Kierroksella
Valitse päivän ajatus lämmittelyssä. Älä vaihda sitä kesken kierroksen.`,
    evidence: 'tutkimus',
    sources: [
      'Masters, R. S. W. (1992). Knowledge, knerves and know-how: The role of explicit versus implicit knowledge in the breakdown of a complex motor skill under pressure. British Journal of Psychology, 83(3), 343–358.',
      'Wulf, G. (2013). Attentional focus and motor learning: a review of 15 years. International Review of Sport and Exercise Psychology, 6(1), 77–104.',
    ],
    tags: ['henkinen', 'swing thought', 'keskittyminen'],
    searchQuery: 'one swing thought golf mental game',
  },
  {
    id: 'play-mode-vs-train-mode',
    name: 'Pelaava tila vs. tekninen tila',
    category: 'mental',
    track: 'mental',
    phase: 6,
    goal: 'Erottaa harjoituksen tekninen tila ja pelaamisen vaistonvarainen tila – ja vaihtaa niiden välillä tarkoituksella.',
    cues: [
      'Harjoituksen lopuksi 15 palloa pelaavassa tilassa.',
      'Pelaavassa tilassa: kohde, rutiini, ei teknisiä ajatuksia.',
      'Kentällä aina pelaava tila.',
    ],
    dose: { durationMin: 20, reps: '15 palloa pelaavassa tilassa', balls: 15 },
    intensity: 2,
    metric: {
      label: 'Harjoituskertoja, joissa pelaava osio tehty / vko',
      type: 'count',
      unit: '/vko',
      target: '≥ 3',
      targetValue: 3,
    },
    successCriteria: 'Vähintään kolmella harjoituskerralla viikossa viimeiset 15 palloa lyöty pelaavassa tilassa (eri mailat, eri kohteet, täysi rutiini).',
    commonErrors: [
      'Koko harjoitus tehdään teknisessä tilassa – kentällä tekniikka seuraa mukana.',
      'Pelaavaa tilaa harjoitellaan vasta kentällä.',
      'Pelaavassa tilassa korjataan "vain yksi juttu".',
    ],
    progression: 'Pelaavan tilan osuus kasvaa kauden lähestyessä (esim. 20 % → 50 % harjoituksesta keväällä).',
    regression: '5 viimeistä palloa pelaavassa tilassa.',
    nextId: 'self-talk-script',
    alternatives: ['score-without-perfect-swing', 'one-thought-rule'],
    equipment: ['club', 'balls'],
    locations: ['sim', 'shortgame-area', 'course'],
    animation: 'address',
    deep: `## Kaksi tilaa
- **Tekninen tila:** tietoinen huomio liikkeeseen, toistot, palaute, video. Tarpeen uuden liikkeen rakentamiseen ja hypoteesien testaamiseen.
- **Pelaava tila:** huomio kohteessa, yksi pallo kerrallaan, täysi rutiini, ei teknistä analyysia.

## Tutkimus
Beilockin ja Mastersin tutkimukset osoittavat, että taitavilla pelaajilla tietoinen liikkeen tarkkailu heikentää suoritusta, erityisesti paineessa. Toisaalta oppimisvaiheessa tietoinen huomio on usein tarpeen. Ratkaisu on erottaa tilat ajallisesti ja harjoitella siirtymistä.

## Rakenne harjoituksessa
1. Lämmittely.
2. Tekninen osio (60–70 %).
3. **Siirtymä:** pieni tauko, hengitys, päätös "nyt pelaan".
4. Pelaava osio (30–40 %): eri mailat, eri kohteet, rutiini, ei uusintoja.

## Talvi vs. kesä
Talvella teknisen tilan osuus voi olla suurempi; maalis–huhtikuussa pelaavan tilan osuutta kasvatetaan, jotta kauden alku ei ala "mekaanisena".`,
    evidence: 'tutkimus',
    sources: [
      'Beilock, S. L., & Carr, T. H. (2001). On the fragility of skilled performance: What governs choking under pressure? Journal of Experimental Psychology: General, 130(4), 701–725.',
      'Masters, R. S. W. (1992). Knowledge, knerves and know-how. British Journal of Psychology, 83(3), 343–358.',
      'Rotella, B. (1995). Golf Is Not a Game of Perfect. Simon & Schuster.',
    ],
    tags: ['henkinen', 'pelaava tila', 'harjoittelu', 'siirtovaikutus'],
    searchQuery: 'golf training mode vs playing mode practice',
  },
  {
    id: 'self-talk-script',
    name: 'Itsepuhe: oma käsikirjoitus',
    category: 'mental',
    track: 'mental',
    phase: 7,
    goal: 'Korvata kriittinen itsepuhe lyhyillä, ohjaavilla ja rauhoittavilla lauseilla.',
    cues: [
      'Kirjoita 3 lausetta: ohjaava, rauhoittava, palauttava.',
      'Lyhyt, preesens, myönteinen tai neutraali.',
      'Sano ääneen tai mielessä joka kerta samoin.',
    ],
    dose: { durationMin: 15, reps: '3 lausetta + harjoitus 20 lyöntiin' },
    intensity: 1,
    metric: {
      label: 'Negatiivisia itsepuheita / kierros',
      type: 'count',
      unit: 'kpl',
      target: '≤ 3',
      targetValue: 3,
      higherIsBetter: false,
    },
    successCriteria: 'Kolme omaa lausetta kirjoitettu ja käytössä; kierroksella kirjatut negatiiviset itsepuheet enintään 3.',
    commonErrors: [
      'Lauseet ovat liian pitkiä tai abstrakteja.',
      'Käytetään kieltomuotoja ("älä lyö oikealle").',
      'Lauseet keksitään vasta kentällä.',
    ],
    progression: 'Lisää paineeseen oma lause (esim. 1. tii, viimeinen putti).',
    regression: 'Yksi lause: palauttava lause huonon lyönnin jälkeen.',
    nextId: 'mistake-reset',
    alternatives: ['post-shot-routine'],
    equipment: ['none'],
    locations: ['home', 'course', 'sim'],
    animation: 'breathing',
    deep: `## Tutkimus
Hatzigeorgiadis ym. (2011) meta-analyysissä havaitsivat, että itsepuheen strategioilla on myönteinen vaikutus urheilusuoritukseen. Ohjaava itsepuhe (esim. tekninen tai kohteeseen ohjaava) näytti toimivan erityisesti tarkkuustehtävissä ja motivoiva itsepuhe voima- ja kestävyystehtävissä.

## Kolme lausetta
- **Ohjaava (lyönnin edellä):** esim. "Kohde ja tasainen", "Yksi yksikkö".
- **Rauhoittava (paineessa):** esim. "Hengitä ja pelaa", "Olen valmis tähän".
- **Palauttava (virheen jälkeen):** esim. "Seuraava lyönti", "Hyvä päätös, tulos sattui".

## Periaatteita
- Lyhyt: 2–4 sanaa.
- Ei kieltomuotoja: aivot käsittelevät kiellon kohteen ("älä vettä" → vesi).
- Henkilökohtainen: oma sanasto toimii paremmin kuin lainattu.

## Harjoittelu
Kirjoita lauseet kotona, käytä niitä harjoituksessa (esim. pelaavan tilan osiossa) ja vasta sitten kentällä. Talvella simulaattorikierros on hyvä testipaikka.`,
    evidence: 'tutkimus',
    sources: [
      'Hatzigeorgiadis, A., Zourbanos, N., Galanis, E., & Theodorakis, Y. (2011). Self-talk and sports performance: A meta-analysis. Perspectives on Psychological Science, 6(4), 348–356.',
      'Rotella, B. (1995). Golf Is Not a Game of Perfect. Simon & Schuster.',
    ],
    tags: ['henkinen', 'itsepuhe', 'talvi', 'koti'],
    searchQuery: 'golf self talk mental game',
  },
  {
    id: 'mistake-reset',
    name: 'Epäonnistumisen käsittely: virheloki ja nollaus',
    category: 'mental',
    track: 'mental',
    phase: 8,
    goal: 'Estää yhden huonon lyönnin tai reiän muuttuminen huonojen reikien ketjuksi.',
    cues: [
      'Huono reikä: kirjaa kortille yksi sana ja jätä se sinne.',
      'Kävely seuraavalle tiille: hengitys ja katse kauas.',
      'Seuraava tii: pelisuunnitelma uudelleen, rutiini täyteen.',
    ],
    dose: { durationMin: 10, reps: 'jokainen tupla-bogi tai huonompi' },
    intensity: 2,
    metric: {
      label: 'Peräkkäisiä huonoja reikiä (tupla+) / kierros',
      type: 'count',
      unit: 'ketjua',
      target: '0',
      targetValue: 0,
      higherIsBetter: false,
    },
    successCriteria: 'Kierroksella ei yhtään ketjua, jossa tuplabogia tai huonompaa seuraa heti toinen tuplabogi tai huonompi.',
    commonErrors: [
      'Virhettä yritetään "korjata" seuraavalla reiällä riskeillä.',
      'Huono reikä analysoidaan teknisesti kesken kierroksen.',
      'Itsekritiikki kasvaa reikä reiältä.',
    ],
    progression: 'Kierroksen jälkeen: kirjaa virheloki (päätös, toteutus, sattuma) ja tee yksi harjoitustehtävä.',
    regression: 'Keskity vain siihen, että seuraavan reiän tiilyönti tehdään täydellä rutiinilla.',
    alternatives: ['post-shot-routine', 'post-mistake-decision'],
    equipment: ['none'],
    locations: ['course', 'sim'],
    animation: 'walk',
    deep: `## Ketjureaktio
Harrastajan kierroksen tulos romahtaa usein 2–4 reiän jaksoissa: yksi huono reikä → turhautuminen → riskit tai kireys → seuraava huono reikä. Ketjun katkaiseminen on usein arvokkaampaa kuin yksittäisen virheen estäminen.

## Kolmivaiheinen nollaus
1. **Kirjaa ja jätä:** kirjoita kortille yksi sana (esim. "päätös", "kireys", "pomppu"). Tämä siirtää ajatuksen paperille ja vapauttaa mielen.
2. **Kävely = palautuminen:** hengitys, katse kauas, puhu jostain muusta.
3. **Uusi alku:** seuraavalla tiillä katso pelisuunnitelma uudelleen ja tee täysi rutiini. Ensimmäinen lyönti on "uusi kierros".

## Psykologinen tausta
Rotella korostaa hyväksyntää: virheet kuuluvat golfiin, ja niiden hyväksyminen on edellytys sille, että seuraava lyönti tehdään vapaasti. Kirjaaminen ja kognitiivinen uudelleenarviointi ovat yleisiä urheilupsykologian menetelmiä tunteiden säätelyyn.

## Kierroksen jälkeen
Virheloki: mitkä virheet olivat päätöksiä, mitkä toteutusta, mitkä sattumaa? Vain toteutusvirheet viedään tekniseen harjoitteluun.`,
    evidence: 'asiantuntija',
    sources: [
      'Rotella, B. (1995). Golf Is Not a Game of Perfect. Simon & Schuster.',
      'Nilsson, P., & Marriott, L. (2005). Every Shot Must Have a Purpose. Gotham Books.',
    ],
    tags: ['henkinen', 'virheet', 'nollaus', 'tunteiden säätely'],
    searchQuery: 'golf how to recover after bad hole mental',
  },
  {
    id: 'pressure-simulation',
    name: 'Kilpailujännityksen simulointi seuraamuksilla',
    category: 'mental',
    track: 'mental',
    phase: 9,
    goal: 'Harjoitella paineessa: luoda harjoitukseen kilpailunomainen jännitys seuraamuksilla.',
    cues: [
      'Sovi tavoite ja seuraamus ennen aloitusta.',
      'Yksi pallo, ei uusintoja.',
      'Huomaa jännitys – rutiini ja hengitys silti samat.',
    ],
    dose: { durationMin: 30, reps: '3 testiä (wedge, chip, putti)' },
    intensity: 4,
    intensityNote: 'Tarkoituksellinen jännitys – seuraamuksen on tunnuttava.',
    metric: {
      label: 'Läpäistyjä testejä / 3',
      type: 'count',
      unit: '/3',
      target: '2/3',
      targetValue: 2,
    },
    successCriteria: 'Kolme testiä (esim. 5 wedgeä 6 m sisään 3/5, 5 chippiä 2 m sisään 3/5, 5 puttia 1,5 m 5/5). Vähintään 2/3 läpäisty.',
    commonErrors: [
      'Seuraamus on merkityksetön – ei painetta.',
      'Testi uusitaan, jos se epäonnistuu – paine katoaa.',
      'Rutiini muuttuu paineessa (nopeutuu).',
    ],
    progression: 'Kasvata painetta: kaveri tai valmentaja katsoo, tulokset julkisia, testit kierroksen loppuun.',
    regression: 'Helpommat tavoitteet, pienempi seuraamus.',
    alternatives: ['pressure-putting-game', 'shortgame-up-and-down'],
    equipment: ['club', 'putter', 'balls'],
    locations: ['shortgame-area', 'green', 'sim'],
    animation: 'breathing',
    deep: `## Tutkimuspohja
Oudejans & Pijpers (2009, 2010) osoittivat, että harjoittelu lievässä ahdistuksessa (esim. seuraamuksilla tai arvioinnilla) suojaa suorituksen romahtamiselta myöhemmin korkeammassa paineessa. Ilman painetta tehty harjoittelu ei valmista paineeseen yhtä hyvin.

## Paineen lähteet
- **Seuraamus:** fyysinen (punnerrukset), ajallinen (alusta), aineellinen (pienet panokset).
- **Arviointi:** joku katsoo, tulos kirjataan ja jaetaan.
- **Merkitys:** viimeinen lyönti ratkaisee harjoituksen tuloksen.

## Mitä harjoitella paineessa
- Rutiinin vakiokestoisuus.
- Pidennetty uloshengitys.
- Ulkoinen fokus: kohde, ei keho.
- Itsepuhe: rauhoittava lause.

## Huomio
Paineen ei tarvitse olla suurta. Lievä, toistuva paine riittää. Liian suuri paine liian aikaisin voi heikentää itseluottamusta. Säädä vaikeus niin, että onnistumisprosentti on noin 50–70 %.`,
    evidence: 'tutkimus',
    sources: [
      'Oudejans, R. R. D., & Pijpers, J. R. (2009). Training with anxiety has a positive effect on expert perceptual–motor performance under pressure. Quarterly Journal of Experimental Psychology, 62(8), 1631–1647.',
      'Oudejans, R. R. D., & Pijpers, J. R. (2010). Training with mild anxiety may prevent choking under higher levels of anxiety. Psychology of Sport and Exercise, 11(1), 44–50.',
      'Beilock, S. (2010). Choke. Free Press.',
    ],
    tags: ['henkinen', 'paine', 'kilpailu', 'seuraamus'],
    searchQuery: 'golf practice under pressure consequences drill',
  },
];

export const SHORTGAME_DRILLS: Drill[] = [
  ...WEDGE_DRILLS,
  ...SHORTGAME_CORE,
  ...BUNKER_DRILLS,
  ...PUTTING_DRILLS,
  ...STRATEGY_DRILLS,
  ...MENTAL_DRILLS,
];

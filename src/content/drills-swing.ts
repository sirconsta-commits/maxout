/**
 * Max Out – svingi-, draiveri-, nopeus- ja pitkän pelin harjoitteet.
 *
 * Näytön tasot: 'tutkimus' / 'asiantuntija' / 'valmennusmielikuva' / 'hypoteesi'.
 * Käyttäjän omat svingihypoteesit (C = kahden käden tennislyönti, D = oikean olkavarren kierto +
 * kyynärpään laskeutuminen, E = kyynärpäiden kärkien suunta osumassa) on merkitty hypoteeseiksi
 * tai valmennusmielikuviksi – niitä testataan, ei oleteta oikeiksi.
 *
 * Hogan-sisällöstä: Five Lessons (1957) -kirjan sisältö on parafrasoitu. Myöhemmät tulkinnat
 * (muiden kirjoittajien analyysit) on erotettu tekstissä alkuperäisestä.
 */
import type { Drill, Track } from './types';

const HOGAN_VIDEO = [
  {
    url: 'https://youtu.be/xiRVXQ2t8SM',
    title: 'Ben Hogan – lyhyt edestakainen harjoitusliike',
    note: 'Käyttäjän antama referenssi',
  },
];

const SRC_HOGAN = 'Hogan & Wind: Five Lessons – The Modern Fundamentals of Golf (1957)';
const SRC_HOGAN_VIDEO = 'Ben Hogan -harjoitusvideo (käyttäjän referenssi, youtu.be/xiRVXQ2t8SM)';
const SRC_WULF = 'Wulf 2013: ulkoinen fokus (Int Rev Sport Exerc Psychol)';
const SRC_GUADAGNOLI = 'Guadagnoli & Lee 2004: challenge point -kehys';
const SRC_SHEA = 'Shea & Morgan 1979: kontekstuaalinen interferenssi';
const SRC_SCHMIDT = 'Schmidt & Lee: Motor Control and Learning';
const SRC_TRACKMAN = 'Trackman University: pallon lennon lait ja mittarit';
const SRC_BROADIE = 'Broadie: Every Shot Counts (2014)';
const SRC_AMG = 'Athletic Motion Golf: Unlock Hidden Speed Hiding Inside of You (YouTube, käyttäjän referenssi, parafraasi)';

export const SWING_TRACKS: Track[] = [
  {
    id: 'swing-core',
    name: 'Svingin ydin – Hogan-polku',
    category: 'swing',
    description:
      'Kompakti, yhtenäinen liike rakennetaan pienestä isoon: Hoganin lyhyt edestakainen liike ilman palloa → pallolla → puolikas → 3/4 → täysi svingi. Sen jälkeen osumakohta, lähtösuunta, kaarre, lentokorkeus ja lopuksi paine. Käyttäjän omat mielikuvat (tennislyönti, oikean olkavarren kierto, kyynärpäiden suunnat) testataan hypoteeseina mittareita vasten.',
  },
  {
    id: 'driver',
    name: 'Draiveri – sama liike, eri alkuasento',
    category: 'driver',
    description:
      'Draiveri lyödään samalla perusliikkeellä kuin raudat; ero tehdään alkuasennossa (pallon paikka, tii-korkeus, selkärangan kallistus). Polku etenee alkuasennosta ja nousevasta attack anglesta keskiosumaan, lähtösuuntaan, hajonnan pienentämiseen, väyläpeliin ja launch/spin-optimointiin.',
  },
  {
    id: 'speed',
    name: 'Nopeus – mitattu ja hallittu',
    category: 'speed',
    description:
      'Mailanpään nopeutta kehitetään mitaten: lähtötesti, asteittainen overspeed-protokolla (molemmat puolet), askeleella lyönti ja nopeuden siirto osumaan. Kuormaa ja palautumista seurataan kyynärpään, ranteen ja alaselän osalta. Overspeed-tutkimusnäyttö on rajallista – käytäntö perustuu pääosin valmennuskokemukseen.',
  },
  {
    id: 'long-game',
    name: 'Pitkä peli – raudat, hybridit, puut ja hankalat paikat',
    category: 'irons',
    description:
      'Lyhyistä raudoista väyläpuihin, tuulilyönteihin, epätasaisiin alustoihin ja hankaliin paikkoihin. Lopuksi simulaattorin satunnainen kenttä, jossa jokainen lyönti on erilainen – kuten kentällä.',
  },
];

export const SWING_DRILLS: Drill[] = [
  // ───────────────────────────── SWING-CORE (Hogan-polku) ─────────────────────────────
  {
    id: 'hogan-mini-noclub',
    name: 'Hoganin minisvingi ilman mailaa',
    category: 'swing',
    track: 'swing-core',
    phase: 1,
    goal: 'Opetella liike, jossa vartalon kierto liikuttaa käsivarsia ja kädet pysyvät vartalon edessä.',
    cues: [
      'Kämmenet vastakkain, kädet lantion korkeudella',
      'Rintakehä kääntää käsiä – kädet eivät aja',
      'Kyynärpäät lähellä toisiaan, olkapäät rentoina',
      'Lyhyt, rytmikäs edestakainen liike',
    ],
    feel: 'Napa ja kädet kääntyvät samaan tahtiin.',
    dose: { sets: 3, reps: '20 edestakaista liikettä', durationMin: 6, restSec: 30 },
    intensity: 1,
    intensityNote: 'Rauhallinen, mutta rytmikäs. Ei voimaa.',
    metric: {
      label: 'Toistot, joissa kädet pysyvät rintalastan edessä',
      type: 'count',
      unit: '/20',
      target: '18/20',
      targetValue: 18,
    },
    successCriteria:
      'Peilistä tai videolta: kädet pysyvät rintalastan edessä molempiin suuntiin 18/20 toistossa, hartiat eivät nouse eikä selän kallistus katoa.',
    commonErrors: [
      'Kädet heiluvat irti vartalosta, rintakehä jää paikalleen',
      'Kyynärpäät puristetaan kylkiin – yhteys muuttuu jäykkyydeksi',
      'Lantio ja pää liukuvat sivuttain kierron sijaan',
      'Selän kallistus katoaa ja vartalo nousee pystyyn',
    ],
    progression: 'Kun 18/20 onnistuu kolmella peräkkäisellä kerralla, siirry mailalliseen versioon.',
    regression: 'Tee ensin kädet ristissä rinnan päällä (pelkkä vartalon kierto), lisää kädet vasta sitten.',
    nextId: 'hogan-mini-club',
    alternatives: ['mirror-reps-noball', 'two-hand-unit'],
    equipment: ['none'],
    locations: ['home', 'sim', 'range'],
    animation: 'hogan-mini',
    deep: `## Mistä on kyse
Käyttäjän referenssivideossa Hogan tekee lyhyttä, nopeaa edestakaista liikettä kädet suunnilleen lantion korkeudella. Kyynärpäät pysyvät lähellä kylkiä ja vartalo kiertyy oikealta vasemmalle. Videolla hän näyttää myös, miten sama liike laajenee täydeksi svingiksi.

## Alkuperäinen vs. myöhemmät tulkinnat
- **Five Lessons (1957), parafraasi**: kirja korostaa käsivarsien pitämistä lähellä toisiaan ja yhteydessä vartaloon, ja alaswingin aloittamista lantiolla. Svingitason kuvana on lasilevy, joka lepää hartioilla ja kallistuu pallolle.
- **Myöhemmät tulkinnat** – esim. kahden tason mallit, tarkat kyynärpääkulmat tai "Hoganin salaisuus" – ovat muiden kirjoittajien lisäyksiä, eivät kirjan tekstiä.

## Miksi ilman mailaa
Ilman mailaa ja palloa huomio ei karkaa lyöntiin. Rakennetaan järjestys: **vartalo kiertää, kädet seuraavat**. Yhteys ei tarkoita puristusta: kyynärpäät ovat lähellä, mutta hartiat ja kyynärvarret ovat rennot. Jos tunnet jännitystä niskassa tai kyynärvarsissa, pienennä liikettä.

## Mitä seurata
Peilistä edestä: kädet pysyvät rintalastan edessä. Jos kädet ehtivät edelle, rintakehä ei kierrä tarpeeksi. Peilistä sivulta: selän kallistus säilyy koko ajan.`,
    evidence: 'asiantuntija',
    sources: [SRC_HOGAN, SRC_HOGAN_VIDEO, SRC_WULF],
    tags: ['hogan', 'perusliike', 'talvi', 'koti'],
    searchQuery: 'Ben Hogan short swing drill hip high',
    videos: HOGAN_VIDEO,
  },
  {
    id: 'hogan-mini-club',
    name: 'Hoganin minisvingi mailalla (ei palloa)',
    category: 'swing',
    track: 'swing-core',
    phase: 2,
    goal: 'Siirtää vartalovetoinen minisvingi mailaan niin, että mailanpää harjaa mattoa samasta kohdasta.',
    cues: [
      'Varsi vaakatasossa, kärki ylös molemmin puolin',
      'Kahva osoittaa napaa koko liikkeen ajan',
      'Rintakehä kääntää, maila seuraa',
      'Harjaa mattoa samasta kohdasta',
    ],
    feel: 'Maila on käsien jatke, ei erillinen vipu.',
    dose: { sets: 3, reps: '20 edestakaista liikettä', durationMin: 8, restSec: 30 },
    club: '8i tai 9i',
    intensity: 2,
    metric: {
      label: 'Harjaukset merkityn viivan kohdalla tai sen jälkeen',
      type: 'count',
      unit: '/20',
      target: '16/20',
      targetValue: 16,
    },
    successCriteria:
      'Mailanpää harjaa mattoa viivan kohdalta tai hieman sen jälkeen (kohdetta kohti) 16/20 toistossa; kärki osoittaa suunnilleen ylös molemmissa ääriasennoissa.',
    commonErrors: [
      'Ranteet nostavat mailan – kärki osoittaa taakse tai maahan',
      'Harjaus ennen viivaa: paino jää taakse',
      'Kahva karkaa vartalosta, kädet tekevät liikkeen',
    ],
    progression: 'Kun 16/20 kahdella peräkkäisellä kerralla, siirry kahden käden yksikkö -harjoitteeseen.',
    regression: 'Ota alempaa kahvasta (lyhennä varsi) ja hidasta tempoa.',
    nextId: 'two-hand-unit',
    alternatives: ['hogan-mini-noclub', 'mirror-reps-noball'],
    equipment: ['club', 'mat'],
    locations: ['home', 'sim', 'range'],
    animation: 'hogan-mini',
    deep: `## Miksi maila mukaan
Maila tuo massaa ja hitautta. Nyt nähdään, pysyvätkö kädet ja vartalo synkronissa, kun liikkeessä on painava pää. Mailanpää on rehellinen palautteen antaja.

## Kärki ylös – karkea tarkistus
Kun varsi on vaakatasossa lantion korkeudella ja kärki osoittaa suunnilleen ylös, lapa ei ole merkittävästi auennut tai sulkeutunut suhteessa kaareen. Tämä on **karkea** tarkistus, ei tarkka sääntö: otteesta ja asennosta riippuen hieman eteen tai taakse kallistunut kärki on normaalia.

## Harjauskohta = matalin kohta
Vedä matolle viiva (liitu, teippi) pallon paikalle. Rautamailoilla kaaren matalin kohta on yleensä pallon jälkeen. Jos harjaat ennen viivaa, paino jää taakse tai kädet vapauttavat mailan liian aikaisin. Tämä on ulkoinen, mitattava kohde – parempi kuin sisäinen ajatus käsien asennosta (Wulf).

## Hogan-yhteys
Videossa Hogan tekee juuri tämän: lyhyt, nopea liike, jossa vartalo vie ja maila seuraa. Five Lessonsin parafraasi: käsivarret pysyvät lähellä toisiaan ja vartalo kääntää ne läpi.`,
    evidence: 'asiantuntija',
    sources: [SRC_HOGAN, SRC_HOGAN_VIDEO, SRC_WULF],
    tags: ['hogan', 'perusliike', 'matalin-kohta', 'talvi'],
    searchQuery: 'Ben Hogan waist high to waist high drill club',
    videos: HOGAN_VIDEO,
  },
  {
    id: 'two-hand-unit',
    name: 'Kahden käden yksikkö',
    category: 'swing',
    track: 'swing-core',
    phase: 3,
    goal: 'Saada kädet toimimaan yhtenä yksikkönä kevyellä, tasaisella otepaineella ilman puristusta.',
    cues: [
      'Ote kevyt, molemmissa käsissä sama paine',
      'Pehmeä pallo kyynärvarsien välissä – älä purista',
      'Kyynärvarsien kolmio pysyy rinnan edessä',
      'Vartalo kääntää kolmiota, ranteet pysyvät hiljaa',
    ],
    feel: 'Kädet ovat yksi kahva, ei kaksi kättä.',
    dose: { sets: 3, reps: '10 minisvingiä 9–3', durationMin: 10, restSec: 45 },
    club: '8i',
    intensity: 2,
    metric: {
      label: 'Toistot, joissa pallo pysyy ilman puristusta',
      type: 'count',
      unit: '/10',
      target: '8/10',
      targetValue: 8,
    },
    successCriteria:
      'Pehmeä pallo (esim. pieni vaahtomuovipallo) pysyy kyynärvarsien välissä 8/10 toistossa, ja otepaine pysyy itsearviona tasolla 4/10 tai alle.',
    commonErrors: [
      'Pallon puristaminen – kyynärvarret ja hartiat jännittyvät',
      'Toinen käsi dominoi ja kääntää lavan',
      'Kolmio romahtaa: kyynärpäät erkanevat toisistaan',
    ],
    progression: 'Kun 8/10 onnistuu rennosti, tee sama ilman palloa ja siirry tennislyöntiharjoitteeseen.',
    regression: 'Poista pallo ja tee pelkkä lyhyt liike; laske ääneen otepainetta 1–10.',
    nextId: 'tennis-two-hand-swing',
    alternatives: ['hogan-mini-club', 'left-hand-only', 'right-hand-only'],
    equipment: ['club', 'mat', 'balls'],
    locations: ['home', 'sim', 'range'],
    animation: 'hogan-mini',
    deep: `## Yhteys ≠ puristus
Tämän harjoitteen ydin on erottaa **yhteys** ja **puristus**. Yhteys tarkoittaa, että käsivarret pysyvät suunnilleen samassa suhteessa rintakehään ja toisiinsa. Puristus tarkoittaa lihasjännitystä, joka hidastaa mailaa ja jäykistää ranteet. Pallo kyynärvarsien välissä antaa palautteen molempiin suuntiin: jos se putoaa, kädet erkanevat; jos joudut puristamaan, jännitys on liian suuri.

## Hogan
Five Lessonsin otetta käsittelevä luku painottaa (parafraasi), että kädet toimivat yhdessä yhtenä kokonaisuutena, ja asentoluku, että käsivarret ovat lähellä toisiaan. Kirja ei käytä palloa kyynärvarsien välissä – se on myöhempi harjoitusväline.

## Otepaine
Otepaineelle ei ole yhtä tutkittua "oikeaa" arvoa. Kevyt, tasainen paine antaa ranteiden toimia vapaasti ja mailan kiihtyä. Käytännössä: niin kevyt kuin mahdollista, kuitenkin niin, ettei maila liiku kädessä.

## Huomio
Älä käytä palloa täysissä svingeissä – täydessä liikkeessä käsivarret saavat erkaantua hieman, ja väline voi pakottaa jäykkyyteen.`,
    evidence: 'asiantuntija',
    sources: [SRC_HOGAN, SRC_WULF],
    tags: ['hogan', 'yhteys', 'otepaine'],
    searchQuery: 'golf connection drill ball between forearms',
  },
  {
    id: 'tennis-two-hand-swing',
    name: 'Kahden käden tennislyönti → golfasento (hypoteesi C)',
    category: 'swing',
    track: 'swing-core',
    phase: 4,
    goal: 'Tuntea vartalovetoinen kierto vaakatasossa ja säilyttää sama käsien ja rinnan suhde, kun kallistutaan golfasentoon.',
    cues: [
      'Seiso pystyssä, maila vaakatasossa rinnan korkeudella',
      'Vartalo heilauttaa mailan kuin kahden käden lyönnin',
      'Kallistu eteen – sama rytmi, sama kolmio',
      'Golfasennossa mailanpää pyyhkii mattoa',
    ],
    feel: 'Vaakatasoinen kierto, joka vain kallistuu alas.',
    dose: { sets: 3, reps: '5 pystyssä + 5 puolikallistus + 5 golfasento', durationMin: 8, restSec: 30 },
    club: '7i tai 8i',
    intensity: 2,
    metric: {
      label: 'Tuntuman siirtyminen golfasentoon (itsearvio)',
      type: 'scale',
      unit: '/5',
      target: '4/5',
      targetValue: 4,
    },
    successCriteria:
      'Golfasennossa liike tuntuu samalta vartalovetoiselta kierrolta kuin pystyssä (itsearvio ≥ 4/5) ja mailanpää harjaa mattoa viivan kohdalta 7/10 toistossa.',
    commonErrors: [
      'Tennismäinen ranteiden pyöräytys (topspin-liike)',
      'Lyönti alhaalta ylös – golfissa raudoilla osutaan alaspäin',
      'Kallistuksessa käsivarret jäävät vaakatasoon ja kulkevat liian ulkokautta',
    ],
    progression:
      'Kun tuntuma siirtyy (≥ 4/5) kahdella kerralla, testaa mielikuvaa pallolla A/B-vertailuna (ks. Swing Lab) ja jatka seuraavaan vaiheeseen.',
    regression: 'Tee ilman mailaa kädet yhteen puristettuina, kunnes vartalo johtaa liikettä.',
    nextId: 'right-arm-rotation',
    alternatives: ['hogan-mini-club', 'two-hand-unit'],
    equipment: ['club', 'mat'],
    locations: ['home', 'sim', 'range'],
    animation: 'tennis-two-hand',
    deep: `## Harjoite vs. hypoteesi
Itse harjoite – vaakatasoinen "pesäpallosvingi", joka kallistetaan golfasentoon – on yleisesti käytetty valmennusväline. Se havainnollistaa, että svingitaso on pitkälti vartalon kierto kallistettuna: kun selkäranka kallistuu, sama kierto muuttuu viistoksi kaareksi.

**Hypoteesi C** (käyttäjän oma): kahden käden tennislyönnin mielikuva auttaa tuottamaan rentoa, vartalovetoista ja räjähtävää liikettä golfsvingissä. Tämä on **testattava oletus**, ei todettu mekanismi.

## Missä mielikuva voi johtaa harhaan
- Tennislyönnissä ranteet ja kyynärvarret tuottavat usein voimakasta kierrettä (topspin), ja maila kulkee alhaalta ylös. Golfin rautalyönnissä kaaren matalin kohta on pallon jälkeen ja lavan suunnan pitää olla vakaa.
- Pystyssä tehty kierto ei suoraan kerro, miten lantio ja rintakehä toimivat kallistuneena.

## Miten testata
Lyö 10 palloa mielikuvalla ja 10 ilman, vuorotellen viiden pallon blokeissa. Vertaa osumakohtaa, lähtösuuntaa ja hajontaa. Jos mittarit eivät parane tai huononevat, mielikuva ei toimi sinulle – ainakaan nyt.`,
    evidence: 'valmennusmielikuva',
    sources: [SRC_HOGAN, SRC_WULF, 'Vaakatasoinen svingiharjoite: yleinen valmennuskäytäntö'],
    tags: ['hypoteesi-c', 'svingitaso', 'mielikuva'],
    searchQuery: 'baseball swing drill golf tilt into posture plane',
  },
  {
    id: 'right-arm-rotation',
    name: 'Oikean olkavarren kierto ja kyynärpään laskeutuminen (hypoteesi D)',
    category: 'swing',
    track: 'swing-core',
    phase: 5,
    goal: 'Testata, auttaako oikean olkavarren kierto ja kyynärpään laskeutuminen lonkan eteen viemään mailan sisäkautta ilman käsivarren työntämistä rinnan poikki.',
    cues: [
      'Ylhäällä oikea kyynärpää osoittaa maata kohti',
      'Kyynärpää laskee oikean lonkan eteen',
      'Lantio kääntyy – kyynärpää kulkee mukana',
      'Käsi ei työnny rinnan poikki pallolle',
    ],
    feel: 'Kyynärpää putoaa taskuun ja kulkee lantion mukana.',
    dose: { sets: 3, reps: '8 hidasta ilman palloa + 5 palloa puolikkaalla', durationMin: 14, restSec: 60, balls: 15 },
    club: '8i',
    intensity: 2,
    intensityNote: 'Hidas liike ensin, palloilla korkeintaan 60–70 % nopeus.',
    metric: {
      label: 'DTL-videolla kyynärpää lonkan edessä osumaa kohti',
      type: 'count',
      unit: '/10',
      target: '7/10',
      targetValue: 7,
    },
    successCriteria:
      'Takaa kuvatulla videolla oikea kyynärpää on lantion korkeudella oikean lonkan edessä (ei kaukana vartalosta eikä jumissa sen takana) 7/10 toistossa, ja osumakohta ei huonone verrattuna ilman ajatusta lyötyihin.',
    commonErrors: [
      'Kyynärpää jää jumiin lonkan taakse, koska lantio pysähtyy',
      'Kyynärnivel ojentuu aikaisin – maila heittyy ulos',
      'Olkavarren kierto sekoitetaan kyynärvarren kiertoon tai ranteisiin',
      'Kylkiin puristaminen: kyynärpää liimataan kylkeen',
    ],
    progression:
      'Kun 7/10 kahdella kerralla eikä osuma huonone, testaa täydellä svingillä Swing Labin A/B-vertailuna (club path, face-to-path, osumakohta).',
    regression: 'Tee pelkkä oikea käsi ilman mailaa peilin edessä; sitten oikea käsi yksin lyhyellä mailalla.',
    nextId: 'elbow-direction-check',
    alternatives: ['right-hand-only', 'band-external-rotation', 'pump-drill'],
    equipment: ['club', 'mat', 'balls'],
    locations: ['home', 'sim', 'range'],
    animation: 'arm-rotation',
    deep: `## Hypoteesi D (käyttäjän oma)
Alaswingissä oikea olkavarsi kiertyy ja kyynärpää laskeutuu kohti oikeaa lonkkaa, jolloin vartalon kierto välittyy mailaan ilman, että käsi työntyy rinnan poikki. Tämä on **testattava oletus**.

## Erota nivelliikkeet
- **Olkanivel – ulko-/sisäkierto**: backswingissä oikea olkavarsi kiertyy ulospäin. Siirtymävaiheessa ulkokierto voi vielä hetken kasvaa (vrt. heittäjän "layback"), ja osumaa kohti olkavarsi kiertyy nopeasti sisään.
- **Olkanivel – lähentäminen**: olkavarsi tulee lähemmäs kylkeä = "kyynärpää laskeutuu".
- **Kyynärnivel – koukistus/ojennus**: ojennus tapahtuu pääosin osuman tienoilla ja sen jälkeen, ei alaswingin alussa.
- **Kyynärvarsi – supinaatio/pronaatio**: tapahtuu kyynärvarren luiden välillä; oikea kyynärvarsi pronatoituu release-vaiheessa. Ei sama asia kuin olkavarren kierto.
- **Ranne**: oikea ranne on osumassa ojennuksessa (taaksepäin taipunut). Erillinen liike.

## AMG ja jännite
Athletic Motion Golf -videossa (parafraasi) hyvät pelaajat kiertävät käsivartta sen sijaan, että ajaisivat sen vartalon eteen; kyynärpää liikkuu ulospäin ja pysyy "lonkan takana". Käyttäjä taas ei halua kyynärpään jäävän jumiin lonkan taakse. Nämä voivat sopia yhteen: kyynärpää voi kulkea lonkan takana/vieressä **niin kauan kuin lantio jatkaa kiertoa** ja vie sen mukanaan. Jumiutuminen syntyy, jos lantio pysähtyy. Tämä on tulkinta, ei todettu fakta.`,
    evidence: 'hypoteesi',
    sources: [SRC_AMG, SRC_HOGAN, 'Nesbit 2005: golfsvingin 3D-kinematiikka ja -kinetiikka'],
    safety: 'Jos kyynärpään sisäsivulle tai olkapäähän tulee terävää kipua, keskeytä. Ei voimakasta vääntöä hitaissa toistoissa.',
    tags: ['hypoteesi-d', 'oikea-kasi', 'kasivarret'],
    searchQuery: 'trail arm rotation downswing golf elbow in front of hip',
  },
  {
    id: 'elbow-direction-check',
    name: 'Kyynärpäiden suuntien tarkistus (hypoteesi E)',
    category: 'swing',
    track: 'swing-core',
    phase: 6,
    goal: 'Selvittää videolla ja mittareilla, liittyvätkö kyynärpäiden kärkien suunnat osumassa parempaan osumaan ja lähtösuuntaan juuri sinulla.',
    cues: [
      'Oikea kyynärpää koukussa, lonkan edessä osumassa',
      'Vasen käsivarsi pitkä – kyynärpää ei taivu ulos',
      'Kuvaa edestä ja takaa, vertaa osumaan',
    ],
    feel: 'Oikea kyynärpää taskun edessä, vasen käsivarsi pitkä.',
    dose: { sets: 2, reps: '5 hidasta osuma-asentoa + 10 palloa videolla', durationMin: 15, restSec: 60, balls: 20 },
    club: '7i',
    intensity: 2,
    metric: {
      label: 'A/B-vertailu tehty ja kirjattu (osuma, lähtösuunta, face-to-path)',
      type: 'pass',
      target: 'Tehty',
      targetValue: 1,
    },
    successCriteria:
      'Kaksi 10 pallon blokkia (ajatuksella / ilman) on kuvattu edestä ja takaa, ja osumakohta, lähtösuunta ja face-to-path on kirjattu molemmista.',
    commonErrors: [
      'Vasemman kyynärpään "kärki kohteeseen" toteutetaan koukistamalla – "chicken wing"',
      'Päätelmä yhden hyvän lyönnin perusteella',
      'Video kuvataan eri kulmasta eri kerroilla – vertailu ei ole pätevä',
    ],
    progression:
      'Jos ajatuksella lyödyt pallot ovat 3 kerran vertailussa yhtä hyviä tai parempia, pidä ajatus. Jos huonompia, hylkää tai muokkaa hypoteesia.',
    regression: 'Tarkista vain osuma-asento hitaasti peilin edessä ilman palloa.',
    nextId: 'hogan-mini-ball',
    alternatives: ['right-arm-rotation', 'mirror-reps-noball'],
    equipment: ['club', 'mat', 'balls', 'launch-monitor'],
    locations: ['sim', 'range', 'home'],
    animation: 'swing-half',
    deep: `## Hypoteesi E (käyttäjän oma)
Osumassa oikean kyynärpään kärki osoittaa enemmän taaksepäin ja vasemman kyynärpään kärki enemmän kohteeseen päin. Tämä on **hypoteesi**, ei todettu ideaaliasento.

## Mitä "kyynärpään kärjen suunta" oikeastaan on
Kyynärpään kärjen suunta riippuu ensisijaisesti **olkavarren kierrosta** olkanivelessä ja **kyynärnivelen koukistuksesta**. Sama kärjen suunta voi syntyä eri yhdistelmillä:
- Vasen kyynärpää: jos kärki kääntyy kohteeseen siksi, että olkavarsi kiertyy ja käsivarsi pysyy pitkänä, lapa voi pysyä vakaana. Jos taas kyynärnivel **koukistuu** ja kyynärpää nousee ulos ("chicken wing"), lapa jää usein auki ja osuma heikkenee.
- Oikea kyynärpää: osumassa se on tyypillisesti vielä hieman koukussa ja lähellä oikeaa lonkkaa. Kärjen osoittaminen "taaksepäin" voi tarkoittaa olkavarren ulkokiertoa – tai vain sitä, että käsivarsi on vielä koukussa.

## Miten testata (A/B)
1. Kuvaa samasta kulmasta (edestä rintakehän korkeudelta, takaa kädet-linjalta).
2. 10 palloa ajatuksella, 10 ilman, viiden pallon vuoroissa.
3. Kirjaa osumakohta, lähtösuunta ja face-to-path.
4. Toista kolmena päivänä ennen johtopäätöstä.

Arvioi tulos, älä asentoa: asento on hyvä vain, jos pallo käyttäytyy paremmin.`,
    evidence: 'hypoteesi',
    sources: [SRC_HOGAN, SRC_TRACKMAN, SRC_SCHMIDT],
    tags: ['hypoteesi-e', 'video', 'kasivarret', 'swing-lab'],
    searchQuery: 'golf impact position trail elbow lead arm chicken wing face on',
  },
  {
    id: 'hogan-mini-ball',
    name: 'Hoganin minisvingi pallolla',
    category: 'swing',
    track: 'swing-core',
    phase: 7,
    goal: 'Säilyttää minisvingin vartalovetoinen liike, kun pallo tulee mukaan, ja osua pallo ensin.',
    cues: [
      'Sama liike kuin ilman palloa – pallo on vain tiellä',
      'Lyhyt, nopea ja rytmikäs',
      'Matto pallon jälkeen',
      'Loppu: rinta kohteeseen, kädet lantion korkeudella',
    ],
    feel: 'Rintakehä lyö, kädet seuraavat.',
    dose: { sets: 3, reps: '10 palloa', durationMin: 12, restSec: 60, balls: 30 },
    club: '8i tai 9i',
    intensity: 2,
    metric: {
      label: 'Puhtaat osumat (pallo ensin, matto pallon jälkeen)',
      type: 'count',
      unit: '/10',
      target: '8/10',
      targetValue: 8,
    },
    successCriteria:
      'Vähintään 8/10 puhdasta osumaa (teippi- tai suihkejälki matossa pallon jälkeen, ei paksuja eikä ohuita), pallon lentosuunta ±10 m kohteesta.',
    commonErrors: [
      'Kädet ottavat vallan, kun pallo tulee mukaan',
      'Nosto: yritetään auttaa pallo ilmaan',
      'Loppuasento pysähtyy, vartalo ei kierrä läpi',
    ],
    progression: 'Kun 8/10 kahdella kerralla, siirry puolikkaaseen svingiin (9–3).',
    regression: 'Palaa mailalliseen versioon ilman palloa ja tee 5 harjoitusliikettä jokaisen pallon välissä.',
    nextId: 'half-swing',
    alternatives: ['hogan-mini-club', 'pump-drill'],
    equipment: ['club', 'balls', 'mat', 'impact-tape'],
    locations: ['sim', 'range'],
    animation: 'hogan-mini',
    deep: `## Siirtymä pallolle
Pallo muuttaa huomion: moni alkaa ohjata mailaa käsillä tai "nostaa" palloa. Siksi pallo otetaan mukaan vasta, kun liike toimii ilman sitä. Hoganin videossa lyhyt liike on nopea ja aktiivinen – ei hidas varovainen hipaisu.

## Ulkoinen fokus
Wulfin katsauksen mukaan ulkoinen fokus (liikkeen vaikutus ympäristöön) tuottaa keskimäärin parempaa suoritusta ja oppimista kuin sisäinen fokus (kehon osat). Siksi tässä vaiheessa kohteena on **mattojälki pallon jälkeen** ja **pallon lentosuunta**, ei kyynärpäät tai ranteet.

## Mittaaminen talvella
Simulaattorissa matolle voi suihkuttaa jalkasuihketta tai laittaa teippiviivan pallon kohdalle. Merkki näkyy pallon jälkeen, jos osuma on puhdas.

## Hogan-video
Videossa Hogan näyttää, miten tämä lyhyt liike laajenee: sama vartalon kierto, sama käsivarsien suhde vartaloon, vain pidempi kaari.`,
    evidence: 'asiantuntija',
    sources: [SRC_HOGAN, SRC_HOGAN_VIDEO, SRC_WULF],
    tags: ['hogan', 'osuma', 'matalin-kohta'],
    searchQuery: 'Ben Hogan short swing drill hitting balls',
    videos: HOGAN_VIDEO,
  },
  {
    id: 'half-swing',
    name: 'Puolikas svingi (9–3)',
    category: 'swing',
    track: 'swing-core',
    phase: 8,
    goal: 'Laajentaa minisvingi puolikkaaksi niin, että kantomatka ja osuma ovat toistettavia.',
    cues: [
      'Vasen käsi klo 9, loppu klo 3',
      'Sama rytmi kuin minisvingissä',
      'Pallo lähtee kohdelinjalle',
      'Pidä loppuasento kaksi sekuntia',
    ],
    feel: 'Minisvingi, vain pidempi kaari.',
    dose: { sets: 3, reps: '10 palloa', durationMin: 15, restSec: 60, balls: 30 },
    club: '7i',
    intensity: 2,
    metric: {
      label: 'Pallot ±5 m kantomatkaikkunassa',
      type: 'count',
      unit: '/10',
      target: '7/10',
      targetValue: 7,
    },
    successCriteria:
      'Määritä ensimmäisestä 5 pallosta keskimääräinen kantomatka; sen jälkeen 7/10 palloa ±5 m siitä ja sivusuunnassa ±8 m.',
    commonErrors: [
      'Ranteet tekevät loppukaaren – lapa kääntyy',
      'Backswing pitenee huomaamatta yli klo 9:n',
      'Läpivienti jää kesken, loppu klo 1',
    ],
    progression: 'Kun 7/10 kahdella kerralla, siirry 3/4-svingiin.',
    regression: 'Palaa minisvingiin pallolla tai lyö 9-raudalla.',
    nextId: 'three-quarter-swing',
    alternatives: ['hogan-mini-ball', 'feet-together-swing'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-half',
    deep: `## Miksi kantomatkaikkuna
Puolikkaan svingin tarkoitus on toistettavuus, ei pituus. Kantomatkan hajonta kertoo suoraan osuman laadusta ja nopeuden hallinnasta: heikko osuma lyhentää palloa enemmän kuin pieni nopeusero.

## Hogan-video
Käyttäjän referenssivideossa Hogan kasvattaa lyhyen liikkeen vaiheittain. Puolikas svingi on luonteva välivaihe: käsivarret ovat vielä vartalon edessä, ranteet ovat alkaneet kulmautua, ja vartalo vie liikettä.

## Motorinen oppiminen
Tässä vaiheessa sallitaan vielä melko blokkimainen harjoittelu (sama maila, sama kohde), koska liike on uusi. Challenge point -ajatuksen mukaan vaikeutta lisätään, kun onnistumisprosentti nousee – seuraavissa vaiheissa vaihdellaan mailoja ja kohteita.

## Mittari
Launch monitor antaa kantomatkan. Kesällä rangella voi käyttää lippujen etäisyyksiä tai lasermittaria.`,
    evidence: 'asiantuntija',
    sources: [SRC_HOGAN, SRC_HOGAN_VIDEO, SRC_GUADAGNOLI],
    tags: ['hogan', 'toistettavuus', 'kantomatka'],
    searchQuery: 'golf 9 to 3 drill half swing iron',
    videos: HOGAN_VIDEO,
  },
  {
    id: 'three-quarter-swing',
    name: 'Kolmen neljäsosan svingi (10–2)',
    category: 'swing',
    track: 'swing-core',
    phase: 9,
    goal: 'Tuottaa lähes täysi kantomatka kompaktilla liikkeellä ja pienellä hajonnalla.',
    cues: [
      'Kädet hartioiden korkeudelle, ei ylemmäs',
      'Kierrä selkä kohteeseen, kädet seuraavat',
      'Maila kiihtyy vapaasti pallon läpi',
      'Loppu: rinta kohteeseen, paino vasemmalla',
    ],
    feel: 'Lyhyt taakse, vapaa läpi.',
    dose: { sets: 3, reps: '10 palloa', durationMin: 18, restSec: 60, balls: 30 },
    club: '7i',
    intensity: 3,
    metric: {
      label: 'Pallot 15 m levyisessä ikkunassa ja ±7 m kantomatkassa',
      type: 'count',
      unit: '/10',
      target: '7/10',
      targetValue: 7,
    },
    successCriteria:
      '7/10 palloa 15 m levyisessä sivuikkunassa ja ±7 m keskimääräisestä kantomatkasta; kantomatka vähintään 85 % täyden svingin kantomatkasta.',
    commonErrors: [
      'Backswing venyy täydeksi, koska "pitää lyödä pitkälle"',
      'Kädet kiihdyttävät ylhäältä – maila tulee ulkokautta',
      'Vartalo pysähtyy osumaan',
    ],
    progression: 'Kun 7/10 kahdella kerralla ja kantomatka ≥ 85 % täydestä, siirry täyteen svingiin tempolla.',
    regression: 'Palaa puolikkaaseen svingiin tai tee 3 harjoitusliikettä ennen jokaista palloa.',
    nextId: 'full-swing-tempo',
    alternatives: ['half-swing', 'pump-drill'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-34',
    deep: `## Miksi 3/4 on tärkeä
Kompakti 3/4-svingi on monelle pelaajalle hallituin liike: kantomatka putoaa yllättävän vähän, mutta hajonta pienenee. Syy: lyhyempi backswing vähentää ajoitusvirheitä, mutta vartalo ehtii silti tuottaa nopeuden. Hoganin kompakti liike on lähellä tätä tuntumaa.

## Kantomatka vs. svingin pituus
Kantomatkan menetys riippuu yksilöstä. Mittaa itse: lyö 5 täyttä ja 5 kolmen neljäsosan svingiä samalla mailalla ja vertaa. Jos ero on alle 10 %, kompakti liike on kentällä usein parempi valinta.

## Huomion kohde
Pidä huomio ulkoisena: kohde, pallon lähtösuunta, mattojälki. Jos tarkistat liikettä, tee se harjoitusliikkeessä **ennen** palloa, ei lyönnin aikana.

## Hogan
Five Lessonsissa svingin pituutta ei rajata tietyksi; myöhemmissä tulkinnoissa Hoganin svingiä kuvataan usein kompaktiksi. Tämä harjoite perustuu valmennuskäytäntöön, ei kirjan suoraan ohjeeseen.`,
    evidence: 'asiantuntija',
    sources: [SRC_HOGAN, SRC_WULF, SRC_TRACKMAN],
    tags: ['hogan', 'kompakti', 'hajonta'],
    searchQuery: 'three quarter swing iron control drill',
  },
  {
    id: 'full-swing-tempo',
    name: 'Täysi svingi tempolla (3:1)',
    category: 'swing',
    track: 'swing-core',
    phase: 10,
    goal: 'Lyödä täysi svingi toistettavalla rytmillä, jossa maila kiihtyy vapaasti alaswingissä.',
    cues: [
      'Rytmi: yksi-kaksi-kolme ylös, neljä osuu',
      'Ylhäällä ei pysähdystä eikä kiirettä',
      'Lopeta tasapainossa, pidä kolme sekuntia',
    ],
    feel: 'Hidas ei ole sama kuin hyvä tempo – rytmi on.',
    dose: { sets: 4, reps: '8 palloa', durationMin: 20, restSec: 60, balls: 32 },
    club: '7i → 6i',
    intensity: 3,
    metric: {
      label: 'Pallot 20 m sivuikkunassa ja ±8 m kantomatkassa',
      type: 'count',
      unit: '/10',
      target: '7/10',
      targetValue: 7,
    },
    successCriteria:
      '7/10 palloa 20 m sivuikkunassa ja ±8 m keskimääräisestä kantomatkasta; loppuasento tasapainossa 3 s vähintään 8/10 lyönnissä.',
    commonErrors: [
      'Tempo hidastetaan kokonaan – nopeus katoaa',
      'Kiire ylhäällä: alaswing alkaa ennen kuin backswing päättyy',
      'Loppuasento horjuu, paino jää oikealle',
    ],
    progression: 'Kun 7/10 kahdella kerralla, siirry osumakohdan tikkaisiin.',
    regression: 'Palaa 3/4-svingiin samalla metronomirytmillä.',
    nextId: 'strike-location-ladder',
    alternatives: ['three-quarter-swing', 'feet-together-swing'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-full',
    deep: `## Tempo ja rytmi
Novoselin ja Garrityn Tour Tempo -kirja (2004) raportoi, että kiertuepelaajien backswingin ja downswingin kestojen suhde on usein noin 3:1, vaikka kokonaisaika vaihtelee. Tämä on havainnoiva mittaus, ei todiste siitä, että 3:1 aiheuttaa hyviä lyöntejä – mutta se on käyttökelpoinen rytmikehys.

## Käytäntö
- Käytä metronomia tai tempo-sovellusta (esim. äänimerkit, joiden tahtiin backswing ja osuma).
- Kokeile kahta kokonaistempoa (nopeampi/hitaampi) ja valitse se, jolla osuma ja hajonta ovat parhaat.
- Rytmi on **ulkoinen** fokus (ääni), ei kehon osa – sopii Wulfin linjaan.

## Hogan
Hoganin liikettä kuvataan usein nopeaksi ja aktiiviseksi. Täysi svingi on minisvingin laajennus: vartalo vie, kädet pysyvät vartalon edessä, maila kiihtyy vapaasti.

## Tasapaino
Loppuasennon pito 3 sekuntia on yksinkertainen mittari: jos et pysty pitämään sitä, liike tai nopeus ylitti tasapainon rajan.`,
    evidence: 'asiantuntija',
    sources: ['Novosel & Garrity: Tour Tempo (2004)', SRC_WULF, SRC_HOGAN],
    tags: ['tempo', 'rytmi', 'taysi-svingi'],
    searchQuery: 'tour tempo 3 to 1 golf drill',
  },
  {
    id: 'strike-location-ladder',
    name: 'Osumakohdan tikkaat (impact tape / suihke)',
    category: 'swing',
    track: 'swing-core',
    phase: 11,
    goal: 'Osua lavan keskelle johdonmukaisesti mailasta toiseen.',
    cues: [
      'Suihkuta lapa ennen jokaista viittä palloa',
      'Katso jälki jokaisen lyönnin jälkeen',
      'Tähtää lavan keskelle, ei palloon',
    ],
    feel: 'Pallo lähtee lavan keskeltä hiljaa ja raskaasti.',
    dose: { sets: 4, reps: '5 palloa / maila (9i, 7i, 5i, hybridi)', durationMin: 20, restSec: 30, balls: 20 },
    club: '9i → 7i → 5i → hybridi',
    intensity: 3,
    metric: {
      label: 'Osumat keskialueella (n. kolikon kokoinen alue)',
      type: 'percent',
      unit: '%',
      target: '70 %',
      targetValue: 70,
    },
    successCriteria:
      'Vähintään 70 % osumista lavan keskialueella (noin 2–2,5 cm halkaisija keskikohdan ympärillä) koko tikkaissa; tikkaiden askel hyväksytään, kun 4/5 onnistuu.',
    commonErrors: [
      'Kärkiosumat: kädet ja maila karkaavat ulos',
      'Kantaosumat: vartalo lähestyy palloa alaswingissä',
      'Pohjaosumat: matalin kohta ennen palloa',
      'Liian iso kohdealue – mittari ei kerro mitään',
    ],
    progression: 'Kun 70 % kahdella kerralla, siirry aloituslinjan porttiin; pidä tikkaat viikoittaisena testinä.',
    regression: 'Lyhennä tikkaat kahteen mailaan (9i, 7i) ja käytä 3/4-svingiä.',
    nextId: 'start-line-gate',
    alternatives: ['driver-center-strike', 'mid-iron-strike'],
    equipment: ['club', 'balls', 'mat', 'impact-tape'],
    locations: ['sim', 'range'],
    animation: 'swing-34',
    deep: `## Miksi osumakohta ensin
Osumakohta vaikuttaa pallon nopeuteen, spiniin ja lähtösuuntaan. Kärki- tai kantaosuma laskee smash factoria ja aiheuttaa vaihteluita, joita ei voi korjata svingitasolla. Trackmanin materiaali kuvaa, miten lavan keskeltä poikkeava osuma muuttaa sekä pallon nopeutta että kaarta (puumailoilla ns. gear effect, raudoilla vaikutus on pienempi mutta kantomatkan menetys selvä).

## Toteutus
- **Impact tape** tai **jalkasuihke** (kuiva jauhe) lavan pintaan.
- Lyö 5 palloa per maila, kirjaa osumat: keski / kärki / kanta / ylä / ala.
- Jos sama virhe toistuu, valitse **ulkoinen** korjaus: esim. "osu lavan kantaan" (tähtäys kärkiosumiin) tai aseta tii pallon ulkopuolelle esteeksi.

## Tikkaat
Tikkaat etenevät lyhyestä mailasta pitkään, koska pitkä maila paljastaa virheet. Jos askel epäonnistuu, palaa edelliselle askeleelle.

## Mittari
70 % on kova taso 20 hcp:n pelaajalle. Lähtötaso kannattaa mitata ensin ja tavoite asettaa realistisesti.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN, SRC_WULF],
    tags: ['osuma', 'impact-tape', 'testi'],
    searchQuery: 'impact tape strike location drill irons',
  },
  {
    id: 'start-line-gate',
    name: 'Aloituslinjan portti',
    category: 'swing',
    track: 'swing-core',
    phase: 12,
    goal: 'Saada pallo lähtemään valitulle linjalle toistuvasti.',
    cues: [
      'Valitse linja kahden kepin välistä',
      'Lapa kohdistetaan linjaan, vartalo sen mukaan',
      'Katso lähtö – lopputulos toissijainen',
    ],
    feel: 'Pallo lähtee porttiin kuin viivalla.',
    dose: { sets: 3, reps: '10 palloa', durationMin: 18, restSec: 45, balls: 30 },
    club: '8i → 6i',
    intensity: 3,
    metric: {
      label: 'Pallot portista / lähtökulma ±2,5°',
      type: 'count',
      unit: '/10',
      target: '7/10',
      targetValue: 7,
    },
    successCriteria:
      'Simulaattorissa 7/10 lähtökulmaa ±2,5° kohdelinjasta; rangella 7/10 palloa kahden pystykepin välistä (3 m päässä, väli n. 40 cm).',
    commonErrors: [
      'Kohdistus kepin mukaan, ei lavan mukaan',
      'Kaarre sekoitetaan lähtösuuntaan',
      'Liian kapea portti heti alussa',
    ],
    progression: 'Kun 7/10 kahdella kerralla, kavenna porttia (±2°) tai siirry kaarrehallintaan.',
    regression: 'Levennä portti (±4°) ja käytä 3/4-svingiä.',
    nextId: 'curve-control',
    alternatives: ['driver-start-line'],
    equipment: ['club', 'balls', 'mat', 'alignment-sticks', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-34',
    deep: `## Pallon lennon lait
Trackmanin mukaan pallon **lähtösuunta** määräytyy pääosin lavan asennosta osumassa (raudoilla karkeasti noin kolme neljäsosaa, draiverilla enemmän), ja loput mailan radasta. **Kaarre** määräytyy lavan ja radan erosta (face-to-path). Siksi lähtösuunta on paras mittari lavan hallinnalle.

## Portti talvella ja kesällä
- **Simulaattori**: käytä launch monitorin horisontaalista lähtökulmaa. Ei fyysisiä keppejä lyöntilinjalle – kimpoava pallo on vaarallinen.
- **Range**: kaksi pystykeppiä noin 3 m päähän; väli noin 40 cm vastaa noin ±4°. Seiso turvallisesti ja aloita leveästä portista.

## Kohdistus
Kohdista ensin lapa linjaan, sitten jalat, lantio ja hartiat. Monella vartalon linja on huomaamatta oikealla (oikeakätinen) – tarkista maahan asetetulla kepillä.

## Motorinen oppiminen
Portti on selkeä, ulkoinen ja välitön palaute. Pidä huomio portissa, ei käsissä.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN, SRC_WULF],
    safety: 'Älä aseta fyysisiä keppejä tai portteja lyöntilinjalle simulaattorissa tai lähelle – kimpoava pallo voi osua lyöjään.',
    tags: ['lahtosuunta', 'lapa', 'portti'],
    searchQuery: 'golf start line gate drill alignment sticks irons',
  },
  {
    id: 'curve-control',
    name: 'Kaarrehallinta: draw ja fade',
    category: 'swing',
    track: 'swing-core',
    phase: 13,
    goal: 'Tuottaa pyydetty kaarre (draw tai fade) samalla perusliikkeellä.',
    cues: [
      'Draw: lähtö kohteen oikealle, kaarre takaisin',
      'Fade: lähtö kohteen vasemmalle, kaarre takaisin',
      'Muuta kohdistusta, älä svingiä',
    ],
    feel: 'Piirrä kaarre ilmaan ennen lyöntiä.',
    dose: { sets: 2, reps: '5 drawta + 5 fadea, vuorotellen', durationMin: 20, restSec: 45, balls: 20 },
    club: '7i',
    intensity: 3,
    metric: {
      label: 'Oikeansuuntainen kaarre (face-to-path oikealla puolella nollaa)',
      type: 'count',
      unit: '/10',
      target: '6/10',
      targetValue: 6,
    },
    successCriteria:
      '6/10 lyöntiä kaartaa pyydettyyn suuntaan (face-to-path oikean merkkinen) ja päätyy 15 m ikkunaan kohteesta.',
    commonErrors: [
      'Draw yritetään tehdä käsillä – koukku',
      'Fade tuotetaan vetämällä ulkokautta jyrkästi – heikko osuma',
      'Lähtösuunta ja kaarre samalle puolelle (tupla-miss)',
    ],
    progression: 'Kun 6/10 kahdella kerralla, siirry lentokaari-ikkunoihin.',
    regression: 'Tee vain yksi kaarretyyppi (luontainen kaarresi) 10 pallon blokkina.',
    nextId: 'trajectory-windows',
    alternatives: ['start-line-gate'],
    equipment: ['club', 'balls', 'mat', 'alignment-sticks', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-34',
    deep: `## Fysiikka
- **Lähtösuunta** ≈ lavan suunta osumassa.
- **Kaarre** ≈ face-to-path: lapa suljettu suhteessa rataan → draw (oikeakätinen), avoin → fade.
- Draw: rata sisältä ulos, lapa radan vasemmalla puolella mutta kohdelinjan oikealla.
- Fade: rata ulkoa sisään, lapa radan oikealla puolella mutta kohdelinjan vasemmalla.

## Yksinkertaisin tapa
Valmennuskäytännössä yksinkertaisin tapa on muuttaa **alkuasentoa**: vartalo ja rata hieman oikealle (draw) tai vasemmalle (fade), lapa suunnilleen kohteeseen. Perusliike pysyy samana. Tämä sopii Hogan-filosofiaan: vähän tietoista kontrollia lyönnin aikana.

## Miksi vuorotellen
Vuorottelu (draw–fade–draw) lisää kontekstuaalista interferenssiä: suoritus voi tuntua heikommalta harjoituksessa, mutta siirtovaikutus kentälle on tutkimusten mukaan usein parempi kuin blokkiharjoittelussa.

## Huomio
20 hcp:n pelaajalle tärkeintä on tunnistaa oma luontainen kaarre ja pystyä luottamaan siihen. Toinen kaarre on lisätyökalu.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN, SRC_SHEA],
    tags: ['kaarre', 'draw', 'fade', 'face-to-path'],
    searchQuery: 'how to hit draw and fade on command irons trackman',
  },
  {
    id: 'trajectory-windows',
    name: 'Lentokaari-ikkunat (matala / normaali / korkea)',
    category: 'swing',
    track: 'swing-core',
    phase: 14,
    goal: 'Hallita lentokorkeutta kolmessa ikkunassa samalla mailalla.',
    cues: [
      'Matala: pallo taaempana, lyhyt loppu',
      'Korkea: pallo edempänä, pitkä korkea loppu',
      'Ilmoita ikkuna ääneen ennen lyöntiä',
    ],
    feel: 'Loppuasennon korkeus = lentokorkeus.',
    dose: { sets: 3, reps: '3 x (matala, normaali, korkea)', durationMin: 20, restSec: 45, balls: 27 },
    club: '7i',
    intensity: 3,
    metric: {
      label: 'Pyydetyssä lähtökulmaikkunassa',
      type: 'count',
      unit: '/9',
      target: '6/9',
      targetValue: 6,
    },
    successCriteria:
      '6/9 lyöntiä pyydetyssä ikkunassa: 7-raudalla matala ≥ 4° normaalia matalampi lähtökulma, korkea ≥ 3° normaalia korkeampi (normaali = oma keskiarvo).',
    commonErrors: [
      'Matala tehdään nojaamalla varsi liikaa eteen – jyrkkä, paksu osuma',
      'Korkea tehdään nostamalla – ohut tai paksu osuma',
      'Ikkunat eivät eroa toisistaan, koska svingi pysyy identtisenä',
    ],
    progression: 'Kun 6/9 kahdella kerralla, siirry paineen alla -tikkaisiin.',
    regression: 'Harjoittele vain kahta ikkunaa (normaali ja matala).',
    nextId: 'pressure-ladder',
    alternatives: ['knockdown-wind'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-34',
    deep: `## Mikä määrää lentokorkeuden
Lähtökulmaa ohjaa ensisijaisesti **dynamic loft** osumassa (Trackman), ja korkeutta lisäksi pallon nopeus ja spin. Dynamic loftiin vaikuttavat varren kallistus osumassa, attack angle ja osumakohta lavalla.

## Kolme tapaa muuttaa korkeutta
- **Pallon paikka**: taaempana → vähemmän dynamic loftia → matalampi.
- **Loppuasento**: lyhyt, matala loppu tuottaa usein vähemmän dynamic loftia; korkea loppu enemmän.
- **Mailan valinta**: yhtä mailaa pidempi ja pehmeämpi svingi = matalampi lento (ks. knockdown).

## Miksi kolme ikkunaa
Kentällä tarvitaan matalaa tuuleen ja puiden alta, korkeaa esteiden yli ja pehmeälle viheriölle. Ikkunat ovat myös hyvä variaatioharjoitus: sama maila, eri tehtävä.

## Mittari
Määritä oma normaali lähtökulma 5 pallosta. 7-raudan lähtökulma vaihtelee pelaajittain; lähtötaso on tärkeämpi kuin taulukkoarvo.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN, SRC_GUADAGNOLI],
    tags: ['lentokorkeus', 'dynamic-loft', 'variaatio'],
    searchQuery: 'three trajectories drill low normal high iron',
  },
  {
    id: 'pressure-ladder',
    name: 'Paineen alla -tikkaat',
    category: 'swing',
    track: 'swing-core',
    phase: 15,
    goal: 'Siirtää rangetaito tilanteeseen, jossa epäonnistumisella on seuraus.',
    cues: [
      'Täysi rutiini jokaiseen palloon',
      'Yksi pallo, yksi mahdollisuus',
      'Epäonnistuminen = taso alas',
    ],
    feel: 'Sama rutiini, sama rytmi – riippumatta tasosta.',
    dose: { sets: 1, reps: 'Kunnes taso 6 tai 30 palloa', durationMin: 25, balls: 30 },
    club: 'Vaihtuu tasoittain',
    intensity: 3,
    metric: {
      label: 'Saavutettu taso (1–6)',
      type: 'number',
      unit: 'taso',
      target: 'Taso 5',
      targetValue: 5,
    },
    successCriteria:
      'Taso 5 saavutetaan 30 pallon sisällä. Tasot: 1) 9i 15 m ikkuna, 2) 7i 20 m, 3) 7i lähtöportti ±3°, 4) 5i 25 m, 5) hybridi 25 m, 6) draiveri 30 m väylä. Jokaiselle tasolle 2 onnistumista putkeen.',
    commonErrors: [
      'Rutiini lyhenee paineen kasvaessa',
      'Taso alas -sääntöä ei noudateta',
      'Liian helpot ikkunat – ei painetta',
    ],
    progression: 'Kun taso 6 saavutetaan kahdella kerralla, kavenna ikkunoita 20 %.',
    regression: 'Levennä ikkunoita 30 % tai vaadi vain yksi onnistuminen per taso.',
    alternatives: ['pre-shot-routine', 'sim-random-course', 'pressure-putting-game'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-full',
    deep: `## Miksi paine harjoituksessa
Taito, joka toimii vain rangella rennossa tilassa, ei välttämättä siirry kentälle. Paineen alla -harjoittelussa harjoittelutilanteeseen lisätään seuraus (taso alas, aloitus alusta). Tämä tuo harjoitteluun samaa kuin kentällä: yksi pallo, yksi mahdollisuus.

## Motorinen oppiminen
- **Challenge point** (Guadagnoli & Lee): oppiminen on tehokkainta, kun tehtävä on oikean vaikea suhteessa taitotasoon. Tasot säädetään niin, että onnistumisprosentti on noin puolet.
- **Rutiini** vakauttaa suoritusta: täysi pre-shot-rutiini jokaiseen palloon.

## Ulkoinen fokus paineessa
Paineessa huomio kääntyy helposti kehoon ("älä anna käsien kääntyä"). Wulfin katsauksessa ulkoinen fokus on yhteydessä parempaan suoritukseen myös paineen alla. Pidä ajatus kohteessa tai pallon lennossa.

## Seuranta
Kirjaa saavutettu taso ja pallomäärä. Kehityksen merkki: sama taso vähemmillä palloilla tai korkeampi taso.`,
    evidence: 'asiantuntija',
    sources: [SRC_GUADAGNOLI, SRC_WULF, SRC_SCHMIDT],
    tags: ['paine', 'siirtovaikutus', 'peli'],
    searchQuery: 'golf pressure practice game range ladder',
  },

  // ───────────────────────────── SVINGIN TUKIHARJOITTEET ─────────────────────────────
  {
    id: 'pump-drill',
    name: 'Pump drill',
    category: 'swing',
    goal: 'Opetella siirtymä ylhäältä alas niin, että kädet tulevat alas vartalon edessä ilman heittoa.',
    cues: [
      'Ylös, pumppaa alas lantion korkeudelle, takaisin ylös',
      'Toinen pumppu, sitten lyönti suoraan läpi',
      'Pumpussa kahva osoittaa palloa kohti',
    ],
    feel: 'Kädet putoavat, vartalo kääntää.',
    dose: { sets: 3, reps: '6 palloa', durationMin: 12, restSec: 45, balls: 18 },
    club: '7i',
    intensity: 2,
    metric: {
      label: 'Puhtaat osumat',
      type: 'count',
      unit: '/10',
      target: '7/10',
      targetValue: 7,
    },
    successCriteria: '7/10 puhdasta osumaa (pallo ensin) ja lähtösuunta ±10 m kohteesta.',
    commonErrors: [
      'Pumppu tehdään käsillä, vartalo seisoo',
      'Ranteet vapautuvat pumpussa – kulma katoaa',
      'Lyönti jää heikoksi, koska rytmi katkeaa',
    ],
    progression: 'Kun 7/10, tee yksi pumppu ja sitten ilman pumppua samalla tuntumalla.',
    regression: 'Tee pumput ilman palloa ja lyö vasta joka toisella kerralla.',
    alternatives: ['right-arm-rotation', 'step-drill'],
    equipment: ['club', 'balls', 'mat'],
    locations: ['sim', 'range', 'home'],
    animation: 'pump-drill',
    deep: `## Mitä pump drill opettaa
Pumppu eristää alaswingin alun: kädet ja maila laskeutuvat yläasennosta lantion korkeudelle, kun vartalo aloittaa kierron. Se on yleinen valmennusväline siirtymän järjestyksen ja ranteiden kulman säilyttämisen opetteluun.

## Yhteys hypoteesiin D
Pumpun aikana oikea kyynärpää laskeutuu kohti oikeaa lonkkaa. Harjoite antaa tilaisuuden kokeilla, miltä hypoteesin D mukainen kyynärpään laskeutuminen tuntuu ilman lyönnin painetta. Se ei todista hypoteesia – se antaa tunteen, jota voi testata.

## Kinemaattinen sekvenssi
Biomekaniikan mittauksissa (esim. TPI:n ja Cheethamin ym. kinemaattisen sekvenssin tutkimukset) hyvät pelaajat kiihdyttävät tyypillisesti lantion, rintakehän, käsivarret ja mailan tässä järjestyksessä. Pump drill ei suoraan tuota tätä, mutta auttaa estämään käsien ennenaikaisen aloituksen.

## Käytännössä
Pidä liike rytmikkäänä – pitkä tauko pumppujen välillä tekee lyönnistä irrallisen. Kotona: ilman palloa, maila kevyesti mattoon.`,
    evidence: 'asiantuntija',
    sources: ['TPI: kinemaattinen sekvenssi', 'Cheetham ym. 2008: kinemaattisen sekvenssin vertailu amatöörit vs. ammattilaiset', SRC_WULF],
    tags: ['tuki', 'siirtyma', 'sekvenssi'],
    searchQuery: 'golf pump drill transition',
  },
  {
    id: 'step-drill',
    name: 'Step drill (askelharjoite)',
    category: 'swing',
    goal: 'Opetella painonsiirron ja alaswingin aloituksen järjestys: alavartalo ensin, maila viimeisenä.',
    cues: [
      'Aloita jalat yhdessä',
      'Backswingin aikana vasen jalka askeltaa kohteeseen',
      'Askel maahan – sitten vasta lyönti',
    ],
    feel: 'Askel käynnistää lyönnin.',
    dose: { sets: 3, reps: '6 palloa', durationMin: 12, restSec: 45, balls: 18 },
    club: '7i',
    intensity: 3,
    metric: {
      label: 'Puhtaat osumat askeleen kanssa',
      type: 'count',
      unit: '/10',
      target: '7/10',
      targetValue: 7,
    },
    successCriteria: '7/10 puhdasta osumaa, loppuasennossa paino vasemmalla ja tasapaino 3 s.',
    commonErrors: [
      'Askel ja lyönti samanaikaisesti – ei järjestystä',
      'Liian pitkä askel – pää siirtyy liikaa',
      'Vartalo kääntyy askeleen mukana liian aikaisin auki',
    ],
    progression: 'Kun 7/10, lyö 3 normaalia palloa jokaisen askelpallon jälkeen samalla tuntumalla.',
    regression: 'Tee ilman palloa, tai lyhennä svingi 3/4:ksi.',
    alternatives: ['step-through-speed', 'pump-drill', 'feet-together-swing'],
    equipment: ['club', 'balls', 'mat'],
    locations: ['sim', 'range'],
    animation: 'step-drill',
    deep: `## Mitä harjoite tekee
Step drill on yleinen valmennusväline, joka korostaa alavartalon aloitusta: vasemman jalan askel ja maakontakti tapahtuvat backswingin lopussa, ennen kuin kädet ja maila tulevat alas. Liike muistuttaa heittoa tai pesäpallolyöntiä, joissa askel edeltää käsien liikettä.

## Biomekaniikka
Voimalevymittauksissa hyvät pelaajat siirtävät painetta kohti etujalkaa jo backswingin lopussa ja alaswingin alussa. Askel liioittelee tätä ja tekee järjestyksen tunnettavaksi. Five Lessonsin parafraasi: alaswing alkaa lantiosta – askel on yksi tapa tuntea se.

## Ero nopeusharjoitteeseen
Tämä harjoite on **liikkeen järjestys** -harjoite, ei maksiminopeus. Nopeusversio on erillinen harjoite (step-through-speed).

## Riskit
Liian pitkä askel voi viedä pään ja yläkehon kohteen puolelle, jolloin matalin kohta siirtyy ja osuma ohenee. Pidä askel noin lantion levyisenä.`,
    evidence: 'asiantuntija',
    sources: [SRC_HOGAN, 'TPI: kinemaattinen sekvenssi', 'Voimalevytutkimukset golfsvingissä (yleiskuvaus)'],
    tags: ['tuki', 'painonsiirto', 'sekvenssi'],
    searchQuery: 'golf step drill weight shift sequence',
  },
  {
    id: 'feet-together-swing',
    name: 'Jalat yhdessä',
    category: 'swing',
    goal: 'Parantaa tasapainoa ja keskitettyä kiertoa: kierto ilman sivuttaisliukumista.',
    cues: [
      'Jalat lähes kiinni toisissaan',
      'Kierrä paikallaan, älä liuku sivulle',
      'Pidä loppuasento kolme sekuntia',
    ],
    feel: 'Pyörit kuin tappi, et heilu kuin heiluri.',
    dose: { sets: 3, reps: '8 palloa', durationMin: 12, restSec: 45, balls: 24 },
    club: '8i',
    intensity: 2,
    metric: {
      label: 'Loppuasento tasapainossa 3 s',
      type: 'count',
      unit: '/10',
      target: '8/10',
      targetValue: 8,
    },
    successCriteria: '8/10 lyöntiä loppuasento pysyy 3 s horjumatta ja osuma on puhdas.',
    commonErrors: [
      'Liian iso svingi – tasapaino katoaa',
      'Ylävartalo heiluu sivuttain',
      'Liike muuttuu pelkäksi käsisvingiksi',
    ],
    progression: 'Kun 8/10, lyö 3/4-svingillä ja sitten normaalilla asennolla samalla tuntumalla.',
    regression: 'Puolikas svingi tai ilman palloa.',
    alternatives: ['step-drill', 'mirror-reps-noball'],
    equipment: ['club', 'balls', 'mat'],
    locations: ['sim', 'range', 'home'],
    animation: 'feet-together',
    deep: `## Mitä harjoite opettaa
Kun jalat ovat yhdessä, tukipinta on pieni. Jos ylävartalo liukuu sivuttain tai kädet riuhtaisevat, tasapaino pettää heti. Harjoite antaa siis välittömän ja rehellisen palautteen.

## Hogan-yhteys
Kompakti, vartalovetoinen liike toimii myös kapealla tukipinnalla: kierto tuottaa liikkeen, ja kädet pysyvät vartalon edessä. Jos tämä onnistuu, liikkeessä ei ole liikaa sivuttaista liukumista.

## Rajoitukset
Jalat yhdessä ei tuota normaalia nopeutta, eikä se korvaa painonsiirtoa normaaliasennossa. Se on **tasapaino- ja keskitys**harjoite. Yhdistä step drilliin, joka taas korostaa painonsiirtoa – yhdessä ne opettavat "kierrä ja siirrä, älä liu'u".

## Mittari
Loppuasennon pito on yksinkertainen ja luotettava mittari. Kirjaa myös osuma.`,
    evidence: 'asiantuntija',
    sources: [SRC_HOGAN, SRC_WULF],
    tags: ['tuki', 'tasapaino', 'kierto'],
    searchQuery: 'feet together golf drill balance',
  },
  {
    id: 'right-hand-only',
    name: 'Oikea käsi yksin',
    category: 'swing',
    goal: 'Tuntea oikean käsivarren rooli: kyynärpää laskeutuu, ranteen kulma säilyy ja käsi vapautuu kiertämällä, ei työntämällä.',
    cues: [
      'Ote alempaa, vasen käsi oikean olkapään päällä',
      'Kyynärpää laskee kohti oikeaa lonkkaa',
      'Kämmen osoittaa kohteeseen osumassa',
    ],
    feel: 'Kuin heittäisit sivukäden heiton maata pitkin.',
    dose: { sets: 3, reps: '8 palloa puolikkaalla svingillä', durationMin: 12, restSec: 60, balls: 24 },
    club: '9i tai PW',
    intensity: 2,
    metric: {
      label: 'Puhtaat osumat yhdellä kädellä',
      type: 'count',
      unit: '/10',
      target: '6/10',
      targetValue: 6,
    },
    successCriteria: '6/10 puhdasta osumaa puolikkaalla svingillä; pallo lähtee ±10 m kohteesta.',
    commonErrors: [
      'Ranne heittää mailan aikaisin – paksu osuma',
      'Käsi työntää pallon rinnan poikki',
      'Liian iso svingi yhdellä kädellä',
    ],
    progression: 'Kun 6/10, lyö 3 yhden käden palloa + 3 normaalia vuorotellen.',
    regression: 'Ilman palloa harjaten mattoa; sitten tiiltä.',
    alternatives: ['right-arm-rotation', 'left-hand-only'],
    equipment: ['club', 'balls', 'mat'],
    locations: ['sim', 'range'],
    animation: 'right-arm-only',
    deep: `## Mihin oikean käden harjoite sopii
Oikean käden harjoite on yleinen tapa tuntea taemman käden rooli: se kantaa mailaa backswingissä, laskeutuu alaswingissä ja vapauttaa mailan osuman jälkeen. Se liittyy suoraan käyttäjän hypoteesiin D (olkavarren kierto ja kyynärpään laskeutuminen).

## Erota liikkeet
- **Olkavarsi** kiertyy (ulko-/sisäkierto) ja lähenee kylkeä.
- **Kyynärnivel** ojentuu osuman tienoilla.
- **Kyynärvarsi** pronatoituu release-vaiheessa.
- **Ranne** pysyy ojennuksessa (taaksepäin taipuneena) osumaan asti.

Jos ranteen kulma katoaa aikaisin, maila osuu maahan ennen palloa. Jos käsi työntyy rinnan poikki, rata menee ulkokautta.

## "Sivukäden heitto" -mielikuva
Mielikuva on valmennustyökalu, ei biomekaaninen väite. Heittoliikkeessä on samankaltainen olkavarren kierto ja kyynärpään asema, mutta golfissa molemmat kädet ovat mailassa.

## Turvallisuus
Yhden käden lyönti kuormittaa kyynärpäätä ja rannetta. Pidä svingi lyhyenä ja määrä kohtuullisena.`,
    evidence: 'asiantuntija',
    sources: [SRC_AMG, SRC_HOGAN, SRC_WULF],
    safety: 'Pidä volyymi kohtuullisena. Kipu kyynärpään sisäsivulla tai ranteessa → lopeta.',
    tags: ['tuki', 'oikea-kasi', 'hypoteesi-d'],
    searchQuery: 'trail arm only golf drill',
  },
  {
    id: 'left-hand-only',
    name: 'Vasen käsi yksin',
    category: 'swing',
    goal: 'Tuntea vasemman käden ja vartalon yhteys: vartalo kääntää käsivartta ja lapa pysyy vakaana osumassa.',
    cues: [
      'Ote alempaa, oikea käsi taskussa',
      'Rintakehä kääntää käsivartta',
      'Käsivarsi pitkä osuman läpi',
    ],
    feel: 'Vasen käsivarsi on kiinni rinnassa ja kulkee sen mukana.',
    dose: { sets: 3, reps: '8 palloa puolikkaalla svingillä', durationMin: 12, restSec: 60, balls: 24 },
    club: '9i tai PW',
    intensity: 2,
    metric: {
      label: 'Puhtaat osumat yhdellä kädellä',
      type: 'count',
      unit: '/10',
      target: '6/10',
      targetValue: 6,
    },
    successCriteria: '6/10 puhdasta osumaa puolikkaalla svingillä; ei kyynärpään taivutusta ulos osumassa.',
    commonErrors: [
      'Kyynärpää taipuu ja nousee ulos ("chicken wing")',
      'Ranne taipuu taaksepäin osumassa – lapa aukeaa ja loft kasvaa',
      'Käsivarsi heiluu irti vartalosta',
    ],
    progression: 'Kun 6/10, lyö vuorotellen 3 vasemman käden ja 3 normaalia palloa.',
    regression: 'Ilman palloa, mailan pää harjaten mattoa.',
    alternatives: ['right-hand-only', 'two-hand-unit'],
    equipment: ['club', 'balls', 'mat'],
    locations: ['sim', 'range'],
    animation: 'left-arm-only',
    deep: `## Mitä vasen käsi opettaa
Edemmän käden harjoite paljastaa, kääntääkö vartalo käsivartta vai yrittääkö käsi tehdä työn itse. Kun vartalo pysähtyy, käsivarsi joutuu taipumaan (chicken wing) tai ranne kääntymään.

## Hypoteesi E
Käyttäjän hypoteesissa E vasemman kyynärpään kärki osoittaa osumassa enemmän kohteeseen päin. Tässä harjoitteessa näet, mistä kärjen suunta syntyy: olkavarren kierrosta (käsivarsi pysyy pitkänä) vai kyynärnivelen koukistuksesta (chicken wing). Edellinen voi olla neutraali tai hyödyllinen, jälkimmäinen yleensä haitallinen.

## Ranne
Osumassa edemmän käden ranne on tyypillisesti suorana tai lievässä koukistuksessa (kämmenen suuntaan). Taaksepäin taipunut ranne lisää dynamic loftia ja avaa lapaa. Five Lessons käsittelee vasemman ranteen asentoa osumassa (parafraasi: ranne on kääntynyt niin, että rannekaari kohoaa kohti kohdetta) – tarkka tulkinta on kiistelty.

## Turvallisuus
Yhden käden lyönti kuormittaa edemmän käden rannetta (erityisesti pikkusormen puolta). Kohtuullinen määrä, lyhyt svingi.`,
    evidence: 'asiantuntija',
    sources: [SRC_HOGAN, SRC_TRACKMAN],
    safety: 'Edemmän käden ranteen pikkusormen puoleinen kipu on golfissa yleinen rasitusoire – lopeta, jos kipua ilmenee.',
    tags: ['tuki', 'vasen-kasi', 'hypoteesi-e'],
    searchQuery: 'lead arm only golf drill',
  },
  {
    id: 'mirror-reps-noball',
    name: 'Ilman palloa -toistot peilin edessä',
    category: 'swing',
    goal: 'Tehdä suuri määrä laadukkaita toistoja kotona ja tarkistaa avainasennot peilistä.',
    cues: [
      'Hidas toisto: pysähdy tarkistuspisteeseen, katso peiliin',
      'Täysi rytmi: katse kohteessa, ei peilissä',
      'Vuorottele hidas ja täysi',
    ],
    feel: 'Tarkista hitaasti, liiku vapaasti.',
    dose: { sets: 3, reps: '5 hidasta + 5 täyttä rytmiä', durationMin: 15, restSec: 30 },
    club: '7i tai lyhyt harjoitusmaila',
    intensity: 1,
    metric: {
      label: 'Hitaat toistot, joissa tarkistuspiste osuu',
      type: 'count',
      unit: '/15',
      target: '12/15',
      targetValue: 12,
    },
    successCriteria:
      '12/15 hitaasta toistosta tarkistuspiste (esim. varsi vaakatasossa, kärki ylös; ylhäällä oikea kyynärpää alaspäin; osuma-asento) täyttyy peilistä katsottuna.',
    commonErrors: [
      'Katsotaan peiliin täyden rytmin aikana – liike jäykistyy',
      'Liian monta tarkistuspistettä yhdellä kerralla',
      'Ei vuorottelua – vain hidasta liikettä',
    ],
    progression: 'Kun 12/15, vaihda tarkistuspiste seuraavaan tai siirrä toistot pallolle.',
    regression: 'Yksi tarkistuspiste, vain hitaita toistoja.',
    alternatives: ['hogan-mini-noclub', 'hogan-mini-club'],
    equipment: ['club'],
    locations: ['home'],
    animation: 'swing-full',
    deep: `## Miksi peili ja ilman palloa
Talvella kotiharjoittelu on edullinen tapa tehdä paljon toistoja. Peili antaa välittömän palautteen asennoista. Riski on, että huomio jää kehoon (sisäinen fokus), joka Wulfin katsauksen mukaan tuottaa keskimäärin heikompaa suoritusta ja oppimista.

## Ratkaisu: vuorottelu
1. **Hidas toisto**: pysähdy yhteen tarkistuspisteeseen, katso peiliin, korjaa.
2. **Täysi rytmi**: tee liike katse kuviteltuun kohteeseen tai mailanpään ääneen ("swish" pallon jälkeen). Ei peiliä.

Näin tarkistus tapahtuu hitaasti, mutta varsinainen liike tehdään ulkoisella fokuksella.

## Tarkistuspisteet (yksi kerrallaan)
- Alkuasento: selän kallistus, käsivarret rennosti, kyynärpäät kohti lonkkia (Five Lessonsin parafraasi).
- Varsi vaakatasossa backswingissä: kärki suunnilleen ylös.
- Yläasento: oikea kyynärpää osoittaa suunnilleen maata kohti.
- Osuma-asento: lantio auki, kädet vasemman reiden edessä.

## Määrä
Ilman palloa -toistot ovat matalakuormitteisia, mutta yli 100 toistoa päivässä alkaa kuormittaa kyynärpäitä ja alaselkää.`,
    evidence: 'asiantuntija',
    sources: [SRC_WULF, SRC_HOGAN, SRC_SCHMIDT],
    tags: ['tuki', 'koti', 'talvi', 'peili'],
    searchQuery: 'golf mirror drill checkpoints at home',
  },
  {
    id: 'random-practice-clubs-targets',
    name: 'Satunnaistettu harjoittelu: mailat ja kohteet vaihtuvat',
    category: 'swing',
    goal: 'Parantaa taidon siirtymistä kentälle vaihtamalla mailaa, kohdetta ja lyöntityyppiä jokaisella pallolla.',
    cues: [
      'Joka pallo eri maila tai eri kohde',
      'Täysi rutiini jokaiseen palloon',
      'Kirjaa tulos – älä korjaa kesken',
    ],
    feel: 'Jokainen lyönti on ensimmäinen lyönti.',
    dose: { sets: 1, reps: '20 palloa, satunnainen järjestys', durationMin: 30, balls: 20 },
    club: '9i, 7i, 5i, hybridi, 3w, draiveri',
    intensity: 3,
    metric: {
      label: 'Pallot kohdeikkunassa',
      type: 'percent',
      unit: '%',
      target: '50 %',
      targetValue: 50,
    },
    successCriteria:
      'Vähintään 50 % palloista kohdeikkunassa (rauta: ±10 % kantomatkasta ja 15–20 m sivulle; draiveri: 30 m väylä), täysi rutiini jokaisessa.',
    commonErrors: [
      'Sama maila monta kertaa peräkkäin – muuttuu blokiksi',
      'Ei rutiinia: lyödään nopeasti peräkkäin',
      'Lopetetaan heti kun tulos tuntuu huonolta',
    ],
    progression: 'Kun 50 % kahdella kerralla, kavenna ikkunoita tai lisää lyöntityyppejä (kaarre, korkeus).',
    regression: 'Vaihda maila joka kolmannen pallon jälkeen (sarjaharjoittelu) satunnaisen sijaan.',
    alternatives: ['block-vs-random-practice', 'sim-random-course', 'sim-scoring-round'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-full',
    deep: `## Kontekstuaalinen interferenssi
Shean ja Morganin (1979) klassisessa tutkimuksessa satunnaisessa järjestyksessä harjoitelleet suoriutuivat harjoitusvaiheessa heikommin kuin blokkijärjestyksessä harjoitelleet, mutta paremmin retentio- ja siirtotesteissä. Ilmiötä kutsutaan kontekstuaaliseksi interferenssiksi.

## Mitä tiedetään urheilusta
Sovelletuissa urheilututkimuksissa vaikutus on ollut vaihtelevampi kuin laboratoriossa (ks. Magill & Hall 1990 -katsaus). Porter ja Magill (2010) raportoivat, että interferenssin **asteittainen** lisääminen (blokki → sarja → satunnainen) toimi golf-tyyppisissä tehtävissä hyvin myös aloittelijoilla.

## Challenge point
Guadagnolin ja Leen kehyksen mukaan optimaalinen vaikeus riippuu taitotasosta: aloittelija hyötyy helpommasta (enemmän blokkia), kokeneempi vaikeammasta (enemmän satunnaista). Yhden vuoden pelikokemuksella sekoitus on järkevä.

## Käytännössä
- Kirjoita lista: maila + kohde + lyöntityyppi. Arvo järjestys.
- Täysi rutiini jokaiseen palloon – rutiini kuuluu taitoon.
- Hyväksy, että tulos näyttää harjoituksessa heikommalta kuin blokissa.`,
    evidence: 'tutkimus',
    sources: [SRC_SHEA, 'Magill & Hall 1990: kontekstuaalisen interferenssin katsaus', 'Porter & Magill 2010: asteittain kasvava interferenssi', SRC_GUADAGNOLI],
    tags: ['motorinen-oppiminen', 'variaatio', 'siirtovaikutus'],
    searchQuery: 'random practice golf contextual interference',
  },
  {
    id: 'block-vs-random-practice',
    name: 'Blokki vs. satunnainen – harjoittelun erottelu',
    category: 'swing',
    goal: 'Jakaa harjoituskerta tietoisesti tekniikkaosaan (blokki) ja siirto-osaan (satunnainen) ja mitata oppiminen retentiotestillä.',
    cues: [
      'Ensin blokki: yksi tekniikkatavoite, yksi maila',
      'Sitten satunnainen: maila ja kohde vaihtuvat',
      'Seuraavana päivänä: 10 kylmää palloa testinä',
    ],
    feel: 'Blokki rakentaa, satunnainen testaa.',
    dose: { sets: 2, reps: 'Blokki 20 palloa + satunnainen 30 palloa', durationMin: 45, balls: 50 },
    club: 'Vaihtuu',
    intensity: 3,
    metric: {
      label: 'Retentiotesti seuraavana päivänä: pallot ikkunassa',
      type: 'count',
      unit: '/10',
      target: '6/10',
      targetValue: 6,
    },
    successCriteria:
      'Seuraavan päivän ensimmäiset 10 palloa (ilman lämmittelylyöntejä harjoitettavalla mailalla) ovat 6/10 ikkunassa; tulos kirjataan ja verrataan blokkiosan tulokseen.',
    commonErrors: [
      'Blokin hyvä tulos tulkitaan oppimiseksi',
      'Koko harjoitus tehdään blokkina',
      'Retentiotestiä ei tehdä – oppimista ei mitata',
    ],
    progression: 'Kun retentio ≥ 6/10 kahdella testillä, vähennä blokkiosuutta (1/3 → 1/4).',
    regression: 'Lisää sarjaharjoittelua (vaihto 3 pallon välein) satunnaisen sijaan.',
    alternatives: ['random-practice-clubs-targets', 'sim-random-course'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-full',
    deep: `## Suoritus vs. oppiminen
Motorisen oppimisen keskeinen erottelu (Schmidt & Lee): **suoritus** harjoituksen aikana ei ole sama kuin **oppiminen**. Oppiminen näkyy retentiotestissä (myöhemmin, ilman harjoituksen apuja) ja siirtotestissä (uudessa tilanteessa).

## Blokki
Blokkiharjoittelu (sama maila, sama kohde, peräkkäin) tuottaa harjoituksessa hyviä tuloksia ja on hyödyllinen, kun opetellaan uutta liikettä tai muutosta. Riski: rangen hyvä tunne ei siirry kentälle.

## Satunnainen
Satunnaisessa harjoittelussa jokainen lyönti vaatii uuden suunnitelman. Suoritus harjoituksessa heikkenee, mutta laboratoriotutkimuksissa retentio ja siirto ovat usein paremmat (Shea & Morgan 1979). Urheilussa näyttö on vaihtelevampaa, mutta suunta on samansuuntainen.

## Malli Max Outissa
- 1/3 blokki (tekniikkatavoite, esim. Hogan-polun vaihe)
- 2/3 satunnainen (sama tavoite eri mailoilla ja kohteilla)
- Retentiotesti seuraavana päivänä: 10 kylmää palloa

Retentiotulos on se luku, joka kertoo, opitko.`,
    evidence: 'tutkimus',
    sources: [SRC_SCHMIDT, SRC_SHEA, 'Porter & Magill 2010: asteittain kasvava interferenssi', SRC_GUADAGNOLI],
    tags: ['motorinen-oppiminen', 'retentio', 'harjoitussuunnittelu'],
    searchQuery: 'blocked vs random practice golf retention',
  },

  // ───────────────────────────── DRIVER ─────────────────────────────
  {
    id: 'driver-setup-attack',
    name: 'Draiverin alkuasento ja attack angle',
    category: 'driver',
    track: 'driver',
    phase: 1,
    goal: 'Tuottaa nouseva attack angle muuttamalla alkuasentoa, ei svingiä.',
    cues: [
      'Pallo vasemman kantapään kohdalla',
      'Puolet pallosta lavan yläreunan yläpuolella',
      'Oikea olkapää alempana, pää pallon takana',
      'Sama liike kuin raudoilla',
    ],
    feel: 'Pää pallon takana, pallo kaaren noususuunnassa.',
    dose: { sets: 3, reps: '8 palloa', durationMin: 20, restSec: 60, balls: 24 },
    club: 'Draiveri',
    intensity: 3,
    metric: {
      label: 'Attack angle (keskiarvo)',
      type: 'number',
      unit: '°',
      target: '≥ +1°',
      targetValue: 1,
      higherIsBetter: true,
    },
    successCriteria:
      'Attack anglen keskiarvo ≥ +1° (myöhemmin +2…+4°) ilman, että smash factor laskee alle 1,42.',
    commonErrors: [
      'Pallo liian takana – kaari osuu laskevana',
      'Ylävartalo liukuu kohteeseen alaswingissä – kallistus katoaa',
      'Nosto yläkautta: yritetään "lyödä ylös" käsillä',
    ],
    progression: 'Kun keskiarvo ≥ +1° kahdella kerralla, siirry rautamailoista draiveriin -siltaan.',
    regression: 'Lyö 3/4-svingillä ja korkeammalta tiiltä; tarkista pallon paikka kepillä.',
    nextId: 'iron-to-driver-bridge',
    alternatives: ['driver-launch-spin', 'driver-center-strike'],
    equipment: ['club', 'balls', 'tees', 'mat', 'launch-monitor', 'alignment-sticks'],
    locations: ['sim', 'range'],
    animation: 'swing-driver',
    deep: `## Sama liike, eri alkuasento
Svingin matalin kohta on suunnilleen samassa paikassa suhteessa vartaloon riippumatta mailasta (hieman rintalastan etupuolella). Raudoilla pallo on ennen matalinta kohtaa → osuma laskevana. Draiverilla pallo siirretään matalimman kohdan **jälkeen** → osuma nousevana. Perusliikettä ei tarvitse muuttaa – alkuasento tekee työn.

## Alkuasennon muutokset
- **Pallon paikka**: vasemman kantapään sisäreunan kohdalla.
- **Tii-korkeus**: noin puolet pallosta lavan yläreunan yläpuolella.
- **Selkärangan kallistus**: oikea olkapää hieman alempana, pää pallon takana.
- **Leveämpi asento**: tukee suurempaa nopeutta.

## Miksi nouseva attack angle
Trackmanin aineistojen mukaan samalla mailanpään nopeudella nouseva attack angle ja matalampi spin tuottavat pidemmän kantomatkan. Mitä hitaampi nopeus, sitä tärkeämpää on optimoida lähtöolosuhteet. Trackmanin kiertuekeskiarvoissa naiskiertueen draiveri-AoA on ollut selvästi miesten kiertuetta nousevampi.

## Mittari
Simulaattorien attack angle -mittaus vaihtelee laitteittain. Seuraa omaa trendiä samalla laitteella.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN, SRC_BROADIE],
    tags: ['draiveri', 'attack-angle', 'alkuasento'],
    searchQuery: 'driver setup positive attack angle ball position tee height',
  },
  {
    id: 'iron-to-driver-bridge',
    name: 'Rautamailoista draiveriin -silta',
    category: 'driver',
    track: 'driver',
    phase: 2,
    goal: 'Säilyttää sama perusliike ja rytmi, kun maila pitenee 7-raudasta draiveriin.',
    cues: [
      'Sama rytmi joka mailalla',
      'Vain alkuasento muuttuu',
      'Keskiosuma ennen nopeutta',
    ],
    feel: 'Draiveri on vain pidempi 7-rauta, jolla lyödään tiiltä.',
    dose: { sets: 2, reps: '5 palloa: 7i → 5i/hybridi → 3w → draiveri', durationMin: 25, restSec: 45, balls: 40 },
    club: '7i, 5i tai hybridi, 3w, draiveri',
    intensity: 3,
    metric: {
      label: 'Mailat, joilla 4/5 keskiosumaa',
      type: 'count',
      unit: '/4',
      target: '3/4',
      targetValue: 3,
    },
    successCriteria: 'Vähintään 3/4 mailasta saavuttaa 4/5 keskiosumaa (suihke tai smash factor -raja) samalla rytmillä.',
    commonErrors: [
      'Draiverilla svingi muuttuu – kiire ja voima',
      'Puumailalla pallo maasta kuin draiverilla – ohuet osumat',
      'Rytmi kiihtyy mailan pidetessä',
    ],
    progression: 'Kun 3/4 kahdella kerralla, siirry draiverin keskiosumaan.',
    regression: 'Lyhennä silta: 7i → hybridi → draiveri, 3/4-svingi.',
    nextId: 'driver-center-strike',
    alternatives: ['strike-location-ladder', 'driver-setup-attack'],
    equipment: ['club', 'balls', 'tees', 'mat', 'impact-tape', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-driver',
    deep: `## Miksi silta
Moni pelaaja lyö raudoilla rauhallisesti, mutta muuttaa liikettä draiverin kohdalla: kiire, voima ja ylävartalon heitto. Silta rakentaa jatkumon: sama rytmi, sama perusliike, vain alkuasento ja mailan pituus muuttuvat.

## Alkuasento mailoittain
- **7i**: pallo keskellä, osuma laskevana.
- **5i / hybridi**: pallo hieman keskeltä eteenpäin, loivempi laskeva tai lähes vaakatasoinen.
- **3w maasta tai matalalta tiiltä**: pallo edempänä, lähes vaakatasoinen osuma.
- **Draiveri**: pallo vasemman kantapään kohdalla, korkea tii, nouseva osuma.

## Rytmi
Käytä samaa tempo-rytmiä (esim. 3:1 metronomilla) kaikilla mailoilla. Kokonaisaika saa pidentyä hieman pidemmällä mailalla, mutta suhde pysyy.

## Mittari
Simulaattorissa smash factor on hyvä keskiosuman korvike: 7i noin 1,33–1,38, draiveri 1,44–1,50 (raja-arvo laitteen ja pallon mukaan). Suihke lavalla on suorempi mittari.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN, 'Novosel & Garrity: Tour Tempo (2004)'],
    tags: ['draiveri', 'silta', 'rytmi'],
    searchQuery: 'same swing iron to driver drill',
  },
  {
    id: 'driver-center-strike',
    name: 'Draiverin keskiosuma',
    category: 'driver',
    track: 'driver',
    phase: 3,
    goal: 'Nostaa smash factor tasolle, jossa nopeus muuttuu pallon nopeudeksi.',
    cues: [
      'Suihkuta lapa – katso jälki joka lyönnillä',
      'Kohdista pallo lavan keskelle alkuasennossa',
      '85 % nopeus ensin, sitten 100 %',
    ],
    feel: 'Pallo lähtee hiljaa ja raskaasti.',
    dose: { sets: 3, reps: '6 palloa', durationMin: 20, restSec: 60, balls: 18 },
    club: 'Draiveri',
    intensity: 3,
    metric: {
      label: 'Smash factor (keskiarvo)',
      type: 'number',
      target: '≥ 1,44',
      targetValue: 1.44,
      higherIsBetter: true,
    },
    successCriteria: 'Smash factorin keskiarvo ≥ 1,44 ja vähintään 4/6 osumaa lavan keskialueella (suihkejälki).',
    commonErrors: [
      'Kärkiosuma: kädet karkaavat ulos tai vartalo nousee',
      'Kantaosuma: vartalo lähestyy palloa',
      'Korkea osuma yläreunassa: liian korkea tii + jyrkkä kaari',
      'Nopeus nostetaan ennen kuin osuma on vakaa',
    ],
    progression: 'Kun ≥ 1,44 kahdella kerralla, siirry aloituslinjaan.',
    regression: '3/4-svingi ja 80 % nopeus; tarkista tii-korkeus ja etäisyys pallosta.',
    nextId: 'driver-start-line',
    alternatives: ['strike-location-ladder', 'speed-under-control'],
    equipment: ['club', 'balls', 'tees', 'mat', 'impact-tape', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-driver',
    deep: `## Smash factor
Smash factor = pallon nopeus / mailanpään nopeus. Draiverin käytännön yläraja on noin 1,50 (lavan joustavuussäännöt). Keskiosuma on tehokkain tapa lisätä pituutta ilman nopeusharjoittelua: esim. 96 mph × 1,40 = 134 mph pallon nopeus, 96 × 1,47 = 141 mph.

## Gear effect
Draiverin kupera lapa ja painopiste lavan takana aiheuttavat ns. gear effectin (Trackman): kärkiosuma tuottaa draw-/koukkuspiniä, kantaosuma fade-/slicespiniä. Korkealla lavalla osuma tuottaa korkeamman lähdön ja vähemmän spiniä – usein pituudelle edullinen, kun osuma on keskilinjalla.

## Korjaukset (ulkoiset)
- Kärkiosumat → kohdista pallo hieman kantaa kohti alkuasennossa tai aseta tii-este pallon ulkopuolelle.
- Kantaosumat → kokeile "osu kärkeen" -tavoitetta.

Ulkoinen tavoite toimii usein paremmin kuin kehon ohje (Wulf).

## Etenemisjärjestys
Osuma ennen nopeutta. Nopeusharjoittelu ilman keskiosumaa tuottaa vain suuremman hajonnan.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN, SRC_WULF, SRC_BROADIE],
    tags: ['draiveri', 'osuma', 'smash-factor'],
    searchQuery: 'driver center face contact drill foot spray',
  },
  {
    id: 'driver-start-line',
    name: 'Draiverin aloituslinja',
    category: 'driver',
    track: 'driver',
    phase: 4,
    goal: 'Saada draiveri lähtemään valitulle linjalle, jotta kaarre on ennustettava.',
    cues: [
      'Valitse lähtölinja, ei loppukohde',
      'Lapa linjaan, vartalo sen mukaan',
      'Katso lähtö – kirjaa vasen/oikea',
    ],
    dose: { sets: 3, reps: '6 palloa', durationMin: 20, restSec: 60, balls: 18 },
    club: 'Draiveri',
    intensity: 3,
    metric: {
      label: 'Lähtökulma ±3° valitusta linjasta',
      type: 'count',
      unit: '/10',
      target: '7/10',
      targetValue: 7,
    },
    successCriteria: '7/10 lyöntiä lähtee ±3° valitusta linjasta ja lopullinen pallo on 30 m levyisellä väylällä.',
    commonErrors: [
      'Kohdistus oikealle – kompensoidaan käsillä',
      'Lähtö ja kaarre samaan suuntaan (tupla-miss)',
      'Linja vaihtuu lyönnistä toiseen',
    ],
    progression: 'Kun 7/10 kahdella kerralla, siirry hajonnan pienentämiseen.',
    regression: '±5° ikkuna ja 85 % nopeus.',
    nextId: 'driver-dispersion',
    alternatives: ['start-line-gate'],
    equipment: ['club', 'balls', 'tees', 'mat', 'alignment-sticks', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-driver',
    deep: `## Lähtösuunta draiverilla
Trackmanin mukaan draiverin lähtösuunta määräytyy vielä selvemmin lavan suunnasta kuin raudoilla, koska loftia on vähemmän. Siksi lähtösuunta on draiverilla erityisen hyvä mittari lavan hallinnalle.

## Kaarre lähtölinjan suhteen
Jos luontainen kaarre on fade, valitse lähtölinja väylän vasemmasta reunasta. Jos draw, oikeasta. Kaarre on silloin turvallinen: suora pallo päätyy reunalle, kaartava keskelle.

## Kohdistus
Moni kohdistaa draiverin huomaamatta oikealle (oikeakätinen) ja kompensoi käsillä. Tarkista kepillä maassa jalkojen ja hartioiden linja.

## Turvallisuus
Simulaattorissa ei fyysisiä portteja lyöntilinjalle – käytä launch monitorin lähtökulmaa.

## Strategia
Broadien Every Shot Counts -analyysin mukaan draiverin pituus ja tarkkuus ovat molemmat arvokkaita, ja vakava virhe (OB, vesi) on kallein. Lähtölinjan hallinta pienentää juuri näitä virheitä.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN, SRC_BROADIE],
    safety: 'Älä aseta fyysisiä portteja lyöntilinjalle simulaattorissa – kimpoava pallo on vaarallinen.',
    tags: ['draiveri', 'lahtosuunta'],
    searchQuery: 'driver start line drill launch direction',
  },
  {
    id: 'driver-dispersion',
    name: 'Draiverin hajonnan pienentäminen',
    category: 'driver',
    track: 'driver',
    phase: 5,
    goal: 'Pienentää draiverin sivuttaishajontaa ja tunnistaa "turvalyönti", jonka voi lyödä paineessa.',
    cues: [
      '10 palloa 100 %, 10 palloa 90 %',
      'Vertaa hajontaa, älä yksittäisiä palloja',
      'Valitse turvalyönti mittareiden perusteella',
    ],
    feel: 'Sama kaarre joka kerta.',
    dose: { sets: 2, reps: '10 palloa 100 % + 10 palloa 90 %', durationMin: 30, restSec: 60, balls: 40 },
    club: 'Draiveri',
    intensity: 4,
    metric: {
      label: 'Sivuttaishajonta (keskihajonta)',
      type: 'distance',
      unit: 'm',
      target: '≤ 12 m',
      targetValue: 12,
      higherIsBetter: false,
    },
    successCriteria:
      'Sivuttaishajonnan keskihajonta ≤ 12 m (tai 20 % lähtötasoa pienempi) 10 pallon sarjassa; kantomatka laskee 90 % sarjassa korkeintaan 10 m.',
    commonErrors: [
      'Arvioidaan parhaita palloja, ei hajontaa',
      'Molemmat suunnat (koukku ja slice) – kaarre ei ole ennustettava',
      'Hidastettu lyönti muuttaa svingin – hajonta kasvaa',
    ],
    progression: 'Kun ≤ 12 m kahdella kerralla, siirry väyläpeliin.',
    regression: 'Lyö 3w tai hybridillä samaa harjoitetta, palaa draiveriin myöhemmin.',
    nextId: 'driver-fairway-game',
    alternatives: ['driver-start-line', 'speed-under-control'],
    equipment: ['club', 'balls', 'tees', 'mat', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-driver',
    deep: `## Hajonta, ei yksittäiset pallot
Broadien strokes gained -analyysit (Every Shot Counts) korostavat, että lyöntien **jakauma** ratkaisee tuloksen, ei paras lyönti. Hajonnan keskihajonta on parempi mittari kuin "montako osui".

## 90 % vs. 100 %
Monella pelaajalla hieman hillitty nopeus pienentää hajontaa enemmän kuin se lyhentää lyöntiä. Joillakin taas hidastaminen muuttaa liikettä ja kasvattaa hajontaa. Tämä on **yksilöllistä** – mittaa, älä oleta.

## Yksisuuntainen virhe
Tavoite on kaarre, joka on aina samaan suuntaan (esim. pieni fade). Silloin lähtölinjan voi valita niin, että koko väylä on käytössä. Kaksisuuntainen virhe (koukku ja slice) puolittaa käytettävissä olevan väylän.

## Lähtötaso
20 hcp:n pelaajan draiverin sivuttaishajonta on usein suuri. 12 m on suuntaa antava tavoite – mittaa oma lähtötaso ja aseta tavoite noin 20 % sitä pienemmäksi.`,
    evidence: 'asiantuntija',
    sources: [SRC_BROADIE, SRC_TRACKMAN],
    tags: ['draiveri', 'hajonta', 'strokes-gained'],
    searchQuery: 'driver dispersion practice drill trackman',
  },
  {
    id: 'driver-fairway-game',
    name: 'Väyläpeli (simuloitu 30 m väylä)',
    category: 'driver',
    track: 'driver',
    phase: 6,
    goal: 'Osua väylälle pelinomaisessa tilanteessa, jossa jokainen avaus on erilainen.',
    cues: [
      'Täysi rutiini joka avaukseen',
      'Valitse lähtölinja väylän reunasta',
      'Pisteet: väylä 2, karheikko 1, ohi 0',
    ],
    feel: 'Tämä on kentän ensimmäinen avaus.',
    dose: { sets: 1, reps: '14 avausta', durationMin: 25, balls: 14 },
    club: 'Draiveri (tarvittaessa 3w)',
    intensity: 4,
    metric: {
      label: 'Väyläosumat',
      type: 'count',
      unit: '/14',
      target: '9/14',
      targetValue: 9,
    },
    successCriteria:
      '9/14 väylällä (30 m levyinen) tai pisteitä ≥ 22/28. Karheikko = 10 m väylän ulkopuolella, sen yli = ohi (rangaistus).',
    commonErrors: [
      'Ei rutiinia – avaukset kuin rangella',
      'Sama kohde joka kerta – ei pelinomaisuutta',
      'Huonon avauksen jälkeen kiire',
    ],
    progression: 'Kun 9/14 kahdella kerralla, kavenna väylä 25 metriin.',
    regression: 'Leveä väylä (40 m) tai 3w kun draiveri on epävarma.',
    nextId: 'driver-launch-spin',
    alternatives: ['sim-random-course', 'course-strategy-plan', 'pressure-ladder'],
    equipment: ['club', 'balls', 'tees', 'mat', 'launch-monitor', 'simulator'],
    locations: ['sim', 'range'],
    animation: 'swing-driver',
    deep: `## Miksi väyläpeli
Rangella sama kohde ja nopeat toistot eivät vastaa kentän tilannetta. Väyläpelissä jokainen avaus on erillinen: rutiini, kohde, lähtölinja, seuraus. Tämä lisää kontekstuaalista interferenssiä ja paineen tunnetta.

## 30 m väylä
Monen kentän väylät ovat laskeutumisalueella noin 25–35 m leveitä. 30 m on realistinen lähtötaso; kavenna, kun onnistut.

## Toteutus simulaattorissa
- Käytä simulaattorin kenttätilaa tai harjoitusaluetta, jossa väylä näkyy.
- Vaihda kohdetta ja suuntaa joka avauksella (vasen kaartuva, oikea kaartuva, kapea, leveä).
- Kesällä rangella: valitse kaksi kohdetta 30 m etäisyydellä toisistaan noin 200 m päässä.

## Strategia
Jos draiveri on päivänä epävarma, 3w tai hybridi voi olla parempi valinta. Broadien analyysien mukaan pituus on arvokasta, mutta rangaistuslyönti on kallein virhe – valitse maila, jolla vakava virhe on epätodennäköinen.`,
    evidence: 'asiantuntija',
    sources: [SRC_BROADIE, SRC_SHEA, SRC_GUADAGNOLI],
    tags: ['draiveri', 'peli', 'paine', 'simulaattori'],
    searchQuery: 'driver fairway challenge practice game',
  },
  {
    id: 'driver-launch-spin',
    name: 'Launch ja spin -optimointi launch monitorilla',
    category: 'driver',
    track: 'driver',
    phase: 7,
    goal: 'Löytää alkuasento (tii, pallon paikka) ja attack angle, joilla nykyinen nopeus tuottaa pisimmän kantomatkan.',
    cues: [
      'Muuta yhtä muuttujaa kerrallaan',
      '5 palloa per asetus',
      'Vertaa keskiarvoja, ei parhaita',
    ],
    dose: { sets: 3, reps: '5 palloa per asetus (3 asetusta)', durationMin: 30, restSec: 60, balls: 15 },
    club: 'Draiveri',
    intensity: 3,
    metric: {
      label: 'Lyönnit launch/spin-tavoiteikkunassa',
      type: 'count',
      unit: '/10',
      target: '6/10',
      targetValue: 6,
    },
    successCriteria:
      '6/10 lyöntiä tavoiteikkunassa (suuntaa antava ~96 mph nopeudella: lähtökulma noin 13–17°, spin noin 2200–2800 rpm, attack angle positiivinen) smash factorin pysyessä ≥ 1,43.',
    commonErrors: [
      'Yksittäinen hyvä lyönti tulkitaan optimiksi',
      'Liian monta muuttujaa kerralla',
      'Varusteet vaihdetaan ennen kuin osuma ja AoA ovat vakaat',
    ],
    progression: 'Kun 6/10 kahdella kerralla, testaa uudelleen nopeuden kasvaessa (+3 mph).',
    regression: 'Palaa draiverin alkuasentoon ja keskiosumaan.',
    alternatives: ['driver-setup-attack', 'driver-center-strike'],
    equipment: ['club', 'balls', 'tees', 'mat', 'launch-monitor'],
    locations: ['sim'],
    animation: 'swing-driver',
    deep: `## Mitä optimoidaan
Kantomatkaa määräävät pallon nopeus, lähtökulma ja spin. Trackmanin optimointiaineistojen mukaan jokaiselle mailanpään nopeudelle on lähtökulman ja spinin yhdistelmä, joka maksimoi kantomatkan; nouseva attack angle siirtää optimin kohti korkeampaa lähtöä ja matalampaa spiniä.

## Tavoiteikkuna (suuntaa antava)
Noin 96 mph nopeudella tyypillinen tavoite on noin 13–17° lähtö ja noin 2200–2800 rpm spin. Tarkka arvo riippuu attack anglesta, osumakohdasta ja laitteesta. Käytä oman laitteesi optimointityökalua, jos sellainen on.

## Järjestys
1. Osuma (smash factor) kuntoon.
2. Alkuasento: tii-korkeus ja pallon paikka.
3. Attack angle.
4. Vasta sitten varusteet (loft, varsi) – mieluiten fittauksessa.

## Mittausvirhe
Simulaattorien spin-mittaus vaihtelee laitteittain ja palloittain (merkityt pallot kameralaitteissa). Vertaa vain saman laitteen tuloksia.

## Ei lupauksia
Optimointi tuottaa tyypillisesti muutaman metrin – joskus enemmän, jos lähtötilanne on huono (jyrkkä AoA, korkea spin).`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN],
    tags: ['draiveri', 'launch', 'spin', 'launch-monitor'],
    searchQuery: 'driver launch angle spin rate optimization trackman',
  },

  // ───────────────────────────── SPEED ─────────────────────────────
  {
    id: 'speed-baseline-test',
    name: 'Nopeuden lähtötesti',
    category: 'speed',
    track: 'speed',
    phase: 1,
    goal: 'Mitata draiverin mailanpään nopeus luotettavasti, jotta kehitystä voi seurata.',
    cues: [
      'Täysi lämmittely ennen ensimmäistä mittausta',
      '10 maksimisvingiä, 30–45 s tauot',
      'Kirjaa 5 parasta, keskiarvo ja hajonta',
    ],
    dose: { sets: 1, reps: '10 maksimisvingiä palloon', durationMin: 25, restSec: 40, balls: 10 },
    club: 'Draiveri',
    intensity: 5,
    intensityNote: 'Maksimaalinen yritys, mutta vasta täyden lämmittelyn jälkeen.',
    metric: {
      label: '5 parhaan keskiarvo',
      type: 'speed',
      unit: 'mph',
      target: '100 mph (1. välietappi), sitten 105 mph',
      targetValue: 100,
      higherIsBetter: true,
    },
    successCriteria:
      'Testi tehty vakio-olosuhteissa (sama laite, sama pallo, sama vuorokaudenaika, lämmittely), kirjattu 5 parhaan keskiarvo, paras arvo ja keskihajonta. Uusintatesti 4–6 viikon välein.',
    commonErrors: [
      'Ei lämmittelyä – tulos aliarvioi ja riski kasvaa',
      'Eri laite tai olosuhteet eri kerroilla',
      'Vain paras lyönti kirjataan – satunnaisvaihtelu',
    ],
    progression: 'Lähtötaso kirjattu → aloita overspeed-protokolla. Uusintatesti 4–6 viikon välein.',
    regression: 'Jos kipua tai väsymystä, siirrä testi toiseen päivään.',
    nextId: 'overspeed-protocol',
    alternatives: ['warmup-range'],
    equipment: ['club', 'balls', 'tees', 'mat', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-speed',
    deep: `## Miksi lähtötesti
Käyttäjän nopeus (~96 mph) on arvio. Ilman mittausta ei voi tietää, toimiiko nopeusharjoittelu. Mittauksen pitää olla toistettava.

## Protokolla
1. **Lämmittely** (ks. warmup-range): yleinen lämmittely 5–8 min, liikkuvuus, sitten asteittain kasvavat svingit 50 % → 90 %.
2. **10 maksimisvingiä palloon**, 30–45 s tauot.
3. Kirjaa: paras, 5 parhaan keskiarvo, kaikkien 10 keskihajonta.

## Olosuhteet
- Sama laite (eri laitteiden välillä voi olla eroja).
- Sama pallo ja mailan asetukset.
- Sama vuorokaudenaika ja ei raskasta harjoitusta edellisenä päivänä.
- Simulaattori vs. ulkona: lämpötila ja kylmyys vaikuttavat kehoon ja palloon.

## Tulkinta
5 parhaan keskiarvo on vakaampi kuin paras yksittäinen arvo. Alle noin 1–2 mph muutos testien välillä voi olla mittausvirhettä tai päivävaihtelua. Seuraa trendiä.

## Tavoitteet
100 mph on ensimmäinen välietappi, 105 mph seuraava – ei kattoja.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN, 'Mittausten toistettavuus: yleinen testausperiaate'],
    safety: 'Maksimisvingit vasta täyden lämmittelyn jälkeen. Terävä kipu → keskeytä.',
    tags: ['nopeus', 'testi', 'lahtotaso'],
    searchQuery: 'golf club head speed test protocol',
  },
  {
    id: 'overspeed-protocol',
    name: 'Overspeed-protokolla (kevyt / normaali / raskas, molemmat puolet)',
    category: 'speed',
    track: 'speed',
    phase: 2,
    goal: 'Kasvattaa mailanpään nopeutta asteittain ja turvallisesti maksiminopeuden svingeillä eri painoisilla välineillä.',
    cues: [
      'Jokainen svingi maksimi-intentiolla',
      'Kevyt → normaali → raskas, aina molemmat puolet',
      'Lopeta, kun nopeus putoaa selvästi',
    ],
    feel: 'Nopea, ei kova.',
    dose: { sets: 3, reps: 'Per väline: 5 omalle puolelle + 3 vastakätisesti', durationMin: 20, restSec: 60 },
    club: 'Nopeuskepit tai kevennetty/normaali/raskas maila',
    intensity: 5,
    intensityNote: 'Max 3 kertaa viikossa, ei peräkkäisinä päivinä, ei raskaan alakroppapäivän jälkeen.',
    metric: {
      label: 'Normaalipainon (draiverin painoisen) välineen huippunopeus',
      type: 'speed',
      unit: 'mph',
      target: '+3 mph lähtötasosta 6–8 viikossa (ei lupaus)',
      targetValue: 99,
      higherIsBetter: true,
    },
    successCriteria:
      'Protokolla tehty suunnitellusti (enintään 3 x/vko, ei peräkkäisinä päivinä), jokainen svingi mitattu, ja sarja lopetettu, jos kolme peräkkäistä svingiä jää yli 3 % session parhaasta.',
    commonErrors: [
      'Vastakätinen puoli unohdetaan',
      'Liian monta sessiota viikossa – väsymys ja kipu',
      'Svingit ilman maksimi-intentiota – ei ärsykettä',
      'Raskas väline ensimmäisellä viikolla täydellä määrällä',
    ],
    progression:
      'Viikot 1–2: 2 sarjaa, vain kevyt + normaali. Viikot 3–4: 3 sarjaa, raskas mukaan. Viikot 5–8: lisää askelsvingit (step-through-speed). Uusintatesti 4 viikon välein.',
    regression: 'Vähennä yhteen sarjaan ja jätä raskas väline pois; tai pidä viikon tauko.',
    nextId: 'step-through-speed',
    alternatives: ['medball-rotational-throw', 'countermovement-jump'],
    equipment: ['speed-sticks', 'club', 'launch-monitor'],
    locations: ['sim', 'range', 'home'],
    animation: 'swing-speed',
    deep: `## Periaate
Overspeed-harjoittelussa tehdään maksimi-intentiolla svingejä normaalia kevyemmällä (nopeampi liike), normaalilla ja raskaammalla välineellä. Ajatuksena on totuttaa hermosto suurempaan nopeuteen ja kehittää nopeusvoimaa.

## Tutkimus vs. valmennuskäytäntö
- **Tutkimus**: golfin overspeed-tutkimuksia on vähän, otokset ovat pieniä ja seuranta lyhyt. Tulokset viittaavat nopeuden kasvuun lyhyellä aikavälillä, mutta pitkän aikavälin vaikutuksista ja vertailusta muuhun nopeusharjoitteluun tiedetään vähän.
- **Muut lajit**: baseballissa kevennettyjen ja raskaiden välineiden harjoittelua on tutkittu enemmän (esim. DeRenne ym.). Painotettujen heittopallojen ohjelmassa Reinold ym. (2018) havaitsivat nopeuden kasvun mutta myös enemmän vammoja – siirrettävyys golfiin on epävarma, mutta varovaisuus on perusteltua.
- **Valmennuskäytäntö**: protokollat (asteittaisuus, molemmat puolet, 3 x/vko) perustuvat pääosin kokemukseen.

## Vastakätinen puoli
Molemmat puolet tasapainottavat kuormaa ja voivat tukea liikkeen koordinaatiota. Perustelu on käytännön kokemusta, ei vahvaa tutkimusnäyttöä.

## Rajoitukset
- Max 3 kertaa viikossa, ei peräkkäisinä päivinä.
- Ei raskaan alakroppapäivän jälkeen (väsynyt alavartalo → kuorma siirtyy selkään ja käsiin).
- Lopeta sarja, kun nopeus putoaa.`,
    evidence: 'asiantuntija',
    sources: [
      'Golfin overspeed-tutkimukset: vähäinen määrä, pienet otokset',
      'DeRenne ym.: kevennetyt ja raskaat välineet baseballissa',
      'Reinold ym. 2018: painotettujen pallojen heitto-ohjelma, nopeus ja vammat',
    ],
    safety:
      'Kyynärpään, ranteen tai alaselän kipu → lopeta ja pidä tauko. Terävä tai toistuva kipu → hakeudu ammattilaiselle. Riittävä tila ympärillä.',
    tags: ['nopeus', 'overspeed', 'vastakatinen'],
    searchQuery: 'overspeed training golf protocol light medium heavy both sides',
  },
  {
    id: 'step-through-speed',
    name: 'Askeleella lyönti (nopeus)',
    category: 'speed',
    track: 'speed',
    phase: 3,
    goal: 'Käyttää askeleen tuottamaa maavoimaa ja vauhtia mailanpään nopeuden kasvattamiseen.',
    cues: [
      'Askel kohti kohdetta backswingin aikana',
      'Paina maata vasemmalla jalalla',
      'Maila lentää viimeisenä',
    ],
    feel: 'Kuin heittäisit kiven järvelle sivukäden heitolla.',
    dose: { sets: 3, reps: '5 svingiä (ilman palloa tai palloon)', durationMin: 12, restSec: 60 },
    club: 'Draiveri tai nopeuskeppi',
    intensity: 5,
    metric: {
      label: 'Ero normaaliin maksimisvingiin',
      type: 'speed',
      unit: 'mph',
      target: '+3 mph',
      targetValue: 3,
      higherIsBetter: true,
    },
    successCriteria:
      'Askelsvingin nopeus on keskimäärin ≥ 3 mph normaalia maksimisvingiä suurempi, ja normaali svingi lähestyy askelsvingin nopeutta viikkojen aikana.',
    commonErrors: [
      'Askel ja svingi samanaikaisesti – ei järjestystä',
      'Liian pitkä askel – tasapaino katoaa',
      'Liike muuttuu sivuttaisliukumiseksi',
    ],
    progression: 'Kun ero on vakaa, lyö askeleella palloon ja sitten normaalisti "samalla energialla".',
    regression: 'Askelharjoite (step-drill) puolinopeudella.',
    nextId: 'speed-under-control',
    alternatives: ['step-drill', 'lateral-bound', 'medball-rotational-throw'],
    equipment: ['club', 'speed-sticks', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'step-drill',
    deep: `## Miksi askel
Askel lisää liikkeeseen vauhtia ja painonsiirtoa, kuten heitossa tai pesäpallolyönnissä. Monella pelaajalla askelsvingi on muutaman mph nopeampi kuin paikaltaan lyöty svingi – ero kertoo, kuinka paljon alavartalon potentiaalia jää käyttämättä.

## Biomekaniikka
Voimalevymittauksissa nopeat pelaajat tuottavat tyypillisesti suuria maavoimia ja vääntöä alaswingissä. Askel liioittelee painonsiirtoa ja auttaa tuntemaan, miten maata painetaan. Five Lessonsin parafraasi: alaswing alkaa lantiosta.

## Ero step drilliin
- **Step drill**: liikkeen järjestys, puhdas osuma, rauhallinen.
- **Askeleella lyönti**: maksiminopeus, mitataan mph.

## Siirto normaaliin svingiin
Tavoite ei ole lyödä kentällä askeleella, vaan siirtää tunne normaaliin svingiin: lyö 3 askelsvingiä ja heti perään 3 normaalia "samalla energialla". Mittaa molemmat.

## Turvallisuus
Askel lisää kuormaa etujalan polveen ja alaselkään. Ei väsyneenä.`,
    evidence: 'asiantuntija',
    sources: [SRC_HOGAN, 'Voimalevytutkimukset golfsvingissä (yleiskuvaus)', 'TPI: kinemaattinen sekvenssi'],
    safety: 'Vain lämmitettynä ja levänneenä. Polven tai alaselän kipu → lopeta.',
    tags: ['nopeus', 'askel', 'maavoima'],
    searchQuery: 'step through drill golf speed',
  },
  {
    id: 'speed-under-control',
    name: 'Nopeus hallinnassa: 90 % → 100 %',
    category: 'speed',
    track: 'speed',
    phase: 4,
    goal: 'Siirtää uusi nopeus keskiosumaan: ensin 90 % nopeudella keskelle, sitten asteittain 100 %.',
    cues: [
      '90 %: keskiosuma ennen kuin nopeus nousee',
      '95 %: sama rytmi, sama osuma',
      '100 %: vain kun 4/5 keskellä',
    ],
    feel: 'Nopeus tulee rytmistä, ei voimasta.',
    dose: { sets: 3, reps: '5 palloa / nopeustaso', durationMin: 25, restSec: 60, balls: 15 },
    club: 'Draiveri',
    intensity: 4,
    metric: {
      label: '100 % nopeudella smash ≥ 1,44',
      type: 'count',
      unit: '/5',
      target: '3/5',
      targetValue: 3,
    },
    successCriteria:
      '90 % ja 95 % tasoilla 4/5 smash ≥ 1,44; 100 % tasolla 3/5 smash ≥ 1,44 ja nopeus ≥ 98 % lähtötestin keskiarvosta.',
    commonErrors: [
      '100 % ilman, että osuma on vakaa 90 %:ssa',
      'Nopeus tehdään käsillä – kärkiosumat',
      'Hajonta kasvaa, mutta sitä ei mitata',
    ],
    progression: 'Kun 3/5 kahdella kerralla, lyö väyläpeli 100 % nopeudella.',
    regression: 'Pysy 90 % tasolla, kunnes 4/5 kahdella kerralla.',
    nextId: 'speed-recovery-guard',
    alternatives: ['driver-center-strike', 'driver-dispersion'],
    equipment: ['club', 'balls', 'tees', 'mat', 'launch-monitor', 'impact-tape'],
    locations: ['sim', 'range'],
    animation: 'swing-driver',
    deep: `## Miksi nopeus pitää siirtää
Nopeusharjoittelu ilman palloa voi kasvattaa mailanpään nopeutta, mutta pituus syntyy vasta, kun nopeus osuu lavan keskelle. 3 mph lisää nopeutta tuottaa vähemmän, jos smash factor laskee 1,47:stä 1,40:een.

## Asteittainen lisäys
Challenge point -ajatus: vaikeutta lisätään, kun onnistuminen on vakaa. Nopeus on tässä vaikeuden säädin.
- 90 % = helppo: osuma vakaaksi.
- 95 % = keskitaso.
- 100 % = vaikea: vain kun alemmat tasot ovat vakaat.

## Nopeuden arviointi
Käytä mittaria: 90 % = 90 % lähtötestin keskiarvosta. Pelaajan oma arvio "90 %" on usein todellisuudessa lähes 100 % tai selvästi alle.

## Hogan-filosofia
Rento mutta räjähtävä: nopeus tulee vartalon kierrosta ja vapaasti kiihtyvästä mailasta, ei käsien voimasta. Jos nopeuden lisäys tuntuu "kovemmalta" lyönniltä, osuma kärsii yleensä.`,
    evidence: 'asiantuntija',
    sources: [SRC_GUADAGNOLI, SRC_TRACKMAN],
    tags: ['nopeus', 'osuma', 'siirto'],
    searchQuery: 'golf swing speed with control center contact drill',
  },
  {
    id: 'speed-recovery-guard',
    name: 'Nopeusharjoittelun palautuminen ja kuormanhallinta',
    category: 'speed',
    track: 'speed',
    phase: 5,
    goal: 'Tunnistaa ennen nopeussessiota, onko keho valmis, ja ennaltaehkäistä kyynärpään, ranteen ja alaselän ylikuormitusta.',
    cues: [
      'Arvioi kipu 0–10: kyynärpää, ranne, alaselkä',
      'Yli 2/10 → ei nopeussessiota tänään',
      'Lämmittelyn nopeus yli 3 % alle normaalin → kevennä',
    ],
    dose: { sets: 1, reps: 'Tarkistuslista ennen sessiota', durationMin: 5 },
    intensity: 1,
    metric: {
      label: 'Suurin kipu (kyynärpää / ranne / alaselkä)',
      type: 'scale',
      unit: '/10',
      target: '≤ 2/10',
      targetValue: 2,
      higherIsBetter: false,
    },
    successCriteria:
      'Tarkistus tehty ennen jokaista nopeussessiota ja kirjattu; nopeussessio tehdään vain, kun kipu ≤ 2/10, uni ja palautuminen ovat normaalit eikä edellinen päivä ollut raskas alakroppapäivä tai nopeuspäivä.',
    commonErrors: [
      'Kipua ei kirjata – trendi jää huomaamatta',
      'Nopeussessio tehdään väsyneenä "koska se on ohjelmassa"',
      'Kuorman seurantaa tulkitaan liian tarkkana vammaennusteena',
    ],
    progression: 'Jatkuva – tee tarkistus aina ennen nopeussessiota ja overspeed-päivää.',
    alternatives: ['post-session-recovery', 'forearm-pro-sup', 'wrist-flex-ext', 'dead-bug', 'band-external-rotation'],
    equipment: ['none'],
    locations: ['home', 'sim', 'range', 'gym'],
    animation: 'breathing',
    deep: `## Miksi kuormanhallinta
Golfissa yleisimpiä rasitusvaivoja ovat alaselän, kyynärpään ja ranteen vaivat (esim. McHardyn ym. 2006 katsaus golfvammoista). Maksiminopeuden svingit lisäävät kuormaa juuri näihin rakenteisiin.

## Riskikohteet
- **Kyynärpää**: sisä- ja ulkosivun jännekiinnitykset. Toistuva, nopea kuormitus ilman palautumista.
- **Ranne**: edemmän käden pikkusormen puoli, erityisesti maahan osuvissa lyönneissä ja nopeissa svingeissä.
- **Alaselkä**: kierto + sivutaivutus + suuri nopeus. Väsynyt alavartalo lisää selän osuutta.

## Kuorman seuranta – mitä se on ja ei ole
Akuutin ja kroonisen kuorman suhdetta (ACWR) on käytetty vammariskin arviointiin (Gabbett 2016), mutta sen tilastollisia perusteita on kritisoitu voimakkaasti (esim. Impellizzeri ym. 2020). Käytä kuorman seurantaa **trendien** tunnistamiseen, älä tarkkana ennusteena: äkilliset suuret volyymin nousut kannattaa välttää.

## Käytännön säännöt
- Kipu > 2/10 tai kasvava → ei nopeussessiota.
- Lämmittelyn nopeus selvästi alle normaalin → kevennä.
- Terävä kipu → keskeytä ja hakeudu ammattilaiselle. Ei itsediagnooseja.`,
    evidence: 'asiantuntija',
    sources: [
      'McHardy ym. 2006: golfvammojen kirjallisuuskatsaus (Sports Med)',
      'Gabbett 2016: kuormitus ja vammat',
      'Impellizzeri ym. 2020: ACWR-kritiikki',
    ],
    safety: 'Ei diagnoosi. Terävä, yöllinen tai pahentuva kipu → hakeudu ammattilaiselle.',
    tags: ['nopeus', 'palautuminen', 'kuorma', 'terveys'],
    searchQuery: 'golf injury prevention speed training elbow wrist low back',
  },

  // ───────────────────────────── LONG-GAME (raudat, hybridit, puut, hankalat paikat) ─────────────────────────────
  {
    id: 'short-iron-control',
    name: 'Lyhyet raudat: kantomatkan hallinta',
    category: 'irons',
    track: 'long-game',
    phase: 1,
    goal: 'Lyödä 8- ja 9-rauta tunnettuun kantomatkaan pienellä pituushajonnalla.',
    cues: [
      'Valitse kantomatka, ei maila',
      'Pallo keskellä, paino hieman vasemmalla',
      'Pallo ensin, sitten matto',
    ],
    dose: { sets: 2, reps: '10 palloa (5 x 8i, 5 x 9i vuorotellen)', durationMin: 20, restSec: 45, balls: 20 },
    club: '8i, 9i',
    intensity: 3,
    metric: { label: 'Pallot ±5 m tavoitekantomatkasta', type: 'count', unit: '/10', target: '7/10', targetValue: 7 },
    successCriteria: '7/10 palloa ±5 m tavoitekantomatkasta ja 15 m sivuikkunassa.',
    commonErrors: [
      'Ylilyönti: yritetään lyödä pidemmälle kuin maila kulkee',
      'Pallo liian edessä – ohuet osumat',
      'Kantomatkaa ei tiedetä – arvataan',
    ],
    progression: 'Kun 7/10 kahdella kerralla, siirry keskiraudoihin.',
    regression: 'Vain 9i, 3/4-svingi.',
    nextId: 'mid-iron-strike',
    alternatives: ['wedge-matrix', 'half-swing'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-34',
    deep: `## Lyhyiden rautojen rooli
Lyhyillä raudoilla lyödään usein viheriölle. Broadien strokes gained -analyysissa lähestymislyöntien laatu erottaa tasoja selvästi. Pituushajonta on lähestymisessä usein suurempi ongelma kuin sivuhajonta.

## Tunne oma kantomatkasi
Mittaa kantomatka (ei kokonaismatka) launch monitorilla tai kesällä kentällä. Käytä keskiarvoa, älä parasta lyöntiä – moni pelaaja valitsee mailan parhaan lyöntinsä mukaan ja jää lyhyeksi.

## Vuorottelu
Vuorottele 8i ja 9i joka pallolla: lisää kontekstuaalista interferenssiä ja harjoittaa mailan valintaa.

## Tekniikka
Sama perusliike kuin Hogan-polulla: kompakti, vartalovetoinen, pallo ensin. Lyhyillä raudoilla 3/4-svingi on usein tarkempi kuin täysi.`,
    evidence: 'asiantuntija',
    sources: [SRC_BROADIE, SRC_TRACKMAN, SRC_SHEA],
    tags: ['raudat', 'kantomatka', 'lahestyminen'],
    searchQuery: 'short iron distance control drill',
  },
  {
    id: 'mid-iron-strike',
    name: 'Keskiraudat: pallo ensin -osuma',
    category: 'irons',
    track: 'long-game',
    phase: 2,
    goal: 'Osua 6- ja 7-raudalla pallo ensin, matalin kohta pallon jälkeen.',
    cues: [
      'Viiva matolle pallon kohdalle',
      'Jälki viivan jälkeen, ei ennen',
      'Rinta pallon päällä osumassa',
    ],
    dose: { sets: 3, reps: '8 palloa', durationMin: 20, restSec: 45, balls: 24 },
    club: '6i, 7i',
    intensity: 3,
    metric: { label: 'Pallo ensin -osumat', type: 'count', unit: '/10', target: '8/10', targetValue: 8 },
    successCriteria: '8/10 osumaa, joissa mattojälki tai turvejälki alkaa pallon kohdalta tai sen jälkeen.',
    commonErrors: [
      'Paino jää taakse – maa ennen palloa',
      'Nosto: yritetään auttaa pallo ilmaan',
      'Kädet jäävät pallon taakse osumassa',
    ],
    progression: 'Kun 8/10 kahdella kerralla, siirry pitkiin rautoihin.',
    regression: 'Puolikas svingi 8-raudalla, viiva matolla.',
    nextId: 'long-iron-strike',
    alternatives: ['strike-location-ladder', 'hogan-mini-ball'],
    equipment: ['club', 'balls', 'mat', 'impact-tape'],
    locations: ['sim', 'range'],
    animation: 'swing-34',
    deep: `## Matalin kohta
Rautamailoilla osuman pitää tapahtua ennen kaaren matalinta kohtaa: lapa liikkuu vielä alaspäin, kun se kohtaa pallon. Tämä tuottaa tasaisen spinin ja lähdön.

## Simulaattorin ongelma
Simulaattorin matto antaa anteeksi paksuja osumia: maila liukuu matolla ja pallo lähtee lähes normaalisti. Siksi tarvitaan ulkoinen palaute:
- Jalkasuihke tai liitu matolle → jälki näkyy.
- Teippiviiva pallon kohdalla.
- Pyyhe 10 cm pallon taakse → osuma pyyhkeeseen = paksu (tee varovasti).

## Ulkoinen fokus
"Jälki viivan jälkeen" on ulkoinen tavoite. Wulfin katsauksen mukaan tämä tyyppinen huomion kohde toimii keskimäärin paremmin kuin ohje painon siirrosta tai käsien asennosta.

## Hogan
Five Lessonsin parafraasi: alaswing alkaa lantiosta, kädet seuraavat. Tämä järjestys vie matalimman kohdan pallon eteen.`,
    evidence: 'asiantuntija',
    sources: [SRC_WULF, SRC_TRACKMAN, SRC_HOGAN],
    tags: ['raudat', 'osuma', 'matalin-kohta'],
    searchQuery: 'ball first contact drill irons low point',
  },
  {
    id: 'long-iron-strike',
    name: 'Pitkät raudat: osuma ja lentokorkeus',
    category: 'irons',
    track: 'long-game',
    phase: 3,
    goal: 'Lyödä 4- ja 5-rauta riittävän korkealle, jotta pallo pysähtyy.',
    cues: [
      'Pallo hieman keskeltä eteenpäin',
      'Pyyhkäise, älä kaiva',
      'Täysi loppuasento',
    ],
    dose: { sets: 3, reps: '6 palloa', durationMin: 20, restSec: 60, balls: 18 },
    club: '4i, 5i',
    intensity: 3,
    metric: { label: 'Pallot ±8 m kantomatkasta ja 20 m sivuikkunassa', type: 'count', unit: '/10', target: '6/10', targetValue: 6 },
    successCriteria: '6/10 palloa ±8 m keskimääräisestä kantomatkasta ja 20 m sivuikkunassa; lentokorkeus vastaa omaa normaalia (ei matalia "liukujia").',
    commonErrors: [
      'Ylilyönti – nopeus nostetaan ja osuma kärsii',
      'Nosto ylös – ohuet osumat',
      'Liian jyrkkä kaari – paljon spiniä, lyhyt',
    ],
    progression: 'Kun 6/10, vertaa hybridiin: valitse kentälle se, jolla hajonta on pienempi.',
    regression: '3/4-svingi tai hybridi.',
    nextId: 'hybrid-sweep',
    alternatives: ['hybrid-sweep'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range'],
    animation: 'swing-full',
    deep: `## Pitkien rautojen haaste
Pitkissä raudoissa on vähän loftia. Hitaammalla mailanpään nopeudella pallo ei välttämättä nouse riittävän korkealle, jotta se pysähtyisi viheriölle. Trackmanin mittausten valossa riittävä huippukorkeus on yhtä tärkeä kuin kantomatka.

## Hybridi vs. pitkä rauta
Hybridin matalampi ja taaempi painopiste helpottaa pallon nousua. 96 mph draiverinopeudella moni pelaaja hyötyy hybridistä 4-raudan tilalla. Päätä mittaamalla:
- Lyö 10 palloa 4-raudalla ja 10 hybridillä.
- Vertaa kantomatkaa, hajontaa ja huippukorkeutta.

## Tekniikka
Sama perusliike. Pallo hieman keskeltä eteenpäin, loivempi laskeva kaari kuin lyhyillä raudoilla. Älä yritä "auttaa" palloa ilmaan – loft tekee sen, jos osuma on puhdas.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN, SRC_BROADIE],
    tags: ['raudat', 'pitkat-raudat', 'lentokorkeus'],
    searchQuery: 'how to hit long irons solid',
  },
  {
    id: 'hybrid-sweep',
    name: 'Hybridit: loiva osuma maasta',
    category: 'irons',
    track: 'long-game',
    phase: 4,
    goal: 'Lyödä hybridi puhtaasti maasta ja karheikosta loivalla kaarella.',
    cues: [
      'Pallo pari senttiä keskeltä eteen',
      'Pohja harjaa maata pallon kohdalla',
      'Svingi kuin raudalla, ei kuin puulla',
    ],
    dose: { sets: 3, reps: '6 palloa', durationMin: 18, restSec: 45, balls: 18 },
    club: 'Hybridi',
    intensity: 3,
    metric: { label: 'Puhtaat osumat (ei paksu, ei ohut)', type: 'count', unit: '/10', target: '7/10', targetValue: 7 },
    successCriteria: '7/10 puhdasta osumaa; kantomatka ±10 m keskiarvosta.',
    commonErrors: [
      'Nosto ylös – pallon yläosaan osuminen',
      'Pallo liian edessä – koukku',
      'Liian jyrkkä kaari – syvä jälki ja korkea spin',
    ],
    progression: 'Kun 7/10, lyö 5 palloa karheikosta (kesällä) tai huonosta matosta.',
    regression: 'Lyö hybridi matalalta tiiltä.',
    nextId: 'fairway-wood-deck',
    alternatives: ['long-iron-strike', 'fairway-wood-deck'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range', 'course'],
    animation: 'swing-full',
    deep: `## Hybridin tekniikka
Hybridi on muodoltaan puun ja raudan välimuoto. Valmennuskonsensus: lyö se lähes kuin raudalla, mutta loivemmalla kaarella. Osuma on lievästi laskeva tai lähes vaakatasoinen; ei syvää jälkeä.

## Miksi hybridi
- Matala painopiste → pallo nousee helpommin kuin pitkällä raudalla.
- Leveä pohja → liukuu maassa, antaa anteeksi pieniä paksuja osumia.
- Karheikossa pohja liukuu ruohon läpi paremmin kuin rauta.

## Tyypillinen virhe
Moni lyö hybridiä kuin draiveria (pallo edessä, nouseva kaari) tai kuin lyhyttä rautaa (jyrkkä). Kumpikin heikentää osumaa.

## Mittari
Simulaattorissa puhdas osuma näkyy smash factorina (hybridillä tyypillisesti noin 1,40–1,46) ja lähtökulman vakaudessa.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN],
    tags: ['hybridi', 'osuma'],
    searchQuery: 'how to hit hybrid off the ground',
  },
  {
    id: 'fairway-wood-deck',
    name: 'Väyläpuut maasta',
    category: 'irons',
    track: 'long-game',
    phase: 5,
    goal: 'Lyödä 3- tai 5-puu maasta niin, että pallo nousee ja kulkee luotettavasti.',
    cues: [
      'Pallo vasemman kantapään sisäpuolella',
      'Pohja pyyhkäisee maata, ei kaiva',
      'Leveä, loiva kaari',
    ],
    dose: { sets: 3, reps: '6 palloa', durationMin: 20, restSec: 60, balls: 18 },
    club: '5w tai 3w',
    intensity: 3,
    metric: { label: 'Ilmaan nousevat, puhtaat osumat', type: 'count', unit: '/10', target: '6/10', targetValue: 6 },
    successCriteria: '6/10 puhdasta osumaa maasta; lähtökulma vähintään 9° ja pallo 25 m sivuikkunassa.',
    commonErrors: [
      'Nosto: yritetään auttaa pallo ilmaan – ohut osuma',
      'Pallo liian takana – jyrkkä, matala lento',
      'Ylilyönti – tasapaino katoaa',
    ],
    progression: 'Kun 6/10, lyö vuorotellen tiiltä ja maasta; kesällä väylältä.',
    regression: '5w ennen 3w; tai matala tii.',
    nextId: 'knockdown-wind',
    alternatives: ['hybrid-sweep', 'iron-to-driver-bridge'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range', 'course'],
    animation: 'swing-full',
    deep: `## Väyläpuun haaste
3-puussa on vähän loftia ja pitkä varsi. Maasta lyötäessä ei ole tiitä apuna, joten osuman on oltava tarkka. Monelle 5-puu on luotettavampi kuin 3-puu.

## Kaari
Väyläpuulla osuma on lähes vaakatasoinen tai lievästi laskeva (Trackman). Pallo on edempänä kuin raudoilla mutta takana verrattuna draiveriin.

## Strategia
Broadien analyysien perusteella pitkä toinen lyönti väylältä on arvokas vain, jos riski on hallittu. Jos väyläpuun hajonta on suuri, hybridi tai rauta voi tuottaa paremman odotusarvon. Mittaa hajonta ennen kuin päätät kenttästrategiasta.

## Simulaattori
Simulaattorin matto antaa anteeksi paksuja osumia. Jos mahdollista, testaa kesällä oikealta alustalta.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN, SRC_BROADIE],
    tags: ['vaylapuu', 'pitka-peli'],
    searchQuery: 'how to hit fairway wood off the deck',
  },
  {
    id: 'knockdown-wind',
    name: 'Matala knockdown tuulessa',
    category: 'irons',
    track: 'long-game',
    phase: 6,
    goal: 'Lyödä matala, hallittu lyönti tuuleen yhtä mailaa pidemmällä ja lyhyemmällä svingillä.',
    cues: [
      'Yksi tai kaksi mailaa enemmän',
      'Pallo hieman taaempana, ote alempaa',
      'Lyhyt loppu, kädet rinnan korkeudelle',
    ],
    feel: 'Pehmeä 80 % svingi, matala loppu.',
    dose: { sets: 3, reps: '6 palloa', durationMin: 18, restSec: 45, balls: 18 },
    club: '7i–5i',
    intensity: 3,
    metric: { label: 'Lähtökulma ≥ 3° normaalia matalampi ja kantomatka ±7 m', type: 'count', unit: '/10', target: '6/10', targetValue: 6 },
    successCriteria: '6/10 lyöntiä lähtee vähintään 3° normaalia matalammalle ja kulkee ±7 m tavoitteesta.',
    commonErrors: [
      'Kova svingi – spin kasvaa ja pallo nousee tuuleen',
      'Pallo liian takana – jyrkkä, paksu osuma',
      'Ranteet heittävät – dynamic loft kasvaa',
    ],
    progression: 'Kun 6/10, simuloi tuuli simulaattorissa (vasta- ja sivutuuli) ja vaihda mailaa.',
    regression: 'Vain lyhyempi loppuasento, pallo normaalissa paikassa.',
    nextId: 'ball-above-feet',
    alternatives: ['trajectory-windows', 'punch-under-trees'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range', 'course'],
    animation: 'swing-34',
    deep: `## Miksi matala lyönti tuuleen
Vastatuuli korostaa spinin vaikutusta: korkealla spinillä pallo nousee ja jää lyhyeksi. Kovempi svingi lisää usein spiniä, joten se pahentaa ongelmaa. Pidempi maila ja pehmeämpi svingi tuottavat matalamman lähdön ja vähemmän spiniä.

## Mekaniikka (Trackman)
- **Dynamic loft** pienenee: pallo taaempana, kädet edempänä osumassa.
- **Spin loft** (dynamic loftin ja attack anglen ero) ratkaisee spinin; pidä se kohtuullisena – älä lyö jyrkästi alas.
- Lyhyt loppuasento auttaa pitämään dynamic loftin pienenä.

## Suomen kesä
Rannikkokentillä ja avoimilla kentillä tuuli on usein ratkaiseva. Tämä on kentän tärkeimpiä lisälyöntejä.

## Simulaattori
Useimmissa simulaattoreissa voi säätää tuulen. Lyö ensin ilman tuulta, sitten vasta- ja sivutuulella.`,
    evidence: 'asiantuntija',
    sources: [SRC_TRACKMAN],
    tags: ['tuuli', 'knockdown', 'lentokorkeus'],
    searchQuery: 'knockdown shot into the wind iron',
  },
  {
    id: 'ball-above-feet',
    name: 'Pallo jalkojen yläpuolella',
    category: 'irons',
    track: 'long-game',
    phase: 7,
    goal: 'Hallita lyönti, kun pallo on jalkojen yläpuolella: tähtäys oikealle, lyhyempi ote.',
    cues: [
      'Ota alempaa kahvasta',
      'Tähtää oikealle – pallo kaartaa vasemmalle',
      'Seiso pystymmässä, tasapaino varpaiden päällä',
    ],
    dose: { sets: 2, reps: '6 palloa', durationMin: 15, restSec: 45, balls: 12 },
    club: '7i–9i',
    intensity: 2,
    metric: { label: 'Pallot 15 m ikkunassa', type: 'count', unit: '/10', target: '6/10', targetValue: 6 },
    successCriteria: '6/10 palloa 15 m ikkunassa tavoitteen ympärillä, kun tähtäys on korjattu kaltevuuden mukaan.',
    commonErrors: [
      'Tähtäys suoraan kohteeseen – pallo vasemmalle',
      'Ote kahvan päästä – paksu osuma',
      'Tasapaino kaatuu taaksepäin',
    ],
    progression: 'Kun 6/10, vaihtele kaltevuutta ja mailaa joka pallolla.',
    regression: 'Lyhyempi maila ja 3/4-svingi.',
    nextId: 'ball-below-feet',
    alternatives: ['ball-below-feet', 'uphill-lie'],
    equipment: ['club', 'balls'],
    locations: ['course', 'range'],
    animation: 'swing-34',
    deep: `## Miksi pallo kaartaa vasemmalle
Kun pallo on jalkojen yläpuolella, mailan pohja on kaltevalla alustalla kärki ylhäällä. Lavan loft osoittaa silloin vasemmalle (oikeakätinen), ja pallo lähtee ja kaartaa vasemmalle. Mitä enemmän loftia, sitä suurempi vaikutus – wedgellä enemmän kuin 5-raudalla.

## Säädöt
- **Ote alempaa**: pallo on lähempänä kehoa.
- **Pystympi asento**: vähemmän eteenkallistusta.
- **Tähtäys oikealle**: korjaa odotetun kaarteen.
- **Tasapaino**: paino varpaiden päällä, ettei keho kaadu taaksepäin.

## Talvi
Simulaattorissa harjoitus onnistuu vain, jos alusta on kallistettava. Muuten harjoittele kesällä rangen kaltevalla alueella tai kentällä (harjoituskierroksella).`,
    evidence: 'asiantuntija',
    sources: ['Golfin epätasaisten alustojen valmennuskonsensus', SRC_TRACKMAN],
    tags: ['alustat', 'kaltevuus', 'kentta'],
    searchQuery: 'ball above feet golf shot setup',
  },
  {
    id: 'ball-below-feet',
    name: 'Pallo jalkojen alapuolella',
    category: 'irons',
    track: 'long-game',
    phase: 8,
    goal: 'Hallita lyönti, kun pallo on jalkojen alapuolella: polvet koukkuun, tähtäys vasemmalle.',
    cues: [
      'Polvet koukkuun, pysy alhaalla',
      'Tähtää vasemmalle – pallo kaartaa oikealle',
      'Pienempi svingi, tasapaino kantapäillä',
    ],
    dose: { sets: 2, reps: '6 palloa', durationMin: 15, restSec: 45, balls: 12 },
    club: '7i–9i',
    intensity: 2,
    metric: { label: 'Pallot 15 m ikkunassa', type: 'count', unit: '/10', target: '6/10', targetValue: 6 },
    successCriteria: '6/10 palloa 15 m ikkunassa, osuma puhdas (ei ohuita).',
    commonErrors: [
      'Nousu ylös alaswingissä – ohut osuma',
      'Tähtäys suoraan – pallo oikealle',
      'Paino kaatuu varpaille – kantaosuma',
    ],
    progression: 'Kun 6/10, vaihtele kaltevuutta ja mailaa.',
    regression: '3/4-svingi lyhyellä raudalla.',
    nextId: 'uphill-lie',
    alternatives: ['ball-above-feet', 'downhill-lie'],
    equipment: ['club', 'balls'],
    locations: ['course', 'range'],
    animation: 'swing-34',
    deep: `## Miksi pallo kaartaa oikealle
Kun pallo on jalkojen alapuolella, mailan kärki on alempana kuin kanta. Lavan loft osoittaa oikealle, ja pallo lähtee ja kaartaa oikealle (oikeakätinen). Lisäksi svingi on usein pystympi ja vartalo ei käänny yhtä vapaasti.

## Säädöt
- **Polvet enemmän koukkuun** ja enemmän eteenkallistusta.
- **Ote kahvan päästä**: pallo on kauempana.
- **Tähtäys vasemmalle**.
- **Pienempi svingi**: tasapaino on tärkeämpää kuin pituus.

## Tyypillinen virhe
Vartalo nousee alaswingissä, ja osuma on ohut. Ajatus "pysy alhaalla loppuun asti" on sisäinen ohje – ulkoinen vaihtoehto on "harjaa maata pallon jälkeen".`,
    evidence: 'asiantuntija',
    sources: ['Golfin epätasaisten alustojen valmennuskonsensus', SRC_WULF],
    tags: ['alustat', 'kaltevuus', 'kentta'],
    searchQuery: 'ball below feet golf shot setup',
  },
  {
    id: 'uphill-lie',
    name: 'Ylämäkialusta',
    category: 'irons',
    track: 'long-game',
    phase: 9,
    goal: 'Lyödä ylämäestä: hartiat rinteen suuntaisesti, mailaa enemmän, odota korkeampaa lentoa.',
    cues: [
      'Hartiat rinteen suuntaisesti',
      'Yksi maila enemmän – lento nousee',
      'Svingaa rinnettä pitkin ylös',
    ],
    dose: { sets: 2, reps: '6 palloa', durationMin: 15, restSec: 45, balls: 12 },
    club: '6i–9i',
    intensity: 2,
    metric: { label: 'Pallot ±8 m tavoitteesta', type: 'count', unit: '/10', target: '6/10', targetValue: 6 },
    successCriteria: '6/10 palloa ±8 m tavoitekantomatkasta ja 15 m sivuikkunassa.',
    commonErrors: [
      'Nojaus rinnettä vasten – kaivaa maahan',
      'Sama maila kuin tasaisella – jää lyhyeksi',
      'Paino ei siirry – vasemmalle kaartava koukku',
    ],
    progression: 'Kun 6/10, vaihtele jyrkkyyttä ja mailaa.',
    regression: 'Lyhyt rauta, 3/4-svingi.',
    nextId: 'downhill-lie',
    alternatives: ['downhill-lie', 'ball-above-feet'],
    equipment: ['club', 'balls'],
    locations: ['course', 'range'],
    animation: 'swing-34',
    deep: `## Mitä tapahtuu ylämäessä
Kun hartiat ovat rinteen suuntaisesti, efektiivinen loft kasvaa: pallo lähtee korkeammalle ja kulkee lyhyemmän matkan. Siksi otetaan yleensä mailaa enemmän (tarve kasvaa rinteen jyrkkyyden mukaan).

## Säädöt
- **Hartiat ja lantio rinteen suuntaisesti**.
- **Pallo hieman keskeltä eteenpäin**.
- **Paino enemmän takajalalla** alkuasennossa; painonsiirto on vaikeampaa.
- **Tähtäys hieman oikealle**: monella pallo kaartaa vasemmalle, koska vartalo ei pääse kiertämään läpi.

## Ylämäki vs. pallo jalkojen yläpuolella
Molemmissa pallo kaartaa usein vasemmalle, mutta syy on eri: ylämäessä vartalon kierto jää kesken, jalkojen yläpuolella lavan loft osoittaa vasemmalle.`,
    evidence: 'asiantuntija',
    sources: ['Golfin epätasaisten alustojen valmennuskonsensus', SRC_TRACKMAN],
    tags: ['alustat', 'ylamaki', 'kentta'],
    searchQuery: 'uphill lie golf shot setup',
  },
  {
    id: 'downhill-lie',
    name: 'Alamäkialusta',
    category: 'irons',
    track: 'long-game',
    phase: 10,
    goal: 'Lyödä alamäestä: hartiat rinteen suuntaisesti, pallo taaempana, odota matalampaa lentoa.',
    cues: [
      'Hartiat rinteen suuntaisesti',
      'Pallo taaempana, paino vasemmalla',
      'Seuraa rinnettä alas osuman jälkeen',
    ],
    dose: { sets: 2, reps: '6 palloa', durationMin: 15, restSec: 45, balls: 12 },
    club: '7i–PW',
    intensity: 2,
    metric: { label: 'Puhtaat osumat (ei maa ennen palloa)', type: 'count', unit: '/10', target: '7/10', targetValue: 7 },
    successCriteria: '7/10 puhdasta osumaa ja pallo 15 m ikkunassa.',
    commonErrors: [
      'Nojaus taaksepäin – maa ennen palloa',
      'Yritys nostaa pallo ilmaan – ohut osuma',
      'Liian pitkä maila – pallo lentää matalana yli',
    ],
    progression: 'Kun 7/10, vaihtele jyrkkyyttä ja mailaa.',
    regression: 'Lyhyt rauta ja puolikas svingi.',
    nextId: 'punch-under-trees',
    alternatives: ['uphill-lie', 'ball-below-feet'],
    equipment: ['club', 'balls'],
    locations: ['course', 'range'],
    animation: 'swing-34',
    deep: `## Mitä tapahtuu alamäessä
Kun hartiat ovat rinteen suuntaisesti, efektiivinen loft pienenee: pallo lähtee matalammalle ja vierii pidemmälle. Siksi otetaan usein mailaa vähemmän.

## Säädöt
- **Hartiat rinteen suuntaisesti** (vasen olkapää alempana).
- **Pallo hieman taaempana**.
- **Paino vasemmalla** koko svingin ajan.
- **Seuraa rinnettä**: maila jatkaa alas rinnettä pitkin osuman jälkeen.
- **Tähtäys hieman vasemmalle**: pallo kaartaa usein oikealle.

## Tyypillinen virhe
Vaistomaisesti yritetään auttaa palloa ilmaan nojaamalla taakse. Tämä vie matalimman kohdan pallon taakse – alamäessä vielä pahemmin kuin tasaisella. Ulkoinen tavoite: "harjaa maata pallon jälkeen rinnettä alas".`,
    evidence: 'asiantuntija',
    sources: ['Golfin epätasaisten alustojen valmennuskonsensus', SRC_WULF],
    tags: ['alustat', 'alamaki', 'kentta'],
    searchQuery: 'downhill lie golf shot setup',
  },
  {
    id: 'punch-under-trees',
    name: 'Punch puiden alta',
    category: 'irons',
    track: 'long-game',
    phase: 11,
    goal: 'Palauttaa pallo pelattavaan paikkaan matalalla lyönnillä puiden alta – turvallisesti ja varmasti.',
    cues: [
      'Valitse turvallinen aukko, ei sankarilyönti',
      'Pallo takana, kädet edellä',
      'Lyhyt backswing, lyhyt loppu',
    ],
    feel: 'Pallo lähtee matalana kuin rullaava lyönti.',
    dose: { sets: 2, reps: '8 palloa', durationMin: 15, restSec: 30, balls: 16 },
    club: '6i–8i',
    intensity: 2,
    metric: { label: 'Matalat lyönnit valitulle linjalle (lähtökulma alle 12°)', type: 'count', unit: '/10', target: '7/10', targetValue: 7 },
    successCriteria: '7/10 lyöntiä lähtee alle 12° kulmassa ja ±5° valitusta linjasta.',
    commonErrors: [
      'Liian kunnianhimoinen linja – osuu puuhun',
      'Ranteet nostavat – pallo nousee oksiin',
      'Liian pitkä svingi – hallinta katoaa',
    ],
    progression: 'Kun 7/10, harjoittele myös kaartavaa punchia (pieni draw tai fade).',
    regression: 'Lyhyempi svingi ja 8-rauta.',
    nextId: 'rough-escape',
    alternatives: ['knockdown-wind', 'course-strategy-plan'],
    equipment: ['club', 'balls', 'mat', 'launch-monitor'],
    locations: ['sim', 'range', 'course'],
    animation: 'swing-half',
    deep: `## Strategia ensin
Puiden alta palautus on ensisijaisesti päätös: mikä aukko on turvallinen? Broadien analyysien perusteella tavallisin iso virhe on "sankarilyönti", joka osuu puuhun ja maksaa useamman lyönnin. Pelaa pallo väylälle, vaikka se tarkoittaisi pidempää seuraavaa lyöntiä.

## Tekniikka
- **Pallo takana** → dynamic loft pienenee.
- **Kädet edellä** osumassa.
- **Lyhyt backswing ja loppu** → kontrolli.
- **Maila**: 6–8-rauta – riittävästi loftia, ettei pallo kimpoa matalia esteitä vasten, mutta matala lento.

## Talvi
Simulaattorissa mittari on lähtökulma. Valitse tavoitekulma (esim. alle 12°) ja harjoittele sitä. Kesällä harjoittele oikeissa tilanteissa harjoituskierroksella.`,
    evidence: 'asiantuntija',
    sources: [SRC_BROADIE, SRC_TRACKMAN],
    tags: ['hankalat-paikat', 'punch', 'strategia'],
    searchQuery: 'punch shot under trees golf',
  },
  {
    id: 'rough-escape',
    name: 'Karheikosta lyöminen',
    category: 'irons',
    track: 'long-game',
    phase: 12,
    goal: 'Arvioida pallon asento karheikossa ja valita lyönti, joka pääsee varmasti ulos.',
    cues: [
      'Lue asento: istuuko pallo vai onko se pinnalla',
      'Syvä karheikko: loftia enemmän, jyrkempi kaari',
      'Ote tiukempi, lapa ei saa kääntyä',
    ],
    dose: { sets: 2, reps: '8 palloa eri asennoista', durationMin: 20, restSec: 30, balls: 16 },
    club: '9i, PW, hybridi',
    intensity: 3,
    metric: { label: 'Pallot ulos karheikosta valitulle alueelle', type: 'count', unit: '/10', target: '7/10', targetValue: 7 },
    successCriteria: '7/10 palloa ulos karheikosta ja valitulle alueelle (väylä tai viheriön edusta).',
    commonErrors: [
      'Liian pitkä maila syvästä karheikosta',
      'Ruoho kääntää lavan kiinni – pallo vasemmalle',
      '"Flyer"-asennon (pallo pinnalla) yllättävä pituus',
    ],
    progression: 'Kun 7/10, harjoittele hybridillä keskisyvästä karheikosta.',
    regression: 'Vain lyhyt rauta, tavoite ulos väylälle.',
    nextId: 'fairway-bunker',
    alternatives: ['hybrid-sweep', 'course-strategy-plan'],
    equipment: ['club', 'balls'],
    locations: ['course', 'range'],
    animation: 'swing-34',
    deep: `## Asennon lukeminen
Karheikossa tärkeintä on asento:
- **Pallo pinnalla** (ruoho alla): voi lentää pidemmälle kuin normaalisti, koska ruoho lavan ja pallon välissä vähentää spiniä ("flyer").
- **Pallo pohjassa**: tarvitaan loftia ja jyrkempää kaarta; pituus jää lyhyeksi.

## Tekniikka
- Jyrkempi kaari vähentää ruohon määrää lavan ja pallon välissä.
- Tiukempi ote (silti ei puristusta): ruoho tarttuu kaulaan ja kääntää lapaa kiinni.
- Hybridi toimii keskisyvässä karheikossa paremmin kuin pitkä rauta.

## Strategia
Broadien strokes gained -aineistossa karheikosta lyönti on keskimäärin selvästi väylältä lyöntiä vaikeampi. Tärkein tavoite on päästä ulos ja välttää toinen karheikkolyönti.

## Talvi
Simulaattorissa karheikkoa ei voi aidosti harjoitella. Kesällä harjoituskierroksilla ja harjoitusalueella.`,
    evidence: 'asiantuntija',
    sources: [SRC_BROADIE, SRC_TRACKMAN],
    tags: ['hankalat-paikat', 'karheikko', 'kesa'],
    searchQuery: 'how to hit out of thick rough iron',
  },
  {
    id: 'fairway-bunker',
    name: 'Väyläbunkkeri',
    category: 'irons',
    track: 'long-game',
    phase: 13,
    goal: 'Lyödä väyläbunkkerista pallo ensin niin, että pallo ylittää reunan ja kulkee riittävästi.',
    cues: [
      'Valitse maila, joka ylittää reunan varmasti',
      'Jalat kevyesti hiekkaan, ote alempaa',
      'Pallo ensin – tähtää pallon yläosaan',
    ],
    dose: { sets: 2, reps: '8 palloa', durationMin: 20, restSec: 30, balls: 16 },
    club: '7i–9i, hybridi matalan reunan bunkkerissa',
    intensity: 2,
    metric: { label: 'Puhtaat osumat reunan yli', type: 'count', unit: '/10', target: '7/10', targetValue: 7 },
    successCriteria: '7/10 palloa ylittää reunan ja kulkee vähintään 80 % mailan normaalista kantomatkasta.',
    commonErrors: [
      'Hiekka ensin – pallo jää bunkkeriin',
      'Liian vähän loftia – reuna',
      'Alavartalo liikkuu liikaa – osuma epätarkka',
    ],
    progression: 'Kun 7/10, kokeile pidempää mailaa matalasta bunkkerista.',
    regression: 'Lyhyempi maila, 3/4-svingi.',
    nextId: 'sim-random-course',
    alternatives: ['bunker-line-drill', 'mid-iron-strike'],
    equipment: ['club', 'balls'],
    locations: ['bunker', 'course'],
    animation: 'swing-34',
    deep: `## Väyläbunkkeri vs. viheriöbunkkeri
Viheriöbunkkerissa lyödään hiekkaa (pallo kulkee hiekan mukana). Väyläbunkkerissa tavoite on päinvastainen: **pallo ensin**, mahdollisimman vähän hiekkaa.

## Tekniikka
- **Ote alempaa** (jalat ovat hieman hiekassa, eli pallo on suhteessa korkeammalla).
- **Vakaa alavartalo**: vähemmän jalkojen liikettä, enemmän kiertoa ylävartalossa.
- **Pallo keskellä tai hieman taaempana**.
- **Ulkoinen tavoite**: "osu pallon yläpuoliskoon" – monella tämä tuottaa juuri puhtaan osuman, ei ohutta.

## Mailan valinta
Ensin reuna: valitse maila, jolla on loftia ylittää reuna varmasti. Sitten pituus. Hybridi toimii matalan reunan bunkkerissa hyvin leveän pohjansa ansiosta.

## Talvi
Ei harjoiteltavissa simulaattorissa. Kesällä bunkkerialueella.`,
    evidence: 'asiantuntija',
    sources: ['Golfin väyläbunkkerilyöntien valmennuskonsensus', SRC_WULF],
    tags: ['hankalat-paikat', 'bunkkeri', 'kesa'],
    searchQuery: 'fairway bunker shot technique iron',
  },
  {
    id: 'sim-random-course',
    name: 'Simulaattorin satunnainen kenttä',
    category: 'irons',
    track: 'long-game',
    phase: 14,
    goal: 'Siirtää taidot pelinomaiseen tilanteeseen: joka lyönti eri etäisyys, maila ja kohde.',
    cues: [
      'Täysi rutiini jokaiseen lyöntiin',
      'Valitse kohde strategisesti, ei lippu automaattisesti',
      'Kirjaa tulos – ei uusintoja',
    ],
    feel: 'Tämä on kierros, ei harjoitus.',
    dose: { sets: 1, reps: '18 lähestymislyöntiä satunnaisista etäisyyksistä', durationMin: 40, balls: 18 },
    club: 'Kaikki rauta- ja puumailat',
    intensity: 3,
    metric: { label: 'Viheriöllä tai 10 m sisällä lipusta', type: 'count', unit: '/18', target: '9/18', targetValue: 9 },
    successCriteria: '9/18 lyöntiä viheriöllä tai 10 m sisällä lipusta; kirjattu jokaisen lyönnin etäisyys ja tulos.',
    commonErrors: [
      'Lyöntejä toistetaan, kun tulos on huono',
      'Sama maila monta kertaa peräkkäin',
      'Rutiini lyhenee kesken',
    ],
    progression: 'Kun 9/18 kahdella kerralla, käytä kenttätilaa tai lisää tuuli ja epätasaiset alustat.',
    regression: 'Rajaa etäisyydet 100–160 m väliin.',
    alternatives: ['random-practice-clubs-targets', 'sim-scoring-round', 'worst-ball-game'],
    equipment: ['club', 'balls', 'mat', 'simulator', 'launch-monitor'],
    locations: ['sim'],
    animation: 'swing-full',
    deep: `## Miksi satunnainen kenttä
Kentällä mikään lyönti ei ole sama kuin edellinen. Satunnaistettu harjoittelu (Shea & Morgan 1979; Porter & Magill 2010) tuottaa paremman siirtovaikutuksen kuin blokki, vaikka tulos harjoituksessa näyttää heikommalta.

## Toteutus
- Käytä simulaattorin satunnaista etäisyystilaa tai arvo etäisyydet etukäteen (esim. 90–200 m).
- Vaihtele myös alustaa (väylä, karheikko), jos simulaattori tukee.
- Täysi rutiini: etäisyys, tuuli, kohde, mailan valinta, harjoitusliike, lyönti.

## Strategia
Broadien analyysi: lähestymisessä tavoite ei ole aina lippu, vaan alue, jossa odotettu tulos on paras. Jos lippu on reunalla, tähtää viheriön keskelle.

## Seuranta
Kirjaa etäisyys, maila ja tulos. Ajan myötä näet, millä etäisyyksillä tarvitset lisää harjoitusta.`,
    evidence: 'tutkimus',
    sources: [SRC_SHEA, 'Porter & Magill 2010: asteittain kasvava interferenssi', SRC_BROADIE],
    tags: ['simulaattori', 'satunnainen', 'peli', 'talvi'],
    searchQuery: 'golf simulator practice game random distances',
  },
];

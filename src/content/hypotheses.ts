/**
 * Max Out – Swing Lab: testattavat lyöntiajatukset (A–F).
 * A on kontrolli. B perustuu Hoganin opetukseen (valmennusmielikuva),
 * C–E ovat käyttäjän omia hypoteeseja, F yhdistää vain toimiviksi osoittautuneet.
 * Oikeakätinen pelaaja: vasen = lead, oikea = trail.
 * Videokulmat: DTL = takaa kohdelinjalta, FO = edestä.
 * P-asennot: P4 = yläasento, P5 = vasen käsivarsi vaakatasossa alaswingissä,
 * P6 = varsi vaakatasossa alaswingissä, P7 = osuma, P8 = varsi vaakatasossa osuman jälkeen.
 */
import type { SwingHypothesis, Source } from './types';

const HOGAN_1957: Source = {
  title: 'Five Lessons: The Modern Fundamentals of Golf',
  author: 'Ben Hogan & Herbert Warren Wind',
  year: 1957,
  type: 'kirja',
};

const HOGAN_VIDEO: Source = {
  title: 'Ben Hogan – Best Drill (YouTube)',
  author: 'Ben Hogan',
  url: 'https://youtu.be/xiRVXQ2t8SM',
  type: 'video',
};

const AMG_VIDEO: Source = {
  title: 'Unlock Hidden Speed Hiding Inside of You!',
  author: 'Athletic Motion Golf',
  type: 'video',
  note: 'n. 4:15–4:53: oikean käsivarren kierto vs. työntäminen poikittain; kyynärpää ”lonkan takana”.',
};

const TRACKMAN_U: Source = {
  title: 'Trackman University – parametrien määritelmät ja pallon lennon perusteet',
  author: 'Trackman',
  type: 'verkkosivu',
};

const PINK_1990: Source = {
  title: 'Electromyographic analysis of the shoulder during the golf swing',
  author: 'Marilyn Pink, Frank W. Jobe & Jacquelin Perry',
  year: 1990,
  type: 'tutkimus',
  note: 'American Journal of Sports Medicine.',
};

const TINMARK_2010: Source = {
  title: 'Elite golfers’ kinematic sequence in full-swing and partial-swing shots',
  author: 'Fredrik Tinmark ym.',
  year: 2010,
  type: 'tutkimus',
  note: 'Sports Biomechanics.',
};

const WULF_2013: Source = {
  title: 'Attentional focus and motor learning: a review of 15 years',
  author: 'Gabriele Wulf',
  year: 2013,
  type: 'tutkimus',
  note: 'International Review of Sport and Exercise Psychology.',
};

/** Yhteiset mittarit, joilla jokaista hypoteesia verrataan kontrolliin A. */
const CORE_METRICS: string[] = [
  'Club speed (keskiarvo ja paras, mph)',
  'Smash factor (keskiarvo)',
  'Face to path (keskiarvo ja keskihajonta)',
  'Lateral dispersion / sivuhajonta (m)',
  'Strike location: osumat keskialueelle /10 (impact tape tai suihke)',
  'Tuntuma: käsivarsien jännitys 1–10 ja ”vaivattomuus” 1–10',
];

export const HYPOTHESES: SwingHypothesis[] = [
  // A -----------------------------------------------------------------------
  {
    id: 'hyp-a-baseline',
    code: 'A',
    name: 'Normaali lyöntini (kontrolli)',
    summary: 'Nykyinen svingi ilman erityistä lyöntiajatusta. Toimii vertailukohtana kaikille muille hypoteeseille – ilman kontrollia ei voi tietää, mikä muutos oikeasti auttoi.',
    cues: ['Lyö normaalisti – ei teknistä ajatusta', 'Ajatus kohteessa'],
    whatToFeel: 'Tavallinen, tuttu lyönti. Tavoite ei ole hyvä tuntuma vaan rehellinen lähtötaso.',
    biomechanics: `## Miksi kontrolli tarvitaan

Jokaisella sessiolla on oma ”päivän muotonsa”: lämpötila, väsymys, laite, pallot ja ajatukset vaihtelevat. Jos testaat hypoteesia B maanantaina ja vertaat sitä viime viikon tuloksiin, et tiedä, johtuiko muutos ajatuksesta vai päivästä.

## Protokolla

- **Sama sessio**: lyö A ja testattava hypoteesi samassa sessiossa, samalla mailalla, samalla pallolla ja samalla laitteella.
- **Vuorottelu**: blokit A–X–A–X (esim. 5 lyöntiä per blokki, yhteensä 20+20). Vuorottelu tasoittaa lämpenemisen ja väsymisen vaikutusta.
- **Vähintään 3 sessiota** ennen johtopäätöstä. Yksittäinen hyvä päivä ei todista mitään.
- **Mailat**: 7-rauta (tekniikka) ja draiveri (nopeus ja hajonta) erikseen.

## Mitä kontrollista kirjataan

- Kaikki ydinmittarit (ks. keyMetrics) keskiarvoina ja keskihajontoina.
- Videot DTL ja FO samoista P-asennoista kuin muissa hypoteeseissa.
- Oman svingin nivelliikkeet videolta: oikean kyynärpään koukistus P4:ssä, oikean kyynärpään paikka P6:ssa, vasemman ranteen asento P7:ssä, lantion avautuminen P7:ssä.

## Tulkinta

- **Vähimmäisero**: pidä muutosta todellisena vasta, kun se ylittää normaalin vaihtelun – esim. club speed yli ~1,5 mph, face-to-path-hajonta selvästi pienempi (yli ~0,5°), sivuhajonta yli ~10 % pienempi. Rajat ovat käytännön nyrkkisääntöjä, eivät tilastollisia totuuksia.
- Jos hypoteesi parantaa yhtä mittaria mutta heikentää toista, ratkaisee kokonaisuus: sivuhajonta ja osuma ennen nopeutta tekniikkajaksolla.`,
    risks: [
      'Kontrolli ”paranee” huomaamatta, kun keskityt muuhun – lyö A aidosti ilman ajatusta.',
      'Liian pieni otos (alle 15–20 lyöntiä per ehto) antaa sattumanvaraisia tuloksia.',
      'Eri laite, pallo tai olosuhde kontrollin ja testin välillä tekee vertailusta arvottoman.',
      'Tuloksen toivominen vääristää tulkintaa: päätä onnistumisrajat ennen sessiota.',
    ],
    videoCheckpoints: [
      'DTL P4: oikean kyynärpään suunta (maahan vs. taakse) ja mailan asento tasoon nähden.',
      'DTL P6: kädet ja oikea kyynärpää suhteessa oikeaan lonkkaan; varren suunta (pallon ulkopuolella vai sisäpuolella).',
      'DTL P7: lantion ja rintakehän avautuminen, pään korkeus vs. osoite.',
      'FO P7: vasen ranne (tasainen/ojennus/koukistus), käsien paikka suhteessa palloon.',
      'FO P8: vasen kyynärpää – taittuuko alas vai nouseeko (kanansiipi)?',
    ],
    keyMetrics: CORE_METRICS,
    evidence: 'asiantuntija',
    drills: ['speed-baseline-test', 'strike-location-ladder', 'start-line-gate'],
    sources: [TRACKMAN_U],
  },

  // B -----------------------------------------------------------------------
  {
    id: 'hyp-b-hogan-connection',
    code: 'B',
    name: 'Hoganin kyynärpäiden ja vartalon yhteys',
    summary: 'Käsivarret liikkuvat yhtenä kokonaisuutena rintakehän edessä, kyynärpäiden kärjet osoittavat osoitteessa kohti lonkkaluita ja vartalon kierto vie mailaa. Yhteys, ei puristus.',
    cues: ['Kädet rintakehän edessä koko ajan', 'Vartalo vie, kädet seuraavat', 'Rento ote, nopea kierto'],
    whatToFeel: 'Käsivarret tuntuvat kevyiltä ja ”mukana kulkevilta”; liike tulee rintakehän ja lantion kierrosta. Osuma tuntuu vaivattomalta, ei lyödyltä.',
    biomechanics: `## Osoite

- **Olkavarret**: kevyesti rintakehän sivuja vasten. Molemmat olkavarret ovat lievässä **ulkokierrossa**, minkä vuoksi kyynärpäiden kärjet osoittavat alas ja kohti lonkkaluita (Hogan). Oikea olkavarsi on hieman enemmän lähentynyt ja alempana.
- **Kyynärpäät**: lähes suorat, ei lukittuja.
- **Ote**: kädet yhtenä yksikkönä; paine vasemman käden viimeisissä sormissa ja oikean käden kahdessa keskisormessa.

## Backswing

- **Vasen olkavarsi**: **vaakasuora lähennys** rinnan yli; pysyy kevyesti rintakehää vasten.
- **Oikea olkavarsi**: **loitonnus** ja **ulkokierto**; oikean kyynärnivelen **koukistus** noin suoraan kulmaan. Kärki osoittaa maahan – kyynärpää irtoaa kyljestä täydessä svingissä, mutta pysyy rintakehän edessä.
- **Kyynärvarret**: vasen lievä pronaatio, oikea lievä supinaatio (lapa avautuu suhteessa maahan kierron mukana).
- **Ranteet**: **radiaalideviaatio** (taitto). Vasen ranne lähellä tasaista.
- **Vartalo**: hartiat kiertyvät, lantio seuraa. Käsivarsien ja rintakehän välinen kulma pysyy suhteellisen vakaana ensimmäisen osan ajan.

## Alaswing ja osuma

- **Lantio aloittaa**: vasemman lonkan sisäkierto ja painon siirto etujalalle ennen kuin käsivarret aloittavat.
- **Oikea olkavarsi**: **lähennys** kohti kylkeä (kyynärpää palaa kyljen lähelle, Hogan); ulkokierto säilyy alussa ja muuttuu sisäkierroksi osumaa kohti.
- **Oikea kyynärpää**: ojentuu asteittain; osumassa vielä hieman koukussa.
- **Vasen käsivarsi**: pysyy rintakehän edessä; vasen ranne tasainen tai lievästi koukistunut osumassa; vasen kyynärvarsi supinoituu osuman läpi.
- **Yhteys mekaanisesti**: kädet pysyvät rintalastan edessä, koska olkavarsien asento suhteessa rintakehään muuttuu vähän – rintakehän kierto tuottaa suuren osan käsien liikkeestä.

## Näytön taso

- **[Asiantuntija]** Lantion aloittama sekvenssi ja käsien pysyminen vartalon edessä ovat laajasti hyväksyttyjä ja sopivat kineettisen sekvenssin tutkimukseen.
- **[Mielikuva]** ”Yhteen sidotut käsivarret” on tuntuma, ei kuvaus lihasaktiivisuudesta.`,
    risks: [
      'Puristus: kyynärpäät painetaan kylkiin → jännitys nousee, vapautus jarruttuu, club speed laskee.',
      'Liian kapea kaari: käsivarret ”liimataan” niin, että backswing lyhenee ja nopeus putoaa.',
      'Vartalo kiertyy, mutta kädet eivät vapaudu: lapa jää auki → push/slice tai blokki oikealle.',
      'Lantio liian aikaisin ja liian paljon ilman käsivarsien seuraamista → jumiutuminen ja kaksisuuntainen virhe.',
      'Hoganin koukunestoelementit (heikko ote, cupping) pahentavat slicea, jos ne otetaan mukaan huomaamatta.',
    ],
    videoCheckpoints: [
      'FO osoite: kyynärpäiden kärjet kohti lonkkaluita, olkavarret kevyesti rintakehää vasten (ei puristusta näkyvissä hartioissa).',
      'FO P4: kädet edelleen rintakehän edessä – eivät karkaa pään taakse.',
      'DTL P4: oikean kyynärpään kärki osoittaa maahan, ei taakse (”lentävä kyynärpää”).',
      'FO P5–P6: lantio avautuu ennen käsiä; kädet rintalastan edessä.',
      'DTL P6: oikea kyynärpää palaa kyljen lähelle, maila ei tule ulkokautta.',
      'FO P7: vasen ranne tasainen/lievästi koukistunut, kädet pallon edellä (raudat).',
    ],
    keyMetrics: [...CORE_METRICS, 'Lähtösuunta (launch direction) – portti 1–2 m'],
    evidence: 'valmennusmielikuva',
    drills: ['hogan-mini-noclub', 'hogan-mini-club', 'hogan-mini-ball', 'two-hand-unit', 'half-swing', 'three-quarter-swing', 'full-swing-tempo'],
    sources: [HOGAN_1957, HOGAN_VIDEO, TINMARK_2010],
  },

  // C -----------------------------------------------------------------------
  {
    id: 'hyp-c-tennis-two-hand',
    code: 'C',
    name: 'Kahden käden tennislyöntimielikuva',
    summary: 'Svingi tunnetaan kuin vasenkätisen pelaajan kahden käden rystylyönti: vartalo kääntyy ja kaksi kättä kulkevat yhtenä yksikkönä läpi lyönnin. Testattava oletus, ei todettu malli.',
    cues: ['Kaksi kättä, yksi lyönti', 'Käänny läpi kuin rystylyönnissä', 'Pidä selkäkulma'],
    whatToFeel: 'Vartalo vie lyönnin; kumpikaan käsi ei dominoi. Läpilyönti jatkuu luontevasti kohteen suuntaan ja ympäri.',
    biomechanics: `## Mitä mielikuva todennäköisesti muuttaa

**[Hypoteesi]** Mielikuva vaikuttaa pääosin kolmeen asiaan: vartalon kierron osuuteen, käsien yhtenäisyyteen ja tason kaltevuuteen.

## Nivelliikkeet, joita mielikuva voi tukea

- **Lantio ja rintakehä**: voimakas kierto kohti kohdetta, kuten tennispelaaja kääntyy lyöntiin. Tukee kineettistä sekvenssiä.
- **Olkavarret**: pysyvät vartalon edessä; vasen olkavarsi vaakasuorassa lähennyksessä backswingissä, oikea loitontuneena ja ulkokiertyneenä – samat kuin B:ssä.
- **Kädet**: yksi yksikkö; oikea käsi ei ”heitä” (ei ennenaikaista oikean kyynärpään ojennusta eikä ranteen ulnaarideviaatiota).

## Nivelliikkeet, joita mielikuva voi häiritä

- **Selän kallistus (lantiotaivutus)**: tennisasento on pystympi. Jos selkäkulma nousee alaswingissä, kädet nousevat ja osuma siirtyy kantaan tai ohueksi.
- **Tason kaltevuus**: tennistaso on lähes vaakasuora. Jos olkavarret lähentyvät liikaa vaakasuunnassa (käsivarret kulkevat vartalon ympäri matalalla), maila tulee liian sisäkautta ja liian loivasti → rata sisältä ulos, pushit ja koukut.
- **Kyynärvarsien kierto**: tenniksen ”tuulilasinpyyhin” = vasemman kyynärvarren nopea supinaatio ja oikean pronaatio osuman läpi. Golfissa tämä nostaa lavan sulkeutumisnopeutta → suurempi lähtösuunnan hajonta, koukut.
- **Attack angle**: topspin-ajatus (alhaalta ylös) voi muuttaa rautojen iskukulman nousevaksi → paksut ja ohuet osumat.

## Missä mielikuva voi olla hyödyllisin

- Draiverissa, jossa tasainen tai ylöspäin osuma ja hieman loivempi taso ovat toivottuja.
- Pelaajalla, jonka svingi on käsivetoinen tai jonka oikea käsi dominoi.`,
    risks: [
      'Liian loiva taso → maila liian sisäkautta, push/koukku-kaksisuuntainen virhe.',
      'Kyynärvarsien voimakas kierto (”topspin”) → lavan sulkeutumisnopeus kasvaa, koukut ja pullit lisääntyvät.',
      'Selkäkulman nousu (pystyyn nouseminen) → kantaosumat, ohuet osumat.',
      'Rautojen attack angle muuttuu nousevaksi → paksut/ohuet osumat, carryn hajonta kasvaa.',
      'Mielikuva siirtää huomion kehoon (sisäinen fokus), jos se muotoillaan käsien liikkeiksi.',
    ],
    videoCheckpoints: [
      'DTL P6: onko varsi suunnilleen oikean kyynärvarren suuntainen vai selvästi sen alapuolella (liian loiva)?',
      'DTL P7: onko lantion taivutus (selkäkulma) säilynyt vai onko pelaaja noussut ylös?',
      'FO P7–P8: kääntyvätkö kyynärvarret voimakkaasti heti osuman jälkeen (lapa ”kiinni” jo P8:ssa)?',
      'FO P8: kädet kulkevat vartalon mukana vai ohittavat sen?',
      'FO osuma: turpeen paikka raudoilla – pallon edessä vai takana?',
    ],
    keyMetrics: [...CORE_METRICS, 'Attack angle raudoilla (pysyykö negatiivisena)', 'Lähtösuunnan keskihajonta'],
    evidence: 'hypoteesi',
    drills: ['tennis-two-hand-swing', 'two-hand-unit', 'hogan-mini-club', 'start-line-gate', 'strike-location-ladder'],
    sources: [HOGAN_1957, TINMARK_2010, WULF_2013],
  },

  // D -----------------------------------------------------------------------
  {
    id: 'hyp-d-right-arm-rotation',
    code: 'D',
    name: 'Oikean olkavarren kierto ja kyynärpään laskeutuminen',
    summary: 'AMG-havainnon pohjalta: oikeaa käsivartta ei työnnetä poikittain vartalon eteen, vaan kyynärpää laskeutuu ensin ja olkavarsi kiertyy (sisäkierto) osumaa kohti. Kyynärpää pysyy lantion kyljellä jäämättä jumiin.',
    cues: ['Kyynärpää alas, ei eteen', 'Kierrä käsivartta, älä työnnä', 'Kyynärpää kulkee lantion mukana'],
    whatToFeel: 'Alaswingin alussa oikea kyynärpää ”putoaa” kohti oikeaa lonkkaa; osumaa kohti käsivarsi kiertyy ja maila vapautuu ilman, että kädet työntyvät kohti palloa. Nopeus tuntuu tulevan ”itsestään”.',
    biomechanics: `## Lähtökohta: AMG:n havainto

Athletic Motion Golf kuvaa, että hyvät pelaajat eivät aja oikeaa käsivartta poikittain vartalon eteen, vaan kiertävät sitä. Kierto vie kyynärpään ulos, poispäin pelaajasta, pitää sen lonkan takana ja päästää energian mailanpäähän. Tämä hypoteesi muuttaa havainnon vaiheittaiseksi nivelliikkeiden kuvaukseksi.

## Vaihe 1 – yläasento (P4)

- **Oikea olkapää**: loitonnus ja **ulkokierto**.
- **Oikea kyynärnivel**: koukistus noin 90° (yksilöllinen).
- **Oikea ranne**: ojennus (kämmenselkä taipunut taaksepäin).
- **Oikea kyynärvarsi**: lievä supinaatio.

## Vaihe 2 – alaswingin alku (P4 → P5/P6): kyynärpää laskeutuu

- **Oikea olkapää**: **lähennys** – kyynärpää laskeutuu kohti oikeaa lonkkaa. **Ulkokierto säilyy** pääosin.
- **Oikea kyynärnivel**: koukistus säilyy suurelta osin (ei heittoa).
- **Oikea ranne**: ojennus säilyy.
- **Vaikutus mailaan**: maila madaltuu (shallowing), kädet laskevat ja rata siirtyy sisäkautta tulevaksi.
- **[Asiantuntija]** Tämä on laajasti opetettu malli hyvän alaswingin alusta.

## Vaihe 3 – kiihdytys osumaan (P6 → P7): olkavarsi kiertyy

- **Oikea olkapää**: **sisäkierto** kiihtyy; vaakasuora lähennys pysyy maltillisena (ei työntöä poikittain).
- **Oikea kyynärnivel**: ojentuu, mutta on osumassa yhä hieman koukussa.
- **Oikea kyynärvarsi**: pronaatio.
- **Oikea ranne**: ojennus vähenee; ulnaarideviaatio (vapautus).
- **Kyynärpään kärki**: sisäkierron myötä kääntyy ulos/taaksepäin – AMG:n ”out away from you”.
- **Vaikutus mailaan**: lapa sulkeutuu ja mailanpää kiihtyy. **[Tutkimus]** Olkapään sisäkiertäjät ja lähentäjät ovat aktiivisimpia kiihdytysvaiheessa (Pink ym. 1990). **[Hypoteesi]** Että tämän tietoinen korostaminen lisää juuri sinun nopeuttasi.

## ”Lonkan takana” vs. ”jumissa lonkan takana”

- **[Hypoteesi]** Yhteensopiva tulkinta: lantio kiertyy auki, ja kyynärpää kulkee lantion mukana sen kyljellä – FO-kuvassa kyynärpää ei ohita oikeaa lonkkaa kohti kohdetta ennen osumaa. Tämä on ”lonkan takana” ilman jumiutumista.
- **Jumissa**: lantio ja rintakehä ovat avautuneet, mutta oikea kyynärpää ja kädet ovat jääneet pelaajan taakse (DTL: selvästi oikean lonkan takana, kädet piilossa vartalon takana P6:ssa). Seurauksena kaksisuuntainen virhe: lapa jää auki (push) tai kädet kääntävät sen nopeasti kiinni (matala koukku).

## Ajoitus on koko hypoteesin ydin

- Liian aikainen sisäkierto (jo P4–P5) → maila jyrkkenee ja tulee ulkokautta, lapa sulkeutuu aikaisin → pullit ja pull-koukut.
- Liian myöhäinen tai puuttuva sisäkierto, kun kyynärpää on laskeutunut syvälle → jumiutuminen → pushit/blokit, ja kompensaationa koukut.`,
    risks: [
      'Liiallinen laskeutuminen (”drop”) yhdistettynä vartalon pysähtymiseen → kyynärpää jumiin lonkan taakse, push/koukku-virhe.',
      'Sisäkierto liian aikaisin → ulkokautta tuleva, jyrkkä maila ja suljettu lapa (pullit).',
      'Tietoinen käsivarsiliike vie huomion kehoon ja voi rikkoa ajoituksen; pidä cue ulkoisena (maila/pallo) kun mahdollista.',
      'Nopea, toistuva sisäkierto kuormittaa olkapäätä ja kyynärpään sisäpuolta – lisää määrää asteittain, tee vahvistavia harjoitteita (ulko- ja sisäkierto kuminauhalla). Terävä kipu → lopeta ja hakeudu ammattilaiselle.',
      'Oikean kyynärpään ennenaikainen ojennus (heitto) naamioituu ”kierroksi” → kaaren pohja taakse, paksut osumat.',
    ],
    videoCheckpoints: [
      'DTL P4: oikean kyynärpään kärki osoittaa maahan (ulkokierto), ei taakse.',
      'DTL P5: oikea kyynärpää on laskeutunut kohti oikeaa lonkkaa; kyynärkulma säilynyt.',
      'DTL P6: varsi oikean kyynärvarren suuntainen tai hieman sen alla; kädet näkyvissä eivätkä piilossa vartalon takana (ei jumissa).',
      'FO P6: oikea kyynärpää ei ohita oikeaa lonkkaa kohti kohdetta (ei työntöä poikittain).',
      'FO P7: oikea kyynärpää yhä hieman koukussa, lantio avautunut; kyynärpään kärki osoittaa ulos/taakse.',
      'DTL P7: pää ja selkäkulma säilyneet – kädet eivät nouse ylös-ulos.',
    ],
    keyMetrics: [
      ...CORE_METRICS,
      'Club path (siirtyykö kohti sisältä ulos) ja face angle -hajonta',
      'Kaksisuuntaisen virheen seuranta: pushien ja koukkujen osuus /20',
    ],
    evidence: 'hypoteesi',
    drills: ['right-arm-rotation', 'elbow-direction-check', 'hogan-mini-club', 'half-swing', 'start-line-gate', 'band-external-rotation', 'band-internal-rotation'],
    sources: [AMG_VIDEO, PINK_1990, HOGAN_1957, TRACKMAN_U],
  },

  // E -----------------------------------------------------------------------
  {
    id: 'hyp-e-elbow-directions',
    code: 'E',
    name: 'Kyynärpäiden osoitussuunnat osumassa',
    summary: 'Osumassa oikean kyynärpään kärki osoittaa enemmän taaksepäin ja vasemman kyynärpään kärki enemmän kohteen suuntaan. Hypoteesi koskee kärkien osoitussuuntaa (olkavarsien kiertoa), ei kyynärpäiden sijaintia.',
    cues: ['Oikea kärki taakse osumassa', 'Vasen kärki kohti kohdetta', 'Kädet pysyvät rintakehän edessä'],
    whatToFeel: 'Osumassa käsivarret tuntuvat ”kierretyiltä” ja tiiviiltä rintakehän edessä; maila vapautuu ilman, että kädet heittävät tai vasen kyynärpää nousee.',
    biomechanics: `## Ensin määritelmä: mihin suhteeseen ”taakse” ja ”kohteeseen”?

Osumassa lantio on avautunut ja rintakehä hieman. Suunnan voi määrittää kahdella tavalla:

- **Suhteessa kohdelinjaan** (kenttä): ”taakse” = poispäin kohteesta.
- **Suhteessa omaan rintakehään**: ”taakse” = selän suuntaan.

Nämä tuottavat eri nivelliikkeet. Kirjaa Swing Labiin, kumpaa tarkoitat, ja tarkista se videolta samasta kulmasta joka kerta.

## Oikea kyynärpää: kärki enemmän taaksepäin

- **Nivelliike**: oikean olkavarren **sisäkierto** kääntää kärjen ulos/taakse. Kyynärnivel on osumassa yhä hieman koukussa.
- **Yhteys hypoteesiin D**: tämä on D:n vaiheen 3 lopputulos. E kuvaa saman asian osumahetken asentona.
- **Vaikutus mailaan**: sulkee lapaa ja liittyy vapautukseen. **[Asiantuntija]**

## Vasen kyynärpää: kärki enemmän kohteeseen

- **Nivelliike**: vasemman olkavarren **sisäkierto** suoralla käsivarrella kääntää kärjen ulos, kohti kohdetta.
- **Vaikutus mailaan**: suoralla käsivarrella olkavarren sisäkierto kiertää koko käsivartta samaan suuntaan kuin vasemman kyynärvarren pronaatio – eli **avaa** lapaa, ellei vasen kyynärvarsi samalla supinoidu enemmän tai ranne koukistu.
- **Mahdollinen hyöty [Hypoteesi]**: vasen olkavarsi pysyy tiiviisti rintakehää vasten, ja vasen puoli ”pitää” osuman läpi.

## Ammattimainen arvio yhdistelmästä

- **[Hypoteesi]** Oikean olkavarren sisäkierto sulkee lapaa, vasemman olkavarren sisäkierto avaa sitä. Yhdessä ne voivat kumota toisiaan, jolloin lavan asento ratkeaa kyynärvarsien ja ranteiden kautta. Tämä voi olla hyvä (vakaampi lapa) tai huono (lisää muuttujia) – vain data kertoo.
- **[Hypoteesi]** Tämä yhdistelmä tarkoittaa, että kyynärpäiden kärjet osoittavat osumassa poispäin toisistaan. Se poikkeaa Hoganin osoiteasennosta (kärjet kohti lonkkaluita), mikä ei ole ristiriita sinänsä – osumassa käsivarsien asento on joka tapauksessa eri kuin osoitteessa.

## Missä raja menee virheeseen

- **Oikea kyynärpää liikaa taakse**:
  - jos kärki kääntyy taakse olkavarren **loitonnuksella** (kyynärpää nousee irti kyljestä) eikä sisäkierrolla → kädet nousevat ylös-ulos: kantaosumat, ohuet osumat, rata ulkoa sisään.
  - jos se yhdistyy vartalon pysähtymiseen → käsi jatkaa, kahva pysähtyy ja mailanpää ohittaa kädet = **flip**: suuri dynaaminen loft, korkea ja vaihteleva lento.
- **Vasen kyynärpää liikaa kohteeseen**:
  - jos samalla kyynärnivel koukistuu ja olkavarsi loitontuu → **kanansiipi**: avoin lapa, lisää loftia, ohuet osumat.

> Tämä hypoteesi koskee **osoitussuuntaa**, ei sijaintia. Jos huomaat muuttavasi kyynärpäiden paikkaa (ylös, ulos, taakse), et testaa enää E:tä.`,
    risks: [
      'Oikea kyynärpää kääntyy taakse loitonnuksella (nousee kyljestä) → kädet ylös-ulos, kantaosumat ja ulkoa sisään -rata.',
      'Oikea kärki taakse + vartalon pysähtyminen → flip: kahva pysähtyy, dynaaminen loft kasvaa, hajonta kasvaa.',
      'Vasen kärki kohteeseen + kyynärpään koukistus → kanansiipi: avoin lapa, ohuet osumat, lyhyet lyönnit oikealle.',
      'Vasemman olkavarren sisäkierto avaa lapaa – voi lisätä slicea, jos kyynärvarsi ei kompensoi.',
      'Asentoon osumahetkellä ei voi tietoisesti vaikuttaa (osuma kestää alle millisekunnin); ajatus vaikuttaa vain siihen, mitä tapahtuu ennen osumaa.',
    ],
    videoCheckpoints: [
      'FO P7 (240 fps, jos mahdollista): oikean kyynärpään kärjen suunta suhteessa kohdelinjaan ja rintakehään.',
      'FO P7: vasen kyynärpää suora tai lähes suora; kärjen suunta; vasen ranne tasainen/lievästi koukistunut.',
      'FO P8: vasen kyynärpää taittuu alaspäin – ei nouse eikä osoita kohteeseen vartalon sivulla (ei kanansiipeä).',
      'DTL P7: kädet ja oikea kyynärpää eivät nouse ylös-ulos osoiteasentoon verrattuna.',
      'DTL P6–P7: oikea kyynärpää kyljen lähellä (sijainti ei muutu, vain suunta).',
    ],
    keyMetrics: [...CORE_METRICS, 'Dynamic loft vs. kontrolli (flip-seuranta)', 'Face angle -keskiarvo (avautuuko lapa?)'],
    evidence: 'hypoteesi',
    drills: ['elbow-direction-check', 'right-arm-rotation', 'hogan-mini-ball', 'strike-location-ladder', 'forearm-pro-sup'],
    sources: [AMG_VIDEO, HOGAN_1957, TRACKMAN_U],
  },

  // F -----------------------------------------------------------------------
  {
    id: 'hyp-f-combination',
    code: 'F',
    name: 'Yhdistelmä (vain toimiviksi osoittautuneet)',
    summary: 'Yhdistetään vain ne elementit B–E:stä, jotka paransivat tuloksia kontrolliin A verrattuna vähintään kolmessa sessiossa. Muut jätetään pois.',
    cues: ['Yksi ajatus kerrallaan', 'Vain todistetut elementit mukaan'],
    whatToFeel: 'Liike tuntuu yksinkertaiselta: yksi pääajatus, muut elementit toimivat taustalla. Jos tuntuu monimutkaiselta, yhdistelmässä on liikaa.',
    biomechanics: `## Valintasääntö

Elementti (B, C, D tai E) otetaan yhdistelmään vain, jos se täytti kontrolliin A verrattuna **vähintään kolmessa erillisessä sessiossa**:

- smash factor sama tai parempi
- face-to-path-hajonta sama tai pienempi
- sivuhajonta sama tai pienempi
- club speed enintään ~1 mph heikompi (tai parempi)
- osumat keskialueelle /10 sama tai parempi.

Jos elementti paransi nopeutta mutta heikensi hajontaa, se voi tulla mukaan vain nopeusjaksolle, ei pelikauden svingiin.

## Yhdistämisen järjestys

1. **Pohja: B (yhteys)**, jos se läpäisi kriteerit – se on rakenne, johon muut liitetään.
2. **Lisää yksi elementti kerrallaan** (esim. D), ja testaa yhdistelmä uudelleen A:ta vastaan 2–3 sessiota.
3. **Vasta sitten seuraava.** Jos uusi elementti heikentää aiemmin saavutettua, se jätetään pois.

## Nivelliikkeiden yhteensopivuus

- **B + D**: yhteensopivia. Hoganin kuvaus oikean kyynärpään palaamisesta kyljen lähelle vastaa D:n laskeutumisvaihetta.
- **D + E**: E on käytännössä D:n lopputulos osumassa (oikean olkavarren sisäkierto). Älä käytä molempia ajatuksia samaan aikaan – valitse se, joka toimii paremmin cueksi.
- **C + B**: yhteensopivia vartalon ja käsien yhtenäisyyden osalta; C:n tasokulma on riski, jota B ei korjaa.
- **C + D**: mahdollinen ristiriita: C voi madaltaa tasoa ja D syventää kyynärpään laskeutumista → yhdessä jumiutumisriski kasvaa.

## Yksi lyöntiajatus

**[Asiantuntija]** Pelissä ja paineen alla toimii parhaiten yksi, mieluiten ulkoinen lyöntiajatus (Wulf 2013). Yhdistelmästä valitaan **pääajatus**, ja muut elementit harjoitellaan harjoitteiden kautta niin, että ne toimivat ilman tietoista ohjausta.`,
    risks: [
      'Liian monta ajatusta kerralla → huomio kehossa, ajoitus hajoaa.',
      'Valinta tunteen perusteella eikä datan → kaikki tuntuu toimivan ensimmäisellä kerralla (uutuusvaikutus).',
      'Yhdistelmä toimii simulaattorilla mutta ei kentällä – testaa keväällä myös kenttäolosuhteissa.',
      'C:n ja D:n yhdistelmä voi lisätä jumiutumisriskiä (liian loiva taso + syvä kyynärpää).',
    ],
    videoCheckpoints: [
      'Kaikki valittujen elementtien tarkistuspisteet samoista kulmista kuin alkuperäisissä testeissä.',
      'DTL P6: ei jumiutumista (kädet näkyvissä, varsi kyynärvarren suuntainen).',
      'FO P7: kädet rintakehän edessä, vasen ranne tasainen, oikea kyynärpää hieman koukussa.',
      'Vertaa rinnakkain A-videoon samoista P-asennoista.',
    ],
    keyMetrics: [...CORE_METRICS, 'Pysyvyys: tulokset 3 peräkkäisessä sessiossa', 'Kenttäkierroksen draiverin osumat väylälle / lyöty'],
    evidence: 'hypoteesi',
    drills: ['full-swing-tempo', 'start-line-gate', 'pressure-ladder', 'driver-fairway-game', 'speed-under-control', 'sim-scoring-round'],
    sources: [WULF_2013, TRACKMAN_U, HOGAN_1957],
  },
];

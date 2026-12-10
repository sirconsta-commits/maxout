/**
 * Max Out – tietopankki: tekniikka, biomekaniikka, mailan ja pallon fysiikka.
 * Näytön tasot merkitään tekstissä: [Tutkimus], [Asiantuntija], [Mielikuva], [Hypoteesi].
 * Hoganin teksti on parafrasoitu – ei suoria pitkiä lainauksia.
 */
import type { Article, Source } from './types';

// ---------------------------------------------------------------------------
// Yhteiset lähteet (todellisia, tunnettuja julkaisuja – ei keksittyjä URL:eja)
// ---------------------------------------------------------------------------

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
  note: 'Lyhyt, nopea edestakainen liike kädet lantion korkeudella, kyynärpäät lähellä kylkiä; laajennus täyteen svingiin.',
};

const AMG_VIDEO: Source = {
  title: 'Unlock Hidden Speed Hiding Inside of You!',
  author: 'Athletic Motion Golf',
  type: 'video',
  note: 'n. 4:15–4:53, jakso ”The light bulb: they rotate the arm” – oikean käsivarren kierto vs. työntäminen poikittain.',
};

const TRACKMAN_U: Source = {
  title: 'Trackman University – parametrien määritelmät ja pallon lennon perusteet',
  author: 'Trackman',
  type: 'verkkosivu',
};

const JORGENSEN: Source = {
  title: 'The Physics of Golf',
  author: 'Theodore P. Jorgensen',
  year: 1994,
  type: 'kirja',
};

const COCHRAN_STOBBS: Source = {
  title: 'The Search for the Perfect Swing',
  author: 'Alastair Cochran & John Stobbs',
  year: 1968,
  type: 'kirja',
};

const NESBIT_2005: Source = {
  title: 'A three dimensional kinematic and kinetic study of the golf swing',
  author: 'Steven M. Nesbit',
  year: 2005,
  type: 'tutkimus',
  note: 'Journal of Sports Science and Medicine.',
};

const NESBIT_SERRANO_2005: Source = {
  title: 'Work and power analysis of the golf swing',
  author: 'Steven M. Nesbit & Monika Serrano',
  year: 2005,
  type: 'tutkimus',
  note: 'Journal of Sports Science and Medicine.',
};

const KWON_XFACTOR: Source = {
  title: 'Validity of the X-factor computation methods and relationship between the X-factor parameters and clubhead velocity in skilled golfers',
  author: 'Young-Hoo Kwon ym.',
  year: 2013,
  type: 'tutkimus',
  note: 'Sports Biomechanics.',
};

const KWON_PLANE: Source = {
  title: 'Assessment of planarity of the golf swing based on the functional swing plane of the clubhead and motion planes of the body points',
  author: 'Young-Hoo Kwon ym.',
  year: 2012,
  type: 'tutkimus',
  note: 'Sports Biomechanics.',
};

const HAN_GRF: Source = {
  title: 'Effects of the golfer–ground interaction on clubhead speed in skilled male golfers',
  author: 'Ki Hoon Han ym. (Kwon, Y.-H.)',
  year: 2019,
  type: 'tutkimus',
  note: 'Sports Biomechanics.',
};

const MACKENZIE_SHAFT: Source = {
  title: 'Understanding the role of shaft stiffness in the golf swing',
  author: 'Sasho J. MacKenzie & Eric J. Sprigings',
  year: 2009,
  type: 'tutkimus',
  note: 'Proceedings of the IMechE, Part P: Journal of Sports Engineering and Technology.',
};

const MACKENZIE_MODEL: Source = {
  title: 'A three-dimensional forward dynamics model of the golf swing',
  author: 'Sasho J. MacKenzie & Eric J. Sprigings',
  year: 2009,
  type: 'tutkimus',
  note: 'Sports Engineering.',
};

const TINMARK_2010: Source = {
  title: 'Elite golfers’ kinematic sequence in full-swing and partial-swing shots',
  author: 'Fredrik Tinmark ym.',
  year: 2010,
  type: 'tutkimus',
  note: 'Sports Biomechanics.',
};

const MYERS_2008: Source = {
  title: 'The role of upper torso and pelvis rotation in driving performance during the golf swing',
  author: 'Joseph Myers ym.',
  year: 2008,
  type: 'tutkimus',
  note: 'Journal of Sports Sciences.',
};

const ZHENG_2008: Source = {
  title: 'Kinematic analysis of swing in pro and amateur golfers',
  author: 'Naiquan Zheng ym.',
  year: 2008,
  type: 'tutkimus',
  note: 'International Journal of Sports Medicine.',
};

const PINK_1990: Source = {
  title: 'Electromyographic analysis of the shoulder during the golf swing',
  author: 'Marilyn Pink, Frank W. Jobe & Jacquelin Perry',
  year: 1990,
  type: 'tutkimus',
  note: 'American Journal of Sports Medicine. Olkapään lihasaktiivisuus svingin eri vaiheissa.',
};

const TPI: Source = {
  title: 'Titleist Performance Institute – kineettinen sekvenssi ja Body-Swing Connection',
  author: 'TPI',
  url: 'https://www.mytpi.com',
  type: 'asiantuntija',
};

const WULF_2013: Source = {
  title: 'Attentional focus and motor learning: a review of 15 years',
  author: 'Gabriele Wulf',
  year: 2013,
  type: 'tutkimus',
  note: 'International Review of Sport and Exercise Psychology.',
};

const BROADIE: Source = {
  title: 'Every Shot Counts',
  author: 'Mark Broadie',
  year: 2014,
  type: 'kirja',
};

const RULES_EQUIPMENT: Source = {
  title: 'Equipment Rules (golfin välinesäännöt)',
  author: 'USGA & The R&A',
  type: 'verkkosivu',
  note: 'Mailan pinnan joustavuuden (COR/CT) ja pallon rajoitukset.',
};

// ---------------------------------------------------------------------------
// Artikkelit
// ---------------------------------------------------------------------------

export const KB_TECHNIQUE: Article[] = [
  // 1 ------------------------------------------------------------------------
  {
    id: 'biomekaniikka-kineettinen-ketju',
    title: 'Golflyönnin biomekaniikka: kineettinen ketju, maavoimat ja sekvensointi',
    category: 'biomekaniikka',
    summary: `Mailanpään nopeus syntyy, kun maasta otettu voima ja vartalon kierto siirtyvät ajoitetusti lantiosta rintakehään, käsivarsiin ja mailaan. X-factor on hyödyllinen käsite, mutta sen ”mitä isompi sen parempi” -tulkinta ei kestä tarkastelua.`,
    body: `## Kineettinen ketju

Golfsvingi on ketjuliike: suuret, hitaat ja raskaat kehonosat aloittavat ja pienemmät, kevyemmät osat saavuttavat huippunopeutensa myöhemmin. Tätä kutsutaan **proksimaalisesta distaaliseen** -sekvenssiksi.

- **[Tutkimus]** Taitavilla pelaajilla kulmanopeuden huiput tulevat tyypillisesti järjestyksessä lantio → rintakehä → käsivarret → maila (esim. Tinmark ym. 2010; TPI:n kineettisen sekvenssin aineistot).
- **[Tutkimus]** Kunkin osan nopeus on suurempi kuin edellisen. Kun proksimaalinen osa hidastuu, distaalinen osa jatkaa kiihtymistä – energia ”valuu” ketjua pitkin.
- **[Tutkimus]** Tinmark ym. havaitsivat, että eliittipelaajien sekvenssi säilyi pääpiirteissään myös lyhyemmissä lyönneissä. Tämä tukee ajatusta, että kompakti harjoitusliike voi opettaa saman järjestyksen kuin täysi svingi.
- **[Tutkimus]** Nesbitin ja Serranon (2005) työ- ja tehoanalyysi tukee käsitystä, että suuret lantion ja vartalon lihakset tekevät merkittävän osan työstä ja käsivarret välittävät sen mailaan.

## Maavoimat

Jalat ovat ainoa kosketus maahan, joten kaikki vartalon liike perustuu maahan kohdistettuun voimaan. Voima jaetaan kolmeen komponenttiin:

- **Sivuttainen (vaakasuuntainen) voima**: painon ja paineen siirto kohti etujalkaa alaswingin alussa.
- **Vääntömomentti pystyakselin ympäri**: jalat ”kiertävät” maata vastakkaisiin suuntiin, mikä kääntää lantiota.
- **Pystysuora voima**: etujalan voimakas työntö maata vasten alaswingin loppupuolella. Etujalan pystyvoima on taitavilla pelaajilla usein selvästi yli kehonpainon.

**[Tutkimus]** Han ym. (2019) raportoivat, että maavoimien suuruus ja ajoitus olivat yhteydessä mailanpään nopeuteen taitavilla miespelaajilla. **[Asiantuntija]** Tyypillinen järjestys on sivusiirto → kierto → pystytyöntö, eli ”siirry, kierry, nouse”.

## X-factor ja sen rajoitukset

X-factor tarkoittaa hartialinjan ja lantiolinjan kiertoeroa. Käsite tuli suosituksi 1990-luvulla.

- **[Tutkimus]** Myers ym. (2008) havaitsivat, että ylävartalon ja lantion erottelu sekä erityisesti erottelun **nopeus** olivat yhteydessä pallon nopeuteen.
- **[Tutkimus]** Kwon ym. (2013) osoittivat, että X-factorin arvo riippuu voimakkaasti laskentatavasta (mistä kulmat mitataan ja millä tasolla), ja yhteys mailanpään nopeuteen oli epäjohdonmukainen.
- **[Asiantuntija]** Olennaisempaa kuin staattinen maksimierottelu yläasennossa on se, että lantio aloittaa paluun ennen kuin ylävartalo on lopettanut nousunsa – erottelu kasvaa hetkellisesti alaswingin alussa (”X-factor stretch”).
- **[Asiantuntija]** Pakotettu, suuri kierto jäykällä lantiolla kuormittaa alaselkää. Erottelun pitää syntyä liikkuvuudesta ja ajoituksesta, ei väkisin vääntämällä.

## Sekvensointi käytännössä

> Siirtymä (transition) on svingin herkin kohta: jos käsivarret ja hartiat aloittavat alaswingin, ketju kääntyy väärinpäin ja maila tulee usein ulkokautta jyrkästi.

- Alavartalo aloittaa paluun hieman ennen kuin maila on yläasennossa.
- Rintakehä seuraa, käsivarret putoavat ja maila vapautuu viimeisenä.
- Oikea järjestys näkyy tuntumana ”vartalo vie, kädet seuraavat” – ei aktiivisena käsien lyöntinä.

## Mitä tästä seuraa

Nopeuden lähde ei ole yksittäinen ”salaisuus” vaan ketjun toimivuus: riittävä liikkuvuus (lantio, rintaranka, olkapää), voima ja räjähtävyys tuottaa voimaa maahan sekä ajoitus, jossa jokainen osa luovuttaa energian seuraavalle. Hoganin kompakti harjoitusliike on hyvä tapa harjoitella juuri ajoitusta ilman, että täyden svingin pituus sotkee sitä.`,
    practice: `- Harjoittele sekvenssiä ensin lyhyellä liikkeellä (hogan-mini), jossa vartalo on moottori ja kädet passiivisia.
- Kuvaa edestä (FO): lantion pitäisi olla avautumassa kohti kohdetta ennen kuin kädet ovat lantion korkeudella alaswingissä.
- Nopeuspäivinä mittaa mailanpään nopeus; jos nopeus nousee mutta osuma hajoaa, ketju katkeaa todennäköisesti siirtymässä.
- Kuntosalilla rotaatioheitot ja hypyt tukevat samaa ketjua (voima maasta → kierto).`,
    evidence: 'tutkimus',
    sources: [
      { ...TINMARK_2010, note: 'Kineettinen sekvenssi täydessä ja osittaisessa svingissä.' },
      { ...NESBIT_SERRANO_2005, note: 'Työn ja tehon jakautuminen kehon osien välillä.' },
      { ...HAN_GRF, note: 'Maavoimien yhteys mailanpään nopeuteen.' },
      { ...KWON_XFACTOR, note: 'X-factorin laskentatapojen validiteetti.' },
      { ...MYERS_2008, note: 'Erottelu ja sen nopeus vs. pallon nopeus.' },
      TPI,
    ],
    related: ['mailanpaan-nopeuden-fysiikka', 'hogan-best-drill-kompaktista-taydeksi', 'yhteys-ei-jaykkyys', 'hogan-five-lessons-alkuperainen'],
    drills: ['hogan-mini-noclub', 'hogan-mini-club', 'step-through-speed', 'medball-rotational-throw', 'countermovement-jump'],
    keywords: ['kineettinen ketju', 'sekvenssi', 'maavoimat', 'GRF', 'X-factor', 'erottelu', 'siirtymä', 'transition', 'proksimaalinen distaalinen'],
  },

  // 2 ------------------------------------------------------------------------
  {
    id: 'hogan-five-lessons-alkuperainen',
    title: 'Hoganin Five Lessons: mitä kirjassa oikeasti opetetaan',
    category: 'hogan',
    summary: `Hoganin vuoden 1957 kirja rakentuu viidelle osalle: ote, asento, svingin ensimmäinen osa, toinen osa ja kertaus. Keskeiset ajatukset ovat kädet yhtenä yksikkönä, käsivarret yhtenä kokonaisuutena vartalon edessä, svingitason lasilevy ja lantion aloittama alaswing.`,
    body: `> Tämä on parafraasi kirjan keskeisistä opetuksista. Kirja kannattaa lukea itse – Anthony Raviellin piirrokset kertovat paljon, mitä teksti ei kerro.

## Oppitunti 1: Ote

- **Vasen käsi**: maila kulkee kämmenessä vinosti etusormen tyveltä kämmenen kantapään alle. Paine tulee pääosin kolmesta viimeisestä sormesta ja kämmenen kantapäästä. Peukalo hieman varren oikealla puolella.
- **Oikea käsi**: maila on enemmän sormissa. Kahden keskimmäisen sormen paine on tärkein. Pikkusormi lukitaan vasemman etusormen päälle (Vardon-ote), ja oikean kämmenen kuoppa peittää vasemman peukalon.
- **Kädet yhtenä yksikkönä**: Hoganin perusajatus on, että kädet eivät toimi erikseen vaan yhtenä kokonaisuutena. Oikea käsi ei saa ottaa lyöntiä hallintaansa.
- Hogan kuvaa molempien käsien peukalon ja etusormen muodostamia V-kirjaimia: vasen osoittaa suunnilleen oikeaan silmään, oikea kohti leukaa.

## Oppitunti 2: Asento ja valmiusasento

- Oikea jalka suoraan kohdelinjaa vasten kohtisuoraan, vasen jalka käännettynä ulospäin noin neljänneskierroksen verran. Asennon leveys vaihtelee mailan mukaan.
- Polvet joustavat ja ovat hieman sisäänpäin, mikä luo jännitteen ja tukevuuden.
- **Käsivarret ja kyynärpäät**: olkavarret ovat lähellä rintakehää, ja kyynärpäiden kärjet osoittavat kohti lonkkaluita – vasen kohti vasenta, oikea kohti oikeaa. Oikea kyynärpää on hieman alempana ja lähempänä vartaloa kuin vasen.
- Hogan kuvaa käsivarsia ikään kuin **yhteen sidottuina**: ne liikkuvat yhtenä kokonaisuutena koko svingin ajan.

## Oppitunti 3: Svingin ensimmäinen osa

- **Waggle** on lyönnin pienoisharjoitus: se kertaa käsien ja käsivarsien liikettä ennen svingiä.
- Backswingissä kädet, käsivarret ja hartiat lähtevät liikkeelle lähes yhtä aikaa. Hartioiden kierto vetää lantion mukaan; lantio ei johda backswingiä.
- **Svingitaso – lasilevy**: Hogan kuvaa kaltevan lasilevyn, joka lepää hartioilla ja ulottuu pallolle; pää työntyy levyn reiästä. Backswingissä käsivarret ja maila pysyvät lasin alapuolella, sen suuntaisina. Levyn kaltevuus riippuu pituudesta ja asennosta.
- Oikea kyynärpää pysyy lähellä vartaloa ja osoittaa alaspäin; se ei ”lennä”.

## Oppitunti 4: Svingin toinen osa

- **Lantio aloittaa alaswingin** kääntymällä vasemmalle. Lantion kierto vapauttaa vartalon, ja hartiat, käsivarret ja kädet seuraavat.
- Alaswingin taso on loivempi kuin backswingin: Hogan kuvaa toisen, hieman loivemman tason, jolle maila siirtyy alaswingissä.
- Oikea kyynärpää palaa lähelle oikeaa kylkeä.
- Osumassa vasen ranne on Hoganin sanoin supinoitunut: ranteen selkä osoittaa kohti kohdetta ja ranne on hieman ulospäin kaareva. Kädet ovat pallon edellä.

## Oppitunti 5: Kertaus

Viimeinen osa kokoaa perusasiat ja korostaa toistoa: perusasiat harjoitellaan niin hyvin, että ne toimivat ilman tietoista ohjausta. Hogan painottaa, että hyvä svingi on yksinkertainen ketju, jossa jokainen osa valmistelee seuraavaa.

## Mitä tästä kannattaa ottaa

- **[Asiantuntija]** Ote, asennon perusteet, käsivarsien yhtenäisyys ja lantion johtama alaswing ovat edelleen yleisesti hyväksyttyjä periaatteita.
- **[Tutkimus]** Lantion aikainen paluu sopii kineettisen sekvenssin tutkimukseen.
- **[Tutkimus]** Lasilevy on yksinkertaistus: Kwon ym. (2012) osoittivat, että mailanpää liikkuu alaswingin loppuosassa lähes tasossa, mutta koko svingi ei ole yksi taso – mikä sopii Hoganin kahden tason kuvaukseen.`,
    practice: `- Käy ote läpi peilin edessä Hoganin kuvauksen mukaan: viimeiset sormet vasemmassa, kaksi keskisormea oikeassa, kädet yhtenä yksikkönä.
- Tarkista asennossa: kyynärpäiden kärjet kohti lonkkaluita, olkavarret kevyesti rintakehää vasten – ei puristusta.
- Käytä lasilevymielikuvaa backswingin tarkistukseen videolta (DTL), ei jatkuvana lyöntiajatuksena.
- Lantion aloittamaa alaswingiä kannattaa harjoitella ensin kompaktissa liikkeessä.`,
    evidence: 'asiantuntija',
    sources: [
      { ...HOGAN_1957, note: 'Alkuperäinen opetus; parafrasoitu.' },
      { ...KWON_PLANE, note: 'Mailanpään toiminnallinen svingitaso.' },
      { ...TINMARK_2010, note: 'Lantion aloittama sekvenssi.' },
    ],
    related: ['hogan-myytit-ja-tulkinnat', 'hogan-best-drill-kompaktista-taydeksi', 'yhteys-ei-jaykkyys', 'biomekaniikka-kineettinen-ketju'],
    drills: ['hogan-mini-noclub', 'hogan-mini-club', 'two-hand-unit', 'half-swing'],
    keywords: ['Hogan', 'Five Lessons', 'ote', 'Vardon', 'asento', 'lasilevy', 'svingitaso', 'waggle', 'lantio aloittaa', 'supinaatio'],
  },

  // 3 ------------------------------------------------------------------------
  {
    id: 'hogan-myytit-ja-tulkinnat',
    title: 'Hogan-myytit: ”salaisuus”, pronaatio, cupping ja puristetut kyynärpäät',
    category: 'hogan',
    summary: `Hoganin ympärille on syntynyt tulkintoja, jotka poikkeavat kirjan sisällöstä. Tärkeintä on erottaa, mikä oli Hoganin henkilökohtainen ratkaisu koukkuongelmaansa ja mikä yleispätevä periaate.`,
    body: `## ”Salaisuus”

Hogan kärsi uransa alussa koukusta. 1950-luvun puolivälissä hän kertoi lehtiartikkelissa (Life, 1955) ”salaisuudestaan”, jonka ydin oli koukun estäminen. Kuvauksen keskeiset osat olivat:

- **Pronaatio backswingissä**: vasemman kyynärvarren kierto, joka avaa lapaa mailan noustessa.
- **Cupping**: vasemman ranteen lievä taaksepäin taivutus (ojennus) yläasennossa, mikä pitää lavan auki.
- Lisäksi otteen säätö heikommaksi.

Myöhemmin ”salaisuudesta” on esitetty lukuisia muita tulkintoja, ja Hogan itse vihjasi sen löytyvän ”maasta” eli harjoittelusta.

> **[Asiantuntija]** Olennainen havainto: nämä olivat **koukkupelaajan** ratkaisuja. Pelaaja, jonka tyypillinen virhe on slice tai avoin lapa, voi pahentaa ongelmaansa kopioimalla cuppingia ja heikkoa otetta.

## Pronaatio vs. supinaatio – sanaston sekaannus

Hogan käyttää sanaa ”supinaatio” osumahetken vasemmasta ranteesta. Anatomisesti hänen kuvauksensa yhdistää kaksi eri liikettä:

- **Kyynärvarren supinaatio** – kyynärvarren kierto, joka sulkee lapaa.
- **Ranteen koukistus (flexion)** – ranteen selkä kaareutuu ulos (”bowed”), mikä sulkee lapaa ja vähentää loftia.

Kun eri kirjoittajat käyttävät samoja sanoja eri merkityksissä, keskustelu menee helposti ohi. Ks. artikkeli käsivarsien anatomiasta.

## Myytti: ”kyynärpäät puristettuina kylkiin”

Kirjassa olkavarret ovat lähellä rintakehää ja käsivarret toimivat yhtenä kokonaisuutena. Kirja ei kuitenkaan kuvaa jäykkää puristamista.

- Täydessä svingissä oikea kyynärpää irtoaa kyljestä backswingissä – se osoittaa alas, mutta ei ole kiinni kyljessä.
- Puristus lisää lihasjännitystä ja vastavaikutteista aktivaatiota, mikä hidastaa liikettä.
- **[Asiantuntija]** Yhteys tarkoittaa käsivarsien ja rintakehän **suhteen** säilymistä: kädet pysyvät rintakehän edessä ja liikkuvat sen mukana.

## Myytti: ”lantio niin nopeasti kuin mahdollista”

Lantio aloittaa alaswingin, mutta se ei tarkoita lantion pyörittämistä maksiminopeudella alusta asti. Jos lantio kiertyy auki eikä käsivarsiyhteys säily, kädet jäävät jälkeen ja syntyy joko ulkokautta tuleva liike (kun hartiat yrittävät ottaa kiinni) tai jumiutuminen ja lavan jääminen auki.

## Myytti: ”yksi taso koko svingin ajan”

Lasilevy on havainnollinen kuva, mutta Hogan itse kuvasi alaswingiin loivemman tason. Tutkimus tukee sitä, että koko svingi ei ole yhdessä tasossa (Kwon ym. 2012).

## Myytti: Hoganin svingi = tavoiteltava malli kaikille

- Hoganin svingi muuttui uran aikana; Five Lessons kirjoitettiin uran huipun jälkeen.
- Hänen nopeutensa, liikkuvuutensa ja harjoitusmääränsä olivat poikkeukselliset.
- **[Asiantuntija]** Periaatteet (yhtenäisyys, ketju, toisto) siirtyvät; yksityiskohdat (ote, ranteen asento, jalkojen asento) on sovitettava omaan lentokuvaan.

## Johtopäätös omalle harjoittelulle

Ota Hoganilta rakenne: kädet yhtenä yksikkönä, käsivarret rintakehän edessä, vartalo moottorina. Tarkista lapa ja lentokaari datasta ennen kuin otat käyttöön mitään Hoganin koukunestomekanismia.`,
    practice: `- Selvitä ensin oma virhesuunta (slice vs. hook) launch monitorilla: face-to-path 20 lyönnin keskiarvo.
- Jos lapa on keskimäärin auki suhteessa ratakseen, älä kopioi cuppingia tai heikkoa otetta.
- Korvaa ”kyynärpäät kylkiin” ajatuksella ”kädet rintakehän edessä”.
- Testaa Swing Labissa hypoteesi B ennen kuin muutat mitään pysyvästi.`,
    evidence: 'asiantuntija',
    sources: [
      { ...HOGAN_1957, note: 'Kirjan sisältö vs. myöhemmät tulkinnat.' },
      { title: 'This Is My Secret (Life-lehden artikkeli)', author: 'Ben Hogan', year: 1955, type: 'asiantuntija', note: 'Pronaatio ja cupping koukun estona; lehtiartikkeli.' },
      { ...KWON_PLANE, note: 'Svingi ei ole yksi taso.' },
    ],
    related: ['hogan-five-lessons-alkuperainen', 'kasivarsien-anatomia-terminologia', 'yhteys-ei-jaykkyys', 'lavan-hallinta'],
    drills: ['two-hand-unit', 'start-line-gate', 'curve-control'],
    keywords: ['Hogan', 'salaisuus', 'secret', 'pronaatio', 'supinaatio', 'cupping', 'bowed', 'kyynärpäät', 'myytti', 'koukku'],
  },

  // 4 ------------------------------------------------------------------------
  {
    id: 'hogan-best-drill-kompaktista-taydeksi',
    title: 'Hoganin ”Best Drill”: kompaktista liikkeestä täyteen svingiin',
    category: 'hogan',
    summary: `Hoganin harjoitusliike on lyhyt, nopea edestakainen svingi kädet lantion korkeudella, jossa vartalon kierto liikuttaa käsivarsia. Täysi svingi rakennetaan laajentamalla samaa liikettä vaiheittain – moottori ei vaihdu, vain liikelaajuus kasvaa.`,
    body: `## Mitä videolla näkyy

Videolla Hogan tekee lyhyttä, nopeaa edestakaista liikettä:

- kädet liikkuvat suunnilleen lantion korkeudelta toiselle puolelle lantion korkeudelle
- kyynärpäät pysyvät lähellä kylkiä
- vartalo kiertyy oikealta vasemmalle ja takaisin – liike syntyy vartalosta, ei käsistä
- tämän jälkeen hän näyttää, miten samasta liikkeestä laajennetaan täysi svingi.

> Videon idea on yksinkertainen: jos lyhyt liike on oikein, täysi svingi on saman liikkeen suurempi versio.

## Miksi kompakti liike toimii harjoituksena

- **[Tutkimus]** Eliittipelaajien kineettinen sekvenssi säilyy pääpiirteissään lyhyemmissä lyönneissä (Tinmark ym. 2010). Lyhyt liike voi siis opettaa saman järjestyksen.
- **[Asiantuntija]** Lyhyessä liikkeessä käsille ei jää aikaa ”ottaa lyöntiä”: jos kädet tekevät työn, liike näyttää ja tuntuu heti erilaiselta.
- **[Asiantuntija]** Toistoja tulee paljon vähällä kuormalla, mikä sopii talvikauteen ja kotiharjoitteluun.

## Laajentaminen vaiheittain

### Vaihe 1 – ilman mailaa
Kädet yhdessä rintakehän edessä, kyynärpäät kevyesti kylkien lähellä. Kierrä vartaloa nopeasti puolelta toiselle. Tavoite: kädet pysyvät rintakehän keskilinjan edessä koko ajan.

### Vaihe 2 – maila, ei palloa
Sama liike mailan kanssa. Maila pysyy suunnilleen vaakatasossa kummallakin puolella. Kuuntele, missä maila ”vihaa” – äänen pitäisi tulla pallon kohdalta tai sen jälkeen.

### Vaihe 3 – pallo
Lyönnit lyhyellä liikkeellä (esim. 7-rauta tai 9-rauta). Tavoite on keskiosuma ja suora lähtö, ei matka.

### Vaihe 4 – puolisvingi
Kädet lantiolta olkapään alapuolelle. Ranteet alkavat taittua luonnollisesti; oikea kyynärpää koukistuu ja osoittaa alaspäin. Vartalo on edelleen moottori.

### Vaihe 5 – kolme neljäsosaa
Vasen käsivarsi rinnan yli, maila lähes pystyssä tai hieman yli. Oikea kyynärpää irtoaa kyljestä, mutta pysyy alaspäin osoittavana ja rintakehän edessä.

### Vaihe 6 – täysi svingi
Täysi kierto. Yhteys ei tarkoita, että kyynärpäät olisivat kiinni kyljissä yläasennossa – se tarkoittaa, että käsivarret palaavat rintakehän eteen ja vartalo vie ne osumaan.

## Mikä muuttuu ja mikä ei

- **Ei muutu**: vartalon kierto moottorina, käsien yhtenäisyys, käsien paikka rintakehän edessä, rento ote.
- **Muuttuu**: ranteiden taitto kasvaa, oikea kyynärpää koukistuu enemmän, vasen olkavarsi kulkee rinnan yli, liikkeen kesto pitenee ja siirtymästä tulee tärkeämpi.

## Etenemissääntö

Siirry seuraavaan vaiheeseen vasta, kun nykyisessä vaiheessa:

- osumakohta on keskellä vähintään 7/10 kertaa (impact tape tai jalkasuihke)
- lähtösuunta on kohdeportin sisällä
- tuntuma on rento – ei kiristymistä käsivarsissa.

Jos täysi svingi hajoaa, palaa vaiheeseen, jossa osuma vielä toimii, ja lisää liikelaajuutta pienemmin askelin.`,
    practice: `- Lämmittele jokainen lyöntisessio 20–30 kompaktilla liikkeellä ilman palloa.
- Viikon rakenne talvella: vaiheet 1–3 päivittäin lyhyesti, vaiheet 4–6 2–3 kertaa viikossa simulaattorilla.
- Kirjaa jokaisesta vaiheesta osumaprosentti ja lähtösuunta; etene vasta kriteerin täytyttyä.
- Hogan-video on ainoa vahvistettu videolinkki – katso se ennen vaihetta 1.`,
    evidence: 'asiantuntija',
    sources: [
      HOGAN_VIDEO,
      { ...HOGAN_1957, note: 'Käsivarsien yhtenäisyys ja vartalon johtama liike.' },
      { ...TINMARK_2010, note: 'Sekvenssi säilyy osittaisissa lyönneissä.' },
    ],
    related: ['hogan-five-lessons-alkuperainen', 'yhteys-ei-jaykkyys', 'biomekaniikka-kineettinen-ketju', 'kahden-kaden-yksikko-tennis'],
    drills: ['hogan-mini-noclub', 'hogan-mini-club', 'hogan-mini-ball', 'half-swing', 'three-quarter-swing', 'full-swing-tempo', 'strike-location-ladder'],
    keywords: ['Hogan', 'best drill', 'kompakti', 'harjoitusliike', 'puolisvingi', 'laajentaminen', 'eteneminen', 'kotiharjoittelu'],
  },

  // 5 ------------------------------------------------------------------------
  {
    id: 'yhteys-ei-jaykkyys',
    title: 'Yhteys ei ole jäykkyyttä: lihasjännitys, nopeus ja rentous',
    category: 'biomekaniikka',
    summary: `Käsivarsien yhteys vartaloon tarkoittaa käsivarsien ja rintakehän suhteen säilymistä, ei puristamista. Liiallinen jännitys käsissä ja käsivarsissa jarruttaa mailan vapaata kiihtymistä ja heikentää lavan hallintaa.`,
    body: `## Mitä yhteys tarkoittaa

Yhteys (connection) on suhde: käsivarret pysyvät rintakehän edessä ja liikkuvat sen kiertoliikkeen mukana. Kun rintakehä kiertyy, kädet ja maila kulkevat sen kanssa – ne eivät jää jälkeen eivätkä ohita.

- **[Asiantuntija]** Hyvässä svingissä kädet pysyvät suunnilleen rintalastan edessä suurimman osan liikkeestä.
- **[Asiantuntija]** Oikea kyynärpää voi irrota kyljestä backswingissä ja vasen olkavarsi kulkea rinnan yli – yhteys säilyy, jos suhde rintakehään säilyy.
- **[Mielikuva]** Hoganin ”yhteen sidotut käsivarret” kuvaa tunnetta, että käsivarret liikkuvat yhtenä kappaleena, ei käskyä puristaa.

## Miksi jäykkyys hidastaa

- **Vastavaikutteinen aktivaatio**: kun liikkeen jarruttavat lihakset (antagonistit) ovat jännittyneinä samaan aikaan kuin liikettä tuottavat lihakset, osa voimasta kuluu omaa liikettä vastaan.
- **Vapaa kiihtyminen estyy**: alaswingin loppuosassa maila kiihtyy, kun kädet hidastuvat ja energia siirtyy mailaan. Jäykät ranteet ja kyynärvarret jarruttavat tätä siirtoa.
- **Venymis-lyhenemissykli**: siirtymässä lihakset ja jänteet venyvät ja palauttavat energiaa. Valmiiksi jännittynyt lihas ei veny ja palaudu yhtä tehokkaasti.
- **Lavan hallinta**: jäykkä kyynärvarsi ei pysty tekemään tarvittavaa luonnollista kiertoa osuman läpi, jolloin lapa jää usein auki tai kompensaatio tulee myöhään ja epätasaisesti.

## Rentous ei ole löysyyttä

Rentous tarkoittaa, että käsissä ja käsivarsissa on vain se jännitys, joka tarvitaan mailan hallintaan. Jalat, lantio ja keskivartalo voivat ja niiden pitää tehdä voimakasta työtä.

- **Otteen paine**: riittävä, ettei maila liiku kädessä. Asteikolla 1–10 monelle sopii noin 3–5. **[Asiantuntija]**
- **Pysyvyys**: otteen paine ei saisi nousta voimakkaasti siirtymässä. Tyypillinen virhe on ”tarttua” mailaan yläasennossa.
- **Ranteet**: joustavat, jotta ranteiden taitto ja vapautus voivat tapahtua.

## Rento mutta räjähtävä

Räjähtävyys syntyy siitä, että iso lihasmassa tekee työn nopeasti ja pienet nivelet välittävät sen. Tämä on sama periaate kuin heitossa: heittäjän käsivarsi ei ole jäykkä, vaikka heitto on räjähtävä.

- **[Asiantuntija]** Tyypillinen havainto: kun pelaaja yrittää ”lyödä kovaa”, käsivarret jännittyvät ja mailanpään nopeus ei nouse tai jopa laskee.
- **[Mielikuva]** ”Raskaat kädet, nopea vartalo” – kädet tuntuvat painavilta ja passiivisilta, vartalo tekee nopean liikkeen.

## Miten testata itse

- Lyö 5 lyöntiä tietoisella puristuksella ja 5 lyöntiä rennolla otteella samalla vartalon nopeudella. Vertaa mailanpään nopeutta ja smash factoria.
- Pidä pyyhettä kainaloiden alla kompaktissa liikkeessä vain, jos se ei saa sinua puristamaan. Pyyhe on yhteyden tuntuma, ei lihasharjoitus.
- Seuraa käsivarsien tuntumaa asteikolla 1–10 harjoitusmuistiinpanoissa.

> Jos yhteysharjoitus nostaa jännitystä, harjoitus toimii väärin. Palaa liikkeeseen ilman mailaa ja hae tuntuma, jossa kädet ”kulkevat mukana”.`,
    practice: `- Lisää jokaiseen svingisessioon yksi lyhyt vertailu: puristus vs. rento ote, sama vartalon nopeus, mittaa club speed ja smash.
- Kirjaa tuntuma (käsivarsien jännitys 1–10) Swing Labin muistiinpanoihin.
- Kun teet Hoganin kompaktia liikettä, tarkista että hartiat eivät nouse ja ote ei kiristy.`,
    evidence: 'asiantuntija',
    sources: [
      { ...HOGAN_1957, note: 'Käsivarret yhtenäisenä kokonaisuutena.' },
      { ...NESBIT_2005, note: 'Nivelmomentit ja mailan kiihtyminen alaswingissä.' },
      { ...MACKENZIE_MODEL, note: 'Mallinnus mailan vapautumisesta ja nivelmomenteista.' },
      { ...WULF_2013, note: 'Ulkoinen fokus ja liikkeen sujuvuus.' },
      TPI,
    ],
    related: ['hogan-best-drill-kompaktista-taydeksi', 'mailanpaan-nopeuden-fysiikka', 'kahden-kaden-yksikko-tennis', 'lavan-hallinta'],
    drills: ['hogan-mini-noclub', 'two-hand-unit', 'speed-under-control', 'full-swing-tempo'],
    keywords: ['yhteys', 'connection', 'jäykkyys', 'jännitys', 'rentous', 'otteen paine', 'grip pressure', 'kyynärpäät', 'räjähtävyys'],
  },

  // 6 ------------------------------------------------------------------------
  {
    id: 'kahden-kaden-yksikko-tennis',
    title: 'Kahden käden yksikkö ja tennislyöntimielikuva',
    category: 'kasivarret',
    summary: `Kahden käden tennislyönti voi auttaa tuntemaan, miten vartalo vie kahden käden yksikköä. Mielikuva on kuitenkin hypoteesi: osa siitä siirtyy golfiin hyvin, osa (tasokulma, lavan kiertäminen, pallon korkeus) ei siirry lainkaan.`,
    body: `> **[Hypoteesi]** Tämä artikkeli käsittelee henkilökohtaista lyöntimielikuvaa. Se ei ole todettu tekniikkamalli, vaan testattava oletus (Swing Lab, hypoteesi C).

## Mikä mielikuva on

Oikeakätisen golfarin svingi muistuttaa suunnaltaan **vasenkätisen tennispelaajan kahden käden rystylyöntiä**: vasen käsi on varren päässä, oikea sen yläpuolella, ja lyönti kulkee oikealta puolelta vasemmalle. Mielikuvassa kaksi kättä toimivat yhtenä yksikkönä, ja vartalon kierto vie mailaa samalla tavalla kuin tennispelaaja kääntyy lyönnin läpi.

## Mitä voi siirtyä golfiin

- **Vartalo moottorina**: tennispelaaja ei lyö käsillä, vaan kääntää vartaloa ja käsivarret seuraavat. Tämä vastaa kineettistä ketjua. **[Asiantuntija]**
- **Kahden käden yhtenäisyys**: kumpikaan käsi ei dominoi; oikea käsi ei ”heitä” lyöntiä. Sopii Hoganin ajatukseen käsistä yhtenä yksikkönä.
- **Käsivarret vartalon edessä**: hyvä rystylyönti lyödään vartalon edessä, ei sivulla tai takana. Vastaa yhteysajatusta.
- **Rento ja nopea**: tennislyönnissä on luonteva rytmi, jossa vauhti tulee jaloista ja vartalosta. **[Mielikuva]**
- **Läpilyönti**: lyönti jatkuu kohteen suuntaan ja ympäri, ei pysähdy palloon.

## Mitä ei voi siirtää

- **Tason kaltevuus**: tenniksen lyöntitaso on lähes vaakasuora vyötärön korkeudella. Golfissa pallo on maassa, selkä on kallistunut ja taso on jyrkkä. Jos mielikuva tekee svingistä liian vaakasuoran, maila voi kulkea liikaa sisäkautta ja liian matalalla.
- **Lavan kiertäminen**: tenniksessä kyynärvarren ja ranteen voimakas kierto (”tuulilasinpyyhin”) tuottaa kierrettä pallolle. Golfissa sama liike sulkee lapaa nopeasti ja ajoitusikkuna on pieni – seurauksena koukut.
- **Ylöspäin suuntautuva rata**: rystylyönnin topspin syntyy alhaalta ylös -liikkeestä. Rautamailoilla tarvitaan alaspäin suuntautuva tai tasainen osuma (pallo ensin, sitten maa).
- **Pallon liike ja asento**: tennispallo tulee kohti, ja pelaaja voi säätää asentoaan. Golfissa pallo on paikallaan ja osuman toleranssi on millejä.
- **Pystyasento**: tenniksessä pelaaja on pystymmässä asennossa, golfissa lantiosta taivutettuna.

## Mahdollinen hyöty ja riski

**[Hypoteesi]** Mielikuva voi auttaa pelaajaa, jonka svingi on käsivetoinen tai jonka oikea käsi ottaa lyönnin hallintaansa: se siirtää huomion vartalon kiertoon ja kahden käden yksikköön.

**[Hypoteesi]** Riskinä on liian loiva taso, liiallinen kyynärvarsien kierto osuman läpi ja ylöspäin suuntautuva osuma raudoilla.

## Miten testata

- Vertaa samassa sessiossa normaalia lyöntiä (A) ja tennismielikuvaa (C), vähintään 10+10 lyöntiä vuorotellen tai blokeissa.
- Seuraa: face-to-path-hajonta, lähtösuunta, osumakohta, attack angle raudoilla, mailanpään nopeus.
- Kuvaa DTL: onko maila tasolla vai liian loivasti sisällä alaswingin puolivälissä?
- Jos koukut lisääntyvät tai attack angle muuttuu nousevaksi raudoilla, mielikuva vaikuttaa liikaa kyynärvarsiin tai tasoon.

> Hyvä mielikuva muuttaa tuntumaa mutta ei rikota perusasioita. Arvioi vaikutus datasta, älä tuntumasta.`,
    practice: `- Tee kahden käden yksikköharjoitus ja tennisharjoitus ensin ilman palloa, sitten kompaktilla liikkeellä palloon.
- Pidä selkäkulma: kuvittele lyönti kaltevalla tasolla, ei vaakatasossa.
- Testaa Swing Labissa hypoteesi C kontrollia (A) vastaan ennen kuin otat mielikuvan pelikäyttöön.`,
    evidence: 'hypoteesi',
    sources: [
      { ...HOGAN_1957, note: 'Kädet yhtenä yksikkönä.' },
      { ...TINMARK_2010, note: 'Kineettinen sekvenssi – vartalon johtama liike.' },
      { ...WULF_2013, note: 'Mielikuvat ja huomion suuntaaminen.' },
    ],
    related: ['yhteys-ei-jaykkyys', 'hogan-best-drill-kompaktista-taydeksi', 'lavan-hallinta', 'kasivarsien-anatomia-terminologia'],
    drills: ['two-hand-unit', 'tennis-two-hand-swing', 'hogan-mini-club', 'start-line-gate'],
    keywords: ['tennis', 'rystylyönti', 'backhand', 'kahden käden', 'yksikkö', 'mielikuva', 'hypoteesi', 'vartalon kierto'],
  },

  // 7 ------------------------------------------------------------------------
  {
    id: 'kasivarsien-anatomia-terminologia',
    title: 'Käsivarsien anatomia ja terminologia golfissa',
    category: 'kasivarret',
    summary: `Golfopetuksessa samat sanat tarkoittavat usein eri asioita. Tämä artikkeli erittelee olkavarren, kyynärnivelen, kyynärvarren ja ranteen liikkeet sekä sen, mitä kukin tekee mailalle.`,
    body: `> Merkinnät oikeakätiselle pelaajalle: **vasen = lead** (kohteen puoleinen), **oikea = trail** (takimmainen).

## Olkanivel (olkavarsi)

- **Sisäkierto (internal rotation)** – olkavarsi kiertyy pituusakselinsa ympäri niin, että käsivarren etupuoli kääntyy kohti vartaloa.
  - Golfissa: oikea olkavarsi kiertyy sisään alaswingin loppuosassa ja osumassa.
  - Mailalle: sulkee lapaa ja vie kättä vartalon eteen; liian aikaisin → maila jyrkkenee ja rata ulkokautta.
- **Ulkokierto (external rotation)** – vastakkainen kierto; käsivarren etupuoli kääntyy ulospäin.
  - Golfissa: oikea olkavarsi ulkokiertyy backswingissä (kuin tarjotinta kantaessa).
  - Mailalle: avaa lapaa ja pitää mailan tasolla; liikaa → maila ”ristiin” (across the line) ja kyynärpää karkaa.
- **Lähennys (adduction)** – olkavarsi tulee kohti kylkeä.
  - Golfissa: oikea kyynärpää laskeutuu kohti kylkeä alaswingin alussa.
  - Mailalle: laskee käsiä ja mailaa, madaltaa tasoa (shallowing).
- **Loitonnus (abduction)** – olkavarsi nousee sivulle poispäin kyljestä.
  - Golfissa: oikea olkavarsi loitontuu backswingissä; liika loitonnus = ”lentävä kyynärpää”.
  - Mailalle: nostaa käsiä ja mailaa korkeammalle.
- **Vaakasuora lähennys (horizontal adduction)** – käsivarsi tuodaan vartalon etupuolelta poikittain rinnan yli.
  - Golfissa: vasen käsivarsi kulkee rinnan yli backswingissä. Oikean käsivarren työntäminen poikittain alaswingissä on usein ”ulkokautta tulemisen” mekanismi.
  - Mailalle: vie käsiä poikittain kohdelinjan yli.

## Kyynärnivel

- **Koukistus (flexion)** – kyynärpää taipuu.
  - Golfissa: oikea kyynärpää koukistuu backswingissä noin suoraan kulmaan.
  - Mailalle: lyhentää säteen, mahdollistaa korkean käsien asennon pienellä vaivalla.
- **Ojennus (extension)** – kyynärpää suoristuu.
  - Golfissa: oikea kyynärpää ojentuu alaswingissä; tyypillisesti se on osumassa vielä hieman koukussa ja suoristuu täysin vasta osuman jälkeen. **[Asiantuntija]**
  - Mailalle: pidentää sädettä; liian aikaisin → leveä, ”heitetty” kaari ja matala kohta liian aikaisin (cast).

## Kyynärvarsi (radioulnaarinivelet)

- **Pronaatio** – kyynärvarsi kiertyy niin, että kämmen kääntyy alas.
- **Supinaatio** – kyynärvarsi kiertyy niin, että kämmen kääntyy ylös.
- Golfissa ja mailalle:
  - Backswing: vasen kyynärvarsi pronoituu hieman ja oikea supinoituu → lapa avautuu suhteessa maahan (seuraa kierrosta).
  - Osuma: vasen kyynärvarsi supinoituu ja oikea pronoituu → lapa sulkeutuu.
  - Liian vähän → lapa auki (slice, push); liikaa tai liian aikaisin → koukku tai pull.

## Ranne

- **Ojennus (extension, ”cupped”)** – kämmenselkä taipuu kohti kyynärvartta.
  - Vasen ranne ojennuksessa → lapa avautuu ja loft kasvaa.
- **Koukistus (flexion, ”bowed”)** – kämmen taipuu kohti kyynärvartta.
  - Vasen ranne koukistuksessa → lapa sulkeutuu ja loft pienenee (Hoganin osumakuvaus).
- **Radiaalideviaatio (”cocking”)** – ranne taittuu peukalon suuntaan.
  - Ranteiden taitto backswingissä; luo vipuvarren ja ”lagin”.
- **Ulnaarideviaatio (”uncocking”)** – ranne taittuu pikkusormen suuntaan.
  - Vapautus alaswingissä; kiihdyttää mailanpäätä. Vasemman ranteen ulnaarideviaatio jatkuu osumassa ja sen jälkeen.

## Kyynärpään sijainti vs. kyynärpään kärjen osoitussuunta

Nämä sekoitetaan usein, vaikka ne ovat eri asioita:

- **Sijainti** = missä kyynärnivel on tilassa suhteessa vartaloon: lonkan edessä, lonkan takana, lähellä kylkeä, kaukana kyljestä. Sijaintiin vaikuttavat lähinnä olkavarren lähennys/loitonnus ja koukistus/ojennus sekä vartalon kierto.
- **Osoitussuunta** = mihin kyynärpään kärki (olecranon) osoittaa: maahan, taakse, kohteeseen, kohti lonkkaa. Osoitussuuntaan vaikuttaa pääosin **olkavarren sisä-/ulkokierto** ja kyynärnivelen koukistus.

Esimerkki: oikean kyynärpään kärki voi osoittaa maahan sekä silloin, kun kyynärpää on kyljessä, että silloin, kun se on irti kyljestä. Toisaalta kyynärpää voi olla lähellä kylkeä, mutta kärki osoittaa taaksepäin, jos olkavarsi on sisäkiertynyt.

> Kun valmentaja tai video sanoo ”kyynärpää lonkan takana” tai ”kärki kohteeseen”, kysy aina: tarkoitetaanko sijaintia vai osoitussuuntaa – ja mistä kuvakulmasta?

## Mitä nivelliikkeet tekevät mailalle – yhteenveto

- **Lavan suunta**: kyynärvarren kierto, vasemman ranteen ojennus/koukistus, olkavarren kierto.
- **Liikerata**: olkavarren vaakasuora lähennys ja kierto, vartalon kierto ja kallistus.
- **Käsien korkeus ja taso**: olkavarren loitonnus/lähennys, kyynärpään koukistus, ranteiden radiaali-/ulnaarideviaatio.
- **Loft ja varren kallistus**: vasemman ranteen koukistus/ojennus ja käsien paikka suhteessa palloon.`,
    practice: `- Käytä tätä sanastoa, kun kirjaat Swing Labiin havaintoja – eriytä aina sijainti ja osoitussuunta.
- Tee liikkeet hitaasti peilin edessä ilman mailaa: oikean olkavarren ulko- ja sisäkierto kyynärpää 90° koukussa.
- Kuvaa sekä DTL että FO; sama kyynärpää näyttää eri kuvakulmista erilaiselta.`,
    evidence: 'asiantuntija',
    sources: [
      { ...PINK_1990, note: 'Olkapään lihasaktiivisuus svingin vaiheissa.' },
      { ...ZHENG_2008, note: 'Nivelkulmat ammattilaisilla ja amatööreillä.' },
      { ...HOGAN_1957, note: 'Hoganin terminologia (supinaatio osumassa).' },
      TPI,
    ],
    related: ['oikea-kasivarsi-downswing', 'vasen-kasivarsi-osumassa', 'lavan-hallinta', 'hogan-myytit-ja-tulkinnat'],
    drills: ['right-arm-rotation', 'elbow-direction-check', 'forearm-pro-sup', 'wrist-flex-ext', 'band-external-rotation', 'band-internal-rotation'],
    keywords: ['anatomia', 'sisäkierto', 'ulkokierto', 'lähennys', 'loitonnus', 'pronaatio', 'supinaatio', 'ranteen ojennus', 'koukistus', 'radiaalideviaatio', 'ulnaarideviaatio', 'kyynärpää', 'lead', 'trail'],
  },

  // 8 ------------------------------------------------------------------------
  {
    id: 'oikea-kasivarsi-downswing',
    title: 'Oikean käsivarren toiminta alaswingissä: kierto vs. työntö',
    category: 'kasivarret',
    summary: `Athletic Motion Golfin havainnon mukaan hyvät pelaajat kiertävät oikeaa käsivartta sen sijaan, että työntäisivät sitä poikittain vartalon eteen. Artikkeli erittelee, mitä tästä tiedetään, mitä on asiantuntijanäkemystä ja mikä on mielikuvaa – sekä ”lonkan takana” vs. ”jumissa lonkan takana” -jännitteen.`,
    body: `## AMG:n havainto (parafraasi)

Athletic Motion Golfin videolla (n. 4:15–4:53) esitetään, että hyvät pelaajat eivät aja oikeaa käsivartta poikittain vartalon eteen. Sen sijaan he **kiertävät** käsivartta. Kierto vie kyynärpään ulos, poispäin pelaajasta, pitää sen lonkan takana ja päästää energian mailanpäähän. Videon seuraava jakso käsittelee kaksisuuntaista virhettä, jonka toinen puoli on matalat koukut.

## Mitä ”kierto” tarkoittaa anatomisesti

Kun oikea kyynärpää on koukussa ja olkavarsi kiertyy sisäänpäin, kyynärvarsi ja käsi kulkevat kaarella vartalon eteen ja kyynärpään kärki kääntyy ulospäin/taaksepäin. Tämä on **olkavarren sisäkierto**.

Kun käsivartta taas ”työnnetään poikittain”, liike on pääosin **vaakasuoraa lähennystä** (rintalihas vie olkavartta rinnan yli). Kädet liikkuvat ulospäin kohti kohdelinjaa ja maila tulee helposti ulkokautta.

- **[Asiantuntija]** Alaswingin alussa oikea olkavarsi pysyy suhteellisen ulkokiertyneenä ja kyynärpää laskeutuu (lähentyy) kohti kylkeä – maila madaltuu.
- **[Asiantuntija]** Sisäkierto ajoittuu myöhemmäksi, osuman lähelle. Sisäkierron nopeus on heittolajeissa merkittävä nopeuden lähde, ja golfissa sen oletetaan toimivan samankaltaisesti.
- **[Tutkimus]** EMG-tutkimuksissa olkapään sisäkiertäjät ja lähentäjät (subscapularis, pectoralis major, latissimus dorsi) olivat aktiivisimpia alaswingin kiihdytysvaiheessa (Pink ym. 1990).

## Mitä tutkimus kertoo oikeasta käsivarresta

- **[Tutkimus]** Oikea olkavarsi on yläasennossa loitontunut ja ulkokiertynyt; oikea kyynärpää on koukussa (noin suora kulma, yksilöllinen vaihtelu suurta). Ammattilaisten ja amatöörien välillä on eroja nivelkulmissa ja niiden ajoituksessa (esim. Zheng ym. 2008).
- **[Tutkimus]** Nesbitin (2005) kineettinen analyysi kuvaa nivelmomentteja, joilla käsivarret ja ranteet välittävät voimaa; suuri osa mailan kiihtymisestä tapahtuu alaswingin loppuosassa.
- **[Asiantuntija]** Oikean kyynärpään ojennus ajoittuu myöhään: liian aikainen ojennus (”heitto”) siirtää matalan kohdan liian aikaiseksi ja hukkaa nopeutta.

Tarkkaa tutkimusta juuri siitä, kuinka paljon oikean olkavarren sisäkierto tuottaa mailanpään nopeutta golfissa, on vähän. Väite on uskottava, mutta ei vahvistettu.

## ”Lonkan takana” vs. ”jumissa lonkan takana”

Tässä on aito jännite, joka kannattaa käsitellä rehellisesti:

- **AMG**: kyynärpää pysyy lonkan takana.
- **Käyttäjän tavoite**: kyynärpää ei saa jäädä jumiin lonkan taakse.

Molemmat voivat olla totta samaan aikaan:

- **[Hypoteesi]** Lonkka ei ole paikallaan: lantio kiertyy auki alaswingissä. Jos kyynärpää liikkuu lantion mukana ja pysyy sen kyljen kohdalla, se on ”lonkan takana” suhteessa kohteeseen, mutta ei jumissa – se kulkee vartalon mukana.
- **Jumissa** tarkoittaa tilannetta, jossa vartalo on kiertynyt, mutta käsivarsi on jäänyt vartalon taakse (DTL-kuvassa kyynärpää ja kädet selvästi pelaajan takana). Seurauksena maila tulee liikaa sisäkautta, lapa jää auki (push/block) tai kädet ”pelastavat” lyönnin kääntämällä lavan kiinni (koukku). Tämä on juuri kaksisuuntainen virhe.
- **Ulkokautta** taas tarkoittaa, että käsivarsi ohittaa vartalon liian aikaisin – kyynärpää työntyy kohti kohdelinjaa.

> Kuvakulma ratkaisee: edestä (FO) ”lonkan takana” tarkoittaa, että kyynärpää ei ohita oikeaa lonkkaa kohti kohdetta ennen osumaa. Takaa (DTL) se voi näyttää kyynärpään olevan lonkan edessä. Tarkista aina, mistä suunnasta väitettä katsotaan.

## Mikä on tietoa, mikä mielikuvaa

- **Tietoa**: olkapään sisäkiertäjät ja lähentäjät ovat aktiivisia kiihdytyksessä; oikea olkavarsi on yläasennossa ulkokiertynyt; kyynärpään ojennus jatkuu osumaan asti.
- **Asiantuntijanäkemystä**: ulkokierron säilyttäminen alaswingin alussa ja sisäkierto myöhemmin; työntö poikittain on yleinen ulkokautta tulemisen syy.
- **Mielikuvaa**: ”kierrä käsivartta, älä työnnä”, ”kyynärpää ulos ja taakse”.
- **Hypoteesia**: että tämä nimenomaisesti lisää omaa nopeuttasi ja parantaa lapaa – testataan Swing Labissa (hypoteesit D ja E).`,
    practice: `- Tee oikean käsivarren kiertoharjoitus ensin ilman palloa: oikea käsi yksin, kyynärpää koukussa, kierto vartalon kierron mukana.
- Kuvaa FO ja DTL; tarkista, missä kyynärpää on, kun maila on vaakatasossa alaswingissä.
- Seuraa face-to-path-hajontaa ja lateral dispersionia: jos syntyy sekä koukkuja että pusheja, kyynärpää jää todennäköisesti jumiin.
- Testaa hypoteesit D ja E kontrollia A vastaan.`,
    evidence: 'asiantuntija',
    sources: [
      AMG_VIDEO,
      { ...PINK_1990, note: 'Sisäkiertäjien ja lähentäjien aktiivisuus kiihdytysvaiheessa.' },
      { ...ZHENG_2008, note: 'Olkapään ja kyynärpään kinematiikka.' },
      { ...NESBIT_2005, note: 'Nivelmomentit ja mailan kiihtyminen.' },
      { ...HOGAN_1957, note: 'Oikea kyynärpää palaa kyljen lähelle alaswingissä.' },
    ],
    related: ['kasivarsien-anatomia-terminologia', 'vasen-kasivarsi-osumassa', 'yhteys-ei-jaykkyys', 'mailanpaan-nopeuden-fysiikka'],
    drills: ['right-arm-rotation', 'elbow-direction-check', 'hogan-mini-club', 'start-line-gate', 'band-internal-rotation', 'band-external-rotation'],
    keywords: ['oikea käsivarsi', 'trail arm', 'sisäkierto', 'ulkokierto', 'kyynärpää', 'lonkan takana', 'jumissa', 'stuck', 'AMG', 'Athletic Motion Golf', 'shallowing', 'ulkokautta'],
  },

  // 9 ------------------------------------------------------------------------
  {
    id: 'vasen-kasivarsi-osumassa',
    title: 'Vasen käsivarsi osumassa: ranne, kyynärpää ja varren kallistus',
    category: 'kasivarret',
    summary: `Vasen käsivarsi ja ranne määrittävät osumassa suurelta osin lavan suunnan ja dynaamisen loftin. Suora (ei lukittu) käsivarsi, tasainen tai lievästi koukistunut ranne ja käsien paikka pallon edellä ovat raudoilla tyypillinen hyvän osuman kuva.`,
    body: `## Vasen käsivarsi osumassa

- **[Asiantuntija]** Vasen käsivarsi on osumassa suunnilleen suora, mutta ei lukittu. Kyynärpää on ojentunut, ja olkavarsi pysyy rintakehän edessä.
- **[Asiantuntija]** Vasen olkapää nousee ja vetäytyy hieman taaksepäin, kun vartalo kiertyy auki. Tämä antaa käsivarrelle tilaa jatkaa liikettä.
- **[Asiantuntija]** Osuman jälkeen vasen kyynärpää taipuu alaspäin, ja käsivarret kiertyvät vartalon mukana loppuasentoon.

## Vasen ranne

Vasemman ranteen asento osumassa on tärkeimpiä lavan ja loftin säätäjiä:

- **Tasainen tai lievästi koukistunut (flat/bowed)**: lapa on hallinnassa, varsi kallistuu kohteeseen (shaft lean), dynaaminen loft pienenee → kova, matalampi lentokaari raudoilla.
- **Ojentunut (cupped)**: lapa avautuu ja loft kasvaa; usein yhdistyy ”flippiin”, jossa mailanpää ohittaa kädet ennen osumaa.
- **[Asiantuntija]** Ranteen liikeanturimittausten perusteella hyvät pelaajat tyypillisesti vähentävät vasemman ranteen ojennusta yläasennosta osumaan. Tarkka määrä vaihtelee otteen mukaan: vahvalla otteella ranne on jo osoitteessa enemmän ojennuksessa.

## Vasemman kyynärpään suunta

Kyynärpään kärjen osoitussuunta riippuu olkavarren kierrosta:

- Kun vasen olkavarsi on **sisäkiertynyt**, kyynärpään kärki osoittaa enemmän ulos, kohti kohdetta.
- Kun vasen olkavarsi on **ulkokiertynyt**, kärki osoittaa enemmän alas ja kohti vartaloa.

Hogan kuvasi osoitteessa vasemman kyynärpään kärjen osoittavan kohti vasenta lonkkaluuta. Osumassa ja sen jälkeen tilanne on dynaaminen:

- **[Asiantuntija]** Hyvässä osumassa kärki osoittaa tyypillisesti alas ja hieman kohteen suuntaan. Heti osuman jälkeen kyynärpää taittuu alaspäin.
- **[Asiantuntija]** ”Kanansiipi” (chicken wing): kyynärpää koukistuu, nousee ja kärki osoittaa kohdetta kohti vartalon sivulla. Tyypillisesti seurausta siitä, että vartalo pysähtyy, käsivarret ohittavat sen, tai pelaaja yrittää pitää lavan auki. Seurauksena usein lisääntynyt loft, ohut osuma ja avoin lapa.
- **[Hypoteesi]** Käyttäjän hypoteesi E (vasemman kyynärpään kärki enemmän kohteeseen osumassa) tarkoittaa todennäköisesti olkavarren sisäkiertoa suoralla käsivarrella. Se voi auttaa pitämään käsivarren ”kiinni” rintakehässä, mutta raja kanansiipeen on ohut: jos kyynärpää samalla koukistuu ja nousee, ollaan väärällä puolella.

## Draiveri vs. raudat

- Raudoilla kädet ovat osumassa pallon edellä ja varsi kallistuu kohteeseen.
- Draiverilla pallo on etummaisena, kädet suunnilleen pallon kohdalla, varren kallistus pieni ja attack angle ylöspäin. Vasen ranne on lähempänä neutraalia; liika koukistus draiverilla tuottaa matalan, kierteisen lennon.

## Yhteys vasempaan käsivarteen

Backswingissä vasen olkavarsi kulkee rinnan yli ja pysyy kevyesti rintakehää vasten. Alaswingissä se palaa rintakehän mukana – ei irtoa ja kulje omaa rataansa. Tämä on yksi Hoganin yhteyden konkreettisimmista ilmenemismuodoista.`,
    practice: `- Kuvaa FO osuman ympäriltä (240 fps, jos mahdollista): tarkista vasen ranne ja käsien paikka suhteessa palloon.
- Vasemman käden yksin tehtävät kompaktit lyönnit opettavat ranteen hallintaa ja yhteyttä.
- Raudoilla seuraa dynaamista loftia ja attack anglea; jos dynaaminen loft on selvästi suurempi kuin mailan loft, ranne todennäköisesti ojentuu (flip).
- Tarkista hypoteesi E:n vaikutus erityisesti osumakohtaan ja loftiin.`,
    evidence: 'asiantuntija',
    sources: [
      { ...HOGAN_1957, note: 'Vasen ranne ja kyynärpää; parafraasi.' },
      { ...TRACKMAN_U, note: 'Dynaaminen loft ja varren kallistus.' },
      { ...ZHENG_2008, note: 'Nivelkulmat osumassa.' },
    ],
    related: ['kasivarsien-anatomia-terminologia', 'oikea-kasivarsi-downswing', 'lavan-hallinta', 'raudat-vs-draiveri'],
    drills: ['elbow-direction-check', 'hogan-mini-ball', 'strike-location-ladder', 'wrist-flex-ext'],
    keywords: ['vasen käsivarsi', 'lead arm', 'vasen ranne', 'bowed', 'cupped', 'flip', 'kanansiipi', 'chicken wing', 'shaft lean', 'varren kallistus'],
  },

  // 10 -----------------------------------------------------------------------
  {
    id: 'golfmailan-toiminta',
    title: 'Golfmailan toiminta: varsi, lapa, painopiste, loft, lie ja bounce',
    category: 'mailan-toiminta',
    summary: `Maila on järjestelmä, jossa varsi välittää liikkeen ja lapa määrittää osuman. Painopisteen sijainti, loft, lie ja bounce vaikuttavat lentoon ja maan kanssa toimimiseen enemmän kuin moni olettaa – varren jäykkyys vähemmän.`,
    body: `## Varsi

- **Jäykkyys (flex)**: L/A/R/S/X. **[Tutkimus]** MacKenzien ja Sprigingsin (2009) mallinnuksen mukaan varren jäykkyydellä on pieni vaikutus mailanpään nopeuteen. Suurempi vaikutus on dynaamiseen loftiin ja lavan asentoon osumassa.
- **Varren taipuminen osumassa**: alaswingin loppuosassa varsi taipuu eteenpäin (lead bend) ja kärki alaspäin (toe-down). Eteentaipuma lisää dynaamista loftia ja sulkee lapaa hieman.
- **Paino**: vaikuttaa tempoon ja tuntumaan. Liian kevyt varsi voi tuntua hallitsemattomalta nopealle pelaajalle; liian raskas hidastaa.
- **Kick point ja torque**: vaikuttavat tuntumaan ja jonkin verran lentokaareen; erot ovat pienempiä kuin markkinoinnissa annetaan ymmärtää. **[Asiantuntija]**

## Lapa ja painopiste (CG)

- **Matala ja taaempana oleva CG** → korkeampi lähtökulma, enemmän spiniä, suurempi anteeksiantavuus (MOI).
- **Etummainen CG** → matalampi spin, vähemmän anteeksiantavuutta.
- **MOI (hitausmomentti)**: kuinka paljon lapa vastustaa kiertymistä epäkeskisessä osumassa. Korkea MOI = pienempi pallonopeuden menetys ja suunnan muutos ohiosumissa.
- **Pinnan joustavuus**: säännöt rajoittavat draiverin pinnan joustavuutta (COR/CT), mikä asettaa smash factorille käytännön ylärajan noin 1,50.

## Loft

- **Staattinen loft**: lavan kulma mailaa mitatessa.
- **Dynaaminen loft**: lavan kulma osumahetkellä. Riippuu varren kallistuksesta, ranteesta, varren taipumasta ja osumakohdasta.
- Loft on tärkein spinin ja lähtökulman säätäjä yhdessä attack anglen kanssa (spin loft).

## Lie

- **Lie-kulma**: varren ja pohjan välinen kulma.
- Jos mailan kärki on osumassa ylhäällä (liian pysty lie pelaajalle), lapa osoittaa vasemmalle; jos kärki on alhaalla, oikealle.
- **[Asiantuntija]** Mitä enemmän loftia, sitä suurempi vaikutus lie-virheellä on suuntaan – siksi lie on tärkeä erityisesti wedgeillä ja lyhyillä raudoilla.
- Osumassa maila on lähes aina pystymmässä kuin osoitteessa (varren taipuma ja kädet nousevat), joten lie sovitetaan dynaamisesti.

## Bounce ja pohjan muoto

- **Bounce**: kulma etureunan ja pohjan alimman kohdan välillä. Suuri bounce estää mailaa kaivautumasta pehmeään maahan ja hiekkaan.
- **Grind**: pohjan muotoilu, joka muuttaa bouncea, kun lapaa avataan.
- **[Asiantuntija]** Jyrkkä attack angle ja pehmeä alusta → enemmän bouncea. Loiva liike ja kova alusta → vähemmän bouncea.

## Muut ominaisuudet

- **Offset**: varren ja lavan siirtymä; auttaa sulkemaan lapaa ja madaltaa lähtöä hieman.
- **Bulge ja roll** (puut): pinnan kaarevuus vaakaan ja pystyyn, joka kompensoi gear effectiä.
- **Swingweight**: mailan painotunne; vaikuttaa tempoon.
- **Pituus**: pidempi maila = suurempi kaari ja potentiaalisesti nopeus, mutta heikompi osumatarkkuus. **[Asiantuntija]** Monelle amatöörille hieman lyhyempi draiveri tuottaa paremman smash factorin ja saman tai pidemmän matkan.`,
    practice: `- Älä vaihda vartta nopeuden toivossa – vaihda, jos lentokaari, spin tai tuntuma ovat selvästi pielessä.
- Jos lyhyillä raudoilla pallo lähtee toistuvasti samaan suuntaan hyvillä osumilla, tarkistuta lie.
- Valitse wedgejen bounce oman liikkeen ja kentän alustojen mukaan.
- Mittaa draiverin smash factor; jos se on toistuvasti alle 1,42, osuma on suurempi ongelma kuin varsi.`,
    evidence: 'asiantuntija',
    sources: [
      { ...MACKENZIE_SHAFT, note: 'Varren jäykkyyden vaikutus nopeuteen ja osumaan.' },
      { ...JORGENSEN, note: 'Mailan ja pallon fysiikka.' },
      { ...COCHRAN_STOBBS, note: 'Mailan ominaisuudet ja varren rooli.' },
      { ...RULES_EQUIPMENT, note: 'Pinnan joustavuuden rajoitukset.' },
      TRACKMAN_U,
    ],
    related: ['valineiden-sovitus', 'osuman-mekaniikka', 'pallon-lentolait', 'raudat-vs-draiveri'],
    drills: ['strike-location-ladder', 'driver-center-strike', 'wedge-matrix'],
    keywords: ['varsi', 'flex', 'jäykkyys', 'lapa', 'painopiste', 'CG', 'MOI', 'loft', 'lie', 'bounce', 'grind', 'offset', 'swingweight', 'pituus'],
  },

  // 11 -----------------------------------------------------------------------
  {
    id: 'mailanpaan-nopeuden-fysiikka',
    title: 'Mailanpään nopeuden fysiikka: mistä nopeus syntyy',
    category: 'nopeus',
    summary: `Mailanpään liike-energia kasvaa nopeuden neliössä, joten pienikin nopeuden lisäys näkyy matkassa. Nopeus syntyy kehon tuottamasta työstä, joka välittyy ketjun läpi; viimeinen kiihdytys tapahtuu, kun kädet hidastuvat ja maila vapautuu.`,
    body: `## Energia ja nopeus

- Mailanpään liike-energia on E = ½·m·v². Kun nopeus kasvaa 10 %, energia kasvaa noin 21 %.
- Pallon nopeus riippuu mailanpään nopeudesta, osuman laadusta (smash factor) ja loftista.
- **[Tutkimus]** Energia tuotetaan lihastyöllä, pääosin suurilla lihasryhmillä, ja se välittyy lantion, vartalon ja käsivarsien kautta mailaan (Nesbit & Serrano 2005).

## Kaksoisheiluri ja vapaa kiihtyminen

Cochran ja Stobbs (1968) kuvasivat svingiä kahden vivun mallilla: käsivarret ovat ensimmäinen vipu ja maila toinen, ranteet niiden välinen nivel.

- **[Tutkimus]** Kaksoisheilurimallien mukaan ranteiden kulma säilyy alaswingin alussa pitkälti mailan hitauden ja liikkeen geometrian ansiosta – suurta aktiivista pidättämistä ei tarvita.
- **[Tutkimus]** Alaswingin loppuosassa kädet hidastuvat ja maila kiihtyy: energia siirtyy käsistä mailaan. Käsien nopeus huipentuu ennen osumaa, mailanpään nopeus osuman kohdalla.
- **[Asiantuntija]** Vapautus (release) on suurelta osin seurausta voimista, jotka keho ja käsivarret kohdistavat mailan kahvaan. Aktiivinen ”viivästetty” ranteiden pidättäminen ei automaattisesti lisää nopeutta, ja se voi heikentää osumaa.
- Jorgensen (1994) analysoi samaa mallia ja korosti ranteiden vapautuksen ajoituksen merkitystä mailanpään nopeudelle.

## ”Speed comes from…”

Nopeus ei tule yhdestä paikasta. Käytännössä se koostuu:

- **Voimasta ja tehosta**: kyky tuottaa voimaa nopeasti (jalat, lantio, vartalo).
- **Liikkuvuudesta**: lantion ja rintarangan kierto sekä olkapään liikkuvuus antavat liikelaajuuden.
- **Sekvensoinnista**: kineettinen ketju välittää energian häviöttä.
- **Maavoimista**: sivusiirto, vääntö ja pystytyöntö.
- **Vapaasta vapautuksesta**: rennot kädet ja ranteet antavat mailan kiihtyä.
- **Osuman laadusta**: nopeus ilman keskiosumaa ei näy pallon nopeudessa.

## Maailmanluokka vs. amatöörit

**[Asiantuntija]** Trackmanin julkaisemien keskiarvojen perusteella (luvut likimääräisiä ja vaihtelevat vuosittain):

- PGA Tourin draiverin mailanpään nopeus: noin 113–118 mph.
- LPGA: noin 94–97 mph.
- Keskitasoinen miesamatööri: noin 90–95 mph.
- Pitkänlyönnin kilpailijat: 140 mph ja yli.

Käyttäjän arvioitu ~96 mph on amatöörikeskiarvon yläpuolella. 105 mph on realistinen välitavoite, kun voima, nopeusharjoittelu ja tekniikka kehittyvät yhdessä.

## Nopeus ja carry

- **[Asiantuntija]** Nyrkkisääntö: draiverilla jokainen mph mailanpään nopeutta tuottaa noin **2,5–3 jaardia** carrya, kun osuma ja lähtöolosuhteet (lähtökulma, spin) ovat kunnossa.
- Esimerkki: 96 → 105 mph = +9 mph ≈ +22–27 jaardia (noin +20–25 m) carrya optimaalisilla osumilla.
- Huonolla osumalla tai väärällä spinillä osa hyödystä katoaa.

> Nopeus on hyödyllisin, kun osuma pysyy. Jokainen nopeusvaihe kannattaa varmistaa myös osumadatalla.

## Nopeus vs. tarkkuus

- **[Asiantuntija]** Nopeuden ja tarkkuuden välillä on lievä vaihtokauppa, mutta golfdata osoittaa, että pidemmät lyöjät hyötyvät pituudesta enemmän kuin menettävät tarkkuudessa (Broadie 2014).
- Hajonta kasvaa suunnilleen samassa suhteessa kuin matka. 10 % pidempi lyönti samalla kulmahajonnalla = 10 % leveämpi hajonta.`,
    practice: `- Mittaa nopeuden lähtötaso (speed-baseline-test) ja seuraa sitä 4–6 viikon välein.
- Nopeusharjoittelu omina sessioinaan; tekniikkaharjoittelu erikseen. Yhdistä ne vasta speed-under-control-vaiheessa.
- Jokaisessa nopeussessiossa kirjaa myös smash factor: jos se putoaa, nopeus ei siirry palloon.
- Kuntosaliharjoittelu (hypyt, heitot, voima) tukee nopeutta pitkällä aikavälillä.`,
    evidence: 'tutkimus',
    sources: [
      { ...COCHRAN_STOBBS, note: 'Kaksoisheilurimalli.' },
      { ...JORGENSEN, note: 'Ranteiden vapautuksen ajoituksen fysiikka.' },
      { ...NESBIT_SERRANO_2005, note: 'Työ ja teho svingissä.' },
      { ...MACKENZIE_MODEL, note: 'Mallinnus nivelmomenteista ja mailan nopeudesta.' },
      { ...BROADIE, note: 'Pituuden arvo lyöntien säästämisessä.' },
      { ...TRACKMAN_U, note: 'Keskiarvot ja nopeuden yhteys carryyn.' },
    ],
    related: ['biomekaniikka-kineettinen-ketju', 'osuman-mekaniikka', 'yhteys-ei-jaykkyys', 'pallon-lentolait'],
    drills: ['speed-baseline-test', 'overspeed-protocol', 'step-through-speed', 'speed-under-control', 'medball-rotational-throw', 'countermovement-jump'],
    keywords: ['mailanpään nopeus', 'club speed', 'energia', 'kaksoisheiluri', 'release', 'vapautus', 'lag', 'carry', 'nopeus', 'PGA Tour'],
  },

  // 12 -----------------------------------------------------------------------
  {
    id: 'osuman-mekaniikka',
    title: 'Osuman mekaniikka: smash factor, osumakohta ja gear effect',
    category: 'osuma',
    summary: `Osuma kestää alle millisekunnin, mutta ratkaisee, kuinka paljon mailanpään nopeudesta siirtyy palloon ja millaisen spinin pallo saa. Osumakohta lavassa vaikuttaa pallon nopeuteen, lähtökulmaan, spiniin ja kaarteeseen gear effectin kautta.`,
    body: `## Smash factor

Smash factor = pallon nopeus / mailanpään nopeus.

- **Draiveri**: käytännön maksimi noin 1,50 (sääntöjen rajoittama pinnan joustavuus). Hyvä taso 1,45–1,49.
- **7-rauta**: tyypillisesti noin 1,30–1,38.
- **Wedge**: noin 1,15–1,25.

Mitä enemmän loftia, sitä pienempi smash factor, koska suurempi osa energiasta muuttuu spiniksi ja osuma on vinompi.

**[Tutkimus]** Osuman kesto on noin 0,4–0,5 millisekuntia (Cochran & Stobbs 1968; Jorgensen 1994). Lyönnin aikana pelaaja ei voi korjata mitään – kaikki ratkeaa ennen osumaa.

## Osumakohdan vaikutus

### Pallon nopeus
- **[Asiantuntija]** Keskiosuma tuottaa suurimman pallon nopeuden. Jo noin sentin poikkeama keskeltä voi pudottaa pallon nopeutta useita mph draiverilla, ja raudoilla vaikutus on suhteellisesti suurempi.

### Gear effect – kärki ja kanta
Kun osuma on painopisteen ulkopuolella, lapa kiertyy painopisteensä ympäri osuman aikana. Pallo saa vastakkaissuuntaisen kierteen kuin lavan kiertyminen:

- **Kärkiosuma (toe)**: lapa kiertyy auki → pallo saa sulkeutuvaa kierrettä (draw/hook-spin oikeakätiselle). Puiden vaakasuora kaarevuus (bulge) lähettää pallon hieman oikealle, jotta se kaartuu takaisin.
- **Kantaosuma (heel)**: lapa kiertyy kiinni → pallo saa avautuvaa kierrettä (fade/slice-spin).
- Raudoilla gear effect on pienempi, koska painopiste on lähellä pintaa.

### Korkea ja matala osuma
- **Korkea osuma draiverilla**: vähemmän spiniä, korkeampi lähtökulma (vertikaalinen gear effect ja pinnan kaarevuus). Usein draiverin pisin lyönti on hieman keskikohdan yläpuolelta.
- **Matala osuma draiverilla**: enemmän spiniä, matalampi lähtö, pallon nopeus putoaa.
- **Raudoilla matala osuma (ohut)**: pallon nopeus putoaa, spin vaihtelee.
- **Raudoilla korkea osuma**: matalampi pallon nopeus ja lyhyempi matka.

### Paksu ja ohut osuma
- **Paksu (fat)**: maila osuu maahan ennen palloa → nopeus ja energia katoavat.
- **Ohut (thin)**: osuma pallon keskiviivan alapuolella lavan alaosalla.
- **Matto peittää paksut osumat**: simulaattorin matolla maila voi kimmota pallon alle, jolloin paksu osuma näyttää hyvältä. Tämä on tärkeä talviharjoittelun sudenkuoppa.

## Mitä tämä tarkoittaa käytännössä

- Osumakohta on usein suurin yksittäinen syy hajontaan amatööreillä. **[Asiantuntija]**
- Draiverin osumakohdan keskittäminen voi tuoda enemmän matkaa kuin 3–5 mph lisänopeutta.
- Kaarre ei aina johdu face-to-pathista: kärkiosuma voi tehdä neutraalista radasta drawin, kantaosuma fadeen.

> Ennen kuin muutat svingiä lavan tai radan perusteella, varmista osumakohta. Väärä diagnoosi on yleisin tapa tehdä oikea korjaus väärään ongelmaan.`,
    practice: `- Käytä impact tapea tai jalkasuihketta jokaisessa draiverisessiossa vähintään 10 lyönnillä.
- Talvella simulaattorissa: pyyhe tai tee 5–10 cm pallon taakse paljastaa paksut osumat, jotka matto peittäisi.
- Tallenna osumakohdan sijainti (kärki/keski/kanta, korkea/keski/matala) ja vertaa sitä kaarteeseen.
- Tavoite kehitysvaiheessa: draiverin smash factor ≥1,45 keskiarvona.`,
    evidence: 'tutkimus',
    sources: [
      { ...COCHRAN_STOBBS, note: 'Osuman kesto ja energian siirto.' },
      { ...JORGENSEN, note: 'Osuman fysiikka ja gear effect.' },
      { ...TRACKMAN_U, note: 'Smash factor ja osumakohdan vaikutus.' },
      { ...RULES_EQUIPMENT, note: 'Pinnan joustavuuden raja.' },
    ],
    related: ['golfmailan-toiminta', 'pallon-lentolait', 'golfin-mittarit', 'mailanpaan-nopeuden-fysiikka'],
    drills: ['strike-location-ladder', 'driver-center-strike', 'hogan-mini-ball'],
    keywords: ['smash factor', 'osumakohta', 'gear effect', 'kärkiosuma', 'kantaosuma', 'toe', 'heel', 'paksu', 'ohut', 'fat', 'thin', 'impact tape'],
  },

  // 13 -----------------------------------------------------------------------
  {
    id: 'pallon-lentolait',
    title: 'Pallon lentolait: D-plane, face vs. path, spin loft ja spin axis',
    category: 'pallon-lento',
    summary: `Pallon lähtösuunta määräytyy pääosin lavan suunnasta ja kaarre lavan ja radan erosta (face-to-path). Lähtökulma ja spin määräytyvät dynaamisesta loftista ja attack anglesta; niiden ero on spin loft.`,
    body: `## Vanhat ja uudet lentolait

Vanha opetus sanoi, että pallo lähtee radan suuntaan ja kaartuu lavan mukaan. Tutkaan ja kameroihin perustuva mittaus on osoittanut, että asia on päinvastoin. **[Tutkimus]**

- **Lähtösuunta**: pääosin lavan suunta osumassa. Trackmanin mukaan draiverilla noin **85 %** ja raudoilla noin **75 %** lähtösuunnasta tulee lavasta, loput radasta. Mitä enemmän loftia, sitä enemmän rata vaikuttaa.
- **Kaarre**: määräytyy lavan ja radan erosta (face-to-path). Jos lapa on suljettu suhteessa rataan, pallo kaartuu vasemmalle; jos auki, oikealle (oikeakätisellä).

## D-plane

Jorgensen esitti D-plane-mallin (D = descriptive). Taso muodostuu kahdesta vektorista:

- mailanpään liikesuunta osumassa (rata + attack angle)
- lavan normaali osumassa (lavan suunta + dynaaminen loft).

Pallo lähtee näiden välistä, lähempänä lavan normaalia. Pallon pyörimisakseli on kohtisuorassa tähän tasoon. Kun lapa ja rata ovat samansuuntaiset, taso on pystyssä eikä kaarretta synny.

## Esimerkkejä (oikeakätinen)

- **Rata +4° (sisältä ulos), lapa +2°**: pallo lähtee hieman oikealle ja kaartuu vasemmalle → draw.
- **Rata −4° (ulkoa sisään), lapa 0°**: pallo lähtee suoraan ja kaartuu oikealle → fade.
- **Rata −4°, lapa +2°**: lähtee oikealle ja kaartuu lisää oikealle → slice.
- **Rata +4°, lapa −2°**: lähtee vasemmalle ja kaartuu lisää vasemmalle → koukku.

## Dynaaminen loft, attack angle ja spin loft

- **Dynaaminen loft**: lavan pystykulma osumassa. Määrää pääosin lähtökulman.
- **Attack angle**: mailanpään pystysuuntainen liikesuunta osumassa (− alaspäin, + ylöspäin).
- **Spin loft**: dynaamisen loftin ja attack anglen ero (yksinkertaistettuna). Suurempi spin loft → enemmän spiniä, kunhan osuma on puhdas.
- Esimerkki draiverilla: dynaaminen loft 14°, attack angle +4° → spin loft 10° → matala spin. Sama loft attack angle −2°: spin loft 16° → selvästi enemmän spiniä.

## Spin axis

Spin axis kuvaa pyörimisakselin kallistusta. Kallistus vasemmalle = kaarre vasemmalle, oikealle = kaarre oikealle. Mitä enemmän kallistusta suhteessa kokonaisspiniin, sitä enemmän pallo kaartuu. Matalalla spinillä sama face-to-path voi tuottaa suuremman akselin kallistuksen.

## Rata riippuu attack anglesta

- **[Tutkimus]** Rata on kolmiulotteinen: alaspäin lyönti siirtää rataa oikealle (sisältä ulos) ja ylöspäin lyönti vasemmalle, jos svingin suunta pysyy samana.
- Tämän vuoksi draiverilla, jossa lyödään ylöspäin, sisältä ulos -rata vaatii svingin suunnan hieman oikealle.

## Osumakohta ja kaarre

Gear effect voi kumota tai voimistaa face-to-pathin vaikutuksen. Analysoi lentolakeja aina yhdessä osumakohdan kanssa.

> Käytännön tulkinta: **lähtösuunta → korjaa lapaa, kaarre → korjaa lavan ja radan suhdetta.**`,
    practice: `- Aseta portti 1–2 m pallon eteen: lähtösuunta kertoo lavan.
- Seuraa face-to-path-keskiarvoa ja sen hajontaa; hajonta on tärkeämpi kuin yksittäinen arvo.
- Valitse yksi luotettava kaari (esim. pieni draw tai pieni fade) ja harjoittele sen toistamista.
- Muista osumakohta: kärkiosuma tuottaa drawia ilman face-to-path-muutosta.`,
    evidence: 'tutkimus',
    sources: [
      { ...JORGENSEN, note: 'D-plane-malli.' },
      { ...TRACKMAN_U, note: 'Lähtösuunnan jakautuminen lavan ja radan kesken; spin loft.' },
      { ...COCHRAN_STOBBS, note: 'Pallon lennon perusteet.' },
    ],
    related: ['osuman-mekaniikka', 'lavan-hallinta', 'golfin-mittarit', 'lentokaaret-ja-tuuli'],
    drills: ['start-line-gate', 'curve-control', 'driver-start-line', 'trajectory-windows'],
    keywords: ['D-plane', 'lentolait', 'face angle', 'club path', 'face-to-path', 'spin loft', 'spin axis', 'dynaaminen loft', 'attack angle', 'draw', 'fade', 'slice', 'koukku'],
  },

  // 14 -----------------------------------------------------------------------
  {
    id: 'raudat-vs-draiveri',
    title: 'Rautamailat ja draiveri: sama liike, eri osuma',
    category: 'draiveri-vs-raudat',
    summary: `Rautamailalla osutaan alaspäin pallo ensin, draiverilla tasaisesti tai ylöspäin tiiltä. Perusliike on sama; ero syntyy asetelmasta – pallon paikasta, selkärangan kallistuksesta ja tiin korkeudesta.`,
    body: `## Perusajatus

**[Asiantuntija]** Hyvä pelaaja ei tee kahta eri svingiä. Erot syntyvät asetelmasta ja mailan pituudesta, joka muuttaa tason kaltevuutta ja kaaren pohjan suhdetta palloon.

## Attack angle ja kaaren pohja (low point)

- **Raudat**: pallo on ennen kaaren pohjaa. Maila osuu palloon alaspäin liikkuessaan ja jatkaa maahan – turve otetaan pallon edestä. Tyypillinen attack angle on raudoilla noin −2…−5°.
- **Draiveri**: pallo on kaaren pohjan jälkeen. Pallo on tiillä, joten osuma voi olla ylöspäin. Hyvä tavoite useimmille on noin 0…+5°.
- **[Tutkimus]** Ylöspäin osuma pienentää spin loftia ja mahdollistaa korkean lähdön matalalla spinillä – pidempi carry samalla nopeudella (Trackman).

## Pallon paikka

- **Lyhyet raudat**: noin keskellä asentoa.
- **Pitkät raudat ja hybridit**: hieman keskeltä eteenpäin.
- **Draiveri**: vasemman kantapään linjassa tai sen sisäpuolella.

Pallon paikka siirtää kaaren pohjan suhdetta palloon: mitä edempänä pallo, sitä ylöspäin osuma.

## Selkärangan kallistus ja asento

- **Draiveri**: oikea olkapää selvästi vasenta alempana (selkäranka kallistuu poispäin kohteesta), asento leveämpi, paino hieman enemmän takajalalla osoitteessa.
- **Raudat**: vähemmän kallistusta, paino tasaisemmin tai hieman etujalalla, asento kapeampi.

## Tii

- **[Asiantuntija]** Draiverilla puolet pallosta lavan yläreunan yläpuolella on hyvä lähtökohta. Matalampi tii houkuttelee alaspäin osumaan, korkeampi auttaa ylöspäin osumaan ja ylempään osumakohtaan.
- Rautamailoilla tii par-3-väylillä hyvin matalalle – ruohon korkeudelle.

## Rata ja attack angle

Koska alaspäin lyönti siirtää rataa oikealle ja ylöspäin lyönti vasemmalle, sama svingi tuottaa raudoilla hieman sisältä ulos -radan ja draiverilla hieman ulkoa sisään -radan. Moni pelaaja, joka lyö raudoilla pientä drawia, lyö draiverilla fadea tai slicea juuri tästä syystä.

## Tyypilliset ongelmat

- **Draiveri alaspäin**: korkea spin, matala smash factor, pallo nousee jyrkästi ja jää lyhyeksi. Usein mukana ulkoa sisään -rata.
- **Raudat ylöspäin**: paksut ja ohuet osumat, pallo nousee liikaa ja jää lyhyeksi.
- **Liian edessä oleva pallo raudoilla**: hartiat avautuvat, rata ulkoa sisään.

## Silta rautojen ja draiverin välillä

Harjoittele samaa perusliikettä 7-raudalla, 3-puulla tiiltä ja draiverilla, ja muuta vain asetelmaa. Jos draiveriin tarvitaan eri svingiajatus, se on usein merkki siitä, että asetelma ei ole kunnossa.`,
    practice: `- Tarkista draiverin attack angle; tavoite ≥0°. Jos se on negatiivinen, säädä ensin pallon paikkaa, tiin korkeutta ja selän kallistusta.
- Raudoilla turve pallon edestä: tarkista linjaharjoituksella (viiva maassa, turve viivan etupuolelta).
- Talvella simulaattorissa raudat: varmista, että matto ei peitä paksuja osumia (pyyhe/tee pallon takana).
- Harjoittele ”silta”-harjoitusta: 5 × 7-rauta, 5 × 3-puu tiiltä, 5 × draiveri samalla tempolla.`,
    evidence: 'asiantuntija',
    sources: [
      { ...TRACKMAN_U, note: 'Attack angle, spin loft, optimaalinen draiverin lähtö.' },
      { ...JORGENSEN, note: 'Mailan kaaren geometria.' },
      { ...HOGAN_1957, note: 'Asennon ja pallon paikan muutos mailan mukaan.' },
    ],
    related: ['pallon-lentolait', 'osuman-mekaniikka', 'golfmailan-toiminta', 'vasen-kasivarsi-osumassa'],
    drills: ['driver-setup-attack', 'iron-to-driver-bridge', 'driver-center-strike', 'strike-location-ladder', 'driver-fairway-game'],
    keywords: ['draiveri', 'raudat', 'attack angle', 'low point', 'kaaren pohja', 'pallon paikka', 'tii', 'selkärangan kallistus', 'turve'],
  },

  // 15 -----------------------------------------------------------------------
  {
    id: 'lavan-hallinta',
    title: 'Lavan hallinta: miten luotettava lapa syntyy',
    category: 'lavan-hallinta',
    summary: `Lavan suunta osumassa on lähtösuunnan tärkein tekijä. Luotettava lapa syntyy otteesta, ranteiden asennosta, kyynärvarsien kierrosta ja vartalon kierrosta yhdessä – ei tietoisesta lavan kääntämisestä osuman hetkellä.`,
    body: `## Mistä lavan asento koostuu

Lavan suunta osumassa on summa:

- **Ote**: vahva ote (kädet kiertyneinä oikealle) sulkee lapaa helpommin, heikko ote jättää sen helpommin auki.
- **Vasen ranne**: koukistus sulkee, ojennus avaa.
- **Kyynärvarsien kierto**: vasemman kyynärvarren supinaatio ja oikean pronaatio sulkevat lapaa osuman läpi.
- **Olkavarsien kierto**: erityisesti oikean olkavarren sisäkierto alaswingin loppuosassa.
- **Vartalon kierto**: kun rintakehä kiertyy auki, se kantaa lapaa mukanaan. Jos vartalo pysähtyy, kädet joutuvat kääntämään lavan nopeasti kiinni.

## Kaksi strategiaa

### 1. Kädet kääntävät lavan (käsivetoinen)
Lapa avautuu backswingissä ja suljetaan nopeasti kyynärvarsilla osuman lähellä. Toimii, kun ajoitus on hyvä, mutta lavan sulkeutumisnopeus on suuri ja aikaikkuna pieni.

### 2. Vartalo kantaa lavan (vartalovetoinen)
Lapa pysyy suhteellisen ”kiinni” suhteessa kaareen (vähemmän avautumista backswingissä), ja vartalon kierto vie sen osumaan. Lavan sulkeutumisnopeus on pienempi, ja ajoitusvirhe vaikuttaa suuntaan vähemmän.

**[Asiantuntija]** Monet nykyvalmentajat suosivat jälkimmäistä luotettavuuden vuoksi. Hoganin kompakti, yhtenäinen liike sopii tähän: kädet eivät tee erillistä työtä.

## Lavan sulkeutumisnopeus

Kuinka nopeasti lapa kiertyy osuman ympärillä. Mitä suurempi nopeus, sitä herkemmin pieni ajoitusvirhe muuttaa lavan suuntaa. Mittaavat laitteet (osa kameralaitteista ja anturit) näyttävät tämän, mutta sen voi päätellä myös lähtösuunnan hajonnasta.

## Ote on lähtökohta

- Tarkista ote ennen kuin muutat svingiä.
- **[Asiantuntija]** Jos lapa on toistuvasti auki ilman ilmeistä svingisyytä, hieman vahvempi ote voi ratkaista enemmän kuin svingimuutos.
- Hoganin ote on suhteellisen neutraali tai heikko – hän taisteli koukkua vastaan. Sovita ote omaan lentokuvaasi.

## Mitä EI kannata tehdä

- **Kääntää lapaa tietoisesti osumassa**: liian myöhäistä ja liian nopeaa hallittavaksi.
- **Muuttaa useaa asiaa samaan aikaan**: ote, ranne ja rata yhtä aikaa tekee syyn ja seurauksen erottamisen mahdottomaksi.
- **Korjata kaarretta lavalla**: kaarre kertoo face-to-pathista; lähtösuunta kertoo lavasta.

## Harjoittelun järjestys

1. Ote ja asetelma (tähtäys).
2. Lähtösuunta portin läpi lyhyellä liikkeellä.
3. Lähtösuunta täydellä liikkeellä.
4. Kaarteen hallinta: face-to-path tavoitealueella.
5. Paine ja vaihtelu: eri mailat, eri kohteet.

> **[Asiantuntija]** Luotettava lapa ei ole täydellinen lapa – se on lapa, jonka virhe on pieni ja johdonmukainen.`,
    practice: `- Lähtösuuntaportti 1–2 m pallon edessä (porttileveys ~30–40 cm); kirjaa onnistumiset /10.
- Seuraa lavan suunnan (face angle) keskihajontaa launch monitorista, ei vain keskiarvoa.
- Kokeile otteen pientä säätöä vain, jos face-to-path on johdonmukaisesti samaan suuntaan.
- Hoganin kompakti liike + portti on hyvä talviharjoitus lavan hallintaan.`,
    evidence: 'asiantuntija',
    sources: [
      { ...TRACKMAN_U, note: 'Lähtösuunnan riippuvuus lavasta.' },
      { ...HOGAN_1957, note: 'Ote ja kädet yhtenä yksikkönä.' },
      { ...JORGENSEN, note: 'Lavan kiertyminen ja ajoitus.' },
    ],
    related: ['pallon-lentolait', 'kasivarsien-anatomia-terminologia', 'vasen-kasivarsi-osumassa', 'hogan-myytit-ja-tulkinnat'],
    drills: ['start-line-gate', 'curve-control', 'two-hand-unit', 'hogan-mini-ball', 'driver-start-line', 'forearm-pro-sup'],
    keywords: ['lapa', 'face', 'face control', 'ote', 'vahva ote', 'heikko ote', 'lavan sulkeutuminen', 'supinaatio', 'pronaatio', 'lähtösuunta'],
  },

  // 16 -----------------------------------------------------------------------
  {
    id: 'lentokaaret-ja-tuuli',
    title: 'Lentokaarten hallinta ja tuulessa pelaaminen',
    category: 'pallon-lento',
    summary: `Lentokaaren korkeutta säädetään pallon paikalla, varren kallistuksella, mailavalinnalla ja loppuasennon korkeudella. Tuulessa tärkeintä on pienentää spiniä ja hyväksyä lyhyempi matka – ei lyödä kovempaa.`,
    body: `## Lentokaaren korkeuden säätimet

### Matalampi lento
- Pallo 1–2 pallon leveyttä taaempana.
- Kädet hieman edempänä → enemmän varren kallistusta → pienempi dynaaminen loft.
- Isompi maila (esim. 6-rauta 7-raudan sijaan) ja lyhyempi, rauhallisempi svingi.
- Matala ja lyhyt loppuasento.
- **[Asiantuntija]** Rauhallisempi svingi = pienempi pallon nopeus = vähemmän spiniä = vähemmän nousua.

### Korkeampi lento
- Pallo hieman edempänä.
- Vähemmän varren kallistusta, korkea loppuasento.
- Pienempi maila täydellä svingillä.

### Kolmen ikkunan malli
**[Asiantuntija]** Harjoittele samalla mailalla kolme korkeutta: matala, normaali, korkea. Tavoite on, että kukin lentää johdonmukaisesti omaan korkeusikkunaansa (launch-monitorissa: lähtökulma ja korkein kohta).

## Tuulen vaikutus

### Vastatuuli
- Vastatuuli lisää pallon suhteellista nopeutta ilmaan nähden → nostovoima ja ilmanvastus kasvavat → pallo nousee jyrkemmin ja jää lyhyeksi.
- Spin voimistaa vastatuulen vaikutusta: korkealla spinillä pallo ”kiipeää” ja putoaa.
- **[Asiantuntija]** Nyrkkisääntö: vastatuuli lyhentää noin 1 % jokaista tuulen mph:ta kohti, myötätuuli pidentää noin puolet siitä. Luvut ovat suuntaa-antavia.

### Myötätuuli
- Pienentää nostovoimaa ja ilmanvastusta → pallo lentää matalammin ja pidemmälle, mutta pysähtyy huonommin viheriölle.
- Korkea lyönti hyötyy myötätuulesta enemmän.

### Sivutuuli
- **Mukana ratsastaminen**: annetaan tuulen kuljettaa palloa, tähtäys ylätuuleen.
- **Pitäminen**: lyödään kaari tuulta vastaan (esim. vasemmalta tulevaan tuuleen draw). Vaatii luotettavan kaaren.
- **[Asiantuntija]** Amatöörille ratsastaminen on yleensä varmempi vaihtoehto.

### ”Swing easy when it’s breezy”
Kovemmin lyöminen tuulessa lisää spiniä ja korostaa tuulen vaikutusta. Isompi maila ja hallittu svingi tuottavat pienemmän spinin ja ennustettavamman lennon.

## Muut olosuhteet

- **Kylmä**: kylmä ilma on tiheämpää ja kylmä pallo joustaa huonommin → lyönnit lyhenevät. Suomen keväällä ja syksyllä ero kesään voi olla useita metrejä pitkillä lyönneillä.
- **Kosteus**: vaikutus ilman tiheyteen on pieni; märkä ruoho ja märkä pallo vaikuttavat enemmän.
- **Korkeus**: Suomessa käytännössä merkityksetön.

## Strateginen näkökulma

- Tuulessa valitse kohde, jossa hajonta mahtuu turvallisesti.
- Matala lyönti on hyödyllisin taito tuulisilla kentillä (esim. rannikkokentät).`,
    practice: `- Lisää viikkoon yksi trajectory-windows-sessio: 3 korkeutta × 5 lyöntiä 7-raudalla.
- Seuraa lähtökulmaa ja korkeinta kohtaa (apex); tavoitteena selvästi erottuvat ikkunat.
- Kesällä harjoittele tuulessa tietoisesti: valitse sama kohde vasta- ja myötätuuleen ja kirjaa matkaerot.
- Simulaattorissa voi asettaa tuulen – käytä sitä mailavalinnan harjoitteluun.`,
    evidence: 'asiantuntija',
    sources: [
      { ...JORGENSEN, note: 'Aerodynamiikka: nostovoima ja ilmanvastus.' },
      { ...TRACKMAN_U, note: 'Lähtökulma, spin ja tuulen vaikutus.' },
      { ...COCHRAN_STOBBS, note: 'Pallon aerodynamiikka.' },
    ],
    related: ['pallon-lentolait', 'epatasaiset-alustat', 'golfin-mittarit', 'raudat-vs-draiveri'],
    drills: ['trajectory-windows', 'curve-control', 'start-line-gate', 'course-strategy-plan'],
    keywords: ['lentokaari', 'trajectory', 'matala lyönti', 'tuuli', 'vastatuuli', 'myötätuuli', 'sivutuuli', 'spin', 'kylmä', 'stinger'],
  },

  // 17 -----------------------------------------------------------------------
  {
    id: 'epatasaiset-alustat',
    title: 'Epätasaiset alustat ja hankalat paikat',
    category: 'osuma',
    summary: `Kalteva alusta muuttaa kaaren pohjaa, tasapainoa ja lavan suuntaa. Perussääntö: sopeuta asento rinteeseen, lyhennä svingiä ja tähtää ennakoiden pallon luontaista lentosuuntaa.`,
    body: `## Pallo jalkojen yläpuolella

- **Vaikutus**: maila on tasaisempi, lapa osoittaa vasemmalle (lie-efekti) → pallo lähtee ja kaartuu vasemmalle. Vaikutus kasvaa loftin myötä.
- **Asetelma**: ota lyhyemmältä varresta, seiso pystymmässä, paino hieman päkiöillä.
- **Tähtäys**: oikealle kohteesta.
- **Svingi**: litteämpi luonnostaan; älä taistele sitä vastaan.

## Pallo jalkojen alapuolella

- **Vaikutus**: lapa osoittaa oikealle, ja tasapaino kallistuu eteen → pallo lähtee ja kaartuu oikealle.
- **Asetelma**: enemmän polvien koukkua, leveämpi asento, paino kantapäille, ota varren päästä.
- **Tähtäys**: vasemmalle kohteesta.
- **Svingi**: lyhyempi, pysy alhaalla läpi osuman.

## Ylämäki (etujalka korkeammalla)

- **Vaikutus**: dynaaminen loft kasvaa → pallo lentää korkeammalle ja lyhyemmäksi; usein vasemmalle.
- **Asetelma**: hartiat rinteen suuntaisesti, paino enemmän takajalalla, pallo hieman edempänä.
- **Mailavalinta**: 1–2 mailaa isompi.

## Alamäki (etujalka alempana)

- **Vaikutus**: loft pienenee → matalampi lento, usein oikealle.
- **Asetelma**: hartiat rinteen suuntaisesti, paino etujalalla, pallo taaempana.
- **Svingi**: seuraa rinnettä alas osuman jälkeen. Kaaren pohja siirtyy eteenpäin.
- **Mailavalinta**: pienempi maila, koska pallo lentää matalammin ja rullaa.

## Hankalat paikat

### Raffi
- **Kevyt raffi**: ruoho pallon ja lavan välissä → vähemmän spiniä, ”flier”, pallo voi lentää pidemmälle ja rullata.
- **Syvä raffi**: ruoho kietoutuu kaulaan ja sulkee lapaa → valitse enemmän loftia, jyrkempi osuma, tavoitteena päästä takaisin väylälle.

### Väyläbunkkeri
- Ota varresta lyhyemmältä, jalat kevyesti hiekkaan, pallo hieman taaempana.
- Pallo ensin, mieluummin ohut kuin paksu. Valitse maila, jonka loft riittää reunan yli.

### Kova alusta ja paljas maa
- Bounce kimpoaa → pallo keskiasennosta tai hieman takaa, vähemmän loftia, tavoite pallo ensin.

### Turvekuoppa
- Pallo taaempana, jyrkempi osuma, matalampi lentokaari ja enemmän rullaa.

### Märkä tai keväinen kenttä
- Suomen keväällä maa voi olla pehmeä ja epätasainen. Paksun osuman riski kasvaa → pallo ensin, tarvittaessa pallo hieman taaempana.

## Yleisperiaatteet

- **Tasapaino ensin**: jos tasapaino ei säily harjoitussvingissä, lyhennä svingiä.
- **Harjoitussvingi**: katso, missä maila koskettaa maata – se kertoo kaaren pohjan.
- **Varman pelin valinta**: hankalasta paikasta tavoite on seuraavan lyönnin hyvä paikka, ei sankarilyönti. **[Asiantuntija]** Strokes gained -ajattelussa vaikean paikan riskit kannattaa arvioida koko reiän kannalta (Broadie 2014).`,
    practice: `- Simulaattorissa kaltevia alustoja ei voi harjoitella aidosti; kevät- ja kesäkauden kenttäharjoittelussa varaa aikaa rinteille.
- Harjoituskierroksella pudota pallo tarkoituksella rinteeseen ja raffiin.
- Harjoitussvingi ennen jokaista rinnelyöntiä: mihin maila osuu maahan?
- Kirjaa kierroksilta, mistä alustoista tulee eniten lyöntimenetyksiä.`,
    evidence: 'asiantuntija',
    sources: [
      { ...JORGENSEN, note: 'Lie-kulman ja loftin vaikutus suuntaan.' },
      { ...BROADIE, note: 'Riskien arviointi strokes gained -ajattelulla.' },
      { ...TRACKMAN_U, note: 'Dynaaminen loft ja lähtökulma.' },
    ],
    related: ['lentokaaret-ja-tuuli', 'golfmailan-toiminta', 'raudat-vs-draiveri', 'osuman-mekaniikka'],
    drills: ['worst-ball-game', 'course-strategy-plan', 'strike-location-ladder', 'trajectory-windows'],
    keywords: ['rinne', 'ylämäki', 'alamäki', 'pallo jalkojen yläpuolella', 'pallo jalkojen alapuolella', 'raffi', 'flier', 'väyläbunkkeri', 'turvekuoppa', 'epätasainen alusta'],
  },

  // 18 -----------------------------------------------------------------------
  {
    id: 'golfin-mittarit',
    title: 'Golfin mittarit selitettyinä – ja mitä seurata kehitysvaiheessa',
    category: 'mittarit',
    summary: `Launch monitor tuottaa kymmeniä lukuja, mutta kehitysvaiheessa olennaisia on muutama: osumakohta ja smash factor, lähtösuunta, face-to-path, mailanpään nopeus ja carryn hajonta. Seuraa keskiarvoja ja hajontaa, älä yksittäisiä lyöntejä.`,
    body: `## Mailadata

- **Club speed** (mailanpään nopeus): mailanpään nopeus juuri ennen osumaa.
- **Attack angle**: mailanpään pystysuuntainen liikesuunta osumassa (− alas, + ylös).
- **Club path**: mailanpään vaakasuuntainen liikesuunta osumassa (+ sisältä ulos, − ulkoa sisään, oikeakätinen).
- **Face angle**: lavan suunta osumassa suhteessa kohdelinjaan (+ auki/oikealle, − kiinni/vasemmalle).
- **Face to path**: lavan ja radan ero. Määrää kaarteen.
- **Dynamic loft**: lavan pystykulma osumassa.
- **Spin loft**: dynaaminen loft miinus attack angle (3D-yksinkertaistus).
- **Swing plane** (vertical): svingin kaltevuus.
- **Swing direction** (horizontal plane): svingitason suunta vaakatasossa.
- **Low point**: kaaren alin kohta suhteessa palloon (− ennen palloa, + pallon jälkeen).
- **Dynamic lie**: mailan lie-kulma osumassa.
- **Impact location / impact offset / impact height**: osumakohta lavassa.

## Palloadata

- **Ball speed**: pallon nopeus heti osuman jälkeen.
- **Smash factor**: ball speed / club speed.
- **Launch angle**: pallon pystysuora lähtökulma.
- **Launch direction**: pallon vaakasuora lähtösuunta.
- **Spin rate**: pallon kokonaiskierre (rpm).
- **Spin axis**: pyörimisakselin kallistus (kaarteen suunta ja määrä).

## Lentodata

- **Carry**: lentomatka ensimmäiseen maahan osumaan.
- **Total**: carry + vieritys (simulaattorissa arvioitu).
- **Side / Side total**: sivupoikkeama kohdelinjasta.
- **Curve**: kaarteen määrä.
- **Height (apex)**: korkein kohta.
- **Landing angle**: pudotuskulma; jyrkempi = pysähtyy nopeammin.
- **Hang time**: lentoaika.

## Tyypillisiä arvoja (suuntaa-antavia)

- **Draiveri, ~96 mph**: smash 1,45–1,49; lähtökulma noin 12–16°; spin noin 2 200–3 000 rpm; attack angle 0…+5°.
- **7-rauta**: smash 1,30–1,38; attack angle −2…−5°; spin noin 6 000–7 500 rpm; pudotuskulma ≥45° on hyvä.
- **Face to path**: ±2° = hallittu kaari, yli ±5° = selvä slice/koukku.

## Mitä seurata kehitysvaiheessa

Seuraa näitä prioriteettijärjestyksessä:

1. **Osumakohta ja smash factor** – osuma on kaiken perusta.
2. **Lähtösuunta** (launch direction / face angle) – kertoo lavasta.
3. **Face to path ja sen hajonta** – kaarteen johdonmukaisuus.
4. **Club speed** – nopeusharjoittelun seuranta.
5. **Carryn hajonta (keskihajonta)** – mailakohtaiset matkat ja välit.
6. **Attack angle** – erityisesti draiverilla.
7. **Lateral dispersion** (sivuhajonta) – lopullinen mittari draiverille.

## Miten lukea dataa oikein

- **Keskiarvo ja hajonta**: vähintään 10–20 lyöntiä per mailatyyppi. Yksittäinen hyvä lyönti ei kerro mitään.
- **Älä jahtaa ihanneukua**: kun yksi parametri paranee, toinen voi heiketä. Tarkista kokonaisuus (carry, hajonta).
- **Vertaa samoissa olosuhteissa**: sama laite, sama pallo, sama paikka.
- **Rajoita muuttujia**: yksi muutos kerrallaan.

> Kehitysvaiheen kultainen sääntö: **kirjaa tavoitemittari ennen sessiota**. Muuten data ohjaa harjoittelua satunnaisesti.`,
    practice: `- Valitse jokaiseen sessioon 1–2 päämittaria (esim. smash + lähtösuunta) ja kirjaa ne Max Outiin.
- Tee kuukausittain kartoitus: 10 lyöntiä jokaisella mailalla → carry-keskiarvo ja hajonta.
- Draiverin kehitysmittari: smash ≥1,45 ja attack angle ≥0° keskiarvona.
- Älä katso dataa jokaisen lyönnin jälkeen tekniikkasessioissa – katso 5 lyönnin blokin jälkeen.`,
    evidence: 'asiantuntija',
    sources: [
      { ...TRACKMAN_U, note: 'Parametrien määritelmät ja tyypilliset arvot.' },
      { ...BROADIE, note: 'Hajonnan merkitys tulokselle.' },
      { ...JORGENSEN, note: 'Pallon lennon fysiikka.' },
    ],
    related: ['pallon-lentolait', 'osuman-mekaniikka', 'launch-monitorit-simulaattorit', 'mailanpaan-nopeuden-fysiikka'],
    drills: ['speed-baseline-test', 'start-line-gate', 'driver-center-strike', 'wedge-matrix', 'strike-location-ladder'],
    keywords: ['mittarit', 'launch monitor', 'club speed', 'ball speed', 'smash factor', 'launch angle', 'spin rate', 'spin axis', 'carry', 'attack angle', 'club path', 'face angle', 'face to path', 'dispersion'],
  },

  // 19 -----------------------------------------------------------------------
  {
    id: 'valineiden-sovitus',
    title: 'Golfvälineiden sovittamisen perusteet',
    category: 'valineet',
    summary: `Sovitus kannattaa, kun liike on riittävän vakaa, jotta mitatut arvot kuvaavat todellista svingiä. Tärkeimmät asiat ovat draiverin loft ja pää, varren paino ja jäykkyys, rautojen lie ja pituus sekä wedgejen bounce – pallo valitaan lyhyen pelin mukaan.`,
    body: `## Milloin sovitus kannattaa

- **[Asiantuntija]** Sovitus on hyödyllisin, kun svingi on vakiintunut: lyöntien hajonta mittareissa ei ole merkittävästi suurempi kuin välineiden välinen ero.
- Ensimmäisinä vuosina, kun nopeus ja liike muuttuvat nopeasti, perussovitus (pituus, lie, ote) riittää. Täysi sovitus kannattaa tehdä uudelleen, jos mailanpään nopeus muuttuu yli ~5 mph tai liike muuttuu selvästi.
- Käyttäjän tilanteessa (nopeustavoite 105 mph) draiverin sovitus kannattaa tehdä, kun nopeustaso on vakiintunut.

## Draiveri

- **Loft**: tärkein valinta. Tavoite on lähtökulma ja spin, jotka maksimoivat carryn omalla nopeudella ja attack anglella.
- **Pää**: painopisteen sijainti ja MOI. Anteeksiantava pää on amatöörille järkevä.
- **Pituus**: lyhyempi draiveri (esim. 44,5–45") voi parantaa osumakohtaa.
- **Varsi**: paino ja jäykkyys valitaan tempon, nopeuden ja lentokaaren mukaan. **[Tutkimus]** Varren jäykkyyden vaikutus nopeuteen on pieni (MacKenzie & Sprigings 2009); vaikutus näkyy dynaamisessa loftissa ja tuntumassa.

## Rautamailat

- **Lie**: tarkistetaan dynaamisesti (lie-tarra tai pohjateippi + kova alusta, tai launch-monitorin dynaaminen lie).
- **Pituus**: vaikuttaa asentoon ja osumakohtaan.
- **Lofti- ja matkavälit**: tasainen välin jakauma (esim. 10–15 m välit).
- **Pään tyyppi**: anteeksiantava (cavity back) vs. pienempi (blade). Amatöörille anteeksiantavuus yleensä voittaa.

## Wedget

- **Lofti- ja matkavälit**: 4–6° välit.
- **Bounce ja grind**: oman liikkeen ja kenttien alustojen mukaan.

## Putteri

- **Pituus ja lie**: silmät pallon päällä tai hieman sisäpuolella.
- **Loft**: noin 2–4°.
- **Malli**: face-balanced vs. toe hang – oman puttiradan mukaan.

## Ote (grip)

- **Paksuus**: vaikuttaa käsien toimintaan; liian ohut voi lisätä käsien aktiivisuutta.
- **Kunto**: kuluneet otteet lisäävät otteen painetta. Vaihda vuosittain kovassa käytössä.

## Pallo

- **[Asiantuntija]** Valitse pallo ensisijaisesti lyhyen pelin perusteella: spin wedgeillä ja tuntuma putissa. Draiverilla erot ovat pienempiä.
- Käytä yhtä pallomallia harjoittelussa ja pelissä, jotta matkat ja tuntuma ovat johdonmukaisia.
- Uretaanikuoriset pallot antavat enemmän spiniä lyhyissä lyönneissä.

## Sovituksen käytännöt

- Varaa aikaa: 60–90 minuuttia draiverisovitukseen.
- Lämmittele ennen sovitusta.
- Vertaa nykyistä mailaa uusiin samassa sessiossa.
- Arvioi keskiarvot ja hajonta, älä parasta lyöntiä.
- Pyydä nähtäväksi data: carry, hajonta, spin, smash.

> **[Asiantuntija]** Sovitus ei korjaa svingiä, mutta huonosti sovitettu maila voi ylläpitää virhettä – esim. liian pysty lie ja vasen lähtö, tai liian vähän loftia ja alaspäin osuva draiveri.`,
    practice: `- Tee perussovitus (pituus, lie, ote) nyt; täysi draiverisovitus, kun nopeus on vakiintunut.
- Kirjaa mailakohtaiset carry-arvot ennen ja jälkeen sovituksen.
- Valitse yksi pallomalli ja pysy siinä koko kauden.
- Tarkista rautojen lie keväällä ennen kenttäkauden alkua.`,
    evidence: 'asiantuntija',
    sources: [
      { ...MACKENZIE_SHAFT, note: 'Varren jäykkyyden vaikutus.' },
      { ...TRACKMAN_U, note: 'Optimaalinen lähtö ja spin.' },
      { ...RULES_EQUIPMENT, note: 'Välinesäännöt.' },
      { ...JORGENSEN, note: 'Mailan fysiikka.' },
    ],
    related: ['golfmailan-toiminta', 'osuman-mekaniikka', 'launch-monitorit-simulaattorit', 'golfin-mittarit'],
    drills: ['driver-center-strike', 'wedge-matrix', 'speed-baseline-test'],
    keywords: ['sovitus', 'fitting', 'varsi', 'loft', 'lie', 'pituus', 'pallo', 'grip', 'ote', 'draiveri', 'wedge', 'bounce', 'putteri'],
  },

  // 20 -----------------------------------------------------------------------
  {
    id: 'launch-monitorit-simulaattorit',
    title: 'Launch monitorit ja simulaattorit: luotettavuus ja Suomen talvi',
    category: 'mittarit',
    summary: `Doppler-tutka ja kamerapohjaiset laitteet mittaavat eri asioita eri tavoin. Sisällä kamerat ovat yleensä luotettavampia osumahetken mittaamisessa, ulkona tutka mittaa koko lennon. Talviharjoittelussa suurin riski on matto, joka peittää paksut osumat.`,
    body: `## Laitetyypit

### Doppler-tutka
- **Toimintaperiaate**: tutka seuraa pallon ja mailan liikettä Doppler-ilmiön avulla. Mittaa ulkona koko lentoradan.
- **Vahvuudet**: lentodata ulkona (carry, apex, pudotuskulma) mitataan eikä vain lasketa.
- **Heikkoudet sisällä**: lento on lyhyt (pallo osuu verkkoon), joten osa arvoista lasketaan malleilla. Spinin mittaus sisätiloissa voi olla epätarkempaa; osa laitteista suosittelee tarroja pallossa.

### Kamerapohjaiset (fotometriset) laitteet
- **Toimintaperiaate**: suurnopeuskamerat kuvaavat pallon ja mailan osumahetken ympäriltä. Pallon lento lasketaan lähtöarvoista.
- **Vahvuudet sisällä**: tarkka pallon lähtödata (nopeus, kulmat, spin) lyhyessä tilassa. Mailadata usein tarkka, kun mailassa on merkit.
- **Heikkoudet**: lento on aina laskettu, ei mitattu.

### Edullisemmat kuluttajalaitteet
- Monet tutkapohjaiset ja kameralaitteet arvioivat osaa arvoista (esim. spin, face, path) laskennallisesti.
- **[Asiantuntija]** Käyttökelpoisia trendien seurantaan (esim. mailanpään nopeus, pallon nopeus), mutta yksittäiset arvot kuten face-to-path tai spin axis voivat poiketa merkittävästi.

## Luotettavuus käytännössä

- **Sama laite koko ajan**: laitteiden välinen ero voi olla suurempi kuin oma kehitys.
- **Kalibrointi ja sijoitus**: noudata valmistajan ohjetta (etäisyys pallosta, kohdistus).
- **Pallot**: simulaattoripallot tai kuluneet rangepallot antavat eri arvoja kuin pelipallo. Premium-pallo antaa luotettavimmat arvot.
- **Valaistus ja tila**: kameralaitteet tarvitsevat riittävän valon; tutka riittävän lentotilan.
- **Mittaamisen kohinaa**: yksittäinen lyönti on aina epävarma. Katso keskiarvoja.

## Simulaattori ja Suomen talvi

Talvikausi (marras–huhtikuu) tarkoittaa simulaattoreita, golfhalleja ja kotiharjoittelua.

### Hyödyt
- Toistettavat olosuhteet: ei tuulta, sama alusta.
- Välitön palaute: osuma, lapa, rata, nopeus.
- Mahdollisuus keskittyä tekniikkaan ja nopeuteen ilman kenttäpelin painetta.

### Riskit
- **Matto peittää paksut osumat**: maila kimpoaa maton pinnasta, ja paksu osuma voi näyttää hyvältä. Käytä pyyhettä tai tiitä pallon takana tai kalvoa, joka näyttää kosketuskohdan.
- **Ei kaltevia alustoja**: rinne-, raffi- ja bunkkerilyönnit puuttuvat. Ne on harjoiteltava keväällä.
- **Lyhyt peli**: matto ei vastaa nurmea; chipit ja pitchit eivät reagoi samalla tavalla. Puttaaminen matolla on silti hyödyllistä.
- **Palautteen liikakäyttö**: jatkuva data voi ohjata huomion sisäiseen fokukseen ja heikentää siirtovaikutusta kentälle. **[Tutkimus]** Ulkoisen fokuksen ja vähennetyn palautetiheyden tutkimus (esim. Wulf 2013) tukee sitä, että pelkkä tulospalaute ja tavoite ulkona pallossa ovat oppimiselle edullisia.

### Kevään siirtymä
- Ensimmäisillä kenttäkerroilla carry-matkat ovat usein lyhyempiä kuin simulaattorissa (kylmä, märkä alusta, eri pallo).
- Harjoittele ruohoalustalla mahdollisimman pian ja tarkista osumat.

## Käytännön tarkistuslista

- Sama laite, sama pallo, sama sijoitus.
- Paksun osuman tarkistus jokaisessa rautasessiossa.
- Katso data blokeittain (5 lyöntiä) eikä jokaisen lyönnin jälkeen.
- Kirjaa olosuhteet (sisä/ulko, pallo, lämpötila).`,
    practice: `- Talvella: 2–3 simulaattorisessiota viikossa, joista ainakin yksi pelinomainen (sim-scoring-round).
- Paksun osuman testi: tee tai pyyhe 5–10 cm pallon taakse jokaisessa rautasessiossa.
- Vertaa keväällä simulaattorin ja kentän carry-matkoja samoilla mailoilla ja kirjaa erot.
- Älä vertaa eri laitteiden lukuja suoraan keskenään.`,
    evidence: 'asiantuntija',
    sources: [
      { ...TRACKMAN_U, note: 'Tutkamittauksen periaatteet ja parametrit.' },
      { ...WULF_2013, note: 'Ulkoinen fokus ja palautteen määrä.' },
      { ...JORGENSEN, note: 'Pallon lennon laskennalliset mallit.' },
    ],
    related: ['golfin-mittarit', 'osuman-mekaniikka', 'valineiden-sovitus', 'pallon-lentolait'],
    drills: ['sim-scoring-round', 'strike-location-ladder', 'speed-baseline-test', 'start-line-gate'],
    keywords: ['launch monitor', 'simulaattori', 'Doppler', 'tutka', 'kamera', 'fotometrinen', 'talvi', 'golfhalli', 'matto', 'paksu osuma', 'luotettavuus'],
  },
];

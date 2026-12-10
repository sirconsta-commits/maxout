/**
 * Max Out – tietopankki: harjoittelu, motorinen oppiminen, fysiikka, palautuminen,
 * lähipeli, puttaaminen, strategia, henkinen suorituskyky ja mittaaminen.
 *
 * Näyttötasot merkitään tekstiin, kun ne vaihtelevat artikkelin sisällä:
 * [Tutkimus] [Asiantuntija] [Mielikuva] [Hypoteesi].
 */
import type { Article } from './types';

export const KB_TRAINING: Article[] = [
  // ───────────────────────────── MOTORINEN OPPIMINEN ─────────────────────────────
  {
    id: 'ulkoinen-vs-sisainen-fokus',
    title: 'Ulkoinen vs. sisäinen tarkkaavaisuuden fokus',
    category: 'motorinen-oppiminen',
    summary:
      'Kun huomio on liikkeen vaikutuksessa (maila, pallon lento, kohde) eikä kehon osissa, oppiminen ja suoritus ovat yleensä parempia. Tämä on motorisen oppimisen parhaiten toistettuja löydöksiä.',
    body: `## Mitä fokus tarkoittaa

**Sisäinen fokus** tarkoittaa, että huomio on omassa kehossa: "vie lantio auki", "pidä vasen käsi suorana", "kierrä oikeaa olkavartta". **Ulkoinen fokus** tarkoittaa, että huomio on liikkeen vaikutuksessa ympäristöön: mailanpään kaari, pallon lähtösuunta, lentokaaren korkeus, tiin ylittäminen, kohde.

Gabriele Wulf on tutkinut eroa yli 25 vuotta. Golfin pitch-lyönneissä aloittelijat, jotka keskittyivät mailan heilahdukseen (ulkoinen), olivat tarkempia sekä harjoitteluvaiheessa että viivästetyssä retentiotestissä kuin ne, jotka keskittyivät käsivarsien liikkeeseen (sisäinen) [Tutkimus]. Wulf & Su (2007) toistivat tuloksen sekä aloittelijoilla että kokeneilla golfaajilla [Tutkimus].

## Miksi ulkoinen fokus toimii

Wulfin selitys on **constrained action -hypoteesi**: kun ihminen yrittää tietoisesti ohjata nivelten liikettä, hän häiritsee automaattisia säätöprosesseja, jotka hoitavat koordinaation nopeammin ja tarkemmin kuin tietoinen mieli [Tutkimus]. Ulkoinen fokus antaa järjestelmän organisoida itsensä. Myöhempi OPTIMAL-teoria (Wulf & Lewthwaite 2016) lisää, että ulkoinen fokus, myönteiset odotukset ja autonomia (oma valinta) tukevat toisiaan [Tutkimus].

Löydöksiä tarkemmin:

- **Etäisempi ulkoinen fokus** on usein parempi kuin läheinen: "pallon lentokaari" voi toimia paremmin kuin "mailan lapa" [Tutkimus, vaihteleva näyttö].
- Ulkoinen fokus näkyy myös **tehokkaampana lihastyönä** (vähemmän turhaa koaktivaatiota) ja suurempana voimantuottona hyppy- ja heittotehtävissä [Tutkimus].
- Vaikutuskoko vaihtelee, eikä jokainen ulkoinen ohje ole hyvä. Ohje "lyö kovaa" on ulkoinen mutta voi silti hajottaa rytmin.

## Mihin sisäistä fokusta tarvitaan

Sisäinen tieto ei ole kiellettyä. Kun rakennat uutta liikemallia (esim. Hogan-minisvingin kyynärpääyhteys), joudut aluksi ymmärtämään, mitä keho tekee. Järkevä järjestys on:

1. **Ymmärrä** sisäinen malli videolla ja hitaalla toistolla ilman palloa.
2. **Käännä** se ulkoiseksi tai analogiaksi: "mailan varsi osoittaa kohdelinjan suuntaisesti lantion korkeudella", "lyö pallo matalan ikkunan läpi".
3. **Pelaa** vain ulkoisella fokuksella tai kohteella.

> Huomio: pelitilanteessa sisäinen fokus on erityisen haitallinen paineen alla – ks. artikkeli choking-ilmiöstä (henkinen suorituskyky).

## Esimerkkejä käännöksistä

- "Kierrä oikea olkavarsi" → "mailan kärki osoittaa taivaalle lantion korkeudella" [Mielikuva].
- "Pidä kyynärpäät lähellä" → "maila ja rintakehä liikkuvat yhtenä pakettina" [Mielikuva].
- "Vapauta ranteet" → "kuule mailan suhahdus pallon jälkeen, ei ennen" [Mielikuva].
- Käyttäjän hypoteesi C (kahden käden tennislyönti) on jo valmiiksi analogia, joka voi toimia ulkoisen fokuksen tavoin [Hypoteesi].

## Rajoitukset

Suurin osa tutkimuksista on lyhyitä (päiviä, ei kuukausia) ja tehty yksinkertaisilla tehtävillä. Golfin täyssvingin pitkän aikavälin oppimisesta on vähemmän näyttöä. Myös replikaatiokriisin jälkeen osa vaikutuskoista on arvioitu pienemmiksi kuin alkuperäisissä tutkimuksissa. Silti suunta on poikkeuksellisen johdonmukainen.`,
    practice:
      'Kirjoita jokaiselle tekniikkatyölle sisäinen kuvaus (ymmärrys) ja yksi ulkoinen ohje (toteutus). Lyönneillä pallon kanssa käytä vain ulkoista ohjetta: lähtölinja, kaari, ikkuna tai kohde. Jos huomaat ajattelevasi nivelkulmia kesken svingin, palaa pallottomiin toistoihin.',
    evidence: 'tutkimus',
    sources: [
      { title: 'The learning advantages of an external focus of attention in golf', author: 'Wulf G, Lauterbach B, Toole T', year: 1999, type: 'tutkimus', note: 'Research Quarterly for Exercise and Sport 70(2). Pitch-lyönnit, ulkoinen fokus parempi.' },
      { title: 'An external focus of attention enhances golf shot accuracy in beginners and experts', author: 'Wulf G, Su J', year: 2007, type: 'tutkimus', note: 'Research Quarterly for Exercise and Sport 78(4).' },
      { title: 'Attentional focus and motor learning: a review of 15 years', author: 'Wulf G', year: 2013, type: 'tutkimus', note: 'International Review of Sport and Exercise Psychology 6(1).' },
      { title: 'Optimizing performance through intrinsic motivation and attention for learning: The OPTIMAL theory of motor learning', author: 'Wulf G, Lewthwaite R', year: 2016, type: 'tutkimus', note: 'Psychonomic Bulletin & Review 23.' },
    ],
    related: ['implisiittinen-oppiminen-analogiat', 'henkinen-suorituskyky', 'training-vs-trusting', 'palautteen-maara-ja-ajoitus'],
    drills: ['start-line-gate', 'trajectory-windows', 'curve-control', 'hogan-mini-ball'],
    keywords: ['ulkoinen fokus', 'sisäinen fokus', 'Wulf', 'tarkkaavaisuus', 'swing thought', 'lyöntiajatus', 'OPTIMAL'],
  },
  {
    id: 'blokki-vs-satunnainen-harjoittelu',
    title: 'Blokki vs. satunnainen harjoittelu (contextual interference)',
    category: 'motorinen-oppiminen',
    summary:
      'Saman lyönnin toistaminen putkeen näyttää hyvältä harjoituksessa, mutta vaihteleva ja satunnainen järjestys tuottaa usein paremman säilyvyyden ja siirtovaikutuksen. Oikea sekoitus riippuu taitotasosta ja tavoitteesta.',
    body: `## Ilmiö

**Contextual interference (CI)** -vaikutus tarkoittaa, että kun harjoittelet useita taitoja sekoitetussa järjestyksessä, suoritus harjoituksen aikana on heikompi kuin blokkiharjoittelussa, mutta **oppiminen** – mitattuna retentio- ja siirtotesteillä – on usein parempi. Shea & Morgan (1979) osoittivat tämän alun perin laboratoriotehtävällä [Tutkimus].

- **Blokki**: 30 × 7-rauta samaan kohteeseen.
- **Sarjallinen/vaihteleva**: 7-rauta, 9-rauta, draiveri, 7-rauta… ennalta sovitussa järjestyksessä.
- **Satunnainen**: maila, kohde ja lyöntityyppi vaihtuvat joka lyönnillä, kuten kentällä.

## Miksi satunnainen toimii

Kaksi pääselitystä [Tutkimus]:

1. **Elaboraatiohypoteesi**: kun taidot vaihtelevat, aivot vertailevat niitä toisiinsa ja muodostavat rikkaamman muistiedustuksen.
2. **Uudelleenrakentamishypoteesi**: jokainen lyönti vaatii suunnitelman rakentamista uudelleen, koska edellinen "unohtuu" välissä. Juuri tämä uudelleenrakentaminen on se, mitä kentällä tarvitaan – siellä lyöt jokaisen lyönnin ensimmäistä kertaa.

## Rajat ja vivahteet

CI-vaikutus ei ole universaali:

- **Aloittelijat ja uudet liikemallit** hyötyvät usein enemmän matalasta CI:stä alussa. Kun liikemalli on vielä hauras, satunnaisuus voi estää sen muodostumisen kokonaan [Tutkimus, ks. challenge point].
- Porter & Magill (2010) havaitsivat, että **asteittain lisääntyvä** CI (blokki → sarjallinen → satunnainen) toimi paremmin kuin pelkkä blokki tai pelkkä satunnainen, myös golfputtauksessa [Tutkimus].
- Laboratoriotehtävissä vaikutus on selvempi kuin urheilukentällä tehdyissä tutkimuksissa, joissa tulokset ovat vaihtelevampia [Tutkimus].

## Mitä tämä tarkoittaa käytännössä

Ajattele harjoitusta kolmena kerroksena:

### 1. Rakennusvaihe (matala CI)
Uusi tekniikka, esim. Hogan-minisvingi tai kyynärpäähypoteesi. Blokki on tässä perusteltu, mutta lyhyesti: 10–20 toistoa, sitten tauko tai muu tehtävä. Tavoite on liikemallin tunnistaminen, ei tulos.

### 2. Vahvistusvaihe (keskitaso)
Sarjallinen vaihtelu: kolme mailaa tai kolme lentoratakaarta kiertävässä järjestyksessä. Tekniikka-ajatus pysyy samana, mutta konteksti vaihtuu.

### 3. Siirtovaihe (korkea CI)
Jokainen lyönti eri maila/kohde, täysi rutiini, yksi pallo per lyönti. Simulaattorikierros tai "pelaa kenttää rangella" -harjoite.

> Nyrkkisääntö [Asiantuntija]: jos osumasi ovat jo melko johdonmukaisia blokissa mutta kenttä ei vastaa rangea, CI:tä on liian vähän. Jos et saa liikemallia esiin edes blokissa, CI:tä on liian paljon.

## Yleinen virhe

Moni pelaaja mittaa harjoituksen onnistumista sillä, miltä viimeiset 10 palloa näyttivät. Blokkiharjoittelu tuottaa hyvän tunteen ja hyviä lukuja, mutta tunne ei kerro, mitä jää jäljelle seuraavaan päivään. Ks. artikkeli oppiminen vs. suoritus.`,
    practice:
      'Jaa jokainen rangesessio: ~30 % rakennus (blokki, uusi tekniikka), ~30 % vaihteleva (sarjallinen), ~40 % satunnainen täydellä rutiinilla. Talvella simulaattorikierros on luonteva siirtovaihe. Kun tekniikkaa työstetään intensiivisesti, siirrä painoa alkupäähän; kauden lähestyessä loppupäähän.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Contextual interference effects on the acquisition, retention, and transfer of a motor skill', author: 'Shea JB, Morgan RL', year: 1979, type: 'tutkimus', note: 'Journal of Experimental Psychology: Human Learning and Memory 5(2).' },
      { title: 'Systematically increasing contextual interference is beneficial for learning sport skills', author: 'Porter JM, Magill RA', year: 2010, type: 'tutkimus', note: 'Journal of Sports Sciences 28(12). Sisältää golfputtauksen.' },
      { title: 'Motor Control and Learning: A Behavioral Emphasis', author: 'Schmidt RA, Lee TD ym.', type: 'kirja', note: 'Oppikirja; harjoittelun järjestäminen ja CI.' },
    ],
    related: ['challenge-point', 'oppiminen-vs-suoritus', 'training-vs-trusting', 'varianssi-ja-toistettavuus'],
    drills: ['trajectory-windows', 'curve-control', 'wedge-matrix', 'sim-scoring-round', 'worst-ball-game'],
    keywords: ['contextual interference', 'satunnainen harjoittelu', 'blokkiharjoittelu', 'vaihteleva harjoittelu', 'range', 'siirtovaikutus'],
  },
  {
    id: 'challenge-point',
    title: 'Challenge point – sopivan vaikea harjoitus',
    category: 'motorinen-oppiminen',
    summary:
      'Oppiminen on tehokkainta, kun tehtävä on taitotasoon nähden sopivan vaikea: liian helppo ei tuota uutta tietoa, liian vaikea hukuttaa. Vaikeutta säädetään tehtävän, ympäristön ja palautteen kautta.',
    body: `## Malli

Guadagnoli & Lee (2004) esittivät **challenge point -viitekehyksen**: harjoitus on informaatiota. Jokainen lyönti tuottaa tietoa siitä, mikä toimi ja mikä ei. Jos tehtävä on liian helppo, lyönnit eivät tuota uutta tietoa. Jos se on liian vaikea, tietoa tulee liikaa ja sitä ei pysty käsittelemään. Optimaalinen haastepiste on siinä välissä [Tutkimus, teoreettinen malli].

Mallissa erotetaan kaksi vaikeutta:

- **Nimellinen vaikeus**: tehtävän vaikeus sinänsä (esim. 4 m putti vs. 1 m putti, 3-puu vs. wedge).
- **Funktionaalinen vaikeus**: kuinka vaikea tehtävä on *sinulle, näissä olosuhteissa* (taitotaso, väsymys, paine, palautteen määrä).

Kun taito kasvaa, optimaalinen haastepiste siirtyy ylöspäin: kokeneempi tarvitsee vaikeampia tehtäviä, enemmän satunnaisuutta ja vähemmän palautetta.

## Vaikeuden säätönupit (helpompi → vaikeampi)

- **Kohde**: leveä (20 m) → kapea (8 m)
- **Järjestys**: blokki → sarjallinen → satunnainen
- **Palaute**: joka lyönti → harvoin ja viiveellä
- **Paine**: ei seurauksia → pisteet, rangaistus, aloitus alusta
- **Alusta**: tasainen matto → kalteva tai karheikko
- **Liike**: puolisvingi → täysi nopeus

## Käytännön mittari

Valmennuksessa käytetään usein nyrkkisääntöä, että **onnistumisprosentti noin 50–80 %** kertoo sopivasta haasteesta [Asiantuntija]. Tämä ei ole tutkimuksessa vahvistettu raja, mutta se on hyvä työkalu:

- **Yli ~80 %** pitkään → vaikeuta (kavenna kohdetta, lisää satunnaisuutta, vähennä palautetta).
- **Alle ~50 %** → helpota (lyhennä liikettä, levennä kohdetta, palaa blokkiin).

Tämä kytkeytyy suoraan ladder-tyyppisiin harjoitteisiin: kun suoritat tason, siirryt seuraavaan; kun epäonnistut, pysyt tai palaat.

## Haastepiste ja motivaatio

Liian vaikea harjoitus syö motivaatiota ja itseluottamusta, jotka OPTIMAL-teorian mukaan vaikuttavat oppimiseen [Tutkimus]. Siksi on järkevää lopettaa sessio usein tehtävään, jossa onnistuminen on todennäköistä – ei siksi, että se opettaisi eniten, vaan koska se ylläpitää harjoittelun laatua seuraavalla kerralla [Asiantuntija].

## Yleisiä virheitä

- **Jumittuminen mukavuusalueelle**: sama 7-rauta samaan lippuun, 90 % onnistumista, ei kehitystä.
- **Ylivaikeus**: yrittää kenttäpaineen alla uutta tekniikkaa, joka ei vielä toimi edes blokissa.
- **Ei säätöä päivän mukaan**: väsyneenä sama tehtävä on funktionaalisesti vaikeampi. Laske tasoa väsyneenä äläkä tulkitse sitä taantumaksi.`,
    practice:
      'Kirjaa jokaisesta harjoitteesta onnistumisprosentti. Jos olet kahdessa peräkkäisessä sessiossa yli ~80 %:ssa, nosta vaikeutta yhdellä nupilla kerrallaan. Jos olet alle ~50 %:ssa, laske. Älä säädä useaa nuppia yhtä aikaa, muuten et tiedä, mikä vaikutti.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Challenge point: a framework for conceptualizing the effects of various practice conditions in motor learning', author: 'Guadagnoli MA, Lee TD', year: 2004, type: 'tutkimus', note: 'Journal of Motor Behavior 36(2).' },
      { title: 'Optimizing performance through intrinsic motivation and attention for learning: The OPTIMAL theory of motor learning', author: 'Wulf G, Lewthwaite R', year: 2016, type: 'tutkimus', note: 'Psychonomic Bulletin & Review 23.' },
    ],
    related: ['blokki-vs-satunnainen-harjoittelu', 'palautteen-maara-ja-ajoitus', 'oppiminen-vs-suoritus', 'kehityksen-mittaaminen'],
    drills: ['pressure-ladder', 'strike-location-ladder', 'start-line-gate', 'putt-ladder-distance'],
    keywords: ['challenge point', 'Guadagnoli', 'vaikeustaso', 'onnistumisprosentti', 'ladder', 'haaste'],
  },
  {
    id: 'palautteen-maara-ja-ajoitus',
    title: 'Palautteen määrä ja ajoitus – launch monitor oppimisen työkaluna',
    category: 'motorinen-oppiminen',
    summary:
      'Jatkuva ja välitön palaute parantaa suoritusta harjoituksessa mutta voi heikentää oppimista, koska pelaaja alkaa nojata ulkoiseen tietoon omien aistiensa sijaan. Harvempi, viivästetty ja itse pyydetty palaute tukee pysyvää oppimista.',
    body: `## Kaksi palautteen tyyppiä

- **Tulostieto (knowledge of results, KR)**: mitä tapahtui – carry, lähtösuunta, kaarevuus, osumakohta.
- **Suoritustieto (knowledge of performance, KP)**: miten liike tehtiin – video, club path, face-to-path, kehon asennot.

Launch monitor ja simulaattori tuottavat valtavan määrän molempia. Se on vahvuus ja riski.

## Ohjaushypoteesi

Salmoni, Schmidt & Walter (1984) esittivät **guidance-hypoteesin**: palaute ohjaa suoritusta kohti oikeaa, mutta jos sitä annetaan joka toistolla, oppija muuttuu riippuvaiseksi siitä. Kun palaute poistuu (kenttä!), suoritus heikkenee [Tutkimus]. Winstein & Schmidt (1990) näyttivät, että **vähennetty palautetiheys** (esim. 50 % toistoista) tuotti paremman retention kuin 100 % palaute [Tutkimus].

Swinnen ym. (1990) osoittivat lisäksi, että **välitön** palaute (heti liikkeen jälkeen, ennen kuin oppija on ehtinyt arvioida itse) heikensi oppimista verrattuna lyhyesti viivästettyyn palautteeseen [Tutkimus].

## Miksi tämä on golfissa tärkeää

Kentällä sinulla ei ole Trackmania. Ainoa palaute on oma tuntuma ja pallon lento. Jos olet harjoitellut aina katsoen numeroita heti, et ole kehittänyt kykyä **tunnistaa omaa virhettäsi** – ja juuri se kyky mahdollistaa korjaamisen kesken kierroksen.

## Käytännön protokollat

### Arvaa ensin
Ennen kuin katsot näyttöä, sano ääneen (tai kirjaa): osumakohta (kärki/keskellä/kanta), lähtösuunta (vasen/keskellä/oikea), kaari. Vertaa sitten. Tämä kouluttaa sisäistä virheentunnistusta [Tutkimus, ks. Swinnen; käytäntö Asiantuntija].

### Kaistapalaute (bandwidth)
Katso palaute vain, jos lyönti menee hyväksytyn kaistan ulkopuolelle (esim. lähtösuunta yli ±3° tai carry yli ±7 m tavoitteesta). Kaistan sisällä et saa palautetta = "riittävän hyvä". Kaistapalaute vähentää palautteen määrää automaattisesti, kun taito kehittyy [Tutkimus].

### Koostepalaute
Lyö 5 palloa, katso vasta sitten keskiarvo ja hajonta. Tämä vähentää ylikorjaamista yksittäisten lyöntien perusteella [Tutkimus, vaihteleva näyttö].

### Itse valittu palaute
Oppijat, jotka saivat itse päättää, milloin saavat palautetta, oppivat useissa tutkimuksissa paremmin kuin ne, joille palaute annettiin samassa tahdissa ulkoapäin [Tutkimus]. Selityksiä ovat autonomia ja se, että oppija pyytää palautetta yleensä onnistuneen suorituksen jälkeen.

## Video

Video on suoritustietoa ja hyvä työkalu tekniikan rakentamiseen. Mutta: video joka lyönnin jälkeen johtaa helposti sisäiseen fokukseen ja ylianalyysiin. Kuvaa valikoidusti (esim. 1/5 lyönneistä tai vain sarjan alku ja loppu) [Asiantuntija].

> Rakennusvaiheessa enemmän palautetta on perusteltua. Mitä pidemmälle taito kehittyy, sitä vähemmän ja myöhemmin palautetta – sama logiikka kuin challenge point -mallissa.`,
    practice:
      'Simulaattorissa: lyö ensin, arvaa osuma ja lähtösuunta, katso vasta sitten. Käytä kaistapalautetta (katso vain, jos lyönti meni kaistan ulkopuolelle) ja koostepalautetta (5 lyöntiä, sitten yhteenveto). Kuvaa videota vain osasta lyöntejä. Jätä joka sessioon vähintään yksi jakso, jossa näyttö on peitetty.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Knowledge of results and motor learning: a review and critical reappraisal', author: 'Salmoni AW, Schmidt RA, Walter CB', year: 1984, type: 'tutkimus', note: 'Psychological Bulletin 95(3). Guidance-hypoteesi.' },
      { title: 'Reduction of frequency of knowledge of results enhances motor skill learning', author: 'Winstein CJ, Schmidt RA', year: 1990, type: 'tutkimus', note: 'Journal of Experimental Psychology: Learning, Memory, and Cognition 16(4).' },
      { title: 'Information feedback for skill acquisition: Instantaneous knowledge of results degrades learning', author: 'Swinnen SP, Schmidt RA, Nicholson DE, Shapiro DC', year: 1990, type: 'tutkimus', note: 'Journal of Experimental Psychology: Learning, Memory, and Cognition 16(4).' },
      { title: 'Optimizing performance through intrinsic motivation and attention for learning: The OPTIMAL theory of motor learning', author: 'Wulf G, Lewthwaite R', year: 2016, type: 'tutkimus', note: 'Autonomia ja itse valittu palaute.' },
    ],
    related: ['challenge-point', 'ulkoinen-vs-sisainen-fokus', 'oppiminen-vs-suoritus', 'swing-lab-metodologia'],
    drills: ['strike-location-ladder', 'driver-center-strike', 'chip-landing-spot', 'start-line-gate'],
    keywords: ['palaute', 'knowledge of results', 'launch monitor', 'Trackman', 'video', 'kaistapalaute', 'bandwidth', 'guidance'],
  },
  {
    id: 'implisiittinen-oppiminen-analogiat',
    title: 'Implisiittinen oppiminen ja analogiat – miksi vaistonvarainen svingi kestää painetta',
    category: 'motorinen-oppiminen',
    summary:
      'Taito, joka on opittu ilman suurta määrää sanallisia sääntöjä, näyttää kestävän painetta paremmin, koska sitä on vaikeampi "purkaa" tietoisesti. Analogiat ovat tehokas tapa välittää liikemalli ilman sääntöjen tulvaa.',
    body: `## Eksplisiittinen vs. implisiittinen

**Eksplisiittinen oppiminen** = opit sääntöjä, jotka pystyt sanomaan ääneen: "paino 60 % vasemmalle", "kädet pallon edellä", "lantio 45° auki osumassa". **Implisiittinen oppiminen** = taito kehittyy ilman, että kertyy paljon sanallistettavaa tietoa siitä, miten se tehdään.

Rich Masters (1992) opetti golfputtausta kahdelle ryhmälle: toinen sai teknisiä ohjeita, toinen harjoitteli samalla kun teki kuormittavaa toissijaista tehtävää (numeroiden sanominen), joka esti sääntöjen muodostamista. Paineen alla eksplisiittinen ryhmä heikkeni, implisiittinen ryhmä ei – osa jopa parani [Tutkimus].

## Reinvestointi

Mastersin **reinvestointiteoria**: paineen alla ihminen pyrkii varmistamaan suorituksen ottamalla tietoisen kontrollin liikkeestä – "sijoittamalla uudelleen" eksplisiittistä tietoa automaattiseen liikkeeseen. Mitä enemmän sääntöjä on varastossa, sitä enemmän on mitä reinvestoida, ja sitä helpommin automaatio hajoaa [Tutkimus]. Tämä on yhteydessä Beilockin choking-tutkimuksiin (ks. henkinen suorituskyky).

## Analogiaoppiminen

Puhdas implisiittinen oppiminen on käytännössä hidasta. **Analogia** on oikotie: yksi kuva, joka sisältää monta sääntöä. Liao & Masters (2001) opettivat pöytätennistä ohjeella "lyö kuin liikkuisit suorakulmaisen kolmion hypotenuusaa ylöspäin" – ryhmä keräsi vähän eksplisiittisiä sääntöjä ja kesti painetta paremmin kuin sääntöryhmä [Tutkimus].

Golfissa tyypillisiä analogioita:

- "Svingaa kuin heittäisit ämpärillisen vettä kohteeseen" [Mielikuva]
- "Maila on vasara, joka naulaa pallon eteenpäin" [Mielikuva]
- **Hogan-minisvingi**: lyhyt edestakainen liike, jossa kädet ja vartalo liikkuvat yhtenä yksikkönä. Itse harjoite toimii analogiana koko svingin yhtenäisyydelle [Mielikuva/Asiantuntija].
- **Kahden käden tennislyönti** (käyttäjän hypoteesi C): kuva kehon kierrosta, joka vie käsiä ja kiertää käsivarsia luonnollisesti [Hypoteesi].

## Virheetön oppiminen

Maxwell ym. (2001) havaitsivat, että kun puttaus aloitettiin hyvin läheltä ja etäisyyttä kasvatettiin vähitellen (vähän virheitä), oppijat keräsivät vähemmän eksplisiittisiä hypoteeseja ja kestivät kuormitusta paremmin [Tutkimus]. Logiikka: virheet saavat ihmisen etsimään syitä ja muodostamaan sääntöjä.

## Mitä tämä EI tarkoita

- Ei sitä, että tekniikasta ei saisi tietää mitään. Ymmärrys auttaa valitsemaan oikeat harjoitteet ja analysoimaan videota.
- Ei sitä, että tekninen työ olisi turhaa. Se tehdään **harjoitustilassa** (training mode), ja kentällä luotetaan (trusting mode).
- Tutkimukset ovat pääosin lyhyitä ja tehty aloittelijoilla. Kokeneen pelaajan "sääntövaraston" tyhjentäminen ei ole mahdollista; tavoite on, ettei sitä käytetä paineen alla [Asiantuntija].

## Yhteys Hogan-filosofiaan

Käyttäjän svingifilosofia – vähän tietoista kontrollia, maila kiihtyy vapaasti, yhtenäinen liike – on linjassa implisiittisen oppimisen periaatteiden kanssa [Asiantuntija]. Käytännössä: rakenna liike hitaista, yksinkertaisista perusharjoitteista ja tiivistä tekninen tieto yhteen analogiaan per jakso.`,
    practice:
      'Tiivistä jokainen tekniikkatyö yhteen kuvaan tai analogiaan. Rakenna uusi liike pallottomista ja lyhyistä liikkeistä kohti täyttä (vähän virheitä). Kentällä ja painetestissä käytä vain analogiaa tai kohdetta, ei teknisiä sääntöjä.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Knowledge, knerves and know-how: The role of explicit versus implicit knowledge in the breakdown of a complex motor skill under pressure', author: 'Masters RSW', year: 1992, type: 'tutkimus', note: 'British Journal of Psychology 83. Golfputtaus paineen alla.' },
      { title: 'Analogy learning: a means to implicit motor learning', author: 'Liao CM, Masters RSW', year: 2001, type: 'tutkimus', note: 'Journal of Sports Sciences 19(5).' },
      { title: 'The implicit benefit of learning without errors', author: 'Maxwell JP, Masters RSW, Kerr E, Weedon E', year: 2001, type: 'tutkimus', note: 'Quarterly Journal of Experimental Psychology 54A. Golfputtaus.' },
      { title: 'The theory of reinvestment', author: 'Masters RSW, Maxwell JP', year: 2008, type: 'tutkimus', note: 'International Review of Sport and Exercise Psychology 1(2).' },
    ],
    related: ['ulkoinen-vs-sisainen-fokus', 'training-vs-trusting', 'henkinen-suorituskyky', 'oppiminen-vs-suoritus'],
    drills: ['hogan-mini-noclub', 'hogan-mini-club', 'hogan-mini-ball', 'two-hand-unit', 'tennis-two-hand-swing'],
    keywords: ['implisiittinen oppiminen', 'analogia', 'Masters', 'reinvestointi', 'paine', 'virheetön oppiminen', 'Hogan'],
  },
  {
    id: 'oppiminen-vs-suoritus',
    title: 'Oppiminen vs. suoritus – miksi hyvä harjoitus voi tuntua huonolta',
    category: 'motorinen-oppiminen',
    summary:
      'Harjoituksen aikainen suoritus on huono mittari pysyvälle oppimiselle. Oppiminen näkyy vasta viiveellä (retentio) ja uudessa tilanteessa (siirto). Moni tehokas harjoitusmuoto heikentää hetkellistä suoritusta.',
    body: `## Ero

- **Suoritus (performance)**: mitä teet nyt, tässä sessiossa.
- **Oppiminen (learning)**: suhteellisen pysyvä muutos kyvyssä, joka näkyy myöhemmin ja muissa olosuhteissa.

Soderstrom & Bjork (2015) kokosivat laajan katsauksen: oppimista voi tapahtua ilman, että suoritus paranee harjoituksen aikana, ja suoritus voi parantua ilman pysyvää oppimista [Tutkimus]. Robert Bjork kutsuu oppimista hidastavia mutta pysyvyyttä parantavia tekijöitä nimellä **toivottavat vaikeudet** (desirable difficulties).

## Toivottavat vaikeudet golfissa

- Satunnainen harjoittelu (contextual interference) [Tutkimus]
- Vähennetty ja viivästetty palaute [Tutkimus]
- Vaihtelu (eri mailat, kohteet, alustat, lentoradat) [Tutkimus]
- Harjoittelun jakaminen useampaan lyhyempään sessioon massiivisen session sijaan [Tutkimus]
- Itsensä testaaminen (retrieval practice): yksi pallo, täysi rutiini, tulos kirjataan [Tutkimus, yleinen oppimistutkimus; golfiin sovellettuna Asiantuntija]

Kaikki nämä tekevät harjoituksesta **hetkellisesti huonomman näköisen**. Siksi niitä vältetään luonnostaan.

## Väärä mittari, väärät päätökset

Kun harjoituksen onnistumista arvioidaan session viimeisillä lyönneillä:

1. Blokkiharjoittelu näyttää paremmalta → valitaan blokki.
2. Jatkuva palaute näyttää paremmalta → katsotaan numeroita joka lyönnillä.
3. Uusi tekniikka-ajatus näyttää heti hyvältä → hylätään edellinen, vaikka uusi vaikutus voi olla pelkkä uutuusvaikutus.

Kentällä kuitenkin ratkaisee se, mitä on jäljellä huomenna ja paineen alla.

## Miten oppimista mitataan

- **Retentiotesti**: sama tehtävä vähintään 24 h myöhemmin ilman lämmittelyn jälkeistä "uudelleenoppimista". Esim. session alun ensimmäiset 10 lyöntiä (lämmittelyn jälkeen) ennen kuin teet mitään teknistä.
- **Siirtotesti**: eri tilanne – simulaattorikierros, eri maila, paine, kenttä.
- **Toistuvuus**: vähintään 3 erillistä sessiota, joissa tulos pysyy (ks. kehityksen mittaaminen).

## Väsymys ja suoritus

Myös väsymys erottaa suorituksen ja oppimisen. Väsyneenä suoritus heikkenee, mutta oppimista voi silti tapahtua (vaikka liian kova väsymys heikentää laatua) [Tutkimus, vaihteleva]. Tämä on yksi syy, miksi yksittäisen huonon session perusteella ei tehdä johtopäätöksiä.

> Käytännön sääntö [Asiantuntija]: arvioi tekniikkamuutosta aikaisintaan seuraavana päivänä, mieluiten viikon jälkeen, ja aina samalla testillä.

## Tunteen ja todellisuuden ero

Hyvä harjoitus voi tuntua turhauttavalta: osumat hajoavat, kun vaihdat mailaa joka lyönnillä. Tämä turhautuminen ei ole merkki huonosta harjoituksesta. Toisaalta pelkkä vaikeus ei takaa oppimista – liian vaikea on liian vaikea (ks. challenge point).`,
    practice:
      'Aloita jokainen tekniikkasessio lyhyellä retentiotestillä (10 lyöntiä, kirjaa) ennen teknistä työtä. Arvioi muutoksia vain vähintään vuorokauden viiveellä ja samalla testillä. Älä vaihda tekniikka-ajatusta yhden hyvän tai huonon session perusteella.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Learning versus performance: An integrative review', author: 'Soderstrom NC, Bjork RA', year: 2015, type: 'tutkimus', note: 'Perspectives on Psychological Science 10(2).' },
      { title: 'Memory and metamemory considerations in the training of human beings', author: 'Bjork RA', year: 1994, type: 'tutkimus', note: 'Toivottavien vaikeuksien käsite. Teoksessa Metcalfe & Shimamura (toim.), Metacognition.' },
      { title: 'Motor Control and Learning: A Behavioral Emphasis', author: 'Schmidt RA, Lee TD ym.', type: 'kirja', note: 'Retentio- ja siirtotestit.' },
    ],
    related: ['blokki-vs-satunnainen-harjoittelu', 'palautteen-maara-ja-ajoitus', 'kehityksen-mittaaminen', 'swing-lab-metodologia'],
    drills: ['sim-scoring-round', 'pressure-ladder', 'worst-ball-game', 'strike-location-ladder'],
    keywords: ['oppiminen', 'suoritus', 'learning vs performance', 'retentio', 'siirto', 'desirable difficulties', 'toivottavat vaikeudet', 'Bjork'],
  },
  {
    id: 'uni-ja-motorinen-oppiminen',
    title: 'Uni ja motorinen oppiminen',
    category: 'motorinen-oppiminen',
    summary:
      'Uni tukee harjoitellun taidon vakiintumista, vaikka "unen aikaiset lisähyödyt" ovat kiistanalaisempia kuin aiemmin luultiin. Univaje heikentää selvästi sekä oppimista että suoritusta.',
    body: `## Konsolidaatio

Harjoituksen jälkeen motorinen muisti on aluksi hauras. **Konsolidaatio** on prosessi, jossa muisti vakiintuu ja muuttuu häiriönsietoisemmaksi. Osa siitä tapahtuu valveilla ajan kuluessa, osa unen aikana.

Walker ym. (2002) havaitsivat, että sormijaksotehtävässä suoritus parani yön unen jälkeen noin 20 % ilman lisäharjoittelua, mutta ei vastaavan valveillaolon jälkeen [Tutkimus]. Tutkimus käynnisti laajan tutkimuslinjan.

## Kriittinen tarkennus

Myöhemmät tutkimukset ovat kyseenalaistaneet osan "unen aikaisista lisähyödyistä". Rickard ym. (2008) osoittivat, että kun huomioidaan väsymys harjoituksen lopussa ja mittausmenetelmät, unen tuottama *lisäparannus* pieneni tai katosi [Tutkimus]. Nykyinen tulkinta [Asiantuntija]:

- Uni **suojaa ja vakiinnuttaa** opittua – tästä on vahva yksimielisyys.
- Uni **ei välttämättä tuota taitoa tyhjästä**. Se, että seuraavana aamuna lyönti tuntuu paremmalta, voi johtua myös väsymyksen poistumisesta.
- Golfsvingin kaltaisista monimutkaisista kokonaisliikkeistä suora tutkimusnäyttö on vähäistä. Päätelmät tehdään yksinkertaisemmista tehtävistä.

## Univaje

Univajeen haitoista näyttö on selvempää [Tutkimus]:

- Heikompi tarkkaavaisuus, reaktioaika ja päätöksenteko.
- Heikompi tarkkuus taitotehtävissä (useissa lajeissa).
- Suurempi koettu rasitus samalla kuormalla.
- Huonompi palautuminen voimaharjoittelusta ja todennäköisesti suurempi vammariski (havainnointitutkimuksia, ei syy-yhteyttä).

Fullagar ym. (2015) kokoava katsaus: univaje heikentää erityisesti kognitiivisia ja taitosuorituksia, kun taas lyhytkestoiset maksimisuoritukset kestävät sitä paremmin [Tutkimus].

## Mitä tästä seuraa harjoittelulle

### Ajoitus
Uutta tekniikkaa ei kannata opetella väsyneenä myöhään illalla, jos unen laatu kärsii myöhäisestä ruutuajasta tai virkeydestä [Asiantuntija]. Toisaalta harjoittelu iltapäivällä/alkuillalla ennen hyvää unta on täysin järkevää.

### Interferenssi
Kun opettelet kaksi kilpailevaa liikemallia peräkkäin (esim. kaksi eri kyynärpäähypoteesia samana päivänä), jälkimmäinen voi häiritä ensimmäisen vakiintumista [Tutkimus, ristiriitaista]. Swing Labissa: testaa yksi hypoteesi per päivä.

### Päiväunet
Lyhyistä päiväunista on jonkin verran näyttöä motorisen muistin vakiintumisen tukena [Tutkimus, vähäinen]. 20–30 min ei yleensä haittaa yöunta.

> Käytännössä [Asiantuntija]: 7–9 tunnin säännöllinen uni on harjoitusohjelman tehokkain "lisäravinne". Jos joudut valitsemaan myöhäisen lisäsession ja unen välillä, valitse uni.

## Suomalainen talvi

Pimeys siirtää helposti vuorokausirytmiä myöhemmäksi. Aamun kirkas valo (ulkona tai kirkasvalolamppu) ja säännöllinen heräämisaika auttavat pitämään unen laadun hyvänä (ks. palautuminen ja uni).`,
    practice:
      'Pidä heräämisaika samana myös viikonloppuisin. Tee tekniikan uudet asiat päivällä tai alkuillasta, ei juuri ennen nukkumaanmenoa. Testaa Swing Labissa yksi hypoteesi päivässä. Jos uni jää alle 6 tunnin, kevennä päivän tekniikkatyötä ja vältä maksiminopeustreeniä.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Practice with sleep makes perfect: sleep-dependent motor skill learning', author: 'Walker MP, Brakefield T, Morgan A, Hobson JA, Stickgold R', year: 2002, type: 'tutkimus', note: 'Neuron 35(1).' },
      { title: 'Sleep does not enhance motor sequence learning', author: 'Rickard TC, Cai DJ, Rieth CA, Jones J, Ard MC', year: 2008, type: 'tutkimus', note: 'Journal of Experimental Psychology: Learning, Memory, and Cognition 34(4). Kriittinen uudelleenarvio.' },
      { title: 'Sleep and athletic performance: the effects of sleep loss on exercise performance, and physiological and cognitive responses to exercise', author: 'Fullagar HHK ym.', year: 2015, type: 'tutkimus', note: 'Sports Medicine 45(2).' },
    ],
    related: ['palautuminen-ja-uni', 'oppiminen-vs-suoritus', 'swing-lab-metodologia', 'talviharjoittelu-suomessa'],
    drills: ['post-session-recovery'],
    keywords: ['uni', 'konsolidaatio', 'motorinen muisti', 'univaje', 'päiväunet', 'Walker', 'oppiminen'],
  },
  {
    id: 'varianssi-ja-toistettavuus',
    title: 'Varianssi ja toistettavuus – "toistoa ilman toistoa"',
    category: 'motorinen-oppiminen',
    summary:
      'Kukaan ei toista samaa svingiä kahdesti. Hyvä pelaaja ei poista vaihtelua vaan ohjaa sen sinne, missä se ei haittaa lopputulosta, ja säätää liikettä tilanteen mukaan.',
    body: `## Bernsteinin oivallus

Nikolai Bernstein kuvasi jo 1960-luvulla taitavaa liikettä **toistona ilman toistoa**: seppä osuu naulaan joka kerta, mutta käsivarren nivelkulmat vaihtelevat iskusta toiseen. Taito ei ole saman liikkeen kopioimista, vaan saman *ongelman* ratkaisemista yhä uudelleen [Tutkimus/klassinen teoria].

## Kahdenlaista vaihtelua

Liikkeen vaihtelu voidaan jakaa karkeasti kahteen [Tutkimus]:

- **Tulokselle haitallinen vaihtelu**: muutokset, jotka siirtyvät suoraan lavan asentoon osumassa, osumakohtaan tai mailan nopeuteen.
- **Kompensoiva (funktionaalinen) vaihtelu**: nivelet vaihtelevat, mutta ne kompensoivat toisiaan niin, että mailanpään tila osumassa pysyy samana.

Davids ym. (2003) korostavat, että vaihtelu ei ole pelkkää "kohinaa" vaan liikejärjestelmän tapa sopeutua [Tutkimus]. Golfbiomekaniikan tutkimuksissa on havaittu, että taitavilla pelaajilla mailanpään tila osumassa on johdonmukaisempi kuin yksittäiset nivelkulmat svingin aikana [Tutkimus, rajallinen].

## Mitä se tarkoittaa sinulle

### 1. Tavoite ei ole robotti
Jos pyrit tekemään jokaisesta svingistä identtisen nivel nivelestä, vastustat liikejärjestelmän luonnollista toimintaa. Tavoite on **toistettava lopputulos**: osuma keskelle, lähtösuunta kaistalle, nopeus tasolla.

### 2. Mittaa lopputulosta, ei jokaista asentoa
Video on hyödyllinen suurten kuvioiden tunnistamiseen, mutta pienet erot nivelkulmissa ovat normaalia. Huolestu vain, jos kuvio on systemaattinen ja selittää tulosvirhettä.

### 3. Vaihteleva harjoittelu rakentaa sopeutuvuutta
Kentällä jokainen lyönti on eri: kalteva alusta, tuuli, karheikko, adrenaliini. Harjoittelu, jossa vaihtelet tarkoituksella lentorataa, kaarta ja etäisyyttä, opettaa liikejärjestelmää ratkaisemaan ongelmia [Tutkimus, ks. contextual interference; vaihtelevan harjoittelun hypoteesi Schmidt 1975].

### 4. Differentiaalioppiminen – varauksella
Schöllhornin **differentiaalioppiminen** vie ajatuksen äärimmilleen: lisätään tahallaan suurta, "virheellistä" vaihtelua (esim. svingi silmät kiinni, yhdellä jalalla, epätavallisilla otteilla). Joitakin lupaavia tuloksia on, mutta näyttö on ristiriitaista ja tutkimukset pieniä [Hypoteesi/Tutkimus, heikko]. Sopii satunnaiseksi mausteeksi, ei ohjelman runko.

## Hajonta on osa peliä

Myös ammattilaisten lyönneillä on selvä hajonta. Kenttästrategia rakennetaan sen varaan, että hajontaa on (ks. kenttästrategia). Tavoite on **pienentää hajontaa ajan kuluessa** ja **käyttää sitä viisaasti** kentällä – ei odottaa, että se katoaa.

## Hyvä vs. huono vaihtelu harjoituksessa

- **Hyvä**: harkittu vaihtelu tehtävässä (mailat, kohteet, kaaret, alustat) samalla perusliikkeellä.
- **Huono**: jatkuva tekniikka-ajatusten vaihtaminen joka sarjan jälkeen. Tämä ei ole vaihtelevaa harjoittelua vaan suunnan puutetta.

> Mielikuva [Mielikuva]: Hoganin "yhtenäinen paketti" on juuri tapa vähentää vapausasteita, joita pitää hallita. Kun kädet, käsivarret ja vartalo liikkuvat yhtenä yksikkönä, vähemmän osia voi vaihdella toisistaan riippumatta. Tämä on perusteltu valmennuksellinen tulkinta, ei mitattu tosiasia.`,
    practice:
      'Seuraa osumakohtaa, lähtösuuntaa ja nopeutta – ei yksittäisiä nivelkulmia. Lisää jokaiseen viikkoon tarkoituksellista vaihtelua (kaaret, korkeudet, alustat), mutta pidä yksi tekniikka-ajatus koko jakson ajan. Differentiaaliharjoitteita korkeintaan pieni osa sessiosta.',
    evidence: 'tutkimus',
    sources: [
      { title: 'The Co-ordination and Regulation of Movements', author: 'Bernstein N', year: 1967, type: 'kirja', note: 'Toisto ilman toistoa.' },
      { title: 'Movement systems as dynamical systems: the functional role of variability and its implications for sports medicine', author: 'Davids K, Glazier P, Araújo D, Bartlett R', year: 2003, type: 'tutkimus', note: 'Sports Medicine 33(4).' },
      { title: 'A schema theory of discrete motor skill learning', author: 'Schmidt RA', year: 1975, type: 'tutkimus', note: 'Psychological Review 82(4). Vaihtelevan harjoittelun hypoteesi.' },
    ],
    related: ['blokki-vs-satunnainen-harjoittelu', 'kehityksen-mittaaminen', 'kenttastrategia', 'swing-lab-metodologia'],
    drills: ['curve-control', 'trajectory-windows', 'wedge-matrix', 'strike-location-ladder'],
    keywords: ['varianssi', 'vaihtelu', 'toistettavuus', 'Bernstein', 'hajonta', 'differentiaalioppiminen', 'konsistenssi'],
  },
  {
    id: 'training-vs-trusting',
    title: 'Kaksi tilaa: harjoitustila ja luottamustila (training vs. trusting)',
    category: 'motorinen-oppiminen',
    summary:
      'Tekniikan rakentaminen ja golfin pelaaminen vaativat eri mielentilan. Harjoitustilassa analysoidaan ja muutetaan, luottamustilassa annetaan opitun toimia. Molempia pitää harjoitella, ja raja pitää tehdä näkyväksi.',
    body: `## Kaksi tilaa

**Harjoitustila (training mode)**: tietoinen, analyyttinen, korjaava. Tarkastelet videota, kokeilet tekniikka-ajatusta, toistat liikettä hitaasti, hyväksyt huonot tulokset osana prosessia.

**Luottamustila (trusting mode)**: automaattinen, kohteeseen keskittyvä, ei-arvioiva svingin aikana. Valitset lyönnin, sitoudut siihen ja annat liikkeen tapahtua.

Moore & Stevenson (1991) kuvasivat urheilun "luottamusta" juuri näin: tietoisen kontrollin vapauttamisena automaattiselle taidolle [Tutkimus, käsitteellinen]. Bob Rotella ja Pia Nilsson & Lynn Marriott (Vision54) ovat tehneet ajatuksesta golfvalmennuksen arkea: Nilssonin ja Marriottin **"think box / play box"** -malli erottaa päätöksenteon alueen ja lyönnin alueen fyysisesti [Asiantuntija].

## Miksi tila pitää vaihtaa

Tutkimus tukee jakoa monesta suunnasta:

- **Ulkoinen fokus** toimii suorituksessa paremmin kuin sisäinen [Tutkimus].
- **Eksplisiittinen monitorointi** heikentää taitavien pelaajien suoritusta paineen alla [Tutkimus, Beilock].
- **Reinvestointi** – tietoisen säännön tuominen automaattiseen liikkeeseen – liittyy suorituksen romahtamiseen [Tutkimus, Masters].

Kentällä harjoitustila tuottaa tyypillisesti "paralysis by analysis" -ilmiön: liikaa ajatuksia, kireys, hidas tahti.

## Siirtovaikutus kentälle

Ranget ja simulaattorit ovat erinomaisia tekniikan rakentamiseen, mutta siirtovaikutus kentälle ei ole automaattinen. Syitä [Asiantuntija]:

- Rangella lyöt samasta kohdasta, tasaiselta, usein samalla mailalla.
- Ei seurauksia: huono lyönti korjataan heti seuraavalla pallolla.
- Ei rutiinia, ei odottelua, ei tunnelatausta.
- Tekniikka-ajatus on päällä koko ajan.

Siirtoa parannetaan harjoittelemalla **luottamustilaa harjoituksessa**:

### Raja näkyväksi
Käytä fyysistä merkkiä: harjoitustilassa ollaan matolla A, luottamustilassa matolla B. Tai: harjoitustila ennen päätöstä, rutiinin alettua vain kohde.

### Jaa sessio
Esim. 60 % harjoitustila (tekniikka) → 40 % luottamustila (yksi pallo per lyönti, täysi rutiini, tulos kirjataan, ei korjauksia kesken). Kun kausi lähestyy, osuus kääntyy.

### Ei korjata kesken luottamustilan
Jos luottamusjaksolla tulee huono lyönti, kirjaa se ja jatka. Korjaukset vasta seuraavalla harjoitusjaksolla.

## Kentällä

- Kierroksella ollaan luottamustilassa. Tekninen ajatus korkeintaan yksi, mieluiten tuntuma tai kohde.
- Jos svingi hajoaa kesken kierroksen: yksinkertaista (lyhyempi svingi, varmempi maila), älä aloita korjausprojektia [Asiantuntija].
- Harjoituskierros voi sisältää tarkoituksellisia harjoitustilan osuuksia (esim. lisäpallo tietystä tilanteesta), mutta erota ne selvästi pelilyönneistä.

> Käyttäjän hypoteesit (C, D, E) ovat harjoitustilan työkaluja. Kentällä niistä jää jäljelle korkeintaan yksi mielikuva – esim. "kahden käden tennislyönti" – ei kyynärpään asentojen tarkkailu [Hypoteesi].`,
    practice:
      'Jaa jokainen rangesessio selvästi kahteen osaan ja kirjaa luottamusjakson tulokset erikseen. Valitse fyysinen raja (tee, sauva, maton reuna), jonka ylitettyäsi ajattelet vain kohdetta. Kentällä: ei teknisiä korjauksia kesken kierroksen, vain yksinkertaistus.',
    evidence: 'asiantuntija',
    sources: [
      { title: 'Understanding trust in the performance of complex automatic sport skills', author: 'Moore WE, Stevenson JR', year: 1991, type: 'tutkimus', note: 'The Sport Psychologist 5(3).' },
      { title: 'Every Shot Must Have a Purpose', author: 'Nilsson P, Marriott L', year: 2005, type: 'kirja', note: 'Think box / play box -malli.' },
      { title: 'Golf Is Not a Game of Perfect', author: 'Rotella B', year: 1995, type: 'kirja', note: 'Luottamus ja harjoittelun ja pelaamisen ero.' },
      { title: 'On the fragility of skilled performance: What governs choking under pressure?', author: 'Beilock SL, Carr TH', year: 2001, type: 'tutkimus', note: 'Journal of Experimental Psychology: General 130(4).' },
    ],
    related: ['ulkoinen-vs-sisainen-fokus', 'implisiittinen-oppiminen-analogiat', 'henkinen-suorituskyky', 'blokki-vs-satunnainen-harjoittelu'],
    drills: ['pre-shot-routine', 'post-shot-routine', 'sim-scoring-round', 'course-strategy-plan', 'pressure-ladder'],
    keywords: ['training mode', 'trusting mode', 'harjoitustila', 'luottamustila', 'siirtovaikutus', 'range vs kenttä', 'think box', 'play box'],
  },
  // ───────────────────────────── JAKSOTUS JA KUORMITUS ─────────────────────────────
  {
    id: 'jaksotus-golfissa',
    title: 'Harjoittelun jaksotus golfissa',
    category: 'jaksotus',
    summary:
      'Jaksotus jakaa vuoden makro-, meso- ja mikrojaksoihin, jotta voima, nopeus, tekniikka ja pelaaminen kehittyvät oikeassa järjestyksessä ja palautuminen ehtii mukaan. 25–30 tunnin viikkobudjetti on katto, ei vaatimus.',
    body: `## Kolme tasoa

- **Makrojakso**: koko vuosi tai kausi. Suomessa luonteva jako: talvijakso (marras–huhtikuu) ja pelikausi (touko–lokakuu).
- **Mesojakso**: 3–6 viikon kokonaisuus, jolla on yksi pääpaino (esim. maksimivoima, nopeus, tekniikan siirto).
- **Mikrojakso**: yleensä viikko – mitä tehdään minäkin päivänä.

Jaksotuksen tutkimuspohja tulee pääosin voima- ja kestävyyslajeista; golfista suoraan jaksotusmalleja vertailevaa tutkimusta on vähän [Asiantuntija]. Periaatteet – progressiivinen kuormitus, vaihtelu, palautuminen – ovat silti yleispäteviä [Tutkimus].

## 16 viikon talvijakso – esimerkkirakenne

Yksi toimiva malli on neljä nelinkertaista mesojaksoa, joissa 3 viikkoa kuormitusta + 1 kevyt/testiviikko [Asiantuntija]:

### Viikot 1–4: Perusta
- Fysiikka: liikkuvuus, perusvoima (kohtalaiset kuormat, 8–12 toistoa, RIR 2–3), olkapään ja ranteen kapasiteetti.
- Tekniikka: liikemallin rakentaminen (Hogan-minisvingit, puolisvingi), paljon pallotonta työtä.
- Viikko 4: kevyt + lähtötestit (nopeus, liikkuvuus, voima, peruslyöntitestit).

### Viikot 5–8: Voima ja tekniikan laajennus
- Fysiikka: raskaampi voima (4–6 toistoa, RIR 1–3), heittojen aloitus.
- Tekniikka: ¾-svingi → täysi svingi, vaihtelevaa harjoittelua lisää.
- Viikko 8: kevyt + välitestit.

### Viikot 9–12: Teho ja nopeus
- Fysiikka: voimaa ylläpitävästi, räjähtävät liikkeet, kuntopalloheitot, hypyt, nopeussessiot 2–3×/vko.
- Tekniikka: täysi nopeus hallitusti, draiveri, lentoratojen hallinta.
- Viikko 12: kevyt + nopeustesti.

### Viikot 13–16: Siirto ja pelillistäminen
- Fysiikka: ylläpito (lyhyet, laadukkaat sessiot), nopeus säilyy.
- Tekniikka: satunnainen harjoittelu, simulaattorikierrokset, paineharjoitteet, lähipeli ja puttaus kasvavat.
- Viikko 16: kevyt + kauden avaustestit.

## Kevyet viikot

Kevyellä viikolla volyymi (tunnit, pallot, sarjat) laskee noin 30–50 %, mutta intensiteetti voi säilyä [Asiantuntija; tapering-tutkimuksen periaate]. Tarkoitus on päästää kertynyt väsymys pois, jotta kehitys tulee näkyviin – ja testit ovat vertailukelpoisia.

## Testiviikot

Testit tehdään aina samalla protokollalla, samaan aikaan päivästä, samalla lämmittelyllä. Testiviikon tulos kertoo jakson vaikutuksen; yksittäinen harjoituspäivä ei (ks. kehityksen mittaaminen).

## Pelikausi: ylläpito

Kesällä kenttä vie aikaa ja palautumista. Voimaa ja nopeutta voidaan **ylläpitää** selvästi pienemmällä volyymilla kuin niiden kehittämiseen tarvitaan – esim. 1–2 lyhyttä voimasessiota viikossa, intensiteetti säilyttäen [Tutkimus, yleinen voimaharjoittelu; golfiin sovellettuna Asiantuntija].

## Huippuunnus kilpailuun

Tärkeää kilpailua edeltävät 7–14 päivää: volyymia vähennetään noin 40–60 %, intensiteetti (nopeus, laatu) säilyy, uusia asioita ei aloiteta. Bosquet ym. (2007) meta-analyysi tukee tätä mallia muissa lajeissa [Tutkimus, ei golfspesifi].

## Aikabudjetti 25–30 h: katto, ei vaatimus

Viikkobudjetti kertoo, mitä **voi** käyttää – ei mitä **pitää**. Syyt:

- Taitoharjoittelun hyöty ei kasva lineaarisesti tunneilla; laatu ja tarkkaavaisuus laskevat väsyessä [Asiantuntija].
- Rasitusvammat (ranne, kyynärpää, alaselkä) liittyvät erityisesti lyöntimäärien nopeisiin nousuihin [Asiantuntija/Tutkimus, havainnoiva].
- Palautuminen on osa harjoittelua, ei sen puute.

> **Älä lisää määrää motivaation perusteella.** Hyvänä päivänä tekee mieli tehdä enemmän, ja juuri silloin syntyvät kuormituspiikit. Motivaatio on syy tehdä suunniteltu harjoitus laadukkaasti, ei syy kasvattaa sitä. Jos haluat tehdä enemmän, tee lisää kevyitä asioita: puttausta, liikkuvuutta, videoanalyysiä, kävelyä.`,
    practice:
      'Suunnittele talvi neljäksi 4 viikon jaksoksi (3 + 1 kevyt/testi). Pidä viikkotunnit ja pallomäärät kirjattuina. Älä nosta viikkomäärää hyvän päivän innostuksesta; lisää sen sijaan kevyttä työtä. Kesällä fysiikka ylläpitävästi, ennen pääkilpailua 1–2 viikon kevennys.',
    evidence: 'asiantuntija',
    sources: [
      { title: 'New horizons for the methodology and physiology of training periodization', author: 'Issurin VB', year: 2010, type: 'tutkimus', note: 'Sports Medicine 40(3).' },
      { title: 'Periodization: Theory and Methodology of Training', author: 'Bompa TO, Haff GG', year: 2009, type: 'kirja' },
      { title: 'Effects of tapering on performance: a meta-analysis', author: 'Bosquet L, Montpetit J, Arvisais D, Mujika I', year: 2007, type: 'tutkimus', note: 'Medicine & Science in Sports & Exercise 39(8).' },
    ],
    related: ['kuormituksen-hallinta', 'voimaharjoittelu-golfaajalle', 'nopeusharjoittelu-tutkimus', 'talviharjoittelu-suomessa', 'kehityksen-mittaaminen'],
    drills: ['speed-baseline-test', 'trap-bar-deadlift', 'bulgarian-split-squat', 'medball-rotational-throw', 'sim-scoring-round'],
    keywords: ['jaksotus', 'periodisaatio', 'makrojakso', 'mesojakso', 'mikrojakso', 'kevyt viikko', 'testiviikko', 'huippuunnus', 'tapering', 'talvijakso'],
  },
  {
    id: 'kuormituksen-hallinta',
    title: 'Kuormituksen hallinta: session-RPE, akuutti/krooninen-suhde ja monotonia',
    category: 'jaksotus',
    summary:
      'Session-RPE × minuutit on yksinkertainen ja tutkittu tapa seurata kokonaiskuormaa. Akuutti/krooninen-suhde on laajasti käytetty mutta metodologisesti kritisoitu; sitä ei pidä käyttää vammaennusteena.',
    body: `## Session-RPE (Foster)

Carl Fosterin menetelmä: noin 30 minuuttia session jälkeen arvioi koko session rasittavuus asteikolla 0–10 (CR-10) ja kerro se session kestolla minuutteina [Tutkimus].

- Esim. 60 min rangesessio, RPE 3 → 180 yksikköä (AU).
- 50 min voimatreeni, RPE 7 → 350 AU.

Menetelmä on validoitu useissa lajeissa sykepohjaisia mittareita vastaan ja toimii myös voimaharjoittelussa [Tutkimus]. Golfissa se on hyödyllinen, koska se yhdistää eri harjoitusmuodot (kenttä, range, sali, nopeus) yhteen lukuun.

> Golfissa kannattaa seurata session-RPE:n rinnalla **pallomäärää** ja **täysiä svingejä**, koska ranteen, kyynärpään ja selän kuormitus ei näy kokonaisrasituksessa [Asiantuntija].

## Viikkokuorma, monotonia ja strain

Foster (1998) esitti lisäksi:

- **Viikkokuorma** = päivittäisten kuormien summa.
- **Monotonia** = päivittäisen kuorman keskiarvo / keskihajonta. Korkea monotonia (> ~2) tarkoittaa, että päivät ovat liian samanlaisia – ei kevyitä päiviä.
- **Strain** = viikkokuorma × monotonia.

Fosterin havainnoissa sairastumiset ja "huonot päivät" kasautuivat jaksoihin, joissa sekä kuorma että monotonia olivat korkeita [Tutkimus, havainnoiva]. Käytännön viesti: **vaihtele kovia ja kevyitä päiviä**.

## Akuutti/krooninen-suhde (ACWR) ja sen kritiikki

ACWR vertaa viimeisen viikon kuormaa (akuutti) viimeisten ~4 viikon keskiarvoon (krooninen). Gabbett (2016) popularisoi ajatuksen "sweet spotista" (~0,8–1,3) ja riskistä, kun suhde ylittää ~1,5 [Tutkimus, havainnoiva].

Impellizzeri ym. (2020) ja muut ovat esittäneet vakavaa kritiikkiä [Tutkimus]:

- **Matemaattinen kytkentä**: akuutti viikko sisältyy krooniseen keskiarvoon, mikä tuottaa näennäisiä korrelaatioita.
- **Suhdeluku** ei kerro absoluuttista kuormaa: 100/100 ja 1000/1000 ovat molemmat 1,0.
- Ennustekyky yksittäisen urheilijan vammalle on heikko, eikä syy-yhteyttä ole osoitettu.
- Raja-arvot vaihtelevat tutkimuksittain ja lajeittain.

Johtopäätös: ACWR:ää ei tule käyttää vammariskin laskurina. Sen taustalla oleva **järkevä periaate** on kuitenkin edelleen pätevä: vältä äkillisiä, suuria kuorman nousuja ja rakenna kapasiteettia vähitellen [Asiantuntija].

## Käytännön kuormamittaristo

1. **Session-RPE × min** joka harjoituksesta.
2. **Pallomäärä** ja **täysien svingien määrä** päivittäin.
3. **Nopeussessiot** (maksimisvingit) erikseen.
4. **Subjektiivinen vointi** aamulla: uni, lihasarkuus, energia, mieliala, kipu (1–5). Saw ym. (2016) totesivat subjektiivisten mittareiden reagoivan kuormaan usein herkemmin kuin monet objektiiviset mittarit [Tutkimus].

### Nyrkkisäännöt [Asiantuntija]
- Viikkokuorman nousu enintään noin 10–20 % edellisestä, ellei edellinen ollut kevyt viikko. (Tarkka prosentti ei ole tutkimuksella vahvistettu.)
- Vähintään 1–2 selvästi kevyttä päivää viikossa.
- Pallomäärän nousu vähitellen talven alussa ja kauden alussa.
- Jos aamuvointi on huono kahtena päivänä peräkkäin, kevennä.

## Golfin erityispiirre

Golfin kokonaisrasitus on usein matala, mutta **paikallinen** kuormitus on suuri: sama rotaatioliike satoja kertoja, iskut maahan, mattojen kova alusta. Siksi pelkkä sydän- tai RPE-pohjainen seuranta ei riitä.`,
    practice:
      'Kirjaa jokaisesta sessiosta RPE (0–10) × minuutit, pallomäärä ja maksimisvingien määrä. Tarkista viikoittain kokonaiskuorma ja monotonia. Älä käytä akuutti/krooninen-suhdetta vammaennusteena; käytä sitä korkeintaan muistutuksena äkillisistä nousuista. Aamun vointikysely 1–5 joka päivä.',
    evidence: 'tutkimus',
    sources: [
      { title: 'A new approach to monitoring exercise training', author: 'Foster C ym.', year: 2001, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 15(1). Session-RPE.' },
      { title: 'Monitoring training in athletes with reference to overtraining syndrome', author: 'Foster C', year: 1998, type: 'tutkimus', note: 'Medicine & Science in Sports & Exercise 30(7). Monotonia ja strain.' },
      { title: 'The training–injury prevention paradox: should athletes be training smarter and harder?', author: 'Gabbett TJ', year: 2016, type: 'tutkimus', note: 'British Journal of Sports Medicine 50(5).' },
      { title: 'Acute:chronic workload ratio: conceptual issues and fundamental pitfalls', author: 'Impellizzeri FM ym.', year: 2020, type: 'tutkimus', note: 'International Journal of Sports Physiology and Performance 15(6). ACWR-kritiikki.' },
      { title: 'Monitoring the athlete training response: subjective self-reported measures trump commonly used objective measures', author: 'Saw AE, Main LC, Gastin PB', year: 2016, type: 'tutkimus', note: 'British Journal of Sports Medicine 50(5).' },
    ],
    related: ['jaksotus-golfissa', 'rasitusvammat-ja-kipu', 'palautuminen-ja-uni', 'talviharjoittelu-suomessa'],
    drills: ['post-session-recovery', 'warmup-gym'],
    keywords: ['kuormitus', 'session-RPE', 'Foster', 'ACWR', 'akuutti krooninen', 'monotonia', 'strain', 'pallomäärä', 'kuormanseuranta'],
  },
  {
    id: 'rasitusvammat-ja-kipu',
    title: 'Golfin rasitusvammat ja kivun liikennevalomalli',
    category: 'terveys',
    summary:
      'Golfin yleisimmät rasitusongelmat kohdistuvat alaselkään, lyövän puolen ranteeseen, kyynärpäähän ja olkapäähän. Ne liittyvät tyypillisesti nopeisiin lyöntimäärän nousuihin ja koviin alustoihin. Liikennevalomalli auttaa päättämään, voiko jatkaa.',
    body: `> Tämä artikkeli ei anna diagnooseja. Terävä, paikallinen, yöllä särkevä tai pahenevan kivun kohdalla hakeudu fysioterapeutin tai lääkärin arvioon.

## Mihin golf kuormittaa

Katsausten mukaan golfin vammat ovat pääosin rasitusperäisiä, ja yleisimmät alueet ovat [Tutkimus]:

- **Alaselkä** – erityisesti ammattilaisilla ja aktiivisesti harjoittelevilla. Toistuva rotaatio + kiertoon yhdistyvä sivutaivutus ja ojennus (ns. "käänteinen C" -asento on tunnettu riskitekijä, nykysvingeissä harvinaisempi).
- **Lyövän puolen ranne** (oikeakätisellä vasen) – erityisesti pikkusormen puoli. Osumahetken isku, maahan lyönti, ranteen asento osumassa.
- **Kyynärpää** – harrastajilla erityisesti kyynärpään ulkosivu (vasen) ja sisäsivu (oikea). McHardyn ym. (2006) katsauksessa kyynärpää oli harrastajien yleisimpiä alueita [Tutkimus].
- **Olkapää** – erityisesti lyövän puolen (vasen) olkapää ylhäällä svingissä.

Gosheger ym. (2003) raportoivat harrastajien yleisimmiksi vaivoiksi kyynärpään ja alaselän ja yhdistivät vammoja muun muassa harjoitusmäärään ja lämmittelyn puutteeseen [Tutkimus, kyselytutkimus].

## Tyypilliset syyt

1. **Liian moni pallo, liian nopeasti** – erityisesti talven alussa, kauden alussa ja leireillä [Asiantuntija/Tutkimus, havainnoiva].
2. **Matolta lyönti** – kova alusta ei anna periksi. Paksu osuma (maa ennen palloa) siirtää iskun suoraan ranteeseen ja kyynärpäähän [Asiantuntija].
3. **Talven halli** – lyhyt lentorata, kylmä, toistuvat lyönnit ilman taukoja, usein samalla mailalla.
4. **Lämmittelyn puute** – Fradkinin ym. tutkimuksissa lämmittelyn puute oli yhteydessä vammoihin [Tutkimus, havainnoiva].
5. **Liikkuvuuden rajoitteet** – esim. lyövän puolen lonkan sisäkierron rajoitus on yhdistetty alaselkäkipuun ammattilaisilla (Vad ym. 2004) [Tutkimus, poikkileikkaus].
6. **Tekniikka** – esim. ranteen voimakas koukistus/kääntö osumassa, ylisuuri selän ojennus loppuasennossa [Asiantuntija].

## Ennaltaehkäisy

- Pallomäärän progressio (ks. kuormituksen hallinta).
- Taukoja: esim. 10 lyöntiä → 1–2 min tauko, joka sisältää pallottomia toistoja tai rutiinia.
- Matolla: hyvä matto, mieluiten tiiltä tai paksulta matolta rautojen kanssa osan ajasta; vältä paksuja osumia väsyneenä.
- Kapasiteetti: kyynärvarsi, ranne, ote, kiertäjäkalvosin, lantion ja keskivartalon voima.
- Lämmittely ennen ensimmäistä täyttä svingiä.
- Molempien puolten harjoittelu: vastakkaiseen suuntaan svingit ja yksipuoliset liikkeet tasapainottavat kuormaa [Asiantuntija].

## Kivun liikennevalomalli

Malli perustuu fysioterapiassa käytettyyn kivunseurantamalliin (Thomeé 1997; Silbernagel ym. 2007), jossa harjoittelua jatketaan kivun ollessa hyväksyttävällä tasolla [Tutkimus, alkuperäisesti jänneongelmat]. Sovellettu versio (kipu 0–10):

### Vihreä: 0–2
Normaali harjoittelu. Lievä tuntemus, joka ei pahene session aikana eikä seuraavana aamuna.

### Keltainen: 3–5
Varovasti. Kevennä: vähemmän palloja, lyhyempi svingi, ei maksiminopeutta, ei matolta paksuja osumia. Kipu saa olla korkeintaan sama seuraavana aamuna – ei pahempi.

### Punainen: yli 5 tai terävä kipu
Lopeta kyseinen harjoitus. Terävä, pistävä tai äkillinen kipu → lopeta heti, vaikka voimakkuus olisi pienempi.

> Seuraavan aamun kipu ratkaisee: jos se on pahempi kuin ennen harjoitusta, kuorma oli liian suuri, vaikka harjoituksen aikana tuntui hyvältä.

## Milloin ammattilaiselle

- Kipu ei helpota 1–2 viikossa kevennyksestä huolimatta.
- Terävä kipu, turvotus, lukkiutuminen, voimattomuus, tunnottomuus tai pistely.
- Yösärky tai lepokipu.
- Kipu, joka säteilee raajaan.
- Kipu, joka muuttaa svingiä (kompensoit tietämättäsi).

Fysioterapeutti voi arvioida kuormitettavuuden ja laatia kuntoutusohjelman. Tämä sovellus ei korvaa yksilöllistä arviota.`,
    practice:
      'Kirjaa kipu 0–10 ennen harjoitusta, sen jälkeen ja seuraavana aamuna niille alueille, joissa on tuntemuksia. Vihreä: jatka. Keltainen: kevennä. Punainen tai terävä: lopeta. Nosta pallomääriä vähitellen ja tauota lyöntisarjoja. Hakeudu ammattilaiselle, jos kipu ei helpota 1–2 viikossa.',
    evidence: 'asiantuntija',
    sources: [
      { title: 'Golf injuries: a review of the literature', author: 'McHardy A, Pollard H, Luo K', year: 2006, type: 'tutkimus', note: 'Sports Medicine 36(2).' },
      { title: 'Injuries and overuse syndromes in golf', author: 'Gosheger G, Liem D, Ludwig K, Greshake O, Winkelmann W', year: 2003, type: 'tutkimus', note: 'American Journal of Sports Medicine 31(3).' },
      { title: 'Low back pain in professional golfers: the role of associated hip and low back range-of-motion deficits', author: 'Vad VB ym.', year: 2004, type: 'tutkimus', note: 'American Journal of Sports Medicine 32(2).' },
      { title: 'A comprehensive treatment approach for patellofemoral pain syndrome in young women', author: 'Thomeé R', year: 1997, type: 'tutkimus', note: 'Physical Therapy 77(12). Kivunseurantamallin alkuperä.' },
      { title: 'Continued sporting activity, using a pain-monitoring model, during rehabilitation in patients with Achilles tendinopathy', author: 'Silbernagel KG, Thomeé R, Eriksson BI, Karlsson J', year: 2007, type: 'tutkimus', note: 'American Journal of Sports Medicine 35(6).' },
    ],
    related: ['kuormituksen-hallinta', 'olkapaa-ja-kiertajakalvosin', 'liikkuvuus-ja-hallinta', 'lammittely-ramp', 'talviharjoittelu-suomessa'],
    drills: ['wrist-flex-ext', 'forearm-pro-sup', 'grip-strength', 'band-external-rotation', 'side-plank', 'dead-bug', 'hip-90-90'],
    keywords: ['rasitusvamma', 'kipu', 'liikennevalo', 'alaselkä', 'ranne', 'kyynärpää', 'olkapää', 'matto', 'golfkyynärpää', 'tenniskyynärpää', 'kivunseuranta'],
  },
  // ───────────────────────────── FYYSINEN HARJOITTELU ─────────────────────────────
  {
    id: 'voimaharjoittelu-golfaajalle',
    title: 'Voimaharjoittelu golfaajalle – mitä tutkimus sanoo',
    category: 'voima',
    summary:
      'Voima- ja tehoharjoittelu lisää kontrolloiduissa tutkimuksissa yleensä mailanpään nopeutta ja lyöntipituutta ilman haittaa tarkkuudelle. Yhdistelmä yleisestä voimasta ja golfspesifeistä nopeista liikkeistä näyttää toimivan parhaiten.',
    body: `## Keskeiset tutkimukset

- **Fletcher & Hartwell (2004)**: 8 viikon yhdistetty voima- ja plyometriaohjelma paransi taitavien golfaajien mailanpään nopeutta ja draivipituutta verrattuna kontrolliryhmään [Tutkimus].
- **Lephart ym. (2007)**: 8 viikon golfspesifi kotiohjelma (voima, liikkuvuus, tasapaino) harrastajilla paransi fyysisiä ominaisuuksia, svingin kinematiikkaa, mailanpään nopeutta ja lyöntipituutta [Tutkimus].
- **Doan ym. (2006)**: 11 viikon voimaohjelma yliopistotason golfaajilla lisäsi mailanpään nopeutta pienesti mutta merkitsevästi, eikä liikkuvuus tai lähipelin tarkkuus heikentynyt [Tutkimus].
- **Ehlert (2020)**, systemaattinen katsaus (25 tutkimusta): valtaosassa voima- ja kuntoiluinterventiot paransivat nopeuteen ja pituuteen liittyviä mittareita; muutamassa havaittiin myös myönteisiä vaikutuksia tarkkuuteen tai johdonmukaisuuteen [Tutkimus].
- **Uthoff ym. (2021)**, systemaattinen katsaus: yhdistelmä yleisestä ja golfspesifistä harjoittelusta tuotti keskimäärin suurimmat parannukset (noin 4 % mailanpään nopeuteen) verrattuna pelkkään yleiseen voimaharjoitteluun [Tutkimus].

Lisäksi poikkileikkaustutkimukset yhdistävät alaraajojen voiman ja räjähtävyyden (esim. vastaliikehyppy, isometrinen vetovoima) sekä ylävartalon heittotehon mailanpään nopeuteen (esim. Read ym. 2013; Wells ym. 2018; Lewis ym. 2016) [Tutkimus, korrelatiivinen].

> Rajoitukset: otokset ovat pieniä, kestot lyhyitä (6–12 viikkoa) ja tutkittavat usein nuoria tai kilpapelaajia. Yksilövaste vaihtelee paljon. Vaikutus tarkkuuteen on huonommin tutkittu kuin vaikutus nopeuteen.

## Voima → nopeus

Voima on nopeuden perusta, mutta ei suoraan muutu nopeudeksi. Järkevä järjestys on [Asiantuntija]:

1. **Perusvoima ja kapasiteetti** (kudosten sietokyky, liikemallit).
2. **Maksimivoima** (raskaat moninivelliikkeet).
3. **Teho** (kevyemmät kuormat nopeasti, hypyt, heitot).
4. **Lajinopeus** (svingi itse, nopeusharjoittelu).

Kaikkia voi tehdä samaan aikaan eri painotuksin; jaksotus siirtää painopistettä.

## Toistoalueet ja RIR

- **Voima**: 3–6 toistoa, RIR 1–3 (1–3 toistoa jää "varastoon"), 3–5 sarjaa, palautus 2–3 min.
- **Lihaskasvu ja kapasiteetti**: 6–12 toistoa, RIR 1–3.
- **Teho**: 3–5 toistoa kevyemmällä kuormalla, maksimaalinen nopeus, lopetetaan ennen kuin nopeus laskee.

RIR-asteikko (repetitions in reserve) on validoitu tapa säätää kuormaa päivän kunnon mukaan (Zourdos ym. 2016) [Tutkimus]. Golfaajalle harvoin on syytä mennä uupumukseen asti (RIR 0), koska se lisää palautumistarvetta ilman selvää lisähyötyä lajin kannalta [Asiantuntija]. Schoenfeldin ym. (2017) meta-analyysi: raskaat kuormat ovat parempia maksimivoimalle, kun taas lihaskasvua syntyy laajalla toistoalueella [Tutkimus].

## Yksipuoliset liikkeet

Golfsvingi on epäsymmetrinen ja tapahtuu yhden jalan painottuessa. Yksipuoliset liikkeet (bulgarialainen kyykky, yhden jalan RDL, yhden käden veto ja työntö) [Asiantuntija]:

- Kehittävät lonkan stabiliteettia ja tasapainoa.
- Paljastavat ja tasaavat puolieroja.
- Kuormittavat selkää vähemmän kuin raskaat kaksijalkaiset liikkeet samalla jalkakuormalla.

Kaksijalkaisia perusliikkeitä (trap bar -maastaveto, kyykky) tarvitaan silti maksimivoimaan.

## Ei massan maksimointia

Tavoite ei ole kehonrakennus. Lisämassa voi korreloida nopeuden kanssa, mutta [Asiantuntija]:

- Ylimääräinen lihasmassa ylävartalossa voi rajoittaa liikkuvuutta ja vaatii palautumista.
- Painopiste on **voimantuoton nopeudessa** ja **suhteellisessa voimassa**.
- Kohtuullinen lihaskasvu, etenkin alaraajoissa ja selän alueella, on hyödyllistä ja normaali seuraus voimaharjoittelusta.

## Viikkorakenne talvella (esimerkki)

- 2–3 voimasessiota/vko, 45–70 min.
- Rotaatio ja heitot 2×/vko (lämmittelyn jälkeen, ennen raskasta voimaa).
- Raskas alavartalo ei samana päivänä kuin maksiminopeussessio, tai nopeus ensin.

Kesällä 1–2 lyhyttä ylläpitosessiota viikossa riittää usein säilyttämään talven voimatason [Asiantuntija].`,
    practice:
      'Talvella 2–3 voimasessiota viikossa: yksi raskas kaksijalkainen liike, yksi yksipuolinen alavartalo, veto ja työntö (mieluiten yhdellä kädellä), rotaatio/anti-rotaatio ja heitot. Pääosa sarjoista RIR 1–3. Nopeus- tai heittotyö aina ennen raskasta voimaa, ei väsyneenä.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Effect of an 8-week combined weights and plyometrics training program on golf drive performance', author: 'Fletcher IM, Hartwell M', year: 2004, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 18(1).' },
      { title: 'An eight-week golf-specific exercise program improves physical characteristics, swing mechanics, and golf performance in recreational golfers', author: 'Lephart SM, Smoliga JM, Myers JB, Sell TC, Tsai YS', year: 2007, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 21(3).' },
      { title: 'Effects of physical conditioning on intercollegiate golfer performance', author: 'Doan BK, Newton RU, Kwon YH, Kraemer WJ', year: 2006, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 20(1).' },
      { title: 'The effects of strength and conditioning interventions on golf performance: A systematic review', author: 'Ehlert A', year: 2020, type: 'tutkimus', note: 'Journal of Sports Sciences 38(23).' },
      { title: 'Effects of resistance training methods on golf clubhead speed and hitting distance: a systematic review', author: 'Uthoff A, Sommerfield LM, Pichardo AW', year: 2021, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 35(9).' },
      { title: 'Novel resistance training-specific rating of perceived exertion scale measuring repetitions in reserve', author: 'Zourdos MC ym.', year: 2016, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 30(1).' },
      { title: 'Relationships between field-based measures of strength and power and golf club head speed', author: 'Read PJ, Lloyd RS, De Ste Croix M, Oliver JL', year: 2013, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 27(10).' },
    ],
    related: ['nopeusharjoittelu-tutkimus', 'jaksotus-golfissa', 'olkapaa-ja-kiertajakalvosin', 'liikkuvuus-ja-hallinta', 'ravitsemus-golfaajalle'],
    drills: ['trap-bar-deadlift', 'bulgarian-split-squat', 'goblet-squat', 'romanian-deadlift', 'single-leg-rdl', 'hip-thrust', 'single-arm-row', 'single-arm-cable-press', 'pallof-press', 'cable-rotation'],
    keywords: ['voimaharjoittelu', 'kuntosali', 'mailanpään nopeus', 'RIR', 'toistot', 'yksipuolinen', 'Lephart', 'Fletcher', 'Doan', 'Ehlert'],
  },
  {
    id: 'nopeusharjoittelu-tutkimus',
    title: 'Nopeusharjoittelu: overspeed, voima-nopeus-jatkumo ja testaus',
    category: 'nopeusharjoittelu',
    summary:
      'Mailanpään nopeutta voi kehittää yhdistämällä voimaa, tehoa ja nopeita svingejä. Overspeed-harjoittelusta on vahvoja käytännön kokemuksia mutta rajallisesti vertaisarvioitua pitkän aikavälin näyttöä.',
    body: `## Voima-nopeus-jatkumo

Lihaksen voima ja nopeus ovat käänteisessä suhteessa: mitä raskaampi kuorma, sitä hitaampi liike. Golfsvingi on jatkumon nopeassa päässä – mailan massa on pieni, nopeus suuri. Harjoittelu kattaa jatkumon eri kohtia [Tutkimus/Asiantuntija]:

- **Maksimivoima**: raskas maastaveto, kyykky (hidas, suuri voima).
- **Voimanopeus**: kevyemmät kuormat nopeasti, painavat kuntopallot (3–5 kg).
- **Nopeusvoima**: hypyt, kevyet kuntopallot (1–3 kg), nopeat heitot.
- **Nopeus**: svingi itse, kevyemmät mailat/sauvat (overspeed).

## Overspeed – mitä tiedetään

Overspeed-ajatus: svingaa kevyemmällä välineellä nopeammin kuin normaalisti, jotta hermosto "oppii" nopeamman liikkeen. Usein mukana myös raskaampi väline ja vastakkaisen puolen svingit.

**Mitä on näyttöä**:
- Akuutti vaikutus: painotetuilla tai kevyillä välineillä tehdyt lämmittelyt voivat nostaa nopeutta hetkellisesti, mutta vaikutus on pieni ja voi kadota muutamassa lyönnissä [Tutkimus, pienet otokset].
- Bliss ym. (2021): sekä räjähtävä kehonpainolämmittely että speed stick -overspeed-lämmittely nostivat mailanpään nopeutta pienesti verrattuna tavalliseen lämmittelyyn, mutta overspeed ei tuottanut lisähyötyä kehonpainoversioon nähden [Tutkimus, 13 taitavaa pelaajaa].
- Katsauksissa yhdistelmäharjoittelu (yleinen voima + lajinomainen nopeus) tuottaa keskimäärin parhaat tulokset (Uthoff ym. 2021) [Tutkimus].

**Mitä ei vielä tiedetä hyvin**:
- Pitkän aikavälin kontrolloituja, vertaisarvioituja satunnaistettuja tutkimuksia kaupallisista overspeed-ohjelmista on vähän.
- Valmistajien ja valmentajien raportoimat suuret nopeusparannukset eivät ole riippumattomasti varmistettuja [Asiantuntija/Mielikuva].
- Ei tiedetä, kuinka paljon hyödystä tulee itse välineestä ja kuinka paljon siitä, että pelaaja ylipäätään svingaa tarkoituksella maksiminopeudella säännöllisesti [Hypoteesi].

> Rehellinen yhteenveto: nopeuden kehittäminen vaatii säännöllistä maksimaalista nopeutta. Overspeed on yksi tapa tehdä se, ei taikatemppu.

## Kuntopalloheitot ja plyometria

- **Rotaatioheitot** (seinään, sivuttain, 2–5 kg): kuormittavat samaa kineettistä ketjua kuin svingi. Heittoteho korreloi mailanpään nopeuden kanssa [Tutkimus, korrelatiivinen].
- **Vastaliikehyppy (CMJ)** ja **sivuttaishyppelyt**: alaraajojen räjähtävyys ja maavoimien hyödyntäminen.
- Laatu ennen määrää: 3–6 toistoa/sarja, täysi palautus, lopetetaan kun nopeus laskee.

## Nopeuskapasiteetin testaus

Ennen ohjelmaa ja testiviikoilla [Asiantuntija]:

1. Vakioitu lämmittely (sama joka kerta).
2. Sama mittalaite ja sama maila.
3. 5–8 maksimisvingiä draiverilla, 30–60 s tauot.
4. Kirjaa **paras** ja **3 parhaan keskiarvo**. Lisäksi pallon nopeus ja smash factor, jos lyöt palloa.
5. Toista testi toisena päivänä: päivien välinen vaihtelu on usein 1–2 mph (ks. kehityksen mittaaminen).

Käyttäjän nykyinen ~96 mph on arvio, ei mittaus. Ensimmäinen tehtävä on mitata todellinen lähtötaso.

## Palautuminen nopeustreenistä

Maksimaalinen nopeustyö kuormittaa hermostoa ja kudoksia (erityisesti lyövän puolen kylki, olkapää, kyynärpää). Käytännön suositus [Asiantuntija]:

- Noin **48 h** maksiminopeussessioiden välillä (esim. ma–ke–pe tai ma–to).
- Ei maksiminopeutta väsyneenä, raskaan alavartalopäivän jälkeen tai huonosti nukutun yön jälkeen.
- Lopeta sarja, jos nopeus laskee selvästi (> 2–3 % parhaasta).

## Vastakätinen harjoittelu

Vastakkaiseen suuntaan tehdyt svingit [Asiantuntija/Hypoteesi]:

- Tasapainottavat epäsymmetristä kuormaa (selkä, lonkat, kylki).
- Voivat tukea koordinaatiota ja nopeutta, mutta tästä ei ole vahvaa tutkimusnäyttöä.
- Ovat turvallinen tapa lisätä nopeusvolyymia ilman, että pääpuolen kuormitus kasvaa.

## Nopeus vs. hallinta

Nopeus ilman osumaa ei ole hyödyllistä. Smash factor, osumakohta ja lähtösuunta kertovat, siirtyykö nopeus pelilyönteihin. Siksi nopeusjaksolla tarvitaan myös "nopeus hallinnassa" -harjoitteita (esim. 90–95 % nopeudella keskiosumat).`,
    practice:
      'Mittaa ensin todellinen lähtönopeus vakioidulla protokollalla kahtena päivänä. Nopeussessiot 2–3×/vko vähintään 48 h välein, levänneenä, aina lämmittelyn jälkeen ja ennen raskasta voimaa. Lisää kuntopalloheitot ja hypyt 2×/vko. Seuraa myös smash factoria ja osumakohtaa, ei pelkkää nopeutta.',
    evidence: 'asiantuntija',
    sources: [
      { title: 'Effects of resistance training methods on golf clubhead speed and hitting distance: a systematic review', author: 'Uthoff A, Sommerfield LM, Pichardo AW', year: 2021, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 35(9).' },
      { title: 'Field-based and overspeed potentiated warm-ups increase clubhead speed and drive carry distance in skilled collegiate golfers', author: 'Bliss A, Livingstone H, Tallent J', year: 2021, type: 'tutkimus', note: 'Journal of Sport and Exercise Science 5(2). Molemmat lämmittelyt nostivat nopeutta pienesti; overspeed ei tuottanut lisähyötyä kehonpainoaktivointiin verrattuna.' },
      { title: 'Relationships between field-based measures of strength and power and golf club head speed', author: 'Read PJ, Lloyd RS, De Ste Croix M, Oliver JL', year: 2013, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 27(10).' },
      { title: 'Relationships between highly skilled golfers’ clubhead velocity and force producing capabilities during vertical jumps and an isometric mid-thigh pull', author: 'Wells JET, Mitchell ACS, Charalambous LH, Fletcher IM', year: 2018, type: 'tutkimus', note: 'Journal of Sports Sciences 36(16).' },
      { title: 'Determinants of club head speed in PGA professional golfers', author: 'Lewis AL, Ward N, Bishop C, Maloney S, Turner AN', year: 2016, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 30(8).' },
    ],
    related: ['voimaharjoittelu-golfaajalle', 'jaksotus-golfissa', 'kehityksen-mittaaminen', 'lammittely-ramp', 'kuormituksen-hallinta'],
    drills: ['speed-baseline-test', 'overspeed-protocol', 'step-through-speed', 'speed-under-control', 'medball-rotational-throw', 'countermovement-jump', 'lateral-bound'],
    keywords: ['overspeed', 'nopeusharjoittelu', 'mailanpään nopeus', 'clubhead speed', 'kuntopallo', 'plyometria', 'speed sticks', 'SuperSpeed', 'vastakätinen', 'nopeustesti'],
  },
  {
    id: 'olkapaa-ja-kiertajakalvosin',
    title: 'Olkapää ja kiertäjäkalvosin golfissa',
    category: 'voima',
    summary:
      'Golfsvingi kuormittaa molempia olkapäitä eri tavoin: lapaluun hallinta, kiertäjäkalvosimen (erityisesti ulkokiertäjien) jarruttava työ ja kyynärvarren kiertäjät ovat keskeisiä sekä suorituksen että kuormituksen sietämisen kannalta.',
    body: `## Mitä olkapäässä tapahtuu svingissä

Oikeakätisellä pelaajalla [Tutkimus/Asiantuntija]:

- **Vasen (lyövä) olkapää** viedään ylhäällä svingissä vaakasuoraan lähennykseen rintakehän yli. Takaosan rakenteet venyvät. Tämä on yksi syy, miksi lyövän puolen olkapään takaosan ja kapselin ongelmat ovat golfareilla tavallisia.
- **Oikea (takimmainen) olkapää** on ylhäällä ulkokierrossa ja loitonnuksessa. Downswingissä se kiertyy nopeasti sisään ja käsivarsi laskeutuu kohti kylkeä.
- Läpilyönnissä roolit vaihtuvat: oikea olkapää ylittää rintakehän, vasen kiertyy ulos.

## Kiertäjäkalvosin

Jobe ym. (1986) mittasivat EMG:llä kiertäjäkalvosimen aktiivisuutta golfsvingissä. Lavanaluslihas (subscapularis, sisäkiertäjä) oli voimakkaasti aktiivinen molemmissa olkapäissä downswingissä ja osumassa; ulkokiertäjien (infraspinatus, supraspinatus) aktiivisuus oli suhteellisesti pienempi mutta ajoittui svingin ääripäihin [Tutkimus, pieni otos].

### Ulkokiertäjien eksentrinen rooli
Kun käsivarsi kiertyy nopeasti sisään ja eteenpäin osumassa ja läpilyönnissä, ulkokiertäjät ja lapaluun takaosan lihakset **jarruttavat** liikettä eksentrisesti. Tämä on sama periaate kuin heittolajeissa, joissa ulkokiertäjien eksentrinen voima on keskeinen olkapään suojaaja [Asiantuntija; heittolajeista Tutkimus]. Golfissa nopeuden kasvaessa jarrutusvaatimus kasvaa.

## Lapaluun hallinta

Kao ym. (1995) osoittivat, että lapaluun lihakset – etummainen sahalihas (serratus anterior), epäkäslihas, kiertäjät ja lapaluun kohottaja – toimivat svingissä koordinoidusti molemmilla puolilla [Tutkimus]. Lapaluu on olkanivelen "alusta": jos se ei liiku ja tue oikein, olkanivelen rakenteet kuormittuvat enemmän (Kibler ym. 2013, lapaluun dyskinesia -konsensus) [Tutkimus/Asiantuntija].

Käytännössä [Asiantuntija]:
- **Etummainen sahalihas** (push-up plus, seinäliuku): lapaluun ylöskierto ja eteenvienti.
- **Alempi epäkäslihas ja ulkokiertäjät** (face pull, kuminauhan ulkokierto): lapaluun takakallistus ja olkanivelen keskitys.
- **Leveä selkälihas** (yhden käden ylätalja): voimakas sisäkiertäjä ja downswingin käsivarren alasvientiin osallistuja.

## Kyynärvarren kiertäjät

Svingissä kyynärvarret kiertyvät: lyövän käden kyynärvarsi supinoituu ja takimmaisen pronoituu osumaa kohti ja sen jälkeen [Asiantuntija]. Kyynärvarren kiertäjät (pronator teres, supinaattori, hauislihas) ja ranteen ojentajat/koukistajat kantavat osumahetken iskun. Niiden kapasiteetti liittyy kyynärpään rasitusoireisiin [Asiantuntija].

Liittyy käyttäjän hypoteesiin D (oikean olkavarren kierto downswingissä): se kuormittaa oikean olkapään sisäkiertäjiä ja kyynärvarren kiertäjiä. Jos hypoteesia harjoitellaan paljon, myös vastaavaa kapasiteettia kannattaa rakentaa [Hypoteesi].

## Molempien puolten harjoittaminen

Golf on epäsymmetrinen laji, mutta molemmat olkapäät tekevät työtä. Ohjelmaan [Asiantuntija]:

- Ulko- ja sisäkierto kuminauhalla molemmille puolille.
- Yhden käden veto ja työntö molemmille puolille.
- Kyynärvarren kierto (vasara tai sauva) ja ranteen koukistus/ojennus molemmille.
- Vastakätiset svingit tasapainottamaan kuormaa.

## Annostelu

- Kiertäjäkalvosin: 2–3 sarjaa × 12–20, RIR 2–4, 2–3×/vko. Hidas eksentrinen vaihe (2–3 s).
- Lapaluun lihakset: 2–3 sarjaa × 10–15.
- Tee nämä lämmittelynä tai voimasession lopussa, ei uuvuttavasti ennen nopeustyötä.

> Turvallisuus: olkapään kipu, joka säteilee käsivarteen, liittyy voimattomuuteen tai yösärkyyn, vaatii ammattilaisen arvion.`,
    practice:
      'Lisää 2–3 kertaa viikossa lyhyt olkapääosio: kuminauhan ulko- ja sisäkierto (hidas palautus), face pull, push-up plus ja kyynärvarren kierto – molemmille puolille. Lisää ulkokiertäjien työtä, jos nopeusharjoittelun määrä kasvaa.',
    evidence: 'asiantuntija',
    sources: [
      { title: 'Rotator cuff function during a golf swing', author: 'Jobe FW, Moynes DR, Antonelli DJ', year: 1986, type: 'tutkimus', note: 'American Journal of Sports Medicine 14(5).' },
      { title: 'Electromyographic analysis of the scapular muscles during a golf swing', author: 'Kao JT, Pink M, Jobe FW, Perry J', year: 1995, type: 'tutkimus', note: 'American Journal of Sports Medicine 23(1).' },
      { title: 'Clinical implications of scapular dyskinesis in shoulder injury: the 2013 consensus statement from the "scapular summit"', author: 'Kibler WB ym.', year: 2013, type: 'tutkimus', note: 'British Journal of Sports Medicine 47(14).' },
    ],
    related: ['voimaharjoittelu-golfaajalle', 'rasitusvammat-ja-kipu', 'nopeusharjoittelu-tutkimus', 'lammittely-ramp'],
    drills: ['band-external-rotation', 'band-internal-rotation', 'face-pull', 'push-up-plus', 'single-arm-row', 'single-arm-pulldown', 'forearm-pro-sup', 'wrist-flex-ext'],
    keywords: ['olkapää', 'kiertäjäkalvosin', 'rotator cuff', 'lapaluu', 'ulkokierto', 'eksentrinen', 'kyynärvarsi', 'pronaatio', 'supinaatio'],
  },
  {
    id: 'liikkuvuus-ja-hallinta',
    title: 'Liikkuvuus golfissa: rintaranka, lonkat, nilkat – ja hallinta',
    category: 'liikkuvuus',
    summary:
      'Svingi tarvitsee riittävän kierron rintarangasta ja lonkista sekä kohtuullisen nilkkaliikkuvuuden. Pelkkä liikelaajuus ei riitä: kehon osia pitää myös pystyä liikuttamaan toisistaan erillään ja hallitusti.',
    body: `## Miksi liikkuvuus vaikuttaa svingiin

Kun jokin nivel ei liiku riittävästi, liike haetaan muualta. Golfissa tyypillisiä kompensaatioita [Asiantuntija, TPI-malli]:

- Rintarangan kierron puute → lannerangan kierto tai sivutaivutus, käsivarret "irtoavat" rintakehästä, svingi lyhenee tai ryhti nousee.
- Lyövän puolen lonkan sisäkierron puute → lantio liukuu sivulle kiertymisen sijaan, selkä ojentuu läpilyönnissä.
- Takimmaisen lonkan sisäkierron puute → backswingissä sway tai ryhdin nousu.
- Nilkan koukistuksen (dorsifleksio) puute → vaikeus pitää ryhti alhaalla, painopiste kantapäille.

Vad ym. (2004) havaitsivat, että alaselkäkipuisilla ammattigolfareilla oli vähemmän lyövän puolen lonkan sisäkiertoa ja lannerangan ojennusta kuin kivuttomilla [Tutkimus, poikkileikkaus – ei syy-seuraussuhdetta].

## Rintaranka

Rintaranka on svingin pääasiallinen kiertymisalue; lannerangan kiertoliikkuvuus on luonnostaan pieni (muutamia asteita per segmentti) [Tutkimus, anatomia]. Valmennuksessa käytetään usein istuen tehtävää kiertotestiä, jossa tavoite on noin 45° kumpaankin suuntaan [Asiantuntija, TPI].

Myers ym. (2008): suurempi ylävartalon ja lantion välinen kiertoero ja sen nopeus olivat yhteydessä pallon nopeuteen [Tutkimus]. Tämä ei tarkoita, että "mitä enemmän sen parempi" – erotus pitää pystyä myös hallitsemaan.

## Lonkat

- **Sisäkierto** molemmissa lonkissa: lantion kierto backswingissä (takimmainen lonkka) ja läpilyönnissä (lyövä lonkka).
- **Ulkokierto**: loppuasento ja vastavoima.
- 90/90-asento on hyvä sekä testinä että harjoitteena.

## Nilkat

Nilkan dorsifleksio vaikuttaa osoitusasentoon ja maavoimien käyttöön. Polvi seinään -testi on yksinkertainen mittari; puolierot ovat yleisiä vanhojen nyrjähdysten jälkeen [Asiantuntija].

## Liikkuvuus vs. hallinta (motor control)

Liikelaajuus on vain puolet asiasta. **Hallinta** tarkoittaa, että pystyt [Asiantuntija]:

- liikuttamaan lantiota ja rintakehää toisistaan erillään (dissosiaatio),
- pysäyttämään liikkeen ja palaamaan siitä,
- tuottamaan voimaa liikealueen ääripäässä.

Esimerkki: passiivisesti rintaranka kiertyy 50°, mutta seisten svingiasennossa ilman lantion mukaan lähtemistä vain 25°. Silloin ongelma on hallinnassa, ei kudoksen pituudessa. Ratkaisu ei ole lisää venyttelyä, vaan aktiivinen harjoittelu omalla liikealueella (esim. kierrot lantio paikallaan, hitaat kontrolloidut liikkeet, dead bug -tyyppinen keskivartalon hallinta).

### Testaa ennen kuin hoidat
1. Mittaa passiivinen liikealue (esim. avaava kirja, 90/90).
2. Mittaa aktiivinen liikealue golfasennossa.
3. Jos passiivinen on hyvä mutta aktiivinen huono → harjoita hallintaa.
4. Jos molemmat ovat rajoittuneet → harjoita liikkuvuutta ja hallintaa.

## Liikkuvuus ei aina ole ratkaisu

Jos liikkuvuus on riittävä, sen lisääminen ei välttämättä paranna svingiä. Liiallinen liikkuvuus ilman hallintaa voi jopa lisätä kuormitusta [Asiantuntija]. Liikkuvuustyö kohdistetaan testeissä havaittuihin rajoituksiin.

## Annostelu

- Päivittäinen 10 min liikkuvuusrutiini (aamulla tai ennen harjoitusta).
- Aktiiviset, kontrolloidut liikkeet ennen lyöntejä; pidemmät staattiset venytykset erikseen (ks. lämmittely).
- Liikkuvuustulos kehittyy viikoissa, ei päivissä – testaa uudestaan 4 viikon välein.`,
    practice:
      'Testaa rintarangan kierto, lonkkien sisä- ja ulkokierto sekä nilkan dorsifleksio molemmilta puolilta. Jos passiivinen liike on hyvä mutta svingiasennossa ei, harjoita hallintaa. Kohdista liikkuvuustyö vain löydettyihin rajoituksiin ja testaa uudelleen 4 viikon välein.',
    evidence: 'asiantuntija',
    sources: [
      { title: 'Low back pain in professional golfers: the role of associated hip and low back range-of-motion deficits', author: 'Vad VB ym.', year: 2004, type: 'tutkimus', note: 'American Journal of Sports Medicine 32(2).' },
      { title: 'The role of upper torso and pelvis rotation in driving performance during the golf swing', author: 'Myers J, Lephart S, Tsai YS, Sell T, Smoliga J, Jolly J', year: 2008, type: 'tutkimus', note: 'Journal of Sports Sciences 26(2).' },
      { title: 'Titleist Performance Institute (TPI) – screening ja body-swing connection', type: 'asiantuntija', note: 'Liikkuvuustestien ja kompensaatioiden valmennusmalli.' },
    ],
    related: ['lammittely-ramp', 'rasitusvammat-ja-kipu', 'voimaharjoittelu-golfaajalle', 'olkapaa-ja-kiertajakalvosin'],
    drills: ['open-book', 'hip-90-90', 'ankle-knee-to-wall', 'dead-bug', 'cable-rotation'],
    keywords: ['liikkuvuus', 'rintaranka', 'lonkka', 'nilkka', 'motor control', 'hallinta', 'X-factor', 'kierto', 'TPI', 'dissosiaatio'],
  },
  {
    id: 'lammittely-ramp',
    title: 'Lämmittely: RAMP-malli ja kierrosta edeltävä rutiini',
    category: 'terveys',
    summary:
      'Dynaaminen, asteittain nouseva lämmittely parantaa golfsuoritusta ja on yhteydessä pienempään vammariskiin. Pitkä staattinen venyttely juuri ennen lyöntejä voi heikentää nopeutta ja osumaa.',
    body: `## RAMP-malli

Ian Jeffreysin RAMP-malli jakaa lämmittelyn neljään vaiheeseen [Asiantuntija]:

1. **Raise** – nosta lämpötilaa, sykettä ja verenkiertoa: reipas kävely, kevyt hölkkä, hyppynaru, kevyet liikkeet.
2. **Activate** – aktivoi keskeiset lihakset: pakarat, keskivartalo, lapaluun lihakset (esim. minibandikävely, kuminauhan ulkokierto).
3. **Mobilise** – vie nivelet liikealueidensa läpi dynaamisesti: rintarangan kierrot, lonkkien kierrot, olkapääympyrät, "world's greatest stretch".
4. **Potentiate** – nosta intensiteetti lajinomaiseksi: nopeat kierrot, kuntopalloheitot tai hypyt, svingit kasvavalla nopeudella.

## Mitä tutkimus sanoo

- **Fradkin, Sherman & Finch (2004)**: 5 viikon säännöllinen lämmittelyohjelma paransi golfaajien mailanpään nopeutta selvästi verrattuna kontrolliryhmään [Tutkimus].
- **Gergley (2009)**: passiivinen staattinen venyttely lämmittelyn aikana heikensi nuorten kilpagolfaajien mailanpään nopeutta, lyöntipituutta, tarkkuutta ja osuman johdonmukaisuutta verrattuna dynaamiseen lämmittelyyn [Tutkimus].
- **Behm & Chaouachi (2011)**, katsaus: pitkä staattinen venyttely (> 60 s lihasta kohden) ennen suoritusta voi heikentää voimaa ja tehoa; lyhyet venytykset osana dynaamista lämmittelyä ovat vähemmän haitallisia [Tutkimus].
- Havainnoivissa tutkimuksissa lämmittelyn puute on yhdistetty golfvammoihin [Tutkimus, havainnoiva].

> Johtopäätös: ennen lyöntejä dynaaminen liike, ei pitkiä staattisia venytyksiä. Staattinen venyttely sopii harjoituksen jälkeen tai erilliseksi liikkuvuustyöksi.

## Kierrosta edeltävä rutiini (15–20 min)

### 1. Keho (5–7 min)
- 2 min reipas kävely tai kevyt liikkuminen.
- Lonkkien kierrot, askelkyykky + kierto, rintarangan kierrot mailalla hartioilla.
- Kuminauhan ulkokierto tai käsivarsien ympyrät.
- 5–10 svingiä kasvavalla nopeudella ilman palloa, molempiin suuntiin.

### 2. Range (8–10 min, jos mahdollista)
- Aloita lyhyestä: 5–8 wedgeä puolisvingillä.
- Keskirauta: 5–6 palloa, rytmi ja osuma.
- Draiveri tai avausmaila: 4–6 palloa, viimeiset 2–3 täydellä rutiinilla kuin avauslyönti.
- Lopuksi 2–3 lyhyttä pitchiä – palaa rytmiin.

Rangella ei korjata tekniikkaa. Tavoite on löytää päivän svingi ja lentorata, ei rakentaa uutta [Asiantuntija].

### 3. Viheriö (5 min)
- Pitkiä puttaa (10–15 m) nopeuden tuntumaan.
- Muutama lyhyt (1 m) – kuule pallon putoavan.

## Kun aikaa on vähän

Jos ehdit vain 5 minuuttia: dynaamiset kierrot + 10 harjoitussvingiä kasvavalla nopeudella + muutama putti. Jo tämä on parempi kuin ensimmäinen täysi lyönti kylmänä [Asiantuntija].

## Ennen nopeus- tai salitreeniä

Sama RAMP-rakenne, mutta Potentiate-vaihe on pidempi: hypyt, heitot, 3–5 asteittain kiihtyvää svingiä ennen maksimisvingejä. Maksiminopeutta ei tehdä ilman lämmittelyä – se on myös testien vakioinnin edellytys.

## Kylmä sää

Suomen kevät ja syksy: pidempi Raise-vaihe, lämpimät vaatteet lämmittelyn aikana, lämmittely uudelleen, jos odotat avauslyöntiä pitkään.`,
    practice:
      'Tee joka harjoituksen ja kierroksen alussa RAMP-rakenteinen lämmittely. Ennen kierrosta 15–20 min: keho → range lyhyestä pitkään → viheriö. Ei pitkiä staattisia venytyksiä ennen lyöntejä; ne sopivat harjoituksen jälkeen.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Warm-up revisited: the RAMP method of optimizing warm-ups', author: 'Jeffreys I', year: 2007, type: 'asiantuntija', note: 'Professional Strength and Conditioning 6.' },
      { title: 'Improving golf performance with a warm up conditioning programme', author: 'Fradkin AJ, Sherman CA, Finch CF', year: 2004, type: 'tutkimus', note: 'British Journal of Sports Medicine 38(6).' },
      { title: 'Acute effects of passive static stretching during warm-up on driver clubhead speed, distance, accuracy, and consistent ball contact in young male competitive golfers', author: 'Gergley JC', year: 2009, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 23(3).' },
      { title: 'A review of the acute effects of static and dynamic stretching on performance', author: 'Behm DG, Chaouachi A', year: 2011, type: 'tutkimus', note: 'European Journal of Applied Physiology 111(11).' },
    ],
    related: ['liikkuvuus-ja-hallinta', 'rasitusvammat-ja-kipu', 'nopeusharjoittelu-tutkimus', 'henkinen-suorituskyky'],
    drills: ['warmup-range', 'warmup-round', 'warmup-gym'],
    keywords: ['lämmittely', 'RAMP', 'dynaaminen', 'staattinen venyttely', 'Fradkin', 'Gergley', 'ennen kierrosta', 'range'],
  },
  // ───────────────────────────── PALAUTUMINEN JA RAVINTO ─────────────────────────────
  {
    id: 'palautuminen-ja-uni',
    title: 'Palautuminen: uni, lepopäivät ja ylikuormituksen merkit',
    category: 'palautuminen',
    summary:
      'Kehitys tapahtuu palautumisen aikana. Riittävä ja säännöllinen uni on tärkein palautumiskeino; lepopäivät ja kevyt aktiivisuus täydentävät sitä. Ylikuormituksen varhaiset merkit näkyvät usein ensin mielialassa ja unessa.',
    body: `## Uni

### Määrä
Aikuisille suositellaan vähintään 7 tuntia unta yössä (Watson ym. 2015, AASM/SRS-konsensus) [Tutkimus/Asiantuntija]. Kovaa harjoittelevat hyötyvät usein 8–9 tunnista; tämä on valmennuksellinen suositus, jota tukevat unenpidennystutkimukset, mutta tarkkaa optimia ei tiedetä [Asiantuntija].

### Säännöllisyys
Sama heräämisaika joka päivä on tärkeämpää kuin "univelan" kuittaaminen viikonloppuna [Asiantuntija]. Epäsäännöllinen rytmi heikentää unen laatua ja päivävireyttä.

### Ruutuajat ja ilta
- Kirkas näyttö illalla voi viivästyttää melatoniinin eritystä ja nukahtamista (Chang ym. 2015) [Tutkimus]. Vaikutus yksittäisenä tekijänä on kohtalainen; usein suurempi tekijä on sisällön virittävyys.
- Viimeinen tunti ennen nukkumaanmenoa: ei tekniikkavideoiden analysointia eikä kilpailun pohdintaa.
- Kofeiini viimeistään noin 8 h ennen nukkumaanmenoa (ks. ravitsemus).

### Suomen pimeä talvi
- Aamun valo on vuorokausirytmin tärkein ajastin. Ulos päivänvaloon aamupäivällä tai kirkasvalolamppu aamulla [Asiantuntija; kirkasvalon vaikutuksesta kaamosoireisiin Tutkimus].
- Pidä makuuhuone viileänä ja pimeänä.
- Halli- ja simulaattorivuorot myöhään illalla siirtävät rytmiä; suosi aikaisempia vuoroja, kun mahdollista.

## Aktiivinen palautuminen

Kevyt liikunta (kävely, pyöräily, kevyt liikkuvuus) kovan harjoituksen jälkeisenä päivänä voi vähentää koettua jäykkyyttä ja tukee hyvinvointia [Tutkimus, vaihteleva]. Se ei "huuhtele maitohappoa" – golf ei sitä juuri tuotakaan – mutta pitää liikkeen yllä ilman kuormaa.

Muut keinot (kylmä, hieronta, kompressio) vaikuttavat lähinnä koettuun palautumiseen; niiden vaikutus pitkän aikavälin kehitykseen on epävarma. Toistuva kylmäaltistus heti voimaharjoituksen jälkeen voi jopa heikentää voimaharjoittelun adaptaatioita [Tutkimus].

## Lepopäivät

- Vähintään 1 täysi lepopäivä viikossa ja 1–2 kevyttä päivää [Asiantuntija].
- Lepopäivä tarkoittaa: ei maksimisvingejä, ei raskasta salia, ei satoja palloja. Puttaus, kävely ja liikkuvuus sopivat.
- 25–30 h viikossa on jo paljon. Lepopäivät eivät ole "menetettyä aikaa" vaan osa ohjelmaa.

## Ylikuormituksen merkit

Meeusen ym. (2013) erottavat lyhytaikaisen toiminnallisen ylikuormituksen (palautuu päivissä–viikoissa), ei-toiminnallisen ylikuormituksen (viikoista kuukausiin) ja ylirasitusoireyhtymän (kuukausia) [Tutkimus]. Varhaiset merkit:

- Suoritus heikkenee lepoa ja kevennystä seuraavissakin sessioissa.
- Unen laatu heikkenee (nukahtamisvaikeus, heräily) vaikka väsyttää.
- Ärtyneisyys, motivaation lasku, harjoittelu tuntuu pakolta.
- Leposyke koholla tai sykevälivaihtelu (HRV) poikkeuksellisen matala useana päivänä.
- Toistuvat flunssat, jatkuva lihasarkuus.
- Kipuja useassa paikassa.

Subjektiivinen vointikysely reagoi usein herkemmin kuin objektiiviset mittarit (Saw ym. 2016) [Tutkimus].

> Jos 3+ merkkiä kestää yli viikon: kevennä selvästi (volyymi −50 %) viikoksi. Jos ei helpota, keskustele lääkärin kanssa – väsymyksen taustalla voi olla muutakin kuin harjoittelu.

## Palautumisen hierarkia [Asiantuntija]
1. Uni
2. Riittävä energia ja proteiini
3. Kuorman järkevä vaihtelu (kevyet päivät/viikot)
4. Stressin hallinta muussa elämässä
5. Kaikki muu (välineet, hoidot)`,
    practice:
      'Tavoittele 7,5–9 h unta ja pidä heräämisaika vakiona. Aamuvalo talvella (ulkoilu tai kirkasvalolamppu). Vähintään 1 lepopäivä ja 1–2 kevyttä päivää viikossa. Kirjaa aamuvointi 1–5; jos huono useana päivänä, kevennä.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Recommended amount of sleep for a healthy adult: a joint consensus statement of the American Academy of Sleep Medicine and Sleep Research Society', author: 'Watson NF ym.', year: 2015, type: 'tutkimus', note: 'Sleep 38(6).' },
      { title: 'Evening use of light-emitting eReaders negatively affects sleep, circadian timing, and next-morning alertness', author: 'Chang AM, Aeschbach D, Duffy JF, Czeisler CA', year: 2015, type: 'tutkimus', note: 'PNAS 112(4).' },
      { title: 'Prevention, diagnosis, and treatment of the overtraining syndrome: joint consensus statement of the ECSS and ACSM', author: 'Meeusen R ym.', year: 2013, type: 'tutkimus', note: 'Medicine & Science in Sports & Exercise 45(1).' },
      { title: 'Monitoring the athlete training response: subjective self-reported measures trump commonly used objective measures', author: 'Saw AE, Main LC, Gastin PB', year: 2016, type: 'tutkimus', note: 'British Journal of Sports Medicine 50(5).' },
      { title: 'Sleep and athletic performance', author: 'Fullagar HHK ym.', year: 2015, type: 'tutkimus', note: 'Sports Medicine 45(2).' },
    ],
    related: ['uni-ja-motorinen-oppiminen', 'kuormituksen-hallinta', 'ravitsemus-golfaajalle', 'talviharjoittelu-suomessa'],
    drills: ['post-session-recovery'],
    keywords: ['palautuminen', 'uni', 'lepopäivä', 'ylikuormitus', 'ylirasitus', 'kaamos', 'valo', 'ruutuaika', 'HRV', 'aktiivinen palautuminen'],
  },
  {
    id: 'ravitsemus-golfaajalle',
    title: 'Ravitsemus golfaajalle – yleisperiaatteet',
    category: 'ravinto',
    summary:
      'Riittävä energia, noin 1,6 g/kg proteiinia voimaharjoittelukaudella, hiilihydraatit ja välipalat kierroksen aikana sekä harkittu kofeiinin käyttö tukevat harjoittelua ja pelaamista. Alkoholi heikentää palautumista.',
    body: `> Tämä on yleistietoa terveelle aikuiselle, ei yksilöllinen ruokavalio. Sairauksien, lääkityksen tai erityisruokavalion kohdalla keskustele ravitsemusterapeutin tai lääkärin kanssa.

## Energia

25–30 h harjoittelu viikossa (kävely kentällä, sali, lyönnit) lisää energiantarvetta selvästi. Liian vähäinen energiansaanti heikentää palautumista, voimakehitystä, unta ja keskittymistä [Tutkimus, ACSM-kannanotto]. Jos paino laskee tahattomasti ja palautuminen heikkenee, ensimmäinen tarkistus on syötkö tarpeeksi.

## Proteiini

- Morton ym. (2018) meta-analyysi: proteiinilisän hyöty voimaharjoittelun lihasmassa- ja voimavasteisiin tasaantui noin **1,6 g/kg/vrk** kokonaissaannin kohdalla [Tutkimus].
- ISSN-kannanotto (Jäger ym. 2017): 1,4–2,0 g/kg/vrk useimmille harjoitteleville; 20–40 g proteiinia per ateria 3–4 kertaa päivässä [Tutkimus/Asiantuntija].
- Esim. 85 kg → noin 135 g/vrk, eli 4 × 30–35 g.

Proteiinilähde voi olla ruoka tai lisä; ruoka riittää useimmille.

## Hiilihydraatit

Golf ei ole glykogeenia tyhjentävä laji, mutta 4–5 tunnin kierros + lämmittely kestää pitkään, ja aivot käyttävät glukoosia. Tasainen verensokeri tukee keskittymistä loppureiällä [Asiantuntija]. Raskaina salipäivinä ja pitkinä harjoituspäivinä hiilihydraattien tarve kasvaa.

## Ennen kierrosta

- Ateria 2–3 h ennen: hiilihydraattia, proteiinia, kohtuullisesti rasvaa ja kuitua (vatsan rauhallisuus).
- Ei uusia ruokia kilpailupäivänä.

## Kierroksen aikana

Käytännön rytmi [Asiantuntija]:
- **Pieni välipala 3–4 reiän välein** (n. 45–60 min): banaani, pähkinät + kuivahedelmä, voileipä, patukka.
- Yhteensä noin 30–60 g hiilihydraattia tunnissa riittää pitkään kierrokseen (yleinen kestävyyssuositus, golfiin sovellettuna kohtuullinen alapää riittää).
- Ei suuria sokeripiikkejä kerralla.
- Proteiinia mukaan (pähkinät, jogurtti, proteiinipatukka), jos kierros + harjoitus venyy.

## Kofeiini

- Guest ym. (2021, ISSN): 3–6 mg/kg parantaa monia suorituksia; myös pienemmät annokset (noin 2–3 mg/kg) voivat auttaa [Tutkimus].
- Golfissa Mumford ym. (2016): noin 1,9 mg/kg ennen kierrosta ja uudelleen 9 reiän jälkeen paransi taitavien pelaajien tulosta ja vähensi väsymystä pienessä tutkimuksessa (12 pelaajaa) [Tutkimus].
- **Varovaisuus**: kofeiini voi lisätä vapinaa ja jännittyneisyyttä, mikä voi haitata puttaamista ja hienomotoriikkaa. Yksilövaste vaihtelee. Testaa harjoituksessa ennen kilpailua [Asiantuntija].
- **Ajoitus ja uni**: kofeiinin puoliintumisaika on keskimäärin noin 5 h. Drake ym. (2013): 400 mg kofeiinia jopa 6 h ennen nukkumaanmenoa heikensi unta [Tutkimus]. Ei kofeiinia iltapäivän jälkeen, jos haluat nukkua hyvin.

## Alkoholi ja palautuminen

- Parr ym. (2014): runsas alkoholi harjoituksen jälkeen heikensi lihasproteiinisynteesiä merkittävästi, vaikka proteiinia nautittiin samalla [Tutkimus].
- Alkoholi heikentää unen laatua (erityisesti REM-unta ja yön jälkimmäistä puoliskoa), vaikka nukahtaminen voi tuntua helpommalta [Tutkimus].
- "19. reikä" ei ole palautumiskeino. Jos juot, pieni määrä, ei kovan harjoituspäivän tai kilpailun edellä.

## D-vitamiini (Suomi)

Suomessa auringon UVB-säteily ei riitä D-vitamiinin muodostumiseen talvella. Ravitsemussuositukset ohjaavat käyttämään D-vitamiinilisää erityisesti pimeänä aikana tietyille ryhmille; tarkista ajantasainen suositus Ruokavirastolta [Asiantuntija].`,
    practice:
      'Jaa proteiini 3–4 aterialle (n. 0,4 g/kg/ateria, yhteensä ~1,6 g/kg). Ota kierrokselle 2–3 välipalaa ja syö 3–4 reiän välein. Kokeile kofeiinia harjoituksessa ennen kilpailukäyttöä ja pidä se aamupäivässä. Vältä alkoholia kovien harjoituspäivien ja kilpailujen yhteydessä.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Nutrition and Athletic Performance (ACSM, Academy of Nutrition and Dietetics, Dietitians of Canada joint position)', author: 'Thomas DT, Erdman KA, Burke LM', year: 2016, type: 'tutkimus', note: 'Medicine & Science in Sports & Exercise 48(3).' },
      { title: 'A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults', author: 'Morton RW ym.', year: 2018, type: 'tutkimus', note: 'British Journal of Sports Medicine 52(6). Tasanne ~1,6 g/kg.' },
      { title: 'International Society of Sports Nutrition Position Stand: protein and exercise', author: 'Jäger R ym.', year: 2017, type: 'tutkimus', note: 'Journal of the International Society of Sports Nutrition 14.' },
      { title: 'International Society of Sports Nutrition position stand: caffeine and exercise performance', author: 'Guest NS ym.', year: 2021, type: 'tutkimus', note: 'Journal of the International Society of Sports Nutrition 18.' },
      { title: 'Effect of caffeine on golf performance and fatigue during a competitive tournament', author: 'Mumford PW ym.', year: 2016, type: 'tutkimus', note: 'Medicine & Science in Sports & Exercise 48(1).' },
      { title: 'Caffeine effects on sleep taken 0, 3, or 6 hours before going to bed', author: 'Drake C, Roehrs T, Shambroom J, Roth T', year: 2013, type: 'tutkimus', note: 'Journal of Clinical Sleep Medicine 9(11).' },
      { title: 'Alcohol ingestion impairs maximal post-exercise rates of myofibrillar protein synthesis following a single bout of concurrent training', author: 'Parr EB ym.', year: 2014, type: 'tutkimus', note: 'PLoS One 9(2).' },
    ],
    related: ['nesteytys-kierroksella', 'palautuminen-ja-uni', 'voimaharjoittelu-golfaajalle', 'henkinen-suorituskyky'],
    drills: ['post-session-recovery', 'warmup-round'],
    keywords: ['ravitsemus', 'proteiini', 'hiilihydraatit', 'välipala', 'kofeiini', 'alkoholi', 'energia', 'D-vitamiini', 'kierroksen aikana'],
  },
  {
    id: 'nesteytys-kierroksella',
    title: 'Nesteytys kierroksella helteellä ja kylmällä',
    category: 'ravinto',
    summary:
      'Lievä kuivuminen (noin 1,5–2 % painosta) voi heikentää golfaajan etäisyysarviota ja lyöntitarkkuutta. Juo säännöllisesti pienissä erissä, lisää suolaa helteellä ja muista nesteytys myös kylmällä.',
    body: `## Miksi nesteytys koskee golfaajaa

Golf ei ole kestävyyslaji, mutta kierros kestää 4–5 tuntia, kävelymatka on tyypillisesti 7–10 km, ja kesällä aurinko ja lämpö lisäävät hikoilua. Smith, Newell & Baker (2012) aiheuttivat taitaville golfaajille lievän kuivumisen (noin 1,5 % painosta): lyöntipituus ja tarkkuus heikkenivät, ja myös etäisyysarvio huononi [Tutkimus, pieni otos]. Myöhemmät pienet tutkimukset naisgolfaajilla eivät kaikki toistaneet tulosta [Tutkimus, ristiriitainen].

Yleisemmin ACSM:n kannanotto (Sawka ym. 2007): yli 2 % painonlasku nesteenä heikentää kestävyyttä ja kognitiivista suoritusta erityisesti lämpimässä [Tutkimus].

## Merkit

- Jano (myöhäinen merkki – erityisesti kylmällä).
- Tumma virtsa, vähäinen virtsaaminen.
- Päänsärky, väsymys, keskittymisen herpaantuminen.
- Huimaus, lihaskrampit (helteellä).
- Punnitus ennen ja jälkeen kierroksen: 1 kg painonlasku ≈ noin 1 l nestevajetta.

## Ennen kierrosta

- Juo normaalisti päivän mittaan; noin 2 tuntia ennen kierrosta 4–6 dl [Asiantuntija, ACSM-periaatteet].
- Vaalea virtsa ennen avauslyöntiä on hyvä merkki.

## Kierroksella helteellä

- Säännöllisesti, pienissä erissä: esim. 1–2 dl joka reiällä tai noin 4–8 dl tunnissa hikoilun mukaan [Asiantuntija; yksilöllinen].
- **Elektrolyytit**: helteellä ja runsaasti hikoillessa natriumia (urheilujuoma, elektrolyyttitabletti, suolainen välipala). Natrium auttaa nesteen imeytymistä ja säilymistä [Tutkimus].
- Varjo, lippis, viilentävä pyyhe; lämpöuupumuksen merkit (pahoinvointi, sekavuus, voimakas päänsärky) → lopeta ja viilennä.

## Kierroksella kylmällä

Suomen kevät ja syksy ovat usein viileitä:
- Janon tunne heikkenee kylmässä, vaikka nestettä menetetään hengityksen ja hikoilun (vaatekerrokset) kautta.
- Lämmin juoma (termospullo) on helppo tapa saada nestettä ja pitää lämpöä yllä.
- Kylmä sää lisää virtsaamistarvetta, mikä voi houkutella juomaan vähemmän – juo silti säännöllisesti.

## Liika juominen

Hyvin suuret vesimäärät ilman natriumia voivat harvoin johtaa hyponatremiaan (veren natriumpitoisuuden lasku), erityisesti pitkissä suorituksissa [Tutkimus]. Golfissa riski on pieni, mutta "mitä enemmän sen parempi" ei pidä paikkaansa. Painon nousu kierroksen aikana kertoo liiallisesta juomisesta.

## Simulaattori ja halli

Lämpimässä hallissa 2–3 tunnin sessiossa nesteytys unohtuu helposti. Pidä pullo näkyvillä ja juo sarjojen välissä.

## Kofeiini ja alkoholi

Kohtuullinen kofeiini ei tavallisesti aiheuta merkittävää nestevajetta tottuneilla käyttäjillä [Tutkimus]. Alkoholi lisää virtsaneritystä ja heikentää palautumista.`,
    practice:
      'Juo 4–6 dl noin 2 h ennen kierrosta ja 1–2 dl joka reiällä. Helteellä lisää elektrolyyttejä tai suolainen välipala. Kylmällä ota termospullo. Punnitse itsesi ennen ja jälkeen muutaman kierroksen ajan, niin opit oman hikoilutasosi.',
    evidence: 'tutkimus',
    sources: [
      { title: 'American College of Sports Medicine position stand: Exercise and fluid replacement', author: 'Sawka MN ym.', year: 2007, type: 'tutkimus', note: 'Medicine & Science in Sports & Exercise 39(2).' },
      { title: 'Effect of acute mild dehydration on cognitive-motor performance in golf', author: 'Smith MF, Newell AJ, Baker MR', year: 2012, type: 'tutkimus', note: 'Journal of Strength and Conditioning Research 26(11).' },
    ],
    related: ['ravitsemus-golfaajalle', 'palautuminen-ja-uni', 'henkinen-suorituskyky'],
    drills: ['warmup-round', 'post-session-recovery'],
    keywords: ['nesteytys', 'kuivuminen', 'elektrolyytit', 'natrium', 'helle', 'kylmä', 'virtsan väri', 'juominen'],
  },
  // ───────────────────────────── LÄHIPELI JA PUTTAUS ─────────────────────────────
  {
    id: 'lahipelin-periaatteet',
    title: 'Lähipelin periaatteet: chip, pitch, wedge-matriisi ja bunkkeri',
    category: 'lahipeli',
    summary:
      'Hyvä lähipeli perustuu ennustettavaan osumaan (low point ja bounce), laskeutumispisteen valintaan ja tunnettuihin carry-etäisyyksiin. Bunkkerilyönnissä maila osuu hiekkaan, ei palloon – pallo lentää hiekan mukana.',
    body: `## Low point ja bounce

**Low point** on mailanpään kaaren alin kohta. Puhtaassa chipissä ja pitchissä low point on pallon kohdalla tai hieman sen edessä (kohteen puolella), jolloin maila osuu ensin palloon ja vasta sitten maahan [Asiantuntija/fysiikka].

- Low pointia ohjataan pääasiassa **painon ja rintalastan sijainnilla** – paino hieman lyövän jalan päällä ja rinta pallon kohdalla tai hieman edessä.
- Pallon sijainti vaikuttaa osumaan: taaempana = jyrkempi osuma, matalampi lento; keskellä = loivempi.

**Bounce** on mailan pohjan kulma, joka estää mailaa kaivautumasta. Wedgen pohjan takareuna on alempana kuin etureuna. Kun bounce saa liukua maata pitkin, osuma on anteeksiantavampi: pieni paksuus ei pysäytä mailaa [Asiantuntija].

- Kova ja tiivis alusta → vähemmän bouncea tai mailan varsi enemmän eteenpäin.
- Pehmeä alusta ja karheikko → enemmän bouncea, lavan avaaminen lisää efektiivistä bouncea.
- Liika varren kallistus eteen poistaa bouncen ja lisää kaivautumisen riskiä.

## Laskeutumispiste

Chippauksen tärkein päätös on **mihin pallo laskeutuu**, ei mihin se pysähtyy. Pelz kuvaa lähipelin tarkkuuden perustuvan laskeutumispisteen ja rullauksen hallintaan [Asiantuntija].

1. Valitse tasainen, ennustettava laskeutumisalue (mieluiten viheriöllä, noin 1 m reunasta).
2. Arvioi rullaus mailan, alustan ja kaltevuuden perusteella.
3. Valitse maila, joka lentää pallon laskeutumispisteeseen ja rullaa loput.

## Mailavalinta

Kaksi koulukuntaa [Asiantuntija]:

- **Yksi maila, eri tekniikat**: esim. aina SW/LW, lentorataa säädetään pallon paikalla ja lavan avauksella. Vaatii enemmän harjoitusta.
- **Eri mailat, sama tekniikka**: sama chip-liike, maila valitaan lento/rullaus-suhteen mukaan. Ennustettavampi harrastajalle.

Karkea lento/rullaus-suhde tasaisella viheriöllä (vaihtelee viheriön nopeuden ja kaltevuuden mukaan): SW noin 1:1, PW noin 1:2, 9-rauta noin 1:3, 8-rauta noin 1:4 [Asiantuntija, nyrkkisääntö]. Mittaa omasi.

Nyrkkisääntö: **mahdollisimman vähän ilmaa, mahdollisimman paljon maata** – kun ei ole estettä, rullaava lyönti on yleensä tarkempi kuin korkea lyönti [Asiantuntija].

## Wedge-matriisi ja etäisyyskontrolli

Pelzin "kellojärjestelmä": käytä kolmea taaksevientipituutta (esim. käsivarsi kello 7:30, 9:00 ja 10:30 kellotaulussa) jokaisella wedgellä. Kolme wedgeä × kolme pituutta = yhdeksän tunnettua carry-etäisyyttä, neljä wedgeä = kaksitoista [Asiantuntija].

Matriisin rakentaminen:
1. Lyö 10 palloa jokaisella maila-pituusyhdistelmällä launch monitorilla tai mitatulla kentällä.
2. Kirjaa **keskiarvo carry** ja hajonta (ei parasta lyöntiä).
3. Pidä tahti samana – pituus muuttuu taaksevienti, ei kiihdytyksen kautta.
4. Tarkista matriisi kauden alussa ja kesken kauden.

Täyden svingin wedget ja osasvingit ovat Broadien analyysissä tärkeä osa lähestymispeliä; 20 tasoituksen pelaajalla 50–100 m lyönnit ovat usein suuri lyöntimenetyksen lähde [Asiantuntija/Tutkimus].

## Bunkkerilyönnin fysiikka

Räjäytyslyönnissä (splash) **maila ei osu palloon** – se osuu hiekkaan noin 3–8 cm pallon takana ja liukuu pallon alta. Pallo lentää hiekkakerroksen työntämänä [Asiantuntija/fysiikka].

- **Bounce on ystävä**: avattu lapa ja hiekkawedgen leveä pohja estävät mailaa kaivautumasta. Ilman bouncea maila sukeltaa ja pysähtyy.
- **Nopeus läpi hiekan**: hiekka jarruttaa voimakkaasti. Svingin pitää olla selvästi pidempi kuin vastaavan pituinen pitch nurmelta.
- **Etäisyys** säädetään ensisijaisesti svingin pituudella ja nopeudella, toissijaisesti hiekan määrällä (enemmän hiekkaa = lyhyempi, vähemmän = pidempi). Hiekan määrää on vaikeampi hallita, joten pidä tulokohta vakiona [Asiantuntija].
- **Low point** hiekassa pallon takana: paino lyövällä jalalla, mutta pallo hieman etummaisena asennossa.
- **Märkä tai kova hiekka**: vähemmän bouncea, lapaa vähemmän auki.

> Harjoitusvinkki: piirrä hiekkaan viiva ja harjoittele osumaan hiekkaan viivan kohdalla tai heti sen jälkeen – ilman palloa ensin, sitten pallo viivan edessä.`,
    practice:
      'Rakenna wedge-matriisi (3–4 wedgeä × 3 pituutta, 10 palloa per yhdistelmä, keskiarvo + hajonta). Chippauksessa valitse ensin laskeutumispiste, sitten maila. Bunkkerissa harjoittele tulokohtaa viivan avulla ennen kuin lisäät pallon.',
    evidence: 'asiantuntija',
    sources: [
      { title: "Dave Pelz's Short Game Bible", author: 'Pelz D', year: 1999, type: 'kirja', note: 'Kellojärjestelmä, laskeutumispiste, wedge-etäisyydet.' },
      { title: 'Every Shot Counts', author: 'Broadie M', year: 2014, type: 'kirja', note: 'Lähestymis- ja lähipelin merkitys lyöntimenetyksissä.' },
    ],
    related: ['puttaamisen-perusteet', 'strokes-gained-ja-tilastot', 'kenttastrategia', 'blokki-vs-satunnainen-harjoittelu'],
    drills: ['chip-landing-spot', 'pitch-clock-system', 'wedge-matrix', 'bunker-line-drill'],
    keywords: ['lähipeli', 'chip', 'pitch', 'bounce', 'low point', 'laskeutumispiste', 'wedge-matriisi', 'kellojärjestelmä', 'bunkkeri', 'hiekka', 'Pelz'],
  },
  {
    id: 'puttaamisen-perusteet',
    title: 'Puttaamisen perusteet: aloitussuunta, nopeus ja viheriön luku',
    category: 'puttaaminen',
    summary:
      'Putin aloitussuunnan ratkaisee pääosin lavan suunta osumassa, ei radan suunta. Nopeus määrää sekä reiän "efektiivisen koon" että sen, kuinka paljon pallo kaartaa. 3-puttien välttäminen alkaa ensimmäisen putin nopeudesta.',
    body: `## Aloitussuunta: lapa vs. rata

Putterin lavan suunta osumassa selittää valtaosan pallon lähtösuunnasta – noin 80–90 % lähteestä riippuen – kun taas radan suunta selittää loput [Asiantuntija/Tutkimus, mittauslaitteiden ja Pelzin aineistot]. Käytännössä:

- **Lapa ratkaisee suunnan**: 1° virhe lavassa vie 3 m putissa pallon noin 5 cm sivuun – reiän halkaisija on 10,8 cm.
- **Rata vaikuttaa vähemmän**, mutta vaikuttaa osuman laatuun ja lavan hallittavuuteen.

Karlsen, Smith & Nilsson (2008) havaitsivat, että eliittipelaajilla suunnan vaihtelusta suurempi osa selittyi lukemisella ja tähtäyksellä kuin itse lyönnin vaihtelulla [Tutkimus]. Hyvällä pelaajalla lyönti on usein tarkempi kuin lukeminen.

## Nopeus

### Optimaalinen nopeus
Pelz suosittelee nopeutta, jolla pallo pysähtyisi noin **43 cm (17 tuumaa) reiän ohi**, jos se ei putoa. Hänen havaintojensa mukaan tämä nopeus kompensoi reiän ympäristön epätasaisuutta ("lumpy donut") ja maksimoi reikään menon todennäköisyyden [Asiantuntija, Pelzin mittaukset]. Muut lähteet päätyvät samaan suuruusluokkaan (30–45 cm).

### Miksi nopeus on tärkeä
- Liian hidas: pallo kaartaa enemmän ja reagoi epätasaisuuksiin. Lyhyt putti ei koskaan mene sisään.
- Liian kova: reiän "efektiivinen koko" pienenee – pallo voi hypätä reunan yli – ja ohiputti jää pitkäksi.
- **Nopeus ja linja ovat sidoksissa**: sama putti vaatii eri linjan eri nopeudella.

## Viheriön lukeminen

1. **Kokonaiskuva** jo lähestyessä: viheriön korkein ja matalin kohta, vesien suunta.
2. **Fall line** (putoamislinja): reiän kautta kulkeva linja, jota pitkin vesi valuisi. Suora ylämäki ja alamäki ovat fall linella. Mitä kauempana fall linesta putti on, sitä enemmän se kaartaa [Asiantuntija].
3. **Tunne jaloilla**: seiso pallon ja reiän puolivälissä alamäen puolella. AimPoint-menetelmä (Mark Sweeney) systematisoi tämän [Asiantuntija].
4. **Nopeus ensin, sitten linja**: päätä nopeus, valitse linja sen mukaan.

## Putting-tilastot (Broadie)

Broadien PGA Tour -aineiston mukaan ammattilaisten onnistumisprosentti laskee nopeasti etäisyyden kasvaessa [Tutkimus, likimääräiset arvot]:

- noin 1 m: lähes kaikki menevät
- noin 1,5 m: noin 75–80 %
- noin 2,4 m (8 jalkaa): noin 50 %
- noin 3 m: noin 40 %
- noin 6 m: noin 15 %

Harrastajien prosentit ovat selvästi alempia erityisesti 1,5–3 m alueella. Johtopäätökset:
- 5 metrin putin "pitäisi mennä" -ajattelu on väärä – ammattilainenkin onnistuu harvoin.
- **Lag-putt** pitkältä on 20 tasoituksen pelaajalle tärkeämpi kuin keskipitkien sisäänsaanti.

## 3-puttien välttäminen

3-putit syntyvät tyypillisesti [Asiantuntija/Tutkimus]:
- **pitkältä ensimmäiseltä putilta** (lähestyminen viheriön reunaan),
- **huonosta nopeudesta** (jättää yli 1,5–2 m),
- **heikosta 1–1,5 m putista**.

Ratkaisut:
- Lähestymisissä viheriön keskelle → lyhyempi ensimmäinen putti (ks. kenttästrategia).
- Pitkissä puteissa tavoitteena 1 m "turva-alue" reiän ympärillä (nopeus tärkeämpi kuin linja).
- Harjoittele 1–1,5 m puttia paineen alla.

> Harjoittelun jakosuositus [Asiantuntija]: noin 40 % nopeus/lag, 40 % 1–2 m, 20 % keskipitkät ja lukeminen.`,
    practice:
      'Harjoittele aloitussuuntaa portilla (lapa ratkaisee), nopeutta tikkailla ja 1 m vyöhykkeellä, ja lyhyitä 1–1,5 m puttia paineen alla. Pitkillä puteilla tavoite on päästä metrin sisään, ei reikään. Lue ensin nopeus, sitten linja.',
    evidence: 'asiantuntija',
    sources: [
      { title: "Dave Pelz's Putting Bible", author: 'Pelz D', year: 2000, type: 'kirja', note: 'Optimaalinen nopeus (~43 cm ohi), lavan merkitys suunnassa.' },
      { title: 'Every Shot Counts', author: 'Broadie M', year: 2014, type: 'kirja', note: 'Putting-onnistumisprosentit etäisyyksittäin.' },
      { title: 'The stroke has only a minor influence on direction consistency in golf putting among elite players', author: 'Karlsen J, Smith G, Nilsson J', year: 2008, type: 'tutkimus', note: 'Journal of Sports Sciences 26(3).' },
      { title: 'AimPoint Golf – viheriön lukemisen menetelmä', author: 'Sweeney M', type: 'asiantuntija' },
    ],
    related: ['lahipelin-periaatteet', 'strokes-gained-ja-tilastot', 'henkinen-suorituskyky', 'kenttastrategia'],
    drills: ['putt-start-gate', 'putt-ladder-distance', 'putt-circle-3ft', 'putt-lag-zone', 'green-reading-fall-line', 'pressure-putting-game'],
    keywords: ['puttaus', 'aloitussuunta', 'lapa', 'nopeus', '17 tuumaa', 'viheriön luku', 'fall line', 'AimPoint', '3-putti', 'lag', 'Broadie', 'Pelz'],
  },
  // ───────────────────────────── TILASTOT JA STRATEGIA ─────────────────────────────
  {
    id: 'strokes-gained-ja-tilastot',
    title: 'Strokes gained ja mitä 20 tasoituksen pelaajan kannattaa seurata',
    category: 'mittarit',
    summary:
      'Strokes gained mittaa jokaisen lyönnin arvon vertaamalla odotettua lyöntimäärää ennen ja jälkeen lyönnin. Luotettava laskenta vaatii lyöntikohtaiset tiedot; kierrostason tilastoista saa silti hyödyllisiä vihjeitä.',
    body: `## Mitä strokes gained on

Mark Broadie kehitti **strokes gained** -menetelmän, jonka PGA Tour otti käyttöön 2011 [Tutkimus]. Ajatus:

- Jokaiselle sijainnille (etäisyys + alusta: tii, väylä, karheikko, hiekka, viheriö) on **odotettu lyöntimäärä** reiän loppuun vertailuryhmässä.
- Lyönnin arvo = odotus ennen − odotus jälkeen − 1.

Esimerkki: 150 m väylältä odotus vertailuryhmässä on esim. 2,9. Lyöt 3 metriin viheriölle, jossa odotus on 1,9. SG = 2,9 − 1,9 − 1 = **0,0**. Jos lyöt bunkkeriin, jossa odotus on 3,2, SG = 2,9 − 3,2 − 1 = **−1,3**.

Kaikki lyönnit saadaan samaan "valuuttaan", jolloin voi verrata draivia, lähestymistä, lähipeliä ja puttausta keskenään.

## Miksi kierrostason tiedot eivät riitä

Tavalliset tilastot – väylät, GIR, putit – ovat kierrostason summia. Niistä **ei voi laskea SG:tä luotettavasti**, koska [Tutkimus/Asiantuntija]:

- **Puttien määrä** riippuu lähestymisestä: lyhyt lähestyminen viheriön reunaan antaa pitkän putin. Vähän putteja voi tarkoittaa huonoa lähestymistä ja hyvää lähipeliä.
- **Väylä osuttu/ei** ei kerro, oliko lyönti 250 m väylän reunaan vai 150 m keskelle.
- **GIR** ei kerro etäisyyttä reiästä.
- SG vaatii jokaisen lyönnin **lähtö- ja loppusijainnin**.

Lyöntikohtaiseen dataan tarvitaan sovellus tai anturi (esim. kaupalliset seurantajärjestelmät), tai manuaalinen kirjaus: jokaisesta lyönnistä etäisyys ja alusta.

> Vertailuryhmä vaikuttaa tulokseen: SG suhteessa tour-pelaajiin näyttää harrastajalle negatiiviselta kaikessa. Hyödyllisempi on verrata tasoitusryhmään tai omaan aiempaan.

## Missä 20 tasoituksen pelaaja menettää lyöntejä

Broadien analyysi: **pitkä peli** (yli ~90 m lyönnit: tiiltä ja lähestymiset) selittää noin kaksi kolmasosaa pelaajien välisistä tuloseroista – myös harrastajatasoilla [Tutkimus]. Lähestymiset ovat suurin yksittäinen erä. Lähipeli ja puttaus selittävät loput, mutta pienemmän osan kuin yleisesti uskotaan.

Tyypillisiä lyöntien menetyspaikkoja 20 tasoituksella [Asiantuntija, seurantadatan havainnot]:
- **Rangaistukset ja kadonneet pallot** tiiltä (OB, vesi): jokainen maksaa helposti 1,5–2 lyöntiä.
- **Lähestymiset 100–180 m**: pitkät ohilyönnit, lyhyeksi jäävät lyönnit, huonot sijainnit.
- **Toipumislyönnit**: ylihaastavat lyönnit puiden välistä.
- **3-putit** pitkiltä ensimmäisiltä puteilta.

Broadie on suositellut harrastajille 150 jaardin (noin 135 m) lähestymisten harjoittelua tärkeimpänä yksittäisenä lyöntinä [Asiantuntija].

## Mitä seurata ilman täyttä SG-dataa

Kirjaa jokaiselta kierrokselta:

1. **Rangaistuslyönnit** (ja mistä: tii / lähestyminen).
2. **Kadonneet pallot / OB**.
3. **Väylät** + ohilyönnin puoli (V/O) – ohilyönnin suunta on tärkeämpi kuin prosentti.
4. **GIR** ja **GIR + lähellä** (esim. viheriö tai alle 10 m reunasta).
5. **Up & down -%** (viheriön ohi → reikään kahdella).
6. **3-putit** ja ensimmäisen putin pituus.
7. **Tuplabogit tai huonommat** – ja mikä aiheutti ne.

Isoimmat yksittäiset hyödyt 20 tasoitukselta tulevat usein **tuplabogien välttämisestä** [Asiantuntija].

## Tulkinta

- Yksi kierros on hyvin pieni otos. Katso vähintään 5–10 kierroksen jaksoja.
- Kun data osoittaa saman ongelman 3–4 jaksossa peräkkäin, se on todellinen painopiste.`,
    practice:
      'Kirjaa jokaiselta kierrokselta rangaistukset, kadonneet pallot, väylät + ohilyönnin puoli, GIR, up & down, 3-putit ja tuplabogit syineen. Jos mahdollista, kirjaa myös lyöntikohtaiset sijainnit SG-laskentaa varten. Tee päätelmät 5–10 kierroksen jaksoista, ei yksittäisistä kierroksista.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Every Shot Counts: Using the Revolutionary Strokes Gained Approach to Improve Your Golf Performance and Strategy', author: 'Broadie M', year: 2014, type: 'kirja' },
      { title: 'Assessing golfer performance on the PGA TOUR', author: 'Broadie M', year: 2012, type: 'tutkimus', note: 'Interfaces 42(2).' },
      { title: 'Assessing golfer performance using Golfmetrics', author: 'Broadie M', year: 2008, type: 'tutkimus', note: 'Science and Golf V: Proceedings of the World Scientific Congress of Golf. Pitkä peli selittää suurimman osan tuloseroista myös harrastajilla.' },
    ],
    related: ['kenttastrategia', 'puttaamisen-perusteet', 'lahipelin-periaatteet', 'kehityksen-mittaaminen'],
    drills: ['sim-scoring-round', 'course-strategy-plan', 'putt-lag-zone', 'wedge-matrix', 'driver-fairway-game'],
    keywords: ['strokes gained', 'SG', 'Broadie', 'tilastot', 'GIR', 'up and down', '3-putti', 'rangaistus', 'tasoitus 20', 'pitkä peli'],
  },
  {
    id: 'kenttastrategia',
    title: 'Kenttästrategia: hajontakuvio, tähtäys ja mailavalinta',
    category: 'strategia',
    summary:
      'Tähtää hajontakuviosi keskikohta sinne, missä huonoimmatkin lyönnit maksavat vähiten. Tiiltä pituus kannattaa usein, mutta rangaistusalueet muuttavat laskelman. Lähestymisissä viheriön keskikohta on useimmiten paras kohde.',
    body: `## Hajontakuvio

Jokaisella pelaajalla jokaisella mailalla on **hajontakuvio** – ellipsi, johon esim. 80–90 % lyönneistä osuu. 20 tasoituksen pelaajalla draiverin kuvio voi olla 50–70 m leveä, 7-raudalla 30–40 m [Asiantuntija, seurantadatan havainnot; mittaa oma].

Strategian ydin: **et valitse, minne pallo menee – valitset, mihin kuvion keskikohta osuu**.

## Tähtäyksen valinta riskin perusteella

1. Kuvittele oma hajontakuviosi kohteen päälle.
2. Tunnista alueet, joissa lyönti maksaa paljon: OB, vesi, syvät bunkkerit, puut (rangaistus tai pakotettu toipumislyönti).
3. Siirrä tähtäyspiste niin, että kuvion huonoimmatkin lyönnit jäävät pois kalleimmilta alueilta – vaikka se tarkoittaisi tähtäämistä väylän reunaan tai viheriön ohi.

Broadien simulaatioissa optimaalinen tähtäys siirtyy selvästi poispäin rangaistusalueista, ja mitä suurempi hajonta, sitä suurempi siirto [Tutkimus]. Scott Fawcettin DECADE-järjestelmä soveltaa samaa periaatetta harrastajille [Asiantuntija].

## Tiiltä: turvallisuus vs. pituus

Broadien analyysin mukaan **pituus kannattaa tiiltä useimmiten**: pidempi draivi tarkoittaa lyhyempää lähestymistä, ja lähestymisen etäisyys vaikuttaa tulokseen enemmän kuin karheikko vs. väylä -ero tavallisessa karheikossa [Tutkimus]. Rautamaila tiiltä on usein huonompi valinta kuin draiveri, vaikka se osuisi väylälle useammin.

**Poikkeukset** [Asiantuntija]:
- OB tai vesi kapeassa kohdassa, johon draiveri ylettyy mutta lyhyempi maila ei.
- Väylä kapenee juuri draiverin alueella.
- Väylän ylittävä este (oja, vesi) draiverin pudotusalueella.

Laskelma: **rangaistusalueet maksavat, karheikko harvoin**. Jos draiverin kuvio mahtuu turvallisesti (ilman OB/vettä), draiveri on yleensä oikea valinta.

## Lähestyminen: viheriön keskelle

Harrastajan lähestymisten hajonta on suuri suhteessa viheriön kokoon. Viheriön keskikohtaan tähtääminen [Asiantuntija/Tutkimus]:

- maksimoi viheriöosumien todennäköisyyden,
- lyhentää keskimääräistä ensimmäistä puttia,
- vähentää lyhytpuolen ohilyöntejä (vaikeat chipit).

Tähtää lippuun vain, kun lippu on lähellä keskikohtaa tai kun olet hyvin lähellä (esim. wedge-matriisin tunnetulla etäisyydellä).

### Lyhyeksi jääminen
Harrastajat jäävät seurantadatan perusteella lähestymisissä useammin lyhyeksi kuin pitkäksi [Asiantuntija]. Syy: mailavalinta perustuu parhaisiin lyönteihin, ei keskiarvoon. Käytä **keskiarvo-carrya**, ei maksimia, ja huomioi lyhyeksi jäämisen hinta (etubunkkeri, vesi).

## Mailavalinta

- Tunne **keskiarvo carry ja hajonta** jokaiselle mailalle (simulaattori tai launch monitor talvella).
- Valitse maila, jonka keskiarvo carry vie kuvion keskikohdan kohteeseen.
- Epävarmassa tilanteessa: kumpi virhe on halvempi – pitkä vai lyhyt?

## Virheen jälkeen

- **Ota rangaistus vastaan ja palaa peliin**: puiden välistä tähdätty rako "joka menee joskus" maksaa keskimäärin enemmän kuin varma sivulyönti [Asiantuntija/Tutkimus].
- Älä yritä korjata kahta lyöntiä yhdellä. Tuplabogi on vahinko, triplabogi on usein strateginen virhe.
- Tarkista tunnetila ennen seuraavaa lyöntiä (ks. henkinen suorituskyky, post-shot-rutiini).

## Pelisuunnitelma

Tee ennen kierrosta jokaiselle reiälle suunnitelma: tiimaila, tähtäyspiste, vältettävä puoli. Kentällä noudata suunnitelmaa ja kirjaa poikkeamat. Tämä siirtää päätökset rauhalliseen tilaan ja vähentää kierroksen aikaista päätöstaakkaa [Asiantuntija].`,
    practice:
      'Mittaa talvella simulaattorissa oma hajontasi (keskiarvo carry + leveys) tärkeimmille mailoille. Tee kotikentälle reikäkohtainen pelisuunnitelma: maila, tähtäyspiste, vältettävä puoli. Lähestymisissä tähtää viheriön keskelle ja valitse maila keskiarvon, ei parhaan lyönnin mukaan.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Every Shot Counts', author: 'Broadie M', year: 2014, type: 'kirja', note: 'Optimaalinen tähtäys, pituuden arvo tiiltä.' },
      { title: 'Assessing golfer performance on the PGA TOUR', author: 'Broadie M', year: 2012, type: 'tutkimus', note: 'Interfaces 42(2).' },
      { title: 'DECADE Golf – kenttästrategiajärjestelmä', author: 'Fawcett S', type: 'asiantuntija', note: 'Hajontakuvioon perustuva tähtäys harrastajille.' },
    ],
    related: ['strokes-gained-ja-tilastot', 'varianssi-ja-toistettavuus', 'henkinen-suorituskyky', 'lahipelin-periaatteet'],
    drills: ['course-strategy-plan', 'driver-fairway-game', 'worst-ball-game', 'sim-scoring-round', 'wedge-matrix'],
    keywords: ['kenttästrategia', 'hajonta', 'shot pattern', 'tähtäys', 'mailavalinta', 'DECADE', 'draiveri tiiltä', 'viheriön keskelle', 'course management'],
  },
  // ───────────────────────────── HENKINEN ─────────────────────────────
  {
    id: 'henkinen-suorituskyky',
    title: 'Henkinen suorituskyky: rutiinit, tarkkaavaisuus ja paine',
    category: 'henkinen',
    summary:
      'Golfin henkinen puoli on taito, jota voi harjoitella: rutiinit, tarkkaavaisuuden suuntaaminen, paineensietokyky, itsepuhe ja tavoitteiden asettaminen. Choking liittyy usein siihen, että taitava pelaaja alkaa tarkkailla liikettään tietoisesti.',
    body: `## Rutiinit

**Lyöntiä edeltävä rutiini** vakioi valmistautumisen, ohjaa tarkkaavaisuuden tehtävään ja vähentää häiriöitä. Cotterillin (2010) katsauksen mukaan rutiinit ovat yhteydessä parempaan suoritukseen suljetuissa taidoissa, kuten golfissa [Tutkimus]. Rutiini kannattaa jakaa:

1. **Päätösvaihe** ("think box"): tilanne, maila, kohde, lentorata.
2. **Sitoutuminen**: valinta tehty – ei enää epäröintiä.
3. **Toteutus** ("play box"): yksi harjoitussvingi tai tuntuma, katse kohteeseen, lyönti.

Tahti on tärkeämpi kuin yksityiskohdat: rutiinin kesto pysyy suunnilleen samana [Asiantuntija].

**Lyönnin jälkeinen rutiini**: arvioi lyönti lyhyesti (hyvä → vahvista; huono → hyväksy, tunnista syy yhdellä sanalla, tee korjaava harjoitussvingi), sitten päästä irti. Sopii tunnetilan säätelyyn [Asiantuntija].

## Tarkkaavaisuus (Nideffer)

Nideffer (1976) kuvasi tarkkaavaisuutta kahdella ulottuvuudella: **laaja–kapea** ja **ulkoinen–sisäinen** [Tutkimus/teoria]:

- **Laaja-ulkoinen**: tilanteen arviointi (tuuli, kaltevuus, esteet).
- **Laaja-sisäinen**: suunnittelu, strategia.
- **Kapea-sisäinen**: tuntuma, mielikuva, hengitys.
- **Kapea-ulkoinen**: kohde, lyönti.

Rutiini kuljettaa laajasta kapeaan: tilanteen arvioinnista yhteen kohteeseen. **Quiet eye** -tutkimuksissa pidempi, vakaa katseen kiinnitys ennen ja aikana suoritusta liittyi parempaan puttaukseen, ja sitä voi harjoittaa (Vine ym. 2011) [Tutkimus].

## Choking

Beilock & Carr (2001) ja Beilock ym. (2002): taitavat golfaajat puttasivat huonommin, kun heidät ohjattiin tarkkailemaan liikkeensä yksityiskohtia, ja paremmin, kun huomio oli muualla. Aloittelijoilla tulos oli päinvastainen [Tutkimus]. Selitys: **eksplisiittinen monitorointi** – paine saa taitavan pelaajan tarkkailemaan automaattista liikettä, mikä häiritsee sitä.

Toinen mekanismi on **häiriö (distraction)**: huolet vievät työmuistia (Baumeister 1984; Beilock) [Tutkimus].

Mitä auttaa [Tutkimus/Asiantuntija]:
- Ulkoinen fokus (kohde, lentorata) tai kokonaisvaltainen tuntuma (esim. rytmi, yksi sana).
- Implisiittisesti tai analogioilla opittu liike.
- Harjoittelu paineen alla (seurauksia, pisteitä).
- Hyväksyntä: jännitys on normaalia, ei vaarallista.

## Rentous ja hengitys

- Hidas uloshengitys (pidempi kuin sisäänhengitys) ja noin 6 hengitystä minuutissa aktivoivat parasympaattista hermostoa ja lisäävät sykevälivaihtelua (Lehrer & Gevirtz 2014) [Tutkimus].
- Golfissa: yksi pitkä uloshengitys rutiinin alussa ja kävellessä lyönnille [Asiantuntija].
- Lihasjännitys: kevennä otetta ja hartioita tietoisesti ennen rutiinia, ei sen aikana.

## Itsepuhe

Hatzigeorgiadis ym. (2011) meta-analyysi: itsepuheen harjoittaminen parantaa urheilusuoritusta kohtalaisesti; **ohjaava** itsepuhe (esim. "pehmeä", "kohde") toimii erityisesti tarkkuustehtävissä ja **motivoiva** ("tämä on minun") voima- ja kestävyystehtävissä [Tutkimus]. Lyhyt, myönteinen, tehtävään liittyvä.

## Kilpailujännitys

Jännitys ei sinänsä heikennä suoritusta – tulkinta ratkaisee. Jännityksen tulkitseminen valmiudeksi ("olen valmis") on parempi kuin uhaksi [Tutkimus, vaihteleva]. Käytännössä: normalisoi ("kuuluu asiaan"), hengitä, palaa rutiiniin.

## Tavoitteiden asettaminen: prosessi vs. tulos

- **Tulostavoite**: tulos 85 tai sijoitus.
- **Suoritustavoite**: 9 väylää, alle 2 kolmosputtia.
- **Prosessitavoite**: täysi rutiini joka lyönnillä, sitoutuminen jokaiseen valintaan.

Kingston & Hardy (1997): golfaajat, joilla oli prosessitavoitteet, kehittyivät ja hallitsivat jännitystä paremmin kuin tulostavoiteryhmä [Tutkimus]. Kierroksen aikana prosessitavoitteet; tulostavoitteet suunnitteluun.

## Epäonnistumisten käsittely

- Erota lyönnin laatu ja päätöksen laatu: hyvä päätös + huono lopputulos on silti hyvä päätös.
- 10 sekunnin sääntö: tunne saa tulla, sitten post-shot-rutiini ja eteenpäin [Asiantuntija].
- Huonon reiän jälkeen: seuraavan tiin tavoite on yksinkertainen – rutiini ja turvallinen tähtäys.`,
    practice:
      'Rakenna ja harjoittele lyöntiä edeltävä rutiini (päätös → sitoutuminen → toteutus) ja lyönnin jälkeinen rutiini. Käytä kierroksella prosessitavoitteita ja kirjaa, kuinka monella lyönnillä rutiini toteutui. Harjoittele viikoittain paineen alla. Pidä hengitys rutiinin alussa.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Pre-performance routines in sport: current understanding and future directions', author: 'Cotterill S', year: 2010, type: 'tutkimus', note: 'International Review of Sport and Exercise Psychology 3(2).' },
      { title: 'Test of attentional and interpersonal style', author: 'Nideffer RM', year: 1976, type: 'tutkimus', note: 'Journal of Personality and Social Psychology 34(3).' },
      { title: 'On the fragility of skilled performance: What governs choking under pressure?', author: 'Beilock SL, Carr TH', year: 2001, type: 'tutkimus', note: 'Journal of Experimental Psychology: General 130(4).' },
      { title: 'When paying attention becomes counterproductive: Impact of divided versus skill-focused attention on novice and experienced performance of sensorimotor skills', author: 'Beilock SL, Carr TH, MacMahon C, Starkes JL', year: 2002, type: 'tutkimus', note: 'Journal of Experimental Psychology: Applied 8(1).' },
      { title: 'Quiet eye training facilitates competitive putting performance in elite golfers', author: 'Vine SJ, Moore LJ, Wilson MR', year: 2011, type: 'tutkimus', note: 'Frontiers in Psychology 2.' },
      { title: 'Self-talk and sports performance: A meta-analysis', author: 'Hatzigeorgiadis A, Zourbanos N, Galanis E, Theodorakis Y', year: 2011, type: 'tutkimus', note: 'Perspectives on Psychological Science 6(4).' },
      { title: 'Effects of different types of goals on processes that support performance', author: 'Kingston KM, Hardy L', year: 1997, type: 'tutkimus', note: 'The Sport Psychologist 11(3). Golfaajat.' },
      { title: 'Heart rate variability biofeedback: how and why does it work?', author: 'Lehrer PM, Gevirtz R', year: 2014, type: 'tutkimus', note: 'Frontiers in Psychology 5.' },
    ],
    related: ['training-vs-trusting', 'ulkoinen-vs-sisainen-fokus', 'implisiittinen-oppiminen-analogiat', 'kenttastrategia', 'kehityksen-mittaaminen'],
    drills: ['pre-shot-routine', 'post-shot-routine', 'pressure-putting-game', 'pressure-ladder', 'sim-scoring-round'],
    keywords: ['henkinen', 'rutiini', 'pre-shot', 'post-shot', 'tarkkaavaisuus', 'Nideffer', 'choking', 'Beilock', 'paine', 'hengitys', 'itsepuhe', 'tavoitteet', 'prosessitavoite', 'quiet eye'],
  },
  // ───────────────────────────── MITTAAMINEN ─────────────────────────────
  {
    id: 'kehityksen-mittaaminen',
    title: 'Kehityksen mittaaminen: keskiarvo, hajonta ja sattuma',
    category: 'mittarit',
    summary:
      'Paras lyönti kertoo potentiaalista, keskiarvo ja hajonta kertovat pelistä. Todellisen kehityksen erottaminen sattumasta vaatii riittävän otoksen, useamman session ja tiedon omasta päivien välisestä vaihtelusta.',
    body: `## Keskiarvo vs. paras lyönti

- **Paras lyönti** houkuttelee: "draiverini menee 240 m". Mutta kentällä pelaat keskiarvolla ja hajonnalla.
- **Keskiarvo** kertoo tyypillisen tuloksen.
- **Hajonta** (keskihajonta, SD) kertoo, kuinka paljon tulokset vaihtelevat keskiarvon ympärillä.
- **Mediaani** kestää yksittäisiä poikkeamia (yksi täysin epäonnistunut lyönti) paremmin kuin keskiarvo.

Esimerkki: 10 draivia, carry keskiarvo 215 m, SD 12 m. Noin kaksi kolmasosaa lyönneistä on välillä 203–227 m. Strategia ja mailavalinta rakennetaan tämän varaan, ei parhaan lyönnin (238 m).

## Toistettavuus

Kehitys näkyy usein ensin **hajonnan pienenemisenä** ennen keskiarvon nousua. Esim. osumakohdan SD pienenee → smash factor nousee → pallon nopeus nousee keskimäärin, vaikka mailanpään nopeus pysyy samana [Asiantuntija].

## Otoskoko

Keskiarvon epävarmuus pienenee otoskoon neliöjuuren mukaan. **Keskivirhe** (SE) = SD / √n [Tutkimus, tilastotiede].

- SD 12 m, 5 lyöntiä → SE ≈ 5,4 m
- SD 12 m, 10 lyöntiä → SE ≈ 3,8 m
- SD 12 m, 20 lyöntiä → SE ≈ 2,7 m

Kahden keskiarvon ero, joka on pienempi kuin noin 2 × SE, on hyvin todennäköisesti sattumaa. Siksi 5 lyönnin vertailu ei kerro juuri mitään 5–8 metrin eroista.

## Päivien välinen vaihtelu

Sama pelaaja, sama protokolla, eri päivä → eri tulos. Syitä: uni, lämpötila, lämmittely, motivaatio, edellisen päivän kuorma. Esim. mailanpään nopeus voi vaihdella päivästä toiseen 1–2 mph ilman, että mikään on muuttunut [Asiantuntija].

Hopkins (2000) kuvaa **mittausvirheen** (typical error) ja **pienimmän merkityksellisen muutoksen** käsitteet: muutos on todellinen vasta, kun se ylittää mittauksen normaalin vaihtelun [Tutkimus].

### Oman vaihtelun selvittäminen
1. Tee sama testi (esim. 10 draivin nopeus, sama lämmittely) 3 eri päivänä normaalin harjoittelun aikana.
2. Laske päivien keskiarvojen vaihtelu.
3. Tämä on "kohinatasosi". Muutos, joka on selvästi suurempi, on todennäköisesti todellinen.

## Milloin kehitys on todellista

Käytännön kriteerit [Asiantuntija, tilastollisiin periaatteisiin perustuen]:

- **Vähintään 3 erillistä sessiota**, joissa uusi taso toistuu.
- Ero on suurempi kuin oma päivien välinen vaihtelu.
- Testi tehtiin **samalla protokollalla** (lämmittely, laite, maila, pallot, kellonaika, olosuhteet).
- Tulos säilyy myös ilman välitöntä harjoittelua (retentio) ja siirtyy uuteen tilanteeseen (simulaattorikierros, kenttä).

## Yleisiä virheitä

- **Uutuusvaikutus**: uusi ajatus tuottaa muutaman hyvän lyönnin, koska tarkkaavaisuus ja motivaatio nousevat. Vaikutus haihtuu usein päivissä [Asiantuntija].
- **Regressio keskiarvoon**: poikkeuksellisen huonon päivän jälkeen seuraava on todennäköisesti parempi – teit mitä tahansa. Tämä houkuttelee uskomaan, että muutos auttoi [Tutkimus, tilastollinen ilmiö].
- **Valikoiva muisti**: hyvät lyönnit muistetaan, huonot unohdetaan. Kirjaa kaikki.
- **Liian monta muuttujaa**: uusi maila + uusi tekniikka + uusi lämmittely samaan aikaan → et tiedä, mikä vaikutti.

## Mitä seurata (esimerkki)

- **Nopeus**: mailanpään nopeus (3 parhaan keskiarvo + kaikkien keskiarvo), smash factor.
- **Osuma**: osumakohdan hajonta (impact tape tai launch monitor), smash factor.
- **Suunta**: lähtösuunnan SD, kaarevuuden SD.
- **Etäisyys**: carry keskiarvo ja SD per maila.
- **Lähipeli/putt**: onnistumisprosentti per etäisyys vakioidussa testissä.
- **Kenttä**: ks. strokes gained ja tilastot.`,
    practice:
      'Kirjaa kaikista testeistä keskiarvo, SD ja otoskoko – ei pelkkää parasta lyöntiä. Selvitä oma päivien välinen vaihtelusi tekemällä sama testi kolmena päivänä. Hyväksy kehitys vasta, kun se toistuu vähintään 3 sessiossa ja ylittää kohinatason.',
    evidence: 'tutkimus',
    sources: [
      { title: 'Measures of reliability in sports medicine and science', author: 'Hopkins WG', year: 2000, type: 'tutkimus', note: 'Sports Medicine 30(1). Typical error ja pienin merkityksellinen muutos.' },
      { title: 'Every Shot Counts', author: 'Broadie M', year: 2014, type: 'kirja', note: 'Keskiarvon ja hajonnan merkitys strategiassa.' },
    ],
    related: ['swing-lab-metodologia', 'oppiminen-vs-suoritus', 'varianssi-ja-toistettavuus', 'strokes-gained-ja-tilastot', 'nopeusharjoittelu-tutkimus'],
    drills: ['speed-baseline-test', 'driver-center-strike', 'strike-location-ladder', 'putt-ladder-distance', 'wedge-matrix'],
    keywords: ['mittaaminen', 'keskiarvo', 'keskihajonta', 'hajonta', 'otoskoko', 'keskivirhe', 'päivien välinen vaihtelu', 'typical error', 'regressio keskiarvoon', 'kehitys'],
  },
  {
    id: 'swing-lab-metodologia',
    title: 'Swing Lab: miten svingiajatuksia testataan luotettavasti',
    category: 'mittarit',
    summary:
      'Svingiajatuksen testaaminen on pieni koe yhdellä koehenkilöllä. Vakioitu lämmittely, vuorotteleva ABBA-järjestys, riittävä pallomäärä, useampi päivä ja lopuksi kenttä- ja painetesti erottavat todellisen vaikutuksen sattumasta ja uutuusvaikutuksesta.',
    body: `## Miksi metodologia

Kun kokeilet uutta ajatusta rangella ja viisi seuraavaa lyöntiä ovat hyviä, houkutus uskoa löytäneensä ratkaisun on suuri. Mutta lämmittely, väsymys, uutuusvaikutus ja sattuma tuottavat samanlaisia vaikutelmia. Swing Lab -testi on **yhden hengen koe (n-of-1)**, ja sen pitää hallita samoja harhoja kuin tutkimuksen [Asiantuntija, kokeellisen tutkimuksen periaatteet].

## A/B-asetelma

- **A** = vertailu (nykyinen svingi tai nykyinen ajatus).
- **B** = testattava ajatus (esim. hypoteesi C, D tai E).
- Mitataan samat mittarit molemmista: osumakohta, smash factor, lähtösuunta, kaarevuus, mailanpään nopeus, carry – valitse 2–3 päämittaria etukäteen.

Päätä etukäteen, mikä tulos ratkaisee. Muuten valitset jälkikäteen sen mittarin, joka näyttää parhaalta [Tutkimus, yleinen tutkimusmenetelmä].

## Lämmittely

Vakioi lämmittely: sama rutiini, sama määrä palloja ennen testiä. Ilman tätä ensimmäinen testattava ehto kärsii aina "kylmyydestä" [Asiantuntija].

## Järjestysvaikutus ja väsymys

Jos lyöt ensin 20 A:ta ja sitten 20 B:tä, B kärsii väsymyksestä tai hyötyy lämpenemisestä. Ratkaisut:

### ABBA-rakenne
Lyö blokit järjestyksessä A–B–B–A (esim. 5 palloa per blokki). Lineaarinen muutos (väsymys, lämpeneminen) jakautuu tasan molemmille ehdoille [Tutkimus, kokeellinen asetelma].

### Satunnaistus
Vaihtoehtoisesti arvo ehto ennen jokaista blokkia (kolikko tai sovellus). Satunnaistus hallitsee myös ei-lineaariset muutokset paremmin, mutta vaatii enemmän toistoja.

### Pienet blokit
3–5 lyönnin blokit ovat käytännöllisiä: tarpeeksi pitkä, että ajatus ehtii "asettua", ja tarpeeksi lyhyt, että väsymys tasoittuu.

## Otoskoko

- **10–20 palloa per ehto per päivä** on käytännöllinen minimi [Asiantuntija].
- Laske keskiarvo ja SD; vertaa eroa keskivirheeseen (ks. kehityksen mittaaminen).
- Suuret erot (esim. smash factor 1,38 vs. 1,45) näkyvät pienelläkin otoksella; pienet erot (carry 3 m) vaativat paljon lyöntejä ja useita päiviä.

## Olosuhteet

- Sama mittalaite, sama maila, samat pallot.
- Simulaattori: sama kalibrointi ja asetukset.
- Ulkona: tuuli ja lämpötila – vertaa ehtoja samassa sessiossa, ei eri päivien ulkosessioiden välillä.

## Useampi päivä

Yksi päivä ei riitä. Toista testi **vähintään 3 erillisenä päivänä** [Asiantuntija]. Uutuusvaikutus (uusi ajatus = lisää tarkkaavaisuutta ja motivaatiota) laimenee yleensä muutamassa päivässä. Jos B on edelleen parempi kolmantena päivänä, vaikutus on uskottavampi. Testaa yksi hypoteesi päivässä – kilpailevat liikemallit samana päivänä voivat häiritä toisiaan.

## Kenttäsiirto

Rangen tulos ei vielä kerro pelistä. Seuraava vaihe:
- Simulaattorikierros tai "pelaa kenttää rangella" B-ajatuksella: yksi pallo, täysi rutiini, vaihtuvat mailat.
- Kenttäkierros: kirjaa väylät, rangaistukset, lähestymisten laatu.

## Painetesti

Lopullinen testi: toimiiko ajatus, kun lyönneillä on seurauksia? [Asiantuntija/Tutkimus, ks. choking]
- Pisteytetty harjoite (esim. tikapuut, joissa epäonnistuminen palauttaa alkuun).
- Vedonlyönti itsensä kanssa tai kaverin kanssa.
- Jos ajatus hajoaa paineen alla, se saattaa olla liian eksplisiittinen – yritä tiivistää se mielikuvaksi.

## Rehellinen tulkinta

- **B parempi kaikissa vaiheissa** → ota käyttöön, seuraa 4 viikkoa.
- **B parempi rangella, ei kentällä** → harjoitustilan työkalu, ei peliajatus.
- **Ei eroa** → valitse se, joka tuntuu yksinkertaisemmalta tai on terveellisempi kuormitukselle.
- **B huonompi** → hylkää tai muokkaa. Myös hylätty hypoteesi on hyödyllinen tulos.

> Käyttäjän hypoteesit C, D ja E ovat testattavia oletuksia. Niitä ei tulkita "oikeiksi" tai "vääriksi" yhden session perusteella.`,
    practice:
      'Valitse 2–3 päämittaria etukäteen. Vakioi lämmittely. Lyö A–B–B–A-blokit (3–5 palloa) tai satunnaista, yhteensä 10–20 palloa per ehto. Toista vähintään 3 päivänä. Siirrä paras vaihtoehto simulaattorikierrokselle, kentälle ja painetestiin ennen kuin otat sen pysyvästi käyttöön.',
    evidence: 'asiantuntija',
    sources: [
      { title: 'Measures of reliability in sports medicine and science', author: 'Hopkins WG', year: 2000, type: 'tutkimus', note: 'Sports Medicine 30(1). Mittausvirhe ja merkityksellinen muutos.' },
      { title: 'Learning versus performance: An integrative review', author: 'Soderstrom NC, Bjork RA', year: 2015, type: 'tutkimus', note: 'Perspectives on Psychological Science 10(2). Harjoitussuoritus vs. pysyvä oppiminen.' },
      { title: 'On the fragility of skilled performance: What governs choking under pressure?', author: 'Beilock SL, Carr TH', year: 2001, type: 'tutkimus', note: 'Painetestin perustelu.' },
    ],
    related: ['kehityksen-mittaaminen', 'oppiminen-vs-suoritus', 'palautteen-maara-ja-ajoitus', 'training-vs-trusting', 'uni-ja-motorinen-oppiminen'],
    drills: ['speed-baseline-test', 'pressure-ladder', 'start-line-gate', 'strike-location-ladder', 'elbow-direction-check', 'right-arm-rotation', 'tennis-two-hand-swing'],
    keywords: ['Swing Lab', 'A/B-testi', 'ABBA', 'satunnaistus', 'järjestysvaikutus', 'uutuusvaikutus', 'otoskoko', 'hypoteesi', 'painetesti', 'n-of-1'],
  },
  // ───────────────────────────── TALVI ─────────────────────────────
  {
    id: 'talviharjoittelu-suomessa',
    title: 'Talviharjoittelu Suomessa: simulaattori, halli, matot ja valo',
    category: 'jaksotus',
    summary:
      'Suomen talvi (marras–huhtikuu) on paras aika rakentaa voimaa, nopeutta ja tekniikkaa, mutta simulaattori, halli ja matot tuovat omat rajoituksensa ja kuormitusriskinsä. Valo ja vireys vaativat erityistä huomiota.',
    body: `## Talven mahdollisuus

Kesällä kenttä, kilpailut ja palautuminen vievät suurimman osan ajasta. Talvi on aikaa [Asiantuntija]:

- **Fyysiselle kehitykselle**: voima, teho, nopeus, liikkuvuus.
- **Tekniikan rakentamiselle**: ilman tulospainetta.
- **Datalle**: simulaattori ja launch monitor antavat tarkkaa tietoa hajonnasta ja etäisyyksistä.

## Simulaattori

**Vahvuudet**:
- Tarkka palaute (pallon nopeus, laukaisukulma, spin, lähtösuunta, usein myös mailadata).
- Etäisyyksien ja hajonnan mittaaminen (wedge-matriisi, mailakohtaiset carryt).
- Kenttäkierrokset satunnaista harjoittelua varten.

**Rajoitukset** [Asiantuntija]:
- Lentoratamallit ja mittausjärjestelmät vaihtelevat; erityisesti kaarevuus ja spin voivat poiketa todellisesta. Vertaa samassa laitteessa, ei eri laitteiden välillä.
- Ei kaltevia alustoja, ei tuulta, ei karheikkoa.
- Lähipeli ja puttaus heikosti simuloituja.
- Palautteen ylitarjonta: ks. palautteen määrä ja ajoitus – peitä näyttö osaksi aikaa.

## Halli

- Lyhyt lentomatka verkkoon: lentorata näkyy vain alkuosaltaan. Keskity osumaan, lähtösuuntaan ja tuntumaan.
- Usein viileä: pidempi lämmittely.
- Lähipelialueet ja puttausviheriöt: hyödynnä, koska lähipeli rapistuu talvella helposti.

## Matot ja ranteen kuormitus

Matto ei anna periksi kuten nurmi. Paksussa osumassa (maa ennen palloa) maila pomppaa tai pysähtyy, ja isku välittyy ranteeseen, kyynärpäähän ja olkapäähän [Asiantuntija]. Lisäksi matto "antaa anteeksi" paksuja osumia, koska maila liukuu pallolle – osumapalaute on harhaanjohtava.

Käytännön ohjeet:
- Laadukas, iskua vaimentava matto; vaihda kulunut.
- Rautoja välillä tiiltä tai matalalta tiiltä.
- **Pallomäärä**: aloita talvi maltillisesti ja nosta vähitellen (esim. 100 → 150 → 200 palloa/sessio viikkojen aikana). Vältä yli 300 pallon sessioita [Asiantuntija].
- Tauot: 10 lyöntiä → lyhyt tauko.
- Seuraa ranteen ja kyynärpään tuntemuksia (liikennevalomalli).
- Osumapalautteeseen viiva-, jauhe- tai teippimerkki matolle tai impact tape.

## Kotiharjoittelu

Ilman palloa tai pehmeillä palloilla [Asiantuntija]:
- **Hogan-minisvingit** ilman mailaa ja mailan kanssa – peili tai video.
- Hidastetut svingit ja asentotarkistukset (videolla, valikoidusti).
- Puttausmatto: aloitussuunta (portti), lyhyet putit.
- Liikkuvuus ja olkapäärutiinit päivittäin.
- Kuminauha- ja kuntopallotyöt.

Kotiharjoittelu on erinomainen tapa lisätä tekniikan toistoja ilman pallojen ja mattojen kuormitusta.

## Valo ja vireys

Suomen pimeä kausi vaikuttaa vuorokausirytmiin, mielialaan ja vireyteen:

- **Aamun valo**: ulkoilu valoisaan aikaan tai kirkasvalolamppu aamulla. Kirkasvalohoidolla on näyttöä kaamosmasennuksen oireiden lievittämisessä (Golden ym. 2005) [Tutkimus].
- **Säännöllinen rytmi**: sama heräämisaika, harjoitukset mieluiten samaan aikaan päivästä.
- **Iltaharjoitukset**: kirkas hallivalo ja kova kuormitus myöhään illalla voivat siirtää nukahtamista. Jätä aikaa rauhoittumiselle.
- **D-vitamiini**: talvella iho ei tuota sitä auringosta. Tarkista ajantasainen suositus Ruokavirastolta [Asiantuntija].

## Talven riskit

- **Liikaa palloja liian aikaisin** → rasitusvammat (ks. rasitusvammat ja kipu).
- **Tekniikkasilmukka**: viikko viikolta uusi ajatus ilman testausta → keväällä ei luotettavaa svingiä. Käytä Swing Lab -metodologiaa.
- **Lähipelin unohtaminen**.
- **Kuntosali vie palautumisen** → lyönnit huononevat → lisää palloja. Seuraa kokonaiskuormaa.

## Kevään siirtymä

Huhti–toukokuussa: ensimmäiset kenttäkierrokset nurmelta lyöden, matto vaihtuu oikeaan alustaan (osuma voi aluksi tuntua erilaiselta), pallomäärät tasaantuvat, simulaattorin etäisyydet tarkistetaan oikeassa lennossa.`,
    practice:
      'Talven runko: 2–3 sali/nopeussessiota, simulaattori/halli tekniikkaan ja dataan, kotiharjoittelu päivittäin (minisvingit, puttaus, liikkuvuus). Nosta mattopallojen määrää vähitellen ja seuraa rannetta. Ota aamuvaloa. Tarkista simulaattorin etäisyydet keväällä ulkona.',
    evidence: 'asiantuntija',
    sources: [
      { title: 'The efficacy of light therapy in the treatment of mood disorders: a review and meta-analysis of the evidence', author: 'Golden RN ym.', year: 2005, type: 'tutkimus', note: 'American Journal of Psychiatry 162(4).' },
      { title: 'Golf injuries: a review of the literature', author: 'McHardy A, Pollard H, Luo K', year: 2006, type: 'tutkimus', note: 'Sports Medicine 36(2). Rasitusvammojen yleisyys.' },
      { title: 'Ruokavirasto – ravitsemussuositukset (D-vitamiini)', type: 'verkkosivu', note: 'Tarkista ajantasainen suositus.' },
    ],
    related: ['jaksotus-golfissa', 'rasitusvammat-ja-kipu', 'palautuminen-ja-uni', 'palautteen-maara-ja-ajoitus', 'swing-lab-metodologia', 'kuormituksen-hallinta'],
    drills: ['hogan-mini-noclub', 'hogan-mini-club', 'warmup-gym', 'wrist-flex-ext', 'sim-scoring-round', 'putt-start-gate', 'wedge-matrix'],
    keywords: ['talvi', 'simulaattori', 'halli', 'matto', 'ranne', 'kotiharjoittelu', 'valo', 'kaamos', 'kirkasvalolamppu', 'Suomi', 'pallomäärä'],
  },
];

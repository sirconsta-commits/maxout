/**
 * Max Out – sisältömalli (content schema).
 * Kaikki harjoite-, testi- ja tietopankkisisältö noudattaa näitä tyyppejä.
 * Sisältö on staattista dataa, joka paketoidaan sovellukseen ja toimii offline.
 */

/** Näytön taso – erottaa todetun tiedon mielikuvista ja hypoteeseista. */
export type EvidenceLevel =
  | 'tutkimus'          // vertaisarvioitu tutkimusnäyttö
  | 'asiantuntija'      // laajasti hyväksytty asiantuntija-/valmennuskonsensus
  | 'valmennusmielikuva'// toimiva tuntuma/mielikuva, ei väite mekaniikasta
  | 'hypoteesi';        // testattava oletus (esim. käyttäjän omat svingiajatukset)

export type DrillCategory =
  | 'swing'      // svingin rakentaminen (Hogan-polku)
  | 'driver'     // draiveri: osuma, lähtö, hajonta
  | 'speed'      // nopeusharjoittelu (overspeed, nopeussetit)
  | 'irons'      // rauta- ja puulyönnit, lentokaaret, alustat
  | 'wedges'     // wedge-matriisi, täysi/osa-lyönnit
  | 'shortgame'  // chip, pitch, lob
  | 'bunker'
  | 'putting'
  | 'strategy'   // kenttästrategia, harjoituskierrokset
  | 'mental'     // rutiinit, keskittyminen, paine
  | 'strength'   // voima
  | 'power'      // räjähtävyys, heitot, hypyt
  | 'mobility'   // liikkuvuus
  | 'warmup'     // lämmittelyt
  | 'recovery'   // palautuminen
  | 'analysis'   // analysointi (video, tilastot, viikkokatsaus)
  | 'play';      // pelaaminen (kenttä / simulaattori)

export type Equipment =
  | 'none' | 'club' | 'balls' | 'net' | 'mat' | 'launch-monitor' | 'simulator' | 'alignment-sticks'
  | 'impact-tape' | 'speed-sticks' | 'putter' | 'putting-mat' | 'gate' | 'tees' | 'coins'
  | 'band' | 'mini-band' | 'cable' | 'dumbbells' | 'kettlebell' | 'barbell' | 'trap-bar'
  | 'medball' | 'wall' | 'bench' | 'box' | 'pullup-bar' | 'grip-trainer' | 'plate' | 'foam-roller' | 'stick';

export type Location = 'home' | 'range' | 'sim' | 'gym' | 'course' | 'green' | 'shortgame-area' | 'bunker';

export type MetricType = 'count' | 'percent' | 'number' | 'time' | 'scale' | 'speed' | 'distance' | 'pass';

export interface DrillMetric {
  /** Lyhyt nimi, esim. "Osumia keskelle / 10" */
  label: string;
  type: MetricType;
  unit?: string;            // 'mph', 'm', '%', 's', 'kg', '/10'
  /** Ihmisluettava tavoite, esim. "8/10" */
  target?: string;
  /** Numeerinen raja onnistumiselle (käytetään etenemissääntöihin) */
  targetValue?: number;
  higherIsBetter?: boolean; // oletus true
}

export interface DrillDose {
  sets?: number;
  /** Toistot, voi olla esim. "8–10" tai "20 palloa" */
  reps?: string;
  /** Kesto minuutteina (koko harjoite) */
  durationMin: number;
  /** Lepo sarjojen välillä sekunteina */
  restSec?: number;
  /** Pallomäärä, jos käytetään palloja */
  balls?: number;
  /** Työaika sekunteina (aikapohjaiset sarjat, esim. pito 30 s) */
  workSec?: number;
  /** Puolittain tehtävä (vasen/oikea) */
  perSide?: boolean;
}

export interface Drill {
  /** Uniikki kebab-case id, esim. "hogan-mini-swing" */
  id: string;
  name: string;
  category: DrillCategory;
  /** Etenemispolku, johon harjoite kuuluu (ks. TRACKS) */
  track?: string;
  /** Vaihe polulla (1 = ensimmäinen) */
  phase?: number;
  /** Yksi selkeä lause: mitä tällä haetaan */
  goal: string;
  /** 2–4 lyhyttä suoritusohjetta harjoitustilanteeseen (max ~12 sanaa / ohje) */
  cues: string[];
  /** Yksi lyhyt "swing thought" tai tuntuma, valinnainen */
  feel?: string;
  dose: DrillDose;
  club?: string;
  /** 1 = hyvin kevyt … 5 = maksimaalinen */
  intensity: 1 | 2 | 3 | 4 | 5;
  intensityNote?: string;
  metric: DrillMetric;
  successCriteria: string;
  commonErrors: string[];
  /** Milloin siirrytään seuraavaan vaiheeseen */
  progression: string;
  /** Helpotus, jos ei onnistu */
  regression?: string;
  nextId?: string;
  /** Vaihtoehtoiset harjoitteet (id:t) samaan tarkoitukseen */
  alternatives?: string[];
  equipment: Equipment[];
  locations: Location[];
  /** Animaatioklipin id (ks. src/anim/clips.ts) */
  animation?: string;
  /** Syvällinen tekninen selitys – näytetään vain pyydettäessä. Kevyt markdown: ## otsikot, - listat, **lihavointi** */
  deep?: string;
  evidence: EvidenceLevel;
  sources?: string[];
  /** Turvallisuushuomio (näytetään aina, jos annettu) */
  safety?: string;
  tags?: string[];
  /** YouTube-hakulauseke (ei keksittyjä videolinkkejä – vain haku) */
  searchQuery?: string;
  /** Vahvistetut videolinkit (vain käyttäjän antamat tai varmistetut) */
  videos?: { url: string; title: string; note?: string }[];
  /** Kohdelihakset (voima/liikkuvuus) */
  muscles?: string[];
}

export interface Track {
  id: string;
  name: string;
  category: DrillCategory;
  description: string;
}

export type AssessmentArea = 'mobility' | 'strength' | 'balance' | 'core' | 'speed' | 'power' | 'health';

export interface AssessmentTest {
  id: string;
  name: string;
  area: AssessmentArea;
  /** Mitä testi kertoo golfin kannalta */
  purpose: string;
  /** Suoritusohjeet vaiheittain */
  howTo: string[];
  measure: { type: 'pass3' | 'cm' | 'deg' | 'sec' | 'kg' | 'reps' | 'mph' | 'm' | 'scale'; unit?: string };
  /** Mitataanko vasen ja oikea erikseen */
  bilateral: boolean;
  /** Tulkintarajat. pass3: 0 = ei onnistu, 1 = osittain, 2 = onnistuu. Numeeriset: good/ok-rajat. */
  thresholds?: { good: number; ok: number; higherIsBetter: boolean };
  /** Puolieron raja (%), jonka ylittyessä huomautetaan */
  asymmetryPct?: number;
  interpretation: string;
  /** Harjoitteet (drill id), jotka lisätään ohjelmaan, jos tulos on rajoittunut */
  ifLimited: string[];
  equipment: Equipment[];
  safety?: string;
  animation?: string;
  evidence: EvidenceLevel;
  sources?: string[];
}

export type ArticleCategory =
  | 'biomekaniikka' | 'mailan-toiminta' | 'nopeus' | 'osuma' | 'pallon-lento' | 'draiveri-vs-raudat'
  | 'lavan-hallinta' | 'motorinen-oppiminen' | 'jaksotus' | 'voima' | 'nopeusharjoittelu' | 'liikkuvuus'
  | 'palautuminen' | 'lahipeli' | 'puttaaminen' | 'strategia' | 'henkinen' | 'mittarit' | 'valineet'
  | 'hogan' | 'kasivarret' | 'ravinto' | 'terveys';

export interface Source {
  title: string;
  author?: string;
  year?: number;
  url?: string;
  /** Mitä lähde tukee */
  note?: string;
  type: 'tutkimus' | 'kirja' | 'asiantuntija' | 'video' | 'verkkosivu';
}

export interface Article {
  id: string;
  title: string;
  category: ArticleCategory;
  /** 1–2 lauseen tiivistelmä */
  summary: string;
  /** Kevyt markdown: ## otsikot, ### alaotsikot, - listat, **lihavointi**, > huomio. Ei HTML:ää. */
  body: string;
  /** Käytännön sovellus: mitä tämä tarkoittaa omassa harjoittelussa */
  practice: string;
  evidence: EvidenceLevel;
  /** Jos artikkelissa on eri näyttötason väitteitä, ne merkitään tekstissä [Tutkimus], [Asiantuntija], [Mielikuva], [Hypoteesi] */
  sources: Source[];
  related?: string[];   // muiden artikkelien id:t
  drills?: string[];    // liittyvät harjoitteet
  keywords?: string[];  // haun apusanat
}

export interface GlossaryTerm {
  id: string;
  term: string;
  en?: string;
  definition: string;
  practical: string;
  /** Tyypillinen vaihteluväli/arvo, esim. draiverin smash factor 1.45–1.50 */
  typical?: string;
  articleId?: string;
}

/** Swing Lab – testattava lyöntiajatus. */
export interface SwingHypothesis {
  id: string;
  /** Lyhyt koodi, esim. 'A' */
  code: string;
  name: string;
  /** 1–2 lausetta: mitä ajatus on */
  summary: string;
  /** 1–3 lyhyttä lyöntiajatusta testin aikana */
  cues: string[];
  /** Mitä pitäisi tuntua, jos ajatus toimii */
  whatToFeel: string;
  /** Syvä biomekaaninen erittely (markdown). Erottaa nivelliikkeet toisistaan. */
  biomechanics: string;
  /** Mahdolliset riskit / väärintulkinnat */
  risks: string[];
  /** Mitä katsoa omalta videolta (DTL = takaa kohdelinjalta, FO = edestä) */
  videoCheckpoints: string[];
  /** Mitkä mittarit kertovat, toimiiko ajatus */
  keyMetrics: string[];
  evidence: EvidenceLevel;
  drills: string[];
  sources?: Source[];
  /** Onko käyttäjän itse lisäämä */
  custom?: boolean;
}

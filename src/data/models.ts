/**
 * Max Out – käyttäjädatan tietomalli.
 * Kaikki tallennetaan laitteen IndexedDB:hen (ei palvelinta).
 * SCHEMA_VERSION kasvaa aina kun rakenne muuttuu; migraatiot: src/data/migrations.ts
 */
import type { Drill, DrillCategory, Equipment, Location, SwingHypothesis } from '../content/types';

export const SCHEMA_VERSION = 1;

/** YYYY-MM-DD paikallista aikaa */
export type ISODate = string;

export type AllocKey = 'swing' | 'sim' | 'course' | 'putting' | 'shortgame' | 'fitness' | 'analysis';
export type Allocation = Record<AllocKey, number>; // tunteja viikossa

export type SeasonMode = 'auto' | 'winter' | 'season';

export interface Profile {
  id: 'me';
  name: string;
  age: number;
  sex: 'male';
  handicap: number;
  clubSpeedEstimate: number;
  clubSpeedVerified: boolean;
  bestScores: { red?: number; yellow?: number; white?: number };
  bodyWeightKg?: number;
  heightCm?: number;
  dominantHand: 'right' | 'left';
  weeklyHoursBudget: number;
  /** 0 = maanantai … 6 = sunnuntai */
  restDays: number[];
  equipment: Equipment[];
  locations: Location[];
  seasonMode: SeasonMode;
  winterAllocation: Allocation;
  seasonAllocation: Allocation;
  /** Talvijakson (16 vko) aloituspäivä (maanantai) */
  winterStart: ISODate;
  /** Pelikauden aloitus (maanantai) */
  seasonStart: ISODate;
  /** Polkujen nykyiset vaiheet, esim. { 'swing-core': 2 } */
  trackPhase: Record<string, number>;
  injuries: string;
  painAreas: BodyArea[];
  onboarded: boolean;
  createdAt: string;
  updatedAt: string;
}

export type BodyArea = 'shoulder-r' | 'shoulder-l' | 'elbow-r' | 'elbow-l' | 'wrist-r' | 'wrist-l' | 'neck' | 'upper-back' | 'lower-back' | 'hip' | 'knee' | 'ankle' | 'other';

export interface Settings {
  id: 'app';
  theme: 'dark' | 'light' | 'system';
  sound: boolean;
  haptics: boolean;
  keepAwake: boolean;
  lastBackupAt?: string;
  backupReminderDays: number;
  showDemoData: boolean;
  installedHintDismissed?: boolean;
}

export interface CheckIn {
  id: string;
  date: ISODate;
  createdAt: string;
  sleepH: number;
  sleepQ: number;      // 1–5
  energy: number;      // 1–5
  soreness: number;    // 1–5 (5 = erittäin arka)
  pain: number;        // 0–10
  painAreas: BodyArea[];
  painSharp: boolean;
  motivation: number;  // 1–5
  stress: number;      // 1–5 (5 = erittäin stressaantunut)
  recovery: number;    // 1–5
  availableMin: number;
  note?: string;
  demo?: boolean;
}

export interface PlannedBlock {
  id: string;
  drillId: string;
  durationMin: number;
  sets?: number;
  reps?: string;
  balls?: number;
  note?: string;
  /** 1 = tärkein (säilyy ajan lyhentyessä) … 3 = karsitaan ensin */
  priority: 1 | 2 | 3;
}

export type SessionKind = 'swing' | 'speed' | 'strength' | 'putting' | 'shortgame' | 'sim' | 'course' | 'analysis' | 'mobility' | 'test' | 'custom';

export interface PlannedSession {
  id: string;
  date: ISODate;
  /** Järjestys päivän sisällä */
  order: number;
  kind: SessionKind;
  title: string;
  focus: string;       // päivän tärkein tavoite tälle sessiolle
  why: string;         // perustelu
  blocks: PlannedBlock[];
  durationMin: number;
  intensity: 1 | 2 | 3 | 4 | 5;
  status: 'planned' | 'done' | 'skipped';
  /** Käyttäjä on muokannut → generaattori ei ylikirjoita */
  edited: boolean;
  completedSessionId?: string;
  weekKey: string;
  demo?: boolean;
}

export interface SetLog {
  reps?: number;
  weightKg?: number;
  value?: number;      // harjoitteen mittarin arvo
  timeSec?: number;
  side?: 'L' | 'R';
  rir?: number;
}

export interface EntryLog {
  drillId: string;
  sets: SetLog[];
  metricValue?: number;
  /** Täyttikö harjoitteen onnistumiskriteerin (käyttäjän arvio tai laskettu) */
  success?: boolean;
  feel?: number;       // 1–5 kuinka hyvältä tuntui
  note?: string;
  skipped?: boolean;
  swappedFrom?: string;
  durationMin?: number;
}

export interface WorkoutSession {
  id: string;
  plannedId?: string;
  date: ISODate;
  startedAt: string;
  endedAt: string;
  durationMin: number;
  kind: SessionKind;
  title: string;
  entries: EntryLog[];
  rpe: number;         // 1–10 session-RPE
  feel?: number;
  notes?: string;
  painDuring?: number;
  demo?: boolean;
}

export interface Shot {
  id: string;
  /** Lab-sessio tai lyöntidatasessio */
  sessionId: string;
  date: ISODate;
  createdAt: string;
  club: string;
  hypothesisId?: string;
  block?: number;
  idx?: number;
  clubSpeed?: number;    // mph
  ballSpeed?: number;    // mph
  smash?: number;
  carry?: number;        // m
  total?: number;        // m
  attackAngle?: number;  // °
  clubPath?: number;     // °
  faceAngle?: number;    // °
  faceToPath?: number;   // °
  launch?: number;       // °
  spin?: number;         // rpm
  offline?: number;      // m, + = oikealle
  /** Osumakohta lavassa: x -1 (kanta) … 1 (kärki), y -1 (alas) … 1 (ylös) */
  strikeX?: number;
  strikeY?: number;
  feelPower?: number;    // 1–5
  feelRelax?: number;    // 1–5
  thought?: string;
  excluded?: boolean;    // esim. mittausvirhe
  demo?: boolean;
}

export interface ShotSession {
  id: string;
  date: ISODate;
  createdAt: string;
  type: 'lab' | 'range' | 'speed' | 'import';
  title: string;
  location: 'sim' | 'range' | 'course' | 'home' | 'other';
  device?: string;
  ball?: string;
  club?: string;
  conditions?: string;
  tempC?: number;
  warmupDone?: boolean;
  fatigueStart?: number; // 1–5
  fatigueEnd?: number;
  /** Lab: testattavat hypoteesit ja järjestys (lohkoina) */
  hypothesisIds?: string[];
  blockOrder?: string[];
  blockSize?: number;
  pressure?: boolean;
  notes?: string;
  demo?: boolean;
}

export interface HypothesisRecord extends Partial<SwingHypothesis> {
  id: string;
  /** Viittaus valmiiseen hypoteesiin, jos tämä on käyttäjän muistiinpanokerros */
  baseId?: string;
  name?: string;
  status: 'testing' | 'promising' | 'adopted' | 'rejected' | 'paused';
  notes: { id: string; date: ISODate; text: string }[];
  updatedAt: string;
  demo?: boolean;
}

export interface VideoRecord {
  id: string;
  createdAt: string;
  date: ISODate;
  name: string;
  mime: string;
  size: number;
  durationSec?: number;
  blob?: Blob;
  /** Ulkoinen linkki (ei tallennettu laitteelle) */
  url?: string;
  view?: 'DTL' | 'FO' | 'other';
  hypothesisId?: string;
  drillId?: string;
  shotSessionId?: string;
  club?: string;
  notes?: string;
  /** Piirretyt apuviivat suhteellisina koordinaatteina 0–1 */
  lines?: { x1: number; y1: number; x2: number; y2: number }[];
  thumb?: string; // dataURL
  demo?: boolean;
}

export interface HoleData {
  n: number;
  par: number;
  si?: number;          // stroke index
  score?: number;
  putts?: number;
  firstPuttM?: number;
  fairway?: 'hit' | 'left' | 'right' | 'short' | 'na';
  gir?: boolean;
  upDownAtt?: boolean;
  upDownMade?: boolean;
  sandAtt?: boolean;
  sandMade?: boolean;
  penalties?: number;
  lostBalls?: number;
}

export type LossCause = 'tee-penalty' | 'approach-miss' | 'short-game' | 'three-putt' | 'bunker' | 'chunk-thin' | 'mental' | 'strategy' | 'other';

export interface Round {
  id: string;
  date: ISODate;
  createdAt: string;
  mode: 'course' | 'sim';
  course: string;
  tee: 'red' | 'blue' | 'yellow' | 'white' | 'black' | 'other';
  holes: 9 | 18;
  par: number;
  courseRating?: number;
  slope?: number;
  pcc?: number;
  handicapAtTime?: number;
  gross: number;
  fairways?: number;
  fairwaysPossible?: number;
  gir?: number;
  putts?: number;
  threePutts?: number;
  upDownMade?: number;
  upDownAtt?: number;
  sandMade?: number;
  sandAtt?: number;
  penalties?: number;
  lostBalls?: number;
  lossCauses?: Partial<Record<LossCause, number>>;
  holeData?: HoleData[];
  competitive?: boolean;
  scramble?: boolean;   // ei lasketa henkilökohtaiseksi lyöntipeliksi
  notes?: string;
  demo?: boolean;
}

export interface AssessmentResult {
  testId: string;
  value?: number;
  left?: number;
  right?: number;
  note?: string;
  painful?: boolean;
}

export interface Assessment {
  id: string;
  date: ISODate;
  createdAt: string;
  results: AssessmentResult[];
  notes?: string;
  demo?: boolean;
}

export interface Goal {
  id: string;
  title: string;
  kind: 'outcome' | 'performance' | 'process';
  metric?: string;      // esim. 'clubSpeed', 'handicap'
  baseline?: number;
  target?: number;
  unit?: string;
  deadline?: ISODate;
  status: 'active' | 'achieved' | 'paused' | 'dropped';
  createdAt: string;
  note?: string;
  demo?: boolean;
}

export interface CustomDrill extends Drill {
  custom: true;
  createdAt: string;
}

export interface DrillLink {
  id: string;
  drillId: string;
  url: string;
  title: string;
  createdAt: string;
}

export interface EventDay {
  id: string;
  date: ISODate;
  title: string;
  kind: 'competition' | 'important-round' | 'trip' | 'unavailable';
}

export interface DbShape {
  profile: Profile;
  settings: Settings;
  checkins: CheckIn;
  plan: PlannedSession;
  workouts: WorkoutSession;
  shots: Shot;
  shotSessions: ShotSession;
  hypotheses: HypothesisRecord;
  videos: VideoRecord;
  rounds: Round;
  assessments: Assessment;
  goals: Goal;
  customDrills: CustomDrill;
  drillLinks: DrillLink;
  events: EventDay;
}
export type StoreName = keyof DbShape;
export const STORES: StoreName[] = [
  'profile', 'settings', 'checkins', 'plan', 'workouts', 'shots', 'shotSessions', 'hypotheses',
  'videos', 'rounds', 'assessments', 'goals', 'customDrills', 'drillLinks', 'events',
];

/** Indeksit: store → kentät */
export const INDEXES: Partial<Record<StoreName, string[]>> = {
  checkins: ['date'],
  plan: ['date', 'weekKey'],
  workouts: ['date'],
  shots: ['sessionId', 'date', 'hypothesisId'],
  shotSessions: ['date'],
  videos: ['date', 'hypothesisId', 'drillId'],
  rounds: ['date'],
  assessments: ['date'],
};

export type { DrillCategory };

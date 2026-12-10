/**
 * 2D-kinematiikkarunko (rig) miesfiguurille.
 * Asennot kuvataan lantion paikkana, vartalon kallistuksena ja käsien/jalkojen kohdepisteinä;
 * kyynär- ja polvinivelet ratkaistaan käänteiskinematiikalla (two-bone IK).
 * Koordinaatisto: viewBox 0 0 200 220, maa y = 206. Kasvot kameraan päin ('face') tai profiili oikealle ('side').
 */

export type V = [number, number];

export interface Pose {
  pelvis: V;
  /** Vartalon kallistus asteina (0 = pysty, + = niska oikealle) */
  lean: number;
  /** Eteentaivutus asteina (face-näkymässä lyhentää vartaloa) */
  bend: number;
  /** Hartialinjan leveyskerroin (kierto → kapeampi) */
  sw: number;
  /** Lantion leveyskerroin */
  hw: number;
  /** Selän kaarevuus (+ = pyöristys ylös) */
  curve: number;
  headTilt: number;
  /** Kädet: lh = vasen (lead / kaukainen), rh = oikea (trail / lähempi) */
  lh: V; rh: V;
  lf: V; rf: V;
  /** Mailan kulma: vektori (sin a, cos a); 0 = suoraan alas, -90 = vasemmalle, 90 = oikealle, ±180 = ylös */
  club: number;
  /** Mailan projisoitu pituuskerroin (perspektiivi) */
  cl: number;
  /** Rekvisiitan kulma (esim. keppi kyynärvarren rotaatiossa) */
  pa: number;
  /** Rekvisiitan (kuntopallo) vapaa sijainti; [-1,-1] = käsissä */
  ball: V;
  /** Kuinka monta kättä mailassa: 2 = molemmat, 1 = vain lh, -1 = vain rh, 0 = ei mailaa */
  hands: number;
}

export const BASE: Pose = {
  pelvis: [100, 121], lean: 0, bend: 0, sw: 1, hw: 1, curve: 0, headTilt: 0,
  lh: [112, 172], rh: [88, 172], lf: [112, 206], rf: [88, 206],
  club: 0, cl: 1, pa: 180, ball: [-1, -1], hands: 2,
};

export const L = { trunk: 52, neck: 6, head: 10.5, upper: 30, fore: 27, thigh: 44, shin: 42, shoulder: 19, hip: 9.5 };

export interface Key { t: number; p: Partial<Pose>; ease?: 'io' | 'in' | 'out' | 'lin' }

export interface Clip {
  id: string;
  name: string;
  view: 'face' | 'side';
  duration: number; // ms
  keys: Key[];
  /** Häivytys silmukan vaihtuessa (kun alku ja loppu eroavat) */
  fade?: boolean;
  clubLen?: number;
  clubType?: 'iron' | 'driver' | 'wedge' | 'putter';
  props?: Prop[];
  /** Korostetut nivelet: 'rElbow' | 'lElbow' | 'rShoulder' | 'lShoulder' | 'pelvis' | 'rHand' | 'lHand' */
  highlight?: string[];
  /** Ruudulla näkyvä lyhyt teksti (vaiheittain) */
  captions?: { t: number; text: string }[];
  /** Kaukaisten raajojen himmennys (side-näkymä) */
}

export type Prop =
  | { kind: 'ball'; at: V }
  | { kind: 'tee'; at: V }
  | { kind: 'hole'; at: V }
  | { kind: 'db' } | { kind: 'kb' } | { kind: 'medball' } | { kind: 'bar' }
  | { kind: 'band'; from: V; hand: 'l' | 'r' | 'both' }
  | { kind: 'cable'; from: V; hand: 'l' | 'r' | 'both' }
  | { kind: 'band-between' }
  | { kind: 'bench'; x: number; w: number; h: number }
  | { kind: 'box'; x: number; w: number; h: number }
  | { kind: 'wall'; x: number }
  | { kind: 'mat' }
  | { kind: 'sand' }
  | { kind: 'stick'; hand: 'l' | 'r' }
  | { kind: 'gate'; at: V };

const ease = {
  io: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2),
  in: (t: number) => t * t * t,
  out: (t: number) => 1 - (1 - t) ** 3,
  lin: (t: number) => t,
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpV = (a: V, b: V, t: number): V => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

/** Täydennä avainkehykset: jokainen kehys perii edellisen arvot */
export function resolveKeys(clip: Clip): { t: number; p: Pose; ease: Key['ease'] }[] {
  let prev: Pose = { ...BASE };
  return clip.keys.map(k => {
    prev = { ...prev, ...k.p };
    return { t: k.t, p: prev, ease: k.ease };
  });
}

export function poseAt(keys: { t: number; p: Pose; ease: Key['ease'] }[], t: number): Pose {
  if (t <= keys[0].t) return keys[0].p;
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i].t) {
      const a = keys[i - 1], b = keys[i];
      const u = (ease[b.ease ?? 'io'])((t - a.t) / (b.t - a.t || 1));
      const out = {} as Pose;
      for (const k of Object.keys(b.p) as (keyof Pose)[]) {
        const va = a.p[k], vb = b.p[k];
        if (k === 'ball' && ((va as V)[0] < 0 || (vb as V)[0] < 0)) (out as unknown as Record<string, unknown>)[k] = u < 1 ? va : vb;
        else if (Array.isArray(va)) (out as unknown as Record<string, unknown>)[k] = lerpV(va as V, vb as V, u);
        else if (k === 'hands') (out as unknown as Record<string, unknown>)[k] = u < 0.5 ? va : vb;
        else (out as unknown as Record<string, unknown>)[k] = lerp(va as number, vb as number, u);
      }
      return out;
    }
  }
  return keys[keys.length - 1].p;
}

/** Two-bone IK. dir = +1/-1 valitsee kumpaan suuntaan nivel taipuu. */
export function ik(a: V, target: V, l1: number, l2: number, dir: number): { mid: V; end: V } {
  const dx = target[0] - a[0], dy = target[1] - a[1];
  let d = Math.hypot(dx, dy) || 0.001;
  const maxD = l1 + l2 - 0.01, minD = Math.abs(l1 - l2) + 0.01;
  const ux = dx / d, uy = dy / d;
  d = Math.max(minD, Math.min(maxD, d));
  const end: V = [a[0] + ux * d, a[1] + uy * d];
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const mid: V = [a[0] + ux * x - uy * h * dir, a[1] + uy * x + ux * h * dir];
  return { mid, end };
}

export interface Skeleton {
  neck: V; head: V; lSh: V; rSh: V; lHip: V; rHip: V;
  lEl: V; rEl: V; lHa: V; rHa: V; lKn: V; rKn: V; lFo: V; rFo: V;
  grip: V; clubEnd: V; pelvis: V; chest: V;
}

export function solve(p: Pose, view: 'face' | 'side', clubLen: number): Skeleton {
  const rad = (d: number) => (d * Math.PI) / 180;
  const tl = view === 'face' ? L.trunk * Math.cos(rad(p.bend)) : L.trunk;
  const dir: V = [Math.sin(rad(p.lean)), -Math.cos(rad(p.lean))];
  const perp: V = [Math.cos(rad(p.lean)), Math.sin(rad(p.lean))];
  const neck: V = [p.pelvis[0] + dir[0] * tl, p.pelvis[1] + dir[1] * tl];
  const hd = rad(p.lean + p.headTilt);
  const hl = L.neck + L.head;
  const head: V = [neck[0] + Math.sin(hd) * hl, neck[1] - Math.cos(hd) * hl];
  const swEff = view === 'side' ? 0.18 * p.sw : p.sw;
  const hwEff = view === 'side' ? 0.2 * p.hw : p.hw;
  const lSh: V = [neck[0] + perp[0] * L.shoulder * swEff, neck[1] + perp[1] * L.shoulder * swEff + 3];
  const rSh: V = [neck[0] - perp[0] * L.shoulder * swEff, neck[1] - perp[1] * L.shoulder * swEff + 3];
  const lHip: V = [p.pelvis[0] + perp[0] * L.hip * hwEff, p.pelvis[1] + perp[1] * L.hip * hwEff];
  const rHip: V = [p.pelvis[0] - perp[0] * L.hip * hwEff, p.pelvis[1] - perp[1] * L.hip * hwEff];
  // Kädet: face-näkymässä kyynärpäät taipuvat ulospäin, side-näkymässä taaksepäin/alas
  const la = ik(lSh, p.lh, L.upper, L.fore, view === 'face' ? -1 : 1);
  const ra = ik(rSh, p.rh, L.upper, L.fore, view === 'face' ? 1 : 1);
  // Jalat: polvet eteen (side) / hieman ulos (face)
  const ll = ik(lHip, p.lf, L.thigh, L.shin, view === 'face' ? 1 : -1);
  const rl = ik(rHip, p.rf, L.thigh, L.shin, view === 'face' ? -1 : -1);
  const grip: V = p.hands === -1 ? ra.end : p.hands === 1 ? la.end : lerpV(la.end, ra.end, 0.35);
  const cr = rad(p.club);
  const len = clubLen * p.cl;
  const clubEnd: V = [grip[0] + Math.sin(cr) * len, grip[1] + Math.cos(cr) * len];
  const chest: V = lerpV(neck, p.pelvis, 0.3);
  return { neck, head, lSh, rSh, lHip, rHip, lEl: la.mid, rEl: ra.mid, lHa: la.end, rHa: ra.end, lKn: ll.mid, rKn: rl.mid, lFo: ll.end, rFo: rl.end, grip, clubEnd, pelvis: p.pelvis, chest };
}

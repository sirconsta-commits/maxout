/**
 * Animaatioklipit. Kaikki figuurit ovat miespuolisia (ks. figure.tsx).
 * Golfklipit: face-on (kasvot kameraan, kohde katsojan oikealla, oikeakätinen pelaaja).
 * Voimaklipit: pääosin profiili oikealle.
 * Klipit ovat kaavamaisia havainnollistuksia – eivät biomekaanisesti tarkkoja mallinnuksia.
 */
import type { Clip, Key, Pose, V } from './rig';

// ---------------- Golf (face-on) ----------------

const ADDRESS: Partial<Pose> = {
  pelvis: [100, 122], lean: -8, bend: 35, sw: 1, hw: 1, headTilt: 4,
  lh: [102, 132], rh: [99, 137], lf: [120, 206], rf: [80, 206], club: 0, cl: 0.86, hands: 2,
};
const ball = (x = 100): Clip['props'] => [{ kind: 'ball', at: [x, 203] }];

function fullSwingKeys(o: { stance?: number; tempo?: number; finish?: boolean } = {}): Key[] {
  const s = o.stance ?? 20;
  const feet = { lf: [100 + s, 206] as V, rf: [100 - s, 206] as V };
  return [
    { t: 0, p: { ...ADDRESS, ...feet } },
    { t: 0.08, p: { ...ADDRESS, ...feet } },
    { t: 0.2, p: { pelvis: [98, 122], lean: -9, sw: 0.75, lh: [76, 124], rh: [73, 127], club: -95, cl: 0.9, headTilt: 2 } },
    { t: 0.33, p: { pelvis: [97, 122], lean: -11, sw: 0.55, lh: [63, 99], rh: [61, 101], club: -178, cl: 1 } },
    { t: 0.45, p: { pelvis: [97, 122], lean: -12, sw: 0.42, lh: [67, 56], rh: [65, 58], club: -262, cl: 0.95, lf: [100 + s - 3, 205] }, ease: 'out' },
    { t: 0.52, p: { pelvis: [101, 122], lean: -11, sw: 0.5, lh: [63, 90], rh: [61, 92], club: -205, cl: 1, lf: [100 + s, 206] }, ease: 'in' },
    { t: 0.565, p: { pelvis: [104, 122], lean: -12, sw: 0.72, lh: [80, 120], rh: [78, 122], club: -125, cl: 0.95 }, ease: 'lin' },
    { t: 0.6, p: { pelvis: [105, 121], lean: -12, sw: 0.9, lh: [107, 131], rh: [104, 134], club: -4, cl: 0.86, headTilt: 4 }, ease: 'lin' },
    { t: 0.66, p: { pelvis: [108, 121], lean: -7, sw: 0.82, lh: [131, 119], rh: [129, 118], club: 92, cl: 0.92 }, ease: 'out' },
    { t: 0.76, p: { pelvis: [111, 121], lean: -2, sw: 0.6, lh: [138, 90], rh: [136, 90], club: 172, cl: 1, rf: [100 - s + 4, 204], headTilt: 0 } },
    { t: 0.88, p: { pelvis: [113, 120], lean: 4, sw: 0.45, lh: [123, 58], rh: [121, 60], club: 255, cl: 0.95, rf: [100 - s + 8, 201], headTilt: -4 } },
    { t: 1, p: {} },
  ];
}

function partialSwing(back: { lh: V; club: number; sw: number }, through: { lh: V; club: number; sw: number }, opts: { stance?: number; hands?: number; other?: V } = {}): Key[] {
  const s = opts.stance ?? 18;
  const base = { ...ADDRESS, lf: [100 + s, 206] as V, rf: [100 - s, 206] as V, hands: opts.hands ?? 2 };
  const r = (h: V): V => [h[0] - 2, h[1] + 3];
  const free = (h: V) => (opts.hands === 1 ? { rh: opts.other ?? [86, 96] as V } : opts.hands === -1 ? { lh: opts.other ?? [114, 96] as V } : {});
  const handsAt = (h: V) => (opts.hands === -1 ? { rh: h, ...free(h) } : { lh: h, rh: r(h), ...free(h) });
  return [
    { t: 0, p: { ...base, ...handsAt(base.lh as V) } },
    { t: 0.3, p: { pelvis: [98, 122], lean: -10, sw: back.sw, ...handsAt(back.lh), club: back.club, cl: 0.95 } },
    { t: 0.55, p: { pelvis: [104, 121], lean: -11, sw: 0.9, ...handsAt([106, 131]), club: -3, cl: 0.86 }, ease: 'in' },
    { t: 0.8, p: { pelvis: [107, 121], lean: -5, sw: through.sw, ...handsAt(through.lh), club: through.club, cl: 0.95 }, ease: 'out' },
    { t: 1, p: {} },
  ];
}

const golf = (id: string, name: string, keys: Key[], extra: Partial<Clip> = {}): Clip => ({
  id, name, view: 'face', duration: 3200, keys, fade: true, clubLen: 86, clubType: 'iron', props: ball(), ...extra,
});

// ---------------- Voima (side) ----------------
const STAND: Partial<Pose> = { pelvis: [100, 121], lean: 0, bend: 0, sw: 1, hw: 1, lh: [102, 172], rh: [98, 172], lf: [102, 206], rf: [98, 206], hands: 0, club: 0, headTilt: 0 };
const side = (id: string, name: string, keys: Key[], extra: Partial<Clip> = {}): Clip => ({ id, name, view: 'side', duration: 3000, keys, ...extra });
const face = (id: string, name: string, keys: Key[], extra: Partial<Clip> = {}): Clip => ({ id, name, view: 'face', duration: 3000, keys, ...extra });
const FACE_STAND: Partial<Pose> = { pelvis: [100, 121], lean: 0, bend: 0, sw: 1, hw: 1, lh: [124, 168], rh: [76, 168], lf: [112, 206], rf: [88, 206], hands: 0, club: 0, headTilt: 0 };
const loop2 = (a: Partial<Pose>, b: Partial<Pose>, hold = 0.12): Key[] => [
  { t: 0, p: a }, { t: hold, p: {} }, { t: 0.5 - hold / 2, p: b }, { t: 0.5 + hold / 2, p: {} }, { t: 1 - hold, p: a }, { t: 1, p: {} },
];

export const CLIPS: Clip[] = [
  // --- Golf ---
  golf('address', 'Lyöntiasento', [
    { t: 0, p: { ...ADDRESS } }, { t: 0.5, p: { bend: 33, sw: 1.03 } }, { t: 1, p: { bend: 35, sw: 1 } },
  ], { fade: false, duration: 4000 }),
  golf('hogan-mini', 'Hoganin lyhyt edestakainen liike', [
    { t: 0, p: { ...ADDRESS, lf: [114, 206], rf: [86, 206], lh: [102, 132], rh: [99, 137], club: 0 } },
    { t: 0.25, p: { pelvis: [98, 122], sw: 0.72, lean: -9, lh: [80, 124], rh: [77, 127], club: -100, cl: 0.9 } },
    { t: 0.5, p: { pelvis: [102, 122], sw: 0.95, lean: -9, lh: [103, 132], rh: [100, 136], club: -2, cl: 0.86 } },
    { t: 0.75, p: { pelvis: [105, 121], sw: 0.72, lean: -6, lh: [124, 123], rh: [122, 122], club: 100, cl: 0.9 } },
    { t: 1, p: { pelvis: [100, 122], sw: 1, lean: -8, lh: [102, 132], rh: [99, 137], club: 0, cl: 0.86 } },
  ], { duration: 1500, fade: false, captions: [{ t: 0, text: 'Kyynärpäät lähellä · vartalo kääntää' }] }),
  golf('swing-half', 'Puolikas svingi', partialSwing({ lh: [64, 100], club: -178, sw: 0.55 }, { lh: [137, 96], club: 178, sw: 0.55 }), { duration: 2600 }),
  golf('swing-34', '3/4-svingi', partialSwing({ lh: [62, 74], club: -225, sw: 0.47 }, { lh: [138, 76], club: 220, sw: 0.5 }), { duration: 2900 }),
  golf('swing-full', 'Täysi svingi', fullSwingKeys()),
  golf('swing-driver', 'Draiveri', fullSwingKeys({ stance: 24 }).map(k => k.t === 0 || k.t === 0.08 ? { ...k, p: { ...k.p, lean: -12 } } : k), { clubLen: 100, clubType: 'driver', props: [{ kind: 'tee', at: [112, 206] }, { kind: 'ball', at: [112, 200] }] }),
  golf('swing-speed', 'Nopeussvingi', fullSwingKeys({ stance: 22 }), { duration: 2300, clubLen: 100, clubType: 'driver', props: [], captions: [{ t: 0.55, text: 'Vauhti ohi pallon' }] }),
  golf('pump-drill', 'Pump drill', [
    ...fullSwingKeys().slice(0, 5),
    { t: 0.52, p: { pelvis: [101, 122], lean: -11, sw: 0.5, lh: [63, 92], rh: [61, 94], club: -205 } },
    { t: 0.6, p: { pelvis: [97, 122], lean: -12, sw: 0.42, lh: [67, 56], rh: [65, 58], club: -262 } },
    { t: 0.68, p: { pelvis: [104, 122], lean: -12, sw: 0.72, lh: [80, 120], rh: [78, 122], club: -125 }, ease: 'in' },
    { t: 0.72, p: { pelvis: [105, 121], lean: -12, sw: 0.9, lh: [107, 131], rh: [104, 134], club: -4, cl: 0.86 }, ease: 'lin' },
    { t: 0.8, p: { pelvis: [108, 121], lean: -7, sw: 0.82, lh: [131, 119], rh: [129, 118], club: 92, cl: 0.92 }, ease: 'out' },
    { t: 0.9, p: { pelvis: [113, 120], lean: 4, sw: 0.45, lh: [123, 58], rh: [121, 60], club: 255, rf: [88, 201] } },
    { t: 1, p: {} },
  ], { duration: 4200, captions: [{ t: 0.45, text: 'Pumppaa: ylös–alas–ylös' }, { t: 0.66, text: 'Lyö' }] }),
  golf('step-drill', 'Askelharjoitus', fullSwingKeys({ stance: 4 }).map(k => k.t === 0.52 ? { ...k, p: { ...k.p, lf: [121, 206] } } : k.t > 0.52 ? { ...k, p: { ...k.p, lf: [121, 206] } } : k), { captions: [{ t: 0.4, text: 'Astu kohteeseen päin' }] }),
  golf('feet-together', 'Jalat yhdessä', fullSwingKeys({ stance: 5 }), { duration: 3000 }),
  golf('right-arm-only', 'Vain oikea käsi', partialSwing({ lh: [70, 112], club: -150, sw: 0.65 }, { lh: [132, 104], club: 150, sw: 0.65 }, { hands: -1, other: [110, 100] }), { duration: 2600, highlight: ['rElbow'] }),
  golf('left-arm-only', 'Vain vasen käsi', partialSwing({ lh: [66, 108], club: -160, sw: 0.6 }, { lh: [134, 102], club: 160, sw: 0.6 }, { hands: 1, other: [92, 128] }), { duration: 2600, highlight: ['lElbow'] }),
  golf('tennis-two-hand', 'Kahden käden "tennislyönti"', [
    { t: 0, p: { ...ADDRESS, bend: 5, lean: 0, lh: [100, 98], rh: [97, 100], club: 0, cl: 0.25, lf: [116, 206], rf: [84, 206] } },
    { t: 0.3, p: { pelvis: [97, 121], sw: 0.55, lh: [70, 96], rh: [68, 98], club: -95, cl: 0.95 } },
    { t: 0.55, p: { pelvis: [103, 121], sw: 0.95, lh: [102, 100], rh: [99, 101], club: 0, cl: 0.3 }, ease: 'in' },
    { t: 0.75, p: { pelvis: [106, 121], sw: 0.55, lh: [132, 94], rh: [130, 95], club: 95, cl: 0.95 }, ease: 'out' },
    { t: 1, p: { pelvis: [100, 121], sw: 1, lh: [100, 98], rh: [97, 100], club: 0, cl: 0.25 } },
  ], { duration: 2200, fade: false, props: [], captions: [{ t: 0, text: 'Kaksi kättä = yksi lyöntiyksikkö' }] }),
  golf('arm-rotation', 'Oikean olkavarren kierto (hypoteesi)', [
    { t: 0, p: { ...ADDRESS, pelvis: [97, 122], lean: -12, sw: 0.42, lh: [67, 56], rh: [65, 58], club: -262, cl: 0.95 } },
    { t: 0.15, p: {} },
    { t: 0.45, p: { pelvis: [101, 122], lean: -11, sw: 0.5, lh: [63, 90], rh: [61, 92], club: -205, cl: 1 } },
    { t: 0.7, p: { pelvis: [104, 122], lean: -12, sw: 0.72, lh: [80, 120], rh: [78, 122], club: -125, cl: 0.95 } },
    { t: 0.85, p: { pelvis: [105, 121], lean: -12, sw: 0.9, lh: [107, 131], rh: [104, 134], club: -4, cl: 0.86 } },
    { t: 1, p: {} },
  ], { duration: 4200, highlight: ['rElbow', 'rShoulder'], captions: [{ t: 0.2, text: 'Kyynärpää laskeutuu' }, { t: 0.65, text: 'Olkavarsi kiertyy – ei työnnä poikki' }] }),
  golf('chip', 'Chippi', [
    { t: 0, p: { ...ADDRESS, bend: 40, lf: [108, 206], rf: [92, 206], pelvis: [103, 124], lean: -2, lh: [106, 136], rh: [104, 141], club: -6, cl: 0.8 } },
    { t: 0.35, p: { sw: 0.88, lh: [93, 136], rh: [91, 140], club: -30 } },
    { t: 0.6, p: { sw: 1, lh: [108, 136], rh: [106, 140], club: -4 }, ease: 'in' },
    { t: 0.8, p: { sw: 0.9, lh: [118, 133], rh: [116, 136], club: 22 }, ease: 'out' },
    { t: 1, p: {} },
  ], { duration: 2000, clubLen: 80, clubType: 'wedge', props: ball(102) }),
  golf('pitch', 'Pitchi', partialSwing({ lh: [76, 118], club: -125, sw: 0.7 }, { lh: [126, 116], club: 125, sw: 0.7 }, { stance: 14 }), { duration: 2400, clubLen: 80, clubType: 'wedge' }),
  golf('bunker', 'Bunkkerilyönti', partialSwing({ lh: [68, 100], club: -170, sw: 0.6 }, { lh: [132, 98], club: 170, sw: 0.6 }, { stance: 20 }), { duration: 2600, clubLen: 80, clubType: 'wedge', props: [{ kind: 'sand' }, { kind: 'ball', at: [100, 203] }] }),
  golf('putt', 'Puttaus', [
    { t: 0, p: { ...ADDRESS, bend: 48, lean: -2, lf: [112, 206], rf: [88, 206], pelvis: [100, 124], lh: [101, 146], rh: [99, 151], club: 0, cl: 0.9, headTilt: 0 } },
    { t: 0.35, p: { lean: 1, lh: [93, 146], rh: [91, 151], club: -9 } },
    { t: 0.7, p: { lean: -5, lh: [109, 146], rh: [107, 151], club: 9 }, ease: 'io' },
    { t: 1, p: { lean: -2, lh: [101, 146], rh: [99, 151], club: 0 } },
  ], { duration: 2400, clubLen: 58, clubType: 'putter', fade: false, captions: [{ t: 0, text: 'Hartiat keinuvat, kädet hiljaa' }] }),

  // --- Voima ---
  side('squat', 'Goblet-kyykky', loop2(
    { ...STAND, lean: 4, lh: [112, 82], rh: [110, 84] },
    { pelvis: [84, 152], lean: 30, lh: [122, 112], rh: [120, 114] },
  ), { props: [{ kind: 'kb' }] }),
  side('split-squat', 'Bulgarialainen askelkyykky', loop2(
    { ...STAND, pelvis: [96, 126], lean: 8, lf: [124, 206], rf: [58, 166], lh: [106, 156], rh: [104, 156] },
    { pelvis: [92, 156], lean: 12, lh: [108, 186], rh: [106, 186] },
  ), { props: [{ kind: 'bench', x: 34, w: 34, h: 40 }, { kind: 'db' }] }),
  side('hinge', 'Lantionsarana (RDL / trap bar)', loop2(
    { ...STAND, lh: [104, 174], rh: [102, 174] },
    { pelvis: [84, 126], lean: 70, lh: [128, 172], rh: [126, 172] },
  ), { props: [{ kind: 'bar' }] }),
  side('single-leg-hinge', 'Yhden jalan RDL', loop2(
    { ...STAND, lf: [104, 206], rf: [96, 206], lh: [104, 172], rh: [102, 172] },
    { pelvis: [88, 126], lean: 76, rf: [36, 120], lh: [128, 176], rh: [126, 176] },
  ), { props: [{ kind: 'db' }] }),
  side('hip-thrust', 'Lantion ojennus (hip thrust)', loop2(
    { ...STAND, pelvis: [98, 186], lean: -56, lf: [132, 206], rf: [128, 206], lh: [100, 182], rh: [98, 182] },
    { pelvis: [100, 152], lean: -86, lh: [100, 148], rh: [98, 148] },
  ), { props: [{ kind: 'bench', x: 20, w: 40, h: 56 }, { kind: 'bar' }] }),
  side('row', 'Yhden käden soutu', loop2(
    { ...STAND, pelvis: [82, 124], lean: 68, lf: [100, 206], rf: [66, 206], lh: [148, 150], rh: [128, 164] },
    { rh: [110, 126] },
  ), { props: [{ kind: 'bench', x: 128, w: 50, h: 56 }, { kind: 'db' }] }),
  side('pulldown', 'Yhden käden ylätaljaveto', loop2(
    { ...STAND, pelvis: [100, 150], lf: [74, 204], rf: [112, 204], lh: [104, 128], rh: [116, 22] },
    { rh: [110, 92] },
  ), { props: [{ kind: 'cable', from: [118, 0], hand: 'r' }], highlight: ['rShoulder'] }),
  side('press', 'Yhden käden rintapunnerrus taljassa', loop2(
    { ...STAND, lean: 6, lf: [122, 206], rf: [82, 206], lh: [104, 140], rh: [114, 84] },
    { rh: [152, 82] },
  ), { props: [{ kind: 'cable', from: [16, 84], hand: 'r' }] }),
  side('push-up-plus', 'Push-up plus', loop2(
    { ...STAND, pelvis: [90, 172], lean: 65, lf: [44, 204], rf: [44, 204], lh: [138, 204], rh: [136, 204] },
    { pelvis: [92, 186], lean: 79 },
  ), { props: [{ kind: 'mat' }] }),
  side('face-pull', 'Face pull', loop2(
    { ...STAND, lf: [110, 206], rf: [92, 206], lh: [154, 66], rh: [152, 68] },
    { lh: [114, 58], rh: [112, 60] },
  ), { props: [{ kind: 'cable', from: [196, 62], hand: 'both' }], highlight: ['rShoulder'] }),
  face('band-er', 'Ulkokierto kuminauhalla', loop2(
    { ...FACE_STAND, lh: [108, 110], rh: [92, 110] },
    { lh: [142, 108], rh: [58, 108] },
  ), { props: [{ kind: 'band-between' }], highlight: ['rShoulder', 'lShoulder'], captions: [{ t: 0, text: 'Kyynärpäät kyljissä' }] }),
  face('band-ir', 'Sisäkierto kuminauhalla', loop2(
    { ...FACE_STAND, rh: [58, 108] },
    { rh: [96, 112] },
  ), { props: [{ kind: 'band', from: [6, 108], hand: 'r' }], highlight: ['rShoulder'] }),
  side('pallof', 'Pallof press', loop2(
    { ...STAND, lf: [110, 206], rf: [90, 206], lh: [112, 88], rh: [110, 90] },
    { lh: [154, 86], rh: [152, 88] },
  ), { props: [{ kind: 'cable', from: [100, 20], hand: 'both' }], captions: [{ t: 0, text: 'Vastusta kiertoa' }] }),
  face('cable-rotation', 'Kiertoliike taljassa', loop2(
    { ...FACE_STAND, lf: [118, 206], rf: [82, 206], sw: 0.6, pelvis: [98, 121], lh: [66, 98], rh: [64, 100] },
    { sw: 0.6, pelvis: [104, 121], lh: [138, 94], rh: [136, 96] },
  ), { props: [{ kind: 'cable', from: [4, 100], hand: 'both' }] }),
  face('medball-throw', 'Kuntopallon kiertoheitto', [
    { t: 0, p: { ...FACE_STAND, lf: [120, 206], rf: [80, 206], bend: 20, lean: -4, pelvis: [100, 123], lh: [104, 116], rh: [96, 116], ball: [-1, -1] } },
    { t: 0.3, p: { pelvis: [96, 124], lean: -8, sw: 0.55, lh: [72, 122], rh: [68, 124] } },
    { t: 0.48, p: { pelvis: [106, 122], lean: -4, sw: 0.75, lh: [128, 104], rh: [124, 106], ball: [-1, -1] }, ease: 'in' },
    { t: 0.5, p: { ball: [134, 100] }, ease: 'lin' },
    { t: 0.7, p: { pelvis: [110, 121], sw: 0.5, lh: [140, 96], rh: [138, 98], ball: [212, 92] }, ease: 'out' },
    { t: 0.71, p: { ball: [400, 92] }, ease: 'lin' },
    { t: 1, p: { pelvis: [100, 123], sw: 1, lean: -4, lh: [104, 116], rh: [96, 116], ball: [-1, -1] } },
  ], { props: [{ kind: 'medball' }, { kind: 'wall', x: 198 }], duration: 2600 }),
  side('medball-slam', 'Kuntopallon alasheitto', [
    { t: 0, p: { ...STAND, lh: [104, 20], rh: [102, 22], lf: [104, 203], rf: [100, 203], ball: [-1, -1] } },
    { t: 0.4, p: { pelvis: [92, 136], lean: 48, lh: [128, 168], rh: [126, 168], lf: [104, 206], rf: [100, 206], ball: [-1, -1] }, ease: 'in' },
    { t: 0.42, p: { ball: [134, 170] }, ease: 'lin' },
    { t: 0.5, p: { ball: [136, 197] }, ease: 'lin' },
    { t: 0.7, p: { ball: [136, 197] } },
    { t: 1, p: { pelvis: [100, 121], lean: 0, lh: [104, 20], rh: [102, 22], ball: [-1, -1] } },
  ], { props: [{ kind: 'medball' }], duration: 2400 }),
  side('jump', 'Vastaliikehyppy', [
    { t: 0, p: { ...STAND, lh: [100, 172], rh: [98, 172] } },
    { t: 0.3, p: { pelvis: [88, 148], lean: 34, lh: [70, 150], rh: [68, 152] } },
    { t: 0.45, p: { pelvis: [100, 96], lean: 2, lf: [102, 182], rf: [98, 180], lh: [108, 22], rh: [106, 24] }, ease: 'out' },
    { t: 0.6, p: { pelvis: [100, 121], lf: [102, 206], rf: [98, 206] }, ease: 'in' },
    { t: 0.72, p: { pelvis: [90, 144], lean: 30, lh: [118, 130], rh: [116, 132] } },
    { t: 1, p: { pelvis: [100, 121], lean: 0, lh: [100, 172], rh: [98, 172] } },
  ], { duration: 2400 }),
  face('lateral-bound', 'Sivuloikka', [
    { t: 0, p: { ...FACE_STAND, pelvis: [70, 126], lean: 6, lf: [90, 180], rf: [64, 206], lh: [96, 150], rh: [50, 140] } },
    { t: 0.3, p: { pelvis: [100, 100], lean: 0, lf: [112, 186], rf: [88, 186] }, ease: 'out' },
    { t: 0.5, p: { pelvis: [130, 128], lean: -6, lf: [136, 206], rf: [108, 182], lh: [150, 140], rh: [104, 150] }, ease: 'in' },
    { t: 0.62, p: {} },
    { t: 0.8, p: { pelvis: [100, 100], lean: 0, lf: [112, 186], rf: [88, 186] }, ease: 'out' },
    { t: 1, p: { pelvis: [70, 126], lean: 6, lf: [90, 180], rf: [64, 206], lh: [96, 150], rh: [50, 140] }, ease: 'in' },
  ], { duration: 2400 }),
  face('single-leg-balance', 'Yhden jalan tasapaino', [
    { t: 0, p: { ...FACE_STAND, pelvis: [106, 121], lf: [110, 206], rf: [92, 160], lh: [140, 116], rh: [72, 116] } },
    { t: 0.5, p: { lean: 2, pelvis: [107, 121], lh: [142, 118], rh: [74, 114] } },
    { t: 1, p: { lean: 0, pelvis: [106, 121], lh: [140, 116], rh: [72, 116] } },
  ], { duration: 3600 }),
  side('carry', 'Farmer-kävely', [
    { t: 0, p: { ...STAND, lf: [114, 206], rf: [88, 206], lh: [100, 166], rh: [98, 166] } },
    { t: 0.25, p: { pelvis: [102, 119], lf: [104, 200], rf: [100, 206] } },
    { t: 0.5, p: { pelvis: [100, 121], lf: [88, 206], rf: [114, 206] } },
    { t: 0.75, p: { pelvis: [102, 119], lf: [100, 206], rf: [104, 200] } },
    { t: 1, p: { pelvis: [100, 121], lf: [114, 206], rf: [88, 206] } },
  ], { duration: 1400, props: [{ kind: 'db' }] }),
  face('forearm-rotation', 'Kyynärvarren pronaatio–supinaatio', loop2(
    { ...FACE_STAND, rh: [84, 120], pa: 110 },
    { pa: 250 },
  ), { props: [{ kind: 'stick', hand: 'r' }], highlight: ['rHand'], captions: [{ t: 0, text: 'Kyynärpää paikallaan, vain kyynärvarsi kiertyy' }] }),
  side('wrist-curl', 'Ranteen koukistus ja ojennus', loop2(
    { ...STAND, pelvis: [92, 160], lf: [120, 206], rf: [116, 206], lh: [126, 144], rh: [128, 146], pa: 150 },
    { pa: 210 },
  ), { props: [{ kind: 'stick', hand: 'r' }, { kind: 'box', x: 76, w: 30, h: 44 }] }),
  side('grip', 'Puristusvoima', [
    { t: 0, p: { ...STAND, lh: [104, 168], rh: [100, 168] } }, { t: 0.5, p: { lh: [104, 170], rh: [100, 170] } }, { t: 1, p: { lh: [104, 168], rh: [100, 168] } },
  ], { props: [{ kind: 'db' }], duration: 2000 }),
  side('plank', 'Lankku', [
    { t: 0, p: { ...STAND, pelvis: [88, 184], lean: 80, lf: [40, 204], rf: [40, 204], lh: [156, 204], rh: [154, 204] } },
    { t: 0.5, p: { pelvis: [88, 182] } }, { t: 1, p: { pelvis: [88, 184] } },
  ], { props: [{ kind: 'mat' }], duration: 4000 }),
  face('side-plank', 'Kylkilankku', [
    { t: 0, p: { ...FACE_STAND, pelvis: [92, 180], lean: 66, sw: 1, lf: [40, 204], rf: [42, 200], rh: [140, 204], lh: [148, 104] } },
    { t: 0.5, p: { pelvis: [92, 176] } }, { t: 1, p: { pelvis: [92, 180] } },
  ], { props: [{ kind: 'mat' }], duration: 4000 }),
  side('dead-bug', 'Dead bug', loop2(
    { ...STAND, pelvis: [112, 196], lean: -90, headTilt: 0, lf: [140, 164], rf: [138, 164], lh: [66, 148], rh: [64, 148] },
    { lh: [22, 190], rf: [184, 190] },
  ), { props: [{ kind: 'mat' }] }),
  side('open-book', 'Avautuva kirja', loop2(
    { ...STAND, pelvis: [120, 194], lean: -90, lf: [136, 204], rf: [140, 200], lh: [64, 168], rh: [62, 166] },
    { rh: [38, 204], sw: 1 },
  ), { props: [{ kind: 'mat' }], duration: 4400, highlight: ['rShoulder'] }),
  face('hip-90-90', 'Lantion 90/90', loop2(
    { ...FACE_STAND, pelvis: [100, 190], lean: -10, lf: [150, 204], rf: [62, 200], lh: [130, 196], rh: [74, 196] },
    { lean: 10, lf: [138, 200], rf: [50, 204], lh: [126, 196], rh: [70, 196] },
  ), { props: [{ kind: 'mat' }], duration: 4400 }),
  side('ankle-knee-wall', 'Nilkan liikkuvuus seinää vasten', loop2(
    { ...STAND, pelvis: [104, 150], lean: 6, lf: [146, 206], rf: [70, 206], lh: [170, 110], rh: [168, 112] },
    { pelvis: [116, 148], lean: 10 },
  ), { props: [{ kind: 'wall', x: 180 }], highlight: ['lHand'] }),
  side('cat-cow', 'Kissa–lehmä', loop2(
    { ...STAND, pelvis: [82, 160], lean: 88, curve: 10, headTilt: 30, lf: [56, 204], rf: [56, 204], lh: [138, 204], rh: [136, 204] },
    { curve: -10, headTilt: -20 },
  ), { props: [{ kind: 'mat' }], duration: 4400 }),
  side('worlds-greatest', "World's greatest stretch", loop2(
    { ...STAND, pelvis: [96, 168], lean: 52, lf: [144, 206], rf: [44, 206], lh: [134, 204], rh: [130, 204] },
    { rh: [124, 86], sw: 2.5 },
  ), { duration: 4400 }),
  face('shoulder-cars', 'Olkapään CARs', [
    { t: 0, p: { ...FACE_STAND, rh: [82, 172] } },
    { t: 0.25, p: { rh: [36, 92] } },
    { t: 0.5, p: { rh: [80, 22] } },
    { t: 0.75, p: { rh: [118, 70] } },
    { t: 1, p: { rh: [82, 172] } },
  ], { duration: 4400, highlight: ['rShoulder'] }),
  face('t-spine-seated', 'Rintarangan kierto istuen', loop2(
    { ...FACE_STAND, pelvis: [100, 160], lf: [118, 206], rf: [82, 206], lh: [92, 94], rh: [108, 94] },
    { sw: 0.35, lh: [86, 96], rh: [96, 92], headTilt: -6 },
  ), { props: [{ kind: 'box', x: 76, w: 48, h: 40 }], duration: 4000 }),
  side('walk', 'Kävely', [
    { t: 0, p: { ...STAND, lf: [118, 206], rf: [84, 206], lh: [88, 168], rh: [114, 168] } },
    { t: 0.25, p: { pelvis: [102, 119], lf: [104, 200], rf: [100, 206], lh: [100, 172], rh: [100, 172] } },
    { t: 0.5, p: { pelvis: [100, 121], lf: [84, 206], rf: [118, 206], lh: [114, 168], rh: [88, 168] } },
    { t: 0.75, p: { pelvis: [102, 119], lf: [100, 206], rf: [104, 200], lh: [100, 172], rh: [100, 172] } },
    { t: 1, p: { pelvis: [100, 121], lf: [118, 206], rf: [84, 206], lh: [88, 168], rh: [114, 168] } },
  ], { duration: 1300 }),
  face('breathing', 'Hengitys: pidennetty uloshengitys', [
    { t: 0, p: { ...FACE_STAND, sw: 1 } },
    { t: 0.4, p: { sw: 1.07, pelvis: [100, 120] } },
    { t: 1, p: { sw: 1, pelvis: [100, 121] }, ease: 'out' },
  ], { duration: 10000, captions: [{ t: 0, text: 'Sisään 4 s' }, { t: 0.4, text: 'Ulos 6 s' }] }),
];

export const clipById = (id?: string) => CLIPS.find(c => c.id === id);

/**
 * Ohjelmageneraattori.
 * Muuttaa aikabudjetin (tunnit/osa-alue), jaksotuksen ja polkujen vaiheet konkreettisiksi
 * päivä- ja sessiotason harjoituksiksi. Deterministinen: sama syöte → sama ohjelma.
 */
import type { Drill } from '../content/types';
import { allDrills, drill, trackDrills } from '../content';
import type { Allocation, BodyArea, EventDay, PlannedBlock, PlannedSession, Profile, SessionKind } from '../data/models';
import { addDays, weekDates, weekKey, weekday } from '../lib/date';
import { hashStr, rng, uid } from '../lib/id';
import { phaseFor, PhaseInfo, STRENGTH_DOSE } from './phase';

export const KIND_LABEL: Record<SessionKind, string> = {
  swing: 'Svingi', speed: 'Nopeus', strength: 'Voima', putting: 'Puttaus', shortgame: 'Lähipeli',
  sim: 'Simulaattori', course: 'Kenttä', analysis: 'Analyysi', mobility: 'Liikkuvuus', test: 'Testit', custom: 'Oma',
};
const KIND_ORDER: Record<SessionKind, number> = {
  test: 0, speed: 1, swing: 2, shortgame: 3, putting: 4, sim: 5, course: 5, strength: 6, mobility: 7, analysis: 8, custom: 9,
};

const r5 = (x: number) => Math.max(5, Math.round(x / 5) * 5);

export interface PlanContext {
  profile: Profile;
  events?: EventDay[];
}

// ---------- Harjoitteiden valinta ----------

function available(d: Drill, p: Profile): boolean {
  const eqOk = d.equipment.every(e => e === 'none' || p.equipment.includes(e)) || d.equipment.length === 0;
  const locOk = d.locations.some(l => p.locations.includes(l) || (l === 'green' && p.locations.includes('home') && p.equipment.includes('putting-mat')));
  return eqOk && locOk;
}

function pick(cands: Drill[], p: Profile, seed: number, exclude: Set<string> = new Set()): Drill | undefined {
  const pool = cands.filter(d => !exclude.has(d.id));
  if (!pool.length) return undefined;
  const ok = pool.filter(d => available(d, p));
  const use = ok.length ? ok : pool;
  return use[Math.floor(rng(seed)() * use.length)];
}

function phaseOf(p: Profile, track: string) {
  return Math.max(1, p.trackPhase[track] ?? 1);
}

/** Polun harjoitteet nykyisessä vaiheessa (tai lähin alempi) */
function atPhase(track: string, phase: number): Drill[] {
  const all = trackDrills(track);
  if (!all.length) return [];
  for (let ph = phase; ph >= 1; ph--) {
    const xs = all.filter(d => (d.phase ?? 1) === ph);
    if (xs.length) return xs;
  }
  return all.filter(d => !d.phase).length ? all.filter(d => !d.phase) : [all[0]];
}

const byCat = (...cats: string[]) => allDrills().filter(d => cats.includes(d.category) && !('custom' in d));
const ids = (...xs: string[]) => xs.map(id => drill(id)).filter((d): d is Drill => !!d);

function block(d: Drill | undefined, minutes: number, priority: 1 | 2 | 3, over: Partial<PlannedBlock> = {}): PlannedBlock | null {
  if (!d) return null;
  const base = d.dose;
  const scale = base.durationMin > 0 ? minutes / base.durationMin : 1;
  return {
    id: uid('b'),
    drillId: d.id,
    durationMin: r5(minutes),
    sets: base.sets,
    reps: base.reps,
    balls: base.balls ? Math.max(5, Math.round((base.balls * scale) / 5) * 5) : undefined,
    priority,
    ...over,
  };
}

// ---------- Sessioiden rakentajat ----------

interface Built { blocks: PlannedBlock[]; title: string; focus: string; why: string }

function buildSwing(p: Profile, ph: PhaseInfo, min: number, seed: number, dayIdx: number): Built {
  const phase = phaseOf(p, 'swing-core');
  const main = pick(atPhase('swing-core', phase), p, seed);
  const prev = phase > 1 ? pick(atPhase('swing-core', phase - 1), p, seed + 1, new Set([main?.id ?? ''])) : drill('hogan-mini-noclub');
  const used = new Set([main?.id ?? '', prev?.id ?? '']);
  const warm = drill('warmup-range');
  const blocks: (PlannedBlock | null)[] = [];
  let rest = min;
  if (warm) { blocks.push(block(warm, 10, 1)); rest -= 10; }
  // Rehearsal (ilman palloa / edellinen vaihe)
  const rehearsal = Math.min(15, Math.round(rest * 0.15));
  blocks.push(block(prev, rehearsal, 2)); rest -= rehearsal;
  // Pääharjoite
  const mainMin = Math.round(rest * (min >= 90 ? 0.45 : 0.65));
  blocks.push(block(main, mainMin, 1)); rest -= mainMin;
  // Draiveri vuoropäivinä tai siirto
  if (min >= 75 && dayIdx % 2 === 1) {
    const dPhase = phaseOf(p, 'driver');
    const dr = pick(atPhase('driver', dPhase), p, seed + 2, used);
    if (dr) { const m = Math.round(rest * 0.55); blocks.push(block(dr, m, 2)); rest -= m; used.add(dr.id); }
  } else if (min >= 75) {
    const longGame = byCat('irons');
    const lg = pick(longGame, p, seed + 3, used);
    if (lg) { const m = Math.round(rest * 0.55); blocks.push(block(lg, m, 2)); rest -= m; used.add(lg.id); }
  }
  // Viimeinen osa: siirto / paine / rutiini
  if (rest >= 10) {
    const transfer = ph.block === 'Siirto' || ph.season === 'season'
      ? ids('pressure-ladder', 'trajectory-windows', 'pre-shot-routine')
      : ids('start-line-gate', 'strike-location-ladder', 'pre-shot-routine');
    blocks.push(block(pick(transfer, p, seed + 4, used), rest, 3));
  }
  const list = blocks.filter((b): b is PlannedBlock => !!b);
  return {
    blocks: list,
    title: main ? `Svingi · ${main.name}` : 'Svingiharjoitus',
    focus: main?.goal ?? 'Kompakti, yhtenäinen liike',
    why: `Svingin ydinpolku, vaihe ${phase}. ${ph.block}-jakso: ${ph.blockGoal.toLowerCase()}.`,
  };
}

function buildSpeed(p: Profile, ph: PhaseInfo, min: number, seed: number): Built {
  if (ph.type === 'test') {
    const t = drill('speed-baseline-test');
    return {
      blocks: [block(drill('warmup-range'), 10, 1), block(t, Math.max(15, min - 10), 1)].filter(Boolean) as PlannedBlock[],
      title: 'Nopeustesti', focus: 'Mittaa mailanpään nopeus vakio-olosuhteissa (keskiarvo + paras)',
      why: 'Testiviikko: lähtötaso tai uudelleenmittaus. Ilman mittausta kehitystä ei voi todeta.',
    };
  }
  const phase = phaseOf(p, 'speed');
  const main = pick(atPhase('speed', phase), p, seed);
  return {
    blocks: [block(drill('warmup-range'), 10, 1), block(main, Math.max(10, min - 10), 1)].filter(Boolean) as PlannedBlock[],
    title: main ? `Nopeus · ${main.name}` : 'Nopeusharjoitus',
    focus: main?.goal ?? 'Mailanpään nopeus rennosti',
    why: `Nopeuspolku, vaihe ${phase}. Tehdään levänneenä ennen muuta lyöntiharjoittelua; vähintään 48 h nopeussessioiden välillä.`,
  };
}

const STRENGTH_TEMPLATES: { name: string; power: string[]; lower: string[]; upper: string[]; core: string[]; arm: string[] }[] = [
  { name: 'A · Kyykky + veto', power: ['countermovement-jump'], lower: ['goblet-squat', 'bulgarian-split-squat'], upper: ['single-arm-pulldown', 'single-arm-row'], core: ['pallof-press'], arm: ['band-external-rotation', 'forearm-pro-sup'] },
  { name: 'B · Lantio + työntö', power: ['medball-rotational-throw'], lower: ['trap-bar-deadlift', 'hip-thrust'], upper: ['single-arm-cable-press', 'push-up-plus'], core: ['cable-rotation', 'side-plank'], arm: ['face-pull', 'band-internal-rotation', 'wrist-flex-ext'] },
  { name: 'C · Yksi jalka + räjähtävyys', power: ['lateral-bound', 'medball-rotational-throw'], lower: ['single-leg-rdl', 'romanian-deadlift'], upper: ['single-arm-row', 'face-pull'], core: ['dead-bug'], arm: ['grip-strength', 'band-external-rotation'] },
];

function buildStrength(p: Profile, ph: PhaseInfo, min: number, seed: number, idx: number): Built {
  const t = STRENGTH_TEMPLATES[idx % STRENGTH_TEMPLATES.length];
  const dose = STRENGTH_DOSE[ph.strength];
  const blocks: (PlannedBlock | null)[] = [];
  const used = new Set<string>();
  const add = (list: string[], fallbackTracks: string[], minutes: number, prio: 1 | 2 | 3, over: Partial<PlannedBlock> = {}) => {
    let d = ids(...list).find(x => !used.has(x.id) && available(x, p)) ?? ids(...list).find(x => !used.has(x.id));
    if (!d) d = pick(allDrills().filter(x => x.track && fallbackTracks.includes(x.track)), p, seed + used.size, used);
    if (d) { used.add(d.id); blocks.push(block(d, minutes, prio, over)); }
  };
  const warm = drill('warmup-gym');
  let rest = min;
  if (warm) { blocks.push(block(warm, 10, 1)); rest -= 10; }
  const unit = rest / 7.5;
  add(t.power, ['power'], unit * 1, 1, { sets: 3, reps: ph.strength === 'power' ? '4–5' : '3–5' });
  for (const id of t.lower) add([id], ['lower-strength'], unit * 1.25, 1, { sets: dose.sets, reps: dose.reps, note: dose.note });
  for (const id of t.upper) add([id], ['upper-strength'], unit * 1, 1, { sets: dose.sets, reps: dose.reps, note: dose.note });
  add(t.core, ['core'], unit * 0.75, 2);
  for (const id of t.arm.slice(0, min >= 60 ? 3 : 2)) add([id], ['arm-care'], unit * 0.5, 2);
  return {
    blocks: blocks.filter((b): b is PlannedBlock => !!b),
    title: `Voima ${t.name}`,
    focus: `${ph.block}: ${dose.sets}×${dose.reps} pääliikkeissä (${dose.note})`,
    why: `Golfissa hyödyllinen voima ja räjähtävyys, molemmat puolet. ${ph.block}-jakson painotus: ${ph.strength === 'endurance' ? 'liiketekniikka ja kestävyys' : ph.strength === 'strength' ? 'maksimivoima' : ph.strength === 'power' ? 'teho ja nopeus' : 'ylläpito'}.`,
  };
}

function buildPutting(p: Profile, ph: PhaseInfo, min: number, seed: number): Built {
  const start = ids('putt-start-gate', 'putt-circle-3ft');
  const dist = ids('putt-ladder-distance', 'putt-lag-zone', 'green-reading-fall-line');
  const press = ids('pressure-putting-game');
  const used = new Set<string>();
  const blocks: (PlannedBlock | null)[] = [];
  const a = pick(start, p, seed, used); if (a) used.add(a.id);
  const b = pick(dist, p, seed + 1, used); if (b) used.add(b.id);
  const parts = min >= 30 && press.length ? 3 : 2;
  blocks.push(block(a, min / parts, 1));
  blocks.push(block(b, min / parts, 1));
  if (parts === 3) blocks.push(block(press[0], min / parts, 2));
  if (!a && !b) {
    const any = pick(byCat('putting'), p, seed);
    blocks.push(block(any, min, 1));
  }
  return {
    blocks: blocks.filter((x): x is PlannedBlock => !!x),
    title: 'Puttaus',
    focus: 'Aloitussuunta ja pituuskontrolli – mitattuna',
    why: 'Puttaaminen on ~40 % lyönneistä. Aloitussuunta + nopeus ratkaisevat; paine-osio siirtää taidon kentälle.',
  };
}

function buildShortgame(p: Profile, ph: PhaseInfo, min: number, seed: number, weakFocus?: string): Built {
  const pools = [ids('wedge-matrix'), ids('chip-landing-spot'), ids('pitch-clock-system'), ids('bunker-line-drill'), byCat('shortgame')];
  const used = new Set<string>();
  const blocks: (PlannedBlock | null)[] = [];
  const n = min >= 50 ? 3 : 2;
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const pool = pools[(Math.floor(r() * 10) + i) % pools.length];
    const d = pick(pool.length ? pool : byCat('shortgame', 'wedges'), p, seed + i, used);
    if (d) { used.add(d.id); blocks.push(block(d, min / n, i === 0 ? 1 : 2)); }
  }
  const first = blocks.find(Boolean);
  return {
    blocks: blocks.filter((x): x is PlannedBlock => !!x),
    title: 'Lähipeli',
    focus: first ? (drill(first.drillId)?.goal ?? 'Pituuskontrolli') : 'Pituuskontrolli',
    why: weakFocus ?? 'Up-and-down ja wedge-pituudet säästävät lyöntejä nopeimmin 20 tasoituksen tasolla.',
  };
}

function buildPlay(kind: 'sim' | 'course', p: Profile, ph: PhaseInfo, min: number): Built {
  const blocks: (PlannedBlock | null)[] = [];
  const plan = drill('course-strategy-plan');
  if (kind === 'course') {
    const w = drill('warmup-round');
    if (w) blocks.push(block(w, 20, 1));
    if (plan) blocks.push(block(plan, 10, 2));
    blocks.push(block(drill(min - 30 >= 230 ? 'play-course-18' : 'play-course-9'), Math.max(60, min - 30), 1));
  } else {
    if (plan) blocks.push(block(plan, 10, 2));
    blocks.push(block(drill(min - 10 >= 140 ? 'play-sim-18' : 'play-sim-9'), Math.max(45, min - 10), 1));
  }
  return {
    blocks: blocks.filter((x): x is PlannedBlock => !!x),
    title: kind === 'course' ? (min >= 230 ? 'Kierros 18 reikää' : 'Harjoituskierros 9 reikää') : (min >= 150 ? 'Simulaattorikierros 18' : 'Simulaattorikierros 9'),
    focus: 'Pelaa tulosta: yksi kohde, yksi rutiini, ei teknisiä ajatuksia',
    why: 'Pelaava tila erotetaan teknisestä harjoittelusta – taidon pitää toimia ilman tietoista kontrollia.',
  };
}

function buildAnalysis(p: Profile, ph: PhaseInfo, min: number, i: number, last: boolean): Built {
  const id = last ? 'analysis-week-review' : ['analysis-video-review', 'analysis-lab', 'analysis-stats'][i % 3];
  const d = drill(id);
  return {
    blocks: [block(d, min, 1)].filter(Boolean) as PlannedBlock[],
    title: d?.name ?? 'Analyysi',
    focus: d?.goal ?? '',
    why: 'Data ja video kertovat, mikä oikeasti kehittyy – päätökset perustuvat mittauksiin, ei tuntumaan.',
  };
}

function buildTest(p: Profile, ph: PhaseInfo, min: number): Built {
  const blocks = [block(drill('warmup-gym'), 10, 1), block(drill('test-session'), Math.max(30, min - 10), 1)].filter(Boolean) as PlannedBlock[];
  return {
    blocks, title: 'Fyysiset testit', focus: 'Liikkuvuus, voima, tasapaino ja puolierot',
    why: 'Testiviikko: ohjelma mukautetaan tulosten perusteella. Älä oleta heikkouksia ilman testiä.',
  };
}

function buildMobility(p: Profile, min: number, seed: number): Built {
  const pool = byCat('mobility');
  const used = new Set<string>();
  const blocks: (PlannedBlock | null)[] = [];
  const n = Math.max(2, Math.min(4, Math.round(min / 8)));
  for (let i = 0; i < n; i++) {
    const d = pick(pool, p, seed + i, used);
    if (d) { used.add(d.id); blocks.push(block(d, min / n, 2)); }
  }
  return { blocks: blocks.filter((x): x is PlannedBlock => !!x), title: 'Liikkuvuus', focus: 'Rintaranka, lonkat ja olkapäät', why: 'Kevyen viikon palauttava liikkuvuus.' };
}

// ---------- Viikon jakaminen päiville ----------

interface Unit { kind: SessionKind; min: number; fixedDay?: number; meta?: number }

function spread(k: number, n: number, offset = 0): number[] {
  const out: number[] = [];
  for (let i = 0; i < k; i++) out.push(Math.floor((i * n) / k + offset) % n);
  return [...new Set(out)];
}

export function weekUnits(alloc: Allocation, ph: PhaseInfo, nDays: number, trainingDays: number[]): Unit[] {
  const v = ph.volume;
  const m = (h: number) => h * 60 * v;
  const units: Unit[] = [];
  const N = nDays;
  if (N === 0) return units;
  const isDeload = ph.type === 'deload';
  const isTest = ph.type === 'test';

  // Fysiikka & nopeus
  const fit = m(alloc.fitness);
  if (fit > 0) {
    let speedN = ph.season === 'season' ? 2 : 3;
    if (isDeload) speedN = 1;
    if (N < 4) speedN = Math.min(speedN, 1);
    const speedMin = Math.min(fit * 0.3, speedN * 25);
    const per = speedN ? r5(speedMin / speedN) : 0;
    let strengthN = fit - speedMin >= 150 && N >= 5 ? 3 : fit - speedMin >= 70 ? 2 : 1;
    if (isDeload) strengthN = Math.max(1, strengthN - 1);
    const sMin = r5((fit - speedMin) / strengthN);
    const sDays = spread(strengthN, N, 0);
    sDays.forEach((d, i) => units.push({ kind: isTest && i === 0 ? 'test' : 'strength', min: Math.max(40, Math.min(90, sMin)), fixedDay: d, meta: i }));
    const freeDays = Array.from({ length: N }, (_, i) => i).filter(i => !sDays.includes(i));
    const spDays = (freeDays.length >= speedN ? spread(speedN, freeDays.length, 0).map(i => freeDays[i]) : spread(speedN, N, 1));
    spDays.forEach((d, i) => units.push({ kind: 'speed', min: Math.max(15, per + 10), fixedDay: d, meta: i }));
    if (isDeload) units.push({ kind: 'mobility', min: 25 });
  }

  // Pelaaminen
  if (alloc.course > 0) {
    let cm = m(alloc.course);
    const weekend = [5, 6].map(wd => trainingDays.indexOf(wd)).filter(i => i >= 0);
    const order = [...weekend, ...spread(N, N, 0).filter(i => !weekend.includes(i)).reverse()];
    let k = 0;
    while (cm >= 230 && k < 3) { units.push({ kind: 'course', min: 270, fixedDay: order[k] }); cm -= 270; k++; }
    while (cm >= 90 && k < 5) { units.push({ kind: 'course', min: 120, fixedDay: order[k] }); cm -= 120; k++; }
  }
  if (alloc.sim > 0) {
    let sm = m(alloc.sim);
    let i = 0;
    if (sm >= 150) { units.push({ kind: 'sim', min: 160 }); sm -= 160; i++; }
    while (sm >= 50 && i < 3) {
      const len = Math.min(sm, 120);
      units.push({ kind: 'sim', min: r5(Math.max(60, len)) });
      sm -= len; i++;
    }
  }

  // Svingi
  const sw = m(alloc.swing);
  if (sw > 0) {
    const n = Math.min(N, Math.max(1, Math.ceil(sw / 120)));
    for (let i = 0; i < n; i++) units.push({ kind: 'swing', min: r5(sw / n), meta: i });
  }
  const pu = m(alloc.putting);
  if (pu > 0) {
    const n = Math.min(N, Math.max(1, Math.round(pu / 40)));
    for (let i = 0; i < n; i++) units.push({ kind: 'putting', min: Math.max(20, r5(pu / n)), meta: i });
  }
  const sg = m(alloc.shortgame);
  if (sg > 0) {
    const n = Math.min(N, Math.max(1, Math.round(sg / 50)));
    for (let i = 0; i < n; i++) units.push({ kind: 'shortgame', min: Math.max(25, r5(sg / n)), meta: i });
  }
  const an = m(alloc.analysis);
  if (an > 0) {
    const n = Math.min(N, Math.max(1, Math.round(an / 30)));
    for (let i = 0; i < n; i++) units.push({ kind: 'analysis', min: Math.max(15, r5(an / n)), meta: i, fixedDay: i === n - 1 ? N - 1 : undefined });
  }
  return units;
}

function assignDays(units: Unit[], N: number): Map<number, Unit[]> {
  const days = new Map<number, Unit[]>();
  for (let i = 0; i < N; i++) days.set(i, []);
  const load = new Array(N).fill(0);
  const place = (u: Unit, d: number) => { days.get(d)!.push(u); load[d] += u.min; };
  for (const u of units.filter(u => u.fixedDay !== undefined)) place(u, Math.min(N - 1, u.fixedDay!));
  const rest = units.filter(u => u.fixedDay === undefined).sort((a, b) => b.min - a.min);
  for (const u of rest) {
    let best = -1;
    for (let d = 0; d < N; d++) {
      const kinds = days.get(d)!.map(x => x.kind);
      if (kinds.includes(u.kind)) continue;
      // Pitkä pelisessio ei samalle päivälle toisen pitkän kanssa
      if ((u.kind === 'sim' || u.kind === 'course') && (kinds.includes('sim') || kinds.includes('course'))) continue;
      if (best < 0 || load[d] < load[best]) best = d;
    }
    if (best < 0) best = load.indexOf(Math.min(...load));
    place(u, best);
  }
  return days;
}

// ---------- Julkinen API ----------

export function generateWeek(ctx: PlanContext, anyDate: string): PlannedSession[] {
  const { profile: p } = ctx;
  const dates = weekDates(addDays(anyDate, -weekday(anyDate)));
  const ph = phaseFor(p, dates[0]);
  const events = ctx.events ?? [];
  const unavailable = new Set(events.filter(e => e.kind === 'unavailable' || e.kind === 'trip').map(e => e.date));
  const trainingDays = [0, 1, 2, 3, 4, 5, 6].filter(d => !p.restDays.includes(d) && !unavailable.has(dates[d]));
  const rawAlloc = ph.season === 'season' ? p.seasonAllocation : p.winterAllocation;
  // Viikon aikabudjetti on yläraja: osa-alueiden tunnit skaalataan budjettiin, jos ne ylittävät sen.
  const budgetMin = Math.max(0, (p.weeklyHoursBudget || 0) * 60);
  const allocMin = Object.values(rawAlloc).reduce((a, x) => a + (x || 0), 0) * 60;
  const scale = budgetMin > 0 && allocMin > budgetMin ? budgetMin / allocMin : 1;
  const alloc = Object.fromEntries(Object.entries(rawAlloc).map(([k, v]) => [k, (v || 0) * scale])) as Allocation;
  const units = weekUnits(alloc, ph, trainingDays.length, trainingDays);
  const byDay = assignDays(units, trainingDays.length);
  const wk = weekKey(dates[0]);
  const out: PlannedSession[] = [];

  byDay.forEach((list, di) => {
    const wd = trainingDays[di];
    const date = dates[wd];
    list.sort((a, b) => KIND_ORDER[a.kind] - KIND_ORDER[b.kind]);
    list.forEach((u, order) => {
      const seed = hashStr(`${date}:${u.kind}:${order}`);
      let b: Built;
      switch (u.kind) {
        case 'swing': b = buildSwing(p, ph, u.min, seed, di); break;
        case 'speed': b = buildSpeed(p, ph, u.min, seed); break;
        case 'strength': b = buildStrength(p, ph, u.min, seed, u.meta ?? 0); break;
        case 'putting': b = buildPutting(p, ph, u.min, seed); break;
        case 'shortgame': b = buildShortgame(p, ph, u.min, seed); break;
        case 'sim': b = buildPlay('sim', p, ph, u.min); break;
        case 'course': b = buildPlay('course', p, ph, u.min); break;
        case 'analysis': b = buildAnalysis(p, ph, u.min, u.meta ?? 0, di === trainingDays.length - 1); break;
        case 'test': b = buildTest(p, ph, u.min); break;
        case 'mobility': b = buildMobility(p, u.min, seed); break;
        default: return;
      }
      if (!b.blocks.length) return;
      out.push(makeSession(date, order, u.kind, b, wk));
    });
  });

  if (budgetMin > 0) trimToBudget(out, budgetMin);
  applyEvents(out, events, p);
  return out;
}

/** Pyöristykset ja minimikestot voivat ylittää budjetin muutamalla minuutilla → karsitaan joustavimmista lohkoista. */
function trimToBudget(out: PlannedSession[], cap: number) {
  const flexible: SessionKind[] = ['sim', 'swing', 'shortgame', 'putting', 'analysis', 'course', 'mobility'];
  let total = out.reduce((a, x) => a + x.durationMin, 0);
  for (let guard = 0; total > cap && guard < 500; guard++) {
    const s = out.filter(x => flexible.includes(x.kind) && x.durationMin > 25).sort((a, b) => b.durationMin - a.durationMin)[0];
    if (!s) break;
    const blk = [...s.blocks].filter(b => b.durationMin > 5).sort((a, b) => b.priority - a.priority || b.durationMin - a.durationMin)[0];
    if (!blk) break;
    blk.durationMin -= 5; s.durationMin -= 5; total -= 5;
  }
}

export function makeSession(date: string, order: number, kind: SessionKind, b: Built, wk = weekKey(date)): PlannedSession {
  const durationMin = b.blocks.reduce((a, x) => a + x.durationMin, 0);
  const intensity = Math.max(1, ...b.blocks.map(x => drill(x.drillId)?.intensity ?? 1)) as 1 | 2 | 3 | 4 | 5;
  return {
    id: uid('ps'), date, order, kind, title: b.title, focus: b.focus, why: b.why, blocks: b.blocks,
    durationMin, intensity, status: 'planned', edited: false, weekKey: wk,
  };
}

/** Kilpailu / tärkeä kierros: edellisenä päivänä ei raskasta voimaa tai nopeutta, määrä −40 % */
function applyEvents(sessions: PlannedSession[], events: EventDay[], p: Profile) {
  for (const e of events.filter(x => x.kind === 'competition' || x.kind === 'important-round')) {
    const before = addDays(e.date, -1);
    for (let i = sessions.length - 1; i >= 0; i--) {
      const s = sessions[i];
      if (s.date === before && (s.kind === 'strength' || s.kind === 'speed')) sessions.splice(i, 1);
      else if (s.date === before) {
        s.blocks = s.blocks.filter(b => b.priority === 1).map(b => ({ ...b, durationMin: r5(b.durationMin * 0.6) }));
        s.durationMin = s.blocks.reduce((a, b) => a + b.durationMin, 0);
        s.why = `Kevennetty: ${e.title} huomenna. ` + s.why;
      } else if (s.date === e.date && s.kind !== 'course') sessions.splice(i, 1);
    }
    if (!sessions.some(s => s.date === e.date && s.kind === 'course')) {
      const b = buildPlay('course', p, phaseFor(p, e.date), 300);
      b.title = e.title;
      b.why = 'Kilpailu / tärkeä kierros. Ei teknisiä ajatuksia – rutiini ja pelisuunnitelma.';
      sessions.push(makeSession(e.date, 0, 'course', b));
    }
  }
}

// ---------- Päiväkohtainen mukautus ----------

const AREA_DRILL_RULES: { area: BodyArea[]; match: (d: Drill) => boolean }[] = [
  { area: ['lower-back'], match: d => ['speed', 'power'].includes(d.category) || ['hinge', 'medball-slam', 'jump', 'swing-speed', 'swing-driver'].includes(d.animation ?? '') || /deadlift|maastaveto/i.test(d.id + d.name) },
  { area: ['wrist-l', 'wrist-r'], match: d => ['speed'].includes(d.category) || ['wrist-curl', 'grip', 'forearm-rotation'].includes(d.animation ?? '') || ((d.category === 'swing' || d.category === 'irons' || d.category === 'driver') && (d.dose.balls ?? 0) > 0) },
  { area: ['elbow-l', 'elbow-r'], match: d => ['speed'].includes(d.category) || ['grip', 'forearm-rotation', 'wrist-curl', 'press', 'pulldown'].includes(d.animation ?? '') },
  { area: ['shoulder-l', 'shoulder-r'], match: d => ['press', 'pulldown', 'push-up-plus', 'medball-throw', 'medball-slam', 'swing-speed'].includes(d.animation ?? '') || d.category === 'speed' },
  { area: ['hip', 'knee', 'ankle'], match: d => ['jump', 'lateral-bound', 'split-squat', 'squat', 'single-leg-hinge'].includes(d.animation ?? '') },
  { area: ['neck', 'upper-back'], match: d => d.category === 'speed' || ['medball-slam'].includes(d.animation ?? '') },
];

export function drillLoadsArea(d: Drill, areas: BodyArea[]): boolean {
  return AREA_DRILL_RULES.some(r => r.area.some(a => areas.includes(a)) && r.match(d));
}

export interface Adapted { session: PlannedSession; changes: string[] }

export function adaptSession(
  s: PlannedSession,
  opts: { volumeFactor: number; maxIntensity: number; painAreas: BodyArea[]; availableMin?: number },
): Adapted {
  const changes: string[] = [];
  let blocks = s.blocks.map(b => ({ ...b }));
  if (opts.volumeFactor <= 0) {
    return { session: { ...s, blocks: [], durationMin: 0 }, changes: ['Lepopäivä – sessio jätetään väliin'] };
  }
  // Intensiteetti
  const before = blocks.length;
  blocks = blocks.filter(b => {
    const d = drill(b.drillId);
    if (!d) return true;
    if (d.intensity > opts.maxIntensity && !['warmup', 'recovery', 'mobility'].includes(d.category)) {
      changes.push(`Poistettu: ${d.name} (intensiteetti ${d.intensity}/5 > tämän päivän raja ${opts.maxIntensity}/5)`);
      return false;
    }
    if (opts.painAreas.length && drillLoadsArea(d, opts.painAreas)) {
      changes.push(`Poistettu kivun vuoksi: ${d.name}`);
      return false;
    }
    return true;
  });
  if (!blocks.length && before) {
    changes.push('Koko sessio karsittui – tilalle kevyt liikkuvuus');
    const mob = allDrills().filter(d => d.category === 'mobility').slice(0, 2);
    blocks = mob.map(d => ({ id: uid('b'), drillId: d.id, durationMin: 10, priority: 2 as const }));
  }
  // Määrä
  if (opts.volumeFactor < 1) {
    blocks = blocks.map(b => ({
      ...b,
      durationMin: r5(b.durationMin * opts.volumeFactor),
      balls: b.balls ? Math.max(5, Math.round((b.balls * opts.volumeFactor) / 5) * 5) : b.balls,
      sets: b.sets && b.sets > 2 ? Math.max(2, Math.round(b.sets * opts.volumeFactor)) : b.sets,
    }));
    changes.push(`Määrä ${Math.round((1 - opts.volumeFactor) * 100)} % pienempi`);
  }
  // Käytettävissä oleva aika
  let total = blocks.reduce((a, b) => a + b.durationMin, 0);
  if (opts.availableMin !== undefined && total > opts.availableMin && opts.availableMin > 0) {
    for (const prio of [3, 2] as const) {
      while (total > opts.availableMin && blocks.some(b => b.priority === prio)) {
        const i = blocks.map(b => b.priority).lastIndexOf(prio);
        const [rm] = blocks.splice(i, 1);
        total -= rm.durationMin;
        changes.push(`Ajan vuoksi pois: ${drill(rm.drillId)?.name ?? rm.drillId}`);
      }
    }
    if (total > opts.availableMin) {
      const f = opts.availableMin / total;
      blocks = blocks.map(b => ({ ...b, durationMin: r5(b.durationMin * f) }));
      changes.push(`Kestot lyhennetty mahtumaan ${opts.availableMin} minuuttiin`);
    }
  }
  const durationMin = blocks.reduce((a, b) => a + b.durationMin, 0);
  return { session: { ...s, blocks, durationMin }, changes };
}

/** Vaihtoehtoiset harjoitteet samaan tarkoitukseen (vaihda-toiminto) */
export function alternativesFor(drillId: string, p?: Profile): Drill[] {
  const d = drill(drillId);
  if (!d) return [];
  const explicit = (d.alternatives ?? []).map(id => drill(id)).filter((x): x is Drill => !!x);
  const sameTrack = d.track ? allDrills().filter(x => x.track === d.track && x.id !== d.id) : [];
  const sameCat = allDrills().filter(x => x.category === d.category && x.id !== d.id);
  const seen = new Set<string>();
  const list = [...explicit, ...sameTrack, ...sameCat].filter(x => (seen.has(x.id) ? false : (seen.add(x.id), true)));
  return p ? [...list.filter(x => available(x, p)), ...list.filter(x => !available(x, p))] : list;
}

export { available as drillAvailable };

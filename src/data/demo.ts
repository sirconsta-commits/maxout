/**
 * Esimerkkidata sovelluksen kokeiluun. Jokainen tietue on merkitty demo: true,
 * näytetään "Esimerkki"-tunnuksella ja voidaan poistaa yhdellä painalluksella.
 * Profiiliin (omat lähtötiedot) ei kosketa.
 */
import * as db from './db';
import type { AppData } from './store';
import type { Assessment, CheckIn, Round, Shot, ShotSession, WorkoutSession, StoreName, SessionKind, EntryLog } from './models';
import { allDrills, BUILTIN_HYPOTHESES, TESTS } from '../content';
import { balancedOrder } from '../engine/lab';
import { addDays, today } from '../lib/date';
import { rng } from '../lib/id';

const LISTS: StoreName[] = ['checkins', 'plan', 'workouts', 'shots', 'shotSessions', 'hypotheses', 'videos', 'rounds', 'assessments', 'goals', 'customDrills', 'drillLinks', 'events'];
const FLAG = 'maxout.demo';

export function hasDemo(d: AppData): boolean {
  if (localStorage.getItem(FLAG) === '1') return true;
  return LISTS.some(k => (d[k as keyof AppData] as { demo?: boolean }[] | undefined)?.some?.(x => x.demo));
}

export async function clearDemo(): Promise<number> {
  let n = 0;
  for (const s of LISTS) {
    const rows = (await db.getAll(s)) as { id: string; demo?: boolean }[];
    const ids = rows.filter(r => r.demo).map(r => r.id);
    if (ids.length) { await db.delMany(s, ids); n += ids.length; }
  }
  localStorage.removeItem(FLAG);
  return n;
}

/** Normaalijakauma (Box–Muller) deterministisellä satunnaislukugeneraattorilla */
function normal(r: () => number) {
  return (m: number, s: number) => m + s * Math.sqrt(-2 * Math.log(Math.max(1e-9, r()))) * Math.cos(2 * Math.PI * r());
}
const r1 = (x: number) => Math.round(x * 10) / 10;

export async function generateDemo(ref = today()): Promise<void> {
  await clearDemo();
  const r = rng(20261209);
  const N = normal(r);
  const id = (p: string, i: number) => `demo-${p}-${i}`;
  const now = new Date().toISOString();

  // --- Tilannearviot 21 pv ---
  const checkins: CheckIn[] = Array.from({ length: 21 }, (_, i) => {
    const date = addDays(ref, -21 + i);
    const sleepH = r1(Math.max(5, Math.min(9, N(7.2, 0.7))));
    return {
      id: id('ci', i), date, createdAt: `${date}T07:30:00.000Z`, sleepH, sleepQ: Math.round(Math.max(1, Math.min(5, N(3.6, 0.8)))),
      energy: Math.round(Math.max(1, Math.min(5, N(3.5, 0.8)))), soreness: Math.round(Math.max(1, Math.min(5, N(2.3, 0.8)))),
      pain: i === 9 ? 3 : 0, painAreas: i === 9 ? ['wrist-l'] : [], painSharp: false, motivation: 4, stress: Math.round(Math.max(1, Math.min(5, N(2.5, 0.8)))),
      recovery: Math.round(Math.max(1, Math.min(5, N(3.5, 0.7)))), availableMin: 180, demo: true,
    };
  });

  // --- Harjoitukset 3 vk ---
  const kinds: SessionKind[] = ['swing', 'strength', 'putting', 'speed', 'shortgame', 'sim', 'swing', 'mobility'];
  const byCat = (cats: string[]) => allDrills().filter(d => cats.includes(d.category));
  const pool: Record<string, ReturnType<typeof allDrills>> = {
    swing: byCat(['swing']), strength: byCat(['strength']), putting: byCat(['putting']), speed: byCat(['speed']),
    shortgame: byCat(['shortgame', 'wedges']), sim: byCat(['play']), mobility: byCat(['mobility']),
  };
  const workouts: WorkoutSession[] = [];
  let wi = 0;
  for (let day = -20; day <= -1; day++) {
    const date = addDays(ref, day);
    if ((day + 21) % 7 === 6) continue; // lepopäivä
    const k = kinds[wi % kinds.length];
    const ds = (pool[k] ?? []).slice((wi * 3) % Math.max(1, (pool[k] ?? []).length - 3)).slice(0, 3);
    const entries: EntryLog[] = ds.map(d => {
      const tv = d.metric.targetValue;
      const v = tv !== undefined ? r1(tv * N(0.95, 0.12)) : undefined;
      return {
        drillId: d.id, sets: ['strength', 'mobility'].includes(d.category) ? Array.from({ length: d.dose.sets ?? 3 }, () => ({ reps: 8, weightKg: d.category === 'strength' ? 20 + Math.round(r() * 30) : undefined })) : [],
        metricValue: v, feel: Math.round(Math.max(1, Math.min(5, N(3.6, 0.8)))),
      };
    });
    const dur = k === 'sim' ? 120 : k === 'mobility' ? 30 : 60 + Math.round(r() * 30);
    workouts.push({ id: id('w', wi), date, startedAt: `${date}T16:00:00.000Z`, endedAt: `${date}T17:30:00.000Z`, durationMin: dur, kind: k, title: `Esimerkki: ${k}`, entries, rpe: Math.round(Math.max(2, Math.min(9, N(5.5, 1.3)))), feel: 4, demo: true });
    wi++;
  }

  // --- Nopeusmittaukset ---
  const shotSessions: ShotSession[] = [];
  const shots: Shot[] = [];
  for (let s = 0; s < 5; s++) {
    const date = addDays(ref, -35 + s * 8);
    const sid = id('ss', s);
    shotSessions.push({ id: sid, date, createdAt: now, type: 'speed', title: 'Esimerkki: nopeusmittaus · Draiveri', location: 'sim', device: 'Esimerkkilaite', club: 'Draiveri', demo: true });
    for (let i = 0; i < 12; i++) {
      const cs = r1(N(94.5 + s * 0.8, 1.8));
      const smash = Math.min(1.5, N(1.41, 0.04));
      shots.push({ id: id(`sh${s}`, i), sessionId: sid, date, createdAt: now, club: 'Draiveri', idx: i, clubSpeed: cs, ballSpeed: r1(cs * smash), smash: Math.round(smash * 100) / 100, carry: r1(cs * 2.0 + N(0, 8)), offline: r1(N(4, 14)), attackAngle: r1(N(-1.5, 1.5)), spin: Math.round(N(2900, 400)), demo: true });
    }
  }
  // --- Swing Lab: A vs B ---
  const A = BUILTIN_HYPOTHESES[0].id, B = BUILTIN_HYPOTHESES[1].id;
  const labDate = addDays(ref, -6);
  const order = balancedOrder([A, B], 2);
  shotSessions.push({ id: 'demo-lab-1', date: labDate, createdAt: now, type: 'lab', title: 'Esimerkki: A vs B · Draiveri', location: 'sim', club: 'Draiveri', hypothesisIds: [A, B], blockOrder: order, blockSize: 5, warmupDone: true, fatigueStart: 2, fatigueEnd: 3, demo: true });
  order.forEach((h, bi) => {
    for (let i = 0; i < 5; i++) {
      const isB = h === B;
      const cs = r1(N(isB ? 97.2 : 97.0, 1.7));
      const sx = N(isB ? 0.05 : 0.25, isB ? 0.25 : 0.4), sy = N(0, 0.3);
      const smash = Math.min(1.5, N(1.43 - Math.abs(sx) * 0.05, 0.03));
      shots.push({ id: id('lab', bi * 5 + i), sessionId: 'demo-lab-1', date: labDate, createdAt: now, club: 'Draiveri', hypothesisId: h, block: bi, idx: bi * 5 + i, clubSpeed: cs, ballSpeed: r1(cs * smash), smash: Math.round(smash * 100) / 100, carry: r1(cs * 2.02 + N(0, 7)), offline: r1(N(isB ? 2 : 6, isB ? 10 : 15)), strikeX: Math.round(sx * 100) / 100, strikeY: Math.round(sy * 100) / 100, feelRelax: Math.round(Math.max(1, Math.min(5, N(isB ? 3.8 : 3.3, 0.7)))), demo: true });
    }
  });

  // --- Kierrokset (syyskausi) ---
  const rounds: Round[] = [
    { gross: 94, tee: 'yellow', date: '2026-08-14', fairways: 5, gir: 3, putts: 35, threePutts: 3, upDownMade: 2, upDownAtt: 11, penalties: 3 },
    { gross: 91, tee: 'yellow', date: '2026-08-29', fairways: 6, gir: 4, putts: 34, threePutts: 2, upDownMade: 3, upDownAtt: 12, penalties: 2 },
    { gross: 89, tee: 'yellow', date: '2026-09-12', fairways: 7, gir: 5, putts: 33, threePutts: 2, upDownMade: 3, upDownAtt: 10, penalties: 2 },
    { gross: 97, tee: 'white', date: '2026-09-20', fairways: 5, gir: 3, putts: 34, threePutts: 3, upDownMade: 2, upDownAtt: 12, penalties: 4 },
    { gross: 92, tee: 'yellow', date: '2026-10-03', fairways: 6, gir: 4, putts: 36, threePutts: 4, upDownMade: 3, upDownAtt: 12, penalties: 1 },
  ].map((x, i) => ({
    id: id('rd', i), createdAt: now, mode: 'course', course: 'Esimerkkikenttä', holes: 18, par: 72, courseRating: x.tee === 'white' ? 71.8 : 69.6, slope: x.tee === 'white' ? 131 : 125,
    fairwaysPossible: 14, handicapAtTime: 20.9, demo: true, ...x,
  } as Round));
  rounds.push({ id: id('rd', 9), createdAt: now, date: '2026-09-05', mode: 'course', course: 'Esimerkkikenttä', tee: 'yellow', holes: 18, par: 72, gross: 70, scramble: true, notes: 'Scramble – ei henkilökohtainen tulos', demo: true });

  // --- Testikerta ---
  const assessments: Assessment[] = [{
    id: 'demo-as-1', date: addDays(ref, -30), createdAt: now, demo: true, notes: 'Esimerkkitulokset',
    results: TESTS.slice(0, 10).map((t, i) => {
      const th = t.thresholds;
      const v = t.measure.type === 'pass3' ? (i % 3 === 0 ? 1 : 2) : th ? r1(th.higherIsBetter ? th.ok * N(1.02, 0.08) : th.ok * N(0.98, 0.08)) : 5;
      return t.bilateral ? { testId: t.id, left: v, right: t.measure.type === 'pass3' ? v : r1(v * N(0.95, 0.04)) } : { testId: t.id, value: v };
    }),
  }];

  await db.putMany('checkins', checkins);
  await db.putMany('workouts', workouts);
  await db.putMany('shotSessions', shotSessions);
  await db.putMany('shots', shots);
  await db.putMany('rounds', rounds);
  await db.putMany('assessments', assessments);
  localStorage.setItem(FLAG, '1');
}

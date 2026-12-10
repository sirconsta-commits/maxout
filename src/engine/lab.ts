/**
 * Swing Lab: vertailutestin suunnittelu ja analyysi.
 * - Lohkot vuorottelevat (ABBA / tasapainotettu) järjestysvaikutuksen ja väsymyksen tasaamiseksi.
 * - Analyysi raportoi keskiarvon, mediaanin, hajonnan ja otoskoon; ero merkitään vain, jos data tukee sitä.
 */
import type { Shot } from '../data/models';
import { clean, mean, median, sd, summarize, welch, spreadTest, Summary } from '../lib/stats';
import { groupBy } from '../lib/id';

/**
 * Tasapainotettu lohkojärjestys: jokainen tekniikka esiintyy jokaisessa "kierroksessa" kerran,
 * ja kierrosten järjestys peilataan (ABC CBA ABC …), jolloin keskimääräinen sijainti on sama kaikilla.
 */
export function balancedOrder(ids: string[], blocksPerTech: number): string[] {
  const out: string[] = [];
  for (let r = 0; r < blocksPerTech; r++) out.push(...(r % 2 === 0 ? ids : [...ids].reverse()));
  return out;
}

export type LabMetric = 'clubSpeed' | 'ballSpeed' | 'smash' | 'carry' | 'offline' | 'strike' | 'faceToPath' | 'feelRelax' | 'spin' | 'launch';

export const LAB_METRICS: { key: LabMetric; label: string; unit: string; better: 'high' | 'low' | 'zero'; digits: number }[] = [
  { key: 'clubSpeed', label: 'Mailanpään nopeus', unit: 'mph', better: 'high', digits: 1 },
  { key: 'ballSpeed', label: 'Pallon nopeus', unit: 'mph', better: 'high', digits: 1 },
  { key: 'smash', label: 'Smash factor', unit: '', better: 'high', digits: 2 },
  { key: 'carry', label: 'Carry', unit: 'm', better: 'high', digits: 1 },
  { key: 'offline', label: 'Sivuttaispoikkeama', unit: 'm', better: 'zero', digits: 1 },
  { key: 'strike', label: 'Osumaetäisyys keskeltä', unit: '', better: 'low', digits: 2 },
  { key: 'faceToPath', label: 'Face to path', unit: '°', better: 'zero', digits: 1 },
  { key: 'feelRelax', label: 'Koettu rentous', unit: '/5', better: 'high', digits: 1 },
];

export function shotValue(s: Shot, k: LabMetric): number | undefined {
  if (k === 'strike') {
    if (s.strikeX === undefined || s.strikeY === undefined) return undefined;
    return Math.hypot(s.strikeX, s.strikeY);
  }
  if (k === 'smash' && s.smash === undefined && s.ballSpeed && s.clubSpeed) return s.ballSpeed / s.clubSpeed;
  const v = s[k as keyof Shot];
  return typeof v === 'number' ? v : undefined;
}

export interface TechResult {
  id: string;
  n: number;
  metrics: Partial<Record<LabMetric, Summary>>;
  /** Sivuttaishajonta: keskihajonta + 2SD-leveys */
  dispersion: { sd: number; width95: number; absMedian: number } | null;
  /** Päivien välinen vakaus: sessiokeskiarvojen hajonta (nopeus) */
  daysTested: number;
  dayToDaySd: number | null;
  /** Osumien osuus "keskellä" (etäisyys < 0.35) */
  centerPct: number | null;
}

export function analyzeTechniques(shots: Shot[]): TechResult[] {
  const valid = shots.filter(s => !s.excluded && s.hypothesisId);
  const byTech = groupBy(valid, s => s.hypothesisId!);
  return Object.entries(byTech).map(([id, ss]) => {
    const metrics: Partial<Record<LabMetric, Summary>> = {};
    for (const m of LAB_METRICS) metrics[m.key] = summarize(ss.map(s => shotValue(s, m.key)));
    const off = clean(ss.map(s => s.offline));
    const strikes = clean(ss.map(s => shotValue(s, 'strike')));
    const days = groupBy(ss, s => s.date);
    const dayMeans = Object.values(days).map(d => mean(clean(d.map(x => x.clubSpeed)))).filter(isFinite);
    return {
      id, n: ss.length, metrics,
      dispersion: off.length >= 3 ? { sd: sd(off), width95: 4 * sd(off), absMedian: median(off.map(Math.abs)) } : null,
      daysTested: Object.keys(days).length,
      dayToDaySd: dayMeans.length >= 2 ? sd(dayMeans) : null,
      centerPct: strikes.length ? (strikes.filter(x => x < 0.35).length / strikes.length) * 100 : null,
    };
  });
}

export interface Comparison {
  metric: LabMetric;
  a: string; b: string;
  diff: number;
  p: number | null;
  d: number | null;
  verdict: 'ero-todennakoinen' | 'viite' | 'ei-eroa' | 'liian-vahan-dataa';
  text: string;
}

/** Vertaa tekniikkaa baselineen (A). Hajonnan vertailu offline-arvoille Brown–Forsythe-testillä. */
export function compare(shots: Shot[], baseId: string, otherId: string, metric: LabMetric): Comparison {
  const meta = LAB_METRICS.find(m => m.key === metric)!;
  const pickVals = (id: string) => clean(shots.filter(s => s.hypothesisId === id && !s.excluded).map(s => shotValue(s, metric)));
  const a = pickVals(baseId), b = pickVals(otherId);
  if (a.length < 8 || b.length < 8) {
    return { metric, a: baseId, b: otherId, diff: NaN, p: null, d: null, verdict: 'liian-vahan-dataa', text: `Liian vähän dataa (${a.length} vs ${b.length}, tarvitaan ≥ 8 + 8).` };
  }
  const res = meta.better === 'zero' ? spreadTest(b, a) : welch(b, a);
  if (!res) return { metric, a: baseId, b: otherId, diff: NaN, p: null, d: null, verdict: 'liian-vahan-dataa', text: 'Ei laskettavissa.' };
  const p = res.p, d = res.d;
  const verdict: Comparison['verdict'] = p < 0.05 && Math.abs(d) >= 0.5 ? 'ero-todennakoinen' : p < 0.2 ? 'viite' : 'ei-eroa';
  const dir = meta.better === 'zero'
    ? (res.diff < 0 ? 'pienempi hajonta' : 'suurempi hajonta')
    : meta.better === 'high' ? (res.diff > 0 ? 'parempi' : 'heikompi') : (res.diff < 0 ? 'parempi' : 'heikompi');
  const text = verdict === 'ero-todennakoinen'
    ? `Todennäköinen ero: ${dir} (p≈${p.toFixed(3)}, efektikoko ${Math.abs(d).toFixed(2)}). Varmista toisena päivänä.`
    : verdict === 'viite'
      ? `Viitteellinen ero (${dir}, p≈${p.toFixed(2)}) – ei vielä luotettava. Lisää palloja / päiviä.`
      : 'Ei selvää eroa tällä datalla.';
  return { metric, a: baseId, b: otherId, diff: res.diff, p, d, verdict, text };
}

/** Yksinkertainen kokonaispistemäärä päätöksenteon tueksi (läpinäkyvä painotus) */
export function techniqueScore(r: TechResult, base?: TechResult): number | null {
  if (!base || r.n < 8 || base.n < 8) return null;
  const rel = (m: LabMetric, sign: 1 | -1) => {
    const a = r.metrics[m]?.mean, b = base.metrics[m]?.mean;
    if (a === undefined || b === undefined || !isFinite(a) || !isFinite(b) || b === 0) return 0;
    return (sign * (a - b)) / Math.abs(b);
  };
  const speed = rel('clubSpeed', 1) * 100;          // % nopeusero
  const smash = rel('smash', 1) * 100;
  const disp = base.dispersion && r.dispersion ? ((base.dispersion.sd - r.dispersion.sd) / base.dispersion.sd) * 30 : 0;
  const strike = base.centerPct !== null && r.centerPct !== null ? (r.centerPct - base.centerPct) / 10 : 0;
  return Math.round((speed * 2 + smash * 2 + disp + strike) * 10) / 10;
}

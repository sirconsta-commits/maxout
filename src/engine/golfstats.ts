/**
 * Kierrostilastot: WHS-tyyppinen tasoitusarvio, putting strokes gained ja heikkojen osa-alueiden tunnistus.
 * Kaikki tulokset merkitään arvioiksi – virallinen tasoitus tulee kotiseuran / liiton järjestelmästä.
 */
import type { HoleData, Round } from '../data/models';
import { mean, median } from '../lib/stats';
import { sortBy } from '../lib/id';

/** Pelaajan lyöntimäärä reiällä (course handicap jaettuna SI:n mukaan) */
export function strokesOnHole(courseHcp: number, si: number, holes = 18): number {
  if (courseHcp <= 0) return 0;
  const base = Math.floor(courseHcp / holes);
  const extra = courseHcp % holes;
  return base + (si <= extra ? 1 : 0);
}

export function courseHandicap(index: number, slope: number, cr: number, par: number): number {
  return Math.round(index * (slope / 113) + (cr - par));
}

/** Net double bogey -korjattu tulos, jos reikäkohtaiset tiedot + SI ovat saatavilla */
export function adjustedGross(r: Round, index?: number): { value: number; adjusted: boolean } {
  const hd = r.holeData;
  if (!hd || hd.length < r.holes || hd.some(h => h.score === undefined || !h.si) || index === undefined || !r.slope || !r.courseRating) {
    return { value: r.gross, adjusted: false };
  }
  const ch = courseHandicap(index, r.slope, r.courseRating, r.par);
  let total = 0;
  for (const h of hd) {
    const cap = h.par + 2 + strokesOnHole(ch, h.si!, r.holes);
    total += Math.min(h.score!, cap);
  }
  return { value: total, adjusted: true };
}

export function scoreDifferential(r: Round, index?: number): number | null {
  if (r.holes !== 18 || !r.slope || !r.courseRating || r.scramble || r.mode !== 'course') return null;
  const ag = adjustedGross(r, index ?? r.handicapAtTime);
  return ((113 / r.slope) * (ag.value - r.courseRating - (r.pcc ?? 0)));
}

/** WHS: parhaat N viimeisistä 20 differentiaalista */
const WHS_TABLE: Record<number, [number, number]> = {
  3: [1, -2], 4: [1, -1], 5: [1, 0], 6: [2, -1], 7: [2, 0], 8: [2, 0], 9: [3, 0], 10: [3, 0], 11: [3, 0],
  12: [4, 0], 13: [4, 0], 14: [4, 0], 15: [5, 0], 16: [5, 0], 17: [6, 0], 18: [6, 0], 19: [7, 0], 20: [8, 0],
};

export function estimateIndex(rounds: Round[], fallbackIndex?: number): { index: number | null; used: number; available: number; note: string } {
  const diffs = sortBy(rounds.filter(r => !r.demo || true), r => r.date, -1)
    .map(r => ({ r, d: scoreDifferential(r, fallbackIndex) }))
    .filter(x => x.d !== null)
    .slice(0, 20);
  const n = diffs.length;
  if (n < 3) return { index: null, used: 0, available: n, note: `Tarvitaan vähintään 3 kenttäkierrosta (18 r) slope- ja CR-tiedoin – nyt ${n}.` };
  const [take, adj] = WHS_TABLE[n];
  const best = diffs.map(x => x.d!).sort((a, b) => a - b).slice(0, take);
  const idx = Math.round((mean(best) + adj) * 10) / 10;
  return { index: Math.max(-10, Math.min(54, idx)), used: take, available: n, note: `Arvio: ${take} parasta / ${n} viimeisintä differentiaalia (WHS-periaate). Virallinen tasoitus tulee liiton järjestelmästä.` };
}

// ---------- Putting strokes gained (Broadie, PGA Tour -perustaso) ----------
/** Keskimääräinen puttimäärä etäisyydeltä (jalkoina) – Broadie, Every Shot Counts (2014), PGA Tour */
const PUTT_BASELINE_FT: [number, number][] = [
  [2, 1.01], [3, 1.04], [4, 1.13], [5, 1.23], [6, 1.34], [7, 1.42], [8, 1.5], [9, 1.56], [10, 1.61],
  [15, 1.78], [20, 1.87], [30, 1.98], [40, 2.06], [50, 2.14], [60, 2.21], [90, 2.4],
];

export function expectedPutts(meters: number): number {
  const ft = meters * 3.28084;
  const t = PUTT_BASELINE_FT;
  if (ft <= t[0][0]) return t[0][1];
  if (ft >= t[t.length - 1][0]) return t[t.length - 1][1];
  for (let i = 1; i < t.length; i++) {
    if (ft <= t[i][0]) {
      const [x0, y0] = t[i - 1], [x1, y1] = t[i];
      return y0 + ((ft - x0) / (x1 - x0)) * (y1 - y0);
    }
  }
  return 2;
}

/** SG putting per kierros verrattuna PGA Tour -tasoon. Vaatii ensimmäisen putin etäisyyden reikäkohtaisesti. */
export function sgPutting(r: Round): { sg: number; holes: number } | null {
  const hs = (r.holeData ?? []).filter((h): h is HoleData & { firstPuttM: number; putts: number } =>
    typeof h.firstPuttM === 'number' && typeof h.putts === 'number' && h.putts > 0);
  if (hs.length < Math.min(9, r.holes)) return null;
  const sg = hs.reduce((a, h) => a + (expectedPutts(h.firstPuttM) - h.putts), 0);
  return { sg: Math.round(sg * 100) / 100, holes: hs.length };
}

// ---------- Tilastojen yhteenveto ja heikkoudet ----------

export interface RoundAggregate {
  n: number;
  scoreAvg: number;
  scoreMedian: number;
  firPct: number | null;
  girPct: number | null;
  puttsAvg: number | null;
  threePuttsAvg: number | null;
  upDownPct: number | null;
  sandPct: number | null;
  penaltiesAvg: number | null;
  lostAvg: number | null;
}

const pct = (a: number, b: number) => (b > 0 ? (a / b) * 100 : null);
const sumOf = (rs: Round[], k: keyof Round) => rs.reduce((a, r) => a + ((r[k] as number) ?? 0), 0);
const has = (rs: Round[], k: keyof Round) => rs.filter(r => typeof r[k] === 'number');

export function aggregateRounds(rounds: Round[]): RoundAggregate {
  const rs = rounds.filter(r => !r.scramble);
  const per18 = (r: Round, v: number) => (r.holes === 9 ? v * 2 : v);
  const fir = has(rs, 'fairways'), gir = has(rs, 'gir'), pu = has(rs, 'putts'), tp = has(rs, 'threePutts');
  const ud = rs.filter(r => (r.upDownAtt ?? 0) > 0), sd = rs.filter(r => (r.sandAtt ?? 0) > 0);
  const pen = has(rs, 'penalties'), lost = has(rs, 'lostBalls');
  return {
    n: rs.length,
    scoreAvg: mean(rs.map(r => per18(r, r.gross))),
    scoreMedian: median(rs.map(r => per18(r, r.gross))),
    firPct: fir.length ? pct(sumOf(fir, 'fairways'), fir.reduce((a, r) => a + (r.fairwaysPossible ?? (r.holes === 9 ? 7 : 14)), 0)) : null,
    girPct: gir.length ? pct(sumOf(gir, 'gir'), gir.reduce((a, r) => a + r.holes, 0)) : null,
    puttsAvg: pu.length ? mean(pu.map(r => per18(r, r.putts!))) : null,
    threePuttsAvg: tp.length ? mean(tp.map(r => per18(r, r.threePutts!))) : null,
    upDownPct: ud.length ? pct(sumOf(ud, 'upDownMade'), sumOf(ud, 'upDownAtt')) : null,
    sandPct: sd.length ? pct(sumOf(sd, 'sandMade'), sumOf(sd, 'sandAtt')) : null,
    penaltiesAvg: pen.length ? mean(pen.map(r => per18(r, r.penalties!))) : null,
    lostAvg: lost.length ? mean(lost.map(r => per18(r, r.lostBalls!))) : null,
  };
}

/**
 * Suuntaa-antavat vertailutasot (18 reikää) tasoitusluokittain.
 * Perustuvat julkisesti raportoituihin amatööritilastoihin (mm. Broadie 2014; tilastopalveluiden julkaisemat keskiarvot).
 * Vaihtelu on suurta – käytetään vain painopisteen suuntaamiseen, ei arvosteluun.
 */
export const BENCHMARKS: Record<'hcp20' | 'hcp10' | 'hcp5', { fir: number; gir: number; putts: number; threePutts: number; upDown: number; penalties: number }> = {
  hcp20: { fir: 42, gir: 22, putts: 33.5, threePutts: 2.5, upDown: 22, penalties: 2.0 },
  hcp10: { fir: 50, gir: 40, putts: 31.8, threePutts: 1.4, upDown: 35, penalties: 1.0 },
  hcp5: { fir: 55, gir: 50, putts: 30.8, threePutts: 0.9, upDown: 45, penalties: 0.6 },
};

export type Area = 'tee' | 'approach' | 'shortgame' | 'putting';

export interface WeakArea {
  area: Area;
  label: string;
  gap: number;      // 0–1 normalisoitu ero tavoitetasoon
  detail: string;
}

/** Vertaa omia tilastoja seuraavan tason (hcp 10) vertailuun – suurin ero = painopiste */
export function weakAreas(agg: RoundAggregate): WeakArea[] {
  if (agg.n < 3) return [];
  const b = BENCHMARKS.hcp10;
  const out: WeakArea[] = [];
  if (agg.firPct !== null || agg.penaltiesAvg !== null) {
    const g1 = agg.firPct !== null ? Math.max(0, (b.fir - agg.firPct) / b.fir) : 0;
    const g2 = agg.penaltiesAvg !== null ? Math.max(0, (agg.penaltiesAvg - b.penalties) / 3) : 0;
    out.push({ area: 'tee', label: 'Avauslyönnit', gap: Math.min(1, g1 * 0.5 + g2), detail: `Väylät ${fmtPct(agg.firPct)} · rangaistukset ${fmtN(agg.penaltiesAvg)}/kierros` });
  }
  if (agg.girPct !== null) out.push({ area: 'approach', label: 'Lähestymiset', gap: Math.min(1, Math.max(0, (b.gir - agg.girPct) / b.gir)), detail: `GIR ${fmtPct(agg.girPct)}` });
  if (agg.upDownPct !== null) out.push({ area: 'shortgame', label: 'Lähipeli', gap: Math.min(1, Math.max(0, (b.upDown - agg.upDownPct) / b.upDown)), detail: `Up & down ${fmtPct(agg.upDownPct)}` });
  if (agg.puttsAvg !== null || agg.threePuttsAvg !== null) {
    const g1 = agg.puttsAvg !== null ? Math.max(0, (agg.puttsAvg - b.putts) / 4) : 0;
    const g2 = agg.threePuttsAvg !== null ? Math.max(0, (agg.threePuttsAvg - b.threePutts) / 3) : 0;
    out.push({ area: 'putting', label: 'Puttaus', gap: Math.min(1, Math.max(g1, g2)), detail: `Putit ${fmtN(agg.puttsAvg)} · 3-putit ${fmtN(agg.threePuttsAvg)}/kierros` });
  }
  return out.sort((a, b) => b.gap - a.gap);
}

const fmtPct = (x: number | null) => (x === null ? '–' : `${Math.round(x)} %`);
const fmtN = (x: number | null) => (x === null ? '–' : x.toFixed(1).replace('.', ','));

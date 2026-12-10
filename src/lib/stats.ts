/** Tilastoapurit: keskiarvo, mediaani, hajonta, regressio, Welchin t-testi. Ei ulkoisia riippuvuuksia. */

export const clean = (xs: (number | undefined | null)[]): number[] =>
  xs.filter((x): x is number => typeof x === 'number' && isFinite(x));

export function mean(xs: number[]): number {
  return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN;
}

export function median(xs: number[]): number {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

export function quantile(xs: number[], q: number): number {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  const pos = (s.length - 1) * q;
  const lo = Math.floor(pos), hi = Math.ceil(pos);
  return s[lo] + (s[hi] - s[lo]) * (pos - lo);
}

/** Otoskeskihajonta (n−1) */
export function sd(xs: number[]): number {
  if (xs.length < 2) return NaN;
  const m = mean(xs);
  return Math.sqrt(xs.reduce((a, x) => a + (x - m) ** 2, 0) / (xs.length - 1));
}

export function variance(xs: number[]): number {
  const s = sd(xs);
  return s * s;
}

export const min = (xs: number[]) => (xs.length ? Math.min(...xs) : NaN);
export const max = (xs: number[]) => (xs.length ? Math.max(...xs) : NaN);

export interface Summary {
  n: number; mean: number; median: number; sd: number; min: number; max: number; q1: number; q3: number;
  /** Keskiarvon keskivirhe */
  se: number;
  /** Variaatiokerroin % */
  cv: number;
}

export function summarize(raw: (number | undefined | null)[]): Summary {
  const xs = clean(raw);
  const m = mean(xs);
  const s = sd(xs);
  return {
    n: xs.length, mean: m, median: median(xs), sd: s, min: min(xs), max: max(xs),
    q1: quantile(xs, 0.25), q3: quantile(xs, 0.75), se: xs.length > 1 ? s / Math.sqrt(xs.length) : NaN,
    cv: m ? (s / Math.abs(m)) * 100 : NaN,
  };
}

/** Lineaarinen regressio y = a + b x; palauttaa kulmakertoimen keskivirheen ja r:n */
export function linreg(xs: number[], ys: number[]) {
  const n = Math.min(xs.length, ys.length);
  if (n < 3) return null;
  const mx = mean(xs.slice(0, n)), my = mean(ys.slice(0, n));
  let sxx = 0, sxy = 0, syy = 0;
  for (let i = 0; i < n; i++) {
    sxx += (xs[i] - mx) ** 2; sxy += (xs[i] - mx) * (ys[i] - my); syy += (ys[i] - my) ** 2;
  }
  if (sxx === 0) return null;
  const b = sxy / sxx;
  const a = my - b * mx;
  let sse = 0;
  for (let i = 0; i < n; i++) sse += (ys[i] - (a + b * xs[i])) ** 2;
  const seB = Math.sqrt(sse / (n - 2) / sxx);
  const r = syy === 0 ? 0 : sxy / Math.sqrt(sxx * syy);
  const t = seB > 0 ? b / seB : Infinity;
  const p = seB > 0 ? 2 * (1 - tCdf(Math.abs(t), n - 2)) : 0;
  return { a, b, seB, r, n, p };
}

export function pearson(xs: number[], ys: number[]) {
  const l = linreg(xs, ys);
  return l ? { r: l.r, p: l.p, n: l.n } : null;
}

// --- t-jakauma (regularisoitu epätäydellinen beta, Numerical Recipes) ---
function lgamma(x: number): number {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  let y = x;
  const tmp = x + 5.5 - (x + 0.5) * Math.log(x + 5.5);
  let ser = 1.000000000190015;
  for (const ci of c) ser += ci / ++y;
  return -tmp + Math.log((2.5066282746310005 * ser) / x);
}
function betacf(a: number, b: number, x: number): number {
  const MAXIT = 200, EPS = 3e-14, FPMIN = 1e-300;
  const qab = a + b, qap = a + 1, qam = a - 1;
  let c = 1, d = 1 - (qab * x) / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= MAXIT; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d; h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d; if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c; if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
}
function ibeta(a: number, b: number, x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (bt * betacf(a, b, x)) / a : 1 - (bt * betacf(b, a, 1 - x)) / b;
}
/** Studentin t-jakauman kertymäfunktio */
export function tCdf(t: number, df: number): number {
  if (!isFinite(t)) return t > 0 ? 1 : 0;
  const x = df / (df + t * t);
  const p = 0.5 * ibeta(df / 2, 0.5, x);
  return t > 0 ? 1 - p : p;
}

/** Welchin t-testi kahdelle otokselle */
export function welch(a: number[], b: number[]) {
  if (a.length < 2 || b.length < 2) return null;
  const ma = mean(a), mb = mean(b), va = variance(a), vb = variance(b);
  const se = Math.sqrt(va / a.length + vb / b.length);
  if (se === 0) return { diff: ma - mb, t: 0, df: a.length + b.length - 2, p: 1, d: 0 };
  const t = (ma - mb) / se;
  const df = (va / a.length + vb / b.length) ** 2 /
    ((va / a.length) ** 2 / (a.length - 1) + (vb / b.length) ** 2 / (b.length - 1));
  const p = 2 * (1 - tCdf(Math.abs(t), df));
  const pooled = Math.sqrt(((a.length - 1) * va + (b.length - 1) * vb) / (a.length + b.length - 2));
  const d = pooled ? (ma - mb) / pooled : 0;
  return { diff: ma - mb, t, df, p, d };
}

/** Levenen tyyppinen hajontavertailu: verrataan itseisarvopoikkeamia mediaanista (Brown–Forsythe) */
export function spreadTest(a: number[], b: number[]) {
  const ma = median(a), mb = median(b);
  return welch(a.map(x => Math.abs(x - ma)), b.map(x => Math.abs(x - mb)));
}

export function round(x: number, d = 1): number {
  if (!isFinite(x)) return x;
  const f = 10 ** d;
  return Math.round(x * f) / f;
}

export function fmt(x: number | undefined | null, d = 1, unit = ''): string {
  if (x === undefined || x === null || !isFinite(x)) return '–';
  return `${round(x, d).toLocaleString('fi-FI', { minimumFractionDigits: d, maximumFractionDigits: d })}${unit ? ' ' + unit : ''}`;
}

export function rolling(xs: number[], w: number): number[] {
  return xs.map((_, i) => mean(xs.slice(Math.max(0, i - w + 1), i + 1)));
}

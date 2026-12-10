/**
 * Riippuvuuksettomat SVG-kaaviot. Kaikki kaaviot näyttävät otoskoon ja painottavat
 * keskiarvoa/mediaania ja hajontaa yksittäisten huippujen sijaan.
 */
import { useState } from 'preact/hooks';
import { fmtDate, diffDays } from '../lib/date';
import { fmt, mean, sd, quantile, rolling } from '../lib/stats';

export interface Pt { x: string; y: number; label?: string }

function niceTicks(lo: number, hi: number, n = 4): number[] {
  if (!isFinite(lo) || !isFinite(hi)) return [];
  if (lo === hi) { lo -= 1; hi += 1; }
  const span = hi - lo;
  const step0 = span / n;
  const mag = 10 ** Math.floor(Math.log10(step0));
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => s >= step0) ?? step0;
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(Number(v.toFixed(6)));
  return out;
}

/** Aikasarja: pisteet, liukuva keskiarvo ja ±1 SD -vyöhyke. Valinnainen tavoiteviiva. */
export function TrendChart({ points, height = 190, unit = '', digits = 1, goal, betterLow, color = 'var(--ice)', window = 5, showBand = true }: {
  points: Pt[]; height?: number; unit?: string; digits?: number; goal?: number; betterLow?: boolean; color?: string; window?: number; showBand?: boolean;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640, H = height, L = 38, R = 12, T = 14, B = 24;
  if (points.length === 0) return <div class="empty small">Ei dataa vielä</div>;
  const xs = points.map(p => p.x);
  const first = xs[0], last = xs[xs.length - 1];
  const span = Math.max(1, diffDays(last, first));
  const ys = points.map(p => p.y);
  const roll = rolling(ys, window);
  const rsd = ys.map((_, i) => { const w = ys.slice(Math.max(0, i - window + 1), i + 1); return w.length >= 3 ? sd(w) : NaN; });
  let lo = Math.min(...ys, ...(goal !== undefined ? [goal] : []));
  let hi = Math.max(...ys, ...(goal !== undefined ? [goal] : []));
  const pad = (hi - lo) * 0.12 || Math.abs(hi) * 0.05 || 1;
  lo -= pad; hi += pad;
  const ticks = niceTicks(lo, hi);
  const sx = (x: string) => L + (points.length === 1 ? (W - L - R) / 2 : (diffDays(x, first) / span) * (W - L - R));
  const sy = (y: number) => T + (1 - (y - lo) / (hi - lo)) * (H - T - B);
  const path = (vals: number[]) => vals.map((v, i) => (isFinite(v) ? `${i === 0 || !isFinite(vals[i - 1]) ? 'M' : 'L'}${sx(xs[i]).toFixed(1)},${sy(v).toFixed(1)}` : '')).join('');
  const band = showBand ? roll.map((m, i) => ({ x: sx(xs[i]), hi: sy(m + (rsd[i] || 0)), lo: sy(m - (rsd[i] || 0)), ok: isFinite(rsd[i]) })).filter(b => b.ok) : [];
  const bandPath = band.length > 1 ? `M${band.map(b => `${b.x},${b.hi}`).join('L')}L${band.reverse().map(b => `${b.x},${b.lo}`).join('L')}Z` : '';
  const xTicks = points.length > 1 ? [0, 0.5, 1].map(f => { const i = Math.round(f * (points.length - 1)); return xs[i]; }) : [first];
  const h = hover !== null ? points[hover] : null;
  return (
    <div style={{ position: 'relative' }}>
      <svg class="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Trendikaavio"
        onPointerMove={e => {
          const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * W;
          let best = 0, bd = Infinity;
          points.forEach((p, i) => { const d = Math.abs(sx(p.x) - px); if (d < bd) { bd = d; best = i; } });
          setHover(best);
        }} onPointerLeave={() => setHover(null)}>
        {ticks.map(t => <g><line class="grid" x1={L} x2={W - R} y1={sy(t)} y2={sy(t)} /><text x={L - 6} y={sy(t) + 3.5} text-anchor="end">{fmt(t, Math.abs(t) < 10 && digits > 0 ? digits : 0)}</text></g>)}
        {xTicks.map((x, i) => <text x={sx(x)} y={H - 6} text-anchor={i === 0 ? 'start' : i === xTicks.length - 1 ? 'end' : 'middle'}>{fmtDate(x)}</text>)}
        {bandPath && <path d={bandPath} fill={color} opacity="0.12" />}
        {goal !== undefined && <g><line x1={L} x2={W - R} y1={sy(goal)} y2={sy(goal)} stroke="var(--red)" stroke-dasharray="6 5" stroke-width="1.5" /><text x={W - R} y={sy(goal) - 5} text-anchor="end" style={{ fill: 'var(--red)', fontWeight: 700 }}>Tavoite {fmt(goal, digits)}</text></g>}
        {points.length > 1 && <path d={path(roll)} fill="none" stroke={color} stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" />}
        {points.map((p, i) => <circle cx={sx(p.x)} cy={sy(p.y)} r={hover === i ? 5 : 3} fill={hover === i ? color : 'var(--surface)'} stroke={color} stroke-width="1.6" />)}
        {h && <line x1={sx(h.x)} x2={sx(h.x)} y1={T} y2={H - B} stroke="var(--line-2)" />}
      </svg>
      {h && (
        <div class="tiny" style={{ position: 'absolute', top: 0, right: 0, background: 'var(--surface-3)', padding: '4px 8px', borderRadius: '8px', pointerEvents: 'none' }}>
          {fmtDate(h.x, { weekday: true })} · <b>{fmt(h.y, digits)}{unit && ` ${unit}`}</b>{h.label && ` · ${h.label}`}
        </div>
      )}
      <div class="tiny muted" style={{ marginTop: '2px' }}>
        n = {points.length} · keskiarvo {fmt(mean(ys), digits)} · SD {fmt(sd(ys), digits)} · viiva = liukuva ka ({window}){betterLow ? ' · pienempi on parempi' : ''}
      </div>
    </div>
  );
}

/** Pinottu pylväskaavio (esim. viikkotunnit osa-alueittain) */
export function StackedBars({ bars, keys, colors, height = 170, unit = 'h', labels }: {
  bars: { label: string; values: Record<string, number>; plan?: number }[]; keys: string[]; colors: Record<string, string>; height?: number; unit?: string; labels: Record<string, string>;
}) {
  const W = 640, H = height, L = 30, R = 8, T = 10, B = 24;
  const max = Math.max(1, ...bars.map(b => Math.max(b.plan ?? 0, keys.reduce((a, k) => a + (b.values[k] ?? 0), 0))));
  const ticks = niceTicks(0, max, 3);
  const bw = (W - L - R) / bars.length;
  const sy = (v: number) => T + (1 - v / (ticks[ticks.length - 1] || max)) * (H - T - B);
  return (
    <div>
      <svg class="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Pylväskaavio">
        {ticks.map(t => <g><line class="grid" x1={L} x2={W - R} y1={sy(t)} y2={sy(t)} /><text x={L - 5} y={sy(t) + 3.5} text-anchor="end">{t}</text></g>)}
        {bars.map((b, i) => {
          let acc = 0;
          const x = L + i * bw + bw * 0.18, w = bw * 0.64;
          return (
            <g>
              {keys.map(k => {
                const v = b.values[k] ?? 0;
                if (!v) return null;
                const y0 = sy(acc), y1 = sy(acc + v);
                acc += v;
                return <rect x={x} y={y1} width={w} height={Math.max(0, y0 - y1 - 1)} rx="2" fill={colors[k]} />;
              })}
              {b.plan !== undefined && <line x1={x - 3} x2={x + w + 3} y1={sy(b.plan)} y2={sy(b.plan)} stroke="var(--text)" stroke-width="2" stroke-dasharray="3 3" />}
              <text x={x + w / 2} y={H - 7} text-anchor="middle">{b.label}</text>
            </g>
          );
        })}
      </svg>
      <div class="row wrap tiny" style={{ gap: '10px', marginTop: '6px' }}>
        {keys.map(k => <span class="row" style={{ gap: '5px' }}><i style={{ width: '9px', height: '9px', borderRadius: '2px', background: colors[k], display: 'inline-block' }} />{labels[k]}</span>)}
        {bars.some(b => b.plan !== undefined) && <span class="row muted" style={{ gap: '5px' }}><i style={{ width: '12px', borderTop: '2px dashed var(--text)', display: 'inline-block' }} />suunniteltu</span>}
        <span class="muted">({unit})</span>
      </div>
    </div>
  );
}

/** Valmiusmittari: brändin "redline"-kaari */
export function Gauge({ value, size = 150, label, sub, color }: { value: number | null; size?: number; label?: string; sub?: string; color?: string }) {
  const r = 52, cx = 64, cy = 66;
  const a0 = 210, a1 = -30;
  const pt = (deg: number) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];
  const arc = (from: number, to: number) => {
    const [x0, y0] = pt(from), [x1, y1] = pt(to);
    const large = from - to > 180 ? 1 : 0;
    return `M${x0.toFixed(2)},${y0.toFixed(2)} A${r},${r} 0 ${large} 1 ${x1.toFixed(2)},${y1.toFixed(2)}`;
  };
  const v = value === null ? 0 : Math.max(0, Math.min(100, value));
  const at = a0 - ((a0 - a1) * v) / 100;
  const c = color ?? (value === null ? 'var(--faint)' : v >= 72 ? 'var(--green)' : v >= 56 ? 'var(--ice)' : v >= 42 ? 'var(--amber)' : 'var(--red)');
  return (
    <svg width={size} height={size * 0.86} viewBox="0 0 128 110" role="img" aria-label={`Valmius ${value ?? '–'}`}>
      <path d={arc(a0, a1)} fill="none" stroke="var(--surface-3)" stroke-width="10" stroke-linecap="round" />
      {value !== null && v > 0 && <path d={arc(a0, at)} fill="none" stroke={c} stroke-width="10" stroke-linecap="round" style={{ transition: 'all .8s var(--ease)' }} />}
      <text x={cx} y={cy + 4} text-anchor="middle" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontStyle: 'italic', fontSize: '38px', fill: 'var(--text)' }}>{value === null ? '–' : Math.round(v)}</text>
      {label && <text x={cx} y={cy + 24} text-anchor="middle" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '11px', letterSpacing: '.14em', fill: 'var(--muted)' }}>{label}</text>}
      {sub && <text x={cx} y={cy + 38} text-anchor="middle" style={{ fontSize: '9px', fill: 'var(--muted)' }}>{sub}</text>}
    </svg>
  );
}

export function Ring({ value, size = 36, stroke = 4, color = 'var(--red)', children }: { value: number; size?: number; stroke?: number; color?: string; children?: preact.ComponentChildren }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <span style={{ position: 'relative', width: `${size}px`, height: `${size}px`, display: 'inline-grid', placeItems: 'center', flex: 'none' }}>
      <svg width={size} height={size} style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--surface-3)" stroke-width={stroke} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} stroke-width={stroke} stroke-dasharray={c} stroke-dashoffset={c * (1 - v)} stroke-linecap="round" style={{ transition: 'stroke-dashoffset .6s var(--ease)' }} />
      </svg>
      <span style={{ position: 'relative', fontSize: '11px', fontWeight: 700 }}>{children}</span>
    </span>
  );
}

export function Sparkline({ values, width = 90, height = 28, color = 'var(--ice)' }: { values: number[]; width?: number; height?: number; color?: string }) {
  if (values.length < 2) return <svg width={width} height={height} />;
  const lo = Math.min(...values), hi = Math.max(...values);
  const sx = (i: number) => (i / (values.length - 1)) * (width - 4) + 2;
  const sy = (v: number) => height - 3 - ((v - lo) / (hi - lo || 1)) * (height - 6);
  return (
    <svg width={width} height={height} aria-hidden="true">
      <path d={values.map((v, i) => `${i ? 'L' : 'M'}${sx(i)},${sy(v)}`).join('')} fill="none" stroke={color} stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx={sx(values.length - 1)} cy={sy(values[values.length - 1])} r="2.6" fill={color} />
    </svg>
  );
}

/** Hajontakuvio: sivupoikkeama (x) vs. carry (y), ryhmittäin, ±1 SD -suorakaiteet */
export function DispersionPlot({ groups, height = 260 }: { groups: { id: string; label: string; color: string; pts: { x: number; y: number }[] }[]; height?: number }) {
  const all = groups.flatMap(g => g.pts);
  if (!all.length) return <div class="empty small">Ei carry- ja sivupoikkeamadataa</div>;
  const W = 420, H = height, L = 34, R = 10, T = 10, B = 26;
  const xr = Math.max(10, ...all.map(p => Math.abs(p.x))) * 1.15;
  const ylo = Math.min(...all.map(p => p.y)), yhi = Math.max(...all.map(p => p.y));
  const yp = (yhi - ylo) * 0.15 || 10;
  const lo = ylo - yp, hi = yhi + yp;
  const sx = (x: number) => L + ((x + xr) / (2 * xr)) * (W - L - R);
  const sy = (y: number) => T + (1 - (y - lo) / (hi - lo)) * (H - T - B);
  return (
    <div>
      <svg class="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Hajontakuvio">
        {niceTicks(lo, hi, 4).map(t => <g><line class="grid" x1={L} x2={W - R} y1={sy(t)} y2={sy(t)} /><text x={L - 5} y={sy(t) + 3.5} text-anchor="end">{Math.round(t)}</text></g>)}
        <line x1={sx(0)} x2={sx(0)} y1={T} y2={H - B} stroke="var(--line-2)" stroke-dasharray="4 4" />
        {niceTicks(-xr, xr, 4).map(t => <text x={sx(t)} y={H - 8} text-anchor="middle">{Math.round(t)}</text>)}
        {groups.map(g => {
          if (g.pts.length < 3) return null;
          const mx = mean(g.pts.map(p => p.x)), my = mean(g.pts.map(p => p.y));
          const dx = sd(g.pts.map(p => p.x)), dy = sd(g.pts.map(p => p.y));
          return <ellipse cx={sx(mx)} cy={sy(my)} rx={Math.abs(sx(mx + dx) - sx(mx))} ry={Math.abs(sy(my + dy) - sy(my))} fill={g.color} opacity="0.13" stroke={g.color} stroke-width="1.5" />;
        })}
        {groups.map(g => g.pts.map(p => <circle cx={sx(p.x)} cy={sy(p.y)} r="3.2" fill={g.color} opacity="0.85" />))}
      </svg>
      <div class="tiny muted">x = sivupoikkeama (m, + oikealle) · y = carry (m) · ellipsi = ±1 SD</div>
    </div>
  );
}

/** Osumakartta lavalla: x -1 kanta … 1 kärki, y -1 alas … 1 ylös */
export function StrikeMap({ pts, size = 220, onPick, color = 'var(--red)' }: { pts: { x: number; y: number; c?: string }[]; size?: number; onPick?: (x: number, y: number) => void; color?: string }) {
  const W = 240, H = 140;
  const fx = (x: number) => 120 + x * 80, fy = (y: number) => 70 - y * 42;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={size} style={{ touchAction: 'manipulation', cursor: onPick ? 'crosshair' : 'default' }} role="img" aria-label="Osumakohta lavassa"
      onClick={e => {
        if (!onPick) return;
        const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
        const x = (((e.clientX - r.left) / r.width) * W - 120) / 80;
        const y = -((((e.clientY - r.top) / r.height) * H - 70) / 42);
        onPick(Math.max(-1.2, Math.min(1.2, x)), Math.max(-1.2, Math.min(1.2, y)));
      }}>
      <path d="M30,34 C30,18 60,14 120,14 C185,14 214,22 214,48 L214,98 C214,118 190,126 120,126 C60,126 30,120 30,104 Z" fill="var(--surface-3)" stroke="var(--line-2)" stroke-width="2" />
      <ellipse cx="120" cy="70" rx="28" ry="15" fill="none" stroke="var(--green)" stroke-dasharray="3 3" opacity="0.8" />
      <line x1="120" x2="120" y1="20" y2="120" stroke="var(--line-2)" stroke-dasharray="2 4" />
      <line x1="36" x2="208" y1="70" y2="70" stroke="var(--line-2)" stroke-dasharray="2 4" />
      <text x="36" y="134" style={{ fontSize: '9px', fill: 'var(--muted)' }}>kanta</text>
      <text x="204" y="134" text-anchor="end" style={{ fontSize: '9px', fill: 'var(--muted)' }}>kärki</text>
      {pts.map(p => <circle cx={fx(p.x)} cy={fy(p.y)} r="4.5" fill={p.c ?? color} opacity="0.8" stroke="var(--surface)" stroke-width="1" />)}
    </svg>
  );
}

/** Laatikkokuvio vertailuun */
export function BoxCompare({ groups, unit = '', digits = 1 }: { groups: { label: string; color: string; vals: number[] }[]; unit?: string; digits?: number }) {
  const all = groups.flatMap(g => g.vals);
  if (!all.length) return null;
  const lo = Math.min(...all), hi = Math.max(...all);
  const p = (hi - lo) * 0.08 || 1;
  const a = lo - p, b = hi + p;
  const W = 420, rowH = 34, L = 74, R = 12;
  const sx = (v: number) => L + ((v - a) / (b - a)) * (W - L - R);
  const H = groups.length * rowH + 22;
  return (
    <svg class="chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Vertailu">
      {niceTicks(a, b, 4).map(t => <g><line class="grid" x1={sx(t)} x2={sx(t)} y1={4} y2={H - 18} /><text x={sx(t)} y={H - 5} text-anchor="middle">{fmt(t, digits && Math.abs(t) < 10 ? digits : 0)}</text></g>)}
      {groups.map((g, i) => {
        const y = 8 + i * rowH + rowH / 2;
        if (!g.vals.length) return <text x={L - 8} y={y + 4} text-anchor="end">{g.label}</text>;
        const q1 = quantile(g.vals, 0.25), q3 = quantile(g.vals, 0.75), md = quantile(g.vals, 0.5);
        return (
          <g>
            <text x={L - 8} y={y + 4} text-anchor="end" style={{ fill: 'var(--text-2)', fontWeight: 650 }}>{g.label}</text>
            <line x1={sx(Math.min(...g.vals))} x2={sx(Math.max(...g.vals))} y1={y} y2={y} stroke={g.color} stroke-width="1.5" />
            <rect x={sx(q1)} y={y - 9} width={Math.max(2, sx(q3) - sx(q1))} height="18" rx="4" fill={g.color} opacity="0.25" stroke={g.color} />
            <line x1={sx(md)} x2={sx(md)} y1={y - 10} y2={y + 10} stroke={g.color} stroke-width="3" />
            <circle cx={sx(mean(g.vals))} cy={y} r="3" fill="var(--text)" />
          </g>
        );
      })}
      {unit && <text x={W - R} y={10} text-anchor="end">{unit}</text>}
    </svg>
  );
}
